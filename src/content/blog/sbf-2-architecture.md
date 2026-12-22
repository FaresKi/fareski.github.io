---
title: 'Sahara Burial Finder, part 2: contracts first, then everything else'
description: "The architecture of a research pipeline built to be wrong safely: shared contracts, a blind-test harness detectors can't cheat on, provenance on every raster, and what broke the first time it met real data."
pubDate: 2026-12-22
updatedDate: ''
tags:
  - sahara burial finder
  - architecture
  - python
  - research software
draft: false
comments: true
---

## Introduction

In [part 1](/blog/sbf-1-purpose-and-goals) I described what Sahara Burial Finder is for. This post is about how it's put together, and I'll start with the property I care about most: **the pipeline is designed so that a wrong result is hard to produce quietly.**

That sounds abstract, so here is the concrete version. A pipeline like this can fail in ways that look like success: a detector that accidentally saw the answers, a raster of unknown origin, a coordinate that ended up in a log file, a number nobody can reproduce. Most of the architecture exists to make those particular failures loud or impossible.

For scale: the Python side is about 29,000 lines in `src/` plus about 15,500 lines of tests, and the last full run had 978 passing Python tests (one skipped). That is a lot of code for a solo experiment, and I'll explain in the last section why it ended up that size.

## The shape of the pipeline

One command-line tool, `sbf`, with one sub-command group per phase:

| Phase | Answers | Command group | What it does |
|---|---|---|---|
| 1 | Q1 | `sbf catalog` | Searches the USGS archive, builds a coverage table, makes a go/no-go call |
| 2 | Q2 | `sbf ingest` | Downloads declassified frames; exports modern Sentinel/PALSAR/DEM data |
| 3 | Q3 | `sbf georef` | Places old film frames on the map |
| 4 | Q4 | `sbf features`, `sbf detect` | Tiles imagery, runs detectors, scores them in a blind test |
| 5 | Q5 | `sbf docs` | Mines historical documents for a spatial prior |
| 6 | Q6 | `sbf fuse` | Combines evidence and ranks candidates (restricted) |
| 7 | | `sbf report`, `sbf run-all` | Writes the public report; rebuilds everything offline |

```mermaid
flowchart LR
  accTitle: The seven pipeline phases
  accDescr: Catalogue, ingest, georeferencing and detection run in order, ending in a blind test. Fusion also takes a spatial prior from document mining, and is restricted. The report comes last.
  catalog["catalog<br/>Q1"] --> ingest["ingest<br/>Q2"] --> georef["georef<br/>Q3"] --> detect["features + detect<br/>Q4, blind test"] --> fuse["fuse<br/>Q6, restricted"] --> report["report"]
  ingest -. modern stack .-> detect
  docs["docs: spatial prior<br/>Q5"] --> fuse
  classDef restricted stroke-dasharray: 5 4
  class fuse restricted
```

Each phase is its own Python package under `src/sbf/`, and each exposes a Typer app that the top-level CLI mounts. Adding a phase touches no shared file, which matters later when I explain how it was built.

## Contracts first

The most useful file in the repository isn't code. `ARCHITECTURE.md` is 94 lines of **decisions and shared contracts**, written before the phases were implemented. Its stated purpose is "so phases can be built in parallel without collisions".

Some of the decisions are plain tooling choices. Python 3.12 via `uv`. No system GDAL: `rasterio` wheels bundle it, so the project installs on a laptop without Homebrew pain. Both study areas use one metric projection (UTM 31N), because a single metric CRS makes tiling simple.

Others are about trust:

| | Decision | Why |
|---|---|---|
| D5 | Every external service (USGS, Earth Engine, the LLM) sits behind a thin client class injected into pure logic. **Tests never touch the network.** | Credentials are gated by a human, and CI must stay green offline. |
| D6 | Heavy dependencies (torch, transformers, the Earth Engine SDK) are optional extras, imported lazily. | Fast install, fast tests. |
| D7 | **Detectors never see reference labels.** Only the scoring harness loads them. | It's the blind-test protocol. |
| D8 | Anything derived from candidate scores with coordinates is written only through one module, `sbf.core.restricted`. Logging geometries or coordinates from detection and fusion is forbidden: log tile counts and IDs only. | The no-disclosure rule. |

### The score table

The contract that does the most work is the **score table**. Every detector, whatever it does internally, writes one Parquet file per (detector, layer, tile size):

```text
data/processed/scores/{aoi}/{detector}__{layer}__{size_m}m.parquet
```

| column | meaning |
|---|---|
| `tile_id` | deterministic, like `REG-128-00012-00034`: same inputs give the same IDs |
| `aoi_id`, `size_m` | study area, 64 or 128 m |
| `detector` | `texture`, `embed_iforest`, `change_diff`, `sar_z`, `dem_relief`, `random`, `prior`, … |
| `layer` | which imagery it ran on |
| `score` | raw, higher means more anomalous |
| `score_norm` | rank-normalised to [0, 1] per (aoi, detector, layer, size) |

