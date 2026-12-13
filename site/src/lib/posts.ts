import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts(): Promise<Post[]> {
  // drafts and future-dated posts stay hidden until a build runs on or after their date (daily scheduled deploy)
  const now = Date.now();
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || (!data.draft && data.pubDate.valueOf() <= now));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function readingTime(body = ''): number {
  const words = body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function slugify(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function categoryCounts(posts: Post[]) {
  const m = new Map<string, number>();
  posts.forEach((p) => p.data.categories.forEach((c) => m.set(c, (m.get(c) ?? 0) + 1)));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
