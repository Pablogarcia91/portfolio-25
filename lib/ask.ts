// The answers behind the home page. Everything comes from lib/content.ts and lib/projects.ts:
// a question is matched to a topic, and the topic returns words plus a block to show.
// `answer()` covers the suggested questions. What visitors type goes to Claude (app/api/ask), whose
// words come back through `fromModel()` with the same blocks; if it fails, `answer()` steps in.
import { contact, experience, now } from '@/lib/content';
import { projects } from '@/lib/projects';
import type { PaletteName } from '@/lib/thermal';

export type Block =
  | { type: 'work' }
  | { type: 'project'; slug: string }
  | { type: 'experience'; companies?: string[] }
  | { type: 'education' }
  | { type: 'languages' }
  | { type: 'side' }
  | { type: 'contact'; question?: string }
  | { type: 'wrapped' }
  | { type: 'office' };

export type Answer = { text: string; block?: Block; palette: PaletteName; next: string[]; ai?: boolean };

// How each project looks and is called on this page
// `icons`: the main 3D icon of its tile and the small one that pops out on hover
export const looks: Record<string, { palette: PaletteName; seed: number; ask: string; icons: [string, string] }> = {
  'Investments-dashboard': { palette: 'violet', seed: 1.3, ask: 'Tell me about Financial Dashboard', icons: ['bar_chart', 'coin'] },
  'energy-platform': { palette: 'sun', seed: 4.6, ask: 'Tell me about Energy Storage', icons: ['battery', 'high_voltage'] },
  'cars-marketplace': { palette: 'leaf', seed: 7.9, ask: 'Tell me about Creditas Auto', icons: ['automobile', 'key'] },
  'core-platform': { palette: 'tide', seed: 11.2, ask: 'Tell me about Lucera Energía', icons: ['house', 'light_bulb'] },
};

export const starters = [
  'Play my career, wrapped',
  'Where have you worked?',
  'How do you use AI?',
  'Do you like The Office?',
];

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');

const project = (slug: string, words: RegExp, next: string[]): Topic => {
  const sheet = projects.find((s) => s.slug === slug)!;
  return {
    words,
    weight: 3,
    reply: () => ({
      text: `${sheet.summary} ${sheet.problem}\n\nThis is the short version. The full case study is on its way.`,
      block: { type: 'project', slug },
      palette: looks[slug].palette,
      next,
    }),
  };
};

type Topic = { words: RegExp; weight?: number; reply: (question: string) => Answer };

