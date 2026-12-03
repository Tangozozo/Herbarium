import { buildBotanicalScene, formatSeed, parseSeedFromHash, randomSeed } from './scene3d.js';

const cv = document.getElementById('gl');
const gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true });
if (!gl) {
  throw new Error('WebGL unavailable');
}

// ---------- Pass 1: 3D Botanical Point-Cloud & Hair Shaders ----------

const SCENE_VS = `
attribute vec3 aPos, aCol, aVec;
attribute vec2 aSF;
uniform mat3 uR;
uniform float uT, uF, uAsp, uPs, uAlpha, uBias, uHair, uGrow;
varying vec4 vC;

vec3 flow(vec3 p, float t) {
  return vec3(
    sin(p.y * 1.9 + t * 0.55) + 0.6 * sin(p.z * 3.1 + p.x * 1.3 + t * 0.37),
    sin(p.x * 2.2 + t * 0.47 + 1.7) + 0.6 * sin(p.z * 2.7 - t * 0.41 + p.y * 0.9),
    sin(p.x * 2.9 + p.y * 1.1 + t * 0.43) + 0.6 * sin(p.y * 2.5 - t * 0.52)
  );
}

void main() {
  float s = aSF.x;
  float tip = aSF.y;
  vec3 p = aPos;

  float hNorm = clamp((p.y + 2.5) / 4.2, 0.0, 1.0);
  float emerge = clamp((uGrow * 1.35 - hNorm * 0.85) / 0.5, 0.0, 1.0);
  emerge = emerge * emerge * (3.0 - 2.0 * emerge);

  p += 0.04 * flow(p, uT);
  p += 0.01 * flow(p * 3.7 + 4.0, uT * 1.9);
  p += 0.003 * vec3(sin(uT * 2.3 + s * 90.0), cos(uT * 2.9 + s * 70.0), sin(uT * 1.7 + s * 50.0));

  vec3 hv = aVec * uHair * (0.72 + 0.48 * sin(uT * 1.4 + s * 40.0));
  hv += length(aVec) * 0.36 * vec3(sin(uT * 2.1 + s * 61.0), cos(uT * 1.7 + s * 47.0), sin(uT * 1.3 + s * 29.0));
  p += tip * hv;

  p = mix(vec3(0.0, -2.5, -0.3), p, emerge);

  vec3 q = uR * p;
  float w = 6.2 - q.z;
  gl_Position = vec4(q.x * uF / uAsp, (q.y + 0.16) * uF, (-q.z * 0.15 - uBias) * w, w);
  gl_PointSize = (uPs * 6.2 / w) * (0.35 + 0.65 * emerge);
  vC = vec4(aCol * emerge, uAlpha * (1.0 - 0.45 * tip) * emerge);
}
`;

const SCENE_FS = `
precision mediump float;
varying vec4 vC;
void main() {
  gl_FragColor = vC;
}
`;

// ---------- Pass 2: Micro-Pixel Ordered Bayer 4x4 Dithering Post-Process Shader ----------

const POST_VS = `
attribute vec2 aQuad;
varying vec2 vUv;
void main() {
  vUv = aQuad * 0.5 + 0.5;
  gl_Position = vec4(aQuad, 0.0, 1.0);
}
`;

