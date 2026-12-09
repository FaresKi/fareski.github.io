# fareski.github.io

Personal site & blog — [fareski.github.io](https://fareski.github.io).

Astro · MDX · Tailwind CSS v4 · Pagefind · GitHub Pages

## Develop

```sh
npm install
npm run dev       # http://localhost:4321 (drafts visible)
npm run build     # type-check, build to dist/, index search
npm run preview   # serve the production build (search works here)
```

## Write a post

Create `src/content/blog/<slug>.mdx` (or `.md`):

```md
---
title: "Post title"
description: "One sentence — used for previews, RSS and SEO."
pubDate: 2026-12-10
tags: ["llm", "backend"]
draft: true   # visible in dev only
---
```

Files starting with `_` are ignored.

## Edit profile content

| What | Where |
| --- | --- |
| Name, tagline, socials, nav | `src/data/site.ts` |
| Experience & education | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Colors, fonts, motion | `src/styles/global.css` (`@theme`) |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
Repo **Settings → Pages → Source** must be set to **GitHub Actions**.
