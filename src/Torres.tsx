import { useEffect, useRef } from "react";

// FIG. 01: quatro estruturas complexas em arame 3D (desenho esquemático, sem escala exata).
// Cada linha é uma lista de pontos [x, y, z]; y é a altura. O cursor gira o conjunto.
type P = [number, number, number];
type Linha = { p: P[]; forte?: boolean };
type Torre = { nome: string; x: number; linhas: Linha[] };
const TAU = Math.PI * 2;

// Linhas "verticais" (podem torcer) de uma superfície definida por ponto(altura 0..1, ângulo).
function colunas(n: number, ponto: (t: number, a: number) => P, torce = 0, forte = false): Linha[] {
  return Array.from({ length: n }, (_, k) => ({
    forte,
    p: Array.from({ length: 41 }, (_, i) => ponto(i / 40, (k / n) * TAU + torce * (i / 40))),
  }));
}

// Shanghai Tower: triângulo de cantos arredondados que afina e gira 120° até o topo.
function shanghai(): Linha[] {
  const ponto = (t: number, a: number): P => {
    const r = 0.62 * (1 - 0.45 * t) * (1 + 0.14 * Math.cos(3 * a));
    const g = a + (TAU / 3) * t;
    return [r * Math.cos(g), 4.2 * t + (t === 1 ? 0.16 * Math.cos(a) : 0), r * Math.sin(g)];
  };
  const pisos = Array.from({ length: 19 }, (_, i) => ({
    forte: i % 3 === 0, // pavimentos mecânicos
    p: Array.from({ length: 49 }, (_, j) => ponto(i / 18, (j / 48) * TAU)),
  }));
  return [...pisos, ...colunas(12, ponto), ...colunas(1, ponto, 0, true)];
}

// Canton Tower: duas famílias de colunas inclinadas em torno de uma cintura estreita.
function canton(): Linha[] {
  const ponto = (t: number, a: number): P => {
    const r = 0.17 + 0.3 * Math.pow(Math.abs(t - 0.66) / 0.66, 1.6);
    return [r * Math.cos(a), 3.1 * t, r * Math.sin(a)];
  };
  const aneis = Array.from({ length: 12 }, (_, i) => ({ p: Array.from({ length: 33 }, (_, j) => ponto(i / 11, (j / 32) * TAU)) }));
  return [...aneis, ...colunas(14, ponto, 2.2), ...colunas(14, ponto, -0.7), { forte: true, p: [[0, 3.1, 0], [0, 3.95, 0]] }];
}

// Gherkin (30 St Mary Axe): casca em diagrid.
function gherkin(): Linha[] {
  const ponto = (t: number, a: number): P => {
    const r = 0.46 * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.34) / 0.66, 2)));
    return [r * Math.cos(a), 2.15 * t, r * Math.sin(a)];
  };
  const aneis = Array.from({ length: 9 }, (_, i) => ({ p: Array.from({ length: 33 }, (_, j) => ponto(i / 9, (j / 32) * TAU)) }));
  return [...aneis, ...colunas(12, ponto, 2.6), ...colunas(12, ponto, -2.6)];
}

