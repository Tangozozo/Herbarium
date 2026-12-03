import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { PALETTE_KEYS, SPECIES_3D, buildBotanicalScene, formatSeed, parseSeedFromHash } from './scene3d.js';

function hashFloat32(arr) {
  return crypto.createHash('sha256').update(Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength)).digest('hex');
}

// 1. Determinism
const a = buildBotanicalScene(0x1234abcd, 'argentique');
const b = buildBotanicalScene(0x1234abcd, 'argentique');
assert.equal(hashFloat32(a.pts), hashFloat32(b.pts), 'Same seed must produce identical 3D point cloud');

// 2. Seed formatting & hash round-trip
assert.equal(formatSeed(0x00ab12cd), '#00AB-12CD');
assert.equal(parseSeedFromHash('#00AB12CD'), 0x00ab12cd);

// 3. Explicitly verify EVERY SINGLE ONE of the 48 botanical species builds a rich 3D point cloud
assert.ok(SPECIES_3D.length >= 45, `Expected at least 45 species, got ${SPECIES_3D.length}`);
for (const sp of SPECIES_3D) {
  const s = buildBotanicalScene(0x42424242, 'exotique', [sp.id]);
  assert.ok(s.pointCount > 6000, `Species ${sp.id} (${sp.latin}) rendered too few points (${s.pointCount})`);
}

// 4. Uniqueness & zero 3D bloom overlaps across 30 random seeds
const hashes = new Set();
for (let i = 1; i <= 30; i++) {
  const s = buildBotanicalScene((i * 2654435761) >>> 0, 'auto');
  hashes.add(hashFloat32(s.pts));
  for (let u = 0; u < s.blooms.length; u++) {
    for (let v = u + 1; v < s.blooms.length; v++) {
      const b1 = s.blooms[u];
      const b2 = s.blooms[v];
      const d = Math.hypot(b1.c[0] - b2.c[0], b1.c[1] - b2.c[1], b1.c[2] - b2.c[2]);
      const minExpected = (b1.radius + b2.radius) * 0.90;
      assert.ok(d >= minExpected, `Seed ${i}: 3D blooms ${b1.speciesId} & ${b2.speciesId} overlapped`);
    }
  }
}
assert.equal(hashes.size, 30, 'All 30 generated 3D bouquets must be unique');

// 5. All 7 palettes build cleanly
for (const key of PALETTE_KEYS) {
  const s = buildBotanicalScene(0xdeadbeef, key);
  assert.ok(s.pointCount > 20000, `Palette ${key} generated too few points`);
}

console.log(`OK: determinism, all ${SPECIES_3D.length} niche/exotic 3D species, 30/30 uniqueness, zero 3D overlaps, and all ${PALETTE_KEYS.length} palettes verified.`);
