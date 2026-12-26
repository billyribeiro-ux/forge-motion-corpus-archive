// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/ground/floor-maps.ts
var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
var lerp = (a, b, t) => a + (b - a) * t;
var smooth = (t) => t * t * (3 - 2 * t);
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function makePeriodicNoise(seed, period) {
  const rng = mulberry(seed);
  const grid = new Float32Array(period * period);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const at = (x, y) => grid[(y % period + period) % period * period + (x % period + period) % period];
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    let xf = x - xi, yf = y - yi;
    xf = xf * xf * (3 - 2 * xf);
    yf = yf * yf * (3 - 2 * yf);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
  };
}
function makeFbm(seed, basePeriod, octaves = 4) {
  const layers = [];
  for (let o = 0; o < octaves; o++) layers.push(makePeriodicNoise(seed + o * 101, basePeriod << o));
  return (u, v) => {
    let sum = 0, amp = 0.5, norm = 0;
    for (let o = 0; o < octaves; o++) {
      const p = basePeriod << o;
      sum += layers[o](u * p, v * p) * amp;
      norm += amp;
      amp *= 0.5;
    }
    return sum / norm;
  };
}
var HEIGHT_CM = 4;
function buildPBR(size, sampler, normalStrength = 2.5) {
  const n = size * size;
  const height = new Float32Array(n);
  const albedo = new Uint8ClampedArray(n * 4);
  const rough = new Uint8ClampedArray(n * 4);
  const out = { h: 0, r: 0, g: 0, b: 0, rough: 0.8 };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      sampler(x / size, y / size, out);
      const i = y * size + x;
      height[i] = out.h;
      albedo[i * 4] = out.r * 255;
      albedo[i * 4 + 1] = out.g * 255;
      albedo[i * 4 + 2] = out.b * 255;
      albedo[i * 4 + 3] = 255;
      const rv = out.rough * 255;
      rough[i * 4] = rv;
      rough[i * 4 + 1] = rv;
      rough[i * 4 + 2] = rv;
      rough[i * 4 + 3] = 255;
    }
  }
  const normal = new Uint8ClampedArray(n * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xl = (x - 1 + size) % size, xr = (x + 1) % size, yu = (y - 1 + size) % size, yd = (y + 1) % size;
      const dx = (height[y * size + xr] - height[y * size + xl]) * normalStrength;
      const dy = (height[yd * size + x] - height[yu * size + x]) * normalStrength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      normal[i] = (-dx / len * 0.5 + 0.5) * 255;
      normal[i + 1] = (dy / len * 0.5 + 0.5) * 255;
      normal[i + 2] = (1 / len * 0.5 + 0.5) * 255;
      normal[i + 3] = 255;
    }
  }
  for (let i = 0; i < n; i++) rough[i * 4] = clamp(height[i] / HEIGHT_CM, 0, 1) * 255;
  return { size, albedo, normal, rough };
}
function makeScatter(seed, cells, share) {
  const rng = mulberry(seed), n = cells * cells;
  const cx = new Float32Array(n), cy = new Float32Array(n), size = new Float32Array(n), id = new Float32Array(n);
  const cos = new Float32Array(n), sin = new Float32Array(n), on = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const turn = rng() * Math.PI * 2;
    cx[i] = rng();
    cy[i] = rng();
    cos[i] = Math.cos(turn);
    sin[i] = Math.sin(turn);
    size[i] = rng();
    id[i] = rng();
    on[i] = rng() < share ? 1 : 0;
  }
  const found = { count: 0, dx: new Float32Array(9), dy: new Float32Array(9), k: new Int32Array(9) };
  const near = (u, v) => {
    const x = u * cells, y = v * cells, xi = Math.floor(x), yi = Math.floor(y);
    found.count = 0;
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      const gx = xi + ox, gy = yi + oy;
      const wx = gx < 0 ? gx + cells : gx >= cells ? gx - cells : gx, wy = gy < 0 ? gy + cells : gy >= cells ? gy - cells : gy;
      const k = wy * cells + wx;
      if (!on[k]) continue;
      const j = found.count++;
      found.dx[j] = gx + cx[k] - x;
      found.dy[j] = gy + cy[k] - y;
      found.k[j] = k;
    }
    return found;
  };
  return { near, cos, sin, size, id, cells };
}
var FLOOR_TILE = 5;
var FLOOR_CM = FLOOR_TILE * 100 / 1024;
function forestFloor() {
  const soil = makeFbm(29, 24, 4), crumbs = makeFbm(31, 160, 2);
  const twigCells = 24, pebbleCells = 32;
  const twigs = makeScatter(53, twigCells, 0.18), pebbles = makeScatter(59, pebbleCells, 0.22);
  const cm = (cells) => FLOOR_TILE * 100 / cells;
  return buildPBR(1024, (u, v, o) => {
    const s = soil(u, v), c = crumbs(u, v);
    let h = s * 0.9 + c * 0.25, r = 0.13, g = 0.09, b = 0.06, rough = 0.95;
    const damp = smooth(clamp((s - 0.55) / 0.2, 0, 1));
    const k = (0.75 + c * 0.5) * (1 - damp * 0.3);
    r *= k;
    g *= k;
    b *= k;
    const lay = (top, cr, cg, cb, ro) => {
      if (top <= h) return;
      h = top;
      r = cr;
      g = cg;
      b = cb;
      rough = ro;
    };
    {
      const near = twigs.near(u, v), size = cm(twigCells);
      for (let j = 0; j < near.count; j++) {
        const key = near.k[j], half = (0.4 + twigs.size[key] * 0.5) * size;
        const px = -near.dx[j] * size, py = -near.dy[j] * size;
        if (px * px + py * py >= (half + 1) * (half + 1)) continue;
        const dirX = twigs.cos[key], dirY = twigs.sin[key];
        const along = clamp(px * dirX + py * dirY, -half, half);
        const d = Math.hypot(px - along * dirX, py - along * dirY), radius = 0.6 + twigs.id[key] * 0.4;
        if (d >= radius) continue;
        const round = Math.sqrt(1 - (d / radius) ** 2);
        const bark = 0.8 + round * 0.3 + (crumbs(u * 3, v) - 0.5) * 0.25;
        lay(1.5 + radius * round * 2, 0.22 * bark, 0.16 * bark, 0.1 * bark, 0.85);
      }
    }
    {
      const near = pebbles.near(u, v), size = cm(pebbleCells);
      for (let j = 0; j < near.count; j++) {
        const key = near.k[j], radius = 1 + pebbles.size[key] * 2;
        const px = -near.dx[j] * size, py = -near.dy[j] * size;
        if (px * px + py * py >= radius * radius * 1.6) continue;
        const cs = pebbles.cos[key], sn = pebbles.sin[key];
        const qx = (px * cs + py * sn) / 1.25, qy = -px * sn + py * cs;
        const d = Math.hypot(qx, qy);
        if (d >= radius) continue;
        const dome = Math.sqrt(1 - (d / radius) ** 2);
        const grey = (0.28 + pebbles.id[key] * 0.12) * (0.85 + dome * 0.25 + (crumbs(u * 2, v * 2) - 0.5) * 0.2);
        lay(1.2 + dome * radius * 0.75, grey, grey * 0.97, grey * 0.9, 0.6);
      }
    }
    o.h = h;
    o.r = clamp(r, 0, 1);
    o.g = clamp(g, 0, 1);
    o.b = clamp(b, 0, 1);
    o.rough = rough;
  }, 1 / (2 * FLOOR_CM));
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/ground/floor-leaves.ts
var LEAF_KINDS = ["oak", "ash", "aspen", "pine"];
var LEAF_TILE = { oak: FLOOR_TILE, ash: FLOOR_TILE, aspen: FLOOR_TILE, pine: FLOOR_TILE / 2 };
var leafBlade = (wide, profile) => (t, w, half, id) => {
  const width = half * wide * (0.85 + id * 0.3) * profile(t);
  if (width <= 0) return null;
  const across = w / width;
  if (Math.abs(across) >= 1) return null;
  const rib = Math.max(0, 1 - Math.abs(w) / 0.25);
  const vein = Math.max(0, 1 - Math.abs(((t * 3.5 - Math.abs(across) * 1.4) % 1 + 1) % 1 - 0.5) / 0.08);
  return across * across * 0.45 + rib * 0.12 - vein * 0.04;
};
var tipTaper = (t) => Math.pow(Math.sin((t + 1) * Math.PI / 2), 0.85) * (t < 0 ? 1 : 1 - t * 0.25);
var KINDS = {
  // oak: long, with round lobes down both sides
  oak: { cells: 56, shares: [0.6, 0.5, 0.4], half: [4.5, 6.5], shape: leafBlade(0.42, (t) => tipTaper(t) * (0.62 + 0.38 * Math.abs(Math.cos(t * Math.PI * 2.6)))) },
  // ash: small narrow leaflets, pointed at both ends
  ash: { cells: 80, shares: [0.6, 0.5, 0.4], half: [2.6, 4], shape: leafBlade(0.3, (t) => Math.pow(Math.sin((t + 1) * Math.PI / 2), 1.1)) },
  // aspen: round, heart-shaped at the stalk, a short point at the tip
  aspen: { cells: 72, shares: [0.6, 0.5, 0.4], half: [2.4, 3.6], shape: leafBlade(0.88, (t) => Math.sqrt(Math.max(0, 1 - t * t)) * (1 - Math.max(0, t - 0.45) * 0.9) * (t < -0.75 ? 0.75 + (t + 1) : 1)) },
  // conifer sprays: a stem with short needles off both sides, leaning forward, shorter to the tip (cm, 2.5 m tile)
  pine: {
    cells: 40,
    shares: [0.9, 0.85, 0.8, 0.75],
    half: [3.5, 6],
    shape(t, w, half) {
      const a = (t + 1) * half, len = half * 2;
      if (Math.abs(w) < 0.16) return 0.25;
      const sn = 0.62, cs = 0.78, gap = 0.55;
      const a0 = a - Math.abs(w) * (cs / sn);
      if (a0 < 0) return null;
      const k = Math.round(a0 / gap), base = k * gap;
      const perp = Math.abs(a0 - base) * sn;
      const reach = Math.abs(w) / sn, nl = 1.5 * Math.sqrt(Math.max(0, 1 - base / len)) * (0.8 + k * 0.618 % 1 * 0.4);
      if (perp > 0.13 || reach > nl) return null;
      return 0.15 - reach * 0.05;
    }
  }
};
function leafLayer(kind, size, seed) {
  const K = KINDS[kind], n = size * size, tileCm = LEAF_TILE[kind] * 100, cm = tileCm / size;
  const layers = K.shares.map((sh, li) => makeScatter(seed + li * 2, K.cells, sh));
  const height = new Float32Array(n), key = new Float32Array(n);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      let h = 0, kk = 0;
      layers.forEach((layer, li) => {
        const near = layer.near(u, v), cell = tileCm / layer.cells;
        for (let j = 0; j < near.count; j++) {
          const id = near.k[j], z = layer.size[id], half = K.half[0] + z * (K.half[1] - K.half[0]);
          const px = -near.dx[j] * cell, py = -near.dy[j] * cell;
          if (px * px + py * py >= half * half) continue;
          const cs = layer.cos[id], sn = layer.sin[id];
          const a = px * cs + py * sn, w0 = -px * sn + py * cs;
          const t = a / half;
          if (Math.abs(t) >= 1) continue;
          const relief = K.shape(t, w0, half, layer.id[id]);
          if (relief === null) continue;
          const top = 0.6 + li * 0.4 + z * 0.15 + relief;
          if (top <= h) continue;
          h = top;
          const r = (Math.imul(id + li * 7919 + seed, 2654435761) >>> 0) / 4294967296;
          kk = 0.1 + 0.9 * clamp(li / K.shares.length + r / K.shares.length, 0, 0.999);
        }
      });
      height[y * size + x] = h;
      key[y * size + x] = kk;
    }
  }
  const out = new Uint8ClampedArray(n * 4), strength = 1 / (2 * cm);
  const at = (x, y, own) => {
    const hh = height[(y + size) % size * size + (x + size) % size];
    return hh > 0 ? hh : own - 0.3;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x, h = height[i];
      if (h <= 0) continue;
      const dx = (at(x + 1, y, h) - at(x - 1, y, h)) * strength, dy = (at(x, y + 1, h) - at(x, y - 1, h)) * strength;
      const len = Math.hypot(dx, dy, 1);
      out[i * 4] = Math.max(1, clamp(h / HEIGHT_CM, 0, 1) * 255);
      out[i * 4 + 1] = (-dx / len * 0.5 + 0.5) * 255;
      out[i * 4 + 2] = (dy / len * 0.5 + 0.5) * 255;
      out[i * 4 + 3] = key[i] * 255;
    }
  }
  return out;
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/ground/floor-worker.ts
self.onmessage = (e) => {
  const post = (msg, transfer) => self.postMessage(msg, transfer);
  const { leaf, size } = e.data;
  const t = performance.now();
  if (leaf === null) {
    const d = forestFloor();
    post({ out: d, ms: performance.now() - t }, [d.albedo.buffer, d.normal.buffer, d.rough.buffer]);
  } else {
    const px = leafLayer(LEAF_KINDS[leaf], size, 41 + leaf * 100);
    post({ out: px, ms: performance.now() - t }, [px.buffer]);
  }
};
