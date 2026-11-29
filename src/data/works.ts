// Content of the Works page. Add an entry here to list a new project or paper.

export interface Project {
  name: string;
  url: string;
  description: string;
}

export interface Paper {
  title: string;
  url: string;
  authors: string;
  venue: string;
  year: number;
}

export const projects: Project[] = [
  {
    name: 'Club of Things',
    url: 'https://clubofthings.app',
    description:
      'Home inventory for the things you own: tools, electronics, warranties, collections and shared household items. Works offline on web, Android and iOS.',
  },
  {
    name: 'Mazir',
    url: 'https://mazir.club',
    description:
      "Plans a week of meals for a household or a group: shared plans, per-person allergen cross-checks, a shopping list built from the plan, and nutrition totals. Works offline, on web and Android.",
  },
  {
    name: 'Sentio',
    url: 'https://sntio.org',
    description:
      'Turns a phone into a measurement instrument: tap tests, sound spectra, vibration signatures, colour and light readings, all analysed on the device.',
  },
  {
    name: 'Hearth',
    url: 'https://hearth-dna.github.io/',
    description:
      'Open-source family genome and health browser. Import raw DNA files, keep a health log, chart growth and lab results. Everything stays in the browser: no server and no account.',
  },
];

export const papers: Paper[] = [
  {
    title: 'Review of surface discharge experiments',
    url: 'https://arxiv.org/abs/1005.5044',
    authors: 'V. Bloshchitsyn',
    venue: 'arXiv:1005.5044',
    year: 2010,
  },
  {
    title: 'Modeling of dielectric liquids with low conductivity',
    url: 'https://www.semanticscholar.org/paper/fc6dfc39c8b7afcce854956186fbc443d1bcfc66',
    authors: 'V. Bloshchitsyn, A. Shaposhnikov, Yu. K. Stishkov',
    venue: 'IEEE International Conference on Dielectric Liquids',
    year: 2008,
  },
  {
    title: 'Charge formation in liquid dielectrics under the influence of electrostatic field',
    url: 'https://www.semanticscholar.org/paper/206b9a5945b617492b0838e4f5916715de09e81e',
    authors: 'F. P. Grosu, M. K. Bologa, V. V. Bloshchitsyn, Yu. K. Stishkov, I. V. Kozhevnikov',
    venue: 'Surface Engineering and Applied Electrochemistry 43(5), 318–335',
    year: 2007,
  },
];
