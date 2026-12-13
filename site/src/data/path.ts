/**
 * Toni's path, shown as a timeline chart on /portfolio.
 * Dates as decimal years (2017.75 = Oct 2017). end: null = ongoing.
 * weight 1-3 = how big the chapter is (bar thickness).
 * logo: optional file in /public/logos/ (e.g. "tomtom.svg"). Without it a monogram badge is shown.
 * approx: true = dates to be confirmed.
 */
export type Lane = 'Industry' | 'Research' | 'Teaching' | 'Education';
export interface Step {
  id: string; lane: Lane; org: string; short: string; mono: string; role: string;
  start: number; end: number | null; dates: string; weight: 1 | 2 | 3;
  line: string; logo?: string; approx?: boolean; link?: string;
}

export const LANES: Lane[] = ['Industry', 'Research', 'Teaching', 'Education'];
export const FROM = 2003;
export const TO = 2027;

export const PATH: Step[] = [
  { id: 'tomtom', short: 'TomTom', lane: 'Industry', org: 'TomTom', mono: 'TT', role: 'Senior Staff Engineer, Data Science · Advanced Analytics leadership team', start: 2022.58, end: null, dates: 'Aug 2022 – now', weight: 3,
    line: 'Multi-agent workflows in production, a GenAI platform for marketing and sales, global ML for map data, and the AI transformation of my unit. AI Committee board member.', link: '/portfolio/tomtom-location-intelligence/' },
  { id: 'primevideo', short: 'YouGov Signal', lane: 'Industry', org: 'YouGov Signal', mono: 'YG', role: 'Lead Data Scientist · client: Prime Video', start: 2021.67, end: 2022.58, dates: 'Sep 2021 – Jul 2022', weight: 3,
    line: 'Owned the Prime Video engagement end to end: forecasting models, a client-facing dashboard, and the pitch that sold the product.', link: '/portfolio/prime-video-content-popularity/' },
  { id: 'amadeus', short: 'Amadeus', lane: 'Industry', org: 'Amadeus', mono: 'AM', role: 'Senior Data Engineer → Senior Data Scientist', start: 2017.75, end: 2021.67, dates: 'Oct 2017 – Sep 2021', weight: 3,
    line: 'Big-data pipelines and choice modelling for airline marketing. Led the American Airlines project as primary client spokesperson, and the airline signed the data product.', link: '/portfolio/american-airlines-choice-modelling/' },
  { id: 'airnostrum', short: 'Air Nostrum', lane: 'Industry', org: 'Air Nostrum', mono: 'AN', role: 'Flight Operations Quality Assurance (FOQA) Coordinator', start: 2010.67, end: 2012.42, dates: 'Sep 2010 – Jun 2012', weight: 2,
    line: 'Flight data and safety statistics: kept the flight database, built the safety stats and automated the reporting to the board.', link: '/portfolio/air-nostrum-flight-safety/' },

  { id: 'thesis', short: 'Comet Ingeniería', lane: 'Industry', org: 'Comet Ingeniería', mono: 'CI', role: 'Research Engineer (internship) · master’s thesis', start: 2010.0, end: 2010.67, dates: 'Jan – Sep 2010', weight: 1,
    line: 'Developed a new methodology for composite bondings with the finite element method. Won the Bancaja prize for the best master’s thesis, and a full-time job offer.' },
  { id: 'phd-research', short: 'PhD research · UC3M', lane: 'Industry', org: 'Universidad Carlos III de Madrid', mono: 'UC3M', role: 'PhD researcher, fluid mechanics', start: 2012.42, end: 2017.75, dates: '2012 – 2017', weight: 2,
    line: 'Research on turbulent flows and combustion, papers and conferences.' },
  { id: 'phd', short: 'PhD · UC3M', lane: 'Education', org: 'Universidad Carlos III de Madrid', mono: 'UC3M', role: 'PhD in Fluid Mechanics · doctoral researcher', start: 2012.42, end: 2017.95, dates: 'Jun 2012 – Dec 2017', weight: 3,
    line: 'Computational fluid mechanics on supercomputers, published in peer-reviewed journals.', link: '/portfolio/research-and-writing/' },

  { id: 'aug', short: 'AUG Global Campus', lane: 'Teaching', org: 'The American University of Greece Global Campus', mono: 'AUG', role: 'Co-Program Director · MS in Data Science and AI (online)', start: 2025.33, end: null, dates: 'May 2025 – now', weight: 3,
    line: 'Building an AI-first curriculum for a US-accredited master’s from the ground up: curriculum, faculty and programme strategy.', link: '/portfolio/aug-ms-data-science/' },
  { id: 'kschool', short: 'KSchool', lane: 'Teaching', org: 'KSchool', mono: 'KS', role: 'Professor · Data Science master’s', start: 2018.25, end: 2023.25, dates: 'Apr 2018 – Apr 2023', weight: 2,
    line: 'Machine learning, Python, shell and Spark, with very good reviews from students.', link: '/portfolio/teaching-kschool-ie/' },

  { id: 'uc3m-teach', short: 'Teaching · UC3M', lane: 'Teaching', org: 'Universidad Carlos III de Madrid', mono: 'UC3M', role: 'Teaching during my PhD', start: 2015.67, end: 2017.95, dates: '2015 – 2017', weight: 1,
    line: 'Teaching engineering students during the last years of my PhD.' },
  { id: 'dasca-cert', short: 'DASCA', lane: 'Education', org: 'DASCA', mono: 'DASCA', role: 'Principal Data Scientist certification', start: 2025.4, end: 2025.75, dates: '2025', weight: 1,
    line: 'Principal Data Scientist certification.' },
  { id: 'upv', short: 'Aerospace Eng.', lane: 'Education', org: 'Universitat Politècnica de València', mono: 'UPV', role: 'BSc + MSc Aerospace Engineering', start: 2005.67, end: 2010.67, dates: 'Sep 2005 – Sep 2010', weight: 2,
    line: 'Aerospace engineering: aircraft, structures, fluids, and a lot of maths.' },
  { id: 'uv-physics', short: 'Physics', lane: 'Education', org: 'Universitat de València', mono: 'UV', role: 'Physics (two years)', start: 2003.67, end: 2005.67, dates: '2003 – 2005', weight: 1,
    line: 'Two years of physics before switching to aerospace engineering.' },
  { id: 'uiuc', short: 'UIUC (USA)', lane: 'Education', org: 'University of Illinois Urbana-Champaign', mono: 'UIUC', role: 'M.Sc. in Aerospace Engineering (USA), grade A', start: 2009.0, end: 2009.99, dates: '2009', weight: 1,
    line: 'My final semester, in the USA: a master’s in aerospace engineering, graded A.' },
  { id: 'uc3m-msc', short: 'MSc · UC3M', lane: 'Education', org: 'Universidad Carlos III de Madrid', mono: 'UC3M', role: 'MSc Industrial Engineering', start: 2012.67, end: 2013.55, dates: 'Sep 2012 – Jul 2013', weight: 1,
    line: 'A second master’s, alongside the first year of the PhD.' },
  { id: 'viu', short: 'Creative Writing', lane: 'Education', org: 'Universidad Internacional de Valencia', mono: 'VIU', role: 'Master’s in Creative Writing', start: 2017.9, end: 2018.75, dates: '2018', weight: 1,
    line: 'Because stories matter. The other half of “less data, more stories”.' },
];

