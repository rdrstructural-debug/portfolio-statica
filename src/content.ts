// Conteúdo do portfólio (em português), separado do layout.
const M = `${import.meta.env.BASE_URL}media/`;
export const media = (f: string) => M + f;

export const email = "rdrstructural@gmail.com";
export const crea = "CREA PR-194341/D";

export const nav = [
  ["Sobre", "about"],
  ["Serviços", "services"],
  ["Carreira", "career"],
  ["Projetos", "drawings"],
  ["Software", "software"],
  ["Vídeos", "videos"],
] as const;

export const hero = {
  kicker: "STATICA · Projeto estrutural",
  name: "Rodolfo Scalone Bordin",
  role: "Engenheiro projetista · Estruturas e fundações",
  base: "Engenheiro Civil · Londrina, Paraná, Brasil",
  data: [
    ["Registro", crea],
    ["Base", "Londrina, PR · Brasil"],
    ["Foco", "Concreto armado"],
    ["Também", "Aço · Alvenaria estrutural"],
    ["Fluxo BIM", "Análise no TQS · Detalhamento no Revit"],
    ["Idiomas", "Português · Inglês (TOEFL iBT 98)"],
  ],
};

export const about = {
  title: "Perfil.",
  paragraphs: [
    "Engenheiro civil com atuação em projeto estrutural e de fundações: concreto armado, inclusive edifícios altos, alvenaria estrutural até 8 pavimentos, estruturas metálicas e contenções.",
    "Modelagem e análise no TQS e detalhamento BIM completo no Revit, com quantitativos e memorial de cálculo em todas as entregas. Também desenvolvo minhas próprias ferramentas de cálculo e modelagem em Python, entre elas os softwares STATICA.",
  ],
  workflow: ["Concepção", "Análise no TQS", "Revit (estrutura)", "Detalhamento", "Quantitativos e memorial"],
  tools: ["TQS V26", "Revit 2027", "Robot", "Eberick", "AutoCAD", "Metalcheck", "Tekla (básico)", "Ftool", "P-Calc", "SketchUp", "Excel", "MS Project", "Python", "HTML", "Java"],
};

export const services = [
  ["Concreto armado", "De casas de alto padrão a edifícios altos: fôrmas, armaduras, fundações, cortes e 3D."],
  ["Alvenaria estrutural", "Projetos até 8 pavimentos, com modulação, paginação de blocos e verificações."],
  ["Estruturas metálicas", "Coberturas, galpões, pavilhões e casas em aço, com ligações e bases."],
  ["Fundações e contenções", "Sapatas, blocos sobre estacas, muros de arrimo e cortinas atirantadas."],
  ["Laudos estruturais", "Avaliação da estabilidade de edificações existentes."],
  ["Orçamento e complementares", "Orçamentos de obra por região; projetos hidráulico e elétrico residenciais."],
  ["Consultoria", "Apoio para quem está começando na área."],
  ["Entrega", "Pranchas completas, lista de quantitativos e memorial de cálculo."],
] as const;

export const career = [
  ["Fev 2025 – atual", "Engenheiro projetista de estruturas e fundações", "Autônomo · STATICA · Londrina, PR", "Projetos estruturais em concreto armado, aço e alvenaria estrutural, fundações e contenções. Detalhamento BIM e desenvolvimento de softwares próprios."],
  ["Abr 2024 – Out 2024", "Ajudante de obra", "Spencer · Tampa, FL, EUA", "Trabalho em obras nos Estados Unidos."],
  ["Jul 2023 – Abr 2024", "Coordenador de obra", "Said Construtora · Curitiba, PR", "Coordenação de obras."],
  ["Dez 2022 – Ago 2023", "Projetista estrutural", "Escritório de projetos estruturais · Londrina, PR", "Cálculo, dimensionamento e detalhamento de estruturas de concreto armado."],
  ["Fev 2022 – Dez 2022", "Coordenador de reformas", "BosseBosss Engenharia · Londrina, PR", "Reformas de agências do banco Santander."],
] as const;

export const education = [
  ["2026", "Especialização em Estruturas de Concreto Armado e Fundações", "Líbano"],
  ["2026", "MBA Executivo em Gestão de Projetos", "Líbano"],
  ["2019 – 2021", "Pós-graduação em Execução de Obras e Gerenciamento de Projetos", ""],
  ["2018", "Graduação em Engenharia Civil", "Centro Universitário Filadélfia"],
] as const;

