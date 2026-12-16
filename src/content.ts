// Conteúdo do portfólio (texto original, em inglês), separado do layout.
const M = `${import.meta.env.BASE_URL}media/`;
export const media = (f: string) => M + f;

// Vídeos com legenda em inglês (arquivo <nome>.en.vtt ao lado do .mp4).
export const captioned = new Set<string>([
  "cargas.mp4",
  "projeto-estrutural.mp4",
  "arquitetura.mp4",
  "cad-tqs.mp4",
  "alvenaria-estrutural.mp4",
]);

export const email = "rdrstructural@gmail.com";
export const crea = "CREA PR-194341/D";

export const nav = [
  ["About", "about"],
  ["Services", "services"],
  ["Career", "career"],
  ["Drawings", "drawings"],
  ["Software", "software"],
  ["Videos", "videos"],
] as const;

export const hero = {
  kicker: "STATICA · Structural design",
  name: "Rodolfo Scalone Bordin",
  role: "Structural design engineer · Structures and foundations",
  base: "Civil Engineer · Londrina, Paraná, Brazil",
  data: [
    ["Registration", crea],
    ["Based in", "Londrina, PR · Brazil"],
    ["Focus", "Reinforced concrete"],
    ["Also", "Steel · Structural masonry"],
    ["BIM workflow", "TQS analysis · Revit detailing"],
    ["Languages", "Portuguese · English (TOEFL iBT 98)"],
  ],
};

export const about = {
  title: "Profile.",
  paragraphs: [
    "Civil engineer working in structural and foundation design: reinforced concrete, including tall buildings, structural masonry up to 8 stories, steel structures and retaining structures.",
    "Modeling and analysis in TQS and complete BIM detailing in Revit, with bills of quantities and a design report in every delivery. I also develop my own calculation and modeling tools in Python, among them the STATICA software.",
  ],
  workflow: ["Conception", "Analysis in TQS", "Revit (structure)", "Detailing", "Quantities and report"],
  tools: ["TQS V26", "Revit 2027", "Robot", "Eberick", "AutoCAD", "Metalcheck", "Tekla (basic)", "Ftool", "P-Calc", "SketchUp", "Excel", "MS Project", "Python", "HTML", "Java"],
};

export const services = [
  ["Reinforced concrete", "From high-end houses to tall buildings: formwork, rebar, foundations, sections and 3D."],
  ["Structural masonry", "Designs up to 8 stories, with modulation, block layout and verification."],
  ["Steel structures", "Roofs, warehouses, pavilions and steel houses, with connections and bases."],
  ["Foundations and retaining", "Footings, pile caps, retaining walls and anchored walls."],
  ["Structural assessment", "Evaluation of the stability of existing buildings."],
  ["Budget and complementary projects", "Construction budgets by region; residential plumbing and electrical design."],
  ["Consulting", "Support for people who are just starting in the field."],
  ["Delivery", "Complete drawing sheets, bill of quantities and design report."],
] as const;

export const career = [
  ["Feb 2025 – present", "Structural and foundation design engineer", "Self-employed · STATICA · Londrina, PR", "Structural design in reinforced concrete, steel and structural masonry, foundations and retaining structures. BIM detailing and development of my own software."],
  ["Apr 2024 – Oct 2024", "Construction helper", "Spencer · Tampa, FL, USA", "Construction work in the United States."],
  ["Jul 2023 – Apr 2024", "Construction site coordinator", "Said Construtora · Curitiba, PR", "Coordination of construction works."],
  ["Dec 2022 – Aug 2023", "Structural designer", "Structural design office · Londrina, PR", "Calculation, sizing and detailing of reinforced concrete structures."],
  ["Feb 2022 – Dec 2022", "Renovation coordinator", "BosseBosss Engenharia · Londrina, PR", "Renovations of Santander bank branches."],
] as const;

export const education = [
  ["2026", "Specialization in Reinforced Concrete Structures and Foundations", "Líbano"],
  ["2026", "Executive MBA in Project Management", "Líbano"],
  ["2019 – 2021", "Postgraduate degree in Construction Execution and Project Management", ""],
  ["2018", "BSc in Civil Engineering", "Centro Universitário Filadélfia"],
] as const;

export const standards = [
  ["NBR 6118", "Concrete structures"],
  ["NBR 6122", "Foundations"],
  ["NBR 6120", "Design loads"],
  ["NBR 6123", "Wind loads"],
  ["NBR 8681", "Actions and safety"],
  ["NBR 8800", "Steel structures"],
  ["NBR 14762", "Cold-formed steel"],
  ["NBR 16868", "Structural masonry"],
  ["NBR 7190", "Timber structures"],
  ["NBR 11682", "Slope stability"],
  ["NBR 5629", "Ground anchors"],
  ["NBR 7480", "Reinforcing steel"],
] as const;

