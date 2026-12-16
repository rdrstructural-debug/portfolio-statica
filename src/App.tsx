import { useRef, useState, type ReactNode } from "react";
import Torres from "./Torres";
import { about, captioned, career, drawings, education, email, footer, hero, logo, media, nav, services, software, standards, videos } from "./content";

// Identidade STATICA (a do portfólio em PDF): azul sobre branco, tinta marinho, moldura de prancha.
const LABEL = "mono text-[var(--meio)]";
const BODY = "max-w-3xl text-[clamp(16px,1.2vw,18px)] leading-relaxed text-[var(--meio)]";

function Section({ id, label, title, side, children }: { id: string; label: string; title: string; side?: string; children: ReactNode }) {
  const [num, nome] = label.split(" / ");
  return (
    <section id={id} className="bloco margem">
      <div className="titulo-secao">
        <span className="num mono">{num}</span>
        <h2>{title.replace(/\.$/, "")}</h2>
        <p className="mono">{side ?? nome}</p>
      </div>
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
            <button type="button" aria-pressed={current === f[3]} onClick={() => onPick(f)} className={`flex w-full items-center gap-4 border-0 px-2 py-3 text-left transition-colors hover:bg-[#e2ebf6] ${current === f[3] ? "bg-[#e2ebf6]" : "bg-transparent"}`}>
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
        <a className="marca" href="#top">RODOLFO BORDIN</a>
        <nav aria-label="Main navigation">
          {nav.map(([l, id]) => (
            <a key={id} href={`#${id}`}>{l}</a>
          ))}
          <a href="#contact">Contact</a>
        </nav>
        <a className="logo" href="#top" aria-label="STATICA, back to top">
          <img src={media("statica-logo.png")} alt="STATICA logo" />
          <span>STATICA</span>
        </a>
      </header>

      <main id="top">
        <section className="hero margem" aria-labelledby="titulo">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr]">
            <div className="min-w-0">
              <p className={LABEL}>{hero.kicker}</p>
              <h1 id="titulo">{hero.name}</h1>
              <p className="papel-cargo">{hero.role}</p>
              <p className="text-[var(--meio)]">{hero.base}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a className="pilula escura" href="#drawings">See my drawings</a>
                <a className="pilula" href="#software">See my software</a>
              </div>
            </div>
            <Torres />
          </div>
          <dl className="carimbo">
            {hero.data.map(([k, v]) => (
              <div key={k}>
                <dt className={LABEL}>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section id="about" label="01 / About" title={about.title}>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 30)} className={BODY}>{p}</p>
          ))}
          <H3>Workflow</H3>
          <ol className="fluxo">
            {about.workflow.map((w) => <li key={w}>{w}</li>)}
          </ol>
          <H3>Tools</H3>
          <ul className="flex flex-wrap gap-2">
            {about.tools.map((t) => <li key={t} className="chip mono">{t}</li>)}
          </ul>
        </Section>

        <Section id="services" label="02 / Services" title="Services.">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([t, d]) => (
              <li key={t} className="ficha">
                <h3 className="text-base font-bold">{t}</h3>
                <p className="text-sm text-[var(--meio)]">{d}</p>
              </li>
            ))}
          </ul>
          <H3>Reference standards</H3>
          <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map(([n, t]) => (
              <div key={n} className="flex gap-3">
                <dt className="mono w-20 shrink-0 text-[var(--azul)]">{n}</dt>
                <dd className="text-sm">{t}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="career" label="03 / Career" title="Career.">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <ol className="linha-tempo">
              {career.map(([when, role, where, what]) => (
                <li key={when}>
                  <p className={LABEL}>{when}</p>
                  <h3>{role}</h3>
                  <p className="text-sm font-bold text-[var(--azul)]">{where}</p>
                  <p className="text-sm text-[var(--meio)]">{what}</p>
                </li>
              ))}
            </ol>
            <div>
              <h3 className="sub !mt-0">Education</h3>
              <ul>
                {education.map(([when, what, where]) => (
                  <li key={what} className="border-b border-[var(--linha)] py-4">
                    <p className={LABEL}>{when}</p>
                    <p className="font-bold">{what}</p>
                    {where && <p className="text-sm text-[var(--meio)]">{where}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Drawings */}
        <Section id="drawings" label="04 / Drawings" title={drawings.title} side="STATICA technical portfolio, drawings 01—12.">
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
                <img src={media(f)} alt={t} loading="lazy" className={`aspect-[4/3] w-full rounded-[3px] border border-[var(--linha)] bg-white ${f.startsWith("hid-") ? "object-contain" : "object-cover"}`} />
                <span className={LABEL}>{String(i + 1).padStart(2, "0")} · {cat}</span>
                <span className="text-xl font-semibold tracking-[-0.02em] group-hover:underline">{t}</span>
              </a>
            ))}
          </div>
        </Section>

        {/* Software */}
        <Section id="software" label="05 / Software" title={software.title} side="Developed by me.">
          <p className="max-w-3xl text-[clamp(1.25rem,2.5vw,1.75rem)] leading-snug font-semibold tracking-[-0.03em]">{software.lead1}</p>
          <p className={BODY}>{software.lead2}</p>
          <a href="#videos" className="pilula escura self-start">Watch the steel and timber demo <span>↘</span></a>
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
                <img src={media(f)} alt={t} loading="lazy" className="aspect-video w-full rounded-[3px] bg-[#e2ebf6] object-cover" />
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
        <Section id="videos" label="06 / Videos" title={videos.title} side="Audiovisual collection.">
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

        <Section id="logo" label="07 / My brand" title={logo.title} side={logo.label}>
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
            <figure className="flex flex-col gap-3">
              <img src={media(logo.image[0])} alt={logo.image[1]} loading="lazy" className="w-full rounded-[3px]" />
              <figcaption className={LABEL}>{logo.caption}</figcaption>
            </figure>
            <div className="flex flex-col gap-5">
              {logo.paragraphs.map((p) => (
                <p key={p.slice(0, 30)} className={BODY}>{p}</p>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <footer id="contact" className="rodape margem">
        <p className="mono">08 / Contact</p>
        <h2>{footer.title}</h2>
        <a className="email" href={`mailto:${email}`}>{email}</a>
        <p className="mt-6 max-w-xl text-sm opacity-80">{footer.note}</p>
        <div className="fim mono">
          <span>{footer.copy}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
