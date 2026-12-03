// Pure 3D procedural botanical point-cloud, edge-hair, and architectural thread generator
// Driven by 48 researched niche & exotic botanical species across 14 3D geometric archetypes.

import { FLORA_DB, FLORA_BY_ID } from './flora-db.js';

export { FLORA_DB as SPECIES_3D, FLORA_BY_ID as SPECIES_MAP };

const TAU = Math.PI * 2;
const LIGHT = norm([-0.35, 0.55, 0.78]);

export const PALETTES = {
  exotique: {
    label: 'Exotique',
    stem: [0.10, 0.34, 0.18],
    leafD: [0.06, 0.24, 0.14],
    leafL: [0.22, 0.60, 0.32],
    flowers: [
      { deep: [0.56, 0.04, 0.20], mid: [0.98, 0.14, 0.44], light: [1.0, 0.72, 0.84], nectar: [1.0, 0.90, 0.24] },
      { deep: [0.58, 0.14, 0.02], mid: [1.0, 0.44, 0.06], light: [1.0, 0.86, 0.40], nectar: [1.0, 0.96, 0.50] },
      { deep: [0.06, 0.16, 0.62], mid: [0.16, 0.46, 1.0], light: [0.74, 0.90, 1.0], nectar: [1.0, 0.88, 0.28] },
      { deep: [0.34, 0.06, 0.56], mid: [0.72, 0.22, 1.0], light: [0.92, 0.76, 1.0], nectar: [0.44, 1.0, 0.72] },
      { deep: [0.54, 0.36, 0.02], mid: [1.0, 0.78, 0.10], light: [1.0, 0.96, 0.64], nectar: [0.98, 0.36, 0.14] },
      { deep: [0.04, 0.38, 0.36], mid: [0.10, 0.84, 0.74], light: [0.74, 1.0, 0.96], nectar: [1.0, 0.86, 0.32] },
    ],
    connTint: [0.94, 0.92, 0.96],
  },
  argentique: {
    label: 'Argentique',
    stem: [0.16, 0.22, 0.20],
    leafD: [0.10, 0.16, 0.15],
    leafL: [0.36, 0.46, 0.44],
    flowers: [
      { deep: [0.18, 0.19, 0.24], mid: [0.68, 0.70, 0.76], light: [0.98, 0.98, 1.0], nectar: [0.95, 0.24, 0.38] },
      { deep: [0.14, 0.16, 0.24], mid: [0.58, 0.62, 0.72], light: [0.94, 0.96, 1.0], nectar: [0.28, 0.62, 1.0] },
      { deep: [0.42, 0.02, 0.09], mid: [0.92, 0.10, 0.26], light: [1.0, 0.62, 0.72], nectar: [1.0, 0.84, 0.36] },
      { deep: [0.16, 0.15, 0.18], mid: [0.64, 0.63, 0.66], light: [0.98, 0.96, 0.92], nectar: [0.98, 0.74, 0.24] },
      { deep: [0.06, 0.14, 0.42], mid: [0.22, 0.44, 0.88], light: [0.80, 0.90, 1.0], nectar: [1.0, 0.84, 0.38] },
    ],
    connTint: [0.88, 0.90, 0.94],
  },
  clairobscur: {
    label: 'Clair-Obscur',
    stem: [0.14, 0.28, 0.15],
    leafD: [0.09, 0.22, 0.11],
    leafL: [0.28, 0.48, 0.22],
    flowers: [
      { deep: [0.44, 0.02, 0.12], mid: [0.84, 0.10, 0.28], light: [1.0, 0.78, 0.86], nectar: [0.94, 0.82, 0.24] },
      { deep: [0.38, 0.20, 0.04], mid: [0.86, 0.56, 0.16], light: [1.0, 0.90, 0.60], nectar: [0.96, 0.86, 0.40] },
      { deep: [0.28, 0.24, 0.22], mid: [0.76, 0.72, 0.66], light: [0.98, 0.96, 0.93], nectar: [0.88, 0.78, 0.34] },
      { deep: [0.14, 0.12, 0.40], mid: [0.38, 0.36, 0.82], light: [0.80, 0.82, 1.0], nectar: [0.92, 0.80, 0.36] },
    ],
    connTint: [0.92, 0.88, 0.84],
  },
  biolum: {
    label: 'Biolum',
    stem: [0.04, 0.28, 0.28],
    leafD: [0.04, 0.22, 0.28],
    leafL: [0.14, 0.56, 0.64],
    flowers: [
      { deep: [0.04, 0.26, 0.46], mid: [0.10, 0.76, 0.98], light: [0.76, 0.98, 1.0], nectar: [0.42, 1.0, 0.82] },
      { deep: [0.38, 0.04, 0.30], mid: [0.94, 0.16, 0.66], light: [1.0, 0.76, 0.94], nectar: [1.0, 0.92, 0.38] },
      { deep: [0.22, 0.06, 0.50], mid: [0.56, 0.28, 0.98], light: [0.88, 0.78, 1.0], nectar: [0.38, 0.96, 1.0] },
    ],
    connTint: [0.68, 0.92, 1.0],
  },
  ikebana: {
    label: 'Ikebana',
    stem: [0.16, 0.24, 0.14],
    leafD: [0.11, 0.20, 0.12],
    leafL: [0.32, 0.46, 0.24],
    flowers: [
      { deep: [0.46, 0.05, 0.05], mid: [0.92, 0.18, 0.14], light: [1.0, 0.68, 0.62], nectar: [0.96, 0.80, 0.28] },
      { deep: [0.40, 0.20, 0.26], mid: [0.86, 0.54, 0.62], light: [1.0, 0.88, 0.92], nectar: [0.92, 0.82, 0.38] },
      { deep: [0.34, 0.32, 0.28], mid: [0.80, 0.76, 0.72], light: [0.98, 0.97, 0.94], nectar: [0.90, 0.76, 0.28] },
    ],
    connTint: [0.94, 0.90, 0.86],
  },
  eclipse: {
    label: 'Éclipse',
    stem: [0.20, 0.16, 0.12],
    leafD: [0.16, 0.12, 0.09],
    leafL: [0.46, 0.32, 0.20],
    flowers: [
      { deep: [0.44, 0.08, 0.03], mid: [0.94, 0.36, 0.10], light: [1.0, 0.76, 0.48], nectar: [1.0, 0.88, 0.42] },
      { deep: [0.44, 0.24, 0.04], mid: [0.96, 0.64, 0.14], light: [1.0, 0.90, 0.56], nectar: [1.0, 0.94, 0.68] },
      { deep: [0.32, 0.06, 0.12], mid: [0.74, 0.18, 0.32], light: [0.98, 0.64, 0.72], nectar: [0.96, 0.84, 0.44] },
    ],
    connTint: [0.96, 0.82, 0.70],
  },
  aurore: {
    label: 'Aurore',
    stem: [0.12, 0.28, 0.26],
    leafD: [0.10, 0.22, 0.26],
    leafL: [0.30, 0.54, 0.58],
    flowers: [
      { deep: [0.28, 0.18, 0.50], mid: [0.66, 0.48, 0.92], light: [0.94, 0.88, 1.0], nectar: [0.98, 0.92, 0.62] },
      { deep: [0.46, 0.20, 0.32], mid: [0.90, 0.54, 0.70], light: [1.0, 0.88, 0.94], nectar: [1.0, 0.92, 0.68] },
      { deep: [0.14, 0.38, 0.46], mid: [0.44, 0.80, 0.88], light: [0.86, 0.98, 1.0], nectar: [0.96, 0.92, 0.70] },
    ],
    connTint: [0.88, 0.88, 0.98],
  },
};

