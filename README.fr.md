<div align="center">

# HERBARIUM

**Générateur procédural de compositions florales 3D en WebGL natif et shaders GLSL personnalisés.**

[![Démo en ligne](https://img.shields.io/badge/D%C3%A9mo_en_ligne-GitHub_Pages-111111?style=flat-square&logo=githubpages&logoColor=white)](https://tangozozo.github.io/Herbarium/)
[![WebGL](https://img.shields.io/badge/WebGL_1.0-GLSL-18181b?style=flat-square&logo=webgl&logoColor=white)](#pipeline-de-rendu)
[![Zéro Dépendance](https://img.shields.io/badge/D%C3%A9pendances-0-10b981?style=flat-square)](#structure-du-projet)
[![Espèces](https://img.shields.io/badge/Esp%C3%A8ces_Botaniques-48-18181b?style=flat-square)](#fonctionnalités-clés)

[🇬🇧 English](README.md) · **🇫🇷 Français** · [Démo en ligne](https://tangozozo.github.io/Herbarium/) · [Fonctionnalités](#fonctionnalités-clés) · [Architecture](#pipeline-de-rendu) · [Contrôles](#contrôles--raccourcis) · [Démarrage rapide](#démarrage-rapide)

<br />

<img src="docs/preview.jpg" alt="Composition florale 3D procédurale Herbarium rendue en WebGL" width="100%" />

</div>

---

## Présentation

**Herbarium** génère des compositions florales 3D déterministes directement dans le navigateur en WebGL natif et ES Modules — avec **zéro dépendance externe ni étape de build**. Chaque composition assemble un catalogue de **48 espèces botaniques rares et exotiques** réparties sur **14 archétypes morphologiques**, placées dans l'espace 3D par un solveur anti-chevauchement puis rendues via un pipeline GPU en deux passes doté de quatre shaders post-process commutables.

## Fonctionnalités clés

| Domaine | Détails |
| :--- | :--- |
| **Catalogue botanique** | 48 espèces rares & exotiques (`flora-db.js`) déclinées en 14 archétypes géométriques 3D procéduraux. |
| **Solveur anti-chevauchement 3D** | Garantit que chaque fleur occupe un volume 3D distinct sans collision (`d >= (r1 + r2) * 0.90`). |
| **Pipeline WebGL 2 passes** | La passe 1 rend nuages de points 3D animés, filaments de bord et trames architecturales dans un framebuffer ; la passe 2 applique les shaders post-process plein écran. |
| **4 shaders post-process** | `BAYER` (tramage ordonné Bayer 4×4), `GRAVURE` (gravure numérique), `CEL` (cel-shading) et `HALO` (bloom lumineux). |
| **Densité micro-pixel & trame** | Densité commutable `MICRO` / `PIXEL` / `BRUT` + calque de `TRAME` architecturale activable. |
| **7 palettes chromatiques** | `Argentique`, `Exotique`, `Clair-Obscur`, `Biolum`, `Ikebana`, `Éclipse`, `Aurore`, plus `Aléatoire` (`auto`). |
| **Seeds déterministes & export** | Seed partageable `#XXXX-XXXX` synchronisée dans le hash de l'URL + export direct **PNG** (`preserveDrawingBuffer: true`). |

## Pipeline de rendu

```mermaid
flowchart LR
    Seed["Seed URL Hash<br/>(#XXXX-XXXX)"] --> Gen["scene3d.js<br/>Nuage de points 3D + Solveur anti-chevauchement"]
    DB["flora-db.js<br/>48 espèces · 14 archétypes"] --> Gen
    Gen --> Pass1["WebGL Passe 1<br/>Champ de flux + Émergence (Vertex Shader)"]
    Pass1 --> FBO["Framebuffer hors-écran<br/>(uTex)"]
    FBO --> Pass2["WebGL Passe 2<br/>BAYER · GRAVURE · CEL · HALO"]
    Pass2 --> Screen["Rendu Canvas & Export PNG"]
```

### Points techniques clés

- **Mouvement organique sur GPU :** Le vertex shader (`SCENE_VS`) anime chaque point via un champ de flux trigonométrique 3D multi-fréquence, une émergence lissée par altitude (`uGrow`) et des filaments oscillants (`aVec`).
- **Géométrie pure et déterministe :** `buildBotanicalScene(seed, palette)` est totalement découplée du DOM et de WebGL, permettant une vérification automatisée sous Node.js (déterminisme SHA-256, unicité et absence de chevauchement 3D).
- **Déploiement zéro dépendance :** Fonctionne en ES Modules statiques directement sur GitHub Pages, sans bundler ni package runtime.

## Contrôles & raccourcis

| Action | Contrôle |
| :--- | :--- |
| **Orbiter la caméra 3D** | Cliquer-glisser sur le canvas |
| **Générer une nouvelle composition** | `Espace` ou bouton **Générer une composition** |
| **Copier le permalien de seed** | Cliquer sur `#XXXX-XXXX` en haut à droite |
| **Changer de shader** | `BAYER` → `GRAVURE` → `CEL` → `HALO` |
| **Ajuster densité / trame** | `MICRO` (`MICRO` / `PIXEL` / `BRUT`) · bouton `TRAME` |
| **Exporter l'image** | Bouton `PNG` |

## Structure du projet

```text
Herbarium/
├── index.html          # Interface HUD sémantique, emblème SVG et point d'entrée ES Module
├── style.css           # HUD obsidienne minimal et contrôles responsives
├── flora-db.js         # Définitions des 48 espèces botaniques rares & exotiques
├── scene3d.js          # 14 archétypes 3D, 7 palettes, seeds PRNG, solveur anti-chevauchement
├── webgl-app.js        # Moteur WebGL 1.0 deux passes, shaders GLSL, orbite & export PNG
├── test.mjs            # Suite de vérification Node.js (déterminisme, espèces, collisions)
└── docs/
    └── preview.jpg     # Visuel de présentation
```

## Démarrage rapide

Aucune installation requise — il suffit de servir le dossier avec un serveur HTTP statique :

```bash
git clone https://github.com/Tangozozo/Herbarium.git
cd Herbarium
python -m http.server 8080
```

Ouvre ensuite `http://localhost:8080`.

### Lancer les vérifications

Nécessite Node.js 18+ :

```bash
node test.mjs
```

Vérifie le déterminisme SHA-256 du nuage de points, les allers-retours de seed URL, les 48 espèces (> 6 000 points chacune), l'unicité de 30 bouquets aléatoires sans aucun chevauchement 3D et les 7 palettes chromatiques.

---

<div align="center">

Développé par **[Tanguy Delalandre](https://tangozozo.github.io/portfolio/)** · [GitHub](https://github.com/Tangozozo)

</div>
