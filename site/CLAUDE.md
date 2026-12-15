# CLAUDE.md: lessdatamorestories.com

Astro static site: Toni Almagro's **blog + portfolio**. No services pages, ever.

## Commands
- `npm run dev`: local dev at :4321 (search only works after a build)
- `npm run build`: astro build + pagefind index. Must pass before any commit.
- `npm run new -- "Title" "Category"`: scaffold a draft post

## Content
- Posts: `src/content/blog/<slug>/index.md`, with images in the same folder and relative paths (`./img.png`).
  Schema in `src/content.config.ts`. Categories: Data storytelling, Visualization, Writing, Data science.
- Portfolio: `src/content/portfolio/*.md`. **Never add confidential details**: no client metrics, model internals, internal product names or NDA work. Client names only if the work is already public. No headcounts or big numbers like "1,000+ engineers".
- Voice: English, first person, short, practical, a bit playful. Titles are puns or pop-culture nods.

## Series
- A post joins a series with `series: "Learning with AI"` and `seriesPart: N` in its frontmatter, plus the shared tag `learning with AI`. The number of parts lives in `SERIES` in `src/consts.ts`. Each post then shows "part N of M" above the title and a series box at the end (published parts link, future ones say "coming soon").

## About (/about/) and the path
- /about/ = who Toni is (hero, pillars) + the interactive path timeline (#path). /path/ redirects there. /portfolio/ = case studies only.
- Logos on the path are single-colour silhouettes (CSS mask, ink colour, flips in dark mode); prefer SVG logos, never small PNGs.
- Timeline data: `src/data/path.ts` (chapters + milestones). Click-through details: `src/data/details.ts` (public facts only). Logos: `public/logos/`, mapped in `src/components/CareerWheel.astro`.

## Scheduling posts
- Set `draft: false` and a future `pubDate`: the post stays hidden until the daily scheduled deploy (05:17 UTC) on or after that date.

## Design rules
- The brand is the **Less Data More Stories theme**: see `THEME.md` (tokens live in `src/styles/global.css`).
- Pure white / true black from the designer's logo + ONE highlight colour (`--hl`, electric blue #2b3bff). Don't add other colours.
- Headings: Roboto Mono 700, tight tracking. Body: Inter. UI labels: mono, lowercase, `<tag />` style.
- Logos come only from `site/public/brand/` / `src/assets/brand.json` (designer files). Don't redraw or restyle the letterforms;
  the only allowed change is colouring the swapped code symbols with `--hl`.
- The home hero must keep the designer's animated logo (Lottie, GIF fallback).
- Check light + dark mode and a 390px-wide viewport after visual changes.

## House style: interactive before/after
Whenever a post teaches how to do something better (a chart, a title, a prompt, a slide, a table), its key visual is an
interactive before/after: the reader sees the bad version, clicks "fix it ✦" and watches it become the good one.
Use it when it fits (about one post a month), not in story or opinion posts.
- Component `src/components/Makeover.astro`, drawing code in `src/lib/makeovers.ts` (each `kind` = `draw(t)`, t 0 → 1).
- Kinds: `pie`, `axis`, `line`, `sowhat`, `dates`, `count`, `pace`. Add a new kind for a new idea: before = the common mistake,
  after = grey + ONE blue highlight (`--hl`) + a title that states the insight.
- Posts using it are `.mdx`. Made-up numbers keep the "illustrative data" label.

## Findability (SEO + GEO)
- Every page has JSON-LD (WebSite + Person; BlogPosting on posts) from `BaseHead.astro`; /about/ adds a ProfilePage.
- `/llms.txt` and `/llms-full.txt` are generated from published posts and portfolio (src/pages/*.txt.ts); robots.txt welcomes AI crawlers.
- Keep post descriptions specific: they feed meta tags, RSS and llms.txt.
- Positioning: **data storytelling and AI**. The hub is /data-storytelling-and-ai/ (FAQPage JSON-LD; links only to published posts). Talks live in /talks/ (public facts only). Link new posts from the hub when they fit.

## Deploy
Push to `main` → GitHub Actions (`.github/workflows/deploy.yml` at the repo root) → GitHub Pages (custom domain via `site/public/CNAME`). The site lives in `site/`; run all npm commands there. `notebooks/`, `data/` and `src/` at the repo root are the Python analysis behind the posts: leave them alone unless asked.