export const PALETTE_KEYS = Object.keys(PALETTES);

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatSeed(seed) {
  const hex = (seed >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `#${hex.slice(0, 4)}-${hex.slice(4)}`;
}

export function parseSeedFromHash(hash) {
  const clean = (hash || '').replace(/[^0-9a-fA-F]/g, '');
  if (clean.length === 8) return parseInt(clean, 16) >>> 0;
  return null;
}

export function randomSeed() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] >>> 0;
  }
  return (Math.random() * 0xffffffff) >>> 0;
}

function clamp(x, a = 0, b = 1) {
  return x < a ? a : x > b ? b : x;
}
function smooth(a, b, x) {
  x = clamp((x - a) / (b - a));
  return x * x * (3 - 2 * x);
}
function mix3(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
function norm(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}
function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function makeFrame(center, axis) {
  const Z = norm(axis);
  let X = cross([0, 1, 0], Z);
  if (Math.hypot(X[0], X[1], X[2]) < 1e-3) X = [1, 0, 0];
  X = norm(X);
  const Y = cross(Z, X);
  return {
    pt: (p) => [
      center[0] + X[0] * p[0] + Y[0] * p[1] + Z[0] * p[2],
      center[1] + X[1] * p[0] + Y[1] * p[1] + Z[1] * p[2],
      center[2] + X[2] * p[0] + Y[2] * p[1] + Z[2] * p[2],
    ],
    dir: (p) => [
      X[0] * p[0] + Y[0] * p[1] + Z[0] * p[2],
      X[1] * p[0] + Y[1] * p[1] + Z[1] * p[2],
      X[2] * p[0] + Y[2] * p[1] + Z[2] * p[2],
    ],
  };
}

function petalSurface(o) {
  const N = 64;
  const R = new Float32Array(N + 1);
  const Zt = new Float32Array(N + 1);
  const PH = new Float32Array(N + 1);
  let r = 0.03 * o.L;
  let z = 0;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const ph = o.phi0 + o.a1 * u + o.a2 * u * u * u;
    R[i] = r;
    Zt[i] = z;
    PH[i] = ph;
    r += (Math.sin(ph) * o.L) / N;
    z += (Math.cos(ph) * o.L) / N;
  }
  const ca = Math.cos(o.az);
  const sa = Math.sin(o.az);
  const width = (u) => o.W * Math.pow(Math.sin(Math.PI * Math.pow(clamp(u, 0, 1), o.shapePow || 0.78)), 0.72);

  function pos(u, v) {
    const uc = clamp(u, 0, 1);
    const f = uc * N;
    const i = Math.min(N - 1, f | 0);
    const t = f - i;
    const rr = R[i] + (R[i + 1] - R[i]) * t;
    const zz = Zt[i] + (Zt[i + 1] - Zt[i]) * t;
    const ph = PH[i] + (PH[i + 1] - PH[i]) * t;
    const w = width(uc);
    const nr = -Math.cos(ph);
    const nz = Math.sin(ph);
    const tw = o.tw * uc;
    const ct = Math.cos(tw);
    const st = Math.sin(tw);
    const off =
      w *
      (-o.k * v * v +
        o.ruf * Math.sin(uc * o.fr + o.ph + v * 1.3) * v * v * smooth(0.15, 0.6, uc) -
        0.1 * Math.exp(-(v * v) / 0.025));
    const sv = v * w;
    const sideAmt = sv * ct - off * st;
    const nAmt = sv * st + off * ct;
    const rad = rr + nr * nAmt;
    const zloc = zz + nz * nAmt;
    const tang = sideAmt + o.bend * uc * uc * o.L;
    return [ca * rad - sa * tang, sa * rad + ca * tang, zloc];
  }

  function inner(u) {
    const i = Math.round(clamp(u, 0, 1) * N);
    const ph = PH[i];
    return [-Math.cos(ph) * ca, -Math.cos(ph) * sa, Math.sin(ph)];
  }
  return { pos, width, inner };
}

