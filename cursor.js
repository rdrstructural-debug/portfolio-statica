// Cursor de dois círculos: um ponto e um anel que seguem o mouse com atraso suave.
// Sobre links e botões o ponto some e o anel cresce e esmaece.
// Baseado em "Codrops Sketches 011 e 012: Custom Cursor" (Codrops, MIT), reescrito sem React.
// Só ativa com mouse: celulares e telas de toque não são afetados.
const lerp = (a, b, n) => (1 - n) * a + n * b;
const GATILHO = 'a, button, [data-cursor], summary, .film-option';
const COR = '#ffffff';

if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const html = document.documentElement;
  const criar = (css) => {
    const el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:fixed;top:0;left:0;z-index:2147483647;pointer-events:none;border-radius:50%;opacity:0;' + css;
    document.body.append(el);
    return el;
  };
  const pecas = [
    { el: criar(`width:12px;height:12px;background:${COR};`), entrada: 0, opacidade: 0, amt: 0.2 },
    { el: criar(`width:72px;height:72px;border:1.5px solid ${COR};`), entrada: 2, opacidade: 0.5, amt: 0.15 },
  ].map((p) => ({ ...p, x: 0, y: 0, s: 1, o: 1 }));

  const alvo = { x: 0, y: 0 };
  let visivel = false;
  let dentro = false;
  const dialogAberto = () => !!document.querySelector('dialog[open]');

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const aberto = dialogAberto();
    html.classList.toggle('cursor-custom', !aberto);
    if (aberto) { visivel = false; pecas.forEach((p) => (p.el.style.opacity = '0')); return; }
    alvo.x = e.clientX;
    alvo.y = e.clientY;
    if (!visivel) {
      pecas.forEach((p) => { p.x = alvo.x; p.y = alvo.y; p.el.style.opacity = '1'; });
      visivel = true;
    }
  }, { passive: true });
  document.addEventListener('pointerover', (e) => { if (e.target.closest?.(GATILHO)) dentro = true; });
  document.addEventListener('pointerout', (e) => { if (e.target.closest?.(GATILHO)) dentro = false; });
  document.documentElement.addEventListener('pointerleave', () => {
    visivel = false;
    dentro = false;
    pecas.forEach((p) => (p.el.style.opacity = '0'));
  });

  const loop = () => {
    for (const p of pecas) {
      p.x = lerp(p.x, alvo.x, p.amt);
      p.y = lerp(p.y, alvo.y, p.amt);
      p.s = lerp(p.s, dentro ? p.entrada : 1, 0.2);
      p.o = lerp(p.o, dentro ? p.opacidade : 1, 0.2);
      p.el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${p.s})`;
      if (visivel) p.el.style.opacity = String(p.o);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
