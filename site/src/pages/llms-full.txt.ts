import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { SITE } from '../consts';

// Full text of every published post, as plain markdown, for AI assistants and answer engines.
const clean = (body = '') =>
  body
    .replace(/^import .*$/gm, '')
    .replace(/<Makeover[^>]*caption="([^"]*)"[^>]*\/>/g, '[Interactive before/after chart: $1]')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const parts = [`# ${SITE.title}: full text of all posts\n\nAuthor: Toni Almagro (${new URL('/about/', site).href})\n`];
  for (const p of posts) {
    parts.push(
      `---\n\n# ${p.data.title}\n\nURL: ${new URL(`/blog/${p.id}/`, site).href}\nPublished: ${p.data.pubDate.toISOString().slice(0, 10)}\nSummary: ${p.data.description}\n\n${clean(p.body)}\n`,
    );
  }
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
