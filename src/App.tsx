import { useEffect, useRef, useState, type ReactNode } from "react";
import { montarFigura } from "./figura";
import { about, captioned, crea, logo, drawings, email, engineering, footer, hosts, intro, life, media, nav, presentation, software, story, videos } from "./content";

// Layout da página "Rodolfo Scalone Bordin": papel verde-claro, tinta escura, acento limão,
// DM Sans nos títulos e IBM Plex Mono nos rótulos. Estilos em index.css.
const LABEL = "mono text-[var(--meio)]";
const BODY = "max-w-3xl text-[clamp(16px,1.3vw,19px)] leading-relaxed text-[var(--meio)]";

// Ponto final (ou ? !) em verde, como nos títulos do layout.
function Titulo({ texto }: { texto: string }) {
  const fim = /[.?!]$/.test(texto) ? texto.slice(-1) : "";
  return (
    <>
      {fim ? texto.slice(0, -1) : texto}
      {fim && <span className="ponto">{fim}</span>}
    </>
  );
}

function SectionHead({ label, title, side }: { label: string; title: string; side?: string }) {
  return (
    <div className="titulo-secao">
      <span className="mono">{label}</span>
      <h2>
        <Titulo texto={title} />
      </h2>
      {side && <p>{side}</p>}
    </div>
  );
}

