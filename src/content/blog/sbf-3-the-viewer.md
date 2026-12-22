---
title: "Sahara Burial Finder, part 3: a viewer that's hard to misread"
description: 'How I designed the local web app for a sensitive research project: safety as a feature, honest empty states, a design system with tokens, and an extension model where adding a detector needs no UI code.'
pubDate: 2026-12-22
updatedDate: ''
tags:
  - sahara burial finder
  - design
  - react
  - accessibility
  - research software
draft: false
comments: true
---

## Introduction

In the first two parts I described the [purpose](/blog/sbf-1-purpose-and-goals) of Sahara Burial Finder and its [architecture](/blog/sbf-2-architecture). By then the pipeline produced files and tables, and I could read them. Almost nobody else could.

So I wanted an app: one place to look at the imagery, to see what the AI did and how far to trust it, and to do the human review steps the pipeline stops at. This post is about designing that app. The design problem turned out to be less "make it pretty" and more "make it hard to misread".

![The app's imagery viewer comparing two synthetic frames with a swipe divider](/images/blog/sbf-viewer-swipe.png "The imagery viewer in the Workbench, comparing two frames from the synthetic demo project with the swipe tool.")

All the screenshots here are from the synthetic demo project. The dark lines in that image are trenches the demo generator drew onto fake terrain.

## Who it's for

The same data has to serve very different people, so the spec starts with personas:

| Persona | Who | Needs |
|---|---|---|
| **Explorer** | Journalist, student, partner NGO staff | A plain-language story: what was searched, what was found, how sure, what can't be known. No way to mistake a result for a finding. |
| **Analyst** | A remote-sensing or ML expert | Every layer, score, parameter and provenance record, with comparison tools. |
| **Reviewer** | The same person at a gate | Fast accept/reject loops. |
| **Maintainer** | A developer | Add a detector, layer, panel or data source in a few files without touching the core. |

That became two "lenses" over the same app. The **Guide** is a narrative: a short series of pages that walk through the research questions, with the same widgets the experts use embedded inline. The **Workbench** is the dense instrument: layer rail on the left, map in the middle, inspector on the right.

## Safety is a feature, not a footnote

For this project the app is the easiest place to leak something, so the spec's safety section comes before any visual design. The main rules:

- **Two data modes.** Public mode is the default. In public mode there is no code path that reads the restricted folder, and the restricted routers are mounted only when the server starts with `--restricted`. Candidate geometry is *absent from API responses*, which is different from hidden by CSS. A client cannot switch mode by sending a header.
- **Public heatmaps are clipped.** Score heatmaps in public mode only render around the reference features, so nobody can read hot spots elsewhere off the map. Elsewhere you only get aggregate distributions.
- **No third-party requests, ever.** A basemap from a public tile server would tell a third party exactly which patch of the Sahara you were looking at. So there is no external tile, font, icon or analytics request. The basemap is rendered locally from the project's own Sentinel-2 data, fonts are bundled, a strict Content Security Policy enforces it, and an end-to-end test asserts zero requests leave localhost.
- **Leak crawling.** In tests, every public API response is run through the same detector as the pipeline's `check-public` step.
- **Restricted mode shouts.** A persistent banner, no coordinates in URLs or browser storage, an idle auto-lock, and exports written only to the restricted folder.

The leak crawler and the no-egress test run with the rest of the suite, and restricted mode has its own end-to-end specs. None of this is visible in a screenshot, which is the point. It's why the app works offline, binds only to `127.0.0.1`, and has no accounts and no sharing links.

## Honest output, in the interface

The spec for the app has a section called "honest-output language", and it turned into concrete components:

- **A fixed vocabulary.** "Candidate area for verification", "disturbance", "anomaly score". Strings like "waste found" are banned, and the spec requires a test that scans the string table for them.
- **One way to show a score.** Every score or rank is rendered together with its confidence level, the blind-test figure it rests on, and the standing caveat (cannot see inside tunnels or below about 1–2 m; desk analysis only). There is no bare-number component to reach for.
- **Negative results are dignified.** A failed gate renders as a completed result page, not an error.
- **Missing data says so.** If something hasn't been computed, the page says "not computed yet" and shows the exact command that produces it. It never shows a zero or a placeholder.

![The Guide's blind-test page, light theme, with the result and its confidence level and baseline](/images/blog/sbf-guide-blind-test.png "A Guide page. The result box carries its confidence level and the random baseline it was compared against.")

That last rule pays off whenever I run the real project. The same app, pointed at my real data folder, shows Q2 through Q6 as "not computed yet" with the command beside each one, because that's the truth. The synthetic demo, by contrast, shows a "positive" blind-test result because the generator planted features for the detectors to find. This is an important distinction, and why every demo page carries the synthetic-data banner. The demo shows what a pass *looks like*; it isn't evidence of anything.

![The Detector Lab matrix with "No run" and "Run available" cells](/images/blog/sbf-detector-lab.png "The Detector Lab: a matrix of detector by layer by tile size. Empty cells say 'No run' and the page shows how to produce them.")

## A design system with tokens

The visual brief was "calm, precise, scientific instrument", and above all not to make a sensitive topic look like a treasure map. The decisions:

- **All values live in tokens.** Colour, spacing, radius, type scale, motion: one token file that generates CSS variables, with a lint rule that forbids literal colours and pixel values in components.
- **A restrained palette.** Warm grey surfaces, one desaturated sand-coloured accent for interaction, cool slate for data chrome. Colour for status is always paired with an icon and text. Score maps are specified to use a perceptually uniform, colour-blind-safe sequential scheme.
- **Imagery first.** Dark neutral frame around images, no gradients over them, scale bar and source/date attribution on every image view, and a nearest-neighbour toggle to inspect real pixels.
- **Accessibility as a gate.** WCAG 2.2 AA is the target: keyboard control everywhere including the map, visible focus, contrast of at least 4.5:1, and no information carried by colour alone. The end-to-end suite runs the axe accessibility checker on the pages, and it has failed the suite, for example on the contrast of a watermark.
- **Light and dark, shipped together.**

![The Guide start page in the light theme](/images/blog/sbf-guide-home-light.png "The same start page as in part 1, in the light theme.")

### Three languages

The people affected by this topic, and the authorities and partners who'd verify anything, are French- and Arabic-speaking. So the strings are all externalised, and the app ships in English, French and Arabic, with the Arabic layout verified right-to-left, a self-hosted Arabic font, and bidi isolation around interpolated numbers and names. The French and Arabic translations are machine-assisted and say so in a notice on every page: *"This translation was made with machine assistance and has not yet been reviewed by a native speaker. The English text is authoritative."* That notice is real, and a human review is still on the to-do list.

![The Guide start page in Arabic, laid out right-to-left](/images/blog/sbf-guide-home-ar.png "The same page in Arabic. The layout mirrors, and the standing 'nothing here is a finding' notice is translated too.")

## Modularity: adding things without touching the core

The app is a small core shell plus **modules**. Everything user-visible is a module, including the built-in ones; the core doesn't know about any specific detector, layer or panel.

```mermaid
flowchart LR
  accTitle: How the viewer is put together
  accDescr: Providers adapt pipeline artefacts to typed API resources. Safety middleware sits in front of the API. The frontend shell loads modules through a registry and talks to the API.
  subgraph backend["Backend: FastAPI on 127.0.0.1"]
    providers["Providers<br/>catalog, georef, scores, docs, candidates*"] --> api["Typed REST + tile endpoints"]
    safety["Safety middleware<br/>mode, leak filter, no-store"] --> api
  end
  subgraph frontend["Frontend: React + TypeScript"]
    shell["Shell<br/>router, theme, mode"] --> registry["Module registry"] --> modules["Modules<br/>viewer, detector lab, guide, ..."]
  end
  api <--> shell
```

\* Candidate providers are mounted only in restricted mode.

- **Backend providers.** Each family of pipeline artefacts (catalogue, georeferencing, scores, documents, candidates) is a Python provider that adapts it to a few neutral, typed resources: layers, tables, metrics, documents, review queues. The frontend can render any of these generically. Each provider also reports whether its data is ready, and the command to produce it if not, which is what feeds those honest empty states.
- **Frontend modules.** A module is a folder with a manifest declaring its routes, panels, layers, map tools, commands, glossary terms and strings. Modules must not import each other. They talk through a typed event bus and a shared selection store, which is also what links views.
- **Content is data.** The glossary, Guide story steps, detector descriptions and translations are YAML, Markdown and JSON files. Editing the story needs no code.
- **The headline property:** adding a detector requires writing nothing in the UI. Drop in a score table in the contract format from [part 2](/blog/sbf-2-architecture), and it appears in the Detector Lab matrix, with an optional YAML file for its plain-language description.

There are also scaffold commands, `sbf ui new-module` and `sbf ui new-provider`, that write a wired module or provider together with its tests. The scaffold's own tests check that invalid names write nothing and that a generated provider passes the provider contract test.

The stack is deliberately boring: a FastAPI backend that imports the `sbf` Python package directly, so contracts aren't reimplemented, and a React + TypeScript + Vite frontend with MapLibre for the map. API types in TypeScript are generated from the backend's OpenAPI schema rather than written by hand. Georeferenced rasters are served as map tiles dynamically from the COG files, with no pre-generated tile pyramids in the repository.

## How it got built

The app went through seven milestones, M0 to M6: the shell and design system, then the imagery viewer and catalog, the detector lab and blind-test dashboard, the Guide, the review gates, restricted mode, and finally the embedding, change-detection and document-prior views plus the French and Arabic translations. Each wave was a small swarm of coding agents on disjoint units of the spec, with a gate of type-checking, linting, token lint, unit tests and a build between waves.

The gate I trust most is the Playwright end-to-end suite, which drives the real build against the demo data. At the last full run it was 408 of 409 passing, and the one failure, an idle-lock timing check, passed twice when run alone, so I'm treating it as a load flake and not leaving it unexplained. More importantly, it caught real product bugs that unit tests didn't:

- The comparison view's swipe divider collapsed to zero height because it never received the sized class the map view got, so users couldn't see or drag it.
- Frames without a date sorted *first* on the review sheet, because `"~"` collates before digits in `localeCompare`, while the comment on the line said they'd go last.
- A POST to an API route that doesn't exist returned 405 instead of 404, because the single-page-app fallback route answered for it.

None of these needs a screenshot to explain, but all of them would have shipped.

## What's next

The viewer works on synthetic data and on the real project's modern rasters, but the heart of the project is still the historical film: georeferencing the declassified frames, then running the blind test on them. When that runs, the same pages that say "not computed yet" today will start filling in. If the numbers are bad, those pages will say that too.
