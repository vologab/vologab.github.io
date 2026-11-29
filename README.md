# vologab.github.io

Personal site of Vladimir Bloshchitsyn: about, CV and works. Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local preview at `http://localhost:4321` |
| `npm run build` | Build the site into `dist/` |
| `npm run sync-cv` | Regenerate `src/data/resume.json` from a local JSON Resume file, dropping private fields |

## Content

- `src/data/resume.json` — CV data (public copy)
- `src/data/works.ts` — projects and papers on the Works page
- `src/components/Hero.astro` — front-page background, computed and drawn in the browser
