# less_d/ta more_stor¡es

![lessdatamorestories.com](./lessDmoreS_B.gif)

[lessdatamorestories.com](https://lessdatamorestories.com): Toni Almagro's blog and portfolio on data storytelling, visualization and AI.

This repo has two parts:

| Folder | What it is |
|---|---|
| `site/` | The website (Astro, open source, no WordPress). See [`site/README.md`](site/README.md) to write posts and deploy. |
| `notebooks/`, `data/`, `src/` | The Python notebooks and data used to make the charts in the posts. |

## Website

```bash
cd site
npm install
npm run dev      # http://localhost:4321
npm run new -- "Post title" "Visualization"
```

Every push to `main` that touches `site/` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

## Notebooks

```bash
pip install -r src/requirements.txt
```

Open the notebooks in `notebooks/` and run the cells.