// Questions can come in English or Spanish; `words` is tested against text without accents
const topics: Topic[] = [
  project('Investments-dashboard', /\b(vega|financial dashboard|investments?|investors?|funds?|fintech|finance|inversion(es)?|fondos?|finanzas)\b/g, [
    looks['cars-marketplace'].ask,
    'How do you use AI?',
    'How can I contact you?',
  ]),
  project('energy-platform', /\b(energy storage|elmeunebot|batter(y|ies)|storage|plant|operators?|baterias?|planta)\b/g, [
    looks['core-platform'].ask,
    'Where have you worked?',
    'How do you work?',
  ]),
  project('cars-marketplace', /\b(creditas|cars?|marketplace|brazil|brasil|coches?|sao paulo)\b/g, [
    looks['Investments-dashboard'].ask,
    'How do you work?',
    'What languages do you speak?',
  ]),
  project('core-platform', /\b(lucera|households?|home energy|consumption|consumo|hogar(es)?)\b/g, [
    'Which design systems have you built?',
    looks['energy-platform'].ask,
    'How can I contact you?',
  ]),
  {
    words: /\b(the office|michael scott|dwight|schrute|jim halpert|kelly kapoor|stanley hudson|creed|dunder mifflin|thats what she said|jokes?|chistes?|easter egg|quotes?)\b/g,
    weight: 4,
    reply: () => ({
      text: 'You found my favourite corner of the site.',
      block: { type: 'office' },
      palette: 'pablo',
      next: ['Are you a fun guy?', 'Play my career, wrapped', 'Show me your work'],
    }),
  },
  {
    words: /\b(wrapped|spotify|numbers?|stats?|statistics|summary|resumen|numeros)\b/g,
    weight: 3,
    reply: () => ({
      text: 'Here is my career so far, in five cards. Sit back, they play on their own.',
      block: { type: 'wrapped' },
      palette: 'pablo',
      next: ['Where have you worked?', 'Show me your work', 'How can I contact you?'],
    }),
  },
  {
    words: /\b(design systems?|components?|tokens|neon|vui|sistemas? de diseno|componentes)\b/g,
    weight: 2,
    reply: () => ({
      text: 'Two of them. At Lucera Energía I designed and built Neon, the system behind the app, the landing pages and the web pieces. At Vega Investments I am building VUI, which carries the investment platform.\n\nI also taught this for two years at IEM Business School: components with interactive variants, and how to prototype with them.',
      block: { type: 'experience', companies: ['Vega Investments', 'IEM Business School', 'Lucera Energía'] },
      palette: 'tide',
      next: [looks['core-platform'].ask, 'How do you use AI?', 'Where have you worked?'],
    }),
  },
  {
    words: /\b(ai|ia|artificial|vibe|vibecod\w*|coding|code|programa\w*|claude|codex|chatgpt|llm|prototyp\w*|prototip\w*)\b/g,
    weight: 2,
    reply: () => ({
      text: 'As a working tool. At Vega Investments I blend design engineering with vibe coding, and I prototype with AI to get from a concept to a working flow faster.\n\nOutside work I build small things of my own. These are live, go and try them.',
      block: { type: 'side' },
      palette: 'violet',
      next: [looks['Investments-dashboard'].ask, 'Which design systems have you built?', 'How do you work?'],
    }),
  },
  {
    words: /\b(process|method\w*|approach|research|discovery|how do you work|metodo\w*|proceso|investigacion|como trabajas)\b/g,
    weight: 3,
    reply: () => ({
      text: 'I look for the gap between how a system works and how people actually think, then close it.\n\nIn practice: continuous discovery next to Product and Engineering, flows and prototypes early, real users in front of them, and results tracked against the metrics that matter. The clearest example is Creditas, where I worked that way across València and São Paulo.',
      block: { type: 'project', slug: 'cars-marketplace' },
      palette: 'leaf',
      next: ['Which design systems have you built?', 'How do you use AI?', 'Show me your work'],
    }),
  },
  {
    words: /\b(side projects?|personal projects?|apps?|beats?|beaver|keyboard|tail lights?|gastos|escuela 21|blackjack|terminal|flamingos|proyectos personales)\b/g,
    weight: 2,
    reply: () => ({
      text: 'Things I build outside of work: experiments, tools and fun ideas. All six are live.',
      block: { type: 'side' },
      palette: 'sun',
      next: ['Are you a fun guy?', 'How do you use AI?', 'Show me your work'],
    }),
  },
  {
    words: /\b(fun|funny|hobb(y|ies)|free time|basket(ball)?|baloncesto|dog|perro|turk|cook\w*|cocina\w*|joker|personal(ity)?|divertido|aficiones)\b/g,
    weight: 2,
    reply: () => ({
      text: 'I like to think so. Statistics lover, old hooper, owner of Turk the dog, good Joker and a bad cook.\n\nStatistics and basketball meet in Flamingos Basketball, the site with the game stats of my own team.',
      block: { type: 'side' },
      palette: 'pablo',
      next: ['Play my career, wrapped', 'What languages do you speak?', 'How can I contact you?'],
    }),
  },
  {
    words: /\b(languages?|english|spanish|portuguese|valencian|catalan|speak|idiomas?|ingles|hablas|portugues)\b/g,
    weight: 2,
    reply: () => ({
      text: 'Four. Spanish and Valencian are native, English is what I use at Vega Investments, and Portuguese is the language of the Creditas team in São Paulo.',
      block: { type: 'languages' },
      palette: 'leaf',
      next: [looks['cars-marketplace'].ask, 'What did you study?', 'Where have you worked?'],
    }),
  },
  {
    words: /\b(stud(y|ied|ies)|education|degree|masters?|university|oxford|school|estudi\w*|formacion|carrera|universidad)\b/g,
    weight: 2,
    reply: () => ({
      text: 'Industrial design first, then a master’s in interaction design and UX. Most recently, financial investment principles at Oxford, close to what I design today at Vega Investments.',
      block: { type: 'education' },
      palette: 'violet',
      next: ['Do you teach?', 'Where have you worked?', looks['Investments-dashboard'].ask],
    }),
  },
  {
    words: /\b(teach\w*|professor|students?|iem|clases?|profesor|ensenas|docencia)\b/g,
    weight: 2,
    reply: () => ({
      text: 'I did, for two years, as an associate professor of Fundamentals of Interface Design II.',
      block: { type: 'experience', companies: ['IEM Business School'] },
      palette: 'sun',
      next: ['What did you study?', 'Which design systems have you built?', 'Are you a fun guy?'],
    }),
  },
  {
    words: /\b(contact\w*|e-?mail|hire|hiring|available|availability|freelance|call|reach|talk|linkedin|github|salary|rate|contratar|disponib\w*|correo|hablar|sueldo|tarifa)\b/g,
    weight: 2,
    reply: () => ({
      text: 'Write to me. I can walk you through any of these projects.',
      block: { type: 'contact' },
      palette: 'pablo',
      next: ['Show me your work', 'Where have you worked?', 'Play my career, wrapped'],
    }),
  },
  {
    words: /\b(where (are|do) you (live|based|from)|based|location|live in|valencia|remote|ciudad|donde vives|remoto)\b/g,
    weight: 2,
    reply: () => ({
      text: `In ${now.city}, Spain. From here I work as ${now.role} at ${now.company}, in the United Kingdom, and before that with a team split between València and São Paulo.`,
      palette: 'tide',
      next: ['Where have you worked?', 'What languages do you speak?', 'How can I contact you?'],
    }),
  },
  {
    words: /\b(experience|career|jobs?|worked|companies|company|years|cv|resume|curriculum|background|experiencia|trabajado|empresas?|trayectoria)\b/g,
    weight: 1.5,
    reply: () => ({
      text: `I started in ${firstYear} building websites and ads, moved into product design in 2019, and today I am ${now.role} at ${now.company}. Open any row for the details.`,
      block: { type: 'experience' },
      palette: 'violet',
      next: ['Play my career, wrapped', 'What did you study?', 'Show me your work'],
    }),
  },
  {
    words: /\b(work|works|projects?|portfolio|case stud(y|ies)|trabajos?|proyectos?|casos?)\b/g,
    reply: () => ({
      text: 'Four projects, from investment funds to home energy. Pick one and I will tell you what the problem was and what I decided.',
      block: { type: 'work' },
      palette: 'pablo',
      next: ['How do you work?', 'Show me your side projects', 'Where have you worked?'],
    }),
  },
  {
    words: /\b(who are you|about (you|yourself)|yourself|pablo|quien eres|sobre ti|hello|hi|hey|hola)\b/g,
    weight: 0.5,
    reply: () => ({
      text: `Hello! I am Pablo, a senior product designer in ${now.city}. I design products where the system is complicated and the person using it should not have to care: investment funds, battery plants, used cars, energy bills.`,
      block: { type: 'work' },
      palette: 'pablo',
      next: ['Play my career, wrapped', 'How do you work?', 'Are you a fun guy?'],
    }),
  },
];