const POST_FS = `
precision mediump float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uPixelSize;
uniform float uLevels;
uniform float uShaderMode; // 0: Bayer, 1: Gravure, 2: Cel, 3: Halo
varying vec2 vUv;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float bayer4(vec2 cell) {
  vec2 c = mod(floor(cell), 4.0);
  int x = int(c.x);
  int y = int(c.y);
  int idx = y * 4 + x;
  if (idx == 0) return 0.0 / 16.0;
  if (idx == 1) return 8.0 / 16.0;
  if (idx == 2) return 2.0 / 16.0;
  if (idx == 3) return 10.0 / 16.0;
  if (idx == 4) return 12.0 / 16.0;
  if (idx == 5) return 4.0 / 16.0;
  if (idx == 6) return 14.0 / 16.0;
  if (idx == 7) return 6.0 / 16.0;
  if (idx == 8) return 3.0 / 16.0;
  if (idx == 9) return 11.0 / 16.0;
  if (idx == 10) return 1.0 / 16.0;
  if (idx == 11) return 9.0 / 16.0;
  if (idx == 12) return 15.0 / 16.0;
  if (idx == 13) return 7.0 / 16.0;
  if (idx == 14) return 13.0 / 16.0;
  return 5.0 / 16.0;
}

void main() {
  vec2 grid = uPixelSize <= 1.05 ? uRes : floor(uRes / uPixelSize);
  vec2 cell = floor(vUv * grid);
  vec2 uv = uPixelSize <= 1.05 ? vUv : (cell + 0.5) / grid;
  vec2 stepUv = 1.0 / grid;

  vec3 col = texture2D(uTex, uv).rgb;
  float peak = max(col.r, max(col.g, col.b));
  float lum = luma(col);

  // Mode 3: Subtle Bioluminescent Rim (tight 9-tap bloom strictly on bright tips, #000 background)
  if (uShaderMode > 2.5) {
    vec3 glow = vec3(0.0);
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec3 s = texture2D(uTex, uv + vec2(float(dx), float(dy)) * stepUv * 1.6).rgb;
        float sl = luma(s);
        glow += s * smoothstep(0.32, 0.95, sl);
      }
    }
    glow /= 9.0;
    vec3 outCol = col + glow * 0.52;
    if (max(outCol.r, max(outCol.g, outCol.b)) < 0.02) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }
    if (uPixelSize > 1.05) {
      float th = bayer4(cell) - 0.5;
      outCol = floor(clamp(outCol + th / uLevels, 0.0, 1.0) * uLevels + 0.5) / uLevels;
    }
    gl_FragColor = vec4(clamp(outCol, 0.0, 1.0), 1.0);
    return;
  }

  // Keep pitch black strictly #000000 for Bayer / Gravure / Cel
  if (peak < 0.025) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  // Mode 1: Digital Botanical Engraving (cross-hatched directional etching lines)
  if (uShaderMode > 0.5 && uShaderMode < 1.5) {
    float h1 = mod(cell.x + cell.y, 4.0);
    float h2 = mod(cell.x - cell.y + 4096.0, 4.0);
    float h3 = mod(cell.y, 3.0);
    float ink = 0.0;
    if (lum > 0.08 && h1 < 1.0) ink = 1.0;
    if (lum > 0.30 && h2 < 1.0) ink = 1.0;
    if (lum > 0.55 && h3 < 1.0) ink = 1.0;
    if (lum > 0.78) ink = 1.0;
    // Preserve flower pigment tinted onto crisp engraved hatches
    vec3 tint = col / max(0.2, peak);
    vec3 engraved = tint * (0.45 + 0.55 * lum) * ink;
    gl_FragColor = vec4(engraved, 1.0);
    return;
  }

  // Mode 2: Cel-Shading + Sobel Micro-Contours
  if (uShaderMode > 1.5 && uShaderMode < 2.5) {
    float lL = luma(texture2D(uTex, uv - vec2(stepUv.x, 0.0)).rgb);
    float lR = luma(texture2D(uTex, uv + vec2(stepUv.x, 0.0)).rgb);
    float lU = luma(texture2D(uTex, uv + vec2(0.0, stepUv.y)).rgb);
    float lD = luma(texture2D(uTex, uv - vec2(0.0, stepUv.y)).rgb);
    float edge = abs(lR - lL) + abs(lU - lD);

    float band = lum < 0.28 ? 0.32 : (lum < 0.62 ? 0.68 : 1.0);
    vec3 tint = col / max(0.18, peak);
    vec3 cel = tint * band;
    if (edge > 0.34) {
      cel = mix(cel, vec3(0.96, 0.96, 0.98), 0.72);
    }
    gl_FragColor = vec4(clamp(cel, 0.0, 1.0), 1.0);
    return;
  }

  // Mode 0: Bayer 4x4 Micro-Pixel Dither (signature default)
  if (uPixelSize <= 1.05) {
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  if (peak > 0.68) {
    float rShift = texture2D(uTex, uv + vec2(stepUv.x, 0.0)).r;
    float bShift = texture2D(uTex, uv - vec2(stepUv.x, 0.0)).b;
    col.r = mix(col.r, rShift, 0.25);
    col.b = mix(col.b, bShift, 0.25);
  }

  float threshold = bayer4(cell) - 0.5;
  vec3 dithered = col + threshold / uLevels;
  vec3 quantized = floor(clamp(dithered, 0.0, 1.0) * uLevels + 0.5) / uLevels;
  gl_FragColor = vec4(quantized, 1.0);
}
`;

function compile(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s));
  }
  return s;
}

function linkProgram(vsSrc, fsSrc) {
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p));
  }
  return p;
}

const sceneProg = linkProgram(SCENE_VS, SCENE_FS);
const postProg = linkProgram(POST_VS, POST_FS);

const loc = {};
for (const n of ['aPos', 'aCol', 'aVec', 'aSF']) loc[n] = gl.getAttribLocation(sceneProg, n);
const U = {};
for (const n of ['uR', 'uT', 'uF', 'uAsp', 'uPs', 'uAlpha', 'uBias', 'uHair', 'uGrow']) {
  U[n] = gl.getUniformLocation(sceneProg, n);
}

