<div align="center">

# HERBARIUM

**Procedural 3D botanical composition generator built with raw WebGL and custom GLSL shaders.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-111111?style=flat-square&logo=githubpages&logoColor=white)](https://tangozozo.github.io/Herbarium/)
[![WebGL](https://img.shields.io/badge/WebGL_1.0-GLSL-18181b?style=flat-square&logo=webgl&logoColor=white)](#rendering-pipeline)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-10b981?style=flat-square)](#project-structure)
[![Species](https://img.shields.io/badge/Botanical_Species-48-18181b?style=flat-square)](#key-features)

**🇬🇧 English** · [🇫🇷 Français](README.fr.md) · [Live Demo](https://tangozozo.github.io/Herbarium/) · [Features](#key-features) · [Architecture](#rendering-pipeline) · [Controls](#controls--shortcuts) · [Quick Start](#quick-start)

<br />

<img src="docs/preview.jpg" alt="Herbarium 3D procedural botanical composition rendered in WebGL" width="100%" />

</div>

---

## Overview

**Herbarium** generates deterministic 3D floral compositions directly in the browser using native WebGL and vanilla ES Modules — with **zero external libraries or build steps**. Every composition is assembled from a curated catalog of **48 rare and exotic botanical species** spanning **14 geometric archetypes**, resolved in 3D space with an anti-overlap solver, and rendered through a two-pass GPU pipeline with four switchable post-process shaders.

## Key Features

| Area | Details |
| :--- | :--- |
| **Botanical Catalog** | 48 researched niche & exotic species (`flora-db.js`) distributed across 14 procedural 3D morphological archetypes. |
| **3D Anti-Overlap Solver** | Ensures every generated bloom occupies distinct 3D space without colliding (`d >= (r1 + r2) * 0.90`). |
| **Two-Pass WebGL Pipeline** | Pass 1 renders animated 3D point clouds, edge-hair filaments, and architectural threads to a framebuffer; Pass 2 runs fullscreen GLSL post-processing. |
| **4 Post-Process Shaders** | `BAYER` (ordered 4×4 Bayer dithering), `GRAVURE` (digital etching), `CEL` (cel-shading), and `HALO` (luminous bloom). |
| **Micro-Pixel Density & Grid** | Switchable `MICRO` / `PIXEL` / `BRUT` pixelation density plus toggleable architectural `TRAME` overlay. |
| **7 Chromatic Palettes** | `Argentique`, `Exotique`, `Clair-Obscur`, `Biolum`, `Ikebana`, `Éclipse`, `Aurore`, plus `Aléatoire` (`auto`). |
| **Deterministic Seeds & Export** | Shareable `#XXXX-XXXX` seed synced in the URL hash + direct **PNG** canvas export (`preserveDrawingBuffer: true`). |

## Rendering Pipeline

```mermaid
flowchart LR
    Seed["URL Hash Seed<br/>(#XXXX-XXXX)"] --> Gen["scene3d.js<br/>3D Point Cloud + Anti-Overlap Solver"]
    DB["flora-db.js<br/>48 Species · 14 Archetypes"] --> Gen
    Gen --> Pass1["WebGL Pass 1<br/>Flow Field + Emergence Vertex Shader"]
    Pass1 --> FBO["Offscreen Framebuffer<br/>(uTex)"]
    FBO --> Pass2["WebGL Pass 2<br/>BAYER · GRAVURE · CEL · HALO"]
    Pass2 --> Screen["Canvas Output & PNG Export"]
```

### Technical Highlights

- **Organic GPU Motion:** The vertex shader (`SCENE_VS`) displaces each point along a multi-frequency 3D trigonometric flow field with smooth height-normalized emergence (`uGrow`) and animated filament tips (`aVec`).
- **Pure Deterministic Geometry:** `buildBotanicalScene(seed, palette)` is completely decoupled from the DOM and WebGL context, enabling automated Node.js verification of geometry determinism, uniqueness, and spatial non-overlap.
- **Zero-Dependency Deployment:** Runs as static ES Modules directly on GitHub Pages with no bundler, transpiler, or runtime packages.

## Controls & Shortcuts

| Action | Control |
| :--- | :--- |
| **Orbit 3D camera** | Click & drag on the canvas |
| **Generate new composition** | `Space` or **Générer une composition** button |
| **Copy permalink seed** | Click `#XXXX-XXXX` in the top-right corner |
| **Switch shader** | `BAYER` → `GRAVURE` → `CEL` → `HALO` |
| **Adjust density / grid** | `MICRO` (`MICRO` / `PIXEL` / `BRUT`) · `TRAME` toggle |
| **Export image** | `PNG` button |

## Project Structure

```text
Herbarium/
├── index.html          # Semantic HUD shell, SVG emblem, and ES module entry
├── style.css           # Minimal obsidian HUD and responsive controls
├── flora-db.js         # 48 rare & exotic botanical species definitions
├── scene3d.js          # 14 3D archetypes, 7 palettes, PRNG seeds, anti-overlap solver
├── webgl-app.js        # Native WebGL 1.0 two-pass renderer, GLSL shaders, orbit & export
├── test.mjs            # Automated Node.js verification suite (determinism, species, overlaps)
└── docs/
    └── preview.jpg     # Showcase render
```

## Quick Start

No installation required — serve the directory with any static HTTP server:

```bash
git clone https://github.com/Tangozozo/Herbarium.git
cd Herbarium
python -m http.server 8080
```

Then open `http://localhost:8080`.

### Run Verification Suite

Requires Node.js 18+:

```bash
node test.mjs
```

Verifies SHA-256 point-cloud determinism, seed hash round-trips, all 48 species (> 6,000 points each), 30/30 unique bouquets with zero 3D bloom overlaps, and all 7 color palettes.

---

<div align="center">

Built by **[Tanguy Delalandre](https://tangozozo.github.io/portfolio/)** · [GitHub](https://github.com/Tangozozo)

</div>
