// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/autumn-cpu.ts
var STEPS = 7.5;
var TAU = Math.PI * 2;
var autumnOfPhase = (w) => Math.floor(w / TAU) / STEPS;
var NEEDLES = 1.3;
var fallOf = (a) => 0.2 + 0.4 * a;

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/cover.ts
function coverPixels({ a, b, kinds, N, extent, crown: crownM2, statue: statueM2 }) {
  const cell = extent * 2 / N;
  const cov = new Float32Array(N * N), fall = new Float32Array(N * N), hue = new Float32Array(N * N), stat = new Float32Array(N * N);
  const crown = crownM2 / (cell * cell), statue = statueM2 / (cell * cell);
  for (let i = 0; i < a.length; i += 4) {
    const kind = kinds[b[i + 2]];
    if (!kind) continue;
    const x = Math.floor((a[i] / (extent * 2) + 0.5) * N), z = Math.floor((a[i + 2] / (extent * 2) + 0.5) * N);
    if (x < 0 || z < 0 || x >= N || z >= N) continue;
    if (kind === 3) {
      stat[z * N + x] += statue * a[i + 3] * a[i + 3];
      continue;
    }
    const w = crown * a[i + 3] * a[i + 3], turn = autumnOfPhase(b[i + 3]);
    const f = w * (kind === 2 ? NEEDLES : fallOf(turn));
    cov[z * N + x] += w;
    fall[z * N + x] += f;
    hue[z * N + x] += f * turn;
  }
  const [c, fl, h, st] = [cov, fall, hue, stat].map((m) => blur(m, N));
  const data = new Uint8Array(N * N * 4);
  for (let i = 0; i < N * N; i++) {
    data[i * 4] = Math.round(Math.min(1, c[i]) * 255);
    data[i * 4 + 1] = c[i] > 1e-4 ? Math.round(Math.min(1, fl[i] / c[i]) * 255) : 0;
    data[i * 4 + 2] = fl[i] > 1e-4 ? Math.round(Math.min(1, h[i] / fl[i] / 2) * 255) : 0;
    data[i * 4 + 3] = Math.round(Math.min(1, st[i]) * 255);
  }
  return data;
}
function blur(m, N) {
  let src = m, dst = new Float32Array(N * N);
  for (let pass = 0; pass < 4; pass++) {
    const horiz = pass % 2 === 0;
    for (let z = 0; z < N; z++)
      for (let x = 0; x < N; x++) {
        let sum = 0;
        for (let k = -2; k <= 2; k++) {
          const xx = horiz ? Math.min(N - 1, Math.max(0, x + k)) : x, zz = horiz ? z : Math.min(N - 1, Math.max(0, z + k));
          sum += src[zz * N + xx];
        }
        dst[z * N + x] = sum / 5;
      }
    [src, dst] = [dst, src];
  }
  return src;
}

// ../raw/03_3d_webgl_webgpu/VictorZakharov__threejs-nanites/src/cover-worker.ts
self.onmessage = (e) => {
  const data = coverPixels(e.data);
  self.postMessage(data, [data.buffer]);
};