const postLoc = { aQuad: gl.getAttribLocation(postProg, 'aQuad') };
const postU = {
  uTex: gl.getUniformLocation(postProg, 'uTex'),
  uRes: gl.getUniformLocation(postProg, 'uRes'),
  uPixelSize: gl.getUniformLocation(postProg, 'uPixelSize'),
  uLevels: gl.getUniformLocation(postProg, 'uLevels'),
  uShaderMode: gl.getUniformLocation(postProg, 'uShaderMode'),
};

const quadBuf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

const buffers = {
  pts: { b: gl.createBuffer(), n: 0 },
  hair: { b: gl.createBuffer(), n: 0 },
  conn: { b: gl.createBuffer(), n: 0 },
};

function upload(slot, data) {
  gl.bindBuffer(gl.ARRAY_BUFFER, slot.b);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  slot.n = data.length / 11;
}

function bindScene(slot) {
  gl.bindBuffer(gl.ARRAY_BUFFER, slot.b);
  const S = 44;
  gl.enableVertexAttribArray(loc.aPos);
  gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, S, 0);
  gl.enableVertexAttribArray(loc.aCol);
  gl.vertexAttribPointer(loc.aCol, 3, gl.FLOAT, false, S, 12);
  gl.enableVertexAttribArray(loc.aVec);
  gl.vertexAttribPointer(loc.aVec, 3, gl.FLOAT, false, S, 24);
  gl.enableVertexAttribArray(loc.aSF);
  gl.vertexAttribPointer(loc.aSF, 2, gl.FLOAT, false, S, 36);
}

// Offscreen FBO for 2-pass micro-pixel Bayer dithering
const fbo = gl.createFramebuffer();
const fboTex = gl.createTexture();
const fboDepth = gl.createRenderbuffer();

let W = 1;
let H = 1;
let DPR = 1;

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);

  gl.bindTexture(gl.TEXTURE_2D, fboTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  gl.bindRenderbuffer(gl.RENDERBUFFER, fboDepth);
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, cv.width, cv.height);

  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fboTex, 0);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, fboDepth);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
window.addEventListener('resize', resize);
resize();

// UI & State
const generateBtn = document.getElementById('generate-btn');
const shaderBtn = document.getElementById('shader-btn');
const pixelBtn = document.getElementById('pixel-btn');
const linesBtn = document.getElementById('lines-btn');
const downloadBtn = document.getElementById('download-btn');
const seedBtn = document.getElementById('seed-btn');
const specimenEl = document.getElementById('specimen-name');
const paletteBtns = document.querySelectorAll('.pill[data-palette]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SHADER_MODES = ['BAYER', 'GRAVURE', 'CEL', 'HALO'];
let shaderModeIdx = 0;

const PIXEL_MODES = [
  { label: 'MICRO', size: 2.5, levels: 7.0 },
  { label: 'PIXEL', size: 4.5, levels: 5.0 },
  { label: 'BRUT', size: 1.0, levels: 255.0 },
];
let pixelModeIdx = 0;

let currentPalette = 'argentique';
let currentSeed = parseSeedFromHash(window.location.hash) ?? randomSeed();
let showLines = false;
let growStart = performance.now();
let growDuration = reducedMotion ? 1 : 1150;

const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
let isDragging = false;
let dragOrigin = { x: 0, y: 0, tx: 0, ty: 0 };

function loadScene(seed, updateHash = true) {
  currentSeed = seed >>> 0;
  const scene = buildBotanicalScene(currentSeed, currentPalette);
  upload(buffers.pts, scene.pts);
  upload(buffers.hair, scene.hair);
  upload(buffers.conn, scene.conn);

  const label = formatSeed(currentSeed);
  seedBtn.textContent = label;
  specimenEl.textContent = scene.specimenLabel;
  if (updateHash) {
    history.replaceState(null, '', `#${label.replace(/[^0-9A-F]/g, '')}`);
  }
  growStart = performance.now();
  growDuration = reducedMotion ? 1 : 1100;
}

cv.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dragOrigin = { x: e.clientX, y: e.clientY, tx: mouse.tx, ty: mouse.ty };
  cv.setPointerCapture(e.pointerId);
});

window.addEventListener('pointermove', (e) => {
  if (isDragging) {
    mouse.tx = Math.max(-2.4, Math.min(2.4, dragOrigin.tx + ((e.clientX - dragOrigin.x) / W) * 4.5));
    mouse.ty = Math.max(-1.6, Math.min(1.6, dragOrigin.ty + ((e.clientY - dragOrigin.y) / H) * 3.0));
  } else if (!reducedMotion) {
    mouse.tx = (e.clientX / W) * 2 - 1;
    mouse.ty = (e.clientY / H) * 2 - 1;
  }
});

window.addEventListener('pointerup', () => {
  isDragging = false;
});

generateBtn.addEventListener('click', () => loadScene(randomSeed()));

shaderBtn.addEventListener('click', () => {
  shaderModeIdx = (shaderModeIdx + 1) % SHADER_MODES.length;
  shaderBtn.textContent = SHADER_MODES[shaderModeIdx];
});

