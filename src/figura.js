// Desenho em fios das duas pessoas conversando (FIG. 01).
const tau=Math.PI*2;
const movimentoReduzido=matchMedia('(prefers-reduced-motion: reduce)');
const limita=(x,min,max)=>Math.min(max,Math.max(x,min));
const mistura=(a,b,t)=>a+(b-a)*t;
function aleatorio(seed){let e=seed;return()=>{e=(Math.imul(e,1664525)+1013904223)>>>0;return e/4294967296}}
function curva(a,b,c,d,t){return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-3*c+d-a)))}
function amostra(pontos,u){
  const pos=limita(u,0,1)*(pontos.length-1);
  const i=Math.min(pontos.length-2,Math.floor(pos));
  const t=pos-i;
  const a=pontos[Math.max(0,i-1)];
  const d=pontos[Math.min(pontos.length-1,i+2)];
  return a.map((n,j)=>curva(n,pontos[i][j],pontos[i+1][j],d[j],t));
}
function fioPeloVolume(tronco,u,a,variacao){
  const [x,y,z,largura,fundo]=amostra(tronco,u);
  const anterior=amostra(tronco,u-.01);
  const proximo=amostra(tronco,u+.01);
  const dx=proximo[0]-anterior[0],dy=proximo[1]-anterior[1],dz=proximo[2]-anterior[2];
  const comprimento=Math.hypot(dx,dy,dz)||1;
  const tx=dx/comprimento,ty=dy/comprimento,tz=dz/comprimento;
  const plano=Math.hypot(ty,tz)||1;
  const ly=-tz/plano,lz=ty/plano;
  const s=Math.cos(a)*largura*variacao,t=Math.sin(a)*fundo*variacao;
  return [x+plano*s,y-tx*lz*s+ly*t,z+tx*ly*s+lz*t];
}
function costurar(tronco,densidade,sortear,linhas){
  for(let i=0;i<densidade;i++){
    const pontos=[];
    const longo=i%5===0;
    const centro=sortear();
    const alcance=longo?.42+sortear()*.31:.12+sortear()*.38;
    const a0=sortear()*tau;
    const giro=(sortear()<.5?-1:1)*(longo?.55+sortear()*1.3:2+sortear()*6);
    const fase=sortear()*tau;
    const num=longo?26:15+Math.floor(sortear()*7);
    for(let j=0;j<=num;j++){
      const p=j/num;
      const u=longo?centro-alcance/2+p*alcance:centro+Math.sin(p*4.5+fase)*alcance*.43+(p-.5)*.15;
      const a=a0+giro*p+Math.sin(p*12+fase)*.28+(sortear()-.5)*.35;
      pontos.push(fioPeloVolume(tronco,u,a,.83+sortear()*.25));
    }
    linhas[i%8===0?2:(i%3===0?1:0)].push(pontos);
  }
}
const cabeca=[[0,-1.37,-.038,.018,.029],[0,-1.33,-.033,.13,.12],[0,-1.27,-.037,.202,.176],[0,-1.16,-.035,.23,.197],[0,-1.06,-.025,.219,.189],[0,-.98,-.019,.203,.179],[0,-.90,.006,.163,.152],[0,-.831,.039,.112,.107],[0,-.805,.05,.063,.063]];
const pescoco=[[0,-.944,-.065,.079,.075],[0,-.82,-.062,.105,.088],[0,-.72,-.03,.122,.105]];
const peito=[[0,-.76,-.07,.097,.092],[0,-.68,-.048,.245,.118],[0,-.584,-.044,.326,.147],[0,-.48,-.035,.305,.173],[0,-.31,-.039,.269,.162],[0,-.145,-.036,.231,.149],[0,.03,-.032,.238,.151],[0,.151,-.035,.284,.145]];
function pessoa(tipo,seed){
  const sorte=aleatorio(seed);
  const linhas=[[],[],[]];
  costurar(cabeca,154,sorte,linhas);
  costurar(pescoco,46,sorte,linhas);
  costurar(peito,130,sorte,linhas);
  const cabelo=cabeca.slice(0,5).map(([x,y,z,a,b],i)=>[x,y-.022,z-.019,a+.014,b+.021-(i*.002)]);
  costurar(cabelo,tipo==='conversa'?111:98,sorte,linhas);
  if(tipo==='conversa'){
    const coque=[[-.047,-1.369,-.188,.018,.028],[-.044,-1.341,-.233,.09,.077],[-.039,-1.277,-.254,.095,.082],[-.039,-1.227,-.221,.057,.052]];
    costurar(coque,81,sorte,linhas);
  }
  linhas[2].push(
    [[-.073,-1.105,.157],[0,-1.102,.18],[0,-1.047,.216],[.016,-1.013,.227],[.052,-1.017,.184]],
    [[-.068,-.962,.147],[-.03,-.949,.177],[0,-.952,.185],[.031,-.953,.176],[.066,-.963,.15]],
    [[-.163,-1.087,.113],[-.113,-1.104,.146],[-.068,-1.087,.16]],
    [[.069,-1.086,.16],[.115,-1.101,.145],[.157,-1.089,.12]]
  );
  for(const lado of [-1,1]){
    const espelho=(arr)=>arr.map(([x,y,z,r,s])=>[x*lado,y,z,r,s]);
    const braco=[[.247,-.618,-.035,.12,.11],[.345,-.52,-.035,.105,.092],[.376,-.306,-.022,.091,.08],[.361,-.108,.129,.082,.072],[.303,-.065,.302,.07,.068],[.255,tipo==='escuta'?.02:-.078,.49,.041,.049]];
    if(tipo==='conversa'&&lado===-1){braco[3][1]=-.175;braco[4][1]=-.265;braco[5][1]=-.39;braco[5][2]=.59}
    costurar(espelho(braco),92,sorte,linhas);
    const [punhoX,punhoY,punhoZ]=braco.at(-1);
    const mao=[[punhoX,punhoY,punhoZ,.046,.039],[punhoX-.01,punhoY+.003,punhoZ+.074,.064,.031],[punhoX-.024,punhoY+.018,punhoZ+.117,.04,.026]];
    costurar(espelho(mao),44,sorte,linhas);
    for(let i=0;i<4;i++){
      const offset=(i-1.5)*.024;
      const ponta=.055;
      costurar(espelho([[punhoX+offset,punhoY,punhoZ+.104,.012,.013],[punhoX+offset-.006,punhoY+ponta*.7,punhoZ+.162,.013,.013],[punhoX+offset-.012,punhoY+ponta,punhoZ+.195,.008,.008]]),8,sorte,linhas);
    }
    const perna=[[.151,.13,-.096,.145,.15],[.159,.19,.127,.138,.135],[.185,.28,.357,.124,.112],[.205,.365,.558,.1,.105],[.219,.546,.535,.092,.091],[.226,.811,.526,.081,.074],[.226,1.088,.526,.063,.06]];
    costurar(espelho(perna),115,sorte,linhas);
    const [x,y,z]=perna.at(-1);
    costurar(espelho([[x,y-.04,z-.031,.079,.069],[x,y+.044,z+.023,.084,.072],[x,y+.061,z+.167,.08,.055],[x,y+.064,z+.262,.044,.035]]),52,sorte,linhas);
  }
  return linhas;
}
function aplicarPose(linhas,destino,{x=0,y=0,angulo=0,escala=1,inclinacao=0}){
  const ca=Math.cos(angulo),sa=Math.sin(angulo);
  const ci=Math.cos(inclinacao),si=Math.sin(inclinacao);
  for(const [nivel,fios] of linhas.entries()){
    for(const fio of fios){
      destino[nivel].push(fio.map(([px,py,pz])=>{
        const a=px*ca+pz*sa,b=pz*ca-px*sa;
        return [(a*ci-py*si)*escala+x,(a*si+py*ci)*escala+y,b*escala];
      }));
    }
  }
}
function cadeira(destino,pose){
  const assento=[
    [[-.32,.26,-.36],[.32,.26,-.36],[.32,.26,.32],[-.32,.26,.32],[-.32,.26,-.36]],
    [[-.29,.3,-.36],[.29,.3,-.36],[.29,.31,.31],[-.29,.31,.31],[-.29,.3,-.36]],
    [[-.29,1.16,-.41],[-.29,.28,-.36],[-.29,-.42,-.398],[.29,-.42,-.398],[.29,.28,-.36],[.29,1.16,-.41]],
    [[-.27,-.38,-.39],[.26,-.39,-.387]],
    [[-.29,1.16,.35],[-.29,.29,.27],[.29,.29,.27],[.29,1.16,.35]]
  ];
  aplicarPose([[],assento,[]],destino,pose);
}
function encontro(){
  const desenho=[[],[],[]];
  const esquerda={x:-1.13,y:.09,angulo:1.13,escala:.88,inclinacao:.052};
  const direita={x:1.01,y:.025,angulo:-1.16,escala:.96,inclinacao:-.063};
  cadeira(desenho,esquerda);cadeira(desenho,direita);
  aplicarPose(pessoa('conversa',52),desenho,esquerda);
  aplicarPose(pessoa('escuta',123),desenho,direita);
  return {linhas:desenho,largura:3.45,altura:2.86};
}
export function montarFigura(canvas){
  const ctx=canvas.getContext('2d');
  if(!ctx)return ()=>{};
  const cena=encontro();
  let w=0,h=0,visivel=false,quadro=0,tempo=0,antes=0,alvoX=0,alvoY=0,x=0,y=0;
  const pai=canvas.parentElement;
  function agendar(){if(!quadro&&visivel&&!document.hidden)quadro=requestAnimationFrame(desenhar)}
  function desenhar(agora){
    quadro=0;
    if(!w||!h)return;
    const dt=antes?Math.min((agora-antes)/1000,.05):1/60;
    antes=agora;
    const animar=!movimentoReduzido.matches;
    if(animar){tempo+=dt;const peso=1-Math.exp(-dt*6);x=mistura(x,alvoX,peso);y=mistura(y,alvoY,peso)}else{x=0;y=0}
    const escala=Math.min(w/cena.largura,h/cena.altura);
    const giro=x*.36+(animar?Math.sin(tempo*.68)*.085:0);
    const inclina=y*.22+(animar?Math.sin(tempo*.43)*.018:0);
    const c=Math.cos(giro),s=Math.sin(giro),a=Math.cos(inclina),b=Math.sin(inclina);
    const meioX=w*.5,meioY=h*.502;
    ctx.clearRect(0,0,w,h);
    ctx.lineJoin='round';ctx.lineCap='round';
    ctx.save();
    ctx.translate(meioX,meioY);ctx.scale(escala,escala);
    ctx.beginPath();ctx.ellipse(0,1.11,1.47,.105,0,0,tau);ctx.fillStyle='#a9be9538';ctx.fill();
    ctx.beginPath();ctx.moveTo(-1.39,1.12);ctx.bezierCurveTo(-.45,1.06,.34,1.17,1.4,1.12);
    ctx.strokeStyle='#5a6d5148';ctx.lineWidth=.0038;ctx.stroke();
    ctx.strokeStyle='#63814aab';ctx.beginPath();ctx.moveTo(-.42,-.83);
    ctx.bezierCurveTo(-.08,-1.17,.20,-.84,.05,-.79);ctx.bezierCurveTo(-.09,-.73,.16,-1.08,.42,-.87);ctx.stroke();
    ctx.restore();
    const opacidade=['#26312759','#20292294','#172219c5'];
    for(const [nivel,fios] of cena.linhas.entries()){
      ctx.beginPath();
      for(const fio of fios){
        for(const [i,ponto] of fio.entries()){
          const [px,py,pz]=ponto;
          const profundidade=pz*c-px*s;
          const perspectiva=7/(7-profundidade);
          const cx=meioX+(px*c+pz*s)*escala*perspectiva;
          const cy=meioY+(py*a-profundidade*b)*escala*perspectiva;
          if(i===0)ctx.moveTo(cx,cy);else ctx.lineTo(cx,cy);
        }
      }
      ctx.lineWidth=[.49,.56,.73][nivel]*Math.max(.79,Math.min(1.26,escala/160));
      ctx.strokeStyle=opacidade[nivel];
      ctx.stroke();
    }
    if(animar)agendar();
  }
  function ajustar(){
    w=canvas.clientWidth;h=canvas.clientHeight;
    const dpr=Math.min(devicePixelRatio,1.65);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(!animarAgora())desenharUmaVez();else agendar();
  }
  function animarAgora(){return !movimentoReduzido.matches}
  function desenharUmaVez(){requestAnimationFrame(desenhar)}
  const ro=new ResizeObserver(ajustar);ro.observe(canvas);
  const io=new IntersectionObserver(([e])=>{
    visivel=e.isIntersecting;antes=0;
    if(visivel)agendar();else{cancelAnimationFrame(quadro);quadro=0}
  });io.observe(canvas);
  const aoMudar=()=>{antes=0;if(!document.hidden)agendar()};
  document.addEventListener('visibilitychange',aoMudar);
  movimentoReduzido.addEventListener('change',agendar);
  pai.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const caixa=canvas.getBoundingClientRect();
    alvoX=(e.clientX-caixa.left)/caixa.width-.5;
    alvoY=(e.clientY-caixa.top)/caixa.height-.5;
  });
  pai.addEventListener('pointerleave',()=>{alvoX=0;alvoY=0});
  ajustar();
  return ()=>{ro.disconnect();io.disconnect();cancelAnimationFrame(quadro);visivel=false;w=0;document.removeEventListener('visibilitychange',aoMudar);movimentoReduzido.removeEventListener('change',agendar)};
}
