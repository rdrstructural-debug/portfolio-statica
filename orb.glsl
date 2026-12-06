precision highp float;
uniform vec2 u_size;
uniform vec2 u_pointer;
uniform vec2 u_velocity;
uniform float u_hover;
uniform float u_flow;
uniform float u_time;
uniform float u_radius;
uniform float u_split;
uniform float u_progress;
uniform float u_intro;
uniform sampler2D u_heat;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
    mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
}
float turbulence(vec2 p) {
  return .57 * noise(p) + .28 * noise(p * 2.03 + 11.7) + .15 * noise(p * 4.07 - 6.3);
}
float fbmHeat(vec2 p, vec2 drift) {
  float v = 0., a = 1., tot = 0.;
  vec2 q = p;
  for (int i = 0; i < 5; i++) {
    v += noise(q + drift * (1. + float(i) * .35)) * a;
    tot += a;
    q = q * 2. + vec2(13.7, 9.1);
    a *= .52;
  }
  return v / tot;
}
vec2 rotate(vec2 v, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c*v.x - s*v.y, s*v.x + c*v.y);
}
float lobe(vec2 ray, vec2 aim, float width) {
  return exp((dot(ray, aim) - 1.) * width);
}
float grain(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))));
}
void main() {
  vec2 raw = (gl_FragCoord.xy - u_size * .5) / u_size.y;
  float fall = .055 * sin(u_progress * 3.14159);
  raw.y += fall;
  // Mapa de calor deixado pelo cursor: deforma o orbe com ruído fractal, como chamas subindo.
  float heat = clamp(texture2D(u_heat, gl_FragCoord.xy / u_size).r, 0., 1.);
  vec2 rawLit = raw;
  vec2 fdrift = vec2(0., -u_time * 3.);
  vec2 warp0 = vec2(fbmHeat(raw * 6.5, fdrift) - .5, fbmHeat(raw * 6.5 + vec2(7.3), fdrift * .8) - .5);
  raw += warp0 * heat * .42;
  vec2 q = raw / u_radius;
  float d = length(q);
  vec3 color = vec3(.008,.010,.015);
  if (d < 1.67) {
    float t = u_time;
    vec2 mouse = (u_pointer + vec2(0.,fall)) / u_radius;
    float reach = length(mouse);
    float pressure = 0.;
    vec2 aim = rotate(mouse / max(reach,.001), -.05);
    vec2 ray = q / max(d,.001);

    // Stretch the outer edge along the cursor, with a fold on each side.
    float tip = lobe(ray,aim,27.);
    float shoulder = lobe(ray,aim,4.);
    float crest = lobe(ray,rotate(aim,.91),52.);
    float tail = lobe(ray,rotate(aim,-1.05),32.);
    float upperFold = lobe(ray,rotate(aim,1.17),28.);
    float lowerFold = lobe(ray,rotate(aim,-.64),30.);
    float push = .15*tip + .095*shoulder + .16*crest + .065*tail - .33*upperFold - .46*lowerFold;
    float activity = clamp(heat * 1.25 + u_flow*.75, 0., 1.);
    vec2 drift = vec2(t*.22,-t*1.62) - u_velocity*.23;
    vec2 rim = ray * vec2(7.8,5.1) + drift;
    float scallop = (turbulence(rim) - .48)*.19 + (noise(rim*2.8)-.5)*.042;
    float radius = 1. + pressure*push + activity*scallop;
    float boundary = d - radius;
    float softness = .010 + activity*.028;
    float edge = 1. - smoothstep(-softness,softness,boundary);

    vec2 flow = q * 5.9 + drift;
    float coarse = turbulence(flow);
    vec2 warp = vec2(coarse - .5,turbulence(flow+vec2(8.2,4.7)) - .5);
    float plumeNoise = turbulence(flow*1.23+warp*2.4);
    float plume = exp(-max(boundary,0.)*19.) * smoothstep(.009,.046,boundary)
      * smoothstep(.43,.73,plumeNoise) * activity;

    float splitNoise = (coarse - .5) * u_flow * u_radius * .31;
    float divider = smoothstep(u_split - .004 - u_flow * .012,
      u_split + .004 + u_flow * .012, rawLit.x + splitNoise);
    float glow = exp(-abs(boundary) * (37. - activity * 13.));
    vec2 surface = q / radius;
    vec3 n = vec3(surface,sqrt(max(0.,1.-dot(surface,surface))));
    vec2 p = surface + warp*activity*.24 - aim*pressure*.17*max(shoulder,.32);
    p.x += .20 * sin(p.y * 3.1 + n.z * 1.8 + t * .57);
    p.y += .16 * cos(p.x * 3.7 - n.z * 1.1 - t * .42);
    float field = .50 + .20 * sin(3.5*p.x - 3.3*p.y + n.z*2.5 + t*.46)
      + .18 * sin(4.*p.x + 5.*p.y - n.z*2.3 - t*.35)
      + .11 * cos(-7.1*p.x + p.y*3. + t*.3);
    float cyan = clamp(max(smoothstep(.44,.89,field), glow * activity * .76) + heat * .38, 0., 1.);
    vec3 base = mix(vec3(.047,.063,.52),vec3(.028,.34,.78),smoothstep(.13,.68,field));
    base = mix(base,vec3(.51,.94,.92),cyan);
    base *= .78 + .18*n.z + .11*max(0.,q.y);
    base += (grain(gl_FragCoord.xy)-.5) * .135;
    color += (max(base,vec3(0.))*edge + glow*vec3(.045,.16,.35)*(.24+.20*activity)
      + plume*vec3(.09,.40,.76)*.94) * divider;
  }
  color *= 1. - u_progress * .22;
  gl_FragColor = vec4(color*u_intro,1.);
}
