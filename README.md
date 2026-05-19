# whoami

A personal CV / résumé website built with React, TypeScript, and Vite. Presents career history, education, non-profit work, a tech stack, and links — all in a clean, animated single-page layout with bilingual (English / Swedish) support.

## Sections

- **About me** — portrait, short bio, and LinkedIn contact link
- **Career** — work history with employer logos, roles, and bullet-point descriptions
- **Education** — academic and vocational qualifications
- **Non-profit** — voluntary organisation roles and board positions
- **Tech Stack** — interactive flip-card grid of tools and technologies
- **Links** — LinkedIn, GitHub, and thesis publication

## Features

- Bilingual (English / Swedish) via a structured i18n dictionary
- Language persisted in the URL query string (`?lang=en` / `?lang=sv`) and `localStorage`
- Entrance and section-transition animations powered by [anime.js](https://animejs.com/)
- Animated floating star particles over a dot-grid background
- Mobile-responsive layout
- Deployed to GitHub Pages via GitHub Actions workflow that builds `dist/` with Vite

## Project structure

```
src/
├── sections/          # One component per page section
├── components/        # Shared/reusable components (Topbar, TechCard, entry cards, …)
├── styles/            # Split CSS — one file per concern, imported via App.css
├── utils/             # asset() helper, parseInlineLinks()
├── i18n/              # Translation dictionaries and shared types
└── App.tsx            # Shell: routing, animations, layout
```

## Scripts

```bash
npm run dev      # start local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## i18n

Translations live in `src/i18n/`:

| File | Purpose |
|------|---------|
| `en.ts` | English copy |
| `sv.ts` | Swedish copy |
| `index.ts` | Shared types, combined translations, locale helpers |

## Deployment

The GitHub Actions workflow (`.github/workflows/deploy-static.yml`) builds the app with `npm run build` and deploys the `dist/` folder to GitHub Pages on manual trigger.