// CCTV Headquarters: duas torres inclinadas unidas por balanços na base e no topo.
function cctv(): Linha[] {
  const linhas: Linha[] = [];
  // Prisma entre uma face de baixo e uma de cima, com pisos e diagonais.
  const prisma = (b: P[], t: P[], n: number) => {
    const no = (i: number, k: number): P => [0, 1, 2].map((c) => b[k % 4][c] + (t[k % 4][c] - b[k % 4][c]) * (i / n)) as P;
    for (let i = 0; i <= n; i++) linhas.push({ forte: i === 0 || i === n, p: [0, 1, 2, 3, 4].map((k) => no(i, k)) });
    for (let k = 0; k < 4; k++) {
      linhas.push({ forte: true, p: [no(0, k), no(n, k)] });
      for (let i = 0; i < n; i++) linhas.push({ p: [no(i, k), no(i + 1, k + 1)] }, { p: [no(i, k + 1), no(i + 1, k)] });
    }
  };
  const caixa = (x0: number, x1: number, z0: number, z1: number, y: number): P[] => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  prisma(caixa(-0.75, -0.3, -0.45, 0, 0), caixa(-0.55, -0.1, -0.3, 0.15, 2.3), 8);
  prisma(caixa(0.3, 0.75, 0.05, 0.5, 0), caixa(0.1, 0.55, -0.1, 0.35, 2.3), 8);
  prisma(caixa(-0.75, 0.75, 0.05, 0.5, 0), caixa(-0.72, 0.72, 0.05, 0.5, 0.4), 2);
  prisma(caixa(-0.55, 0.55, -0.3, 0.35, 1.85), caixa(-0.55, 0.55, -0.3, 0.35, 2.3), 2);
  return linhas;
}

const TORRES: Torre[] = [
  { nome: "CCTV", x: -2.25, linhas: cctv() },
  { nome: "Shanghai Tower", x: -0.5, linhas: shanghai() },
  { nome: "Canton Tower", x: 0.95, linhas: canton() },
  { nome: "The Gherkin", x: 2.2, linhas: gherkin() },
];

export default function Torres() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const tela = ref.current!;
    const ctx = tela.getContext("2d")!;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alvo = 0, mouse = 0, id = 0, visivel = true;

    const desenha = (ms: number) => {
      const w = tela.clientWidth, h = tela.clientHeight, dpr = devicePixelRatio || 1;
      if (tela.width !== Math.round(w * dpr)) { tela.width = Math.round(w * dpr); tela.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      mouse += (alvo - mouse) * 0.06;
      const escala = Math.min(w / 6.5, h / 4.9);
      const chao = h - 26, inclina = 0.16;
      const giro = (parado ? 0.5 : ms * 0.00012) + mouse;

      ctx.strokeStyle = "#1c4f8e55"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, chao); ctx.lineTo(w, chao); ctx.stroke();

      for (const torre of TORRES) {
        const cx = w / 2 + torre.x * escala;
        const c = Math.cos(giro), s = Math.sin(giro);
        for (const forte of [false, true]) {
          ctx.strokeStyle = forte ? "#1c4f8e" : "#1c4f8e59";
          ctx.lineWidth = forte ? 1.3 : 0.7;
          ctx.beginPath();
          for (const l of torre.linhas) {
            if (!!l.forte !== forte) continue;
            l.p.forEach(([x, y, z], i) => {
              const px = cx + (x * c - z * s) * escala;
              const py = chao - y * escala + (x * s + z * c) * escala * inclina;
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            });
          }
          ctx.stroke();
        }
        ctx.fillStyle = "#5a6878"; ctx.textAlign = "center";
        ctx.font = `${w < 480 ? 8 : 10}px "IBM Plex Mono", monospace`;
        ctx.fillText(torre.nome.toUpperCase(), cx, h - 8);
      }
      if (!parado && visivel) id = requestAnimationFrame(desenha);
    };

    const move = (e: PointerEvent) => { alvo = (e.clientX / innerWidth - 0.5) * 2.4; if (parado) { mouse = alvo; desenha(0); } };
    const ver = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      cancelAnimationFrame(id);
      if (visivel) id = requestAnimationFrame(desenha);
    });
    const mede = new ResizeObserver(() => desenha(performance.now()));
    ver.observe(tela); mede.observe(tela);
    addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(id); ver.disconnect(); mede.disconnect(); removeEventListener("pointermove", move); };
  }, []);

  return (
    <figure className="torres">
      <canvas ref={ref} role="img" aria-label="Line drawings of the CCTV Headquarters, Shanghai Tower, Canton Tower and the Gherkin, slowly rotating." />
      <figcaption className="mono">FIG. 01 · Complex structures</figcaption>
    </figure>
  );
}
