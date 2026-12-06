import { useRef, useState, type ReactNode } from "react";
import { CursorPersonalizado } from "./components/integra/cursor-de-dois-circulos";
import { about, captioned, crea, logo, drawings, email, engineering, footer, hosts, intro, life, media, nav, software, story, videos } from "./content";

// Layout herdado do prompt do cursor: fundo #0e0e0e, rótulos pequenos espaçados,
// títulos enormes com tracking apertado e destaque laranja #ff6a3d no hover.
const PAD = "px-10 sm:px-20";
const LABEL = "text-xs tracking-[0.3em] text-white/50 uppercase";
const H2 = "text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.04em]";
const H3 = "text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.03em]";
const BODY = "max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg";
const LINK = "w-fit transition-colors hover:text-[#ff6a3d]";

function Section({ id, label, title, children }: { id: string; label: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${PAD} border-t border-white/10 py-24 sm:py-32`}>
      <p className={LABEL}>{label}</p>
      {title && <h2 className={`${H2} mt-6 mb-12`}>{title}</h2>}
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}

function Photos({ list, cols }: { list: readonly (readonly string[])[]; cols?: string }) {
  return (
    <div className={`grid gap-4 ${cols ?? "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {list.map(([f, alt]) => (
        <a key={f} href={media(f)} target="_blank" rel="noreferrer" className="block overflow-hidden bg-white/5">
          <img src={media(f)} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        </a>
      ))}
    </div>
  );
}

