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
  "jung.mp4",
]);

export const email = "rdrstructural@gmail.com";
export const crea = "CREA PR-194341/D";

export const nav = [
  ["About", "sobre"],
  ["STATICA", "logo"],
  ["My life", "vida"],
  ["Engineering", "engenharia"],
  ["Drawings", "pranchas"],
  ["Software", "software"],
  ["Videos", "videos"],
  ["Worldpackers", "anfitrioes"],
] as const;

export const intro = {
  kicker: "This page is about my whole life, with the goal of volunteering abroad with Worldpackers:",
  lead: "Engineering, volleyball, family, music and social projects.",
  tags: ["Engineering", "Sport", "Music", "Community"],
  title: ["Rodolfo Scalone Bordin.", "Far beyond engineering."],
};

export const presentation = {
  label: "My video",
  title: "Meet me.",
  side: "A message for Worldpackers hosts, in English.",
  // [legenda, arquivo de vídeo, pôster]
  video: ["My presentation video · 3:52", "apresentacao-worldpackers.mp4", "poster-apresentacao-worldpackers.jpg"],
};

export const about = {
  place: "Paraná, BR",
  hello: "Hello.",
  line1: "I am Rodolfo Scalone Bordin.",
  line2: "A civil engineer, and my life doesn’t stop there.",
  paragraphs: [
    "I am a civil engineer specialized in structural analysis and design. I have worked on many structural, electrical and plumbing projects, and I have hands-on experience in building construction.",
    "My postgraduate training covers construction management, reinforced concrete structures and foundations. I also have training in project management, and my English is almost fluent: not total yet, and I keep studying technical English to reach full fluency.",
    "I am also in the final stage of the Italian citizenship process. My hearing in Venice was already scheduled, and the process stalled around the time Donald Trump took office.",
    "STATICA is my logo: the personal brand I sign my projects and software with. It is not a company.",
  ],
};

