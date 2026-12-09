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

## Write from the browser (CMS)

[Sveltia CMS](https://sveltiacms.app) runs at `/admin` (config in `public/admin/config.yml`).
Sign in with GitHub; publishing commits the post to `main`, which redeploys the site.
Images upload to `public/images/blog/`.

Sign-in goes through the `sveltia-cms-auth` Cloudflare Worker (set as `backend.base_url`).
Locally, choose "Work with Local Repository" at http://localhost:4321/admin/ — no sign-in needed.

## Comments

[Giscus](https://giscus.app) shows a GitHub Discussions thread under each post (category "Announcements";
readers sign in with GitHub). Moderate from the repo's Discussions tab. Turn comments off per post with
`comments: false` (or the CMS toggle). Allowed embedding origins are listed in `giscus.json`.

## Edit profile content

| What | Where |
| --- | --- |
| Name, tagline, socials, nav | `src/data/site.ts` |
| Experience & education | `src/data/experience.json` (or CMS → Profile) |
| Projects | `src/data/projects.json` (or CMS → Profile) |
| Colors, fonts, motion | `src/styles/global.css` (`@theme`) |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
Repo **Settings → Pages → Source** must be set to **GitHub Actions**.
