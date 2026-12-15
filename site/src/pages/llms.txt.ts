import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPosts } from '../lib/posts';
import { SITE } from '../consts';

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants and answer engines.
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const posts = await getPosts();
  const work = (await getCollection('portfolio')).sort((a, b) => a.data.order - b.data.order);
  const lines = [
    `# ${SITE.title}`,
    '',
    `> ${SITE.description} A blog and portfolio by Toni Almagro, a hands-on Data Science & AI lead (Senior Staff Engineer, Data Science at TomTom), PhD in fluid mechanics, and co-director of an MS in Data Science.`,
    '',
    'Topics: data storytelling, data visualization, learning and working with AI, AI agents, data science in practice.',
    '',
    '## About',
    `- [About Toni Almagro](${u('/about/')}): who he is, what he does, and his full path (research, industry, teaching) on one timeline.`,
    `- [Start here](${u('/start/')}): the idea behind the blog: data storytelling is about convincing people and changing decisions.`,
    `- [Data storytelling and AI: a practical guide](${u('/data-storytelling-and-ai/')}): definition, a four-step recipe, common mistakes, named frameworks (Viz Diet, BAM, so-what test, KISS) and how AI changes data storytelling.`,
    `- [Talks and workshops](${u('/talks/')}): talks, workshops, teaching and media appearances on data storytelling and AI.`,
    '',
    '## Portfolio',
    ...work.map((p) => `- [${p.data.title}](${u(`/portfolio/${p.id}/`)}): ${p.data.summary}`),
    '',
    '## Blog posts',
    ...posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}) (${p.data.pubDate.toISOString().slice(0, 10)}): ${p.data.description}`),
    '',
    '## Optional',
    `- [Full text of all posts](${u('/llms-full.txt')})`,
    `- [RSS feed](${u('/rss.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