export const logo = {
  label: "My brand",
  title: "Why STATICA?",
  image: ["hero.webp", "Drawing of the CCTV Headquarters in Beijing with a large S in the middle of its opening, the STATICA logo"],
  caption: "STATICA · the logo, an S inside the CCTV Headquarters in Beijing",
  paragraphs: [
    "The name comes from statics, the part of physics we study in engineering: the study of bodies at rest, in balance. A structure that stands still, carrying its loads and not moving, is exactly what a structural engineer designs.",
    "The S in the middle of the drawing comes from Scalone, my surname on my mother’s side. That is the S in Rodolfo Scalone Bordin.",
    "So the logo joins the two things I sign: the physics of a body at rest, and my family name.",
    "The building in the drawing is a real one, and it is Chinese: the CCTV Headquarters, in Beijing. It was designed by OMA, the office of Rem Koolhaas and Ole Scheeren, and it is about 234 m tall, with around 51 floors. It is not a tower pointing up: it is a loop.",
    "Its structure is what makes it special. Two towers lean toward each other and are joined at the base and at the top by an overhanging section, which cantilevers about 75 m in the air. The structural engineering was by Arup. The facade is a steel diagonal grid, a kind of tube around the building, and its pattern is not regular: the diagonals are denser where the forces are larger and lighter where they are smaller, so you can almost see the loads flowing through the structure.",
    "As a structural engineer, I find this building fascinating because it breaks the idea that a tall building has to be a simple tower. Placing the S in the middle of it was my own idea: the S sits in the opening of the loop, the empty space between the legs of the structure.",
  ],
};

export const drawings = {
  title: "Drawings and studies.",
  lead: "See how plans, sections and models help explain different building systems.",
  selected: [
    ["Reinforced concrete", "Seven-story building"],
    ["Steel structure", "Steel portal frame"],
    ["Plumbing design", "Water, sewer and rainwater"],
  ],
  filters: ["All", "Concrete", "Steel", "Masonry", "Drywall renovation", "Foundations", "Plumbing", "Fire safety", "Assessment"],
  note: "Click a drawing to open the full image and zoom in.",
  items: [
    ["edificio.webp", "Seven-story building", "Reinforced concrete"],
    ["framing.webp", "Commercial renovation", "Drywall framing"],
    ["aco.webp", "Steel portal frame", "Steel structure"],
    ["alvenaria.webp", "Modulation and modeling", "Structural masonry"],
    ["concreto.webp", "Shallow foundations", "Foundations"],
    ["piles.webp", "Pile layout", "Foundations"],
    ["hid-01.webp", "HID-01 · Cold water (sample project)", "Plumbing design"],
    ["hid-02.webp", "HID-02 · Hot water (sample project)", "Plumbing design"],
    ["hid-03.webp", "HID-03 · Sanitary sewer (sample project)", "Plumbing design"],
    ["hid-04.webp", "HID-04 · Rainwater (sample project)", "Plumbing design"],
    ["fire-safety.webp", "Exit and emergency lighting", "Fire safety"],
    ["structural-assessment.webp", "Inspection report sample", "Structural assessment"],
  ],
};

export const software = {
  title: "STATICA Structure.",
  lead1: "I made it myself. STATICA Structure is software produced by me, Rodolfo Scalone Bordin.",
  lead2:
    "It has modules for reinforced concrete, steel, timber, steel frame, structural masonry, retaining structures, foundations, decks, mixed structures and checking. Follow a reinforced concrete example from the plan and 3D model to internal force diagrams, rebar detailing and drawing sheets.",
  main: ["tela-desaprumo.webp", "Out-of-plumb (desaprumo) check per NBR 6118 in STATICA Structure"],
  modulePics: [
    ["module-concrete.jpg", "Reinforced concrete modeling"],
    ["module-steel.jpg", "Steel frame analysis"],
    ["module-foundations.jpg", "Pile cap detailing"],
  ],
  modulesTitle: "The modules of my software",
  modules: ["Reinforced concrete", "Steel", "Timber", "Steel frame (LSF)", "Structural masonry", "Retaining walls and tanks", "Foundations", "Deck", "Mixed structures", "Checking"],
  screensTitle: "Screens of my software",
  screens: [
    ["tela-concreto.webp", "Reinforced concrete: house with cantilevers, 3D model and piles"],
    ["tela-steel-frame.webp", "Steel frame (LSF): plan and 3D structure"],
    ["tela-alvenaria.webp", "Structural masonry: block family and four-story building"],
    ["tela-madeira-trelica.webp", "Timber: roof truss generated in 3D"],
    ["tela-madeira-estabilidade.webp", "Timber: global stability per NBR 7190"],
    ["tela-aco-arco.webp", "Steel: generation of a full arch structure"],
    ["tela-aco-deformada.webp", "Steel: deformed shape and displacements in 3D"],
    ["tela-reservatorio.webp", "Retaining structures: buried tank and reinforcement"],
    ["tela-conf-viga.png", "Beam check: loads, moment and shear"],
    ["tela-conf-pilar.png", "Column check: loads and second-order effects"],
    ["tela-modelador-concreto.webp", "Reinforced concrete: 15-story building, plan and 3D model side by side"],
    ["tela-mista-nucleo.webp", "Mixed structure: steel frame around a rigid concrete core"],
    ["tela-fundacoes.webp", "Foundations: soil borings, pile layout and 3D view"],
    ["tela-compatibilizacao-3d.webp", "Coordination: 3D clash detection between plumbing, electrical and architecture"],
    ["tela-eletrica-planta.webp", "Electrical design: lighting and circuit plan with a 3D view of the house"],
  ],
  atWorkTitle: "The software at work",
  // [legenda, arquivo de vídeo, pôster]
  atWork: [
    ["Reinforced concrete · from 3D model to drawings · 1:18", "st-concreto.mp4", "poster-st-concreto.jpg"],
    ["Steel structure and stair · 1:00", "st-metalica-escada.mp4", "poster-st-metalica-escada.jpg"],
    ["Timber design · frame and roof · 0:18", "st-madeira.mp4", "poster-st-madeira.jpg"],
    ["Time-lapse of the full coordination of a two-story house, from one of my projects made inside my software · 0:19", "st-sobrado-timelapse.mp4", "poster-st-sobrado-timelapse.jpg"],
    ["STATICA in a short video · 0:20", "st-reel.mp4", "poster-st-reel.jpg"],
  ] as (readonly [string, string, string])[],
  foundations: {
    title: "STATICA Foundations, also made by me",
    text: "Another piece of software produced by me. It designs foundations from the load plan, SPT soundings and load tests, with capacity, sizing, retaining and A1 drawing sheets.",
    pics: [
      ["tela-fund-planta3d.jpg", "Foundations: layout plan and 3D view of piles and caps (sample project)"],
      ["tela-fund-sondagem.jpg", "SPT boring logs, meter by meter"],
      ["tela-fund-prancha.jpg", "A1 drawing sheet of foundation caps"],
    ],
  },
  modeler: {
    title: "STATICA Modeler, also made by me",
    text: "My free-form 3D modeling program: draw on a plane, push and pull to give volume, families of doors, windows and roofs, rendering to image or video, and file exchange such as IFC and DXF.",
    pics: [
      ["tela-modelador-3d.jpg", "Modeler: house in 3D perspective (ready-made model)"],
      ["tela-modelador-planta.jpg", "House plan, with a cut at 1.2 m"],
    ],
  },
};

