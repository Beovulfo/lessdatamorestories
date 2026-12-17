import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// Social preview card for every post: 1200x630 (LinkedIn/X/Slack size), the cover fitted on white,
// so square, tall or small covers never get cropped or shown as a tiny thumbnail.
export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft && !!data.cover);
  return posts.map((p) => ({ params: { slug: p.id }, props: { file: p.filePath! } }));
}

const W = 1200, H = 630, PAD = 40;

export const GET: APIRoute = async ({ props }) => {
  const md = readFileSync(props.file as string, 'utf8');
  const rel = md.match(/^cover:\s*["']?([^"'\n]+)["']?/m)![1].trim();
  const src = resolve(dirname(props.file as string), rel);
  const meta = await sharp(src).metadata();
  // fit inside the card; small covers grow at most 2x to stay sharp-ish
  const scale = Math.min((W - 2 * PAD) / meta.width!, (H - 2 * PAD) / meta.height!, 2);
  const w = Math.round(meta.width! * scale), h = Math.round(meta.height! * scale);
  const img = await sharp(src).flatten({ background: '#ffffff' }).resize(w, h).toBuffer();
  const out = await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
    .composite([{ input: img, left: Math.round((W - w) / 2), top: Math.round((H - h) / 2) }])
    .jpeg({ quality: 88 })
    .toBuffer();
  return new Response(out, { headers: { 'Content-Type': 'image/jpeg' } });
};