export const logo = {
  label: "The logo / why the name",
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

export const story = {
  title: "Where I come from.",
  paragraphs: [
    "I lived on a farm in the countryside of Paraná until I was ten. Then my family moved to the city, and I arrived there very scared. I was a shy, quiet child, the kind who prefers not to draw attention.",
    "I have played sports since I was very young, all kinds of sports. Volleyball became the main one: from age 13 I played competitively, federated (registered with the federation) but never professional, until I was 28. I also played tennis.",
    "Meanwhile, out of the fear I felt in the city, I slowly built a self-defense. I put on a mask to fit in: I became outgoing, entertained people, tried to please everyone and pretended to be someone I was not, for a long time. It worked socially, but it was not me.",
    "Wearing that mask, I ended up entering a university course I did not want. It was not the path I had chosen for myself.",
    "Then I found myself in civil engineering. As a structural designer, my responsibility is to ensure the safety and the logic of every building. I design and detail the “skeleton” of structures (beams, slabs and columns), turning complex mathematical calculations into precise technical drawings so the construction team can build safely.",
    "After graduating and starting my professional life, I reflected and understood that the extroverted character did not represent who I am. Today I am in a very positive phase of self-discovery, accepting my true personality and my natural nuances.",
    "I play less volleyball now, but I still love being on the court, and I play beach tennis and pickleball. Influenced by my mother, who runs a gym with programs for children, I also had the opportunity to teach volleyball and futsal to kids, and being in that environment gives me a true sense of purpose. I feel my story combines the simplicity of growing up on a farm, the precision of structural engineering and the energy of sport.",
  ],
  photos1: [
    ["foto-15.png", "Youth volleyball team in white jerseys posing in an indoor court"],
    ["foto-24.png", "Volleyball team in blue jerseys posing on a court"],
    ["foto-16.png", "University team in green jerseys posing on a court"],
  ],
  experienceTitle: "My experience",
  experience: [
    ["Education and sport", "My teaching experience started early, at my family’s gym. As a coach of children’s volleyball and futsal, I learned a lot about relationships, patience and how to explain concepts in an accessible way."],
    ["Lessons and mentoring", "After graduating in Civil Engineering, I began giving private lessons in physics and structural design, helping students and professionals understand the practical logic behind engineering."],
    ["Construction and renovations", "In construction, I worked on large-scale builds, including residential and commercial buildings, as well as complex renovations such as bank branches. In these projects, precision and strict deadlines are essential."],
    ["Public projects", "I have also worked with public tenders, managing projects of social and urban impact, such as building and revitalizing public squares for local communities."],
  ],
  travelTitle: "Travel experiences",
  travel: [
    "My travels and experiences outside my hometown include international tourism, moves because of my career and living abroad. At 15, I took a memorable trip through Europe: Switzerland, London, Liverpool, Venice, Florence, Rome and Berlin. The demands of engineering also took me to live and work in several Brazilian cities, such as Porto Alegre, Campo Grande, Itajaí, Tijucas do Sul and Curitiba. I also lived for a while in the United States, where my sister lives, and worked building wooden decks and pergolas alongside my brother-in-law, which added practical, international experience to my background. Getting to know a piece of each culture I met, in the great European capitals at 15, in the different regions of Brazil where I put down roots to work, or in the intense immersion in the United States, was one of the biggest boosts to my personal and professional growth.",
    "Leaving the countryside of Paraná to broaden my horizons showed me that the world is immense and full of countless ways of seeing life. Every city I lived in, dealing with the pace of large construction projects in Porto Alegre, Campo Grande, Itajaí, Tijucas do Sul and Curitiba, or building wooden structures with my brother-in-law in the United States, demanded a huge capacity for adaptation from me. I learned that every place has its own rhythm, its unwritten rules and its own soul.",
    "That cultural immersion burst my bubbles and shaped how I see people and society. I came to understand that the diversity of thoughts and customs enriches any path in life. Whether spending time with children on the courts, talking with workers and clients on complex building sites, or seeking self-knowledge in adult life, that background gave me mental flexibility, empathy and a much more attentive ear for understanding others. In the end, every piece of culture I absorbed became part of who I am today, stitching my roots on the farm together with the versatility of someone who learned to get by anywhere in the world.",
  ],
  photos2: [
    ["foto-17.png", "Rodolfo and a friend walking along a street in Berlin in winter"],
    ["foto-13.png", "Rodolfo sitting on train tracks with forested hills behind him"],
  ],
  volunteerTitle: "Volunteering",
  volunteer1:
    "My path is intertwined with a strong sense of volunteering and social responsibility, which has always been present, even before I fully realized the impact of those actions. My first experiences came from home, accompanying and helping my father in his work as a physical education teacher, where I learned early the value of sharing knowledge and supporting the development of others. That vocation for sport and teaching stayed with me, and I kept living it by teaching volleyball in my town, encouraging sport and community integration.",
  photo3: ["foto-25.png", "Rodolfo with a group of women on a beach volleyball court"],
  volunteer2: [
    "At university, I took that commitment into engineering through a very special social program in which we built houses for low-income families using recycled materials. There I could combine the technique of my training with the desire to transform realities, seeing up close how engineering can be a powerful tool for social justice. These experiences, from helping in my father’s classes to community building, formed the basis of my interest in volunteering. They showed me that putting knowledge at the service of others is not just an act of giving, but an exchange that teaches us about empathy, resilience and, above all, about the positive impact we can have when we dedicate our time to doing something good.",
    "Faced with that emptiness, do I complain? No. And what is it, after all? There are people who don’t even have the chance to look around, because they need protection from war, they need food. They have no time for that, and a moment, a small piece of happiness, is the greatest gift they receive.",
  ],
  seekTitle: "What I seek",
  seek1: [
    "Even with everything I have told, all the knowledge I have, the sports I have played, the volunteering I have done and everything I have lived, I still feel I haven’t done much with my life. I am 32, and there is an emptiness in me that I am always trying to understand. Every now and then, like a star that suddenly appears, a voice tells me that maybe I don’t need to follow the path of being very successful like the rest of my family, and that instead I could live the things that give me moments of real happiness: helping people, making a difference in the world even when humanity seems to be falling apart every minute, putting a smile on someone’s face or helping feed those who are hungry.",
    "That makes me set aside a little of the vanity I have always had. I won’t lie: I am vain, I like looking good and dressing the way I want, but I realized that was never the path to happiness. Happiness also doesn’t have to be a total, constant state of perfection. I think the existential emptiness I feel may be pointing toward helping others, exchanging cultures, living experiences I never had the chance to live and connecting with real, genuine people, because today the world has become too automatic and fake.",
    "When I look for the origin of this desire, I go back to the farm where I lived at ten. It was there, in the countryside of Paraná, that I learned early what a simple, practical life is: following the routine of the place, helping with what needed to be done and valuing what you have. That simplicity never left me. Because of it, I feel at ease with practical work, with simple people and with any new routine, and I adapt easily wherever I am welcomed.",
  ],
  photos4: [
    ["foto-18.png", "Rodolfo sitting on a rock looking over a huge valley"],
    ["foto-23.png", "Rodolfo sitting on top of a hill with the mountain range behind him"],
  ],
  seek2:
    "That is why what I want now is very concrete. I want to get to know new cultures and new people, to understand up close how each one lives, what they eat, what they celebrate and how they see the world. I want to be welcomed, sit at the table, hear stories and learn from those who think differently from me. In my travels and in the cities where I lived, I saw that each place has its own rhythm and soul, and I feel I have still seen very little.",
  photos5: [
    ["foto-14.png", "Rodolfo and friends sitting together on a rock at the top of a mountain range"],
    ["foto-19.png", "Group climbing a tight forest trail with camping backpacks"],
    ["foto-22.png", "Rodolfo and a friend with arms open on the summit, mountains behind them"],
  ],
  seek3:
    "I also want to work, in any way and on any task. I can help on a building site, with maintenance and with keeping the house organized, take measurements and make sketches, carry materials, take photos, edit videos, teach what I know and learn what I don’t. I don’t seek status or comfort: I seek to be useful. For me, work is the best way to repay those who open their door to me, and it is in work that I feel whole.",
  photo6: ["foto-20.png", "Silhouette of Rodolfo photographing the sunset above the clouds"],
  seek4:
    "If I can leave something behind wherever I pass, I want it to be something good: a solid structure, a more organized home, a conversation that did someone good, a smile, a shared meal. After years of drawing the skeleton of buildings, I also want to dedicate myself to what supports people. I am open, with time, willingness and a desire to learn. If you believe I can help, it will be a pleasure to be welcomed.",
  photos7: [
    ["foto-12.png", "Rodolfo with arms open on top of a mountain, clouds behind him"],
    ["foto-21.png", "Rodolfo smiling with his dog"],
  ],
};

export const life = {
  title: "A whole life.",
  lead: "Engineering is one part. Volleyball, my family’s link with physical education, social projects and music also tell who I am.",
  cards: [
    ["15 years of competitive volleyball", "I played competitive volleyball as a federated athlete (registered with the federation, though never professionally) from age 13 to 28. Physical education is part of the training of my father, my mother and my sister. My mother runs a gym, and my sister has taught volleyball and guitar."],
    ["Social projects", "I contributed to several of my mother’s social projects, photographing activities and helping carry materials."],
    ["Music and the mind", "I play guitar and like reading about psychology, the mind and neurology."],
  ],
  momentsTitle: "Moments",
  // [arquivo, texto alternativo, legenda]
  moments: [
    ["momento-olimpico.jpg", "Rodolfo sitting in a Grêmio jacket on a plaza outside the Olímpico stadium", "Waiting for a Grêmio match at the Olímpico stadium."],
    ["momento-ensino-medio.jpg", "A large group of high school classmates posing and goofing around on a school court", "High school, in a public school, goofing around with my classmates."],
    ["momento-cachorra.jpg", "Rodolfo holding his small dog close to his face", "With my first dog, the one I was crazy about."],
    ["momento-gilmour.jpg", "David Gilmour and a bassist on stage in front of a huge round screen showing South America", "David Gilmour live, in 2015."],
    ["momento-irma.jpg", "Rodolfo with his sister, who is smiling and sticking out her tongue", "With my sister, who lives in the United States. I have not seen her for a long time."],
    ["momento-voluntariado.jpg", "Rodolfo in a blue hoodie and yellow cap sitting beside red earth during volunteer work", "During a volunteer work I was doing."],
    ["momento-roma.jpg", "Rodolfo and his sister posing in front of the Roman Forum columns in Rome", "With my sister in Rome."],
    ["momento-rede.jpg", "Two small children in a hammock, the older sister on top and the baby Rodolfo underneath", "My sister and me, very little, in a hammock. She is on top and I am underneath."],
    ["momento-pai-fazenda.jpg", "Rodolfo’s father sitting on the floor holding his two small children, at the farm", "My father holding my sister and me, at the farm."],
  ] as (readonly string[])[],
  mindNote:
    "I am a very strong enthusiast of psychology, and I read a lot. Carl Gustav Jung is my favorite author: I am a fan of his mysticism, his archetypes and the way he looks at the deepest layers of the human mind. That is why this video is here. It is a study of his analytical psychology, narrated in Portuguese, with English subtitles.",
  // [legenda, arquivo de vídeo, pôster]
  groups: [
    ["The mind", [["Psychology · The mind according to Jung · 6:52", "jung.mp4", "filme-jung.jpg"]]],
    [
      "Music and the stands",
      [
        ["Music · My guitar · 0:53", "violao.mp4", "poster-violao.jpg"],
        ["Football · The Grêmio crowd · 0:31", "estadio-torcida.mp4", "poster-estadio-torcida.jpg"],
        ["Football · Me in the stands · 0:19", "estadio-eu.mp4", "poster-estadio-eu.jpg"],
      ],
    ],
    [
      "More music",
      [
        ["Music · Guitar practice · 1:00", "violao-4.mp4", "poster-violao-4.jpg"],
        ["Music · Guitar practice · 0:36", "violao-5.mp4", "poster-violao-5.jpg"],
      ],
    ],
    [
      "More from the stands",
      [
        ["Football · The crowd sings · 0:48", "torcida-2.mp4", "poster-torcida-2.jpg"],
        ["Football · Jamais comparem · 0:41", "torcida-3.mp4", "poster-torcida-3.jpg"],
        ["Football · Pra fechar! · 0:18", "torcida-4.mp4", "poster-torcida-4.jpg"],
        ["Football · The stadium on match day · 0:34", "estadio-2.mp4", "poster-estadio-2.jpg"],
      ],
    ],
    ["Table tennis", [["Sport · Table tennis rematch · 0:12", "mesa-pingpong.mp4", "poster-mesa-pingpong.jpg"]]],
  ] as [string, (readonly [string, string, string])[]][],
};

export const engineering = {
  title: "Civil engineering.",
  lead: "My work covers structural calculation, complementary projects and construction execution.",
  services: [
    ["Structural design", "I analyze structures and prepare calculations and drawings in concrete, steel and structural masonry."],
    ["Foundations", "I study foundation solutions and detail elements such as isolated footings."],
    ["Electrical design", "I develop electrical designs as part of a building’s complementary projects."],
    ["Plumbing design", "I prepare drawings for building water and sewage installations."],
    ["Construction execution", "I work on site and connect design decisions to the stages of execution."],
    ["Project management", "I help organize scope, drawings and the information teams need to carry out the work."],
  ],
  expTitle: "Experience in construction and renovations.",
  exp: [
    ["Site coordination", "I supervised crews and services, followed the production of asphalt mix and coordinated the logistics of machinery and teams."],
    ["Renovation coordination", "I organized schedules, handled the purchase of materials and coordinated service providers."],
    ["Fieldwork in the United States", "I worked as a construction helper in masonry, general plumbing, decks and pergolas."],
  ],
};

export const drawings = {
  title: "Drawings and studies.",
  lead: "See how plans, sections and models help explain different building systems.",
  selected: [
    ["Reinforced concrete", "Seven-story building"],
    ["Steel structure", "Steel portal frame"],
    ["Plumbing design", "Residential sanitary sewer"],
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
    ["plumbing.webp", "Residential sanitary sewer", "Plumbing design"],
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

export const hosts = {
  kicker: "For Worldpackers hosts",
  title: "How I can help.",
  lead: "I lived on a farm at ten and I adapt to every kind of practical, everyday work. When I am welcomed into your home or your project, I can help wherever needed and follow the routine of the household or the team.",
  cards: [
    ["Practical, everyday work", "Helping with day-to-day tasks, with measurements, organizing materials and maintenance agreed with the team."],
    ["Drawings and documentation", "Preparing sketches, recording measurements and organizing the information the team needs for the next stages."],
    ["Photography, video and social media", "Photographing activities, editing short videos and managing social media to show the team’s work and reach more people."],
    ["AI, agents and code", "I know how to work with AI, with AI agents and with code. I can pull and adapt programming code to build real projects, automate repetitive tasks and set up simple websites or tools for the team."],
    ["Teaching math and physics", "As a structural engineer, I work with physics, calculus and mathematics all the time. I can turn that into simple, fun explanations and give math and physics lessons to children and young people, as I already do with private lessons and mentoring."],
  ],
  skillsTitle: "My skills",
  skillsLead: "These are the skills I selected on Worldpackers, with my honest level for each one.",
  skills: [
    ["Expert", ["Music", "Pet sitting", "Teaching sports"]],
    [
      "Some experience",
      ["Animal care", "Arts", "Cleaning help", "Writing content", "Meal preparation", "Farming and harvesting", "Gardening", "Construction and repairs", "Housekeeping", "Kitchen helper", "Night shift", "Painting and decoration", "Event and party organization", "Photography", "Reception", "Social media", "Social work", "Teaching languages", "Video production", "Web development"],
    ],
    ["Want to learn", ["Administration", "Bartending", "Childcare", "Elderly care", "Local guide"]],
  ] as [string, string[]][],
  photo: ["tenda.png", "Rodolfo next to a blue tent in the mountains, above a sea of clouds", "Camping above the clouds"],
  profile: {
    heading: "Traveler profile, for Worldpackers hosts",
    name: "Rodolfo Scalone Bordin",
    sub: "Civil engineer · Paraná, Brazil",
    sections: [
      ["Education and experience", "Civil engineer specialized in structural calculation and design, with experience in electrical and plumbing installations, construction execution and project management. My postgraduate training covers construction execution, reinforced concrete and foundations. My daily work is full of physics, calculus and mathematics, so I can also teach these subjects, including to children."],
      ["Own software", "I developed STATICA Structure, software of my own authorship with modules for reinforced concrete, steel, timber, steel frame, structural masonry, retaining structures, foundations, decks, mixed structures and checking. I also made STATICA Foundations and STATICA Modeler."],
      ["Sport and community", "I played competitive volleyball for 15 years as a federated athlete, though never professionally. In my mother’s social projects, I helped with photography and transporting materials. I lived on a farm at ten and feel at ease with practical work and varied routines."],
      ["AI and code", "I work with AI, AI agents and code, and I can pull programming code to build projects. This portfolio was made this way, with front-end web code and Python. I keep improving every day with Claude Code, automating tasks and making work easier for the many people who need it and have no access to technology and learning."],
      ["Languages", "Portuguese. Almost fluent English (not total yet), with ongoing study of technical English to reach fluency."],
    ] as [string, string][],
    contribute: [
      "Support day-to-day tasks, take measurements, organize materials and help with maintenance agreed with the team.",
      "Prepare sketches, organize documentation and record the progress of the work.",
      "Photograph activities, edit short videos and help transport materials.",
      "Manage social media and build simple websites or automations with AI and code, to help the project and the community.",
      "Give math and physics lessons to children, and teach sports, using my daily work with physics and calculation.",
    ],
  },
};

export const footer = {
  title: "Shall we build a future of hope?",
  place: "Paraná · Brazil",
  brand: "STATICA / Life and engineering",
  note: "STATICA is my logo: the personal brand I sign my projects and software with. It is not a company.",
  copy: "© 2026 STATICA · Eng. Rodolfo Scalone Bordin · CREA PR-194341/D",
};