export const videos = {
  title: "Still Standing.",
  lead: "Ainda de Pé (“Still Standing”) is the YouTube channel I created to talk about engineering and the concepts of structural engineering. The name comes from the idea of a structure that stays standing. Here are my videos about structures, architecture and construction, along with demos of my software. The videos are narrated in Portuguese.",
  seriesTitle: "Ainda de Pé series",
  // [categoria, título, duração, arquivo de vídeo, pôster, descrição]
  series: [
    ["Architecture", "Architecture and structure", "7:30", "arquitetura.mp4", "filme-arquitetura.jpg", "Why architects should know the basics of structures. Many architects have little feel for how a structure really works, and sometimes none for the client's budget. The classic case is a huge cantilever on a house: it looks great in the render, but it is almost impossible to build with an ordinary reinforced concrete beam. It would need a prestressed beam, which is far more expensive and complex, and often does not fit the budget at all. When this is found late, the result is redesign, lost time, missed deadlines and money. A little structural knowledge from the start avoids all of that: column grid, beam depths, spans, cantilevers and load paths are decided together with the architecture, not fixed afterwards."],
    ["Construction", "Structural masonry", "8:48", "alvenaria-estrutural.mp4", "poster-alvenaria-estrutural.jpg", "A presentation on structural masonry."],
    ["Design", "Structural design", "8:19", "projeto-estrutural.mp4", "poster-projeto-estrutural.jpg", "A presentation on structural design."],
    ["Software", "Mastering CAD/TQS", "7:45", "cad-tqs.mp4", "poster-cad-tqs.jpg", "A presentation on working with CAD/TQS."],
  ] as (readonly string[])[],
  staticaTitle: "STATICA and engineering",
  classNote: "I created the videos “Structural engineering: the load path” and “Where loads come from” to teach basic structural design (concepção estrutural) to civil engineering students.",
  statica: [
    ["Structural modeling", "Steel and timber structures in STATICA", "0:16", "statica-steel-timber.mp4", "statica-steel-timber-poster.webp", "Silent demonstration of a steel truss roof and its color-coded analysis results, followed by a timber frame in 2D and 3D."],
    ["Structural engineering", "Structural engineering: the load path", "1:31", "structural-analysis.mp4", "structural-analysis-poster.webp", "Made by me for my basic structural design (concepção estrutural) classes for civil engineering students: the load path, internal forces and stability of a structure."],
    ["Structures", "Where loads come from", "0:39", "cargas.mp4", "poster-cargas.jpg", "Also made by me for my basic structural design classes for civil engineering students: the permanent and variable loads acting on a building."],
  ] as (readonly string[])[],
  caption: ["aindadepee.jpg", "Ainda de Pé (“Still Standing”) · my YouTube channel about structural engineering"],
};

export const footer = {
  title: "Let’s design your structure.",
  note: "STATICA is my logo: the personal brand I sign my projects and software with. It is not a company.",
  copy: "© 2026 STATICA · Eng. Rodolfo Scalone Bordin · CREA PR-194341/D",
};
