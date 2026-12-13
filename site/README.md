# less_d/ta more_stor¡es

Source of **lessdatamorestories.com**: Toni Almagro's blog and portfolio.
A static site built only with open-source tools, so there's no WordPress, no database and no plugins to update.

| Piece | Tool |
|---|---|
| Site generator | [Astro](https://astro.build) (Markdown/MDX content collections) |
| Search | [Pagefind](https://pagefind.app) (static, runs in the browser) |
| Logo animation | [lottie-web](https://github.com/airbnb/lottie-web) + the designer's Lottie file |
| Fonts | Roboto Mono + Source Serif 4 (self-hosted via Fontsource) |
| Images | Astro's built-in optimizer (WebP, responsive sizes) |
| Feeds | RSS (`/rss.xml`) + sitemap |
| Hosting | GitHub Pages (free) via GitHub Actions. Any static host works |

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds to dist/ and indexes search
npm run preview    # serve the built site
```

## Write a post

```bash
npm run new -- "Why your bar chart needs a title" "Visualization"
```

This creates `src/content/blog/why-your-bar-chart-needs-a-title/index.md` with `draft: true`.
Put the images in the same folder and reference them as `![alt](./my-chart.png)`.
Set `draft: false`, commit and push. The site rebuilds itself.

Front-matter fields: `title`, `description`, `pubDate`, `updatedDate?`, `categories[]`, `tags[]`, `cover?`, `coverAlt?`, `draft`.
Categories in use: *Data storytelling*, *Visualization*, *Writing*, *Data science*.

## Add a portfolio item

Add a Markdown file in `src/content/portfolio/`. Fields: `title`, `org`, `role`, `sector`
(Mobility · Aviation · Media · Education · AI engineering · Research), `summary`, `skills[]`, `order`,
`featured` (shows on the home page), `current`, `link?`.
**Rule: no client metrics, internal model details or anything under NDA.** Name a client only if the work is already public.

## Brand

- `public/brand/`: the designer's files (SVG wordmarks 01–05, icon, GIFs, Lottie JSON, QR).
- `src/assets/brand.json`: the same SVG paths, with the swapped code symbols flagged so they can take the highlight colour.
- `src/components/Logo.astro`: `<Logo kind="icon" />` or `<Logo kind="wordmark" variant={0-4 | 'random'} />`.
- Theme in `src/styles/global.css`: black and white like the logo, plus **one** highlight colour (`--hl: #ff5c1a`).
  The idea: grey everything, highlight one thing, the same way you'd declutter a chart.

## Move the domain off WordPress.com (one-time)

1. **Repo**: this site lives in `site/` of `Beovulfo/lessdatamorestories`.
2. **Turn on Pages**: Settings → Pages → Source: **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` (repo root) runs on every push to `main` that touches `site/`.
3. **Add the custom domain in GitHub first**: Settings → Pages → Custom domain: `lessdatamorestories.com` (the `public/CNAME` file keeps it set).
4. **Point the DNS at GitHub** in WordPress.com → *Domains* → `lessdatamorestories.com` → *DNS records*:
   - Disconnect the domain from the WordPress.com site (or delete the default WordPress A/CNAME records).
   - Add four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - (optional) **AAAA** for `@`: `2606:50c0:8000::153`, `…8001::153`, `…8002::153`, `…8003::153`
   - **CNAME** `www` → `beovulfo.github.io`
   - Keep any MX/TXT records you use for email.
5. Wait for DNS (minutes to a few hours), then tick **Enforce HTTPS** in GitHub Pages.
6. *(Later, optional)* Transfer the registration to another registrar (e.g. Cloudflare) so you stop renewing a WordPress.com plan. Nothing on the site changes.
7. Once the new site is live, delete or set private the old WordPress.com site.

Old WordPress URLs (`/2024/01/19/the-viz-diet/`, `/success-stories/`, `/about/`…) redirect automatically (see `astro.config.mjs`).

Prefer Cloudflare Pages or Netlify? Build command `npm run build`, output folder `dist`. No other changes needed.