function Section({ id, label, title, side, children }: { id: string; label: string; title: string; side?: string; children: ReactNode }) {
  return (
    <section id={id} className="bloco margem">
      <SectionHead label={label} title={title} side={side} />
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="sub">{children}</h3>;
}

function Photos({ list, cols }: { list: readonly (readonly string[])[]; cols?: string }) {
  return (
    <div className={`grid gap-3 ${cols ?? "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {list.map(([f, alt]) => (
        <a key={f} href={media(f)} target="_blank" rel="noreferrer" className="moldura">
          <img src={media(f)} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        </a>
      ))}
    </div>
  );
}

function Cards({ list }: { list: readonly (readonly string[])[] }) {
  return (
    <ol className={`passos ${list.length % 3 !== 0 && list.length % 2 === 0 ? "dois" : ""}`}>
      {list.map(([t, d], i) => (
        <li key={t}>
          <span className="mono">{String(i + 1).padStart(2, "0")}</span>
          <h3>{t}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ol>
  );
}

// Abas à esquerda, ficha colorida e texto à direita.
function Tabs({ list, label }: { list: readonly (readonly string[])[]; label: string }) {
  const [atual, setAtual] = useState(0);
  const [titulo, texto] = list[atual];
  return (
    <div className="especialidades">
      <div className="abas" role="tablist" aria-label={label}>
        {list.map(([t], i) => (
          <button key={t} type="button" role="tab" aria-selected={i === atual} onClick={() => setAtual(i)}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {t}
            <i>↗</i>
          </button>
        ))}
      </div>
      <div className="painel" role="tabpanel" data-atual={atual}>
        <div className="data-card">
          <span className="mono">{label}</span>
          <div className="grande">{titulo}</div>
          <span className="mais" aria-hidden="true">+</span>
        </div>
        <div className="texto-card">
          <span className="mono">{`${String(atual + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`}</span>
          <p>{texto}</p>
        </div>
      </div>
    </div>
  );
}

function Paragraphs({ list }: { list: readonly string[] }) {
  return (
    <>
      {list.map((p) => (
        <p key={p.slice(0, 40)} className={BODY}>
          {p}
        </p>
      ))}
    </>
  );
}

function Lines({ list }: { list: readonly string[] }) {
  return (
    <ul className="flex flex-col text-[var(--meio)]">
      {list.map((l) => (
        <li key={l} className="border-t border-[var(--linha)] py-3">
          {l}
        </li>
      ))}
    </ul>
  );
}

function Video({ file, poster, label, autoPlay = false }: { file: string; poster: string; label: string; autoPlay?: boolean }) {
  return (
    <video key={file} controls autoPlay={autoPlay} preload={autoPlay ? "auto" : "none"} playsInline poster={media(poster)} aria-label={label} className="aspect-video w-full rounded-[3px] bg-black">
      <source src={media(file)} type="video/mp4" />
      {captioned.has(file) && <track kind="subtitles" srcLang="en" label="English" src={media(file.replace(".mp4", ".en.vtt"))} default />}
    </video>
  );
}

function Clips({ list }: { list: readonly (readonly [string, string, string])[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map(([cap, file, poster]) => (
        <figure key={file} className="flex flex-col gap-2">
          <Video file={file} poster={poster} label={cap} />
          <figcaption className="text-sm text-[var(--meio)]">{cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function FilmList({ title, list, current, onPick }: { title: string; list: readonly (readonly string[])[]; current: string; onPick: (f: readonly string[]) => void }) {
  return (
    <>
      <H3>{title}</H3>
      <ul className="flex flex-col">
        {list.map((f) => (
          <li key={f[3]} className="border-t border-[var(--linha)]">
            <button type="button" aria-pressed={current === f[3]} onClick={() => onPick(f)} className={`flex w-full items-center gap-4 border-0 px-2 py-3 text-left transition-colors hover:bg-[#bec8b6] ${current === f[3] ? "bg-[#bec8b6]" : "bg-transparent"}`}>
              <img src={media(f[4])} alt="" loading="lazy" className="hidden aspect-video w-32 rounded-[3px] object-cover sm:block" />
              <span className="flex-1">
                <span className={`${LABEL} mr-4`}>{f[0]}</span>
                {f[1]}
              </span>
              <span className={LABEL}>{f[2]}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function Relogio() {
  const [agora, setAgora] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setAgora(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return <span>{new Intl.DateTimeFormat("en-GB", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" }).format(agora)}</span>;
}

function Figura() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => montarFigura(ref.current!), []);
  return (
    <figure className="hero-arte">
      <span className="registro registro-topo" aria-hidden="true">+</span>
      <span className="registro registro-base" aria-hidden="true">+</span>
      <canvas ref={ref} role="img" aria-label="Two people sitting across from each other, drawn with threads of ink." />
      <figcaption className="mono">
        <span>FIG. 01 <span className="traco" /> The conversation</span>
        <span className="arte-dica">Move the cursor ↗</span>
      </figcaption>
    </figure>
  );
}

export default function App() {
  const [filter, setFilter] = useState("All");
  const [film, setFilm] = useState<readonly string[]>(videos.series[0]);
  const [picked, setPicked] = useState(false); // só toca sozinho depois que a pessoa escolhe um filme
  const player = useRef<HTMLDivElement>(null);
  const pickFilm = (f: readonly string[]) => {
    setFilm(f);
    setPicked(true);
    player.current?.scrollIntoView({ behavior: "smooth", block: "center" }); // leva a tela até o player
  };
  const filterKey: Record<string, string> = {
    Concrete: "Reinforced concrete",
    Steel: "Steel structure",
    Masonry: "Structural masonry",
    "Drywall renovation": "Drywall framing",
    Foundations: "Foundations",
    Plumbing: "Plumbing design",
    "Fire safety": "Fire safety",
    Assessment: "Structural assessment",
  };
  const items = drawings.items.filter(([, , cat]) => filter === "All" || cat === filterKey[filter]);

  return (
    <>
      <header className="topo">
        <a className="marca" href="#inicio" aria-label="Rodolfo Scalone Bordin, top">
          <svg viewBox="0 0 34 34" aria-hidden="true">
            <circle cx="17" cy="17" r="16" fill="#befe51" stroke="#263224" strokeWidth="1.2" />
            <text x="17" y="22.5" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="15" fill="#263224">RB</text>
          </svg>
          <span>rodolfo bordin<span className="ponto">.</span></span>
        </a>
        <nav aria-label="Main navigation">
          {nav.map(([l, id]) => (
            <a key={id} href={`#${id}`}>{l}</a>
          ))}
        </nav>
        <span className="local mono">{about.place} <Relogio /></span>
        <a className="pilula" href="#contact">Contact <span>↗</span></a>
      </header>

      <main id="inicio">
        <section className="hero margem" aria-labelledby="titulo">
          <div className="hero-texto">
            <p className="mono selo"><span /> Civil Engineer · {crea}</p>
            <h1 id="titulo">
              Far beyond
              <br />
              <em>engineering.</em>
            </h1>
            <p>{intro.kicker} {intro.lead}</p>
            <div className="flex flex-wrap gap-3">
              <a className="pilula escura" href="#meet">Watch my video <span>↘</span></a>
              <a className="pilula" href="#historia">See my story <span>↘</span></a>
            </div>
          </div>
          <Figura />
          <div className="hero-base mono">
            <span>00 / Rodolfo Scalone Bordin</span>
            <a href="#meet">Scroll to read ↓</a>
          </div>
        </section>

        {/* Vídeo de apresentação */}
        <Section id="meet" label={presentation.label} title={presentation.title} side={presentation.side}>
          <figure className="mx-auto flex w-full max-w-4xl flex-col gap-3">
            <Video file={presentation.video[1]} poster={presentation.video[2]} label={presentation.video[0]} />
            <figcaption className={LABEL}>{presentation.video[0]}</figcaption>
          </figure>
        </Section>

        {/* About */}
        <section id="sobre" className="espaco margem">
          <div className="espaco-arte">
            <span className="mono">FIG. 02 / Threads of work</span>
            <svg viewBox="0 0 440 300" aria-hidden="true">
              <path d="M30 230L410 229M30 230L220 66L410 229" />
              <path d="M32 228L218 70L408 228M30 232L412 230" />
              <path d="M125 148L126 230M220 66L221 230M315 148L314 230" />
              <path d="M30 230L125 148L221 230L315 148L410 229" />
              <path d="M28 236C120 246 300 246 412 236M10 262C120 272 330 272 430 262" />
            </svg>
            <span className="mono">Life, sport, structures, code.</span>
          </div>
          <div className="espaco-texto">
            <p className="mono">01 / About me · {about.place}</p>
            <h2><Titulo texto={about.hello} /></h2>
            <p><strong>{about.line1}</strong> {about.line2}</p>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </section>

        {/* Logo */}
        <section id="logo" className="bloco margem">
          <SectionHead label="02 / The logo" title={logo.title} side={logo.label} />
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
            <figure className="flex flex-col gap-3">
              <img src={media(logo.image[0])} alt={logo.image[1]} loading="lazy" className="w-full rounded-[3px]" />
              <figcaption className={LABEL}>{logo.caption}</figcaption>
            </figure>
            <div className="flex flex-col gap-5">
              <Paragraphs list={logo.paragraphs} />
            </div>
          </div>
        </section>

        {/* My story */}
        <Section id="historia" label="03 / My story" title={story.title} side="In the first person.">
          <Paragraphs list={story.paragraphs} />
          <Photos list={story.photos1} />
          <H3>{story.experienceTitle}</H3>
          <Tabs list={story.experience} label="Experience" />
          <H3>{story.travelTitle}</H3>
          <Paragraphs list={story.travel} />
          <Photos list={story.photos2} cols="sm:grid-cols-2" />
          <H3>{story.volunteerTitle}</H3>
          <p className={BODY}>{story.volunteer1}</p>
          <Photos list={[story.photo3]} cols="max-w-xl" />
          <Paragraphs list={story.volunteer2} />
          <H3>{story.seekTitle}</H3>
          <Paragraphs list={story.seek1} />
          <Photos list={story.photos4} cols="sm:grid-cols-2" />
          <p className={BODY}>{story.seek2}</p>
          <Photos list={story.photos5} />
          <p className={BODY}>{story.seek3}</p>
          <Photos list={[story.photo6]} cols="max-w-xl" />
          <p className={BODY}>{story.seek4}</p>
          <Photos list={story.photos7} cols="sm:grid-cols-2" />
        </Section>

        {/* My life */}
        <Section id="vida" label="04 / My life" title={life.title} side="It’s not just engineering.">
          <p className={BODY}>{life.lead}</p>
          <Cards list={life.cards} />
          <H3>{life.momentsTitle}</H3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {life.moments.map(([f, alt, cap]) => (
              <figure key={f} className="flex flex-col gap-2">
                <a href={media(f)} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-[3px] bg-[#c8cec0]">
                  <img src={media(f)} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                </a>
                <figcaption className="text-sm text-[var(--meio)]">{cap}</figcaption>
              </figure>
            ))}
          </div>
          {life.groups.map(([t, l]) => (
            <div key={t} className="flex flex-col gap-4">
              <H3>{t}</H3>
              {t === "The mind" && <p className={BODY}>{life.mindNote}</p>}
              <Clips list={l} />
            </div>
          ))}
        </Section>

        {/* Engineering */}
        <Section id="engenharia" label="05 / Practice" title={engineering.title} side="From calculation to site.">
          <p className={BODY}>{engineering.lead}</p>
          <Cards list={engineering.services} />
          <H3>{engineering.expTitle}</H3>
          <Tabs list={engineering.exp} label="Site experience" />
        </Section>

        {/* Drawings */}
        <Section id="pranchas" label="06 / Drawings" title={drawings.title} side="STATICA technical portfolio, drawings 01—09.">
          <p className={BODY}>{drawings.lead}</p>
          <H3>Selected studies.</H3>
          <div className="grid gap-4 sm:grid-cols-3">
            {drawings.selected.map(([cat, t]) => (
              <div key={t} className="ficha">
                <span className={LABEL}>{cat}</span>
                <span className="text-xl font-semibold tracking-[-0.02em]">{t}</span>
              </div>
            ))}
          </div>
          <H3>All technical samples.</H3>
          <div className="flex flex-wrap gap-3">
            {drawings.filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`chip ${filter === f ? "ativo" : ""}`}>
                {f}
              </button>
            ))}
          </div>
          <p className={LABEL}>{drawings.note}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(([f, t, cat], i) => (
              <a key={f} href={media(f.replace(".webp", "-detalhe.webp"))} target="_blank" rel="noreferrer" className="group flex flex-col gap-3">
                <img src={media(f)} alt={t} loading="lazy" className="aspect-[4/3] w-full rounded-[3px] bg-[#c8cec0] object-cover" />
                <span className={LABEL}>{String(i + 1).padStart(2, "0")} · {cat}</span>
                <span className="text-xl font-semibold tracking-[-0.02em] group-hover:underline">{t}</span>
              </a>
            ))}
          </div>
        </Section>

        {/* Software */}
        <Section id="software" label="07 / Software" title={software.title} side="Developed by me.">
          <p className="max-w-3xl text-[clamp(1.25rem,2.5vw,1.75rem)] leading-snug font-semibold tracking-[-0.03em]">{software.lead1}</p>
          <p className={BODY}>{software.lead2}</p>
          <a href="#videos" className="pilula escura">Watch the steel and timber demo <span>↘</span></a>
          <Photos list={[software.main]} cols="max-w-4xl" />
          <Photos list={software.modulePics} />
          <H3>{software.modulesTitle}</H3>
          <ul className="flex flex-wrap gap-3">
            {software.modules.map((m) => (
              <li key={m} className="chip">{m}</li>
            ))}
          </ul>
          <H3>{software.screensTitle}</H3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {software.screens.map(([f, t]) => (
              <a key={f} href={media(f)} target="_blank" rel="noreferrer" className="group flex flex-col gap-2">
                <img src={media(f)} alt={t} loading="lazy" className="aspect-video w-full rounded-[3px] bg-[#c8cec0] object-cover" />
                <span className="text-sm text-[var(--meio)] group-hover:underline">{t} ↗</span>
              </a>
            ))}
          </div>
          <H3>{software.atWorkTitle}</H3>
          <Clips list={software.atWork} />
          <H3>{software.foundations.title}</H3>
          <p className={BODY}>{software.foundations.text}</p>
          <Photos list={software.foundations.pics} />
          <H3>{software.modeler.title}</H3>
          <p className={BODY}>{software.modeler.text}</p>
          <Photos list={software.modeler.pics} cols="sm:grid-cols-2" />
        </Section>

        {/* Videos */}
        <Section id="videos" label="08 / Videos" title={videos.title} side="Audiovisual collection.">
          <p className={BODY}>{videos.lead}</p>
          <div ref={player} className="flex max-w-4xl scroll-mt-10 flex-col gap-3">
            <span className={LABEL}>{film[0]}</span>
            <H3>{film[1]}</H3>
            <Video file={film[3]} poster={film[4]} label={film[1]} autoPlay={picked} />
            <p className="text-[var(--meio)]">{film[5]}</p>
          </div>
          <FilmList title={videos.seriesTitle} list={videos.series} current={film[3]} onPick={pickFilm} />
          <FilmList title={videos.staticaTitle} list={videos.statica} current={film[3]} onPick={pickFilm} />
          <p className="max-w-3xl text-[var(--meio)]">{videos.classNote}</p>
          <Photos list={[videos.caption]} cols="max-w-xl" />
          <p className={LABEL}>{videos.caption[1]}</p>
        </Section>

        {/* Hosts */}
        <Section id="anfitrioes" label="09 / Collaboration" title={hosts.title} side={hosts.kicker}>
          <p className={BODY}>{hosts.lead}</p>
          <Cards list={hosts.cards} />
          <H3>{hosts.skillsTitle}</H3>
          <p className={BODY}>{hosts.skillsLead}</p>
          <div className="flex flex-col gap-6">
            {hosts.skills.map(([level, items]) => (
              <div key={level} className="flex flex-col gap-3">
                <span className={LABEL}>{level}</span>
                <ul className="flex flex-wrap gap-2">
                  {items.map((it) => (
                    <li key={it} className={`chip ${level === "Expert" ? "ativo" : ""}`}>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figure className="flex max-w-md flex-col gap-2">
            <img src={media(hosts.photo[0])} alt={hosts.photo[1]} loading="lazy" className="w-full rounded-[3px] bg-[#c8cec0] object-cover" />
            <figcaption className="text-sm text-[var(--meio)]">{hosts.photo[2]}</figcaption>
          </figure>
          <div className="ficha !gap-6 sm:!p-10">
            <p className={LABEL}>{hosts.profile.heading}</p>
            <H3>{hosts.profile.name}</H3>
            <p className="text-[var(--meio)]">{hosts.profile.sub}</p>
            <p className={LABEL}>{crea} · {email}</p>
            {hosts.profile.sections.map(([t, d]) => (
              <div key={t} className="flex flex-col gap-2">
                <h4 className="text-lg font-semibold">{t}</h4>
                <p className="max-w-3xl text-[var(--meio)]">{d}</p>
              </div>
            ))}
            <div className="flex flex-col gap-2">
              <h4 className="text-lg font-semibold">How I can contribute</h4>
              <Lines list={hosts.profile.contribute} />
            </div>
          </div>
        </Section>
      </main>

      <footer id="contact" className="rodape margem">
        <div>
          <p className="mono">10 / Contact</p>
          <a href="#inicio">Back to top ↑</a>
        </div>
        <h2>
          Shall we build a future of <em>hope<span>?</span></em>
        </h2>
        <div className="contatos">
          <div><span className="mono">Email</span><a href={`mailto:${email}`}>{email}</a></div>
          <div><span className="mono">Based in</span><span className="v">{footer.place}</span></div>
          <div><span className="mono">Registration</span><span className="v">{crea}</span></div>
          <div><span className="mono">{footer.brand}</span><span className="v">{footer.note}</span></div>
        </div>
        <div className="fim mono"><span>{footer.copy}</span></div>
      </footer>
    </>
  );
}
