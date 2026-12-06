import { mountOrb } from './orb.js';
import './cursor.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const EN = document.documentElement.lang === 'en';
const asset = name => new URL('./media/' + name, import.meta.url).href;

// Entrada, esfera e revelação na rolagem
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const introLength = reduce.matches || sessionStorage.getItem('statica-entrada') ? 0 : 1060;
mountOrb($('.opening'), reduce, introLength);
if (introLength) {
  const loader = $('.loader');
  const count = loader.querySelector('strong');
  document.documentElement.classList.add('loading');
  const start = performance.now();
  const tick = now => {
    const p = Math.max(0, Math.min(1, (now - start) / introLength));
    count.textContent = String(Math.round(p * 100)).padStart(3, '0');
    if (p < 1) requestAnimationFrame(tick);
    else {
      sessionStorage.setItem('statica-entrada', '1');
      loader.classList.add('exit');
      document.documentElement.classList.remove('loading');
      document.documentElement.classList.add('entered');
      setTimeout(() => loader.remove(), 580);
    }
  };
  requestAnimationFrame(tick);
}
if (!reduce.matches) {
  document.documentElement.classList.add('motion');
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  $$('[data-reveal]').forEach(element => reveal.observe(element));
}

// Rolagem e relógio
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#percent').textContent = String(Math.round(max > 0 ? scrollY / max * 100 : 0)).padStart(2, '0') + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress, { passive: true });
updateProgress();

const formatter = new Intl.DateTimeFormat(EN ? 'en-GB' : 'pt-BR', { timeZone: 'America/Sao_Paulo', timeStyle: 'medium' });
const updateClock = () => { $('#clock').textContent = formatter.format(new Date()); };
updateClock();
setInterval(updateClock, 1000);

// Menu
const menu = $('#menu');
$('#menu-open').addEventListener('click', () => menu.showModal());
menu.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => menu.close()));

// Player da coleção de vídeos
const player = $('#film-player');

// Estudos selecionados
const studyLabels = EN ? ['Study focus', 'What the drawing shows', 'Scope'] : ['Foco do estudo', 'O que a prancha mostra', 'Escopo'];
const studiesPT = {
  edificio: {
    notes: [
      'Mostrar como a planta de um pavimento repetido se relaciona com o detalhamento dos elementos de concreto e com a fundação em estacas.',
      'Perspectiva 3D, planta de formas do pavimento-tipo, armação da viga V2 e do pilar P6, e plantas e cortes dos blocos B2 e B4.',
      'Estudo de portfólio para um edifício residencial modelo de 1.260 m², com térreo e seis pavimentos.',
    ],
    file: 'concrete-formwork-reinforcement.png',
    caption: 'Forma do pavimento-tipo e armadura do pilar P6',
  },
  aco: {
    notes: [
      'Representar a modulação dos pórticos e o contraventamento da cobertura, com detalhes das ligações e dos apoios.',
      'Perspectiva isométrica, elevação do pórtico típico, planta de cobertura, ligação viga–pilar e base do pilar.',
      'Estudo de portfólio para um galpão modelo de 12 × 24 m, com pórticos a cada 6 m.',
    ],
    file: 'steel-connections.png',
    caption: 'Ligação viga–pilar e base do pilar',
  },
  plumbing: {
    notes: [
      'Mostrar o percurso do esgoto do banheiro, da cozinha e da área de serviço até a rede externa de coleta.',
      'Planta da rede, isométrico de esgoto e ampliação do banheiro, com diâmetros, declividades e sentido de escoamento indicados.',
      'Recorte da prancha de esgoto sanitário e ventilação de uma residência térrea de exemplo.',
    ],
  },
};

const studiesEN = {
  edificio: {
    notes: [
      'Show how the plan of a repeated floor relates to the detailing of the concrete elements and to the pile foundation.',
      '3D perspective, typical-floor formwork plan, reinforcement of beam V2 and column P6, and plans and sections of pile caps B2 and B4.',
      'Portfolio study for a model residential building of 1,260 m², with ground floor and six upper floors.',
    ],
    file: 'concrete-formwork-reinforcement.png',
    caption: 'Typical-floor formwork and reinforcement of column P6',
  },
  aco: {
    notes: [
      'Represent the frame modulation and roof bracing, with details of the connections and supports.',
      'Isometric perspective, typical frame elevation, roof plan, beam–column connection and column base.',
      'Portfolio study for a model 12 × 24 m warehouse, with frames every 6 m.',
    ],
    file: 'steel-connections.png',
    caption: 'Beam–column connection and column base',
  },
  plumbing: {
    notes: [
      'Show the sewage path from the bathroom, kitchen and laundry to the external collection network.',
      'Network plan, sewage isometric and bathroom enlargement, with diameters, slopes and flow direction indicated.',
      'Excerpt of the sanitary sewer and venting sheet of a sample single-story house.',
    ],
  },
};
const studies = EN ? studiesEN : studiesPT;

