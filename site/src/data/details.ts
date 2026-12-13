// What a visitor sees when they click a box on the path: a short CV-style summary.
// Public information only: no internal names, client figures or headcounts.
export type Detail = { place: string; role: string; points: string[]; link?: string };

export const DETAILS: Record<string, Detail> = {
  tomtom: {
    place: 'TomTom · Location Intelligence, Signals and Intelligence team',
    role: 'Senior Staff Engineer, Data Science',
    points: [
      'Build decision products on top of TomTom’s location data that answer business questions for customers and partners.',
      'Designed a geospatial multi-agent workflow that validates map data end to end.',
      'Built a RAG-powered platform that turns weeks of marketing and sales research into hours.',
      'Led the entity matching system for points of interest, which became my first patent.',
      'Lead AI adoption in my unit, led the AI coding agents pilot and sit on the AI Committee board.',
    ],
    link: '/portfolio/tomtom-location-intelligence/',
  },
  primevideo: {
    place: 'YouGov Signal · client: Amazon Prime Video',
    role: 'Lead Data Scientist',
    points: [
      'Built predictive models that estimated the popularity of new TV shows and films before release.',
      'Owned the engagement end to end: scoping with the client, modelling and a client-facing dashboard.',
      'Pitched the product as main spokesperson, and Prime Video bought it.',
    ],
    link: '/portfolio/prime-video-content-popularity/',
  },
  amadeus: {
    place: 'Amadeus · Madrid',
    role: 'Senior Data Engineer → Senior Data Scientist',
    points: [
      'Big-data choice modelling for American Airlines on bookings and flight searches, with Spark.',
      'Led a small team and acted as the main client spokesperson; the airline signed the data product.',
    ],
    link: '/portfolio/american-airlines-choice-modelling/',
  },
  'phd-research': {
    place: 'Universidad Carlos III de Madrid · Fluid Mechanics',
    role: 'PhD researcher',
    points: [
      'Researched turbulent flows and combustion with large numerical simulations on supercomputers.',
      'Developed high-performance computing (HPC) simulation code.',
      'Wrote papers for peer-reviewed journals and presented my work at international conferences.',
    ],
    link: '/portfolio/research-and-writing/',
  },
  airnostrum: {
    place: 'Air Nostrum · Valencia',
    role: 'Flight Operations Quality Assurance (FOQA) Coordinator',
    points: [
      'My first data job: flight data and safety statistics for a regional airline.',
      'Maintained the flight data database and built the safety statistics.',
      'Automated the monthly safety statistics: from three days of manual work to one click and about an hour.',
      'Reported the results to the executive board.',
    ],
    link: '/portfolio/air-nostrum-flight-safety/',
  },
  thesis: {
    place: 'Comet Ingeniería (now Comet Aerospace) · Valencia',
    role: 'Research Engineer, master’s thesis',
    points: [
      'Nine months developing a new methodology for composite bonded joints with the finite element method.',
    ],
    link: '/portfolio/research-and-writing/',
  },
  aug: {
    place: 'The American University of Greece Global Campus',
    role: 'Co-Program Director, MS in Data Science',
    points: [
      'Co-direct a fully online, asynchronous master’s programme.',
      'Shape the curriculum, including how data science is done with AI today.',
      'Recruit and onboard faculty, and look after the first cohort.',
    ],
    link: '/portfolio/aug-ms-data-science/',
  },
  kschool: {
    place: 'KSchool (now DKS) · Madrid',
    role: 'Data science teacher, Data Science master’s',
    points: [
      'Taught many cohorts over five years: machine learning, Python, shell, Git and GitHub, Spark, Google Cloud and data storytelling.',
      'Led the data science projects course, guiding students through end-to-end projects.',
      'Rated by students with a perfect 10 average in many teaching weeks.',
    ],
    link: '/portfolio/teaching-kschool-ie/',
  },
  'uc3m-teach': {
    place: 'Universidad Carlos III de Madrid',
    role: 'Fluid dynamics lecturer, during my PhD',
    points: ['Taught fluid dynamics courses in the Aerospace Engineering master’s programme during the last years of my PhD.'],
    link: '/portfolio/teaching-kschool-ie/',
  },
  phd: {
    place: 'Universidad Carlos III de Madrid',
    role: 'PhD in Fluid Mechanics, cum laude',
    points: [
      'Thesis on turbulent flows: turbulence theory and turbulence statistics.',
      'Learned scientific programming in Fortran and parallel computing for large simulations.',
    ],
    link: '/portfolio/research-and-writing/',
  },
  'dasca-cert': {
    place: 'Data Science Council of America (DASCA)',
    role: 'Principal Data Scientist certification',
    points: [
      'DASCA’s most senior data science credential, aimed at experienced professionals who lead data science work.',
      'Validates both advanced technical depth and the ability to drive data strategy across an organisation.',
    ],
  },
  upv: {
    place: 'Universitat Politècnica de València',
    role: 'Aerospace Engineering (BSc + MSc)',
    points: [
      'Final semester abroad at the University of Illinois Urbana-Champaign.',
      'Master’s thesis at Comet Ingeniería, awarded the Bancaja prize.',
    ],
    link: '/portfolio/research-and-writing/',
  },
  uiuc: {
    place: 'University of Illinois Urbana-Champaign, USA',
    role: 'Final semester abroad, PROMOE scholarship',
    points: [
      'Awarded a merit-based PROMOE scholarship from UPV to study abroad for the last semester of my degree.',
      'Took four courses at graduate level, for extra credit: orbital mechanics, advanced numerical methods, aeroelasticity and aerodynamics.',
    ],
  },
  'uv-physics': {
    place: 'Universitat de València',
    role: 'Physics (two years)',
    points: [
      'Two years of physics before switching to aerospace engineering.',
    ],
  },
};
