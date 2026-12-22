---
title: 'Sahara Burial Finder, part 1: an experiment that is allowed to fail'
description: A solo research project that asks whether old spy-satellite film, modern radar and AI can spot disturbed ground at former nuclear test sites, and what honest results look like when the answer might be no.
pubDate: 2026-12-22
updatedDate: ''
tags:
  - sahara burial finder
  - remote sensing
  - machine learning
  - research software
draft: false
comments: true
---

## Introduction

This is the first post in a series about a project I've been building for about a month. It is called Sahara Burial Finder, and the shortest honest description I have is: **an experiment that tests whether a method works, and publishes the answer even if it's "no".**

The series has three parts so far:

1. Purpose and goals (this post)
2. [Architecture](/blog/sbf-2-architecture)
3. [Design of the viewer app](/blog/sbf-3-the-viewer)

Every screenshot in this series comes from the app's **synthetic demo project**. The demo is built from made-up data and every page says so in a banner. I'll come back to why.

![The app's start page, in English, with the synthetic-data banner on top](/images/blog/sbf-guide-home.png "The start page of the app's demo project. The banner at the top is on every page.")

## The question

Between 1960 and 1966, France carried out 17 nuclear tests in the Algerian Sahara: four atmospheric tests at Hamoudia, south of Reggane, and thirteen underground tests in tunnels at In Ekker, plus plutonium dispersion trials. The sources I rely on (the ICAN France / Observatoire des armements report *Radioactivity Under the Sand*, 2020, and IAEA STI/PUB/1215, 2005) describe contaminated equipment being buried in bulldozed trenches and pits, mostly during operations and the 1966–67 dismantling. Algeria and France disagree about whether burial maps were ever handed over.

So the interesting engineering question is a narrow one:

> Can declassified 1960s–80s US reconnaissance imagery, modern open satellite data and machine learning flag surface or near-surface disturbances consistent with that kind of burial?

The pieces of that hypothesis are each plausible on their own:

- US reconnaissance satellites (CORONA, KH-7, KH-9) photographed large parts of the world, and much of the film was declassified. Whether it covers these regions at useful dates is the first research question.
- Hyperarid desert surfaces keep disturbance visible for decades, because nothing grows over a bulldozed trench.
- Unsupervised and few-shot models can flag "this tile looks unlike its neighbours" without labelled examples.
- Testimony and archives could add a spatial prior: where to look first.

Whether they add up to something that works is the experiment. The deliverable is evidence that the method works or doesn't, and **not a public map**.

## What I'm not trying to do

The project documents say this as plainly as I can:

- It cannot see inside tunnels, or anything buried deeper than roughly 1–2 m. Radar and optical data don't reach that far, and every report states it.
- It does not assess radiation dose and makes no legal or attribution claims.
- It gives no field instructions. The sites are restricted military zones and contaminated. The project is desk analysis only, and the viewer's spec forbids routing, "open in maps" buttons and GPS export.

## Six questions, in order

The work is organised around six research questions. They're ordered so that each one is a gate for the next:

| | Question | Answered by |
|---|---|---|
| Q1 | Does declassified imagery cover the study areas, at which dates and resolutions? | Coverage catalogue |
| Q2 | Are the *known* features (ground zeros, base, installations) visible in historical and modern imagery? | Data acquisition |
| Q3 | Can the old film frames be georeferenced well enough to compare with modern data? (target under 10 m RMSE) | Georeferencing |
| Q4 | Does unsupervised detection recover the known features in a blind test? | Detection + scoring |
| Q5 | Does mining historical documents give a useful spatial prior? | LLM document mining |
| Q6 | What candidate areas emerge, ranked, with what confidence? | Fusion (restricted) |

The sentence in the app that I care about most sits right above that list: *"A negative answer is a valid, complete result."* That is a design constraint, not a disclaimer. A "no" to Q1 or Q4 is publishable, and the software has to be able to say it without looking like it crashed.

## Hard rules

Before any code, the spec has a section of six rules that every contributor (human or agent) must follow. They shape the architecture more than any technology choice does:

1. **No public disclosure of newly detected candidate locations.** Candidates are written only to a git-ignored `outputs/restricted/` folder, through a single code path.
2. **Never fabricate** identifiers, dates, dataset names or accuracy numbers. If a call fails, record the failure.
3. **Ask the human before spending money or using credentials.**
4. **Desk analysis only.** No fieldwork instructions.
5. **Honest output.** Every result carries a confidence level and the validation score it rests on. The vocabulary is "candidate area for verification", never "waste found".
6. **Log provenance.** Every raster has a sidecar file recording its source, ID, acquisition date, download date, processing steps and the script's commit hash.

That first rule is also why this blog series contains no coordinates and no candidate locations, and why the screenshots come from synthetic data.

## What success looks like

The success criterion for the detection phase is written down before the results exist, which is the only way it means anything: at least one detector reaches **recall@50 ≥ 0.5** on the known features in at least one historical layer, and **clearly beats a random baseline**. If not, the result is documented as negative and the pipeline stops for human review.

The experiment as a whole is done when:

1. Q1–Q5 each have a documented answer, positive or negative, backed by artefacts anyone can inspect.
2. If detection passes, a restricted, ranked candidate set exists with review sheets.
3. The public report can be rebuilt from raw data with **one command**.
4. No newly detected coordinates appear anywhere outside the restricted folder.

## Why it's hard

The spec has a list of known pitfalls, and I find it the most useful page in the repo:

- **Film saturation.** Bright desert sand clips in the scans, so everything needs local contrast normalisation first.
- **Moving dunes.** Dunes shift tens of metres per decade. You can't use them as control points, and they have to be masked in change detection.
- **Panoramic distortion.** CORONA and KH-9 panoramic frames have strong across-track scale change, so a single polynomial fit over a frame fails.
- **Clutter.** Army presence since 1966, scavenging for cable and rails, and recent cleanup excavations all produce real disturbances that aren't burials. Dating a disturbance matters as much as spotting it.
- **Label noise.** The reference locations are approximate. Work on Chornobyl showed that labels derived from archives can drop classifier accuracy from about 98% to about 65%, so every metric here is indicative at best.
- **Resolution floor.** 1960s CORONA at roughly 2–3 m can show trenches and vehicle parks, not individual drums.

## Where it stands today

This is a status check as of 22 December 2026, written the same day, so treat it as a snapshot.

- The coverage catalogue (Q1) has run on live data. The app reports it as "computed, not answered yet: a person still has to check something". Under the project's go/no-go rule, that state means frames with unknown cloud cover need a human look at their browse images.
- I've exported and co-registered a modern stack (Sentinel-2, Sentinel-1, PALSAR radar and a DEM) for both study areas, apart from one Sentinel-2 composite that Earth Engine's compute quota cut off.
- I've run the first blind test on one study area using only modern layers: texture, DEM relief and radar detectors. **None of them beats the random baseline.** Every row of the table reads 0.000 recall.

I don't want to oversell that zero or dismiss it. That test has one or two reference features, 23 to 61 positive tiles among hundreds of thousands to millions, and approximate labels, so even random guessing would be expected to hit almost nothing. It says very little about whether the detectors work. Identical zeros across every detector are also a warning sign that something upstream, such as label alignment, might be off. Checking that is next.

The historical frames are the heart of the project and haven't been georeferenced yet, so Q3 and the historical part of Q4 are still open. That is exactly the situation the "negative results are first-class" rule was written for.

## What's next

In [part 2](/blog/sbf-2-architecture) I'll walk through the architecture: the seven pipeline phases, the shared contracts that let them be built in parallel, and what happened when the pipeline met real data for the first time. [Part 3](/blog/sbf-3-the-viewer) covers the viewer app, including how it's designed so that it is hard to misread a result as a finding.