Detectors, the blind-test harness, the document prior, fusion and (later) the viewer all meet at this table. Adding a detector means writing a file in this format. Nothing else needs to know it exists, and the viewer discovers it automatically. Note what's *not* in the table: coordinates. Tile IDs map to geometry through the grid, so score tables are safe to keep around and must never be printed with geometry.

The **random baseline is a detector like any other**. It writes a score table over the same tiles, so "does it beat chance?" is answered by the same code path as everything else, not by a separate hand-rolled comparison.

## Provenance on every raster

Every raster the pipeline writes gets a sidecar file, `*.prov.json`:

```json
{
  "source": "...",
  "source_id": "...",
  "acquisition_date": "YYYY-MM-DD",
  "download_date": "ISO8601",
  "processing_steps": ["..."],
  "inputs": ["path", "..."],
  "script_commit": "<git sha | 'uncommitted' | 'no-git'>",
  "sbf_version": "x.y.z"
}
```

The function that writes rasters, `write_cog`, takes the provenance as a required keyword argument, so you cannot produce an unlabelled raster by accident. The `script_commit` field is also `"uncommitted"` when `src/` or `config/` is dirty, so a figure can't claim a clean commit it didn't come from.

![The app's provenance page](/images/blog/sbf-provenance.png "The provenance page in the viewer, showing the sidecar records and the pipeline run manifest for the demo project.")

## The blind test

The test that decides whether the whole idea works is deliberately boring:

1. Detectors rank every tile of a study area from most to least unusual, **without access to the answers**.
2. The harness loads the known reference features and checks where they landed in the ranking.
3. It reports **recall@K** for K = 10, 50 and 100, average precision, and the same numbers for a seeded random baseline.

Two details matter. First, recall is computed at the *feature* level: a known feature counts as found if any of its tiles is in the top K. Tile-level recall and average precision are reported next to it. Second, the harness says out loud when the test is weak. In the synthetic demo it says "only 2 reference features scored; recall moves in steps of 0.50", and that sentence is there because it's the honest thing to say about a test with two positives.

## Gates, and what a "no" looks like

The pipeline stops and waits for a human at six points: the Phase 1 go/no-go decision, any purchase, credential setup, review of the exclusion mask, review of the document extractions, and before producing restricted outputs from real data. Agents are told to stop and report at these gates and never bypass them.

`sbf run-all` rebuilds every public output from `data/raw/` with **no network and no credentials**. Its exit codes carry meaning:

| code | meaning |
|---|---|
| 0 | ok |
| 1 | a stage failed |
| 3 | stopped at a gate: needs review |
| 4 | stopped at a gate: no-go |
| 6 | the public leak check found something |

A blind-test failure is deliberately *not* an error code. In the spec's words, it is "a recorded negative result, not a pipeline error: the report is still written and fusion is skipped." The last stage of every run is `check-public`, which fails the build if anything under `outputs/public/` contains coordinates that aren't already-public reference points.

## What broke the first time it met real data

Until recently, everything past Phase 1 had only ever run on synthetic data. This is the cost of "tests never touch the network": recorded fixtures can't tell you how the live service behaves. In the last two days I ran the modern-data exports against real Earth Engine, and four things broke that no test could have caught:

1. **Off by one pixel.** I requested each export tile with a `region` rectangle, and Earth Engine rounded it outward by a pixel: a probe on the real elevation image returned 2,237 px where 2,236 was expected. The tile writer checks shapes strictly and raised an error, which is the good outcome, because the alternative was a silently shifted mosaic. The fix was to pin the grid with `dimensions` plus `crs_transform`, which returned exact sizes.
2. **Memory limits.** At the default 20 MB per tile, the Sentinel-2 composites hit Earth Engine's memory limit. At 5 MB per tile (about 456 px square) they succeeded, so the exporter now takes `--max-tile-mb`. The price is roughly four times more requests: each Sentinel-2 product took 75 to 85 minutes.
3. **A fully masked "latest" PALSAR epoch.** The newest radar mosaic was a single image that turned out to be completely masked over one study area, while every year from 2007 to 2023 had full coverage. "Latest" now means "newest epoch with at least 50% valid pixels over the area".
4. **A compute quota.** After hours of exports the project was put into Earth Engine's restricted mode, and one yearly median composite never finished. I killed it rather than burn more quota.

None of these is interesting science. They're the unglamorous middle of a pipeline, and they're why the architecture keeps provenance and fails loudly instead of "handling" odd data.

## How it was built

The architecture file's real job was to let several coding agents work at once. I wrote the spec and the contracts, split the work into units that touch disjoint files, and ran small swarms of agents against those units, gating each wave with the linter, type-checker and the relevant tests before moving on. The rule that made it work: *code for downstream phases can be built against the contracts using synthetic data, long before the real data is available.* That's how a pipeline that has barely touched real imagery already has 29,000 lines behind it, and why the synthetic demo project exists at all.

I wrote about the human side of this in [Software craftsmanship & AI](/blog/software-craftsmanship-ai): agents are fast, but someone still has to own the boundaries. In this project the boundaries are the contracts above.

In [part 3](/blog/sbf-3-the-viewer) I'll cover the viewer: how a local web app was designed to show all of this without making anyone mistake an anomaly score for a finding.
