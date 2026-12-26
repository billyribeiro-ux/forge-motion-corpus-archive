// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/noise.ts
function mulberry32(seed) {
  return () => {
    seed = seed + 1831565813 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hash2(x, y) {
  let h = x * 374761393 + y * 668265263 | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967295;
}
function smooth(t) {
  return t * t * (3 - 2 * t);
}
function valueNoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = smooth(x - xi), yf = smooth(y - yi);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
}
function fbm(x, y, oct) {
  let s = 0, amp = 1, f = 1, n = 0;
  for (let i = 0; i < oct; i++) {
    s += valueNoise(x * f, y * f) * amp;
    n += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return s / n;
}
function smoothstep(x, a, b) {
  if (x <= a) return 0;
  if (x >= b) return 1;
  const t = (x - a) / (b - a);
  return t * t * (3 - 2 * t);
}
function heightAt(x, z) {
  const hills = fbm(x / 420 + 11.3, z / 420 - 7.1, 5) * 70 - 35;
  const ridges = Math.pow(1 - Math.abs(fbm(x / 900 - 3.7, z / 900 + 1.9, 3) * 2 - 1), 3) * 60;
  const r = Math.hypot(x, z);
  const flatten = smoothstep(r, 150, 900);
  return hills * (0.35 + 0.65 * flatten) + ridges * flatten;
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/road-path.ts
var ROAD_WIDTH = 3.6;
var SPAWN = { x: 20, z: 40, yaw: 30 };
var LENGTH = 80;
var fwd = { x: -Math.sin(SPAWN.yaw * Math.PI / 180), z: -Math.cos(SPAWN.yaw * Math.PI / 180) };
var side = { x: -fwd.z, z: fwd.x };
var ROAD = Array.from({ length: 33 }, (_, i) => {
  const t = i / 32, along = (t - 0.02) * LENGTH;
  const wiggle = Math.sin(t * Math.PI) ** 2 * Math.sin(t * Math.PI * 2) * LENGTH * 0.11;
  return { x: SPAWN.x + fwd.x * along + side.x * wiggle, z: SPAWN.z + fwd.z * along + side.z * wiggle };
});
var PLAZA = (() => {
  const end = ROAD[ROAD.length - 1];
  return { x: end.x + fwd.x * 22, z: end.z + fwd.z * 22, radius: 24, ring: 17, statues: 12 };
})();
var NEAR = 50;
var bounds = (() => {
  const xs = [...ROAD.map((p) => p.x), PLAZA.x - PLAZA.radius, PLAZA.x + PLAZA.radius];
  const zs = [...ROAD.map((p) => p.z), PLAZA.z - PLAZA.radius, PLAZA.z + PLAZA.radius];
  return { x0: Math.min(...xs) - ROAD_WIDTH, x1: Math.max(...xs) + ROAD_WIDTH, z0: Math.min(...zs) - ROAD_WIDTH, z1: Math.max(...zs) + ROAD_WIDTH };
})();
function roadDistance(x, z) {
  const out = Math.max(bounds.x0 - x, x - bounds.x1, bounds.z0 - z, z - bounds.z1);
  if (out > NEAR) return out;
  let d = Math.hypot(x - PLAZA.x, z - PLAZA.z) - PLAZA.radius;
  for (let i = 0; i + 1 < ROAD.length; i++) d = Math.min(d, segmentDistance(x, z, i));
  return d;
}
function segmentDistance(x, z, i) {
  const a = ROAD[i], b = ROAD[i + 1];
  const ex = b.x - a.x, ez = b.z - a.z, l2 = ex * ex + ez * ez;
  const t = Math.max(0, Math.min(1, ((x - a.x) * ex + (z - a.z) * ez) / l2));
  return Math.hypot(x - a.x - ex * t, z - a.z - ez * t) - ROAD_WIDTH / 2;
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/autumn-cpu.ts
var STEPS = 7.5;
var TAU = Math.PI * 2;
var standNoise = (x, z) => fbm(x / 240 + 41.3, z / 240 - 13.7, 3);
var ranks = null;
var rankOf = (v) => {
  if (!ranks) {
    const rnd = mulberry32(5);
    ranks = Array.from({ length: 4096 }, () => standNoise((rnd() - 0.5) * 16e3, (rnd() - 0.5) * 16e3)).sort((a, b) => a - b);
  }
  let lo = 0, hi = ranks.length;
  while (lo < hi) {
    const m = lo + hi >> 1;
    if (ranks[m] < v) lo = m + 1;
    else hi = m;
  }
  return lo / ranks.length;
};
function autumnAt(x, z, jitter, amount) {
  if (!(amount > 0)) return 0;
  const r = Math.min(0.999, Math.max(0, rankOf(standNoise(x, z)) + (jitter - 0.5) * 0.3 * amount));
  const a = r < 0.4 ? 0 : r < 0.72 ? 0.8 + (r - 0.4) / 0.32 * 0.4 : 1.55 + (r - 0.72) / 0.28 * 0.45;
  return Math.min(2, a * Math.min(1, amount));
}
var withAutumn = (phase, a) => phase + TAU * Math.round(a * STEPS);

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/planting.ts
var TILE = 512;
var TREE_DISC = 1.35;
var BUSH_DISC = 1.3;
var CLEARING_SHARE = 0.1;
var clearingNoise = (x, z) => {
  const wx = fbm(x / 900 + 3.1, z / 900 - 1.7, 2) - 0.5, wz = fbm(x / 900 - 5.3, z / 900 + 8.2, 2) - 0.5;
  return fbm(x / 320 + wx * 1.6 + 19.7, z / 320 + wz * 1.6 - 4.4, 4);
};
var clearingCut = NaN;
var clearingAt = (x, z) => {
  if (Number.isNaN(clearingCut)) {
    const rnd = mulberry32(99), v = [];
    for (let i = 0; i < 8192; i++) v.push(clearingNoise((rnd() - 0.5) * 16e3, (rnd() - 0.5) * 16e3));
    v.sort((a, b) => a - b);
    clearingCut = v[Math.floor(v.length * (1 - CLEARING_SHARE))];
  }
  return 0.75 + (clearingNoise(x, z) - clearingCut) * 2.5;
};
var edgeAt = (ang, radius) => radius * (1 + 0.22 * Math.sin(ang * 3 + 0.7) + 0.12 * Math.sin(ang * 7 - 1.9) + 0.06 * Math.sin(ang * 13));
var fromSpawn2 = (x, z) => (x - SPAWN.x) ** 2 + (z - SPAWN.z) ** 2;
var tryTree = (cfg, x, z, rnd, out) => {
  const r = Math.hypot(x, z);
  if (r > cfg.radius * TREE_DISC) return false;
  const edge = edgeAt(Math.atan2(z, x), cfg.radius);
  if (r > edge && rnd() > Math.exp(-(r - edge) / 35)) return false;
  if (fromSpawn2(x, z) < 14 * 14) return false;
  if (roadDistance(x, z) < 3.5) return false;
  if (clearingAt(x, z) > 0.75 && rnd() < 0.9) return false;
  if (!out) return true;
  const y = heightAt(x, z);
  const pineBias = smoothstep(y, -10, 30) * 0.7 + (Math.sin(x * 4e-3 - z * 6e-3) * 0.5 + 0.5) * 0.4;
  const pool = rnd() < pineBias ? cfg.pine : cfg.leaf;
  const type = pool[Math.floor(rnd() * pool.length)];
  const scale = 0.75 + rnd() * 0.5;
  const rot = rnd() * Math.PI * 2;
  const turn = pool === cfg.pine ? 0 : autumnAt(x, z, rnd(), cfg.autumn);
  out.push(x, y - 0.3, z, scale, Math.cos(rot), Math.sin(rot), type, withAutumn(rnd() * 6.28, turn));
  return true;
};
var tryBush = (cfg, x, z, rnd, out) => {
  const r = Math.hypot(x, z);
  if (r > cfg.radius * BUSH_DISC) return false;
  if (fromSpawn2(x, z) < 6 * 6 || roadDistance(x, z) < 1.2) return false;
  const c = clearingAt(x, z);
  const rim = Math.exp(-(((c - 0.72) / 0.12) ** 2));
  const forestRim = Math.exp(-(((r - edgeAt(Math.atan2(z, x), cfg.radius)) / 60) ** 2));
  const keep = c > 0.75 ? 0.08 + 0.9 * rim : 0.25 + 0.75 * Math.max(rim, forestRim);
  if (rnd() > keep) return false;
  if (!out) return true;
  const y = heightAt(x, z);
  const evergreen = cfg.bushEvergreen.length > 0 && rnd() < smoothstep(y, 0, 40) * 0.6 + 0.15;
  const pool = evergreen ? cfg.bushEvergreen : cfg.bushLeafy;
  const rot = rnd() * Math.PI * 2;
  const scale = 0.8 + rnd() * 0.9;
  const turn = evergreen ? 0 : autumnAt(x, z, rnd(), cfg.autumn);
  out.push(x, y - 0.15, z, scale, Math.cos(rot), Math.sin(rot), pool[Math.floor(rnd() * pool.length)], withAutumn(rnd() * 6.28, turn));
  return true;
};
var PLINTH = 0.7;
var STATUE_SCALE = [1, 3];
var TIERS = [
  { step: 30, share: 0.35, scale: [3, 8], salt: 15470 },
  // (15 m apart at the least: 8 x plinths are 11 m wide)
  { step: 90, share: 0.25, scale: [8, 20], salt: 27145 }
  // (45 m: 20 x plinths are 28 m wide)
];
function plinthY(x, z, r) {
  let y = heightAt(x, z);
  for (let k = 0; k < 12; k++) y = Math.min(y, heightAt(x + Math.cos(k * 0.5236) * r, z + Math.sin(k * 0.5236) * r));
  return y;
}
var tryStatue = (cfg, x, z, rnd, out) => {
  const r = Math.hypot(x, z);
  if (r > cfg.radius * TREE_DISC) return false;
  const edge = edgeAt(Math.atan2(z, x), cfg.radius);
  if (r > edge && rnd() > Math.exp(-(r - edge) / 35)) return false;
  if (fromSpawn2(x, z) < 14 * 14 || roadDistance(x, z) < 4) return false;
  if (!out) return true;
  addStatue(cfg, x, z, STATUE_SCALE[0] * (STATUE_SCALE[1] / STATUE_SCALE[0]) ** rnd(), rnd, out);
  return true;
};
function addStatue(cfg, x, z, scale, rnd, out) {
  const rot = rnd() * Math.PI * 2;
  out.push(x, plinthY(x, z, PLINTH * scale) - 0.05 * scale, z, scale, Math.cos(rot), Math.sin(rot), cfg.statue[Math.floor(rnd() * cfg.statue.length)], 1 + rnd());
}
function tierAt(cfg, t, gx, gz) {
  const rnd = mulberry32(Math.imul(gx, 668265263) ^ Math.imul(gz, 374761393) ^ t.salt);
  if (rnd() > t.share) return null;
  const x = (gx + 0.5 + (rnd() - 0.5) * 0.5) * t.step, z = (gz + 0.5 + (rnd() - 0.5) * 0.5) * t.step;
  const scale = t.scale[0] * (t.scale[1] / t.scale[0]) ** rnd(), r = PLINTH * scale;
  if (Math.hypot(x, z) > edgeAt(Math.atan2(z, x), cfg.radius) || fromSpawn2(x, z) < (14 + r) ** 2 || roadDistance(x, z) < 4 + r) return null;
  return [x, z, scale, r];
}
function underBigger(cfg, x, z, r, from) {
  for (const t of TIERS.slice(from)) {
    const gx = Math.floor(x / t.step), gz = Math.floor(z / t.step);
    for (let dz = -1; dz <= 1; dz++)
      for (let dx = -1; dx <= 1; dx++) {
        const g = tierAt(cfg, t, gx + dx, gz + dz);
        if (g && Math.hypot(x - g[0], z - g[1]) < g[3] + r) return true;
      }
  }
  return false;
}
function tileGrid(radius) {
  const n = Math.ceil(radius * TREE_DISC * 2 / TILE);
  return { n, origin: -n * TILE / 2 };
}
var spread = (v) => {
  v &= 1023;
  v = (v | v << 8) & 16711935;
  v = (v | v << 4) & 252645135;
  v = (v | v << 2) & 858993459;
  return (v | v << 1) & 1431655765;
};
function mortonOrder(rec, x0, z0) {
  const n = rec.length / 8, q = (v) => Math.min(1023, Math.max(0, Math.floor(v / TILE * 1024)));
  const key = new Uint32Array(n);
  for (let i = 0; i < n; i++) key[i] = spread(q(rec[i * 8] - x0)) | spread(q(rec[i * 8 + 2] - z0)) << 1;
  const order = Array.from({ length: n }, (_, i) => i).sort((p, r) => key[p] - key[r]);
  const out = new Float32Array(n * 8);
  order.forEach((src, j) => {
    for (let k = 0; k < 8; k++) out[j * 8 + k] = rec[src * 8 + k];
  });
  return out;
}
function plantTile(cfg, t) {
  const { n, origin } = tileGrid(cfg.radius);
  const x0 = origin + t % n * TILE, z0 = origin + Math.floor(t / n) * TILE;
  const plant = (density, tryOne, salt) => {
    const out = [];
    const rnd = mulberry32(Math.imul(t + 1, 2654435761) ^ Math.imul(salt, 2246822507));
    for (let k = Math.floor(density * TILE * TILE + rnd()); k > 0; k--) tryOne(cfg, x0 + rnd() * TILE, z0 + rnd() * TILE, rnd, out);
    return mortonOrder(out, x0, z0);
  };
  return { tile: t, trees: plant(cfg.treeDensity, tryTree, 1), bushes: plant(cfg.bushDensity, tryBush, 2), statues: plantGrid(cfg, x0, z0) };
}
function plantGrid(cfg, x0, z0) {
  const g = cfg.statueStep, out = [];
  if (!g) return new Float32Array(0);
  for (let gz = Math.ceil(z0 / g); gz * g < z0 + TILE; gz++)
    for (let gx = Math.ceil(x0 / g); gx * g < x0 + TILE; gx++) {
      const rnd = mulberry32(Math.imul(gx, 2654435761) ^ Math.imul(gz, 2246822507) ^ 20973);
      const x = (gx + 0.5 + (rnd() - 0.5) * 0.5) * g, z = (gz + 0.5 + (rnd() - 0.5) * 0.5) * g;
      if (!underBigger(cfg, x, z, PLINTH * STATUE_SCALE[1], 0)) tryStatue(cfg, x, z, rnd, out);
    }
  TIERS.forEach((t, k) => {
    for (let gz = Math.ceil(z0 / t.step); gz * t.step < z0 + TILE; gz++)
      for (let gx = Math.ceil(x0 / t.step); gx * t.step < x0 + TILE; gx++) {
        const s = tierAt(cfg, t, gx, gz);
        if (s && !underBigger(cfg, s[0], s[1], s[3], k + 1)) addStatue(cfg, s[0], s[1], s[2], mulberry32(Math.imul(gx, 7919) ^ gz ^ t.salt), out);
      }
  });
  return mortonOrder(out, x0, z0);
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/plant-worker.ts
var scope = self;
scope.onmessage = (e) => {
  try {
    for (const t of e.data.tiles) {
      const r = plantTile(e.data.cfg, t);
      scope.postMessage(r, [r.trees.buffer, r.bushes.buffer, r.statues.buffer]);
    }
    scope.postMessage({ done: true });
  } catch (err) {
    scope.postMessage({ error: String(err instanceof Error ? err.stack ?? err : err) });
  }
};
