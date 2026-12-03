# HERBARIUM // 3D Micro-Pixel

Générateur procédural de compositions florales 3D en WebGL natif, combinant nuages de points botaniques, 48 espèces rares et exotiques, et shaders post-process (*Bayer 4×4*, *Gravure*, *Cel-shading*, *Halo*).

## Fonctionnalités

- **48 espèces botaniques 3D** réparties sur 14 archétypes morphologiques (`flora-db.js`, `scene3d.js`) avec solveur anti-chevauchement 3D.
- **4 shaders GPU WebGL** (`BAYER`, `GRAVURE`, `CEL`, `HALO`) + densité `MICRO` / `PIXEL` / `BRUT` + `TRAME` architecturale.
- **7 palettes chromatiques** dont *Argentique* (rehaussé) et *Exotique*.
- **Déterministe par seed** (`#XXXX-XXXX` synchronisé dans l'URL) + export **PNG**.
- **Zéro dépendance externe** (HTML / CSS / WebGL natif), compatible directement avec **GitHub Pages**.

## Lancer en local

```bash
python -m http.server 8080
```

## Self-check

```bash
node test.mjs
```
