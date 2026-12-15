export const SITE = {
  title: 'Less Data, More Stories',
  short: 'LDMS',
  description:
    'Data storytelling and AI: how to turn data into short stories that move people to act. By Toni Almagro.',
  author: 'Toni Almagro',
  url: 'https://lessdatamorestories.com',
  locale: 'en',
};

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/toni-almagro/',
  github: 'https://github.com/Beovulfo',
  x: 'https://twitter.com/AlmagroDS',
};

export const NAV = [
  { href: '/start/', label: 'start' },
  { href: '/blog/', label: 'blog' },
  { href: '/portfolio/', label: 'portfolio' },
  { href: '/about/', label: 'about' },
];

// Blog series: name -> number of parts (shown as "part 2 of 5").
export const SERIES: Record<string, number> = {
  'Learning with AI': 5,
};