function Cards({ list }: { list: readonly (readonly string[])[] }) {
  // Colunas escolhidas pela quantidade de cartões, para a última linha nunca ficar com espaço vazio.
  const n = list.length;
  const cols = n % 3 === 0 ? "sm:grid-cols-3" : n % 2 === 0 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-4 ${cols}`}>
      {list.map(([t, d], i) => (
        <div key={t} className="flex flex-col gap-3 border border-white/10 bg-[#0e0e0e] p-6">
          <span className={LABEL}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{t}</h3>
          <p className="text-white/70">{d}</p>
        </div>
      ))}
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
    <ul className="flex flex-col gap-2 text-white/75">
      {list.map((l) => (
        <li key={l} className="border-b border-white/10 py-2">
          {l}
        </li>
      ))}
    </ul>
  );
}

function Video({ file, poster, label, autoPlay = false }: { file: string; poster: string; label: string; autoPlay?: boolean }) {
  return (
    <video key={file} controls autoPlay={autoPlay} preload={autoPlay ? "auto" : "none"} playsInline poster={media(poster)} aria-label={label} className="aspect-video w-full bg-black">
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
          <figcaption className="text-sm text-white/70">{cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function FilmList({ title, list, current, onPick }: { title: string; list: readonly (readonly string[])[]; current: string; onPick: (f: readonly string[]) => void }) {
  return (
    <>
      <h3 className={H3}>{title}</h3>
      <ul className="flex flex-col">
        {list.map((f) => (
          <li key={f[3]} className="border-b border-white/10">
            <button type="button" onClick={() => onPick(f)} className={`flex w-full items-center gap-4 py-3 text-left transition-colors hover:text-[#ff6a3d] ${current === f[3] ? "text-[#ff6a3d]" : ""}`}>
              <img src={media(f[4])} alt="" loading="lazy" className="hidden aspect-video w-32 bg-white/5 object-cover sm:block" />
              <span className="flex-1">
                <span className={`${LABEL} mr-4`}>{f[0]}</span>
                {f[1]}
              </span>
              <span className="text-white/50">{f[2]}</span>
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
    <CursorPersonalizado cor="#ffffff">
      <div className="bg-[#0e0e0e] text-white">
        {/* Início */}
        <header id="inicio" className={`${PAD} flex min-h-[100svh] flex-col justify-center gap-6 py-20`}>
          <p className={LABEL}>{intro.kicker}</p>
          <p className="text-lg text-white/75">{intro.lead}</p>
          <ul className={`${LABEL} flex flex-wrap gap-x-6 gap-y-2`}>
            {intro.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <h1 className={`${H2} text-[clamp(3rem,9vw,7.5rem)]`}>
            {intro.title[0]}
            <br />
            <span className="text-white/40">{intro.title[1]}</span>
          </h1>
          <nav className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-2xl font-semibold tracking-[-0.03em]">
            {nav.map(([l, id]) => (
              <a key={id} href={`#${id}`} className={LINK}>
                {l}
              </a>
            ))}
          </nav>
        </header>

        {/* About */}
        <Section id="sobre" label={`01 / About me · ${about.place}`} title={about.hello}>
          <p className="text-[clamp(1.5rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-[-0.03em]">
            {about.line1}
            <br />
            <span className="text-white/40">{about.line2}</span>
          </p>
          <Paragraphs list={about.paragraphs} />
          <p className={LABEL}>{crea}</p>
          <a href={`mailto:${email}`} className={`${LINK} text-xl`}>
            {email}
          </a>
        </Section>

        {/* Logo */}
        <section id="logo" className={`${PAD} border-t border-white/10 py-24 sm:py-32`}>
          <p className={LABEL}>{logo.label}</p>
          <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
            <figure className="flex flex-col gap-3">
              <img src={media(logo.image[0])} alt={logo.image[1]} loading="lazy" className="w-full bg-white/5" />
              <figcaption className={LABEL}>{logo.caption}</figcaption>
            </figure>
            <div className="flex flex-col gap-8">
              <h2 className={H2}>{logo.title}</h2>
              <Paragraphs list={logo.paragraphs} />
            </div>
          </div>
        </section>

        {/* My story */}
        <Section id="historia" label="01 / My story · in the first person" title={story.title}>
          <Paragraphs list={story.paragraphs} />
          <Photos list={story.photos1} />
          <h3 className={H3}>{story.experienceTitle}</h3>
          <Cards list={story.experience} />
          <h3 className={H3}>{story.travelTitle}</h3>
          <Paragraphs list={story.travel} />
          <Photos list={story.photos2} cols="sm:grid-cols-2" />
          <h3 className={H3}>{story.volunteerTitle}</h3>
          <p className={BODY}>{story.volunteer1}</p>
          <Photos list={[story.photo3]} cols="max-w-xl" />
          <Paragraphs list={story.volunteer2} />
          <h3 className={H3}>{story.seekTitle}</h3>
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
        <Section id="vida" label="02 / My life · it’s not just engineering" title={life.title}>
          <p className={BODY}>{life.lead}</p>
          <Cards list={life.cards} />
          <h3 className={H3}>{life.momentsTitle}</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {life.moments.map(([f, alt, cap]) => (
              <figure key={f} className="flex flex-col gap-2">
                <a href={media(f)} target="_blank" rel="noreferrer" className="block overflow-hidden bg-white/5">
                  <img src={media(f)} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                </a>
                <figcaption className="text-sm text-white/70">{cap}</figcaption>
              </figure>
            ))}
          </div>
          {life.groups.map(([t, l]) => (
            <div key={t} className="flex flex-col gap-4">
              <h3 className={H3}>{t}</h3>
              {t === "The mind" && <p className={BODY}>{life.mindNote}</p>}
              <Clips list={l} />
            </div>
          ))}
        </Section>

        {/* Engineering */}
        <Section id="engenharia" label="03 / Professional practice · from calculation to site" title={engineering.title}>
          <p className={BODY}>{engineering.lead}</p>
          <Cards list={engineering.services} />
          <h3 className={H3}>{engineering.expTitle}</h3>
          <Cards list={engineering.exp} />
        </Section>

        {/* Drawings */}
        <Section id="pranchas" label="04 / STATICA technical portfolio · drawings 01—09" title={drawings.title}>
          <p className={BODY}>{drawings.lead}</p>
          <h3 className={H3}>Selected studies.</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {drawings.selected.map(([cat, t]) => (
              <div key={t} className="flex flex-col gap-2 border border-white/10 bg-[#0e0e0e] p-6">
                <span className={LABEL}>{cat}</span>
                <span className="text-xl font-semibold tracking-[-0.02em]">{t}</span>
              </div>
            ))}
          </div>
          <h3 className={H3}>All technical samples.</h3>
          <div className="flex flex-wrap gap-3">
            {drawings.filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-4 py-1.5 text-sm transition-colors hover:border-[#ff6a3d] hover:text-[#ff6a3d] ${filter === f ? "border-white" : "border-white/20 text-white/60"}`}>
                {f}
              </button>
            ))}
          </div>
          <p className={LABEL}>{drawings.note}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(([f, t, cat], i) => (
              <a key={f} href={media(f.replace(".webp", "-detalhe.webp"))} target="_blank" rel="noreferrer" className="group flex flex-col gap-3">
                <img src={media(f)} alt={t} loading="lazy" className="aspect-[4/3] w-full bg-white/5 object-cover" />
                <span className={LABEL}>{String(i + 1).padStart(2, "0")} · {cat}</span>
                <span className="text-xl font-semibold tracking-[-0.02em] group-hover:text-[#ff6a3d]">{t}</span>
              </a>
            ))}
          </div>
        </Section>

        {/* Software */}
        <Section id="software" label="05 / My software · developed by me" title={software.title}>
          <p className="text-[clamp(1.25rem,2.5vw,1.75rem)] leading-snug font-semibold tracking-[-0.02em]">{software.lead1}</p>
          <p className={BODY}>{software.lead2}</p>
          <a href="#videos" className={`${LINK} text-lg`}>Watch the steel and timber demo ↗</a>
          <Photos list={[software.main]} cols="max-w-4xl" />
          <Photos list={software.modulePics} />
          <h3 className={H3}>{software.modulesTitle}</h3>
          <ul className="flex flex-wrap gap-3">
            {software.modules.map((m) => (
              <li key={m} className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/75">{m}</li>
            ))}
          </ul>
          <h3 className={H3}>{software.screensTitle}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {software.screens.map(([f, t]) => (
              <a key={f} href={media(f)} target="_blank" rel="noreferrer" className="group flex flex-col gap-2">
                <img src={media(f)} alt={t} loading="lazy" className="aspect-video w-full bg-white/5 object-cover" />
                <span className="text-sm text-white/70 group-hover:text-[#ff6a3d]">{t} ↗</span>
              </a>
            ))}
          </div>
          <h3 className={H3}>{software.atWorkTitle}</h3>
          <Clips list={software.atWork} />
          <h3 className={H3}>{software.foundations.title}</h3>
          <p className={BODY}>{software.foundations.text}</p>
          <Photos list={software.foundations.pics} />
          <h3 className={H3}>{software.modeler.title}</h3>
          <p className={BODY}>{software.modeler.text}</p>
          <Photos list={software.modeler.pics} cols="sm:grid-cols-2" />
        </Section>

        {/* Videos */}
        <Section id="videos" label="06 / Audiovisual collection · videos 01—11" title={videos.title}>
          <p className={BODY}>{videos.lead}</p>
          <div ref={player} className="flex max-w-4xl scroll-mt-10 flex-col gap-3">
            <span className={LABEL}>{film[0]}</span>
            <h3 className={H3}>{film[1]}</h3>
            <Video file={film[3]} poster={film[4]} label={film[1]} autoPlay={picked} />
            <p className="text-white/70">{film[5]}</p>
          </div>
          <FilmList title={videos.seriesTitle} list={videos.series} current={film[3]} onPick={pickFilm} />
          <FilmList title={videos.staticaTitle} list={videos.statica} current={film[3]} onPick={pickFilm} />
          <p className="max-w-3xl text-white/70">{videos.classNote}</p>
          <Photos list={[videos.caption]} cols="max-w-xl" />
          <p className={LABEL}>{videos.caption[1]}</p>
        </Section>

        {/* Hosts */}
        <Section id="anfitrioes" label={`07 / ${hosts.kicker} · collaboration`} title={hosts.title}>
          <p className={BODY}>{hosts.lead}</p>
          <Cards list={hosts.cards} />
          <h3 className={H3}>{hosts.skillsTitle}</h3>
          <p className={BODY}>{hosts.skillsLead}</p>
          <div className="flex flex-col gap-6">
            {hosts.skills.map(([level, items]) => (
              <div key={level} className="flex flex-col gap-3">
                <span className={LABEL}>{level}</span>
                <ul className="flex flex-wrap gap-2">
                  {items.map((it) => (
                    <li key={it} className={`border px-3 py-1 text-sm ${level === "Expert" ? "border-[#ff6a3d] text-[#ff6a3d]" : "border-white/20 text-white/80"}`}>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figure className="flex max-w-md flex-col gap-2">
            <img src={media(hosts.photo[0])} alt={hosts.photo[1]} loading="lazy" className="w-full bg-white/5 object-cover" />
            <figcaption className="text-sm text-white/70">{hosts.photo[2]}</figcaption>
          </figure>
          <div className="flex flex-col gap-6 border border-white/10 p-6 sm:p-10">
            <p className={LABEL}>{hosts.profile.heading}</p>
            <h3 className={H3}>{hosts.profile.name}</h3>
            <p className="text-white/60">{hosts.profile.sub}</p>
            <p className={LABEL}>{crea} · {email}</p>
            {hosts.profile.sections.map(([t, d]) => (
              <div key={t} className="flex flex-col gap-2">
                <h4 className="text-lg font-semibold">{t}</h4>
                <p className="max-w-3xl text-white/70">{d}</p>
              </div>
            ))}
            <div className="flex flex-col gap-2">
              <h4 className="text-lg font-semibold">How I can contribute</h4>
              <Lines list={hosts.profile.contribute} />
            </div>
          </div>
        </Section>

        {/* Rodapé */}
        <footer className={`${PAD} flex flex-col gap-6 border-t border-white/10 py-24`}>
          <p className={LABEL}>{footer.brand} · {footer.place}</p>
          <h2 className={H2}>{footer.title}</h2>
          <p className={LABEL}>E-mail</p>
          <a href={`mailto:${email}`} className={`${LINK} text-2xl font-semibold`}>{email} ↗</a>
          <nav className="flex flex-wrap gap-6 text-white/70">
            <a href="#inicio" className={LINK}>Back to top ↑</a>
            <a href="#pranchas" className={LINK}>Drawings ↑</a>
          </nav>
          <p className="max-w-xl text-sm text-white/50">{footer.note}</p>
          <p className="text-sm text-white/50">{footer.copy}</p>
        </footer>
      </div>
    </CursorPersonalizado>
  );
}
