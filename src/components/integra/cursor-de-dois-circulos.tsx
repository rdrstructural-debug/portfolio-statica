"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Baseado em "Codrops Sketches 011 e 012: Custom Cursor" (Codrops), licença MIT: https://github.com/codrops/codrops-sketches — o aviso está em THIRD_PARTY_NOTICES.md.
// Reescrito em React: um ponto e um anel que seguem o mouse com atraso suave; sobre links e botões o ponto some e o anel cresce e esmaece.

const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

export type CursorPersonalizadoProps = {
  children: ReactNode;
  /** "dois" = ponto cheio e anel; "cheio" = um único círculo cheio. */
  estilo?: "dois" | "cheio";
  cor?: string;
  /** Elementos que acionam o efeito de entrada. */
  gatilho?: string;
  /** Suavidade do anel: menor = mais lento. */
  suavidade?: number;
  className?: string;
};

type Peca = { el: HTMLElement; escalaEntrada: number; opacidadeEntrada: number; amt: number; x: number; y: number; s: number; o: number };

/** Envolve uma área: nela, o cursor padrão some e dá lugar a um cursor personalizado que reage a links e botões. */
export function CursorPersonalizado({ children, estilo = "dois", cor = "#ffffff", gatilho = "a, button, [data-cursor]", suavidade = 0.15, className = "" }: CursorPersonalizadoProps) {
  const area = useRef<HTMLDivElement>(null);
  const pontoRef = useRef<HTMLDivElement>(null);
  const anelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raiz = area.current;
    if (!raiz) return;
    if (window.matchMedia("(pointer: coarse)").matches) return; // celular não tem mouse
    const pecas: Peca[] = [];
    const nova = (el: HTMLDivElement | null, escalaEntrada: number, opacidadeEntrada: number, amt: number) => {
      if (el) pecas.push({ el, escalaEntrada, opacidadeEntrada, amt, x: 0, y: 0, s: 1, o: 1 });
    };
    if (estilo === "dois") {
      nova(pontoRef.current, 0, 0, 0.2);
      nova(anelRef.current, 2, 0.5, suavidade);
    } else {
      nova(anelRef.current, 2, 0.5, suavidade);
    }
    const alvo = { x: 0, y: 0 };
    const vis = { visivel: false, dentro: false };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = raiz.getBoundingClientRect();
      alvo.x = e.clientX - r.left;
      alvo.y = e.clientY - r.top;
      if (!vis.visivel) {
        pecas.forEach((p) => {
          p.x = alvo.x;
          p.y = alvo.y;
          p.el.style.opacity = "1";
        });
        vis.visivel = true;
      }
    };
    const onOver = (e: PointerEvent) => {
      if ((e.target as Element).closest(gatilho)) vis.dentro = true;
    };
    const onOut = (e: PointerEvent) => {
      if ((e.target as Element).closest(gatilho)) vis.dentro = false;
    };
    const onLeave = () => {
      vis.visivel = false;
      vis.dentro = false;
      pecas.forEach((p) => (p.el.style.opacity = "0"));
    };
    const loop = () => {
      pecas.forEach((p) => {
        p.x = lerp(p.x, alvo.x, p.amt);
        p.y = lerp(p.y, alvo.y, p.amt);
        p.s = lerp(p.s, vis.dentro ? p.escalaEntrada : 1, 0.2);
        p.o = lerp(p.o, vis.dentro ? p.opacidadeEntrada : 1, 0.2);
        p.el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${p.s})`;
        if (vis.visivel) p.el.style.opacity = String(p.o);
      });
      raf = requestAnimationFrame(loop);
    };
    raiz.addEventListener("pointermove", onMove);
    raiz.addEventListener("pointerover", onOver);
    raiz.addEventListener("pointerout", onOut);
    raiz.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      raiz.removeEventListener("pointermove", onMove);
      raiz.removeEventListener("pointerover", onOver);
      raiz.removeEventListener("pointerout", onOut);
      raiz.removeEventListener("pointerleave", onLeave);
    };
  }, [estilo, gatilho, suavidade]);

  return (
    <div ref={area} className={`relative w-full overflow-hidden [@media(pointer:fine)]:cursor-none [@media(pointer:fine)]:[&_*]:cursor-none ${className}`}>
      {children}
      {estilo === "dois" && <div ref={pontoRef} aria-hidden className="pointer-events-none absolute top-0 left-0 z-50 size-3 rounded-full opacity-0" style={{ background: cor }} />}
      <div
        ref={anelRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-50 rounded-full opacity-0"
        style={estilo === "dois" ? { width: 72, height: 72, border: `1.5px solid ${cor}` } : { width: 40, height: 40, background: cor }}
      />
    </div>
  );
}

export default function Exemplo() {
  return (
    <CursorPersonalizado>
      <div className="flex h-[100svh] min-h-[480px] flex-col justify-center gap-6 bg-[#0e0e0e] px-10 text-white sm:px-20">
        <p className="text-xs tracking-[0.3em] text-white/50 uppercase">Mexa o mouse</p>
        <nav className="flex flex-col gap-2 text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.04em]">
          {["Espelho", "Sombra", "Vidro", "Cromo"].map((l) => (
            <a key={l} href="#" className="w-fit transition-colors hover:text-[#ff6a3d]">{l}</a>
          ))}
        </nav>
      </div>
    </CursorPersonalizado>
  );
}
