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
    if (m) {
      const old = m[1].replace(/\/$/, '');
      out[old] = `/blog/${slug}/`;
      // WordPress variants of the same post
      out[`${old}/amp`] = `/blog/${slug}/`;
      out[`${old}/feed`] = `/blog/${slug}/`;
      // WordPress date archives: /YYYY/, /YYYY/MM/, /YYYY/MM/DD/
      const d = old.match(/^\/(\d{4})\/(\d{2})\/(\d{2})\//);
      if (d) for (const a of [`/${d[1]}`, `/${d[1]}/${d[2]}`, `/${d[1]}/${d[2]}/${d[3]}`]) out[a] = '/blog/';
    }
    // WordPress category and tag archives
    const fm = fs.readFileSync(file, 'utf8');
    for (const key of ['categories', 'tags']) {
      const list = fm.match(new RegExp(`^${key}:\\s*\\[(.*)\\]`, 'm'));
      if (!list) continue;
      for (const raw of list[1].split(',')) {
        const s = raw.replace(/["']/g, '').trim().toLowerCase().replace(/\s+/g, '-');
        if (s) {
          const base = `/${key === 'tags' ? 'tag' : 'category'}/${s}`;
          out[base] = '/blog/';
          out[`${base}/feed`] = '/rss.xml';
        }
      }
    }
  }
  // other WordPress leftovers
  out['/feed'] = '/rss.xml';
  out['/comments/feed'] = '/rss.xml';
  out['/blog/feed'] = '/rss.xml';
  for (const n of [2, 3, 4, 5]) { out[`/page/${n}`] = '/blog/'; out[`/blog/page/${n}`] = '/blog/'; }
  for (const a of ['/author/tonialmagro', '/author/toni', '/author/antonio', '/contact', '/contacto', '/home', '/sample-page']) out[a] = a.startsWith('/author') ? '/about/' : '/';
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
