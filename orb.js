const fragment = await (await fetch(new URL('./orb.glsl', import.meta.url))).text();

const ease = (x, a, b) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const vertex = 'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}';

const heatVertex = 'attribute vec2 pos;varying vec2 v_uv;void main(){v_uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}';
const heatFragment = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_prev;
uniform vec2 u_a, u_b;
uniform float u_emit, u_time, u_aspect, u_radius, u_decay;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1.,0.)), f.x), mix(hash(i + vec2(0.,1.)), hash(i + vec2(1.)), f.x), f.y);
}
float fbm2(vec2 p){ return noise(p) * .65 + noise(p * 2.1 + 17.) * .35; }
float seg(vec2 p, vec2 a, vec2 b){
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0., 1.);
  return length(pa - ba * h);
}
void main(){
  vec2 uv = v_uv;
  float n1 = fbm2(vec2(uv.x * 3. * u_aspect, uv.y * 3. - u_time * .5));
  vec2 off = vec2((n1 - .5) * .004, -(.0010 + n1 * .0014));
  float heat = texture2D(u_prev, uv + off).r;
  heat = heat * u_decay - .0022;
  vec2 pa = vec2(uv.x * u_aspect, uv.y);
  float d = seg(pa, vec2(u_a.x * u_aspect, u_a.y), vec2(u_b.x * u_aspect, u_b.y));
  heat += smoothstep(u_radius, 0., d) * u_emit * .10;
  gl_FragColor = vec4(clamp(heat, 0., 1.), 0., 0., 1.);
}`;

function program(gl, vsrc, fsrc, names) {
  const p = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vsrc], [gl.FRAGMENT_SHADER, fsrc]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(p, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(p, 0, 'pos');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return { p, u: Object.fromEntries(names.map(n => [n, gl.getUniformLocation(p, 'u_' + n)])) };
}

function compile(gl) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const main = program(gl, vertex, fragment, ['size','pointer','velocity','hover','flow','time','radius','split','progress','intro','heat']);
  const heat = program(gl, heatVertex, heatFragment, ['prev','a','b','emit','time','aspect','radius','decay']);
  return { main, heat };
}

function makeHeat(gl, w, h) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { tex, fbo, w, h };
}

export function mountOrb(opening, reduced, introLength) {
  const stage = opening.querySelector('.stage');
  const canvas = stage.querySelector('canvas');
  const pointer = stage.querySelector('.orb-pointer');
  let gl = null, uniform, heatBufs = [null, null], heatCur = 0, emit = 0, lastU = [.5, .5];
  try {
    gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
    if (gl) uniform = compile(gl);
  } catch {
    gl = null;
  }
  if (!gl) canvas.hidden = true;
  else stage.classList.add('is-webgl');

  let width = 1, height = 1, orbRadius = .38, mobile = false;
  let raf = 0, last = 0, visible = true, x = 0, y = 0, mx = 0, my = 0, p = 0, target = 0;
  let hover = 0, wantHover = 0, vx = 0, vy = 0, lastPointer = 0;
  const start = performance.now();
  const queue = () => { if (visible && !raf && !document.hidden) raf = requestAnimationFrame(draw); };
  function resize() {
    width = Math.max(1, stage.clientWidth);
    height = Math.max(1, stage.clientHeight);
    mobile = width <= 700;
    orbRadius = Math.min(width * (mobile ? .40 : .215) / height, mobile ? .33 : .38);
    if (gl) {
      const dpr = Math.min(devicePixelRatio || 1, 1.25, 1220 / Math.max(width, height));
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      for (const b of heatBufs) if (b) { gl.deleteFramebuffer(b.fbo); gl.deleteTexture(b.tex); }
      const hw = Math.max(1, Math.floor(canvas.width * .4)), hh = Math.max(1, Math.floor(canvas.height * .4));
      heatBufs = [makeHeat(gl, hw, hh), makeHeat(gl, hw, hh)];
      heatCur = 0;
    }
    updateScroll();
  }
  function updateScroll() {
    target = Math.max(0, Math.min(1.24, -opening.getBoundingClientRect().top / height));
    queue();
  }
  function draw(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    const quiet = reduced.matches;
    const k = quiet ? 1 : 1 - Math.exp(-Math.min(50, Math.max(1, now - last)) / 70);
    last = now;
    p += (target - p) * k;
    x += (mx - x) * k;
    y += (my - y) * k;
    hover += ((quiet ? 0 : wantHover) - hover) * k;
    const flow = quiet ? 0 : Math.min(1, Math.abs(target - p) * 4.5 + Math.sin(Math.min(1, p) * Math.PI) * .66);
    const open = ease(p, .015, .67);
    const scale = 1 + (mobile ? 1.5 : 1.08) * ease(p, .02, 1.02);
    const lead = quiet || !introLength ? 1 : ease(now - start, introLength - 80, introLength + 520);
    const split = -orbRadius * scale * Math.max(open * 1.2, 1 - lead);
    const near = Math.hypot(x, y) / (orbRadius * scale);
    pointer.style.opacity = gl && !quiet ? (hover * (1 - ease(near, .98, 1.42))).toFixed(3) : 0;
    pointer.style.transform = 'translate3d(' + (x * height) + 'px,' + (-y * height) + 'px,0) translate(-50%,-50%)';
    stage.style.setProperty('--geo', ((1 - ease(p, .05, .78)) * (quiet ? 1 : .55 + .45 * lead)).toFixed(3));
    stage.style.setProperty('--rotation', (quiet ? 0 : p * 32) + 'deg');
    stage.style.setProperty('--shade', ease(p, .25, 1.19).toFixed(3));
    if (gl) {
      const U = uniform.main.u, H = uniform.heat.u;
      emit += ((quiet ? 0 : wantHover) - emit) * .12;
      const ux = x * height / width + .5, uy = y + .5;
      const src = heatBufs[heatCur], dst = heatBufs[1 - heatCur];
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
      gl.viewport(0, 0, dst.w, dst.h);
      gl.useProgram(uniform.heat.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, src.tex);
      gl.uniform1i(H.prev, 0);
      gl.uniform2f(H.a, lastU[0], lastU[1]);
      gl.uniform2f(H.b, ux, uy);
      gl.uniform1f(H.emit, emit);
      gl.uniform1f(H.time, now / 1000);
      gl.uniform1f(H.aspect, width / height);
      gl.uniform1f(H.radius, mobile ? .16 : .2);
      gl.uniform1f(H.decay, .975);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      heatCur = 1 - heatCur;
      lastU = [ux, uy];
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(uniform.main.p);
      gl.bindTexture(gl.TEXTURE_2D, heatBufs[heatCur].tex);
      gl.uniform1i(U.heat, 0);
      gl.uniform2f(U.size, canvas.width, canvas.height);
      gl.uniform2f(U.pointer, quiet ? 0 : x, quiet ? 0 : y);
      gl.uniform2f(U.velocity, quiet ? 0 : vx, quiet ? 0 : vy);
      gl.uniform1f(U.hover, hover);
      gl.uniform1f(U.flow, flow);
      gl.uniform1f(U.time, quiet ? 0 : now / 1000);
      gl.uniform1f(U.radius, orbRadius * scale);
      gl.uniform1f(U.split, split);
      gl.uniform1f(U.progress, Math.min(1, p));
      gl.uniform1f(U.intro, quiet ? 1 : .78 + .22 * lead);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      stage.style.setProperty('--scale', scale.toFixed(3));
      stage.style.setProperty('--split', Math.max(0, 50 + 50 * split / (orbRadius * scale)) + '%');
    }
    vx *= Math.exp(-Math.min(50, Math.max(1, now - lastPointer)) / 110);
    vy *= Math.exp(-Math.min(50, Math.max(1, now - lastPointer)) / 110);
    if (!quiet && (gl || Math.abs(target - p) > .001 || lead < 1)) queue();
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    gl = null;
    canvas.hidden = true;
    stage.classList.remove('is-webgl');
    queue();
  });
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) updateScroll();
  }).observe(opening);
  window.addEventListener('scroll', updateScroll, { passive: true });
  opening.addEventListener('pointermove', event => {
    if (reduced.matches) return;
    if (event.target.closest('a,button') || document.querySelector('dialog[open]')) {
      wantHover = 0;
      return;
    }
    const nx = (event.clientX - width / 2) / height;
    const ny = .5 - event.clientY / height;
    const now = performance.now();
    const elapsed = Math.max(12, now - lastPointer);
    const recent = now - lastPointer < 160;
    vx = recent ? Math.max(-.7, Math.min(.7, (nx - mx) * 1000 / elapsed)) : 0;
    vy = recent ? Math.max(-.7, Math.min(.7, (ny - my) * 1000 / elapsed)) : 0;
    mx = nx;
    my = ny;
    lastPointer = now;
    wantHover = 1;
    queue();
  }, { passive: true });
  const releasePointer = () => { wantHover = 0; };
  opening.addEventListener('pointerleave', releasePointer);
  window.addEventListener('blur', releasePointer);
  reduced.addEventListener('change', queue);
  document.addEventListener('visibilitychange', queue);
  resize();
}
