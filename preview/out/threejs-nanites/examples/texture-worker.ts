// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/texture-pixels.ts
function fillTransparent(px) {
  let r = 0, g = 0, b = 0, n = 0;
  for (let p = 0; p < px.length; p += 4) if (px[p + 3] > 128) {
    r += px[p];
    g += px[p + 1];
    b += px[p + 2];
    n++;
  }
  r /= n;
  g /= n;
  b /= n;
  for (let p = 0; p < px.length; p += 4) if (px[p + 3] < 128) {
    px[p] = r;
    px[p + 1] = g;
    px[p + 2] = b;
  }
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/nanite-lib/alpha.ts
function select(a, k) {
  let lo = 0, hi = a.length - 1;
  while (hi > lo) {
    const pivot = a[lo + hi >> 1];
    let i = lo, j = hi;
    while (i <= j) {
      while (a[i] < pivot) i++;
      while (a[j] > pivot) j--;
      if (i <= j) {
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
        i++;
        j--;
      }
    }
    if (k <= j) hi = j;
    else if (k >= i) lo = i;
    else return a[k];
  }
  return a[k];
}
function coverageScales(px, size, levels) {
  let a = new Float32Array(size * size);
  for (let i = 0; i < a.length; i++) a[i] = px[i * 4 + 3] / 255;
  let target = 0;
  for (const v of a) if (v > 0.5) target++;
  target /= a.length;
  const scales = [1];
  let w = size;
  for (let l = 1; l < levels; l++) {
    const h = w >> 1;
    const b = new Float32Array(h * h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < h; x++)
        b[y * h + x] = (a[2 * y * w + 2 * x] + a[2 * y * w + 2 * x + 1] + a[(2 * y + 1) * w + 2 * x] + a[(2 * y + 1) * w + 2 * x + 1]) / 4;
    a = b;
    w = h;
    const q = select(Float32Array.from(a), Math.min(a.length - 1, Math.floor((1 - target) * a.length)));
    scales.push(Math.min(8, 0.5 / Math.max(q, 1e-3)));
  }
  return scales;
}
function maskOf(px, size, cells = 64) {
  const sum = new Float64Array(cells * cells), n = new Float64Array(cells * cells);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const c = Math.floor(y * cells / size) * cells + Math.floor(x * cells / size);
      sum[c] += px[(y * size + x) * 4 + 3];
      n[c]++;
    }
  return { size: cells, bits: Uint8Array.from(sum, (v, c) => v / n[c] > 127.5 ? 1 : 0) };
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/ground/floor-maps.ts
var lerp = (a, b, t) => a + (b - a) * t;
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
var FLOOR_TILE = 5;
var FLOOR_CM = FLOOR_TILE * 100 / 1024;

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/stone.ts
function stonePixels(size = 1024) {
  const cloud = makeFbm(71, 4, 5), warp = makeFbm(73, 3, 4);
  const data = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const c = cloud(u, v), w = warp(u, v);
      const vein = Math.pow(Math.abs(Math.sin((u + v * 2 + w * 1.6) * Math.PI * 3)), 0.12);
      const k = (0.93 + (c - 0.5) * 0.12) * (0.82 + 0.18 * vein);
      const i = (y * size + x) * 4;
      data[i] = 214 * k;
      data[i + 1] = 208 * k;
      data[i + 2] = 196 * k;
      data[i + 3] = 255;
    }
  }
  return data;
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/texture-worker.ts
self.onmessage = async (e) => {
  const { url, size, leaf } = e.data;
  const post = (msg, transfer = []) => self.postMessage(msg, transfer);
  try {
    let px;
    if (url === "stone") px = stonePixels(size);
    else {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
      const img = await createImageBitmap(await res.blob());
      const canvas = new OffscreenCanvas(size, size);
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("No 2D canvas context in a worker.");
      ctx.drawImage(img, 0, 0, size, size);
      px = ctx.getImageData(0, 0, size, size).data;
    }
    const out = { px, alphaScales: [], mask: null };
    if (leaf) {
      out.mask = maskOf(px, size);
      fillTransparent(px);
      out.alphaScales = coverageScales(px, size, Math.log2(size) + 1);
    }
    post(out, [px.buffer]);
  } catch (err) {
    post({ error: String(err instanceof Error ? err.message : err) });
  }
};
