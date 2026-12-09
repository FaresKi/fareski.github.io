---
title: "Rebuilding this site"
description: "Why I replaced a browser terminal with a plain blog, and how the new site works."
pubDate: 2026-12-09
tags: ["meta", "astro"]
---

For a while this site was a terminal emulator in the browser. You typed `help`, it typed back. It was fun to build, but search engines couldn't read it and there was nowhere to write.

So I rebuilt it as a blog.

## How it works

The site is built with [Astro](https://astro.build), which renders every page to static HTML. Posts are Markdown files with type-checked frontmatter, search runs on a static index built by [Pagefind](https://pagefind.app), and GitHub Actions publishes to GitHub Pages on every push to `main`.

## Writing a post

A new post is a file:

```md
---
title: "My post"
description: "One sentence for previews and RSS."
pubDate: 2026-12-10
tags: ["llm", "backend"]
draft: true
---

Write here.
```

Drafts appear when running the site locally and are left out of the published build.

## What's next

I plan to write about taking LLM systems from prototype to production: evaluation, pipelines, cost tracking, and the infrastructure that holds it together.