// Hello in the four languages I speak
export const greetings = [
  { text: 'Hello', lang: 'en' },
  { text: 'Hola', lang: 'es' },
  { text: 'Olá', lang: 'pt' },
  { text: 'Ei', lang: 'ca' },
];

// What follows "Senior product designer in València." One of them on each visit
export const intros = [
  'Pick a project, or ask away. I was going to talk about it anyway.',
  'Pick a project. My dog Turk has already heard about all of them.',
  'Good with interfaces, bad in the kitchen. Please ask about the interfaces.',
  'Old hooper, so I still call for the ball. Pick a project and pass it.',
  'I love statistics: 100% of my projects are one click away.',
  'This is my CV, except that it answers back.',
];

export const anyOf = (list: unknown[]) => Math.floor(Math.random() * list.length);

// Typed one after another in the empty field. Short enough for a phone, and all with an answer
export const prompts = [
  'How do you work?',
  'Tell me about Creditas',
  'Are you a fun guy?',
  'What did you study?',
  'What have you built with AI?',
];

export const firstYear = Math.min(...experience.map((job) => parseInt(job.period, 10)));

export function answer(question: string): Answer {
  const text = plain(question);
  let best: Topic | undefined;
  let top = 0;
  for (const topic of topics) {
    const score = (text.match(topic.words)?.length ?? 0) * (topic.weight ?? 1);
    if (score > top) {
      top = score;
      best = topic;
    }
  }
  if (best) return best.reply(question);

  // A company without its own case still has a row in the experience list
  const jobs = experience.filter((job) => text.includes(plain(job.company).split(' ')[0]));
  if (jobs.length) {
    return {
      text: `I was ${jobs[0].role} at ${jobs[0].company}, ${jobs[0].period.replace('–', ' to ')}.`,
      block: { type: 'experience', companies: jobs.map((job) => job.company) },
      palette: 'violet',
      next: ['Where have you worked?', 'Show me your work', 'How can I contact you?'],
    };
  }

  return {
    text: 'I have not written an answer to that one yet, and I would rather not make it up. Send it to me and I will reply myself.',
    block: { type: 'contact', question },
    palette: 'pablo',
    next: starters.slice(0, 3),
  };
}