export const standards = [
  ["NBR 6118", "Estruturas de concreto"],
  ["NBR 6122", "Fundações"],
  ["NBR 6120", "Ações e cargas"],
  ["NBR 6123", "Forças do vento"],
  ["NBR 8681", "Ações e segurança"],
  ["NBR 8800", "Estruturas de aço"],
  ["NBR 14762", "Perfis formados a frio"],
  ["NBR 16868", "Alvenaria estrutural"],
  ["NBR 7190", "Estruturas de madeira"],
  ["NBR 11682", "Estabilidade de encostas"],
  ["NBR 5629", "Tirantes ancorados"],
  ["NBR 7480", "Aço para armaduras"],
] as const;

export const logo = {
  label: "Minha marca",
  title: "Por que STATICA?",
  image: ["hero.webp", "Desenho da sede da CCTV, em Pequim, com um grande S no meio do vão: a logo STATICA"],
  caption: "STATICA · a logo, um S dentro da sede da CCTV em Pequim",
  paragraphs: [
    "O nome vem da estática, a parte da física que estudamos na engenharia: o estudo dos corpos em repouso, em equilíbrio. Uma estrutura que fica parada, levando as cargas sem se mover, é exatamente o que o engenheiro estrutural projeta.",
    "O S no meio do desenho vem de Scalone, meu sobrenome por parte de mãe. É o S de Rodolfo Scalone Bordin.",
    "A logo junta, então, as duas coisas que eu assino: a física de um corpo em repouso e o nome da minha família.",
    "O edifício do desenho existe, e é chinês: a sede da CCTV, em Pequim. Foi projetado pelo OMA, escritório de Rem Koolhaas e Ole Scheeren, e tem cerca de 234 m de altura, com aproximadamente 51 andares. Não é uma torre apontando para cima: é um laço.",
    "A estrutura é o que o torna especial. Duas torres inclinadas uma em direção à outra, unidas na base e no topo por um trecho em balanço, que avança cerca de 75 m no ar. A engenharia estrutural foi da Arup. A fachada é uma malha diagonal de aço, uma espécie de tubo em volta do edifício, e o padrão não é regular: as diagonais são mais densas onde os esforços são maiores e mais espaçadas onde são menores, então quase dá para ver as cargas descendo pela estrutura.",
    "Como engenheiro estrutural, acho esse edifício fascinante porque ele quebra a ideia de que um prédio alto precisa ser uma torre simples. Colocar o S no meio dele foi ideia minha: o S fica no vão do laço, no espaço vazio entre as pernas da estrutura.",
  ],
};

export const drawings = {
  title: "Projetos e estudos.",
  lead: "Veja como plantas, cortes e modelos ajudam a explicar diferentes sistemas construtivos.",
  selected: [
    ["Concreto armado", "Edifício de sete pavimentos"],
    ["Estrutura metálica", "Pórtico de aço"],
    ["Projeto hidrossanitário", "Água, esgoto e pluvial"],
  ],
  filters: ["Todos", "Concreto", "Aço", "Alvenaria", "Reforma em drywall", "Fundações", "Hidráulica", "Incêndio", "Laudos"],
  note: "Clique em um desenho para abrir a imagem completa e ampliar.",
  items: [
    ["edificio.webp", "Edifício de sete pavimentos", "Concreto armado"],
    ["framing.webp", "Reforma comercial", "Drywall"],
    ["aco.webp", "Pórtico de aço", "Estrutura metálica"],
    ["alvenaria.webp", "Modulação e modelagem", "Alvenaria estrutural"],
    ["concreto.webp", "Fundações rasas", "Fundações"],
    ["piles.webp", "Locação de estacas", "Fundações"],
    ["hid-01.webp", "HID-01 · Água fria (projeto exemplo)", "Projeto hidrossanitário"],
    ["hid-02.webp", "HID-02 · Água quente (projeto exemplo)", "Projeto hidrossanitário"],
    ["hid-03.webp", "HID-03 · Esgoto sanitário (projeto exemplo)", "Projeto hidrossanitário"],
    ["hid-04.webp", "HID-04 · Águas pluviais (projeto exemplo)", "Projeto hidrossanitário"],
    ["fire-safety.webp", "Saídas e iluminação de emergência", "Segurança contra incêndio"],
    ["structural-assessment.webp", "Exemplo de laudo de vistoria", "Laudo estrutural"],
  ],
};

