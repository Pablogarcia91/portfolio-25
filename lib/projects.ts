// The four projects as the chat tells them. Only settled facts live here, because all of
// it reaches the browser: draft figures stay in lib/case-sheets.ts, which is not published.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  specs: { label: string; value: string }[];
  problem: string;
  decisions: { name: string; detail: string }[];
};

export const projects: Project[] = [
  {
    slug: 'Investments-dashboard',
    title: 'Financial Dashboard',
    summary: 'One workspace where fund managers run their funds and investors follow their portfolios.',
    image: '/selected-work/Vega.png',
    specs: [
      { label: 'Client', value: 'Vega Investments' },
      { label: 'Sector', value: 'Fintech, alternative investments' },
      { label: 'Market', value: 'Worldwide' },
      { label: 'Role', value: 'Senior Product Designer' },
    ],
    problem:
      'Two very different users share one system. General Partners need control and depth, Limited Partners need clarity and trust. Earlier all-in-one platforms buried LPs in operations or left GPs without the detail they needed.',
    decisions: [
      { name: 'One platform, two lenses', detail: 'A context rail switches between the GP view and the LP view without losing your place.' },
      { name: 'Three numbers first', detail: 'Each role sees the three metrics it cares about most; the detail opens on demand.' },
      { name: 'Self-serve investor portal', detail: 'LPs get statements and notices without emailing the GP team.' },
    ],
  },
  {
    slug: 'energy-platform',
    title: 'Energy Storage',
    summary: 'The battery management interface of an energy storage plant, so operators can run charge cycles and keep the plant efficient.',
    image: '/selected-work/Elmeunebot.png',
    specs: [
      { label: 'Client', value: 'elmeunebot' },
      { label: 'Sector', value: 'Energy, battery storage' },
      { label: 'Market', value: 'European Union' },
      { label: 'Role', value: 'Product Designer' },
    ],
    problem:
      'Operators had no tool of their own. Decisions came from raw data exports and phone calls with engineering, so the plant lost efficiency at the moments that mattered.',
    decisions: [
      { name: 'Status first', detail: 'Battery state, charge rate and efficiency read at a glance; everything else comes second.' },
      { name: 'Three alert levels', detail: 'Info, warning and critical, each with the action the operator should take.' },
      { name: 'Shift handover', detail: 'An automatic summary gives the next operator the context without writing it by hand.' },
    ],
  },
  {
    slug: 'cars-marketplace',
    title: 'Creditas Auto',
    summary: 'A second-hand car marketplace where buying or selling a car is quick and simple.',
    image: '/selected-work/Creditas.png',
    specs: [
      { label: 'Client', value: 'Creditas' },
      { label: 'Sector', value: 'Marketplace, used cars' },
      { label: 'Market', value: 'Brazil' },
      { label: 'Role', value: 'Product Designer' },
    ],
    problem:
      'Used car deals come with a lot of worry: buyers fear hidden problems, sellers fear low offers. Every extra step adds to that worry and costs sales.',
    decisions: [
      { name: 'Price before paperwork', detail: 'Sellers see a price range before they fill in the full listing.' },
      { name: 'Trust at every step', detail: 'Verification badge, vehicle history and a clear fee breakdown where each decision happens.' },
      { name: 'Fewer steps', detail: 'Redundant inputs removed and defaults filled from the vehicle’s data.' },
    ],
  },
  {
    slug: 'core-platform',
    title: 'Lucera Energía',
    summary: 'The home energy dashboard of a consumption platform, where households track their usage and find ways to save.',
    image: '/selected-work/Lucera.png',
    specs: [
      { label: 'Client', value: 'Lucera Energía' },
      { label: 'Sector', value: 'Energy, households' },
      { label: 'Market', value: 'Spain' },
      { label: 'Role', value: 'Product Designer' },
    ],
    problem:
      'Households only met their consumption when the bill arrived, with nothing they could act on. Support was full of billing questions that a clear dashboard could answer.',
    decisions: [
      { name: 'Hour by hour', detail: 'A daily timeline lined up with the tariff periods, so the cost of each appliance is visible.' },
      { name: 'The bill in plain words', detail: 'Tariff maths turned into simple bars with a one-line summary.' },
      { name: 'Two or three tips', detail: 'Saving tips picked from each household’s own usage, never a generic list.' },
    ],
  },
];