// The questions the site itself suggests: they have their own answer and never need the model
let suggested: Set<string>;
export function isSuggested(question: string) {
  suggested ??= new Set([...starters, ...prompts, ...topics.flatMap((t) => t.reply('').next)].map(plain));
  return suggested.has(plain(question.trim()));
}

// What the model can show under its words, each with the question that brings that block
export const shows = {
  none: '',
  work: 'Show me your work',
  experience: 'Where have you worked?',
  education: 'What did you study?',
  languages: 'What languages do you speak?',
  side_projects: 'Show me your side projects',
  contact: 'How can I contact you?',
  wrapped: 'Play my career, wrapped',
  the_office: 'Do you like The Office?',
  financial_dashboard: looks['Investments-dashboard'].ask,
  energy_storage: looks['energy-platform'].ask,
  creditas_auto: looks['cars-marketplace'].ask,
  lucera_energia: looks['core-platform'].ask,
};
export const kinds = ['answer', 'unknown', 'off_topic', 'blocked', 'support'] as const;
export type ModelReply = { kind: (typeof kinds)[number]; language: 'en' | 'es' | 'other'; text: string; show: keyof typeof shows };

// Written by hand, so the model cannot soften them or go on about it
const fixed = {
  blocked: {
    en: 'Be good to people. Except fascists. Not even a glass of water for them.',
    es: 'Vale más la pena ser buena gente con la gente. Menos con los fascistas: a esos, ni agua.',
  },
  support: {
    en: 'I am sorry you are going through this. This is only a portfolio, so please talk to someone you trust today. If you are in danger, call your local emergency number: 112 in Europe. In Spain, 024 listens day and night.',
    es: 'Siento que estés pasando por esto. Esto es solo un portfolio, así que habla hoy con alguien de confianza, por favor. Si estás en peligro, llama al 112. En España, el 024 escucha a cualquier hora.',
  },
};

export function fromModel(question: string, { kind, language, text, show }: ModelReply): Answer {
  if (kind === 'support') return { text: fixed.support[language === 'es' ? 'es' : 'en'], palette: 'pablo', next: [] };
  if (kind === 'blocked') return { text: fixed.blocked[language === 'es' ? 'es' : 'en'], palette: 'pablo', next: starters.slice(0, 3) };
  if (!text) return answer(question);
  if (kind === 'unknown') return { text, block: { type: 'contact', question }, palette: 'pablo', next: starters.slice(0, 3), ai: true };
  if (show === 'none' || !shows[show]) return { text, palette: 'pablo', next: starters.slice(0, 3), ai: true };
  return { ...answer(shows[show]), text, ai: true };
}

// The 3D icon that jumps out of a suggested question: some have their own, the rest take
// the one of the block that answers them
const ownIcon: Record<string, string> = {
  'How do you use AI?': 'robot',
  'Are you a fun guy?': 'basketball',
  'How do you work?': 'hammer_and_wrench',
  'Which design systems have you built?': 'puzzle_piece',
  'Do you teach?': 'graduation_cap',
};
const blockIcon: Record<Exclude<Block['type'], 'project'>, string> = {
  work: 'artist_palette',
  experience: 'briefcase',
  education: 'graduation_cap',
  languages: 'speech_balloon',
  side: 'robot',
  contact: 'envelope',
  wrapped: 'headphone',
  office: 'trophy', // A Dundie, of course
};
export function chipIcon(question: string) {
  if (ownIcon[question]) return ownIcon[question];
  const block = answer(question).block;
  if (!block) return 'speech_balloon';
  return block.type === 'project' ? looks[block.slug].icons[0] : blockIcon[block.type];
}

export const mailto = (question?: string) =>
  `mailto:${contact.email}${question ? `?subject=${encodeURIComponent('A question from your site')}&body=${encodeURIComponent(question)}` : ''}`;