export function buildBotanicalScene(seed, paletteKey = 'auto', forcedSpeciesIds = null) {
  const rand = mulberry32(seed);
  const rnd = (a, b) => a + rand() * (b - a);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];

  const resolvedKey =
    paletteKey === 'auto' || !PALETTES[paletteKey]
      ? pick(PALETTE_KEYS)
      : paletteKey;
  const pal = PALETTES[resolvedKey];

  const PTS = [];
  const HAIR = [];
  const CONN = [];
  const surfSamples = [];

  function put(arr, p, c, v, s, flag) {
    arr.push(p[0], p[1], p[2], c[0], c[1], c[2], v[0], v[1], v[2], s, flag);
  }

  function addPetal(fr, o, colSet, mode, nPts, nHair) {
    const S = petalSurface(o);
    const spots = [];
    if (mode === 'spotted') {
      for (let i = 0; i < 55; i++) {
        spots.push([0.08 + 0.6 * Math.pow(rand(), 1.25), rnd(-0.8, 0.8), rnd(0.005, 0.012) * o.L]);
      }
    }
    for (let i = 0; i < nPts; i++) {
      const u = Math.pow(rand(), 0.85);
      const v = rnd(-1, 1);
      const av = Math.abs(v);
      const P = S.pos(u, v);
      const e = 0.005;
      const Pu = S.pos(u + e, v);
      const Pv = S.pos(u, v + e);
      let nl = norm(cross([Pu[0] - P[0], Pu[1] - P[1], Pu[2] - P[2]], [Pv[0] - P[0], Pv[1] - P[1], Pv[2] - P[2]]));
      const ni = S.inner(u);
      if (nl[0] * ni[0] + nl[1] * ni[1] + nl[2] * ni[2] < 0) nl = [-nl[0], -nl[1], -nl[2]];
      let n = fr.dir(nl);
      const W = fr.pt(P);
      const front = n[2] > 0;
      if (!front) n = [-n[0], -n[1], -n[2]];

      let c;
      if (mode === 'leaf') {
        c = mix3(pal.leafD, pal.leafL, 0.25 + 0.55 * rand() * u);
        if (av < 0.06) c = mix3(c, pal.leafL, 0.65);
      } else {
        c = mix3(colSet.deep, colSet.mid, smooth(0.18, 0.78, av) * 0.7 + u * 0.35);
        if (av < 0.1 && u > 0.22) c = mix3(c, colSet.deep, 0.38 * (1 - av / 0.1));
        c = mix3(c, colSet.light, Math.max(smooth(0.76, 1.0, av), smooth(0.84, 1.0, u) * 0.65));
        const nect = (1 - smooth(0.1, 0.46, u)) * (1 - smooth(0.08, 0.34, av));
        c = mix3(c, colSet.nectar, nect * 0.85);
        if (!front) c = mix3(c, colSet.deep, 0.35);
      }

      if (mode === 'spotted' && front) {
        const w = S.width(u);
        for (let s = 0; s < spots.length; s++) {
          const sp = spots[s];
          const du = (u - sp[0]) * o.L;
          const dv = (v - sp[1]) * w;
          if (du * du * 0.5 + dv * dv < sp[2] * sp[2]) {
            c = mix3(c, colSet.deep, 0.88);
            break;
          }
        }
      }

      const diff = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
      let sh = (0.36 + 0.82 * diff) * (0.55 + 0.45 * smooth(0, 0.28, u)) * (0.85 + 0.28 * rand());
      if (rand() < 0.03) sh *= 1.4;
      c = [Math.min(1, c[0] * sh), Math.min(1, c[1] * sh), Math.min(1, c[2] * sh)];
      put(PTS, W, c, [0, 0, 0], rand(), 0);
      if (i % 15 === 0) surfSamples.push(W);
    }

    for (let i = 0; i < nHair; i++) {
      const u = 0.08 + 0.92 * Math.pow(rand(), 0.82);
      const v = rand() < 0.5 ? -1 : 1;
      const P = S.pos(u, v);
      const Q = S.pos(Math.min(1.02, u + 0.03 * rnd(-1, 2)), v * 1.25);
      let d = norm([Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]]);
      d = norm([d[0] + rnd(-0.4, 0.4), d[1] + rnd(-0.4, 0.4), d[2] + rnd(-0.4, 0.4)]);
      const len = o.L * rnd(0.022, 0.062) * (rand() < 0.08 ? 1.9 : 1) * (mode === 'leaf' ? 0.55 : 1);
      const W = fr.pt(P);
      const V = fr.dir(d).map((x) => x * len);
      const base = mode === 'leaf' ? pal.leafL : mix3(colSet.mid, colSet.light, 0.65);
      const tip = mode === 'leaf' ? [0.68, 0.74, 0.62] : colSet.light;
      const s = rand();
      put(HAIR, W, base, V, s, 0);
      put(HAIR, W, tip, V, s, 1);
    }
  }

  function addStamens(fr, L, colSet, count = 6, spreadScale = 1) {
    const base = rnd(0, TAU);
    for (let i = 0; i <= count; i++) {
      const pist = i === count;
      const a = pist ? rnd(0, TAU) : base + (i * TAU) / count + rnd(-0.22, 0.22);
      const len = L * (pist ? 0.76 : rnd(0.54, 0.68));
      const spread = (pist ? 0.1 : rnd(0.26, 0.4)) * spreadScale;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const at = (t) => [ca * spread * len * t * t, sa * spread * len * t * t, len * t * (1 - 0.14 * t)];

      for (let k = 0; k < 210; k++) {
        const t = rand();
        const p = at(t);
        const j = 0.007 * L;
        const c = mix3(pal.leafL, colSet.nectar, t);
        const sh = rnd(0.75, 1.15);
        put(PTS, fr.pt([p[0] + rnd(-j, j), p[1] + rnd(-j, j), p[2] + rnd(-j, j)]), c.map((x) => Math.min(1, x * sh)), [0, 0, 0], rand(), 0);
      }
      const tip = at(1);
      for (let k = 0; k < (pist ? 70 : 160); k++) {
        const th = rnd(0, TAU);
        const s = rnd(-1, 1);
        const rr = 0.025 * L * Math.sqrt(Math.max(0, 1 - s * s));
        const p = [tip[0] + Math.cos(th) * rr, tip[1] + Math.sin(th) * rr, tip[2] + s * 0.055 * L];
        const c = pist ? pal.leafL : mix3(colSet.deep, colSet.nectar, rand());
        put(PTS, fr.pt(p), c, [0, 0, 0], rand(), 0);
      }
    }
  }

  // ---------- 14 Parametric 3D Botanical Archetypes Serving All 48 Species ----------

  function addSpecies(spec, center, axis, L, colSet, altSet) {
    const fr = makeFrame(center, axis);
    const base = rnd(0, TAU);

    switch (spec.type) {
      case 'star': {
        const tiers = spec.tiers || 1;
        const perTier = spec.petals || 6;
        const nPts = Math.max(900, Math.floor(15000 / (tiers * perTier)));
        for (let t = 0; t < tiers; t++) {
          const sc = 1 - t * 0.18;
          for (let i = 0; i < perTier; i++) {
            const az = base + (i * TAU) / perTier + (t * TAU) / (perTier * 2) + rnd(-0.08, 0.08);
            addPetal(
              fr,
              {
                L: L * sc * rnd(0.92, 1.06),
                W: L * spec.w * sc,
                az,
                phi0: spec.reflex,
                a1: rnd(0.7, 1.1),
                a2: rnd(0.5, 1.4),
                tw: rnd(-0.7, 0.7),
                bend: rnd(-0.12, 0.12),
                k: 0.25,
                ruf: spec.ruf,
                fr: rnd(14, 24),
                ph: rnd(0, TAU),
                shapePow: 0.72,
              },
              t === 1 ? altSet : colSet,
              spec.spot ? 'spotted' : 'clean',
              nPts,
              Math.max(40, Math.floor(nPts * 0.055))
            );
          }
        }
        if (spec.stamens) addStamens(fr, L * 0.85, altSet, spec.stamens, spec.reflex > 1.2 ? 1.45 : 1.0);
        break;
      }

      case 'corona': {
        for (let i = 0; i < spec.tepals; i++) {
          const az = base + (i * TAU) / spec.tepals;
          addPetal(
            fr,
            { L: L * 0.96, W: L * 0.15, az, phi0: 1.28, a1: 0.35, a2: 0.2, tw: 0, bend: 0, k: 0.25, ruf: 0.08, fr: 12, ph: 0, shapePow: 0.7 },
            colSet,
            'clean',
            1350,
            60
          );
        }
        for (let i = 0; i < spec.rays; i++) {
          const a = base + (i * TAU) / spec.rays;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          for (let k = 0; k < 42; k++) {
            const t = k / 42;
            const r = L * (0.14 + t * spec.coronaR);
            const z = L * (0.14 + Math.sin(t * Math.PI) * 0.1);
            const p = fr.pt([ca * r, sa * r, z]);
            const band = t < 0.33 ? altSet.deep : t < 0.68 ? altSet.mid : altSet.light;
            put(PTS, p, band, [0, 0, 0], rand(), 0);
          }
        }
        addStamens(fr, L * 0.54, altSet, 3, 1.25);
        break;
      }

      case 'crown': {
        const tiers = spec.tiers || 1;
        const nPts = Math.max(900, Math.floor(14000 / (tiers * spec.bracts)));
        for (let tier = 0; tier < tiers; tier++) {
          const sc = 1 - tier * 0.18;
          for (let i = 0; i < spec.bracts; i++) {
            const az = base + tier * 0.35 + (i * TAU) / spec.bracts + rnd(-0.04, 0.04);
            addPetal(
              fr,
              { L: L * sc, W: L * spec.w * sc, az, phi0: spec.cup + tier * 0.2, a1: 0.55, a2: 0.18, tw: 0, bend: 0, k: 0.36, ruf: 0.06, fr: 10, ph: 0, shapePow: 0.68 },
              tier === 1 ? altSet : colSet,
              'clean',
              nPts,
              75
            );
          }
        }
        for (let i = 0; i < 5400; i++) {
          const u = rand();
          const th = rnd(0, TAU);
          const rad = L * spec.coreR * Math.sqrt(u);
          const z = L * spec.coreR * 0.85 * Math.sqrt(Math.max(0, 1 - u * 0.85));
          const p = fr.pt([rad * Math.cos(th), rad * Math.sin(th), z]);
          const col = mix3(colSet.nectar, colSet.light, 0.4 + 0.6 * (1 - u * 0.5)).map((x) => Math.min(1, x * rnd(0.7, 1.15)));
          put(PTS, p, col, [0, 0, 0], rand(), 0);
          if (i % 18 === 0) surfSamples.push(p);
        }
        break;
      }

      case 'pincushion': {
        // Hemispherical/spherical base + rigid radiating 3D pin-styles with glowing pin-heads
        for (let i = 0; i < 4200; i++) {
          const u = rand();
          const th = rnd(0, TAU);
          const phi = Math.acos(1 - u * spec.spread);
          const r = L * spec.dome;
          const p = fr.pt([r * Math.sin(phi) * Math.cos(th), r * Math.sin(phi) * Math.sin(th), r * Math.cos(phi)]);
          const col = mix3(colSet.deep, colSet.mid, Math.cos(phi) * 0.5 + 0.5);
          put(PTS, p, col, [0, 0, 0], rand(), 0);
          if (i % 20 === 0) surfSamples.push(p);
        }
        for (let i = 0; i < spec.pins; i++) {
          const u = (i + 0.5) / spec.pins;
          const phi = Math.acos(1 - u * Math.min(1.85, spec.spread));
          const th = i * 2.3999632 + base; // golden angle phyllotaxis!
          const dir = [Math.sin(phi) * Math.cos(th), Math.sin(phi) * Math.sin(th), Math.cos(phi)];
          const pinL = L * spec.pinLen * rnd(0.85, 1.12);
          for (let k = 0; k < 55; k++) {
            const t = k / 55;
            const d = L * spec.dome + t * pinL;
            const curve = t * t * 0.14 * L;
            const p = fr.pt([dir[0] * d, dir[1] * d + curve, dir[2] * d]);
            const c = mix3(colSet.mid, altSet.nectar, t);
            put(PTS, p, c, [0, 0, 0], rand(), 0);
          }
          // Pinhead bead
          const tip = fr.pt([dir[0] * (L * spec.dome + pinL), dir[1] * (L * spec.dome + pinL) + 0.14 * L, dir[2] * (L * spec.dome + pinL)]);
          for (let k = 0; k < 45; k++) {
            const j = 0.025 * L;
            put(PTS, [tip[0] + rnd(-j, j), tip[1] + rnd(-j, j), tip[2] + rnd(-j, j)], colSet.light, [0, 0, 0], rand(), 0);
          }
        }
        break;
      }

      case 'firewheel': {
        // 360-degree flat geometric spinning wheel umbel (Stenocarpus sinuatus)
        for (let i = 0; i < spec.spokes; i++) {
          const a = base + (i * TAU) / spec.spokes;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          for (let k = 0; k < 180; k++) {
            const t = rand();
            const r = L * (spec.innerR + t * (spec.outerR - spec.innerR));
            const spread = (t > 0.72 ? 0.055 : 0.018) * L;
            const p = fr.pt([ca * r + rnd(-spread, spread), sa * r + rnd(-spread, spread), Math.sin(t * Math.PI) * L * 0.12 + rnd(-0.02, 0.02)]);
            const c = t > 0.76 ? altSet.nectar : mix3(colSet.deep, colSet.mid, t);
            put(PTS, p, c, [0, 0, 0], rand(), 0);
            if (k % 15 === 0) surfSamples.push(p);
          }
        }
        // Central hub
        for (let i = 0; i < 1600; i++) {
          const r = L * spec.innerR * Math.sqrt(rand());
          const th = rnd(0, TAU);
          put(PTS, fr.pt([r * Math.cos(th), r * Math.sin(th), rnd(-0.04, 0.04)]), colSet.light, [0, 0, 0], rand(), 0);
        }
        break;
      }

      case 'batwing': {
        const wingSet = spec.dark
          ? { deep: colSet.deep.map((x) => x * 0.4), mid: colSet.deep, light: colSet.mid, nectar: colSet.light }
          : { deep: colSet.mid, mid: colSet.light, light: [1, 1, 1], nectar: altSet.mid };
        for (let i = 0; i < 2; i++) {
          addPetal(
            fr,
            { L: L * 1.15, W: L * spec.wingW, az: base + i * Math.PI + rnd(-0.1, 0.1), phi0: 0.95, a1: 0.55, a2: 0.45, tw: rnd(-0.4, 0.4), bend: rnd(-0.1, 0.1), k: 0.2, ruf: 0.22, fr: 16, ph: rnd(0, TAU) },
            wingSet,
            'clean',
            4400,
            220
          );
        }
        for (let i = 0; i < spec.whiskers; i++) {
          const a = base + rnd(-0.85, 0.85) + (i % 2 ? Math.PI : 0);
          const len = L * rnd(1.0, 1.8);
          for (let k = 0; k < 120; k++) {
            const t = k / 120;
            const p = fr.pt([
              Math.cos(a) * (L * 0.08 + t * len * 0.52),
              Math.sin(a) * (L * 0.08 + t * len * 0.52) - t * t * len * 0.9,
              0.05 + Math.sin(t * 2.5) * L * 0.18,
            ]);
            put(PTS, p, mix3(colSet.mid, altSet.light, t), [0, 0, 0], rand(), 0);
          }
        }
        addStamens(fr, L * 0.56, altSet, 5, 0.8);
        break;
      }

      case 'spathe': {
        const isFunnel = spec.shape === 'titan' || spec.shape === 'pipe';
        if (isFunnel) {
          addPetal(
            fr,
            { L: L * 1.18, W: L * spec.w, az: base, phi0: 0.42, a1: 0.65, a2: 0.4, tw: 0.35, bend: 0.1, k: 0.62, ruf: spec.shape === 'titan' ? 0.32 : 0.16, fr: 20, ph: 0, shapePow: 0.66 },
            colSet,
            spec.shape === 'pipe' ? 'spotted' : 'clean',
            6800,
            200
          );
        } else {
          for (const side of [-1, 1]) {
            addPetal(
              fr,
              { L: L * 1.05, W: L * spec.w, az: base + side * 0.42, phi0: 1.15, a1: 0.32, a2: 0.18, tw: side * 0.18, bend: -side * 0.18, k: 0.24, ruf: spec.shape === 'ribbed' ? 0.22 : 0.06, fr: 22, ph: 0, shapePow: 0.68 },
              colSet,
              'clean',
              4800,
              150
            );
          }
        }
        const spLen = L * spec.spadix;
        for (let i = 0; i < 3800; i++) {
          const s = rand();
          const th = rnd(0, TAU);
          const rad = L * 0.09 * (1 - s * 0.38);
          const bendX = Math.sin(s * 1.4) * L * 0.1;
          const p = fr.pt([rad * Math.cos(th) + bendX, rad * Math.sin(th), s * spLen]);
          const sh = 0.5 + 0.55 * Math.cos(th - 0.6);
          const c = mix3(altSet.mid, altSet.nectar, s * 0.7 + 0.3).map((x) => Math.min(1, x * sh));
          put(PTS, p, c, [0, 0, 0], rand(), 0);
          if (i % 16 === 0) surfSamples.push(p);
        }
        break;
      }

      case 'crest': {
        const sc = spec.scale || 1;
        addPetal(
          fr,
          { L: L * 1.15 * sc, W: L * 0.16, az: base, phi0: 1.35, a1: 0.15, a2: 0.1, tw: 0.1, bend: 0, k: 0.45, ruf: 0.04, fr: 10, ph: 0, shapePow: 0.65 },
          colSet,
          'leaf',
          3000,
          100
        );
        for (let i = 0; i < spec.crestCount; i++) {
          const cSet = spec.mono ? { deep: [0.22, 0.24, 0.30], mid: [0.76, 0.78, 0.84], light: [1, 1, 1], nectar: altSet.mid } : i === spec.crestCount - 1 ? altSet : colSet;
          addPetal(
            fr,
            { L: L * sc * rnd(0.82, 1.12), W: L * 0.12, az: base + rnd(-0.22, 0.22), phi0: 0.26 + i * (0.95 / spec.crestCount), a1: 0.25, a2: 0.2, tw: rnd(-0.3, 0.3), bend: rnd(-0.1, 0.1), k: 0.32, ruf: 0.1, fr: 12, ph: rnd(0, TAU), shapePow: 0.62 },
            cSet,
            'clean',
            2600,
            140
          );
        }
        break;
      }

      case 'orchid': {
        // Dorsal hood
        addPetal(
          fr,
          { L: L * 0.9, W: L * 0.34, az: base + Math.PI * 0.5, phi0: 0.85, a1: 0.35, a2: 0.2, tw: 0, bend: 0, k: 0.3, ruf: spec.style === 'egret' ? 0.38 : 0.12, fr: 22, ph: 0 },
          altSet,
          spec.style === 'slipper' || spec.style === 'dracula' ? 'spotted' : 'clean',
          3600,
          spec.style === 'egret' ? 420 : 160
        );
        // Lateral wings / tendrils / medusa mop
        const wingCount = spec.style === 'medusa' ? 8 : 2;
        for (let i = 0; i < wingCount; i++) {
          const side = i % 2 === 0 ? 1 : -1;
          const az = wingCount === 2 ? base + (side === 1 ? 0 : Math.PI) + side * 0.15 : base + (i * TAU) / wingCount;
          addPetal(
            fr,
            {
              L: L * spec.wingLen,
              W: L * (spec.style === 'medusa' ? 0.05 : spec.style === 'egret' ? 0.28 : 0.12),
              az,
              phi0: 1.2,
              a1: 0.35 + spec.tail * 0.5,
              a2: 0.35,
              tw: side * (spec.style === 'slipper' ? 2.2 : 0.8),
              bend: side * 0.14,
              k: 0.22,
              ruf: spec.style === 'egret' ? 0.36 : 0.16,
              fr: 20,
              ph: rnd(0, TAU),
              shapePow: 0.62,
            },
            colSet,
            spec.style === 'slipper' ? 'spotted' : 'clean',
            wingCount === 2 ? 3200 : 1200,
            spec.style === 'egret' ? 380 : 160
          );
        }
        // Sculptural lip / pouch
        addPetal(
          fr,
          { L: L * 0.78, W: L * 0.28, az: base - Math.PI * 0.5, phi0: 0.55, a1: 0.65, a2: 0.3, tw: 0, bend: 0, k: 0.62, ruf: 0.08, fr: 10, ph: 0 },
          spec.style === 'dracula' ? altSet : colSet,
          'clean',
          3400,
          120
        );
        break;
      }

      case 'zigzag': {
        const dirY = spec.upright ? 1 : -1;
        for (let i = 0; i < spec.bracts; i++) {
          const side = i % 2 === 0 ? 1 : -1;
          const sc = 1 - i * (0.48 / spec.bracts);
          const subCenter = fr.pt([side * L * 0.08, dirY * (i * L * 0.2 - L * 0.45), 0]);
          const subFr = makeFrame(subCenter, fr.dir([side * 0.82, dirY * 0.35, 0.35]));
          addPetal(
            subFr,
            { L: L * (spec.claw ? 0.58 : 0.72) * sc, W: L * 0.17 * sc, az: 0, phi0: 0.4, a1: spec.claw ? 0.9 : 0.35, a2: 0.15, tw: 0, bend: 0, k: 0.55, ruf: 0.04, fr: 8, ph: 0, shapePow: 0.62 },
            i % 3 === 0 ? altSet : colSet,
            'clean',
            Math.max(1200, Math.floor(13000 / spec.bracts)),
            80
          );
        }
        break;
      }

      case 'brush': {
        const len = L * spec.len;
        for (let i = 0; i < 8800; i++) {
          const s = rand();
          const th = rnd(0, TAU);
          const rad = L * spec.rad * Math.pow(Math.sin(Math.PI * s), spec.taper);
          const p = fr.pt([rad * Math.cos(th), rad * Math.sin(th), (s - 0.35) * len]);
          const sh = 0.45 + 0.6 * Math.max(0, Math.cos(th - 0.8));
          const c = mix3(colSet.deep, colSet.light, s * 0.45 + 0.35 * rand()).map((x) => Math.min(1, x * sh));
          put(PTS, p, c, [0, 0, 0], rand(), 0);
          if (i % 20 === 0) surfSamples.push(p);
          if (i % 13 === 0) {
            const d = fr.dir([Math.cos(th), Math.sin(th), 0.22]).map((x) => x * L * spec.hairLen);
            const sd = rand();
            put(HAIR, p, altSet.nectar, d, sd, 0);
            put(HAIR, p, colSet.light, d, sd, 1);
          }
        }
        break;
      }

      case 'thistle': {
        for (let i = 0; i < spec.spikes; i++) {
          const az = base + (i * TAU) / spec.spikes + rnd(-0.04, 0.04);
          addPetal(
            fr,
            { L: L * rnd(0.85, 1.1), W: L * spec.spikeW, az, phi0: spec.open, a1: 0.25, a2: 0.1, tw: 0, bend: 0, k: 0.3, ruf: 0.12, fr: 14, ph: 0, shapePow: 0.55 },
            altSet,
            'clean',
            1000,
            80
          );
        }
        for (let i = 0; i < 5000; i++) {
          const s = rand();
          const th = rnd(0, TAU);
          const rad = L * 0.26 * Math.sin(Math.PI * s);
          const p = fr.pt([rad * Math.cos(th), rad * Math.sin(th), s * L * spec.coneH]);
          const sh = 0.45 + 0.6 * Math.max(0, Math.cos(th - 0.6));
          const c = mix3(colSet.mid, colSet.light, s * 0.5 + 0.3).map((x) => Math.min(1, x * sh));
          put(PTS, p, c, [0, 0, 0], rand(), 0);
          if (i % 18 === 0) surfSamples.push(p);
        }
        break;
      }

      case 'bellspire': {
        for (let i = 0; i < spec.bells; i++) {
          const t = spec.bells === 1 ? 0.5 : i / (spec.bells - 1);
          const ang = base + i * 2.1;
          const rOff = L * 0.22 * (1 - t * 0.4);
          const subCenter = fr.pt([Math.cos(ang) * rOff, (0.5 - t) * L * spec.cascade * 1.4, Math.sin(ang) * rOff]);
          const subFr = makeFrame(subCenter, fr.dir([Math.cos(ang) * 0.35, -0.92, Math.sin(ang) * 0.35]));
          for (let p = 0; p < 3; p++) {
            addPetal(
              subFr,
              { L: L * spec.bellL, W: L * spec.bellW, az: (p * TAU) / 3, phi0: 0.28, a1: 0.32, a2: 0.15, tw: 0, bend: 0, k: 0.5, ruf: 0.06, fr: 10, ph: 0 },
              i % 2 === 0 ? colSet : altSet,
              'clean',
              Math.max(450, Math.floor(12000 / (spec.bells * 3))),
              35
            );
          }
        }
        break;
      }

      case 'chalice':
      default: {
        for (let i = 0; i < spec.petals; i++) {
          const az = base + (i * TAU) / spec.petals;
          addPetal(
            fr,
            { L: L * 1.08, W: L * spec.w, az, phi0: 0.42, a1: 0.85, a2: 0.45, tw: 0.28, bend: 0, k: 0.38, ruf: spec.ruf, fr: 18, ph: rnd(0, TAU), shapePow: 0.88 },
            colSet,
            'clean',
            2800,
            150
          );
        }
        addStamens(fr, L * 0.72, altSet, 6, 0.85);
        break;
      }
    }
  }

  function addStem(a, ctrl, b, rad) {
    for (let i = 0; i < 2000; i++) {
      const t = rand();
      const m = 1 - t;
      const th = rnd(0, TAU);
      const c = [
        m * m * a[0] + 2 * m * t * ctrl[0] + t * t * b[0],
        m * m * a[1] + 2 * m * t * ctrl[1] + t * t * b[1],
        m * m * a[2] + 2 * m * t * ctrl[2] + t * t * b[2],
      ];
      const n = [Math.cos(th), 0, Math.sin(th)];
      const p = [c[0] + n[0] * rad, c[1], c[2] + n[2] * rad];
      const sh = (0.28 + 0.72 * Math.max(0, n[0] * LIGHT[0] + Math.abs(n[2]) * LIGHT[2])) * rnd(0.8, 1.15);
      put(PTS, p, [pal.stem[0] * sh, pal.stem[1] * sh, pal.stem[2] * sh], [0, 0, 0], rand(), 0);
      if (i % 38 === 0) surfSamples.push(p);
    }
  }

  function addBud(center, axis, L, colSet) {
    const fr = makeFrame(center, axis);
    for (let i = 0; i < 3400; i++) {
      const s = rand();
      const th = rnd(0, TAU);
      const rib = Math.cos(3 * th);
      const rad = 0.17 * L * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.72)), 0.8) * (1 + 0.1 * rib);
      const p = fr.pt([rad * Math.cos(th), rad * Math.sin(th), s * L]);
      let n = fr.dir(norm([Math.cos(th), Math.sin(th), 0.25 - s * 0.5]));
      if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
      let c = mix3(pal.leafL, colSet.mid, smooth(0.15, 0.75, s));
      if (rib < -0.72) c = mix3(c, pal.leafD, 0.55);
      const sh = (0.3 + 0.8 * Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2])) * rnd(0.85, 1.15);
      put(PTS, p, c.map((x) => Math.min(1, x * sh)), [0, 0, 0], rand(), 0);
      if (i % 16 === 0) surfSamples.push(p);
    }
  }

  // ---------- Compose Unique 3D Bouquet (with 3D anti-overlap solver) ----------

  const root = [rnd(-0.18, 0.18), -2.55, rnd(-0.45, -0.2)];
  const bloomCount = forcedSpeciesIds ? forcedSpeciesIds.length : Math.floor(rnd(4, 7));
  const featured = [];
  if (forcedSpeciesIds) {
    for (const id of forcedSpeciesIds) if (FLORA_BY_ID[id] && !featured.includes(id)) featured.push(id);
  } else {
    const speciesCount = Math.floor(rnd(3, 5));
    for (let i = 0; i < speciesCount; i++) {
      const sp = pick(FLORA_DB);
      if (!featured.includes(sp.id)) featured.push(sp.id);
    }
  }

  const blooms = [];
  for (let i = 0; i < bloomCount; i++) {
    const slot = bloomCount === 1 ? 0 : (i / (bloomCount - 1)) * 2 - 1;
    const L = rnd(0.82, 1.12);
    const radius = L * 0.72;
    let bestPos = [slot * 1.15, rnd(-0.7, 0.95), rnd(-0.45, 0.45)];
    let bestClearance = -Infinity;

    for (let attempt = 0; attempt < 48; attempt++) {
      const cand = [
        slot * rnd(0.85, 1.32) + rnd(-0.28, 0.28),
        rnd(-0.85, 1.15) - Math.abs(slot) * 0.16,
        rnd(-0.58, 0.52),
      ];
      let minClear = Infinity;
      for (const prev of blooms) {
        const dx = cand[0] - prev.c[0];
        const dy = cand[1] - prev.c[1];
        const dz = cand[2] - prev.c[2];
        const d3 = Math.hypot(dx, dy, dz);
        const d2 = Math.hypot(dx, dy);
        minClear = Math.min(minClear, d3 - (radius + prev.radius) * 0.96, d2 - (radius + prev.radius) * 0.78);
      }
      if (minClear > bestClearance) {
        bestClearance = minClear;
        bestPos = cand;
        if (minClear >= 0) break;
      }
    }

    const axis = norm([slot * rnd(0.28, 0.72) + rnd(-0.18, 0.18), rnd(-0.32, 0.42), rnd(0.58, 0.98)]);
    const speciesId = forcedSpeciesIds ? forcedSpeciesIds[i] : pick(featured);
    const colSet =
      resolvedKey === 'argentique'
        ? i === 0
          ? pal.flowers[2]
          : i === 3
            ? pal.flowers[4]
            : pal.flowers[[0, 1, 3][i % 3]]
        : pal.flowers[i % pal.flowers.length];
    const altSet =
      resolvedKey === 'argentique'
        ? pal.flowers[[2, 3, 4][i % 3]]
        : pal.flowers[(i + 2) % pal.flowers.length];
    blooms.push({ c: bestPos, a: axis, L, radius, speciesId, colSet, altSet });
  }

  for (let pass = 0; pass < 8; pass++) {
    for (let i = 0; i < blooms.length; i++) {
      for (let j = i + 1; j < blooms.length; j++) {
        const a = blooms[i];
        const b = blooms[j];
        const dx = b.c[0] - a.c[0];
        const dy = b.c[1] - a.c[1];
        const dz = b.c[2] - a.c[2];
        const d = Math.hypot(dx, dy, dz) || 0.001;
        const minDist = (a.radius + b.radius) * 0.96;
        if (d < minDist) {
          const push = (minDist - d) * 0.52;
          const nx = dx / d;
          const ny = dy / d;
          const nz = dz / d;
          a.c[0] -= nx * push;
          a.c[1] -= ny * push;
          a.c[2] -= nz * push;
          b.c[0] += nx * push;
          b.c[1] += ny * push;
          b.c[2] += nz * push;
        }
      }
    }
  }

  const budCount = forcedSpeciesIds ? 0 : Math.floor(rnd(1, 3));
  const buds = [];
  for (let i = 0; i < budCount; i++) {
    const L = rnd(0.54, 0.72);
    const bRad = L * 0.55;
    let best = [rnd(-0.85, 0.85), rnd(0.85, 1.45), rnd(-0.45, 0.0)];
    for (let attempt = 0; attempt < 30; attempt++) {
      const cand = [rnd(-1.05, 1.05), rnd(0.75, 1.48), rnd(-0.55, 0.15)];
      const ok = [...blooms, ...buds].every((other) => {
        const d = Math.hypot(cand[0] - other.c[0], cand[1] - other.c[1], cand[2] - other.c[2]);
        return d >= bRad + (other.radius || 0.45);
      });
      if (ok) {
        best = cand;
        break;
      }
    }
    buds.push({ c: best, a: norm([rnd(-0.4, 0.4), rnd(0.7, 1.0), rnd(0.1, 0.4)]), L, radius: bRad, colSet: pick(pal.flowers) });
  }

  for (const f of [...blooms, ...buds]) {
    const ax = norm(f.a);
    const ctrl = [f.c[0] - ax[0] * 0.65, f.c[1] - ax[1] * 0.65 - 0.35, f.c[2] - ax[2] * 0.65];
    addStem(f.c, ctrl, root, 0.03);
  }

  const leafCount = forcedSpeciesIds ? 2 : Math.floor(rnd(5, 8));
  for (let i = 0; i < leafCount; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const origin = [rnd(-0.3, 0.3), rnd(-1.45, 0.65), rnd(-0.42, -0.15)];
    const axis = norm([side * rnd(0.2, 0.65), rnd(0.55, 0.95), rnd(0.15, 0.45)]);
    const fr = makeFrame(origin, axis);
    addPetal(
      fr,
      { L: rnd(0.75, 1.05), W: rnd(0.1, 0.14), az: side === 1 ? rnd(-0.3, 0.6) : rnd(2.5, 3.4), phi0: rnd(0.9, 1.25), a1: rnd(0.25, 0.6), a2: rnd(0.05, 0.45), tw: rnd(-0.5, 0.5), bend: rnd(-0.1, 0.1), k: 0.48, ruf: 0.06, fr: 9, ph: rnd(0, TAU) },
      pal.flowers[0],
      'leaf',
      2200,
      70
    );
  }

  for (const b of buds) addBud(b.c, b.a, b.L, b.colSet);
  for (const f of blooms) addSpecies(FLORA_BY_ID[f.speciesId], f.c, f.a, f.L, f.colSet, f.altSet);

  // Sparse architectural botanical threads
  const binsY = new Map();
  const bh = 0.028;
  for (let i = 0; i < surfSamples.length; i++) {
    const k = Math.floor(surfSamples[i][1] / bh);
    if (!binsY.has(k)) binsY.set(k, []);
    binsY.get(k).push(i);
  }
  let made = 0;
  let guard = 0;
  while (made < 2400 && guard++ < 80000 && surfSamples.length > 2) {
    const a = surfSamples[(rand() * surfSamples.length) | 0];
    const row = binsY.get(Math.floor(a[1] / bh) + ((rand() * 3) | 0) - 1);
    if (!row) continue;
    const b = surfSamples[row[(rand() * row.length) | 0]];
    const dx = Math.abs(a[0] - b[0]);
    if (dx < 0.28 || dx > 1.35) continue;
    const z = Math.min(a[2], b[2]) - rnd(0.2, 0.48);
    const g = rnd(0.25, 0.8);
    const col = [g * pal.connTint[0], g * pal.connTint[1], g * pal.connTint[2]];
    put(CONN, [a[0], a[1], z], col, [0, 0, 0], rand(), 0);
    put(CONN, [b[0], b[1], z], col, [0, 0, 0], rand(), 0);
    made++;
  }

  return {
    seed: seed >>> 0,
    paletteKey: resolvedKey,
    paletteLabel: pal.label,
    featured,
    specimenLabel: featured.map((id) => FLORA_BY_ID[id].latin).join(' · '),
    pts: new Float32Array(PTS),
    hair: new Float32Array(HAIR),
    conn: new Float32Array(CONN),
    pointCount: PTS.length / 11,
    hairCount: HAIR.length / 11,
    connCount: CONN.length / 11,
    blooms: blooms.map((b) => ({ c: b.c, radius: b.radius, speciesId: b.speciesId })),
  };
}