/** Milestones shown as stars on the career wheel. year = decimal year. */
export interface Milestone { id: string; year: number; when: string; title: string; line: string; link?: string; linkLabel?: string }
export const MILESTONES: Milestone[] = [
  { id: 'patent', year: 2025.87, when: 'Nov 2025', title: 'Patent filed: entity matching with machine learning', line: '“Entity Matching with Machine Learning for Points of Interest”, the first patent filed by TomTom’s Advanced Analytics unit.' },
  { id: 'wth', year: 2025.83, when: 'Autumn 2025', title: 'Winner of TomTom’s “What the Hack” hackathon', line: 'First place in TomTom’s internal hackathon.' },
  { id: 'dasca', year: 2025.67, when: 'Sep 2025', title: 'Principal Data Scientist certification (DASCA)', line: 'Certified Principal Data Scientist (PDS) by the Data Science Council of America.' },
  { id: 'promo-tt', year: 2025.2, when: 'Mar 2025', title: 'Promoted to Senior Staff Engineer at TomTom', line: 'Senior manager level, as part of the Advanced Analytics leadership team.' },
  { id: 'pilot', year: 2025.1, when: '2025', title: 'Led TomTom’s AI coding agents pilot', line: 'Built the use cases, measured the impact and made the case to leadership, which backed rolling out AI coding agents across engineering.' },
  { id: 'podcast', year: 2020.5, when: '2020', title: 'Co-created and hosted the Data Ex Machina podcast', line: 'We started our own data science podcast during the pandemic, and I hosted it.' },
  { id: 'promo-am', year: 2019.5, when: '2019', title: 'Promoted to Senior Data Scientist at Amadeus', line: 'From Senior Data Engineer, as my work moved into client-facing analytics and ML design.' },
  { id: 'pci', year: 2019.0, when: '2019', title: 'Paper in the Proceedings of the Combustion Institute', line: '“Effects of differential diffusion on nonpremixed-flame temperature”, with O. Flores, M. Vera, A. Liñán, A. L. Sánchez and F. A. Williams.' },
  { id: 'cumlaude', year: 2017.96, when: 'Dec 2017', title: 'PhD, cum laude', line: 'Doctorate in Fluid Mechanics at Universidad Carlos III de Madrid, awarded cum laude.' },
  { id: 'jfm', year: 2017.75, when: 'Oct 2017', title: 'Paper in the Journal of Fluid Mechanics', line: '“A numerical study of a variable-density low-speed turbulent mixing layer”, with M. García-Villalba and O. Flores.', link: 'https://doi.org/10.1017/jfm.2017.583', linkLabel: 'read the paper' },
  { id: 'etc', year: 2015.65, when: 'Aug 2015', title: 'Talk at the European Turbulence Conference', line: 'Presented my PhD research in Delft, one of several international conferences.' },
  { id: 'bancaja', year: 2010.72, when: '2010', title: 'Bancaja prize for the best master’s thesis', line: 'For my research at Comet Ingeniería on composite bondings, before I even had my degree.' },
  { id: 'fyi', year: 2009.46, when: 'Jun 2009', title: 'Airbus Fly Your Ideas: finalist', line: 'Finalist with the UPV “Big Bang Team” and a windowless cabin concept for a greener aircraft, presented at the Paris Air Show.' },
  { id: 'esa', year: 2005.4, when: '2005', title: 'ESA SUCCESS student contest: finalist', line: 'In my second year of physics, our team reached the final of the European Space Agency’s SUCCESS contest, with a trip to the Netherlands for the final.' },
];