// Pranchas
const details = $('#case-dialog');
function showDrawing(button) {
  const id = button.dataset.case;
  const study = studies[id];
  const title = button.querySelector('h3').textContent;
  $('#case-title').textContent = title;
  details.querySelector('.case-type').textContent = button.querySelector('.work-kind').textContent;
  $('#case-description').textContent = button.dataset.description;

  const notes = $('#case-notes');
  notes.hidden = !study;
  notes.replaceChildren(...(study?.notes ?? []).map((text, index) => {
    const entry = document.createElement('div');
    const label = document.createElement('dt');
    const explanation = document.createElement('dd');
    label.textContent = studyLabels[index];
    explanation.textContent = text;
    entry.append(label, explanation);
    return entry;
  }));

  $('#case-detail').hidden = !study?.file;
  if (study?.file) {
    $('#case-preview').src = asset(study.file);
    $('#case-preview').alt = study.caption;
    $('#case-caption').textContent = study.caption;
  }
  const full = asset(id + '-detalhe.webp');
  $('#case-sheet').src = full;
  $('#case-sheet').alt = title + ': ' + button.dataset.description;
  $('#case-full').href = full;
  details.showModal();
  details.scrollTop = 0;
}
for (const button of $$('[data-case]')) button.addEventListener('click', () => showDrawing(button));
for (const button of $$('[data-study]')) {
  button.addEventListener('click', () => showDrawing($(`[data-case="${button.dataset.study}"]`)));
}

// Filtros por disciplina
const cards = $$('[data-field]');
function applyFilter(filter) {
  for (const button of $$('[data-filter]')) button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  for (const card of cards) card.hidden = filter !== 'all' && card.dataset.field !== filter;
  $('#work-grid').classList.toggle('filtered', filter !== 'all');
  const count = cards.filter(card => !card.hidden).length;
  $('#filter-status').textContent = EN ? `${count} ${count === 1 ? 'drawing shown' : 'drawings shown'}.` : `${count} ${count === 1 ? 'prancha exibida' : 'pranchas exibidas'}.`;
  updateProgress();
}
for (const button of $$('[data-filter]')) button.addEventListener('click', () => applyFilter(button.dataset.filter));

// Coleção de vídeos
const options = $$('.film-option');
function chooseFilm(option) {
  if (option.getAttribute('aria-pressed') === 'true' && player.src) return;
  for (const item of options) item.setAttribute('aria-pressed', String(item === option));
  const title = option.querySelector('strong').textContent;
  $('#film-title').textContent = title;
  $('#film-kind').textContent = option.querySelector('.film-tag').textContent;
  $('#film-description').textContent = option.dataset.description;
  $('#film-error').hidden = true;
  player.pause();
  player.poster = asset(option.dataset.poster);
  player.src = asset(option.dataset.film + '.mp4');
  player.setAttribute('aria-label', title);
}
for (const option of options) {
  option.addEventListener('click', () => {
    chooseFilm(option);
    player.play().catch(() => {});
    if (matchMedia('(max-width: 900px)').matches) player.scrollIntoView({ block: 'center' });
  });
}
for (const link of $$('[data-watch]')) {
  link.addEventListener('click', () => chooseFilm($(`[data-film="${link.dataset.watch}"]`)));
}
// O primeiro vídeo só é baixado quando a pessoa aperta o play
player.src = asset('arquitetura.mp4');
player.addEventListener('error', () => { $('#film-error').hidden = false; });

// Um vídeo de cada vez: ao dar play em um, os outros pausam
document.addEventListener('play', event => {
  for (const video of $$('video')) if (video !== event.target) video.pause();
}, true);

// Anfitriões
const introductionPT = 'Olá! Sou Rodolfo Scalone Bordin, engenheiro civil do Paraná. Sou especializado em cálculo estrutural e tenho experiência prática em obras. Joguei vôlei competitivo por 15 anos como atleta federado e colaborei em projetos sociais com fotografia e transporte de materiais. Tenho interesse no seu projeto na Worldpackers e posso ajudar com tarefas práticas, atividades do dia a dia e o que mais combinarmos. Gostaria de saber o que a equipe precisa.';
const introductionEN = 'Hello! I am Rodolfo Scalone Bordin, a civil engineer from Paraná, Brazil. I specialize in structural calculation and have hands-on construction experience. I played competitive volleyball for 15 years as a registered athlete and have contributed to social projects with photography and transporting materials. I am interested in your project on Worldpackers and can help with practical tasks, day-to-day activities and whatever else we agree on. I would like to know what the team needs.';
const introduction = EN ? introductionEN : introductionPT;
$('#copy-intro').addEventListener('click', async () => {
  const fallback = $('#intro-fallback');
  const url = new URL(location.href);
  url.hash = '';
  const isPublic = url.protocol === 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  const message = isPublic ? `${introduction}\n\n${url.href}` : introduction;
  try {
    await navigator.clipboard.writeText(message);
    fallback.hidden = true;
    $('#copy-status').textContent = EN ? 'Introduction copied.' : 'Apresentação copiada.';
  } catch {
    fallback.value = message;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
    $('#copy-status').textContent = EN ? 'The text is selected and ready to copy.' : 'O texto está selecionado e pronto para copiar.';
  }
});
$('#print-brief').addEventListener('click', () => window.print());

// Fechamento das janelas (botão ou clique fora)
for (const dialog of $$('dialog')) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}