export const software = {
  title: "STATICA Estrutural.",
  lead1: "Eu mesmo fiz. O STATICA Estrutural é um software produzido por mim, Rodolfo Scalone Bordin.",
  lead2:
    "Tem módulos para concreto armado, aço, madeira, steel frame, alvenaria estrutural, contenções, fundações, deck, estruturas mistas e verificações. Acompanhe um exemplo em concreto armado: da planta e do modelo 3D aos diagramas de esforços, detalhamento das armaduras e pranchas.",
  main: ["tela-desaprumo.webp", "Verificação de desaprumo pela NBR 6118 no STATICA Estrutural"],
  modulePics: [
    ["module-concrete.jpg", "Modelagem em concreto armado"],
    ["module-steel.jpg", "Análise de pórtico metálico"],
    ["module-foundations.jpg", "Detalhamento de bloco sobre estacas"],
  ],
  modulesTitle: "Os módulos do meu software",
  modules: ["Concreto armado", "Aço", "Madeira", "Steel frame (LSF)", "Alvenaria estrutural", "Muros e reservatórios", "Fundações", "Deck", "Estruturas mistas", "Verificações"],
  screensTitle: "Telas do meu software",
  screens: [
    ["tela-concreto.webp", "Concreto armado: casa com balanços, modelo 3D e estacas"],
    ["tela-steel-frame.webp", "Steel frame (LSF): planta e estrutura 3D"],
    ["tela-alvenaria.webp", "Alvenaria estrutural: família de blocos e edifício de quatro pavimentos"],
    ["tela-madeira-trelica.webp", "Madeira: treliça de cobertura gerada em 3D"],
    ["tela-madeira-estabilidade.webp", "Madeira: estabilidade global pela NBR 7190"],
    ["tela-aco-arco.webp", "Aço: geração de uma estrutura em arco"],
    ["tela-aco-deformada.webp", "Aço: deformada e deslocamentos em 3D"],
    ["tela-reservatorio.webp", "Contenções: reservatório enterrado e armaduras"],
    ["tela-conf-viga.png", "Verificação de viga: cargas, momento e cortante"],
    ["tela-conf-pilar.png", "Verificação de pilar: cargas e efeitos de segunda ordem"],
    ["tela-modelador-concreto.webp", "Concreto armado: edifício de 15 pavimentos, planta e modelo 3D lado a lado"],
    ["tela-mista-nucleo.webp", "Estrutura mista: esqueleto de aço em torno de núcleo rígido de concreto"],
    ["tela-fundacoes.webp", "Fundações: sondagens, locação de estacas e vista 3D"],
    ["tela-compatibilizacao-3d.webp", "Compatibilização: detecção de interferências em 3D entre hidráulica, elétrica e arquitetura"],
    ["tela-eletrica-planta.webp", "Projeto elétrico: planta de iluminação e circuitos com vista 3D da casa"],
  ],
  atWorkTitle: "O software em uso",
  // [legenda, arquivo de vídeo, pôster]
  atWork: [
    ["Concreto armado · do modelo 3D às pranchas · 1:18", "st-concreto.mp4", "poster-st-concreto.jpg"],
    ["Estrutura metálica e escada · 1:00", "st-metalica-escada.mp4", "poster-st-metalica-escada.jpg"],
    ["Projeto em madeira · pórtico e cobertura · 0:18", "st-madeira.mp4", "poster-st-madeira.jpg"],
    ["Time-lapse da compatibilização geral de um sobrado, de um dos meus projetos feitos no meu software · 0:19", "st-sobrado-timelapse.mp4", "poster-st-sobrado-timelapse.jpg"],
    ["STATICA em um vídeo curto · 0:20", "st-reel.mp4", "poster-st-reel.jpg"],
  ] as (readonly [string, string, string])[],
  foundations: {
    title: "STATICA Fundações, também feito por mim",
    text: "Outro software produzido por mim. Projeta fundações a partir da planta de cargas, sondagens SPT e provas de carga, com capacidade de carga, dimensionamento, contenções e pranchas A1.",
    pics: [
      ["tela-fund-planta3d.jpg", "Fundações: planta de locação e vista 3D das estacas e blocos (projeto exemplo)"],
      ["tela-fund-sondagem.jpg", "Boletins de sondagem SPT, metro a metro"],
      ["tela-fund-prancha.jpg", "Prancha A1 de blocos de fundação"],
    ],
  },
  modeler: {
    title: "STATICA Modelador, também feito por mim",
    text: "Meu programa de modelagem 3D livre: desenhar em um plano, puxar e empurrar para dar volume, famílias de portas, janelas e telhados, renderização em imagem ou vídeo e troca de arquivos como IFC e DXF.",
    pics: [
      ["tela-modelador-3d.jpg", "Modelador: casa em perspectiva 3D (modelo pronto)"],
      ["tela-modelador-planta.jpg", "Planta da casa, com corte a 1,2 m"],
    ],
  },
};

