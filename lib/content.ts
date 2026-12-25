// Single source of truth for the site's copy and data.
// Home, About and Projects all read from here so they never drift apart.

export const selectedWork = [
  {
    title: 'Financial Dashboard',
    description: 'Designed an alternative investment platform where General Partners manage their funds and Limited Partners follow their portfolios, in one workspace',
    slug: 'Investments-dashboard',
    tag: 'Fintech',
    year: '2024',
    hue: '#6b84b3',
    image: '/selected-work/Vega.png',
  },
  {
    title: 'Energy Storage',
    description: 'Designed the battery management interface of an energy storage plant, so operators can run charge cycles and keep the plant efficient',
    slug: 'energy-platform',
    tag: 'Energy',
    year: '2023',
    hue: '#e6c13d',
    image: '/selected-work/Elmeunebot.png',
  },
  {
    title: 'Creditas Auto',
    description: 'Designed a second-hand car marketplace where buying or selling a car is quick and simple',
    slug: 'cars-marketplace',
    tag: 'Marketplace',
    year: '2021',
    hue: '#3fbf7f',
    image: '/selected-work/Creditas.png',
  },
  {
    title: 'Lucera Energía',
    description: 'Designed the home energy dashboard of a consumption platform, where households track their usage and find ways to save',
    slug: 'core-platform',
    tag: 'Energy',
    year: '2019',
    hue: '#36c9c0',
    image: '/selected-work/Lucera.png',
  },
];

export const experience = [
  {
    period: '2024–Present',
    role: 'Senior Product Designer',
    company: 'Vega Investments',
    location: 'United Kingdom',
    description: 'Working across different workstreams depending on the trade phase, blending design engineering with vibe coding. Building out a VUI design system and using AI-driven prototyping to move faster from concept to functional flow.',
  },
  {
    period: '2024–2026',
    role: 'Associate Professor',
    company: 'IEM Business School',
    description: 'Teaching Fundamentals of Interface Design II, focused on building components with interactive variants and practical prototyping skills. Guiding students on usability, content hierarchy, and UI best practices.',
  },
  {
    period: '2023–2024',
    role: 'Product Designer',
    company: 'elmeunebot',
    description: 'Owned product strategy while acting as the connection point between stakeholders and clients. Designed navigation flows and interactions to bring new features to life.',
  },
  {
    period: '2023',
    role: 'Senior Product Designer',
    company: 'Clidrive',
    description: 'Shaped product strategy and business vision through continuous discovery with Product and Engineering teams. Designed navigation flows, interactions, and high-fidelity prototypes.',
  },
  {
    period: '2021–2023',
    role: 'Product Designer',
    company: 'Creditas',
    location: 'Brazil',
    description: 'Led research and continuous discovery alongside Product and Engineering teams across València and São Paulo. Designed navigation flows and prototypes, validated them with real users, and tracked results against key metrics.',
  },
  {
    period: '2019–2021',
    role: 'Product Designer',
    company: 'Lucera Energía',
    description: 'Designed and built the Neon design system alongside landing pages, web pieces, and the Lucera App. Provided ongoing design support for the Energy GO and Más Móvil energía products.',
  },
  {
    period: '2018–2019',
    role: 'Display Designer',
    company: 'SCPF',
    description: 'Designed digital pieces and laid out newsletters for clients including BMW, Danone, and Selenta Group. Built dynamic, CSS-driven banners for multiple campaigns.',
  },
  {
    period: '2017–2018',
    role: 'Visual Web Designer',
    company: 'Flashback group',
    description: 'Handled graphic design across on- and offline formats, from advertising pieces to online campaigns. Designed, laid out, and built web pages with HTML5, CSS3, WordPress, and PHP, plus branding and web support.',
  },
  {
    period: '2015–2017',
    role: 'Visual Web Designer',
    company: 'Cuatroochenta',
    description: 'Designed graphic pieces for Google Ads and social media campaigns, plus web components for client sites. Built and laid out web pages with HTML5, CSS3, WordPress, and PHP.',
  },
];

export const education = [
  { title: 'Financial Investment Principles', place: 'Oxford University', year: '2025' },
  { title: 'Master’s Degree in Interaction Design and User Experience (UX)', place: 'Universitat Oberta de Catalunya', year: '2022' },
  { title: 'Bachelor’s Degree in Industrial Design and Product Development', place: 'Universitat Jaume I', year: '2014' },
];

export const languages = [
  { name: 'English', level: 'Upper Intermediate (B2)' },
  { name: 'Spanish', level: 'Native' },
  { name: 'Portuguese', level: 'Professional working proficiency' },
  { name: 'Valencian/Catalan', level: 'Native' },
];

export const rotatingTexts = [
  { article: 'a', text: 'statistics lover 📊' },
  { article: 'an', text: 'old hooper 🏀' },
  { article: 'the', text: 'owner of Turk 🐕' },
  { article: 'a', text: 'bad cook 🔪' },
  { article: 'a', text: 'cool professor 🏫' },
  { article: 'a', text: 'good Joker 🤡' },
];

export const sideProjects = [
  {
    title: 'Tail Light Studio',
    description: 'Design a car’s tail light in 3D, then take it apart.',
    url: 'https://tail-light-studio.vercel.app/',
    image: '/side-projects/tail-light-studio.webp',
    year: '2026',
  },
  {
    title: 'Mis Gastos',
    description: 'The app I made to find out where my salary goes. In Spanish.',
    url: 'https://gastos-landing.vercel.app/',
    image: '/side-projects/mis-gastos.webp',
    year: '2026',
  },
  {
    title: 'Escuela 21',
    description: 'Learn blackjack from scratch, with chips worth nothing. In Spanish.',
    url: 'https://escuela-21.vercel.app/',
    image: '/side-projects/escuela-21.webp',
    year: '2026',
  },
  {
    title: 'Beaver Keyboard',
    description: 'A small synth in your browser: beats, melodies and a beaver who listens.',
    url: 'https://beaver-keyboard.vercel.app/',
    image: '/side-projects/beaver-keyboard.webp',
    year: '2026',
  },
  {
    title: 'Flamingos Basketball',
    description: 'Game stats for my basketball team, open to everyone.',
    url: 'https://www.flamingosbasketball.com',
    image: '/side-projects/flamingos-basketball.svg',
    year: '2023',
  },
  {
    title: 'Learning Terminal',
    description: 'Learn to use the terminal from scratch through interactive lessons.',
    url: 'https://terminal-edu.com/',
    image: '/side-projects/learning-terminal.png',
    year: '2025',
  },
];

export const now = {
  role: 'Senior Product Designer',
  company: 'Vega Investments',
  city: 'València',
  timeZone: 'Europe/Madrid',
};

export const contact = {
  email: 'hellopgarciadesign@gmail.com',
  linkedin: { handle: 'pablo-garcia-pedro', url: 'https://www.linkedin.com/in/pablo-garcia-pedro/' },
  github: { handle: 'Pablogarcia91', url: 'https://github.com/Pablogarcia91' },
};
