var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/time/easing.ts
var easing_exports = {};
__export(easing_exports, {
  circIn: () => circIn,
  circInOut: () => circInOut,
  circOut: () => circOut,
  cubicIn: () => cubicIn,
  cubicInOut: () => cubicInOut,
  cubicOut: () => cubicOut,
  exp: () => exp,
  expoIn: () => expoIn,
  expoInOut: () => expoInOut,
  expoOut: () => expoOut,
  linear: () => linear,
  quartIn: () => quartIn,
  quartInOut: () => quartInOut,
  quartOut: () => quartOut,
  quintIn: () => quintIn,
  quintInOut: () => quintInOut,
  quintOut: () => quintOut,
  rsqw: () => rsqw,
  sineIn: () => sineIn,
  sineInOut: () => sineInOut,
  sineOut: () => sineOut
});
var exp = (t) => 1 / (1 + t + 0.48 * t * t + 0.235 * t * t * t);
var linear = (t) => t;
var sineIn = (x) => 1 - Math.cos(x * Math.PI / 2);
var sineOut = (x) => Math.sin(x * Math.PI / 2);
var sineInOut = (x) => -(Math.cos(Math.PI * x) - 1) / 2;
var cubicIn = (x) => x * x * x;
var cubicOut = (x) => 1 - (1 - x) ** 3;
var cubicInOut = (x) => x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
var quintIn = (x) => x ** 5;
var quintOut = (x) => 1 - (1 - x) ** 5;
var quintInOut = (x) => x < 0.5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2;
var circIn = (x) => 1 - Math.sqrt(1 - x * x);
var circOut = (x) => Math.sqrt(1 - (x - 1) * (x - 1));
var circInOut = (x) => x < 0.5 ? (1 - Math.sqrt(1 - 2 * x * (2 * x))) / 2 : (Math.sqrt(1 - (-2 * x + 2) * (-2 * x + 2)) + 1) / 2;
var quartIn = (t) => t * t * t * t;
var quartOut = (t) => 1 - --t * t * t * t;
var quartInOut = (t) => t < 0.5 ? 8 * t * t * t * t : 1 - 8 * --t * t * t * t;
var expoIn = (x) => x === 0 ? 0 : 2 ** (10 * x - 10);
var expoOut = (x) => x === 1 ? 1 : 1 - 2 ** (-10 * x);
var expoInOut = (x) => x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? 2 ** (20 * x - 10) / 2 : (2 - 2 ** (-20 * x + 10)) / 2;
var rsqw = (t, delta = 0.01, a = 1, f = 1 / (2 * Math.PI)) => a / Math.atan(1 / delta) * Math.atan(Math.sin(2 * Math.PI * t * f) / delta);

// examples/src/common/theme.ts
var palette = {
  /** Canvas base, the talk's mineral sky. */
  base: "#14120e",
  /** Page and panel surface, a shade above the base. */
  page: "#191712",
  /** Brand light, for linework, type and neutral solids. */
  light: "#eae5da",
  /** Warm gray for secondary text and faint guides. */
  muted: "#8c877a",
  /** Dim fill for context that should recede. */
  dim: "#5a554a"
};
var spectrum = ["#d855f9", "#ff4980", "#ffc043", "#ebff0f", "#caf543", "#00f7a3", "#2bdcf6"];
function rgb(hex) {
  return [parseInt(hex.slice(1, 3), 16) / 255, parseInt(hex.slice(3, 5), 16) / 255, parseInt(hex.slice(5, 7), 16) / 255];
}
var clearColor = [...rgb(palette.base), 1];

// examples/src/example-easing.ts
var EASINGS = [
  ["linear", easing_exports.linear],
  ["sineIn", easing_exports.sineIn],
  ["sineOut", easing_exports.sineOut],
  ["sineInOut", easing_exports.sineInOut],
  ["cubicIn", easing_exports.cubicIn],
  ["cubicOut", easing_exports.cubicOut],
  ["cubicInOut", easing_exports.cubicInOut],
  ["quartInOut", easing_exports.quartInOut],
  ["quintInOut", easing_exports.quintInOut],
  ["expoInOut", easing_exports.expoInOut],
  ["circInOut", easing_exports.circInOut],
  ["expoOut", easing_exports.expoOut]
];
var N = EASINGS.length;
var PERIOD = 2.2;
var SAMPLES = 64;
var PLOT = 130;
var PAD = 14;
var NAME_GAP = 9;
var NAME_H = 14;
var GAP = 16;
var MARGIN = 32;
var CARD_W = PLOT + PAD * 2;
var CARD_H = PAD + PLOT + NAME_GAP + NAME_H + PAD;
var MONO = '"Geist Mono", ui-monospace, monospace';
var ACCENT = spectrum[5];
var canvas = document.createElement("canvas");
canvas.style.display = "block";
document.body.appendChild(canvas);
var ctx = canvas.getContext("2d");
var cols = 1;
var startX = 0;
var startY = 0;
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const avail = w - MARGIN * 2;
  cols = Math.max(1, Math.min(N, Math.floor((avail + GAP) / (CARD_W + GAP))));
  const rows = Math.ceil(N / cols);
  const blockW = cols * CARD_W + (cols - 1) * GAP;
  const blockH = rows * CARD_H + (rows - 1) * GAP;
  startX = (w - blockW) / 2;
  startY = (h - blockH) / 2;
}
window.addEventListener("resize", resize);
resize();
function drawCard(index, p) {
  const col = index % cols;
  const row = Math.floor(index / cols);
  const x = startX + col * (CARD_W + GAP);
  const y = startY + row * (CARD_H + GAP);
  const [name, fn] = EASINGS[index];
  ctx.fillStyle = "rgba(234, 229, 218, 0.02)";
  ctx.strokeStyle = "rgba(234, 229, 218, 0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.rect(x + 0.5, y + 0.5, CARD_W - 1, CARD_H - 1);
  ctx.fill();
  ctx.stroke();
  const px = x + PAD;
  const py = y + PAD;
  const mapX = (t) => px + t * PLOT;
  const mapY = (e) => py + (1 - e) * PLOT;
  ctx.strokeStyle = "rgba(234, 229, 218, 0.06)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let k = 1; k < 4; k++) {
    ctx.moveTo(mapX(k / 4), mapY(0));
    ctx.lineTo(mapX(k / 4), mapY(1));
    ctx.moveTo(mapX(0), mapY(k / 4));
    ctx.lineTo(mapX(1), mapY(k / 4));
  }
  ctx.stroke();
  ctx.strokeStyle = "rgba(234, 229, 218, 0.3)";
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 4]);
  ctx.beginPath();
  ctx.moveTo(mapX(0), mapY(0));
  ctx.lineTo(mapX(1), mapY(1));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = palette.light;
  ctx.lineWidth = 1.1;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let s = 0; s <= SAMPLES; s++) {
    const t = s / SAMPLES;
    const cx = mapX(t);
    const cy = mapY(fn(t));
    if (s === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  }
  ctx.stroke();
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.arc(mapX(p), mapY(fn(p)), 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = palette.light;
  ctx.font = `12px ${MONO}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(name.toLowerCase(), px, py + PLOT + NAME_GAP + 11);
}
function frame(tms) {
  const t = tms / 1e3;
  const cyc = t / PERIOD % 2;
  const p = cyc < 1 ? cyc : 2 - cyc;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = 0; i < N; i++) drawCard(i, p);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