export const videos = {
  title: "Ainda de Pé.",
  lead: "Ainda de Pé é o canal no YouTube que criei para falar de engenharia e dos conceitos de engenharia estrutural. O nome vem da ideia de uma estrutura que continua em pé. Aqui estão meus vídeos sobre estruturas, arquitetura e construção, além de demonstrações dos meus softwares.",
  seriesTitle: "Série Ainda de Pé",
  // [categoria, título, duração, arquivo de vídeo, pôster, descrição]
  series: [
    ["Arquitetura", "Arquitetura e estrutura", "7:30", "arquitetura.mp4", "filme-arquitetura.jpg", "Por que o arquiteto precisa saber o básico de estruturas. Muitos arquitetos não têm noção de como a estrutura funciona de verdade e, às vezes, nem do orçamento do cliente. O caso clássico é um balanço enorme numa casa: fica lindo no render, mas é quase impossível de fazer com uma viga comum de concreto armado. Seria preciso uma viga protendida, muito mais cara e complexa, que muitas vezes nem cabe no orçamento. Quando isso é descoberto tarde, o resultado é retrabalho, tempo perdido, prazo estourado e dinheiro. Um pouco de conhecimento estrutural desde o início evita tudo isso: malha de pilares, altura de vigas, vãos, balanços e caminho das cargas são decididos junto com a arquitetura, e não consertados depois."],
    ["Obra", "Alvenaria estrutural", "8:48", "alvenaria-estrutural.mp4", "poster-alvenaria-estrutural.jpg", "Uma apresentação sobre alvenaria estrutural."],
    ["Projeto", "Projeto estrutural", "8:19", "projeto-estrutural.mp4", "poster-projeto-estrutural.jpg", "Uma apresentação sobre projeto estrutural."],
    ["Software", "Dominando o CAD/TQS", "7:45", "cad-tqs.mp4", "poster-cad-tqs.jpg", "Uma apresentação sobre como trabalhar com o CAD/TQS."],
  ] as (readonly string[])[],
  staticaTitle: "STATICA e engenharia",
  classNote: "Criei os vídeos “Engenharia estrutural: o caminho das cargas” e “De onde vêm as cargas” para dar aula de concepção estrutural básica a alunos de engenharia civil.",
  statica: [
    ["Modelagem estrutural", "Estruturas de aço e madeira no STATICA", "0:16", "statica-steel-timber.mp4", "statica-steel-timber-poster.webp", "Demonstração sem som de uma cobertura em treliça de aço, com os resultados da análise em cores, seguida de um pórtico de madeira em 2D e 3D."],
    ["Engenharia estrutural", "Engenharia estrutural: o caminho das cargas", "1:31", "structural-analysis.mp4", "structural-analysis-poster.webp", "Feito por mim para as minhas aulas de concepção estrutural básica para alunos de engenharia civil: o caminho das cargas, os esforços internos e a estabilidade de uma estrutura."],
    ["Estruturas", "De onde vêm as cargas", "0:39", "cargas.mp4", "poster-cargas.jpg", "Também feito por mim para as minhas aulas de concepção estrutural básica: as cargas permanentes e variáveis que atuam em um edifício."],
  ] as (readonly string[])[],
  caption: ["aindadepee.jpg", "Ainda de Pé · meu canal no YouTube sobre engenharia estrutural"],
};

export const footer = {
  title: "Vamos projetar a sua estrutura.",
  note: "STATICA é a minha logo: a marca pessoal com a qual assino meus projetos e softwares. Não é uma empresa.",
  copy: "© 2026 STATICA · Eng. Rodolfo Scalone Bordin · CREA PR-194341/D",
};
