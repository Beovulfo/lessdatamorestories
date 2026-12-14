// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// Keep old WordPress URLs alive: /2024/01/19/the-viz-diet/ -> /blog/the-viz-diet/
function legacyRedirects() {
  const dir = path.resolve('./src/content/blog');
  /** @type {Record<string, string>} */
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const slug of fs.readdirSync(dir)) {
    const file = ['index.md', 'index.mdx'].map((f) => path.join(dir, slug, f)).find(fs.existsSync);
    if (!file) continue;
    const m = fs.readFileSync(file, 'utf8').match(/^legacyUrl:\s*"?([^"\n]+)"?/m);
    if (m) out[m[1].replace(/\/$/, '')] = `/blog/${slug}/`;
  }
  return out;
}

export default defineConfig({
  site: 'https://lessdatamorestories.com',
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
  integrations: [mdx(), sitemap()],
  redirects: {
    ...legacyRedirects(),
    '/success-stories': '/portfolio/',
    '/historias-de-exito': '/portfolio/',
    '/path': '/about/#path',
    '/about-me': '/about/',
    '/services': '/',
    '/servicios': '/',
    '/impactful-presentations': '/',
  },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