pixelBtn.addEventListener('click', () => {
  pixelModeIdx = (pixelModeIdx + 1) % PIXEL_MODES.length;
  pixelBtn.textContent = PIXEL_MODES[pixelModeIdx].label;
  pixelBtn.classList.toggle('active-toggle', pixelModeIdx !== 2);
});

linesBtn.addEventListener('click', () => {
  showLines = !showLines;
  linesBtn.classList.toggle('active-toggle', showLines);
});

paletteBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    paletteBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentPalette = btn.dataset.palette;
    loadScene(randomSeed());
  });
});

seedBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    const prev = seedBtn.textContent;
    seedBtn.textContent = 'COPIÉ';
    setTimeout(() => {
      seedBtn.textContent = prev;
    }, 1000);
  } catch {
    // Clipboard unavailable
  }
});

downloadBtn.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = `herbarium-${formatSeed(currentSeed).slice(1).toLowerCase()}.png`;
  link.href = cv.toDataURL('image/png');
  link.click();
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault();
    loadScene(randomSeed());
  }
});

window.addEventListener('hashchange', () => {
  const parsed = parseSeedFromHash(window.location.hash);
  if (parsed !== null && parsed !== currentSeed) {
    loadScene(parsed, false);
  }
});

cv.style.position = 'fixed';
cv.style.inset = '0';
cv.style.width = '100vw';
cv.style.height = '100dvh';
cv.style.display = 'block';
cv.style.cursor = 'grab';

let t = 0;
let last = performance.now();

function frameLoop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!reducedMotion) t += dt;

  const grow = Math.min(1, (now - growStart) / growDuration);
  mouse.x += (mouse.tx - mouse.x) * 0.055;
  mouse.y += (mouse.ty - mouse.y) * 0.055;

  const ay = (reducedMotion ? 0 : Math.sin(t * 0.23) * 0.1) + mouse.x * 0.34;
  const ax = (reducedMotion ? 0 : Math.sin(t * 0.17 + 1) * 0.04) + mouse.y * 0.18;
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  const R = [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];

  const asp = cv.width / cv.height;
  const mode = PIXEL_MODES[pixelModeIdx];

  // --- Pass 1: Render 3D scene into FBO ---
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.viewport(0, 0, cv.width, cv.height);
  gl.useProgram(sceneProg);

  gl.depthMask(true);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);

  gl.uniformMatrix3fv(U.uR, false, R);
  gl.uniform1f(U.uT, t);
  gl.uniform1f(U.uAsp, asp);
  gl.uniform1f(U.uF, Math.min(6 / 2.25, (6 * asp) / 2.05));
  // Slightly bolder point size when pixelated so micro-pixel cells fill richly
  const psBoost = mode.size > 1.05 ? 1.35 : 1.0;
  gl.uniform1f(U.uPs, Math.max(1.8, (Math.min(cv.height, cv.width * 1.2) / 900) * 2.5 * psBoost));
  gl.uniform1f(U.uHair, 1.0 + 0.45 * Math.sin(t * 0.55));
  gl.uniform1f(U.uGrow, grow);

  gl.disable(gl.BLEND);
  gl.depthMask(true);
  gl.uniform1f(U.uAlpha, 1.0);
  gl.uniform1f(U.uBias, 0.0);
  bindScene(buffers.pts);
  gl.drawArrays(gl.POINTS, 0, buffers.pts.n);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);

  if (showLines && buffers.conn.n > 0) {
    gl.uniform1f(U.uAlpha, 0.11);
    gl.uniform1f(U.uBias, 0.0);
    bindScene(buffers.conn);
    gl.drawArrays(gl.LINES, 0, buffers.conn.n);
  }

  if (buffers.hair.n > 0) {
    gl.uniform1f(U.uAlpha, 0.65);
    gl.uniform1f(U.uBias, 0.004);
    bindScene(buffers.hair);
    gl.drawArrays(gl.LINES, 0, buffers.hair.n);
  }

  // --- Pass 2: Micro-Pixel / Gravure / Cel / Halo Post-Process ---
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, cv.width, cv.height);
  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.BLEND);
  gl.useProgram(postProg);

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, fboTex);
  gl.uniform1i(postU.uTex, 0);
  gl.uniform2f(postU.uRes, cv.width, cv.height);
  gl.uniform1f(postU.uPixelSize, mode.size * DPR);
  gl.uniform1f(postU.uLevels, mode.levels);
  gl.uniform1f(postU.uShaderMode, shaderModeIdx);

  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.enableVertexAttribArray(postLoc.aQuad);
  gl.vertexAttribPointer(postLoc.aQuad, 2, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

  requestAnimationFrame(frameLoop);
}

loadScene(currentSeed);
requestAnimationFrame(frameLoop);
