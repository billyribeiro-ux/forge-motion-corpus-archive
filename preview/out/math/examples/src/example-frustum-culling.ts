var __defProp = Object.defineProperty;
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};

// ../../../preview/node_modules/.pnpm/gpucat@https+++codeload.github.com+isaac-mason+gpucat+tar.gz+17fdd24630322bfb3a3f01719de0d3bea47909c4/node_modules/gpucat/dist/index.js
var __defProp2 = Object.defineProperty;
var __exportAll = (all2, no_symbols) => {
  let target = {};
  for (var name in all2) __defProp2(target, name, {
    get: all2[name],
    enumerable: true
  });
  __defProp2(target, Symbol.toStringTag, { value: "Module" });
  return target;
};
var EPSILON = 1e-6;
function round$1(a) {
  if (a >= 0) return Math.round(a);
  return a % 0.5 === 0 ? Math.floor(a) : Math.round(a);
}
function equals$4(a, b, epsilon = EPSILON) {
  return Math.abs(a - b) <= epsilon * Math.max(1, Math.abs(a), Math.abs(b));
}
function lerp$2(v0, v1, t) {
  return v0 * (1 - t) + v1 * t;
}
var vec3_exports = /* @__PURE__ */ __exportAll({
  add: () => add$2,
  addScalar: () => addScalar$2,
  angle: () => angle$1,
  bezier: () => bezier,
  ceil: () => ceil$2,
  clone: () => clone$2$1,
  copy: () => copy$2$1,
  create: () => create$2$1,
  cross: () => cross$2,
  dist: () => dist,
  distance: () => distance,
  div: () => div$2,
  divide: () => divide,
  dot: () => dot$4,
  equals: () => equals$2$1,
  exactEquals: () => exactEquals$2$1,
  finite: () => finite,
  floor: () => floor$2,
  fromBuffer: () => fromBuffer$1,
  fromValues: () => fromValues$2,
  hermite: () => hermite,
  inverse: () => inverse,
  isScaleInsideOut: () => isScaleInsideOut,
  len: () => len,
  length: () => length$4,
  lerp: () => lerp,
  max: () => max$2,
  min: () => min$2,
  mul: () => mul$2,
  multiply: () => multiply$2,
  negate: () => negate$2,
  normalize: () => normalize$6,
  perpendicular: () => perpendicular,
  rotateX: () => rotateX$1$1,
  rotateY: () => rotateY$1$1,
  rotateZ: () => rotateZ$1$1,
  round: () => round,
  scale: () => scale$2,
  scaleAndAdd: () => scaleAndAdd,
  set: () => set$2,
  setScalar: () => setScalar$1,
  slerp: () => slerp$1,
  sqrDist: () => sqrDist,
  sqrLen: () => sqrLen,
  squaredDistance: () => squaredDistance,
  squaredLength: () => squaredLength,
  str: () => str$2,
  sub: () => sub$2,
  subtract: () => subtract$2,
  subtractScalar: () => subtractScalar$1,
  toBuffer: () => toBuffer$1,
  transformMat3: () => transformMat3$1,
  transformMat4: () => transformMat4$2,
  transformQuat: () => transformQuat,
  zero: () => zero$2
});
function create$2$1() {
  return [
    0,
    0,
    0
  ];
}
function clone$2$1(a) {
  const out = [
    0,
    0,
    0
  ];
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  return out;
}
function length$4(a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  return Math.sqrt(x * x + y * y + z * z);
}
function fromValues$2(x, y, z) {
  const out = [
    0,
    0,
    0
  ];
  out[0] = x;
  out[1] = y;
  out[2] = z;
  return out;
}
function copy$2$1(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  return out;
}
function set$2(out, x, y, z) {
  out[0] = x;
  out[1] = y;
  out[2] = z;
  return out;
}
function setScalar$1(out, s) {
  out[0] = s;
  out[1] = s;
  out[2] = s;
  return out;
}
function fromBuffer$1(out, buffer, startIndex) {
  out[0] = buffer[startIndex];
  out[1] = buffer[startIndex + 1];
  out[2] = buffer[startIndex + 2];
  return out;
}
function toBuffer$1(outBuffer, vec, startIndex) {
  outBuffer[startIndex] = vec[0];
  outBuffer[startIndex + 1] = vec[1];
  outBuffer[startIndex + 2] = vec[2];
  return outBuffer;
}
function add$2(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  return out;
}
function addScalar$2(out, a, b) {
  out[0] = a[0] + b;
  out[1] = a[1] + b;
  out[2] = a[2] + b;
  return out;
}
function subtract$2(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  return out;
}
function subtractScalar$1(out, a, b) {
  out[0] = a[0] - b;
  out[1] = a[1] - b;
  out[2] = a[2] - b;
  return out;
}
function multiply$2(out, a, b) {
  out[0] = a[0] * b[0];
  out[1] = a[1] * b[1];
  out[2] = a[2] * b[2];
  return out;
}
function divide(out, a, b) {
  out[0] = a[0] / b[0];
  out[1] = a[1] / b[1];
  out[2] = a[2] / b[2];
  return out;
}
function ceil$2(out, a) {
  out[0] = Math.ceil(a[0]);
  out[1] = Math.ceil(a[1]);
  out[2] = Math.ceil(a[2]);
  return out;
}
function floor$2(out, a) {
  out[0] = Math.floor(a[0]);
  out[1] = Math.floor(a[1]);
  out[2] = Math.floor(a[2]);
  return out;
}
function min$2(out, a, b) {
  out[0] = Math.min(a[0], b[0]);
  out[1] = Math.min(a[1], b[1]);
  out[2] = Math.min(a[2], b[2]);
  return out;
}
function max$2(out, a, b) {
  out[0] = Math.max(a[0], b[0]);
  out[1] = Math.max(a[1], b[1]);
  out[2] = Math.max(a[2], b[2]);
  return out;
}
function round(out, a) {
  out[0] = round$1(a[0]);
  out[1] = round$1(a[1]);
  out[2] = round$1(a[2]);
  return out;
}
function scale$2(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  return out;
}
function scaleAndAdd(out, a, b, scale5) {
  out[0] = a[0] + b[0] * scale5;
  out[1] = a[1] + b[1] * scale5;
  out[2] = a[2] + b[2] * scale5;
  return out;
}
function distance(a, b) {
  const x = b[0] - a[0];
  const y = b[1] - a[1];
  const z = b[2] - a[2];
  return Math.sqrt(x * x + y * y + z * z);
}
function squaredDistance(a, b) {
  const x = b[0] - a[0];
  const y = b[1] - a[1];
  const z = b[2] - a[2];
  return x * x + y * y + z * z;
}
function squaredLength(a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  return x * x + y * y + z * z;
}
function negate$2(out, a) {
  out[0] = -a[0];
  out[1] = -a[1];
  out[2] = -a[2];
  return out;
}
function inverse(out, a) {
  out[0] = 1 / a[0];
  out[1] = 1 / a[1];
  out[2] = 1 / a[2];
  return out;
}
function normalize$6(out, a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  let len3 = x * x + y * y + z * z;
  if (len3 > 0) len3 = 1 / Math.sqrt(len3);
  out[0] = a[0] * len3;
  out[1] = a[1] * len3;
  out[2] = a[2] * len3;
  return out;
}
function dot$4(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross$2(out, a, b) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const bx = b[0];
  const by = b[1];
  const bz = b[2];
  out[0] = ay * bz - az * by;
  out[1] = az * bx - ax * bz;
  out[2] = ax * by - ay * bx;
  return out;
}
function perpendicular(out, a) {
  if (Math.abs(a[0]) > Math.abs(a[1])) {
    const invLen = 1 / Math.sqrt(a[0] * a[0] + a[2] * a[2]);
    out[0] = a[2] * invLen;
    out[1] = 0;
    out[2] = -a[0] * invLen;
  } else {
    const invLen = 1 / Math.sqrt(a[1] * a[1] + a[2] * a[2]);
    out[0] = 0;
    out[1] = a[2] * invLen;
    out[2] = -a[1] * invLen;
  }
  return out;
}
function lerp(out, a, b, t) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  out[0] = ax + t * (b[0] - ax);
  out[1] = ay + t * (b[1] - ay);
  out[2] = az + t * (b[2] - az);
  return out;
}
function slerp$1(out, a, b, t) {
  const angle3 = Math.acos(Math.min(Math.max(dot$4(a, b), -1), 1));
  const sinTotal = Math.sin(angle3);
  const ratioA = Math.sin((1 - t) * angle3) / sinTotal;
  const ratioB = Math.sin(t * angle3) / sinTotal;
  out[0] = ratioA * a[0] + ratioB * b[0];
  out[1] = ratioA * a[1] + ratioB * b[1];
  out[2] = ratioA * a[2] + ratioB * b[2];
  return out;
}
function hermite(out, a, b, c, d2, t) {
  const factorTimes2 = t * t;
  const factor1 = factorTimes2 * (2 * t - 3) + 1;
  const factor2 = factorTimes2 * (t - 2) + t;
  const factor3 = factorTimes2 * (t - 1);
  const factor4 = factorTimes2 * (3 - 2 * t);
  out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d2[0] * factor4;
  out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d2[1] * factor4;
  out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d2[2] * factor4;
  return out;
}
function bezier(out, a, b, c, d2, t) {
  const inverseFactor = 1 - t;
  const inverseFactorTimesTwo = inverseFactor * inverseFactor;
  const factorTimes2 = t * t;
  const factor1 = inverseFactorTimesTwo * inverseFactor;
  const factor2 = 3 * t * inverseFactorTimesTwo;
  const factor3 = 3 * factorTimes2 * inverseFactor;
  const factor4 = factorTimes2 * t;
  out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d2[0] * factor4;
  out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d2[1] * factor4;
  out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d2[2] * factor4;
  return out;
}
function transformMat4$2(out, a, m) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  let w = m[3] * x + m[7] * y + m[11] * z + m[15];
  w = w || 1;
  out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
  out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
  out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
  return out;
}
function transformMat3$1(out, a, m) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  out[0] = x * m[0] + y * m[3] + z * m[6];
  out[1] = x * m[1] + y * m[4] + z * m[7];
  out[2] = x * m[2] + y * m[5] + z * m[8];
  return out;
}
function transformQuat(out, a, q) {
  const qx = q[0];
  const qy = q[1];
  const qz = q[2];
  const qw = q[3];
  const x = a[0];
  const y = a[1];
  const z = a[2];
  let uvx = qy * z - qz * y;
  let uvy = qz * x - qx * z;
  let uvz = qx * y - qy * x;
  let uuvx = qy * uvz - qz * uvy;
  let uuvy = qz * uvx - qx * uvz;
  let uuvz = qx * uvy - qy * uvx;
  const w2 = qw * 2;
  uvx *= w2;
  uvy *= w2;
  uvz *= w2;
  uuvx *= 2;
  uuvy *= 2;
  uuvz *= 2;
  out[0] = x + uvx + uuvx;
  out[1] = y + uvy + uuvy;
  out[2] = z + uvz + uuvz;
  return out;
}
function rotateX$1$1(out, a, b, rad) {
  const p = [];
  const r = [];
  p[0] = a[0] - b[0];
  p[1] = a[1] - b[1];
  p[2] = a[2] - b[2];
  r[0] = p[0];
  r[1] = p[1] * Math.cos(rad) - p[2] * Math.sin(rad);
  r[2] = p[1] * Math.sin(rad) + p[2] * Math.cos(rad);
  out[0] = r[0] + b[0];
  out[1] = r[1] + b[1];
  out[2] = r[2] + b[2];
  return out;
}
function rotateY$1$1(out, a, b, rad) {
  const p = [];
  const r = [];
  p[0] = a[0] - b[0];
  p[1] = a[1] - b[1];
  p[2] = a[2] - b[2];
  r[0] = p[2] * Math.sin(rad) + p[0] * Math.cos(rad);
  r[1] = p[1];
  r[2] = p[2] * Math.cos(rad) - p[0] * Math.sin(rad);
  out[0] = r[0] + b[0];
  out[1] = r[1] + b[1];
  out[2] = r[2] + b[2];
  return out;
}
function rotateZ$1$1(out, a, b, rad) {
  const p = [];
  const r = [];
  p[0] = a[0] - b[0];
  p[1] = a[1] - b[1];
  p[2] = a[2] - b[2];
  r[0] = p[0] * Math.cos(rad) - p[1] * Math.sin(rad);
  r[1] = p[0] * Math.sin(rad) + p[1] * Math.cos(rad);
  r[2] = p[2];
  out[0] = r[0] + b[0];
  out[1] = r[1] + b[1];
  out[2] = r[2] + b[2];
  return out;
}
function angle$1(a, b) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const bx = b[0];
  const by = b[1];
  const bz = b[2];
  const mag = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz));
  const cosine = mag && dot$4(a, b) / mag;
  return Math.acos(Math.min(Math.max(cosine, -1), 1));
}
function zero$2(out) {
  out[0] = 0;
  out[1] = 0;
  out[2] = 0;
  return out;
}
function str$2(a) {
  return `vec3(${a[0]}, ${a[1]}, ${a[2]})`;
}
function exactEquals$2$1(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}
function equals$2$1(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  return Math.abs(a0 - b0) <= 1e-6 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= 1e-6 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= 1e-6 * Math.max(1, Math.abs(a2), Math.abs(b2));
}
function finite(a) {
  return Number.isFinite(a[0]) && Number.isFinite(a[1]) && Number.isFinite(a[2]);
}
function isScaleInsideOut(scale5) {
  const mask = (scale5[0] < 0 ? 1 : 0) | (scale5[1] < 0 ? 2 : 0) | (scale5[2] < 0 ? 4 : 0);
  let count = 0;
  let m = mask;
  while (m) {
    count += m & 1;
    m >>= 1;
  }
  return (count & 1) !== 0;
}
var sub$2 = subtract$2;
var mul$2 = multiply$2;
var div$2 = divide;
var dist = distance;
var sqrDist = squaredDistance;
var len = length$4;
var sqrLen = squaredLength;
var mat4_exports = /* @__PURE__ */ __exportAll({
  add: () => add$1$1,
  adjoint: () => adjoint$1,
  clone: () => clone$1$2,
  copy: () => copy$1$2,
  create: () => create$1$1,
  crossProductMatrix: () => crossProductMatrix,
  decompose: () => decompose,
  determinant: () => determinant$1,
  equals: () => equals$1$2,
  exactEquals: () => exactEquals$1$1,
  frob: () => frob$1,
  fromQuat: () => fromQuat$1,
  fromQuat2: () => fromQuat2,
  fromRotation: () => fromRotation$1,
  fromRotationTranslation: () => fromRotationTranslation,
  fromRotationTranslationScale: () => fromRotationTranslationScale,
  fromRotationTranslationScaleOrigin: () => fromRotationTranslationScaleOrigin,
  fromScaling: () => fromScaling$1,
  fromTranslation: () => fromTranslation$1,
  fromValues: () => fromValues$1$1,
  fromXRotation: () => fromXRotation,
  fromYRotation: () => fromYRotation,
  fromZRotation: () => fromZRotation,
  frustumNO: () => frustumNO,
  frustumZO: () => frustumZO,
  getRotation: () => getRotation,
  getScaling: () => getScaling,
  getTranslation: () => getTranslation,
  identity: () => identity$1,
  invert: () => invert$1,
  invert3x3: () => invert3x3,
  lookAt: () => lookAt,
  mul: () => mul$1,
  multiply: () => multiply$1,
  multiply3x3: () => multiply3x3,
  multiply3x3RightTransposed: () => multiply3x3RightTransposed,
  multiply3x3TransposedVec: () => multiply3x3TransposedVec,
  multiply3x3Vec: () => multiply3x3Vec,
  multiplyScalar: () => multiplyScalar$1,
  multiplyScalarAndAdd: () => multiplyScalarAndAdd$1,
  orthoNO: () => orthoNO,
  orthoZO: () => orthoZO,
  perspectiveFromFieldOfViewNO: () => perspectiveFromFieldOfViewNO,
  perspectiveFromFieldOfViewZO: () => perspectiveFromFieldOfViewZO,
  perspectiveNO: () => perspectiveNO,
  perspectiveZO: () => perspectiveZO,
  rotate: () => rotate$1,
  rotateX: () => rotateX,
  rotateY: () => rotateY,
  rotateZ: () => rotateZ,
  scale: () => scale$1$1,
  set: () => set$1$2,
  str: () => str$1,
  sub: () => sub$1$1,
  subtract: () => subtract$1,
  targetTo: () => targetTo,
  translate: () => translate$1,
  transpose: () => transpose$1,
  zero: () => zero$1$1
});
function create$1$1() {
  return [
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1
  ];
}
function clone$1$2(a) {
  const out = create$1$1();
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  out[9] = a[9];
  out[10] = a[10];
  out[11] = a[11];
  out[12] = a[12];
  out[13] = a[13];
  out[14] = a[14];
  out[15] = a[15];
  return out;
}
function copy$1$2(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  out[9] = a[9];
  out[10] = a[10];
  out[11] = a[11];
  out[12] = a[12];
  out[13] = a[13];
  out[14] = a[14];
  out[15] = a[15];
  return out;
}
function fromValues$1$1(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
  const out = create$1$1();
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m03;
  out[4] = m10;
  out[5] = m11;
  out[6] = m12;
  out[7] = m13;
  out[8] = m20;
  out[9] = m21;
  out[10] = m22;
  out[11] = m23;
  out[12] = m30;
  out[13] = m31;
  out[14] = m32;
  out[15] = m33;
  return out;
}
function set$1$2(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m03;
  out[4] = m10;
  out[5] = m11;
  out[6] = m12;
  out[7] = m13;
  out[8] = m20;
  out[9] = m21;
  out[10] = m22;
  out[11] = m23;
  out[12] = m30;
  out[13] = m31;
  out[14] = m32;
  out[15] = m33;
  return out;
}
function identity$1(out) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 1;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 1;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function zero$1$1(out) {
  out[0] = 0;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 0;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 0;
  return out;
}
function transpose$1(out, a) {
  if (out === a) {
    const a01 = a[1];
    const a02 = a[2];
    const a03 = a[3];
    const a12 = a[6];
    const a13 = a[7];
    const a23 = a[11];
    out[1] = a[4];
    out[2] = a[8];
    out[3] = a[12];
    out[4] = a01;
    out[6] = a[9];
    out[7] = a[13];
    out[8] = a02;
    out[9] = a12;
    out[11] = a[14];
    out[12] = a03;
    out[13] = a13;
    out[14] = a23;
  } else {
    out[0] = a[0];
    out[1] = a[4];
    out[2] = a[8];
    out[3] = a[12];
    out[4] = a[1];
    out[5] = a[5];
    out[6] = a[9];
    out[7] = a[13];
    out[8] = a[2];
    out[9] = a[6];
    out[10] = a[10];
    out[11] = a[14];
    out[12] = a[3];
    out[13] = a[7];
    out[14] = a[11];
    out[15] = a[15];
  }
  return out;
}
function invert$1(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  const b00 = a00 * a11 - a01 * a10;
  const b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11;
  const b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30;
  const b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31;
  const b11 = a22 * a33 - a23 * a32;
  let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  if (!det) return null;
  det = 1 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
  out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
  out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
  out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
  out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
  out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
  out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
  return out;
}
function invert3x3(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const b01 = a22 * a11 - a12 * a21;
  const b11 = -a22 * a10 + a12 * a20;
  const b21 = a21 * a10 - a11 * a20;
  let det = a00 * b01 + a01 * b11 + a02 * b21;
  if (!det) return null;
  det = 1 / det;
  out[0] = b01 * det;
  out[1] = (-a22 * a01 + a02 * a21) * det;
  out[2] = (a12 * a01 - a02 * a11) * det;
  out[3] = 0;
  out[4] = b11 * det;
  out[5] = (a22 * a00 - a02 * a20) * det;
  out[6] = (-a12 * a00 + a02 * a10) * det;
  out[7] = 0;
  out[8] = b21 * det;
  out[9] = (-a21 * a00 + a01 * a20) * det;
  out[10] = (a11 * a00 - a01 * a10) * det;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function adjoint$1(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  const b00 = a00 * a11 - a01 * a10;
  const b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11;
  const b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30;
  const b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31;
  const b11 = a22 * a33 - a23 * a32;
  out[0] = a11 * b11 - a12 * b10 + a13 * b09;
  out[1] = a02 * b10 - a01 * b11 - a03 * b09;
  out[2] = a31 * b05 - a32 * b04 + a33 * b03;
  out[3] = a22 * b04 - a21 * b05 - a23 * b03;
  out[4] = a12 * b08 - a10 * b11 - a13 * b07;
  out[5] = a00 * b11 - a02 * b08 + a03 * b07;
  out[6] = a32 * b02 - a30 * b05 - a33 * b01;
  out[7] = a20 * b05 - a22 * b02 + a23 * b01;
  out[8] = a10 * b10 - a11 * b08 + a13 * b06;
  out[9] = a01 * b08 - a00 * b10 - a03 * b06;
  out[10] = a30 * b04 - a31 * b02 + a33 * b00;
  out[11] = a21 * b02 - a20 * b04 - a23 * b00;
  out[12] = a11 * b07 - a10 * b09 - a12 * b06;
  out[13] = a00 * b09 - a01 * b07 + a02 * b06;
  out[14] = a31 * b01 - a30 * b03 - a32 * b00;
  out[15] = a20 * b03 - a21 * b01 + a22 * b00;
  return out;
}
function determinant$1(a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  const b0 = a00 * a11 - a01 * a10;
  const b1 = a00 * a12 - a02 * a10;
  const b2 = a01 * a12 - a02 * a11;
  const b3 = a20 * a31 - a21 * a30;
  const b4 = a20 * a32 - a22 * a30;
  const b5 = a21 * a32 - a22 * a31;
  const b6 = a00 * b5 - a01 * b4 + a02 * b3;
  const b7 = a10 * b5 - a11 * b4 + a12 * b3;
  const b8 = a20 * b2 - a21 * b1 + a22 * b0;
  const b9 = a30 * b2 - a31 * b1 + a32 * b0;
  return a13 * b6 - a03 * b7 + a33 * b8 - a23 * b9;
}
function multiply$1(out, a, b) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  let b0 = b[0];
  let b1 = b[1];
  let b2 = b[2];
  let b3 = b[3];
  out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[4];
  b1 = b[5];
  b2 = b[6];
  b3 = b[7];
  out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[8];
  b1 = b[9];
  b2 = b[10];
  b3 = b[11];
  out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[12];
  b1 = b[13];
  b2 = b[14];
  b3 = b[15];
  out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  return out;
}
function multiply3x3(out, a, b) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  let b0 = b[0];
  let b1 = b[1];
  let b2 = b[2];
  out[0] = b0 * a00 + b1 * a10 + b2 * a20;
  out[1] = b0 * a01 + b1 * a11 + b2 * a21;
  out[2] = b0 * a02 + b1 * a12 + b2 * a22;
  out[3] = 0;
  b0 = b[4];
  b1 = b[5];
  b2 = b[6];
  out[4] = b0 * a00 + b1 * a10 + b2 * a20;
  out[5] = b0 * a01 + b1 * a11 + b2 * a21;
  out[6] = b0 * a02 + b1 * a12 + b2 * a22;
  out[7] = 0;
  b0 = b[8];
  b1 = b[9];
  b2 = b[10];
  out[8] = b0 * a00 + b1 * a10 + b2 * a20;
  out[9] = b0 * a01 + b1 * a11 + b2 * a21;
  out[10] = b0 * a02 + b1 * a12 + b2 * a22;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function multiply3x3RightTransposed(out, a, b) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  let bt0 = b[0];
  let bt1 = b[4];
  let bt2 = b[8];
  out[0] = bt0 * a00 + bt1 * a10 + bt2 * a20;
  out[1] = bt0 * a01 + bt1 * a11 + bt2 * a21;
  out[2] = bt0 * a02 + bt1 * a12 + bt2 * a22;
  out[3] = 0;
  bt0 = b[1];
  bt1 = b[5];
  bt2 = b[9];
  out[4] = bt0 * a00 + bt1 * a10 + bt2 * a20;
  out[5] = bt0 * a01 + bt1 * a11 + bt2 * a21;
  out[6] = bt0 * a02 + bt1 * a12 + bt2 * a22;
  out[7] = 0;
  bt0 = b[2];
  bt1 = b[6];
  bt2 = b[10];
  out[8] = bt0 * a00 + bt1 * a10 + bt2 * a20;
  out[9] = bt0 * a01 + bt1 * a11 + bt2 * a21;
  out[10] = bt0 * a02 + bt1 * a12 + bt2 * a22;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function multiply3x3TransposedVec(out, mat, vec) {
  const x = vec[0];
  const y = vec[1];
  const z = vec[2];
  out[0] = mat[0] * x + mat[1] * y + mat[2] * z;
  out[1] = mat[4] * x + mat[5] * y + mat[6] * z;
  out[2] = mat[8] * x + mat[9] * y + mat[10] * z;
  return out;
}
function multiply3x3Vec(out, mat, vec) {
  const x = vec[0];
  const y = vec[1];
  const z = vec[2];
  out[0] = mat[0] * x + mat[4] * y + mat[8] * z;
  out[1] = mat[1] * x + mat[5] * y + mat[9] * z;
  out[2] = mat[2] * x + mat[6] * y + mat[10] * z;
  return out;
}
function crossProductMatrix(out, v) {
  const x = v[0];
  const y = v[1];
  const z = v[2];
  return set$1$2(out, 0, z, -y, 0, -z, 0, x, 0, y, -x, 0, 0, 0, 0, 0, 1);
}
function translate$1(out, a, v) {
  const x = v[0];
  const y = v[1];
  const z = v[2];
  let a00;
  let a01;
  let a02;
  let a03;
  let a10;
  let a11;
  let a12;
  let a13;
  let a20;
  let a21;
  let a22;
  let a23;
  if (a === out) {
    out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
    out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
    out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
    out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
  } else {
    a00 = a[0];
    a01 = a[1];
    a02 = a[2];
    a03 = a[3];
    a10 = a[4];
    a11 = a[5];
    a12 = a[6];
    a13 = a[7];
    a20 = a[8];
    a21 = a[9];
    a22 = a[10];
    a23 = a[11];
    out[0] = a00;
    out[1] = a01;
    out[2] = a02;
    out[3] = a03;
    out[4] = a10;
    out[5] = a11;
    out[6] = a12;
    out[7] = a13;
    out[8] = a20;
    out[9] = a21;
    out[10] = a22;
    out[11] = a23;
    out[12] = a00 * x + a10 * y + a20 * z + a[12];
    out[13] = a01 * x + a11 * y + a21 * z + a[13];
    out[14] = a02 * x + a12 * y + a22 * z + a[14];
    out[15] = a03 * x + a13 * y + a23 * z + a[15];
  }
  return out;
}
function scale$1$1(out, a, v) {
  const x = v[0];
  const y = v[1];
  const z = v[2];
  out[0] = a[0] * x;
  out[1] = a[1] * x;
  out[2] = a[2] * x;
  out[3] = a[3] * x;
  out[4] = a[4] * y;
  out[5] = a[5] * y;
  out[6] = a[6] * y;
  out[7] = a[7] * y;
  out[8] = a[8] * z;
  out[9] = a[9] * z;
  out[10] = a[10] * z;
  out[11] = a[11] * z;
  out[12] = a[12];
  out[13] = a[13];
  out[14] = a[14];
  out[15] = a[15];
  return out;
}
function rotate$1(out, a, rad, axis) {
  let x = axis[0];
  let y = axis[1];
  let z = axis[2];
  let len3 = Math.sqrt(x * x + y * y + z * z);
  if (len3 < 1e-6) return null;
  len3 = 1 / len3;
  x *= len3;
  y *= len3;
  z *= len3;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const t = 1 - c;
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const b00 = x * x * t + c;
  const b01 = y * x * t + z * s;
  const b02 = z * x * t - y * s;
  const b10 = x * y * t - z * s;
  const b11 = y * y * t + c;
  const b12 = z * y * t + x * s;
  const b20 = x * z * t + y * s;
  const b21 = y * z * t - x * s;
  const b22 = z * z * t + c;
  out[0] = a00 * b00 + a10 * b01 + a20 * b02;
  out[1] = a01 * b00 + a11 * b01 + a21 * b02;
  out[2] = a02 * b00 + a12 * b01 + a22 * b02;
  out[3] = a03 * b00 + a13 * b01 + a23 * b02;
  out[4] = a00 * b10 + a10 * b11 + a20 * b12;
  out[5] = a01 * b10 + a11 * b11 + a21 * b12;
  out[6] = a02 * b10 + a12 * b11 + a22 * b12;
  out[7] = a03 * b10 + a13 * b11 + a23 * b12;
  out[8] = a00 * b20 + a10 * b21 + a20 * b22;
  out[9] = a01 * b20 + a11 * b21 + a21 * b22;
  out[10] = a02 * b20 + a12 * b21 + a22 * b22;
  out[11] = a03 * b20 + a13 * b21 + a23 * b22;
  if (a !== out) {
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  return out;
}
function rotateX(out, a, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  if (a !== out) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  out[4] = a10 * c + a20 * s;
  out[5] = a11 * c + a21 * s;
  out[6] = a12 * c + a22 * s;
  out[7] = a13 * c + a23 * s;
  out[8] = a20 * c - a10 * s;
  out[9] = a21 * c - a11 * s;
  out[10] = a22 * c - a12 * s;
  out[11] = a23 * c - a13 * s;
  return out;
}
function rotateY(out, a, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  if (a !== out) {
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  out[0] = a00 * c - a20 * s;
  out[1] = a01 * c - a21 * s;
  out[2] = a02 * c - a22 * s;
  out[3] = a03 * c - a23 * s;
  out[8] = a00 * s + a20 * c;
  out[9] = a01 * s + a21 * c;
  out[10] = a02 * s + a22 * c;
  out[11] = a03 * s + a23 * c;
  return out;
}
function rotateZ(out, a, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  if (a !== out) {
    out[8] = a[8];
    out[9] = a[9];
    out[10] = a[10];
    out[11] = a[11];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  out[0] = a00 * c + a10 * s;
  out[1] = a01 * c + a11 * s;
  out[2] = a02 * c + a12 * s;
  out[3] = a03 * c + a13 * s;
  out[4] = a10 * c - a00 * s;
  out[5] = a11 * c - a01 * s;
  out[6] = a12 * c - a02 * s;
  out[7] = a13 * c - a03 * s;
  return out;
}
function fromTranslation$1(out, v) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 1;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 1;
  out[11] = 0;
  out[12] = v[0];
  out[13] = v[1];
  out[14] = v[2];
  out[15] = 1;
  return out;
}
function fromScaling$1(out, v) {
  out[0] = v[0];
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = v[1];
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = v[2];
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromRotation$1(out, rad, axis) {
  let x = axis[0];
  let y = axis[1];
  let z = axis[2];
  let len3 = Math.sqrt(x * x + y * y + z * z);
  if (len3 < 1e-6) return null;
  len3 = 1 / len3;
  x *= len3;
  y *= len3;
  z *= len3;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const t = 1 - c;
  out[0] = x * x * t + c;
  out[1] = y * x * t + z * s;
  out[2] = z * x * t - y * s;
  out[3] = 0;
  out[4] = x * y * t - z * s;
  out[5] = y * y * t + c;
  out[6] = z * y * t + x * s;
  out[7] = 0;
  out[8] = x * z * t + y * s;
  out[9] = y * z * t - x * s;
  out[10] = z * z * t + c;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromXRotation(out, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = c;
  out[6] = s;
  out[7] = 0;
  out[8] = 0;
  out[9] = -s;
  out[10] = c;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromYRotation(out, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = c;
  out[1] = 0;
  out[2] = -s;
  out[3] = 0;
  out[4] = 0;
  out[5] = 1;
  out[6] = 0;
  out[7] = 0;
  out[8] = s;
  out[9] = 0;
  out[10] = c;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromZRotation(out, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = c;
  out[1] = s;
  out[2] = 0;
  out[3] = 0;
  out[4] = -s;
  out[5] = c;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 1;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromRotationTranslation(out, q, v) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const xy = x * y2;
  const xz = x * z2;
  const yy = y * y2;
  const yz = y * z2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  out[0] = 1 - (yy + zz);
  out[1] = xy + wz;
  out[2] = xz - wy;
  out[3] = 0;
  out[4] = xy - wz;
  out[5] = 1 - (xx + zz);
  out[6] = yz + wx;
  out[7] = 0;
  out[8] = xz + wy;
  out[9] = yz - wx;
  out[10] = 1 - (xx + yy);
  out[11] = 0;
  out[12] = v[0];
  out[13] = v[1];
  out[14] = v[2];
  out[15] = 1;
  return out;
}
function fromQuat2(out, a) {
  const translation = [
    0,
    0,
    0
  ];
  const bx = -a[0];
  const by = -a[1];
  const bz = -a[2];
  const bw = a[3];
  const ax = a[4];
  const ay = a[5];
  const az = a[6];
  const aw = a[7];
  const magnitude = bx * bx + by * by + bz * bz + bw * bw;
  if (magnitude > 0) {
    translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2 / magnitude;
    translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2 / magnitude;
    translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2 / magnitude;
  } else {
    translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
    translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
    translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
  }
  fromRotationTranslation(out, a, translation);
  return out;
}
function getTranslation(out, mat) {
  out[0] = mat[12];
  out[1] = mat[13];
  out[2] = mat[14];
  return out;
}
function getScaling(out, mat) {
  const m11 = mat[0];
  const m12 = mat[1];
  const m13 = mat[2];
  const m21 = mat[4];
  const m22 = mat[5];
  const m23 = mat[6];
  const m31 = mat[8];
  const m32 = mat[9];
  const m33 = mat[10];
  out[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
  out[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
  out[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
  return out;
}
function getRotation(out, mat) {
  const scaling = [
    0,
    0,
    0
  ];
  getScaling(scaling, mat);
  const is1 = 1 / scaling[0];
  const is2 = 1 / scaling[1];
  const is3 = 1 / scaling[2];
  const sm11 = mat[0] * is1;
  const sm12 = mat[1] * is2;
  const sm13 = mat[2] * is3;
  const sm21 = mat[4] * is1;
  const sm22 = mat[5] * is2;
  const sm23 = mat[6] * is3;
  const sm31 = mat[8] * is1;
  const sm32 = mat[9] * is2;
  const sm33 = mat[10] * is3;
  const trace = sm11 + sm22 + sm33;
  let S = 0;
  if (trace > 0) {
    S = Math.sqrt(trace + 1) * 2;
    out[3] = 0.25 * S;
    out[0] = (sm23 - sm32) / S;
    out[1] = (sm31 - sm13) / S;
    out[2] = (sm12 - sm21) / S;
  } else if (sm11 > sm22 && sm11 > sm33) {
    S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
    out[3] = (sm23 - sm32) / S;
    out[0] = 0.25 * S;
    out[1] = (sm12 + sm21) / S;
    out[2] = (sm31 + sm13) / S;
  } else if (sm22 > sm33) {
    S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
    out[3] = (sm31 - sm13) / S;
    out[0] = (sm12 + sm21) / S;
    out[1] = 0.25 * S;
    out[2] = (sm23 + sm32) / S;
  } else {
    S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
    out[3] = (sm12 - sm21) / S;
    out[0] = (sm31 + sm13) / S;
    out[1] = (sm23 + sm32) / S;
    out[2] = 0.25 * S;
  }
  return out;
}
function decompose(out_r, out_t, out_s, mat) {
  out_t[0] = mat[12];
  out_t[1] = mat[13];
  out_t[2] = mat[14];
  const m11 = mat[0];
  const m12 = mat[1];
  const m13 = mat[2];
  const m21 = mat[4];
  const m22 = mat[5];
  const m23 = mat[6];
  const m31 = mat[8];
  const m32 = mat[9];
  const m33 = mat[10];
  out_s[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
  out_s[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
  out_s[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
  const is1 = 1 / out_s[0];
  const is2 = 1 / out_s[1];
  const is3 = 1 / out_s[2];
  const sm11 = m11 * is1;
  const sm12 = m12 * is2;
  const sm13 = m13 * is3;
  const sm21 = m21 * is1;
  const sm22 = m22 * is2;
  const sm23 = m23 * is3;
  const sm31 = m31 * is1;
  const sm32 = m32 * is2;
  const sm33 = m33 * is3;
  const trace = sm11 + sm22 + sm33;
  let S = 0;
  if (trace > 0) {
    S = Math.sqrt(trace + 1) * 2;
    out_r[3] = 0.25 * S;
    out_r[0] = (sm23 - sm32) / S;
    out_r[1] = (sm31 - sm13) / S;
    out_r[2] = (sm12 - sm21) / S;
  } else if (sm11 > sm22 && sm11 > sm33) {
    S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
    out_r[3] = (sm23 - sm32) / S;
    out_r[0] = 0.25 * S;
    out_r[1] = (sm12 + sm21) / S;
    out_r[2] = (sm31 + sm13) / S;
  } else if (sm22 > sm33) {
    S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
    out_r[3] = (sm31 - sm13) / S;
    out_r[0] = (sm12 + sm21) / S;
    out_r[1] = 0.25 * S;
    out_r[2] = (sm23 + sm32) / S;
  } else {
    S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
    out_r[3] = (sm12 - sm21) / S;
    out_r[0] = (sm31 + sm13) / S;
    out_r[1] = (sm23 + sm32) / S;
    out_r[2] = 0.25 * S;
  }
  return out_r;
}
function fromRotationTranslationScale(out, q, v, s) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const xy = x * y2;
  const xz = x * z2;
  const yy = y * y2;
  const yz = y * z2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  const sx = s[0];
  const sy = s[1];
  const sz = s[2];
  out[0] = (1 - (yy + zz)) * sx;
  out[1] = (xy + wz) * sx;
  out[2] = (xz - wy) * sx;
  out[3] = 0;
  out[4] = (xy - wz) * sy;
  out[5] = (1 - (xx + zz)) * sy;
  out[6] = (yz + wx) * sy;
  out[7] = 0;
  out[8] = (xz + wy) * sz;
  out[9] = (yz - wx) * sz;
  out[10] = (1 - (xx + yy)) * sz;
  out[11] = 0;
  out[12] = v[0];
  out[13] = v[1];
  out[14] = v[2];
  out[15] = 1;
  return out;
}
function fromRotationTranslationScaleOrigin(out, q, v, s, o) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const xy = x * y2;
  const xz = x * z2;
  const yy = y * y2;
  const yz = y * z2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  const sx = s[0];
  const sy = s[1];
  const sz = s[2];
  const ox = o[0];
  const oy = o[1];
  const oz = o[2];
  const out0 = (1 - (yy + zz)) * sx;
  const out1 = (xy + wz) * sx;
  const out2 = (xz - wy) * sx;
  const out4 = (xy - wz) * sy;
  const out5 = (1 - (xx + zz)) * sy;
  const out6 = (yz + wx) * sy;
  const out8 = (xz + wy) * sz;
  const out9 = (yz - wx) * sz;
  const out10 = (1 - (xx + yy)) * sz;
  out[0] = out0;
  out[1] = out1;
  out[2] = out2;
  out[3] = 0;
  out[4] = out4;
  out[5] = out5;
  out[6] = out6;
  out[7] = 0;
  out[8] = out8;
  out[9] = out9;
  out[10] = out10;
  out[11] = 0;
  out[12] = v[0] + ox - (out0 * ox + out4 * oy + out8 * oz);
  out[13] = v[1] + oy - (out1 * ox + out5 * oy + out9 * oz);
  out[14] = v[2] + oz - (out2 * ox + out6 * oy + out10 * oz);
  out[15] = 1;
  return out;
}
function fromQuat$1(out, q) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const yx = y * x2;
  const yy = y * y2;
  const zx = z * x2;
  const zy = z * y2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  out[0] = 1 - yy - zz;
  out[1] = yx + wz;
  out[2] = zx - wy;
  out[3] = 0;
  out[4] = yx - wz;
  out[5] = 1 - xx - zz;
  out[6] = zy + wx;
  out[7] = 0;
  out[8] = zx + wy;
  out[9] = zy - wx;
  out[10] = 1 - xx - yy;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function frustumNO(out, left, right, bottom, top, near, far) {
  const rl = 1 / (right - left);
  const tb = 1 / (top - bottom);
  const nf = 1 / (near - far);
  out[0] = near * 2 * rl;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = near * 2 * tb;
  out[6] = 0;
  out[7] = 0;
  out[8] = (right + left) * rl;
  out[9] = (top + bottom) * tb;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = far * near * 2 * nf;
  out[15] = 0;
  return out;
}
function frustumZO(out, left, right, bottom, top, near, far) {
  const rl = 1 / (right - left);
  const tb = 1 / (top - bottom);
  const nf = 1 / (near - far);
  out[0] = near * 2 * rl;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = near * 2 * tb;
  out[6] = 0;
  out[7] = 0;
  out[8] = (right + left) * rl;
  out[9] = (top + bottom) * tb;
  out[10] = far * nf;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = far * near * nf;
  out[15] = 0;
  return out;
}
function perspectiveNO(out, fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[15] = 0;
  if (far != null && far !== Number.POSITIVE_INFINITY) {
    const nf = 1 / (near - far);
    out[10] = (far + near) * nf;
    out[14] = 2 * far * near * nf;
  } else {
    out[10] = -1;
    out[14] = -2 * near;
  }
  return out;
}
function perspectiveZO(out, fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[15] = 0;
  if (far != null && far !== Number.POSITIVE_INFINITY) {
    const nf = 1 / (near - far);
    out[10] = far * nf;
    out[14] = far * near * nf;
  } else {
    out[10] = -1;
    out[14] = -near;
  }
  return out;
}
function perspectiveFromFieldOfViewNO(out, fov, near, far) {
  const upTan = Math.tan(fov.upDegrees * Math.PI / 180);
  const downTan = Math.tan(fov.downDegrees * Math.PI / 180);
  const leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
  const rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
  const xScale = 2 / (leftTan + rightTan);
  const yScale = 2 / (upTan + downTan);
  const nf = 1 / (near - far);
  out[0] = xScale;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = yScale;
  out[6] = 0;
  out[7] = 0;
  out[8] = -((leftTan - rightTan) * xScale * 0.5);
  out[9] = (upTan - downTan) * yScale * 0.5;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = 2 * far * near * nf;
  out[15] = 0;
  return out;
}
function perspectiveFromFieldOfViewZO(out, fov, near, far) {
  const upTan = Math.tan(fov.upDegrees * Math.PI / 180);
  const downTan = Math.tan(fov.downDegrees * Math.PI / 180);
  const leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
  const rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
  const xScale = 2 / (leftTan + rightTan);
  const yScale = 2 / (upTan + downTan);
  out[0] = xScale;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = yScale;
  out[6] = 0;
  out[7] = 0;
  out[8] = -((leftTan - rightTan) * xScale * 0.5);
  out[9] = (upTan - downTan) * yScale * 0.5;
  out[10] = far / (near - far);
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = far * near / (near - far);
  out[15] = 0;
  return out;
}
function orthoNO(out, left, right, bottom, top, near, far) {
  const lr = 1 / (left - right);
  const bt = 1 / (bottom - top);
  const nf = 1 / (near - far);
  out[0] = -2 * lr;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = -2 * bt;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 2 * nf;
  out[11] = 0;
  out[12] = (left + right) * lr;
  out[13] = (top + bottom) * bt;
  out[14] = (far + near) * nf;
  out[15] = 1;
  return out;
}
function orthoZO(out, left, right, bottom, top, near, far) {
  const lr = 1 / (left - right);
  const bt = 1 / (bottom - top);
  const nf = 1 / (near - far);
  out[0] = -2 * lr;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = -2 * bt;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = nf;
  out[11] = 0;
  out[12] = (left + right) * lr;
  out[13] = (top + bottom) * bt;
  out[14] = near * nf;
  out[15] = 1;
  return out;
}
function lookAt(out, eye, center3, up) {
  let x0;
  let x1;
  let x2;
  let y0;
  let y1;
  let y2;
  let z0;
  let z1;
  let z2;
  let len3;
  const eyex = eye[0];
  const eyey = eye[1];
  const eyez = eye[2];
  const upx = up[0];
  const upy = up[1];
  const upz = up[2];
  const centerx = center3[0];
  const centery = center3[1];
  const centerz = center3[2];
  if (Math.abs(eyex - centerx) < 1e-6 && Math.abs(eyey - centery) < 1e-6 && Math.abs(eyez - centerz) < 1e-6) return identity$1(out);
  z0 = eyex - centerx;
  z1 = eyey - centery;
  z2 = eyez - centerz;
  len3 = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
  z0 *= len3;
  z1 *= len3;
  z2 *= len3;
  x0 = upy * z2 - upz * z1;
  x1 = upz * z0 - upx * z2;
  x2 = upx * z1 - upy * z0;
  len3 = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
  if (!len3) {
    x0 = 0;
    x1 = 0;
    x2 = 0;
  } else {
    len3 = 1 / len3;
    x0 *= len3;
    x1 *= len3;
    x2 *= len3;
  }
  y0 = z1 * x2 - z2 * x1;
  y1 = z2 * x0 - z0 * x2;
  y2 = z0 * x1 - z1 * x0;
  len3 = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
  if (!len3) {
    y0 = 0;
    y1 = 0;
    y2 = 0;
  } else {
    len3 = 1 / len3;
    y0 *= len3;
    y1 *= len3;
    y2 *= len3;
  }
  out[0] = x0;
  out[1] = y0;
  out[2] = z0;
  out[3] = 0;
  out[4] = x1;
  out[5] = y1;
  out[6] = z1;
  out[7] = 0;
  out[8] = x2;
  out[9] = y2;
  out[10] = z2;
  out[11] = 0;
  out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
  out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
  out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
  out[15] = 1;
  return out;
}
function targetTo(out, eye, target, up) {
  const eyex = eye[0];
  const eyey = eye[1];
  const eyez = eye[2];
  const upx = up[0];
  const upy = up[1];
  const upz = up[2];
  let z0 = eyex - target[0];
  let z1 = eyey - target[1];
  let z2 = eyez - target[2];
  let len3 = z0 * z0 + z1 * z1 + z2 * z2;
  if (len3 > 0) {
    len3 = 1 / Math.sqrt(len3);
    z0 *= len3;
    z1 *= len3;
    z2 *= len3;
  }
  let x0 = upy * z2 - upz * z1;
  let x1 = upz * z0 - upx * z2;
  let x2 = upx * z1 - upy * z0;
  len3 = x0 * x0 + x1 * x1 + x2 * x2;
  if (len3 > 0) {
    len3 = 1 / Math.sqrt(len3);
    x0 *= len3;
    x1 *= len3;
    x2 *= len3;
  }
  out[0] = x0;
  out[1] = x1;
  out[2] = x2;
  out[3] = 0;
  out[4] = z1 * x2 - z2 * x1;
  out[5] = z2 * x0 - z0 * x2;
  out[6] = z0 * x1 - z1 * x0;
  out[7] = 0;
  out[8] = z0;
  out[9] = z1;
  out[10] = z2;
  out[11] = 0;
  out[12] = eyex;
  out[13] = eyey;
  out[14] = eyez;
  out[15] = 1;
  return out;
}
function str$1(a) {
  return `mat4(${a[0]}, ${a[1]}, ${a[2]}, ${a[3]}, ${a[4]}, ${a[5]}, ${a[6]}, ${a[7]}, ${a[8]}, ${a[9]}, ${a[10]}, ${a[11]}, ${a[12]}, ${a[13]}, ${a[14]}, ${a[15]})`;
}
function frob$1(a) {
  return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8] + a[9] * a[9] + a[10] * a[10] + a[11] * a[11] + a[12] * a[12] + a[13] * a[13] + a[14] * a[14] + a[15] * a[15]);
}
function add$1$1(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  out[3] = a[3] + b[3];
  out[4] = a[4] + b[4];
  out[5] = a[5] + b[5];
  out[6] = a[6] + b[6];
  out[7] = a[7] + b[7];
  out[8] = a[8] + b[8];
  out[9] = a[9] + b[9];
  out[10] = a[10] + b[10];
  out[11] = a[11] + b[11];
  out[12] = a[12] + b[12];
  out[13] = a[13] + b[13];
  out[14] = a[14] + b[14];
  out[15] = a[15] + b[15];
  return out;
}
function subtract$1(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  out[3] = a[3] - b[3];
  out[4] = a[4] - b[4];
  out[5] = a[5] - b[5];
  out[6] = a[6] - b[6];
  out[7] = a[7] - b[7];
  out[8] = a[8] - b[8];
  out[9] = a[9] - b[9];
  out[10] = a[10] - b[10];
  out[11] = a[11] - b[11];
  out[12] = a[12] - b[12];
  out[13] = a[13] - b[13];
  out[14] = a[14] - b[14];
  out[15] = a[15] - b[15];
  return out;
}
function multiplyScalar$1(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  out[3] = a[3] * b;
  out[4] = a[4] * b;
  out[5] = a[5] * b;
  out[6] = a[6] * b;
  out[7] = a[7] * b;
  out[8] = a[8] * b;
  out[9] = a[9] * b;
  out[10] = a[10] * b;
  out[11] = a[11] * b;
  out[12] = a[12] * b;
  out[13] = a[13] * b;
  out[14] = a[14] * b;
  out[15] = a[15] * b;
  return out;
}
function multiplyScalarAndAdd$1(out, a, b, scale5) {
  out[0] = a[0] + b[0] * scale5;
  out[1] = a[1] + b[1] * scale5;
  out[2] = a[2] + b[2] * scale5;
  out[3] = a[3] + b[3] * scale5;
  out[4] = a[4] + b[4] * scale5;
  out[5] = a[5] + b[5] * scale5;
  out[6] = a[6] + b[6] * scale5;
  out[7] = a[7] + b[7] * scale5;
  out[8] = a[8] + b[8] * scale5;
  out[9] = a[9] + b[9] * scale5;
  out[10] = a[10] + b[10] * scale5;
  out[11] = a[11] + b[11] * scale5;
  out[12] = a[12] + b[12] * scale5;
  out[13] = a[13] + b[13] * scale5;
  out[14] = a[14] + b[14] * scale5;
  out[15] = a[15] + b[15] * scale5;
  return out;
}
function exactEquals$1$1(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7] && a[8] === b[8] && a[9] === b[9] && a[10] === b[10] && a[11] === b[11] && a[12] === b[12] && a[13] === b[13] && a[14] === b[14] && a[15] === b[15];
}
function equals$1$2(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const a3 = a[3];
  const a4 = a[4];
  const a5 = a[5];
  const a6 = a[6];
  const a7 = a[7];
  const a8 = a[8];
  const a9 = a[9];
  const a10 = a[10];
  const a11 = a[11];
  const a12 = a[12];
  const a13 = a[13];
  const a14 = a[14];
  const a15 = a[15];
  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  const b3 = b[3];
  const b4 = b[4];
  const b5 = b[5];
  const b6 = b[6];
  const b7 = b[7];
  const b8 = b[8];
  const b9 = b[9];
  const b10 = b[10];
  const b11 = b[11];
  const b12 = b[12];
  const b13 = b[13];
  const b14 = b[14];
  const b15 = b[15];
  return Math.abs(a0 - b0) <= 1e-6 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= 1e-6 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= 1e-6 * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= 1e-6 * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= 1e-6 * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= 1e-6 * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= 1e-6 * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= 1e-6 * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= 1e-6 * Math.max(1, Math.abs(a8), Math.abs(b8)) && Math.abs(a9 - b9) <= 1e-6 * Math.max(1, Math.abs(a9), Math.abs(b9)) && Math.abs(a10 - b10) <= 1e-6 * Math.max(1, Math.abs(a10), Math.abs(b10)) && Math.abs(a11 - b11) <= 1e-6 * Math.max(1, Math.abs(a11), Math.abs(b11)) && Math.abs(a12 - b12) <= 1e-6 * Math.max(1, Math.abs(a12), Math.abs(b12)) && Math.abs(a13 - b13) <= 1e-6 * Math.max(1, Math.abs(a13), Math.abs(b13)) && Math.abs(a14 - b14) <= 1e-6 * Math.max(1, Math.abs(a14), Math.abs(b14)) && Math.abs(a15 - b15) <= 1e-6 * Math.max(1, Math.abs(a15), Math.abs(b15));
}
var mul$1 = multiply$1;
var sub$1$1 = subtract$1;
var mat3_exports = /* @__PURE__ */ __exportAll({
  add: () => add$6,
  adjoint: () => adjoint,
  clone: () => clone$7,
  copy: () => copy$7,
  create: () => create$8,
  determinant: () => determinant,
  equals: () => equals$3,
  exactEquals: () => exactEquals$3,
  frob: () => frob,
  fromMat2d: () => fromMat2d,
  fromMat4: () => fromMat4,
  fromQuat: () => fromQuat$2,
  fromRotation: () => fromRotation,
  fromScaling: () => fromScaling,
  fromTranslation: () => fromTranslation,
  fromValues: () => fromValues$3,
  identity: () => identity,
  invert: () => invert,
  mul: () => mul$4,
  multiply: () => multiply$4,
  multiplyScalar: () => multiplyScalar$2,
  multiplyScalarAndAdd: () => multiplyScalarAndAdd,
  normalFromMat4: () => normalFromMat4,
  projection: () => projection,
  rotate: () => rotate,
  scale: () => scale$3,
  set: () => set$3,
  str: () => str$3,
  sub: () => sub$4,
  subtract: () => subtract,
  translate: () => translate,
  transpose: () => transpose$2,
  zero: () => zero
});
function create$8() {
  return [
    1,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    1
  ];
}
function fromMat4(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[4];
  out[4] = a[5];
  out[5] = a[6];
  out[6] = a[8];
  out[7] = a[9];
  out[8] = a[10];
  return out;
}
function clone$7(a) {
  const out = create$8();
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
function copy$7(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
function fromValues$3(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
  const out = create$8();
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m10;
  out[4] = m11;
  out[5] = m12;
  out[6] = m20;
  out[7] = m21;
  out[8] = m22;
  return out;
}
function set$3(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m10;
  out[4] = m11;
  out[5] = m12;
  out[6] = m20;
  out[7] = m21;
  out[8] = m22;
  return out;
}
function identity(out) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 1;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
  return out;
}
function zero(out) {
  out[0] = 0;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  return out;
}
function transpose$2(out, a) {
  if (out === a) {
    const a01 = a[1];
    const a02 = a[2];
    const a12 = a[5];
    out[1] = a[3];
    out[2] = a[6];
    out[3] = a01;
    out[5] = a[7];
    out[6] = a02;
    out[7] = a12;
  } else {
    out[0] = a[0];
    out[1] = a[3];
    out[2] = a[6];
    out[3] = a[1];
    out[4] = a[4];
    out[5] = a[7];
    out[6] = a[2];
    out[7] = a[5];
    out[8] = a[8];
  }
  return out;
}
function invert(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[3];
  const a11 = a[4];
  const a12 = a[5];
  const a20 = a[6];
  const a21 = a[7];
  const a22 = a[8];
  const b01 = a22 * a11 - a12 * a21;
  const b11 = -a22 * a10 + a12 * a20;
  const b21 = a21 * a10 - a11 * a20;
  let det = a00 * b01 + a01 * b11 + a02 * b21;
  if (!det) return null;
  det = 1 / det;
  out[0] = b01 * det;
  out[1] = (-a22 * a01 + a02 * a21) * det;
  out[2] = (a12 * a01 - a02 * a11) * det;
  out[3] = b11 * det;
  out[4] = (a22 * a00 - a02 * a20) * det;
  out[5] = (-a12 * a00 + a02 * a10) * det;
  out[6] = b21 * det;
  out[7] = (-a21 * a00 + a01 * a20) * det;
  out[8] = (a11 * a00 - a01 * a10) * det;
  return out;
}
function adjoint(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[3];
  const a11 = a[4];
  const a12 = a[5];
  const a20 = a[6];
  const a21 = a[7];
  const a22 = a[8];
  out[0] = a11 * a22 - a12 * a21;
  out[1] = a02 * a21 - a01 * a22;
  out[2] = a01 * a12 - a02 * a11;
  out[3] = a12 * a20 - a10 * a22;
  out[4] = a00 * a22 - a02 * a20;
  out[5] = a02 * a10 - a00 * a12;
  out[6] = a10 * a21 - a11 * a20;
  out[7] = a01 * a20 - a00 * a21;
  out[8] = a00 * a11 - a01 * a10;
  return out;
}
function determinant(a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[3];
  const a11 = a[4];
  const a12 = a[5];
  const a20 = a[6];
  const a21 = a[7];
  const a22 = a[8];
  return a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20);
}
function multiply$4(out, a, b) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[3];
  const a11 = a[4];
  const a12 = a[5];
  const a20 = a[6];
  const a21 = a[7];
  const a22 = a[8];
  const b00 = b[0];
  const b01 = b[1];
  const b02 = b[2];
  const b10 = b[3];
  const b11 = b[4];
  const b12 = b[5];
  const b20 = b[6];
  const b21 = b[7];
  const b22 = b[8];
  out[0] = b00 * a00 + b01 * a10 + b02 * a20;
  out[1] = b00 * a01 + b01 * a11 + b02 * a21;
  out[2] = b00 * a02 + b01 * a12 + b02 * a22;
  out[3] = b10 * a00 + b11 * a10 + b12 * a20;
  out[4] = b10 * a01 + b11 * a11 + b12 * a21;
  out[5] = b10 * a02 + b11 * a12 + b12 * a22;
  out[6] = b20 * a00 + b21 * a10 + b22 * a20;
  out[7] = b20 * a01 + b21 * a11 + b22 * a21;
  out[8] = b20 * a02 + b21 * a12 + b22 * a22;
  return out;
}
function translate(out, a, v) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[3];
  const a11 = a[4];
  const a12 = a[5];
  const a20 = a[6];
  const a21 = a[7];
  const a22 = a[8];
  const x = v[0];
  const y = v[1];
  out[0] = a00;
  out[1] = a01;
  out[2] = a02;
  out[3] = a10;
  out[4] = a11;
  out[5] = a12;
  out[6] = x * a00 + y * a10 + a20;
  out[7] = x * a01 + y * a11 + a21;
  out[8] = x * a02 + y * a12 + a22;
  return out;
}
function rotate(out, a, rad) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[3];
  const a11 = a[4];
  const a12 = a[5];
  const a20 = a[6];
  const a21 = a[7];
  const a22 = a[8];
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = c * a00 + s * a10;
  out[1] = c * a01 + s * a11;
  out[2] = c * a02 + s * a12;
  out[3] = c * a10 - s * a00;
  out[4] = c * a11 - s * a01;
  out[5] = c * a12 - s * a02;
  out[6] = a20;
  out[7] = a21;
  out[8] = a22;
  return out;
}
function scale$3(out, a, v) {
  const x = v[0];
  const y = v[1];
  out[0] = x * a[0];
  out[1] = x * a[1];
  out[2] = x * a[2];
  out[3] = y * a[3];
  out[4] = y * a[4];
  out[5] = y * a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  return out;
}
function fromTranslation(out, v) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 1;
  out[5] = 0;
  out[6] = v[0];
  out[7] = v[1];
  out[8] = 1;
  return out;
}
function fromRotation(out, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = c;
  out[1] = s;
  out[2] = 0;
  out[3] = -s;
  out[4] = c;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
  return out;
}
function fromScaling(out, v) {
  out[0] = v[0];
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = v[1];
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
  return out;
}
function fromMat2d(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = 0;
  out[3] = a[2];
  out[4] = a[3];
  out[5] = 0;
  out[6] = a[4];
  out[7] = a[5];
  out[8] = 1;
  return out;
}
function fromQuat$2(out, q) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const yx = y * x2;
  const yy = y * y2;
  const zx = z * x2;
  const zy = z * y2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  out[0] = 1 - yy - zz;
  out[3] = yx - wz;
  out[6] = zx + wy;
  out[1] = yx + wz;
  out[4] = 1 - xx - zz;
  out[7] = zy - wx;
  out[2] = zx - wy;
  out[5] = zy + wx;
  out[8] = 1 - xx - yy;
  return out;
}
function normalFromMat4(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  const b00 = a00 * a11 - a01 * a10;
  const b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11;
  const b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30;
  const b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31;
  const b11 = a22 * a33 - a23 * a32;
  let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  if (!det) return null;
  det = 1 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  return out;
}
function projection(out, width, height) {
  out[0] = 2 / width;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = -2 / height;
  out[5] = 0;
  out[6] = -1;
  out[7] = 1;
  out[8] = 1;
  return out;
}
function str$3(a) {
  return `mat3(${a[0]}, ${a[1]}, ${a[2]}, ${a[3]}, ${a[4]}, ${a[5]}, ${a[6]}, ${a[7]}, ${a[8]})`;
}
function frob(a) {
  return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8]);
}
function add$6(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  out[3] = a[3] + b[3];
  out[4] = a[4] + b[4];
  out[5] = a[5] + b[5];
  out[6] = a[6] + b[6];
  out[7] = a[7] + b[7];
  out[8] = a[8] + b[8];
  return out;
}
function subtract(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  out[3] = a[3] - b[3];
  out[4] = a[4] - b[4];
  out[5] = a[5] - b[5];
  out[6] = a[6] - b[6];
  out[7] = a[7] - b[7];
  out[8] = a[8] - b[8];
  return out;
}
function multiplyScalar$2(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  out[3] = a[3] * b;
  out[4] = a[4] * b;
  out[5] = a[5] * b;
  out[6] = a[6] * b;
  out[7] = a[7] * b;
  out[8] = a[8] * b;
  return out;
}
function multiplyScalarAndAdd(out, a, b, scale5) {
  out[0] = a[0] + b[0] * scale5;
  out[1] = a[1] + b[1] * scale5;
  out[2] = a[2] + b[2] * scale5;
  out[3] = a[3] + b[3] * scale5;
  out[4] = a[4] + b[4] * scale5;
  out[5] = a[5] + b[5] * scale5;
  out[6] = a[6] + b[6] * scale5;
  out[7] = a[7] + b[7] * scale5;
  out[8] = a[8] + b[8] * scale5;
  return out;
}
function exactEquals$3(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7] && a[8] === b[8];
}
function equals$3(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const a3 = a[3];
  const a4 = a[4];
  const a5 = a[5];
  const a6 = a[6];
  const a7 = a[7];
  const a8 = a[8];
  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  const b3 = b[3];
  const b4 = b[4];
  const b5 = b[5];
  const b6 = b[6];
  const b7 = b[7];
  const b8 = b[8];
  return Math.abs(a0 - b0) <= 1e-6 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= 1e-6 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= 1e-6 * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= 1e-6 * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= 1e-6 * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= 1e-6 * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= 1e-6 * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= 1e-6 * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= 1e-6 * Math.max(1, Math.abs(a8), Math.abs(b8));
}
var mul$4 = multiply$4;
var sub$4 = subtract;
var vec2_exports = /* @__PURE__ */ __exportAll({
  add: () => add$5,
  addScalar: () => addScalar$1,
  angle: () => angle,
  ceil: () => ceil$1,
  clone: () => clone$6,
  copy: () => copy$6,
  create: () => create$7,
  cross: () => cross$1,
  dist: () => dist$1,
  distance: () => distance$1,
  div: () => div$1,
  divide: () => divide$1,
  dot: () => dot$3,
  equals: () => equals$8,
  exactEquals: () => exactEquals$7,
  finite: () => finite$1,
  floor: () => floor$1,
  fromBuffer: () => fromBuffer$2,
  fromValues: () => fromValues$7,
  inverse: () => inverse$1,
  len: () => len$3,
  length: () => length$3,
  lerp: () => lerp$5,
  max: () => max$1$1,
  min: () => min$1$1,
  mul: () => mul$5,
  multiply: () => multiply$5,
  negate: () => negate$1$1,
  normalize: () => normalize$4,
  rotate: () => rotate$2,
  round: () => round$2,
  scale: () => scale$6,
  scaleAndAdd: () => scaleAndAdd$1,
  set: () => set$7,
  sqrDist: () => sqrDist$1,
  sqrLen: () => sqrLen$3,
  squaredDistance: () => squaredDistance$1,
  squaredLength: () => squaredLength$3,
  str: () => str$6,
  sub: () => sub$3,
  subtract: () => subtract$3,
  subtractScalar: () => subtractScalar,
  toBuffer: () => toBuffer$2,
  transformMat2: () => transformMat2,
  transformMat2d: () => transformMat2d,
  transformMat3: () => transformMat3,
  transformMat4: () => transformMat4$1,
  zero: () => zero$1
});
function create$7() {
  return [0, 0];
}
function clone$6(a) {
  return [a[0], a[1]];
}
function fromValues$7(x, y) {
  return [x, y];
}
function copy$6(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  return out;
}
function set$7(out, x, y) {
  out[0] = x;
  out[1] = y;
  return out;
}
function fromBuffer$2(out, buffer, startIndex) {
  out[0] = buffer[startIndex];
  out[1] = buffer[startIndex + 1];
  return out;
}
function toBuffer$2(outBuffer, vec, startIndex) {
  outBuffer[startIndex] = vec[0];
  outBuffer[startIndex + 1] = vec[1];
  return outBuffer;
}
function add$5(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  return out;
}
function addScalar$1(out, a, b) {
  out[0] = a[0] + b;
  out[1] = a[1] + b;
  return out;
}
function subtract$3(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  return out;
}
function subtractScalar(out, a, b) {
  out[0] = a[0] - b;
  out[1] = a[1] - b;
  return out;
}
function multiply$5(out, a, b) {
  out[0] = a[0] * b[0];
  out[1] = a[1] * b[1];
  return out;
}
function divide$1(out, a, b) {
  out[0] = a[0] / b[0];
  out[1] = a[1] / b[1];
  return out;
}
function ceil$1(out, a) {
  out[0] = Math.ceil(a[0]);
  out[1] = Math.ceil(a[1]);
  return out;
}
function floor$1(out, a) {
  out[0] = Math.floor(a[0]);
  out[1] = Math.floor(a[1]);
  return out;
}
function min$1$1(out, a, b) {
  out[0] = Math.min(a[0], b[0]);
  out[1] = Math.min(a[1], b[1]);
  return out;
}
function max$1$1(out, a, b) {
  out[0] = Math.max(a[0], b[0]);
  out[1] = Math.max(a[1], b[1]);
  return out;
}
function round$2(out, a) {
  out[0] = round$1(a[0]);
  out[1] = round$1(a[1]);
  return out;
}
function scale$6(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  return out;
}
function scaleAndAdd$1(out, a, b, scale5) {
  out[0] = a[0] + b[0] * scale5;
  out[1] = a[1] + b[1] * scale5;
  return out;
}
function distance$1(a, b) {
  const x = b[0] - a[0];
  const y = b[1] - a[1];
  return Math.sqrt(x * x + y * y);
}
function squaredDistance$1(a, b) {
  const x = b[0] - a[0];
  const y = b[1] - a[1];
  return x * x + y * y;
}
function length$3(a) {
  const x = a[0];
  const y = a[1];
  return Math.sqrt(x * x + y * y);
}
function squaredLength$3(a) {
  const x = a[0];
  const y = a[1];
  return x * x + y * y;
}
function negate$1$1(out, a) {
  out[0] = -a[0];
  out[1] = -a[1];
  return out;
}
function inverse$1(out, a) {
  out[0] = 1 / a[0];
  out[1] = 1 / a[1];
  return out;
}
function normalize$4(out, a) {
  const x = a[0];
  const y = a[1];
  let len3 = x * x + y * y;
  if (len3 > 0) len3 = 1 / Math.sqrt(len3);
  out[0] = a[0] * len3;
  out[1] = a[1] * len3;
  return out;
}
function dot$3(a, b) {
  return a[0] * b[0] + a[1] * b[1];
}
function cross$1(out, a, b) {
  const z = a[0] * b[1] - a[1] * b[0];
  out[0] = out[1] = 0;
  out[2] = z;
  return out;
}
function lerp$5(out, a, b, t) {
  const ax = a[0];
  const ay = a[1];
  out[0] = ax + t * (b[0] - ax);
  out[1] = ay + t * (b[1] - ay);
  return out;
}
function transformMat2(out, a, m) {
  const x = a[0];
  const y = a[1];
  out[0] = m[0] * x + m[2] * y;
  out[1] = m[1] * x + m[3] * y;
  return out;
}
function transformMat2d(out, a, m) {
  const x = a[0];
  const y = a[1];
  out[0] = m[0] * x + m[2] * y + m[4];
  out[1] = m[1] * x + m[3] * y + m[5];
  return out;
}
function transformMat3(out, a, m) {
  const x = a[0];
  const y = a[1];
  out[0] = m[0] * x + m[3] * y + m[6];
  out[1] = m[1] * x + m[4] * y + m[7];
  return out;
}
function transformMat4$1(out, a, m) {
  const x = a[0];
  const y = a[1];
  out[0] = m[0] * x + m[4] * y + m[12];
  out[1] = m[1] * x + m[5] * y + m[13];
  return out;
}
function rotate$2(out, a, b, rad) {
  const p0 = a[0] - b[0];
  const p1 = a[1] - b[1];
  const sinC = Math.sin(rad);
  const cosC = Math.cos(rad);
  out[0] = p0 * cosC - p1 * sinC + b[0];
  out[1] = p0 * sinC + p1 * cosC + b[1];
  return out;
}
function angle(a, b) {
  const x1 = a[0];
  const y1 = a[1];
  const x2 = b[0];
  const y2 = b[1];
  const mag = Math.sqrt((x1 * x1 + y1 * y1) * (x2 * x2 + y2 * y2));
  const cosine = mag && (x1 * x2 + y1 * y2) / mag;
  return Math.acos(Math.min(Math.max(cosine, -1), 1));
}
function zero$1(out) {
  out[0] = 0;
  out[1] = 0;
  return out;
}
function str$6(a) {
  return `vec2(${a[0]}, ${a[1]})`;
}
function exactEquals$7(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}
function equals$8(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const b0 = b[0];
  const b1 = b[1];
  return Math.abs(a0 - b0) <= 1e-6 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= 1e-6 * Math.max(1, Math.abs(a1), Math.abs(b1));
}
function finite$1(a) {
  return Number.isFinite(a[0]) && Number.isFinite(a[1]);
}
var len$3 = length$3;
var sub$3 = subtract$3;
var mul$5 = multiply$5;
var div$1 = divide$1;
var dist$1 = distance$1;
var sqrDist$1 = squaredDistance$1;
var sqrLen$3 = squaredLength$3;
function create$6() {
  return [
    0,
    0,
    0,
    0
  ];
}
function clone$5(a) {
  const out = create$6();
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  return out;
}
function fromValues$6(x, y, z, w) {
  const out = create$6();
  out[0] = x;
  out[1] = y;
  out[2] = z;
  out[3] = w;
  return out;
}
function copy$5(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  return out;
}
function set$6(out, x, y, z, w) {
  out[0] = x;
  out[1] = y;
  out[2] = z;
  out[3] = w;
  return out;
}
function add$4(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  out[3] = a[3] + b[3];
  return out;
}
function scale$5(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  out[3] = a[3] * b;
  return out;
}
function length$2(a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  const w = a[3];
  return Math.sqrt(x * x + y * y + z * z + w * w);
}
function squaredLength$2(a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  const w = a[3];
  return x * x + y * y + z * z + w * w;
}
function normalize$3(out, a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  const w = a[3];
  let len3 = x * x + y * y + z * z + w * w;
  if (len3 > 0) len3 = 1 / Math.sqrt(len3);
  out[0] = x * len3;
  out[1] = y * len3;
  out[2] = z * len3;
  out[3] = w * len3;
  return out;
}
function dot$2(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
}
function lerp$4(out, a, b, t) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const aw = a[3];
  out[0] = ax + t * (b[0] - ax);
  out[1] = ay + t * (b[1] - ay);
  out[2] = az + t * (b[2] - az);
  out[3] = aw + t * (b[3] - aw);
  return out;
}
function exactEquals$6(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
}
var quat_exports = /* @__PURE__ */ __exportAll({
  add: () => add$3,
  calculateW: () => calculateW,
  clone: () => clone$4,
  conjugate: () => conjugate$1,
  copy: () => copy$4,
  create: () => create$5,
  dot: () => dot$1,
  equals: () => equals$6,
  exactEquals: () => exactEquals$5,
  exp: () => exp$1,
  fromBuffer: () => fromBuffer,
  fromDegrees: () => fromDegrees$1,
  fromEuler: () => fromEuler,
  fromMat3: () => fromMat3,
  fromMat4: () => fromMat4$1,
  fromValues: () => fromValues$5,
  getAngle: () => getAngle,
  getAxisAngle: () => getAxisAngle,
  identity: () => identity$3,
  invert: () => invert$3,
  len: () => len$1,
  length: () => length$1,
  lerp: () => lerp$3,
  ln: () => ln,
  mul: () => mul$3,
  multiply: () => multiply$3,
  normalize: () => normalize$2,
  pow: () => pow$1,
  rotateX: () => rotateX$1,
  rotateY: () => rotateY$1,
  rotateZ: () => rotateZ$1,
  rotationTo: () => rotationTo,
  scale: () => scale$4,
  set: () => set$5,
  setAxes: () => setAxes,
  setAxisAngle: () => setAxisAngle,
  slerp: () => slerp,
  sqlerp: () => sqlerp,
  sqrLen: () => sqrLen$1,
  squaredLength: () => squaredLength$1,
  str: () => str$4,
  toBuffer: () => toBuffer
});
function create$5() {
  return [
    0,
    0,
    0,
    1
  ];
}
function fromBuffer(out, buffer, startIndex) {
  out[0] = buffer[startIndex];
  out[1] = buffer[startIndex + 1];
  out[2] = buffer[startIndex + 2];
  out[3] = buffer[startIndex + 3];
  return out;
}
function toBuffer(outBuffer, q, startIndex) {
  outBuffer[startIndex] = q[0];
  outBuffer[startIndex + 1] = q[1];
  outBuffer[startIndex + 2] = q[2];
  outBuffer[startIndex + 3] = q[3];
  return outBuffer;
}
function identity$3(out) {
  out[0] = 0;
  out[1] = 0;
  out[2] = 0;
  out[3] = 1;
  return out;
}
function setAxisAngle(out, axis, rad) {
  rad *= 0.5;
  const s = Math.sin(rad);
  out[0] = s * axis[0];
  out[1] = s * axis[1];
  out[2] = s * axis[2];
  out[3] = Math.cos(rad);
  return out;
}
function getAxisAngle(out_axis, q) {
  const rad = Math.acos(q[3]) * 2;
  const s = Math.sin(rad / 2);
  if (s > 1e-6) {
    out_axis[0] = q[0] / s;
    out_axis[1] = q[1] / s;
    out_axis[2] = q[2] / s;
  } else {
    out_axis[0] = 1;
    out_axis[1] = 0;
    out_axis[2] = 0;
  }
  return rad;
}
function getAngle(a, b) {
  const dotproduct = dot$1(a, b);
  return Math.acos(2 * dotproduct * dotproduct - 1);
}
function multiply$3(out, a, b) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const aw = a[3];
  const bx = b[0];
  const by = b[1];
  const bz = b[2];
  const bw = b[3];
  out[0] = ax * bw + aw * bx + ay * bz - az * by;
  out[1] = ay * bw + aw * by + az * bx - ax * bz;
  out[2] = az * bw + aw * bz + ax * by - ay * bx;
  out[3] = aw * bw - ax * bx - ay * by - az * bz;
  return out;
}
function rotateX$1(out, a, rad) {
  rad *= 0.5;
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const aw = a[3];
  const bx = Math.sin(rad);
  const bw = Math.cos(rad);
  out[0] = ax * bw + aw * bx;
  out[1] = ay * bw + az * bx;
  out[2] = az * bw - ay * bx;
  out[3] = aw * bw - ax * bx;
  return out;
}
function rotateY$1(out, a, rad) {
  rad *= 0.5;
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const aw = a[3];
  const by = Math.sin(rad);
  const bw = Math.cos(rad);
  out[0] = ax * bw - az * by;
  out[1] = ay * bw + aw * by;
  out[2] = az * bw + ax * by;
  out[3] = aw * bw - ay * by;
  return out;
}
function rotateZ$1(out, a, rad) {
  rad *= 0.5;
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const aw = a[3];
  const bz = Math.sin(rad);
  const bw = Math.cos(rad);
  out[0] = ax * bw + ay * bz;
  out[1] = ay * bw - ax * bz;
  out[2] = az * bw + aw * bz;
  out[3] = aw * bw - az * bz;
  return out;
}
function calculateW(out, a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  out[0] = x;
  out[1] = y;
  out[2] = z;
  out[3] = Math.sqrt(Math.abs(1 - x * x - y * y - z * z));
  return out;
}
function exp$1(out, a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  const w = a[3];
  const r = Math.sqrt(x * x + y * y + z * z);
  const et = Math.exp(w);
  const s = r > 0 ? et * Math.sin(r) / r : 0;
  out[0] = x * s;
  out[1] = y * s;
  out[2] = z * s;
  out[3] = et * Math.cos(r);
  return out;
}
function ln(out, a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  const w = a[3];
  const r = Math.sqrt(x * x + y * y + z * z);
  const t = r > 0 ? Math.atan2(r, w) / r : 0;
  out[0] = x * t;
  out[1] = y * t;
  out[2] = z * t;
  out[3] = 0.5 * Math.log(x * x + y * y + z * z + w * w);
  return out;
}
function pow$1(out, a, b) {
  ln(out, a);
  scale$4(out, out, b);
  exp$1(out, out);
  return out;
}
function slerp(out, a, b, t) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const aw = a[3];
  let bx = b[0];
  let by = b[1];
  let bz = b[2];
  let bw = b[3];
  let omega;
  let cosom;
  let sinom;
  let scale0;
  let scale1;
  cosom = ax * bx + ay * by + az * bz + aw * bw;
  if (cosom < 0) {
    cosom = -cosom;
    bx = -bx;
    by = -by;
    bz = -bz;
    bw = -bw;
  }
  if (1 - cosom > 1e-6) {
    omega = Math.acos(cosom);
    sinom = Math.sin(omega);
    scale0 = Math.sin((1 - t) * omega) / sinom;
    scale1 = Math.sin(t * omega) / sinom;
  } else {
    scale0 = 1 - t;
    scale1 = t;
  }
  out[0] = scale0 * ax + scale1 * bx;
  out[1] = scale0 * ay + scale1 * by;
  out[2] = scale0 * az + scale1 * bz;
  out[3] = scale0 * aw + scale1 * bw;
  return out;
}
function invert$3(out, a) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const a3 = a[3];
  const dot3 = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
  const invDot = dot3 ? 1 / dot3 : 0;
  out[0] = -a0 * invDot;
  out[1] = -a1 * invDot;
  out[2] = -a2 * invDot;
  out[3] = a3 * invDot;
  return out;
}
function conjugate$1(out, a) {
  out[0] = -a[0];
  out[1] = -a[1];
  out[2] = -a[2];
  out[3] = a[3];
  return out;
}
function fromMat3(out, m) {
  const fTrace = m[0] + m[4] + m[8];
  let fRoot;
  if (fTrace > 0) {
    fRoot = Math.sqrt(fTrace + 1);
    out[3] = 0.5 * fRoot;
    fRoot = 0.5 / fRoot;
    out[0] = (m[5] - m[7]) * fRoot;
    out[1] = (m[6] - m[2]) * fRoot;
    out[2] = (m[1] - m[3]) * fRoot;
  } else {
    let i = 0;
    if (m[4] > m[0]) i = 1;
    if (m[8] > m[i * 3 + i]) i = 2;
    const j = (i + 1) % 3;
    const k = (i + 2) % 3;
    fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1);
    out[i] = 0.5 * fRoot;
    fRoot = 0.5 / fRoot;
    out[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
    out[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
    out[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
  }
  return out;
}
function fromMat4$1(out, m) {
  const m3 = create$8();
  fromMat4(m3, m);
  return fromMat3(out, m3);
}
function fromEuler(out, euler2) {
  const x = euler2[0];
  const y = euler2[1];
  const z = euler2[2];
  const order = euler2[3] || "xyz";
  const cos2 = Math.cos;
  const sin2 = Math.sin;
  const c1 = cos2(x / 2);
  const c2 = cos2(y / 2);
  const c3 = cos2(z / 2);
  const s1 = sin2(x / 2);
  const s2 = sin2(y / 2);
  const s3 = sin2(z / 2);
  switch (order) {
    case "xyz":
      out[0] = s1 * c2 * c3 + c1 * s2 * s3;
      out[1] = c1 * s2 * c3 - s1 * c2 * s3;
      out[2] = c1 * c2 * s3 + s1 * s2 * c3;
      out[3] = c1 * c2 * c3 - s1 * s2 * s3;
      break;
    case "yxz":
      out[0] = s1 * c2 * c3 + c1 * s2 * s3;
      out[1] = c1 * s2 * c3 - s1 * c2 * s3;
      out[2] = c1 * c2 * s3 - s1 * s2 * c3;
      out[3] = c1 * c2 * c3 + s1 * s2 * s3;
      break;
    case "zxy":
      out[0] = s1 * c2 * c3 - c1 * s2 * s3;
      out[1] = c1 * s2 * c3 + s1 * c2 * s3;
      out[2] = c1 * c2 * s3 + s1 * s2 * c3;
      out[3] = c1 * c2 * c3 - s1 * s2 * s3;
      break;
    case "zyx":
      out[0] = s1 * c2 * c3 - c1 * s2 * s3;
      out[1] = c1 * s2 * c3 + s1 * c2 * s3;
      out[2] = c1 * c2 * s3 - s1 * s2 * c3;
      out[3] = c1 * c2 * c3 + s1 * s2 * s3;
      break;
    case "yzx":
      out[0] = s1 * c2 * c3 + c1 * s2 * s3;
      out[1] = c1 * s2 * c3 + s1 * c2 * s3;
      out[2] = c1 * c2 * s3 - s1 * s2 * c3;
      out[3] = c1 * c2 * c3 - s1 * s2 * s3;
      break;
    case "xzy":
      out[0] = s1 * c2 * c3 - c1 * s2 * s3;
      out[1] = c1 * s2 * c3 - s1 * c2 * s3;
      out[2] = c1 * c2 * s3 + s1 * s2 * c3;
      out[3] = c1 * c2 * c3 + s1 * s2 * s3;
      break;
    default:
      console.warn(`fromEuler() encountered an unknown order: ${order}`);
  }
  return out;
}
var _fromDegrees_euler = [
  0,
  0,
  0,
  "xyz"
];
function fromDegrees$1(out, x, y, z, order) {
  _fromDegrees_euler[0] = x * Math.PI / 180;
  _fromDegrees_euler[1] = y * Math.PI / 180;
  _fromDegrees_euler[2] = z * Math.PI / 180;
  _fromDegrees_euler[3] = order;
  return fromEuler(out, _fromDegrees_euler);
}
function str$4(a) {
  return `quat(${a[0]}, ${a[1]}, ${a[2]}, ${a[3]})`;
}
var clone$4 = clone$5;
var fromValues$5 = fromValues$6;
var copy$4 = copy$5;
var set$5 = set$6;
var add$3 = add$4;
var scale$4 = scale$5;
var dot$1 = dot$2;
var lerp$3 = lerp$4;
var length$1 = length$2;
var len$1 = length$1;
var squaredLength$1 = squaredLength$2;
var sqrLen$1 = squaredLength$1;
var mul$3 = multiply$3;
var normalize$2 = normalize$3;
var exactEquals$5 = exactEquals$6;
function equals$6(a, b) {
  return Math.abs(dot$2(a, b)) >= 1 - EPSILON;
}
var rotationTo = /* @__PURE__ */ (() => {
  const tmpvec3 = create$2$1();
  const xUnitVec3 = fromValues$2(1, 0, 0);
  const yUnitVec3 = fromValues$2(0, 1, 0);
  return (out, a, b) => {
    const dot3 = dot$4(a, b);
    if (dot3 < -0.999999) {
      cross$2(tmpvec3, xUnitVec3, a);
      if (length$4(tmpvec3) < 1e-6) cross$2(tmpvec3, yUnitVec3, a);
      normalize$6(tmpvec3, tmpvec3);
      setAxisAngle(out, tmpvec3, Math.PI);
      return out;
    }
    if (dot3 > 0.999999) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
      out[3] = 1;
      return out;
    }
    cross$2(tmpvec3, a, b);
    out[0] = tmpvec3[0];
    out[1] = tmpvec3[1];
    out[2] = tmpvec3[2];
    out[3] = 1 + dot3;
    return normalize$2(out, out);
  };
})();
var sqlerp = /* @__PURE__ */ (() => {
  const temp1 = create$5();
  const temp2 = create$5();
  return (out, a, b, c, d2, t) => {
    slerp(temp1, a, d2, t);
    slerp(temp2, b, c, t);
    slerp(out, temp1, temp2, 2 * t * (1 - t));
    return out;
  };
})();
var setAxes = /* @__PURE__ */ (() => {
  const matr = create$8();
  return (out, view2, right, up) => {
    matr[0] = right[0];
    matr[3] = right[1];
    matr[6] = right[2];
    matr[1] = up[0];
    matr[4] = up[1];
    matr[7] = up[2];
    matr[2] = -view2[0];
    matr[5] = -view2[1];
    matr[8] = -view2[2];
    return normalize$2(out, fromMat3(out, matr));
  };
})();
var spherical_exports = /* @__PURE__ */ __exportAll({
  angleTo: () => angleTo,
  clone: () => clone$3,
  copy: () => copy$3,
  create: () => create$3,
  equals: () => equals$1$1,
  exactEquals: () => exactEquals$2,
  fromValues: () => fromValues,
  fromVec2: () => fromVec2,
  fromVec3: () => fromVec3,
  lerp: () => lerp$1$1,
  makeSafe: () => makeSafe,
  normalize: () => normalize$5,
  scale: () => scale$1,
  set: () => set,
  setFromVec3: () => setFromVec3,
  str: () => str,
  toVec2: () => toVec2,
  toVec3: () => toVec3
});
function create$3() {
  return [
    1,
    0,
    0
  ];
}
function fromValues(r, theta, phi) {
  return [
    r,
    theta,
    phi
  ];
}
function clone$3(a) {
  return [
    a[0],
    a[1],
    a[2]
  ];
}
function copy$3(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  return out;
}
function set(out, r, theta, phi) {
  out[0] = r;
  out[1] = theta;
  out[2] = phi;
  return out;
}
function normalize$5(out, a) {
  out[0] = 1;
  out[1] = a[1];
  out[2] = a[2];
  return out;
}
function scale$1(out, a, s) {
  out[0] = a[0] * s;
  out[1] = a[1];
  out[2] = a[2];
  return out;
}
var TAU = Math.PI * 2;
function wrapAngle(a) {
  return a - TAU * Math.floor((a + Math.PI) / TAU);
}
function lerp$1$1(out, a, b, t) {
  out[0] = lerp$2(a[0], b[0], t);
  out[1] = a[1] + wrapAngle(b[1] - a[1]) * t;
  out[2] = a[2] + wrapAngle(b[2] - a[2]) * t;
  return out;
}
function setFromVec3(out, v) {
  const x = v[0];
  const y = v[1];
  const z = v[2];
  const r = Math.sqrt(x * x + y * y + z * z);
  out[0] = r;
  out[1] = r === 0 ? 0 : Math.atan2(x, z);
  out[2] = r === 0 ? 0 : Math.acos(Math.max(-1, Math.min(1, y / r)));
  return out;
}
var fromVec3 = setFromVec3;
function makeSafe(out, a) {
  const EPS = EPSILON;
  out[0] = a[0];
  out[1] = a[1];
  out[2] = Math.max(EPS, Math.min(Math.PI - EPS, a[2]));
  return out;
}
function toVec3(out, a) {
  const r = a[0];
  const theta = a[1];
  const phi = a[2];
  const rSinPhi = r * Math.sin(phi);
  out[0] = rSinPhi * Math.sin(theta);
  out[1] = r * Math.cos(phi);
  out[2] = rSinPhi * Math.cos(theta);
  return out;
}
function fromVec2(out, v) {
  const x = v[0];
  const z = v[1];
  const r = Math.sqrt(x * x + z * z);
  out[0] = r;
  out[1] = r === 0 ? 0 : Math.atan2(x, z);
  out[2] = Math.PI / 2;
  return out;
}
function toVec2(out, a) {
  const r = a[0];
  const theta = a[1];
  const phi = a[2];
  const rSinPhi = r * Math.sin(phi);
  out[0] = rSinPhi * Math.sin(theta);
  out[1] = rSinPhi * Math.cos(theta);
  return out;
}
function equals$1$1(a, b) {
  return equals$4(a[0], b[0]) && equals$4(a[1], b[1]) && equals$4(a[2], b[2]);
}
function exactEquals$2(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}
function str(a) {
  return `Spherical(${a[0]}, ${a[1]}, ${a[2]})`;
}
function angleTo(a, b) {
  const phiA = a[2];
  const phiB = b[2];
  const dTheta = b[1] - a[1];
  const sHalfPhi = Math.sin((phiB - phiA) / 2);
  const sHalfTheta = Math.sin(dTheta / 2);
  const hav = sHalfPhi * sHalfPhi + Math.sin(phiA) * Math.sin(phiB) * sHalfTheta * sHalfTheta;
  return 2 * Math.asin(Math.sqrt(Math.max(0, Math.min(1, hav))));
}
var objectIdCounter = 0;
var _lookAt_tmp = mat4_exports.create();
var Object3D = class {
  isObject3D = true;
  /** Brand set true on Mesh (+ subclasses); declared here so `obj.isMesh` checks type on a base ref. */
  isMesh;
  objectId = objectIdCounter++;
  name = "";
  visible = true;
  renderOrder = 0;
  position = [0, 0, 0];
  quaternion = [0, 0, 0, 1];
  scale = [1, 1, 1];
  parent = null;
  children = [];
  matrix = mat4_exports.create();
  matrixWorld = mat4_exports.create();
  normalMatrix = mat3_exports.create();
  matrixVersion = 0;
  add(child) {
    if (child.parent)
      child.parent.remove(child);
    child.parent = this;
    this.children.push(child);
    return this;
  }
  remove(child) {
    const idx = this.children.indexOf(child);
    if (idx !== -1) {
      this.children.splice(idx, 1);
      child.parent = null;
    }
    return this;
  }
  removeFromParent() {
    const parent = this.parent;
    if (parent !== null) {
      parent.remove(this);
    }
    return this;
  }
  lookAt(target, up = [0, 1, 0]) {
    mat4_exports.targetTo(_lookAt_tmp, this.position, target, up);
    quat_exports.fromMat4(this.quaternion, _lookAt_tmp);
  }
  updateWorldMatrix() {
    mat4_exports.fromRotationTranslationScale(this.matrix, this.quaternion, this.position, this.scale);
    if (this.parent) {
      mat4_exports.multiply(this.matrixWorld, this.parent.matrixWorld, this.matrix);
    } else {
      mat4_exports.copy(this.matrixWorld, this.matrix);
    }
    mat3_exports.normalFromMat4(this.normalMatrix, this.matrixWorld);
    this.matrixVersion++;
    for (const child of this.children) {
      child.updateWorldMatrix();
    }
  }
  traverse(callback) {
    callback(this);
    for (const child of this.children) {
      child.traverse(callback);
    }
  }
  getWorldPosition(out) {
    return mat4_exports.getTranslation(out, this.matrixWorld);
  }
  getWorldQuaternion(out) {
    return mat4_exports.getRotation(out, this.matrixWorld);
  }
  getWorldDirection(out) {
    const e = this.matrixWorld;
    out[0] = -e[8];
    out[1] = -e[9];
    out[2] = -e[10];
    vec3_exports.normalize(out, out);
    return out;
  }
  /**
   * Abstract method for raycasting. Override in subclasses (e.g., Mesh) to
   * implement intersection testing. Base implementation does nothing.
   *
   * @param _raycaster - The Raycaster instance
   * @param _intersects - Array to push intersection results into
   */
  raycast(_raycaster2, _intersects) {
  }
};
var CoordinateSystem;
(function(CoordinateSystem2) {
  CoordinateSystem2[CoordinateSystem2["WEBGL"] = 0] = "WEBGL";
  CoordinateSystem2[CoordinateSystem2["WEBGPU"] = 1] = "WEBGPU";
})(CoordinateSystem || (CoordinateSystem = {}));
var _invViewProj = mat4_exports.create();
var _ndc = vec3_exports.create();
var Camera = class extends Object3D {
  isCamera = true;
  isOrthographicCamera;
  isPerspectiveCamera;
  near = 0.1;
  far = 100;
  /**
   * Clip-space convention the projection matrix + frustum are built for. Defaults to WebGPU (z in
   * [0,1]); the renderer stamps its own convention on before rendering and rebuilds the projection.
   */
  coordinateSystem = CoordinateSystem.WEBGPU;
  projectionMatrix = mat4_exports.create();
  matrixWorldInverse = mat4_exports.create();
  constructor() {
    super();
    this.name = "Camera";
  }
  /** Recompute the projection matrix for the current `coordinateSystem`. Overridden by subclasses. */
  updateProjectionMatrix() {
  }
  /** recompute the matrixWorldInverse from the current matrixWorld. */
  updateViewMatrix() {
    if (mat4_exports.invert(this.matrixWorldInverse, this.matrixWorld) === null) {
      mat4_exports.identity(this.matrixWorldInverse);
    }
  }
};
function unproject(out, ndc, camera2) {
  mat4_exports.multiply(_invViewProj, camera2.projectionMatrix, camera2.matrixWorldInverse);
  mat4_exports.invert(_invViewProj, _invViewProj);
  _ndc[0] = ndc[0];
  _ndc[1] = ndc[1];
  _ndc[2] = camera2.coordinateSystem === CoordinateSystem.WEBGL ? ndc[2] * 2 - 1 : ndc[2];
  vec3_exports.transformMat4(out, _ndc, _invViewProj);
  return out;
}
var PerspectiveCamera = class extends Camera {
  isPerspectiveCamera = true;
  fov;
  aspect;
  constructor(fov = Math.PI / 4, aspect = 1, near = 0.1, far = 1e3) {
    super();
    this.name = "PerspectiveCamera";
    this.fov = fov;
    this.aspect = aspect;
    this.near = near;
    this.far = far;
    this.updateProjectionMatrix();
  }
  /** Recompute the projection matrix from current fov / aspect / near / far, for the camera's coordinate system. */
  updateProjectionMatrix() {
    if (this.coordinateSystem === CoordinateSystem.WEBGL) {
      mat4_exports.perspectiveNO(this.projectionMatrix, this.fov, this.aspect, this.near, this.far);
    } else {
      mat4_exports.perspectiveZO(this.projectionMatrix, this.fov, this.aspect, this.near, this.far);
    }
  }
};
var STATE = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
};
var MOUSE = {
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2
};
var TOUCH = {
  ROTATE: 0,
  PAN: 1,
  DOLLY_PAN: 2,
  DOLLY_ROTATE: 3
};
var _v = [0, 0, 0];
var _twoPI = 2 * Math.PI;
var _EPS = 1e-6;
var _TILT_LIMIT = Math.cos(70 * (Math.PI / 180));
function mat4GetColumn(out, m, col) {
  const base2 = col * 4;
  out[0] = m[base2];
  out[1] = m[base2 + 1];
  out[2] = m[base2 + 2];
  return out;
}
var OrbitControls = class {
  /** The camera being controlled. */
  object;
  /** The DOM element used for event listeners. */
  domElement = null;
  /** Whether the controls are active. */
  enabled = true;
  // target / cursor
  /** The point the camera orbits around. */
  target = [0, 0, 0];
  /**
   * The focus point of the `minTargetRadius` / `maxTargetRadius` limits.
   */
  cursor = [0, 0, 0];
  // distance limits (perspective)
  minDistance = 0;
  maxDistance = Infinity;
  // zoom limits (orthographic)
  minZoom = 0;
  maxZoom = Infinity;
  // target radius limits
  minTargetRadius = 0;
  maxTargetRadius = Infinity;
  // polar angle limits
  /** Minimum polar angle (radians), default 0. */
  minPolarAngle = 0;
  /** Maximum polar angle (radians), default Math.PI. */
  maxPolarAngle = Math.PI;
  // azimuth limits
  minAzimuthAngle = -Infinity;
  maxAzimuthAngle = Infinity;
  // damping
  enableDamping = false;
  dampingFactor = 0.05;
  // zoom
  enableZoom = true;
  zoomSpeed = 1;
  zoomToCursor = false;
  // rotate
  enableRotate = true;
  rotateSpeed = 1;
  keyRotateSpeed = 1;
  // pan
  enablePan = true;
  panSpeed = 1;
  /** When true the camera pans in screen space; otherwise in world-up plane. */
  screenSpacePanning = true;
  keyPanSpeed = 7;
  // auto-rotate
  autoRotate = false;
  /** 2.0 ≈ 30 s per orbit at 60 fps */
  autoRotateSpeed = 2;
  // key bindings
  keys = {
    LEFT: "ArrowLeft",
    UP: "ArrowUp",
    RIGHT: "ArrowRight",
    BOTTOM: "ArrowDown"
  };
  // mouse / touch action map
  mouseButtons = {
    LEFT: MOUSE.ROTATE,
    MIDDLE: MOUSE.DOLLY,
    RIGHT: MOUSE.PAN
  };
  touches = {
    ONE: TOUCH.ROTATE,
    TWO: TOUCH.DOLLY_PAN
  };
  // saved state (for reset())
  target0;
  position0;
  zoom0;
  // internal state
  state = STATE.NONE;
  /** @internal */
  _cursorStyle = "auto";
  /** @internal */
  _domElementKeyEvents = null;
  /** @internal */
  _lastPosition = [0, 0, 0];
  /** @internal */
  _lastQuaternion = [0, 0, 0, 1];
  /** @internal */
  _lastTargetPosition = [0, 0, 0];
  // quaternion to align camera.up with world +Y and its inverse
  /** @internal */
  _quat;
  /** @internal */
  _quatInverse;
  /** @internal */
  _spherical = spherical_exports.create();
  /** @internal */
  _sphericalDelta = spherical_exports.create();
  /** @internal */
  _scale = 1;
  /** @internal */
  _panOffset = [0, 0, 0];
  /** @internal */
  _rotateStart = vec2_exports.create();
  /** @internal */
  _rotateEnd = vec2_exports.create();
  /** @internal */
  _rotateDelta = vec2_exports.create();
  /** @internal */
  _panStart = vec2_exports.create();
  /** @internal */
  _panEnd = vec2_exports.create();
  /** @internal */
  _panDelta = vec2_exports.create();
  /** @internal */
  _dollyStart = vec2_exports.create();
  /** @internal */
  _dollyEnd = vec2_exports.create();
  /** @internal */
  _dollyDelta = vec2_exports.create();
  /** @internal */
  _dollyDirection = [0, 0, 0];
  /** @internal */
  _mouse = vec2_exports.create();
  /** @internal */
  _performCursorZoom = false;
  /** @internal */
  _pointers = [];
  /** @internal */
  _pointerPositions = {};
  /** @internal */
  _controlActive = false;
  // Bound event handlers stored so they can be removed later
  /** @internal */
  _onPointerMove;
  /** @internal */
  _onPointerDown;
  /** @internal */
  _onPointerUp;
  /** @internal */
  _onContextMenu;
  /** @internal */
  _onMouseWheel;
  /** @internal */
  _onKeyDown;
  /** @internal */
  _onTouchStart;
  /** @internal */
  _onTouchMove;
  /** @internal */
  _onMouseDown;
  /** @internal */
  _onMouseMove;
  /** @internal */
  _interceptControlDown;
  /** @internal */
  _interceptControlUp;
  // EventTarget listeners
  _listeners = /* @__PURE__ */ new Map();
  constructor(object, domElement2 = null) {
    this.object = object;
    const up = [0, 1, 0];
    this._quat = quat_exports.rotationTo(quat_exports.create(), up, up);
    this._quatInverse = quat_exports.conjugate(quat_exports.create(), this._quat);
    this.target0 = vec3_exports.clone(this.target);
    this.position0 = vec3_exports.clone(object.position);
    this.zoom0 = object.fov ?? 1;
    this._onPointerDown = _onPointerDown.bind(this);
    this._onPointerMove = _onPointerMove.bind(this);
    this._onPointerUp = _onPointerUp.bind(this);
    this._onContextMenu = _onContextMenu.bind(this);
    this._onMouseWheel = _onMouseWheel.bind(this);
    this._onKeyDown = _onKeyDown.bind(this);
    this._onTouchStart = _onTouchStart.bind(this);
    this._onTouchMove = _onTouchMove.bind(this);
    this._onMouseDown = _onMouseDown.bind(this);
    this._onMouseMove = _onMouseMove.bind(this);
    this._interceptControlDown = _interceptControlDown.bind(this);
    this._interceptControlUp = _interceptControlUp.bind(this);
    if (domElement2 !== null) {
      this.connect(domElement2);
    }
    this.update();
  }
  // EventEmitter surface
  addEventListener(type, listener) {
    if (!this._listeners.has(type))
      this._listeners.set(type, /* @__PURE__ */ new Set());
    this._listeners.get(type).add(listener);
  }
  removeEventListener(type, listener) {
    this._listeners.get(type)?.delete(listener);
  }
  dispatchEvent(type) {
    const set5 = this._listeners.get(type);
    if (!set5)
      return;
    const event = { type, target: this };
    for (const listener of set5) {
      listener(event);
    }
  }
  // Cursor style
  get cursorStyle() {
    return this._cursorStyle;
  }
  set cursorStyle(type) {
    this._cursorStyle = type;
    if (this.domElement) {
      this.domElement.style.cursor = type === "grab" ? "grab" : "auto";
    }
  }
  // Connect / disconnect / dispose
  connect(element2) {
    this.domElement = element2;
    element2.addEventListener("pointerdown", this._onPointerDown);
    element2.addEventListener("pointercancel", this._onPointerUp);
    element2.addEventListener("contextmenu", this._onContextMenu);
    element2.addEventListener("wheel", this._onMouseWheel, { passive: false });
    const doc = element2.getRootNode();
    doc.addEventListener("keydown", this._interceptControlDown, {
      passive: true,
      capture: true
    });
    element2.style.touchAction = "none";
  }
  disconnect() {
    const element2 = this.domElement;
    if (!element2)
      return;
    element2.removeEventListener("pointerdown", this._onPointerDown);
    (element2.ownerDocument ?? element2).removeEventListener("pointermove", this._onPointerMove);
    (element2.ownerDocument ?? element2).removeEventListener("pointerup", this._onPointerUp);
    element2.removeEventListener("pointercancel", this._onPointerUp);
    element2.removeEventListener("wheel", this._onMouseWheel);
    element2.removeEventListener("contextmenu", this._onContextMenu);
    this.stopListenToKeyEvents();
    const doc = element2.getRootNode();
    doc.removeEventListener("keydown", this._interceptControlDown, {
      capture: true
    });
    element2.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  // Getters
  getPolarAngle() {
    return this._spherical[2];
  }
  getAzimuthalAngle() {
    return this._spherical[1];
  }
  getDistance() {
    return vec3_exports.distance(this.object.position, this.target);
  }
  // Key event helpers
  listenToKeyEvents(domElement2) {
    domElement2.addEventListener("keydown", this._onKeyDown);
    this._domElementKeyEvents = domElement2;
  }
  stopListenToKeyEvents() {
    if (this._domElementKeyEvents !== null) {
      this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown);
      this._domElementKeyEvents = null;
    }
  }
  // Save / reset state
  saveState() {
    vec3_exports.copy(this.target0, this.target);
    vec3_exports.copy(this.position0, this.object.position);
    this.zoom0 = this.object.fov ?? 1;
  }
  reset() {
    vec3_exports.copy(this.target, this.target0);
    vec3_exports.copy(this.object.position, this.position0);
    const cam = this.object;
    if (typeof cam.fov === "number") {
      cam.fov = this.zoom0;
      cam.updateProjectionMatrix();
    }
    this.dispatchEvent("change");
    this.update();
    this.state = STATE.NONE;
  }
  // Programmatic controls
  pan(deltaX, deltaY) {
    this._pan(deltaX, deltaY);
    this.update();
  }
  dollyIn(dollyScale) {
    this._dollyIn(dollyScale);
    this.update();
  }
  dollyOut(dollyScale) {
    this._dollyOut(dollyScale);
    this.update();
  }
  rotateLeft(angle3) {
    this._rotateLeft(angle3);
    this.update();
  }
  rotateUp(angle3) {
    this._rotateUp(angle3);
    this.update();
  }
  // update(), call every frame when damping/autoRotate are enabled
  update(deltaTime = null) {
    const position = this.object.position;
    vec3_exports.subtract(_v, position, this.target);
    vec3_exports.transformQuat(_v, _v, this._quat);
    spherical_exports.setFromVec3(this._spherical, _v);
    if (this.autoRotate && this.state === STATE.NONE) {
      this._rotateLeft(this._getAutoRotationAngle(deltaTime));
    }
    if (this.enableDamping) {
      this._spherical[1] += this._sphericalDelta[1] * this.dampingFactor;
      this._spherical[2] += this._sphericalDelta[2] * this.dampingFactor;
    } else {
      this._spherical[1] += this._sphericalDelta[1];
      this._spherical[2] += this._sphericalDelta[2];
    }
    let aMin = this.minAzimuthAngle;
    let aMax = this.maxAzimuthAngle;
    if (isFinite(aMin) && isFinite(aMax)) {
      if (aMin < -Math.PI)
        aMin += _twoPI;
      else if (aMin > Math.PI)
        aMin -= _twoPI;
      if (aMax < -Math.PI)
        aMax += _twoPI;
      else if (aMax > Math.PI)
        aMax -= _twoPI;
      if (aMin <= aMax) {
        this._spherical[1] = Math.max(aMin, Math.min(aMax, this._spherical[1]));
      } else {
        this._spherical[1] = this._spherical[1] > (aMin + aMax) / 2 ? Math.max(aMin, this._spherical[1]) : Math.min(aMax, this._spherical[1]);
      }
    }
    this._spherical[2] = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical[2]));
    spherical_exports.makeSafe(this._spherical, this._spherical);
    if (this.enableDamping) {
      vec3_exports.scaleAndAdd(this.target, this.target, this._panOffset, this.dampingFactor);
    } else {
      vec3_exports.add(this.target, this.target, this._panOffset);
    }
    vec3_exports.subtract(this.target, this.target, this.cursor);
    const tLen = vec3_exports.length(this.target);
    const tLenClamped = Math.max(this.minTargetRadius, Math.min(this.maxTargetRadius, tLen));
    if (tLen > 0) {
      vec3_exports.scale(this.target, this.target, tLenClamped / tLen);
    }
    vec3_exports.add(this.target, this.target, this.cursor);
    let zoomChanged = false;
    const isPerspective = _isPerspective(this.object);
    if (this.zoomToCursor && this._performCursorZoom) {
      this._spherical[0] = this._clampDistance(this._spherical[0]);
    } else {
      const prevRadius = this._spherical[0];
      this._spherical[0] = this._clampDistance(this._spherical[0] * this._scale);
      zoomChanged = prevRadius !== this._spherical[0];
    }
    spherical_exports.toVec3(_v, this._spherical);
    vec3_exports.transformQuat(_v, _v, this._quatInverse);
    vec3_exports.add(position, this.target, _v);
    this.object.lookAt(this.target);
    if (this.enableDamping) {
      this._sphericalDelta[1] *= 1 - this.dampingFactor;
      this._sphericalDelta[2] *= 1 - this.dampingFactor;
      vec3_exports.scale(this._panOffset, this._panOffset, 1 - this.dampingFactor);
    } else {
      spherical_exports.set(this._sphericalDelta, 0, 0, 0);
      vec3_exports.set(this._panOffset, 0, 0, 0);
    }
    if (this.zoomToCursor && this._performCursorZoom && isPerspective) {
      const prevRadius = vec3_exports.length(_v);
      const newRadius = this._clampDistance(prevRadius * this._scale);
      const radiusDelta = prevRadius - newRadius;
      if (radiusDelta !== 0) {
        vec3_exports.scaleAndAdd(this.object.position, this.object.position, this._dollyDirection, radiusDelta);
        this.object.updateWorldMatrix();
        zoomChanged = true;
      }
      if (this.screenSpacePanning) {
        mat4GetColumn(_v, this.object.matrix, 2);
        vec3_exports.negate(_v, _v);
        vec3_exports.normalize(_v, _v);
        vec3_exports.scaleAndAdd(this.target, this.object.position, _v, newRadius);
      } else {
        mat4GetColumn(_v, this.object.matrix, 2);
        vec3_exports.negate(_v, _v);
        vec3_exports.normalize(_v, _v);
        const upDot = Math.abs(_v[1]);
        if (upDot < _TILT_LIMIT) {
          this.object.lookAt(this.target);
        } else {
          const denom = _v[1];
          if (Math.abs(denom) > _EPS) {
            const t = (this.target[1] - this.object.position[1]) / denom;
            this.target[0] = this.object.position[0] + _v[0] * t;
            this.target[1] = this.object.position[1] + _v[1] * t;
            this.target[2] = this.object.position[2] + _v[2] * t;
          }
        }
      }
    }
    this._scale = 1;
    this._performCursorZoom = false;
    this.object.updateWorldMatrix();
    this.object.updateViewMatrix();
    const dx = vec3_exports.squaredDistance(this._lastPosition, this.object.position);
    const dq = 8 * (1 - Math.abs(this._lastQuaternion[0] * this.object.quaternion[0] + this._lastQuaternion[1] * this.object.quaternion[1] + this._lastQuaternion[2] * this.object.quaternion[2] + this._lastQuaternion[3] * this.object.quaternion[3]));
    const dt = vec3_exports.squaredDistance(this._lastTargetPosition, this.target);
    if (zoomChanged || dx > _EPS || dq > _EPS || dt > _EPS) {
      this.dispatchEvent("change");
      vec3_exports.copy(this._lastPosition, this.object.position);
      quat_exports.copy(this._lastQuaternion, this.object.quaternion);
      vec3_exports.copy(this._lastTargetPosition, this.target);
      return true;
    }
    return false;
  }
  // Private helpers
  /** @internal */
  _getAutoRotationAngle(deltaTime) {
    if (deltaTime !== null) {
      return _twoPI / 60 * this.autoRotateSpeed * deltaTime;
    }
    return _twoPI / 60 / 60 * this.autoRotateSpeed;
  }
  /** @internal */
  _getZoomScale(delta) {
    const normalizedDelta = Math.abs(delta * 0.01);
    return Math.pow(0.95, this.zoomSpeed * normalizedDelta);
  }
  _rotateLeft(angle3) {
    this._sphericalDelta[1] -= angle3;
  }
  _rotateUp(angle3) {
    this._sphericalDelta[2] -= angle3;
  }
  /** @internal */
  _panLeft(distance3, objectMatrix) {
    mat4GetColumn(_v, objectMatrix, 0);
    vec3_exports.scale(_v, _v, -distance3);
    vec3_exports.add(this._panOffset, this._panOffset, _v);
  }
  /** @internal */
  _panUp(distance3, objectMatrix) {
    if (this.screenSpacePanning) {
      mat4GetColumn(_v, objectMatrix, 1);
    } else {
      mat4GetColumn(_v, objectMatrix, 0);
      const up = [0, 1, 0];
      vec3_exports.cross(_v, up, _v);
    }
    vec3_exports.scale(_v, _v, distance3);
    vec3_exports.add(this._panOffset, this._panOffset, _v);
  }
  // deltaX and deltaY in pixels (right/down positive)
  _pan(deltaX, deltaY) {
    const element2 = this.domElement;
    const cam = this.object;
    if (_isPerspective(this.object) && element2) {
      const position = this.object.position;
      vec3_exports.subtract(_v, position, this.target);
      let targetDistance = vec3_exports.length(_v);
      targetDistance *= Math.tan(cam.fov / 2);
      this._panLeft(2 * deltaX * targetDistance / element2.clientHeight, this.object.matrix);
      this._panUp(2 * deltaY * targetDistance / element2.clientHeight, this.object.matrix);
    } else {
      console.warn("OrbitControls: unknown camera type, pan disabled.");
      this.enablePan = false;
    }
  }
  _dollyOut(dollyScale) {
    this._scale /= dollyScale;
  }
  _dollyIn(dollyScale) {
    this._scale *= dollyScale;
  }
  /** @internal */
  _updateZoomParameters(x, y) {
    if (!this.zoomToCursor || !this.domElement)
      return;
    this._performCursorZoom = true;
    const rect = this.domElement.getBoundingClientRect();
    const dx = x - rect.left;
    const dy = y - rect.top;
    this._mouse[0] = dx / rect.width * 2 - 1;
    this._mouse[1] = -(dy / rect.height) * 2 + 1;
    vec3_exports.subtract(this._dollyDirection, this.target, this.object.position);
    vec3_exports.normalize(this._dollyDirection, this._dollyDirection);
  }
  /** @internal */
  _clampDistance(dist3) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, dist3));
  }
  // mouse event handlers
  _handleMouseDownRotate(event) {
    this._rotateStart[0] = event.clientX;
    this._rotateStart[1] = event.clientY;
  }
  _handleMouseDownDolly(event) {
    this._updateZoomParameters(event.clientX, event.clientY);
    this._dollyStart[0] = event.clientX;
    this._dollyStart[1] = event.clientY;
  }
  _handleMouseDownPan(event) {
    this._panStart[0] = event.clientX;
    this._panStart[1] = event.clientY;
  }
  _handleMouseMoveRotate(event) {
    this._rotateEnd[0] = event.clientX;
    this._rotateEnd[1] = event.clientY;
    this._rotateDelta[0] = (this._rotateEnd[0] - this._rotateStart[0]) * this.rotateSpeed;
    this._rotateDelta[1] = (this._rotateEnd[1] - this._rotateStart[1]) * this.rotateSpeed;
    const element2 = this.domElement;
    const height = element2 ? element2.clientHeight : 1;
    this._rotateLeft(_twoPI * this._rotateDelta[0] / height);
    this._rotateUp(_twoPI * this._rotateDelta[1] / height);
    this._rotateStart[0] = this._rotateEnd[0];
    this._rotateStart[1] = this._rotateEnd[1];
    this.update();
  }
  _handleMouseMoveDolly(event) {
    this._dollyEnd[0] = event.clientX;
    this._dollyEnd[1] = event.clientY;
    this._dollyDelta[0] = this._dollyEnd[0] - this._dollyStart[0];
    this._dollyDelta[1] = this._dollyEnd[1] - this._dollyStart[1];
    if (this._dollyDelta[1] > 0) {
      this._dollyOut(this._getZoomScale(this._dollyDelta[1]));
    } else if (this._dollyDelta[1] < 0) {
      this._dollyIn(this._getZoomScale(this._dollyDelta[1]));
    }
    this._dollyStart[0] = this._dollyEnd[0];
    this._dollyStart[1] = this._dollyEnd[1];
    this.update();
  }
  _handleMouseMovePan(event) {
    this._panEnd[0] = event.clientX;
    this._panEnd[1] = event.clientY;
    this._panDelta[0] = (this._panEnd[0] - this._panStart[0]) * this.panSpeed;
    this._panDelta[1] = (this._panEnd[1] - this._panStart[1]) * this.panSpeed;
    this._pan(this._panDelta[0], this._panDelta[1]);
    this._panStart[0] = this._panEnd[0];
    this._panStart[1] = this._panEnd[1];
    this.update();
  }
  _handleMouseWheel(event) {
    this._updateZoomParameters(event.clientX, event.clientY);
    if (event.deltaY < 0) {
      this._dollyIn(this._getZoomScale(event.deltaY));
    } else if (event.deltaY > 0) {
      this._dollyOut(this._getZoomScale(event.deltaY));
    }
    this.update();
  }
  _handleKeyDown(event) {
    let needsUpdate = false;
    switch (event.code) {
      case this.keys.UP:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            const h = this.domElement ? this.domElement.clientHeight : 1;
            this._rotateUp(_twoPI * this.keyRotateSpeed / h);
          }
        } else if (this.enablePan) {
          this._pan(0, this.keyPanSpeed);
        }
        needsUpdate = true;
        break;
      case this.keys.BOTTOM:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            const h = this.domElement ? this.domElement.clientHeight : 1;
            this._rotateUp(-_twoPI * this.keyRotateSpeed / h);
          }
        } else if (this.enablePan) {
          this._pan(0, -this.keyPanSpeed);
        }
        needsUpdate = true;
        break;
      case this.keys.LEFT:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            const h = this.domElement ? this.domElement.clientHeight : 1;
            this._rotateLeft(_twoPI * this.keyRotateSpeed / h);
          }
        } else if (this.enablePan) {
          this._pan(this.keyPanSpeed, 0);
        }
        needsUpdate = true;
        break;
      case this.keys.RIGHT:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            const h = this.domElement ? this.domElement.clientHeight : 1;
            this._rotateLeft(-_twoPI * this.keyRotateSpeed / h);
          }
        } else if (this.enablePan) {
          this._pan(-this.keyPanSpeed, 0);
        }
        needsUpdate = true;
        break;
    }
    if (needsUpdate) {
      event.preventDefault();
      this.update();
    }
  }
  // touch event handlers
  _handleTouchStartRotate(event) {
    if (this._pointers.length === 1) {
      this._rotateStart[0] = event.pageX;
      this._rotateStart[1] = event.pageY;
    } else {
      const pos = this._getSecondPointerPosition(event);
      this._rotateStart[0] = 0.5 * (event.pageX + pos[0]);
      this._rotateStart[1] = 0.5 * (event.pageY + pos[1]);
    }
  }
  _handleTouchStartPan(event) {
    if (this._pointers.length === 1) {
      this._panStart[0] = event.pageX;
      this._panStart[1] = event.pageY;
    } else {
      const pos = this._getSecondPointerPosition(event);
      this._panStart[0] = 0.5 * (event.pageX + pos[0]);
      this._panStart[1] = 0.5 * (event.pageY + pos[1]);
    }
  }
  _handleTouchStartDolly(event) {
    const pos = this._getSecondPointerPosition(event);
    const dx = event.pageX - pos[0];
    const dy = event.pageY - pos[1];
    this._dollyStart[0] = 0;
    this._dollyStart[1] = Math.sqrt(dx * dx + dy * dy);
  }
  _handleTouchStartDollyPan(event) {
    if (this.enableZoom)
      this._handleTouchStartDolly(event);
    if (this.enablePan)
      this._handleTouchStartPan(event);
  }
  _handleTouchStartDollyRotate(event) {
    if (this.enableZoom)
      this._handleTouchStartDolly(event);
    if (this.enableRotate)
      this._handleTouchStartRotate(event);
  }
  _handleTouchMoveRotate(event) {
    if (this._pointers.length === 1) {
      this._rotateEnd[0] = event.pageX;
      this._rotateEnd[1] = event.pageY;
    } else {
      const pos = this._getSecondPointerPosition(event);
      this._rotateEnd[0] = 0.5 * (event.pageX + pos[0]);
      this._rotateEnd[1] = 0.5 * (event.pageY + pos[1]);
    }
    this._rotateDelta[0] = (this._rotateEnd[0] - this._rotateStart[0]) * this.rotateSpeed;
    this._rotateDelta[1] = (this._rotateEnd[1] - this._rotateStart[1]) * this.rotateSpeed;
    const h = this.domElement ? this.domElement.clientHeight : 1;
    this._rotateLeft(_twoPI * this._rotateDelta[0] / h);
    this._rotateUp(_twoPI * this._rotateDelta[1] / h);
    this._rotateStart[0] = this._rotateEnd[0];
    this._rotateStart[1] = this._rotateEnd[1];
  }
  _handleTouchMovePan(event) {
    if (this._pointers.length === 1) {
      this._panEnd[0] = event.pageX;
      this._panEnd[1] = event.pageY;
    } else {
      const pos = this._getSecondPointerPosition(event);
      this._panEnd[0] = 0.5 * (event.pageX + pos[0]);
      this._panEnd[1] = 0.5 * (event.pageY + pos[1]);
    }
    this._panDelta[0] = (this._panEnd[0] - this._panStart[0]) * this.panSpeed;
    this._panDelta[1] = (this._panEnd[1] - this._panStart[1]) * this.panSpeed;
    this._pan(this._panDelta[0], this._panDelta[1]);
    this._panStart[0] = this._panEnd[0];
    this._panStart[1] = this._panEnd[1];
  }
  _handleTouchMoveDolly(event) {
    const pos = this._getSecondPointerPosition(event);
    const dx = event.pageX - pos[0];
    const dy = event.pageY - pos[1];
    const distance3 = Math.sqrt(dx * dx + dy * dy);
    this._dollyEnd[0] = 0;
    this._dollyEnd[1] = distance3;
    this._dollyDelta[0] = 0;
    this._dollyDelta[1] = Math.pow(this._dollyEnd[1] / this._dollyStart[1], this.zoomSpeed);
    this._dollyOut(this._dollyDelta[1]);
    this._dollyStart[0] = this._dollyEnd[0];
    this._dollyStart[1] = this._dollyEnd[1];
    const centerX = (event.pageX + pos[0]) * 0.5;
    const centerY = (event.pageY + pos[1]) * 0.5;
    this._updateZoomParameters(centerX, centerY);
  }
  _handleTouchMoveDollyPan(event) {
    if (this.enableZoom)
      this._handleTouchMoveDolly(event);
    if (this.enablePan)
      this._handleTouchMovePan(event);
  }
  _handleTouchMoveDollyRotate(event) {
    if (this.enableZoom)
      this._handleTouchMoveDolly(event);
    if (this.enableRotate)
      this._handleTouchMoveRotate(event);
  }
  // pointer tracking
  _addPointer(event) {
    this._pointers.push(event.pointerId);
  }
  _removePointer(event) {
    delete this._pointerPositions[event.pointerId];
    const idx = this._pointers.indexOf(event.pointerId);
    if (idx !== -1)
      this._pointers.splice(idx, 1);
  }
  _isTrackingPointer(event) {
    return this._pointers.includes(event.pointerId);
  }
  _trackPointer(event) {
    let pos = this._pointerPositions[event.pointerId];
    if (pos === void 0) {
      pos = vec2_exports.create();
      this._pointerPositions[event.pointerId] = pos;
    }
    pos[0] = event.pageX;
    pos[1] = event.pageY;
  }
  _getSecondPointerPosition(event) {
    const pointerId = event.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[pointerId] ?? vec2_exports.create();
  }
  _customWheelEvent(event) {
    const newEvent = {
      clientX: event.clientX,
      clientY: event.clientY,
      deltaY: event.deltaY
    };
    switch (event.deltaMode) {
      case 1:
        newEvent.deltaY *= 16;
        break;
      case 2:
        newEvent.deltaY *= 100;
        break;
    }
    if (event.ctrlKey && !this._controlActive) {
      newEvent.deltaY *= 10;
    }
    return newEvent;
  }
};
function _isPerspective(camera2) {
  return typeof camera2.fov === "number";
}
function _onPointerDown(event) {
  if (!this.enabled)
    return;
  if (this._pointers.length === 0) {
    const el2 = this.domElement;
    el2.setPointerCapture(event.pointerId);
    const doc = el2.ownerDocument ?? el2;
    doc.addEventListener("pointermove", this._onPointerMove);
    doc.addEventListener("pointerup", this._onPointerUp);
  }
  if (this._isTrackingPointer(event))
    return;
  this._addPointer(event);
  if (event.pointerType === "touch") {
    this._onTouchStart(event);
  } else {
    this._onMouseDown(event);
  }
  if (this._cursorStyle === "grab") {
    this.domElement.style.cursor = "grabbing";
  }
}
function _onPointerMove(event) {
  if (!this.enabled)
    return;
  if (event.pointerType === "touch") {
    this._onTouchMove(event);
  } else {
    this._onMouseMove(event);
  }
}
function _onPointerUp(event) {
  this._removePointer(event);
  if (this._pointers.length === 0) {
    const el2 = this.domElement;
    el2.releasePointerCapture(event.pointerId);
    const doc = el2.ownerDocument ?? el2;
    doc.removeEventListener("pointermove", this._onPointerMove);
    doc.removeEventListener("pointerup", this._onPointerUp);
    this.dispatchEvent("end");
    this.state = STATE.NONE;
    if (this._cursorStyle === "grab") {
      el2.style.cursor = "grab";
    }
  } else if (this._pointers.length === 1) {
    const pointerId = this._pointers[0];
    const pos = this._pointerPositions[pointerId];
    if (pos) {
      this._onTouchStart({
        pointerId,
        pageX: pos[0],
        pageY: pos[1],
        pointerType: "touch"
      });
    }
  }
}
function _onMouseDown(event) {
  let mouseAction;
  switch (event.button) {
    case 0:
      mouseAction = this.mouseButtons.LEFT;
      break;
    case 1:
      mouseAction = this.mouseButtons.MIDDLE;
      break;
    case 2:
      mouseAction = this.mouseButtons.RIGHT;
      break;
    default:
      mouseAction = -1;
  }
  switch (mouseAction) {
    case MOUSE.DOLLY:
      if (!this.enableZoom)
        return;
      this._handleMouseDownDolly(event);
      this.state = STATE.DOLLY;
      break;
    case MOUSE.ROTATE:
      if (event.ctrlKey || event.metaKey || event.shiftKey) {
        if (!this.enablePan)
          return;
        this._handleMouseDownPan(event);
        this.state = STATE.PAN;
      } else {
        if (!this.enableRotate)
          return;
        this._handleMouseDownRotate(event);
        this.state = STATE.ROTATE;
      }
      break;
    case MOUSE.PAN:
      if (event.ctrlKey || event.metaKey || event.shiftKey) {
        if (!this.enableRotate)
          return;
        this._handleMouseDownRotate(event);
        this.state = STATE.ROTATE;
      } else {
        if (!this.enablePan)
          return;
        this._handleMouseDownPan(event);
        this.state = STATE.PAN;
      }
      break;
    default:
      this.state = STATE.NONE;
  }
  if (this.state !== STATE.NONE) {
    this.dispatchEvent("start");
  }
}
function _onMouseMove(event) {
  switch (this.state) {
    case STATE.ROTATE:
      if (!this.enableRotate)
        return;
      this._handleMouseMoveRotate(event);
      break;
    case STATE.DOLLY:
      if (!this.enableZoom)
        return;
      this._handleMouseMoveDolly(event);
      break;
    case STATE.PAN:
      if (!this.enablePan)
        return;
      this._handleMouseMovePan(event);
      break;
  }
}
function _onMouseWheel(event) {
  if (!this.enabled || !this.enableZoom || this.state !== STATE.NONE)
    return;
  event.preventDefault();
  this.dispatchEvent("start");
  this._handleMouseWheel(this._customWheelEvent(event));
  this.dispatchEvent("end");
}
function _onKeyDown(event) {
  if (!this.enabled)
    return;
  this._handleKeyDown(event);
}
function _onTouchStart(event) {
  this._trackPointer(event);
  switch (this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case TOUCH.ROTATE:
          if (!this.enableRotate)
            return;
          this._handleTouchStartRotate(event);
          this.state = STATE.TOUCH_ROTATE;
          break;
        case TOUCH.PAN:
          if (!this.enablePan)
            return;
          this._handleTouchStartPan(event);
          this.state = STATE.TOUCH_PAN;
          break;
        default:
          this.state = STATE.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case TOUCH.DOLLY_PAN:
          if (!this.enableZoom && !this.enablePan)
            return;
          this._handleTouchStartDollyPan(event);
          this.state = STATE.TOUCH_DOLLY_PAN;
          break;
        case TOUCH.DOLLY_ROTATE:
          if (!this.enableZoom && !this.enableRotate)
            return;
          this._handleTouchStartDollyRotate(event);
          this.state = STATE.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = STATE.NONE;
      }
      break;
    default:
      this.state = STATE.NONE;
  }
  if (this.state !== STATE.NONE) {
    this.dispatchEvent("start");
  }
}
function _onTouchMove(event) {
  this._trackPointer(event);
  switch (this.state) {
    case STATE.TOUCH_ROTATE:
      if (!this.enableRotate)
        return;
      this._handleTouchMoveRotate(event);
      this.update();
      break;
    case STATE.TOUCH_PAN:
      if (!this.enablePan)
        return;
      this._handleTouchMovePan(event);
      this.update();
      break;
    case STATE.TOUCH_DOLLY_PAN:
      if (!this.enableZoom && !this.enablePan)
        return;
      this._handleTouchMoveDollyPan(event);
      this.update();
      break;
    case STATE.TOUCH_DOLLY_ROTATE:
      if (!this.enableZoom && !this.enableRotate)
        return;
      this._handleTouchMoveDollyRotate(event);
      this.update();
      break;
    default:
      this.state = STATE.NONE;
  }
}
function _onContextMenu(event) {
  if (!this.enabled)
    return;
  event.preventDefault();
}
function _interceptControlDown(event) {
  if (event.key === "Control") {
    this._controlActive = true;
    const doc = this.domElement.getRootNode();
    doc.addEventListener("keyup", this._interceptControlUp, {
      passive: true,
      capture: true
    });
  }
}
function _interceptControlUp(event) {
  if (event.key === "Control") {
    this._controlActive = false;
    const doc = this.domElement.getRootNode();
    doc.removeEventListener("keyup", this._interceptControlUp, {
      capture: true
    });
  }
}
function rayTriangleIntersection(origin, direction, a, b, c, backfaceCulling) {
  const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
  const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
  const nx = e1y * e2z - e1z * e2y;
  const ny = e1z * e2x - e1x * e2z;
  const nz = e1x * e2y - e1y * e2x;
  let DdN = direction[0] * nx + direction[1] * ny + direction[2] * nz;
  let sign3;
  if (DdN > 0) {
    sign3 = 1;
  } else if (DdN < 0) {
    sign3 = -1;
    DdN = -DdN;
  } else {
    return null;
  }
  const diffx = origin[0] - a[0];
  const diffy = origin[1] - a[1];
  const diffz = origin[2] - a[2];
  const DdQxE2 = sign3 * (direction[0] * (diffy * e2z - diffz * e2y) + direction[1] * (diffz * e2x - diffx * e2z) + direction[2] * (diffx * e2y - diffy * e2x));
  if (DdQxE2 < 0)
    return null;
  const DdE1xQ = sign3 * (direction[0] * (e1y * diffz - e1z * diffy) + direction[1] * (e1z * diffx - e1x * diffz) + direction[2] * (e1x * diffy - e1y * diffx));
  if (DdE1xQ < 0)
    return null;
  if (DdQxE2 + DdE1xQ > DdN)
    return null;
  const QdN = -sign3 * (diffx * nx + diffy * ny + diffz * nz);
  if (QdN < 0)
    return null;
  return QdN / DdN;
}
function rayIntersectsBox3(origin, direction, aabb, maxT) {
  let tmin = 0;
  let tmax = maxT;
  for (let i = 0; i < 3; i++) {
    let lo = aabb[i];
    let hi = aabb[i + 3];
    if (hi - lo < 1e-4) {
      const mid = (lo + hi) * 0.5;
      lo = mid - 5e-5;
      hi = mid + 5e-5;
    }
    const d2 = direction[i];
    if (Math.abs(d2) < 1e-10) {
      if (origin[i] < lo || origin[i] > hi) {
        return false;
      }
    } else {
      const invD = 1 / d2;
      let t0 = (lo - origin[i]) * invD;
      let t1 = (hi - origin[i]) * invD;
      if (invD < 0) {
        const tmp = t0;
        t0 = t1;
        t1 = tmp;
      }
      tmin = Math.max(tmin, t0);
      tmax = Math.min(tmax, t1);
      if (tmax < tmin)
        return false;
    }
  }
  return true;
}
var _target = [0, 0, 0];
var _direction = [0, 0, 0];
var Raycaster = class {
  ray;
  near;
  far;
  camera = null;
  constructor(origin, direction, near = 0, far = Infinity) {
    this.ray = { origin: [0, 0, 0], direction: [0, 0, 0] };
    if (origin)
      vec3_exports.copy(this.ray.origin, origin);
    if (direction)
      vec3_exports.copy(this.ray.direction, direction);
    this.near = near;
    this.far = far;
  }
  set(origin, direction) {
    vec3_exports.copy(this.ray.origin, origin);
    vec3_exports.copy(this.ray.direction, direction);
  }
  setFromCamera(coords, camera2) {
    const isOrthographic = camera2.isOrthographicCamera === true;
    if (isOrthographic) {
      unproject(this.ray.origin, [coords[0], coords[1], 0], camera2);
      const e = camera2.matrixWorld;
      vec3_exports.set(_direction, -e[8], -e[9], -e[10]);
      vec3_exports.normalize(this.ray.direction, _direction);
    } else {
      mat4_exports.getTranslation(this.ray.origin, camera2.matrixWorld);
      unproject(_target, [coords[0], coords[1], 1], camera2);
      vec3_exports.subtract(_direction, _target, this.ray.origin);
      vec3_exports.normalize(this.ray.direction, _direction);
    }
    this.near = camera2.near;
    this.far = camera2.far;
  }
  intersectObject(object, recursive = true, intersects = []) {
    intersect$1(object, this, intersects, recursive);
    intersects.sort(ascSort);
    return intersects;
  }
  intersectObjects(objects, recursive = true, intersects = []) {
    for (const object of objects) {
      intersect$1(object, this, intersects, recursive);
    }
    intersects.sort(ascSort);
    return intersects;
  }
};
function ascSort(a, b) {
  return a.distance - b.distance;
}
function intersect$1(object, raycaster, intersects, recursive) {
  object.raycast(raycaster, intersects);
  if (recursive) {
    for (const child of object.children) {
      intersect$1(child, raycaster, intersects, true);
    }
  }
}
var _inverseMatrix = mat4_exports.create();
var _localRay = { origin: [0, 0, 0], direction: [0, 0, 0] };
var _intersectionPoint = [0, 0, 0];
var _intersectionPointWorld = [0, 0, 0];
var _vA = [0, 0, 0];
var _vB = [0, 0, 0];
var _vC = [0, 0, 0];
var _edge1 = [0, 0, 0];
var _edge2 = [0, 0, 0];
var _faceNormal = [0, 0, 0];
function transformRayToLocalSpace(raycaster, matrixWorld) {
  mat4_exports.invert(_inverseMatrix, matrixWorld);
  vec3_exports.transformMat4(_localRay.origin, raycaster.ray.origin, _inverseMatrix);
  const m = _inverseMatrix;
  const dx = raycaster.ray.direction[0];
  const dy = raycaster.ray.direction[1];
  const dz = raycaster.ray.direction[2];
  _localRay.direction[0] = m[0] * dx + m[4] * dy + m[8] * dz;
  _localRay.direction[1] = m[1] * dx + m[5] * dy + m[9] * dz;
  _localRay.direction[2] = m[2] * dx + m[6] * dy + m[10] * dz;
  vec3_exports.normalize(_localRay.direction, _localRay.direction);
  return _localRay;
}
function checkTriangleIntersection(object, raycaster, localRay, matrixWorld, a, b, c, positions, indices, uvs, intersects, faceIndex) {
  const ia = indices ? indices[a] : a;
  const ib = indices ? indices[b] : b;
  const ic = indices ? indices[c] : c;
  vec3_exports.fromBuffer(_vA, positions, ia * 3);
  vec3_exports.fromBuffer(_vB, positions, ib * 3);
  vec3_exports.fromBuffer(_vC, positions, ic * 3);
  const t = rayTriangleIntersection(localRay.origin, localRay.direction, _vA, _vB, _vC);
  if (t === null)
    return;
  vec3_exports.scaleAndAdd(_intersectionPoint, localRay.origin, localRay.direction, t);
  vec3_exports.transformMat4(_intersectionPointWorld, _intersectionPoint, matrixWorld);
  const distance3 = vec3_exports.distance(raycaster.ray.origin, _intersectionPointWorld);
  if (distance3 < raycaster.near || distance3 > raycaster.far)
    return;
  vec3_exports.subtract(_edge1, _vB, _vA);
  vec3_exports.subtract(_edge2, _vC, _vA);
  vec3_exports.cross(_faceNormal, _edge1, _edge2);
  vec3_exports.normalize(_faceNormal, _faceNormal);
  const intersection = {
    distance: distance3,
    point: vec3_exports.clone(_intersectionPointWorld),
    object,
    faceIndex,
    face: {
      a: ia,
      b: ib,
      c: ic,
      normal: vec3_exports.clone(_faceNormal)
    }
  };
  if (uvs) {
    const uv2 = computeBarycentricUV(_intersectionPoint, _vA, _vB, _vC, ia, ib, ic, uvs);
    if (uv2)
      intersection.uv = uv2;
  }
  intersects.push(intersection);
}
function computeBarycentricUV(point, vA, vB, vC, ia, ib, ic, uvs) {
  const v0 = [0, 0, 0];
  const v1 = [0, 0, 0];
  const v2 = [0, 0, 0];
  vec3_exports.subtract(v0, vC, vA);
  vec3_exports.subtract(v1, vB, vA);
  vec3_exports.subtract(v2, point, vA);
  const dot00 = vec3_exports.dot(v0, v0);
  const dot01 = vec3_exports.dot(v0, v1);
  const dot02 = vec3_exports.dot(v0, v2);
  const dot11 = vec3_exports.dot(v1, v1);
  const dot12 = vec3_exports.dot(v1, v2);
  const denom = dot00 * dot11 - dot01 * dot01;
  if (Math.abs(denom) < 1e-10)
    return null;
  const invDenom = 1 / denom;
  const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
  const v = (dot00 * dot12 - dot01 * dot02) * invDenom;
  const w = 1 - u - v;
  const uvA_u = uvs[ia * 2];
  const uvA_v = uvs[ia * 2 + 1];
  const uvB_u = uvs[ib * 2];
  const uvB_v = uvs[ib * 2 + 1];
  const uvC_u = uvs[ic * 2];
  const uvC_v = uvs[ic * 2 + 1];
  return [
    w * uvA_u + v * uvB_u + u * uvC_u,
    w * uvA_v + v * uvB_v + u * uvC_v
  ];
}
var _worldSphereCenter = [0, 0, 0];
var Mesh = class extends Object3D {
  isMesh = true;
  geometry;
  material;
  count = 1;
  /**
   * Optional batched draw list. When set, the renderer issues one instanced draw per entry
   * (a CPU loop) instead of the single `drawRange` + `count` draw, and `count`/`drawRange`
   * are ignored. All entries share this mesh's `geometry` + `material` (one pipeline). An
   * empty array draws nothing. Entries must match the mesh's geometry (indexed vs non-indexed).
   */
  draws;
  frustumCulled = true;
  constructor(geometry, material) {
    super();
    this.geometry = geometry;
    this.material = material;
  }
  raycast(raycaster, intersects) {
    const geometry = this.geometry;
    const matrixWorld = this.matrixWorld;
    const positionBuffer = geometry.getBuffer("position");
    if (!positionBuffer?.array)
      return;
    const positions = positionBuffer.array;
    if (geometry.boundingSphere) {
      const sphere = geometry.boundingSphere;
      vec3_exports.transformMat4(_worldSphereCenter, sphere.center, matrixWorld);
      const sx = Math.hypot(matrixWorld[0], matrixWorld[1], matrixWorld[2]);
      const sy = Math.hypot(matrixWorld[4], matrixWorld[5], matrixWorld[6]);
      const sz = Math.hypot(matrixWorld[8], matrixWorld[9], matrixWorld[10]);
      const worldRadius = sphere.radius * Math.max(sx, sy, sz);
      const rayToCenter = [0, 0, 0];
      vec3_exports.subtract(rayToCenter, _worldSphereCenter, raycaster.ray.origin);
      const tca = vec3_exports.dot(rayToCenter, raycaster.ray.direction);
      const d2 = vec3_exports.dot(rayToCenter, rayToCenter) - tca * tca;
      if (d2 > worldRadius * worldRadius)
        return;
    }
    const localRay = transformRayToLocalSpace(raycaster, matrixWorld);
    if (geometry.boundingBox) {
      if (!rayIntersectsBox3(localRay.origin, localRay.direction, geometry.boundingBox, raycaster.far))
        return;
    }
    const indexBuffer = geometry.index;
    const indices = indexBuffer?.array ?? null;
    const uvBuffer = geometry.getBuffer("uv");
    const uvs = uvBuffer?.array ?? null;
    if (indices) {
      const count = Math.min(indices.length, geometry.drawRange.start + (geometry.drawRange.count === Infinity ? indices.length : geometry.drawRange.count));
      for (let i = geometry.drawRange.start; i < count; i += 3) {
        checkTriangleIntersection(this, raycaster, localRay, matrixWorld, i, i + 1, i + 2, positions, indices, uvs, intersects, Math.floor(i / 3));
      }
    } else {
      const vertexCount = positions.length / 3;
      const count = Math.min(vertexCount, geometry.drawRange.start + (geometry.drawRange.count === Infinity ? vertexCount : geometry.drawRange.count));
      for (let i = geometry.drawRange.start; i < count; i += 3) {
        checkTriangleIntersection(this, raycaster, localRay, matrixWorld, i, i + 1, i + 2, positions, null, uvs, intersects, Math.floor(i / 3));
      }
    }
  }
};
var Geometry = class {
  /** Buffers mapped by name. Can be vertex attributes, storage buffers, or any buffer type. @see setBuffer() @see removeBuffer() */
  buffers = /* @__PURE__ */ new Map();
  /** Optional index buffer. Must have 'index' usage. @see setIndex(). */
  index = void 0;
  /**
   * Range of vertices/indices to draw.
   * `start` maps to `firstVertex` (non-indexed) or `firstIndex` (indexed).
   * `count` is the number of vertices/indices. Defaults to `Infinity` (full buffer).
   */
  drawRange = { start: 0, count: Infinity };
  /** Geometry ersion counter. Auto-incremented when buffers are added/removed */
  version = 0;
  /**
   * Optional indirect draw buffer. When set, the renderer calls
   * drawIndirect / drawIndexedIndirect using this buffer instead of
   * draw / drawIndexed. `mesh.count` is ignored when this is set.
   * Must have 'indirect' usage.
   * @see setIndirect
   */
  indirect = void 0;
  /**
   * Byte offset into the indirect buffer where draw parameters begin.
   * Useful when non-indirect data precedes the DrawIndirect/DrawIndexedIndirect structs.
   * Defaults to 0.
   */
  indirectOffset = 0;
  /**
   * Number of indirect draws to issue from `indirect`. Defaults to `undefined`,
   * meaning "use the full buffer" (`indirect.count`). Set this when the buffer
   * is pre-sized to a capacity and only a prefix of entries are active,
   * avoids padding unused slots with zero-instance entries.
   *
   * When stable WebGPU multi-draw lands, this is the natural place to map to
   * the native `drawCount` parameter, same semantics, same field.
   */
  indirectDrawCount = void 0;
  /**
   * Axis-aligned bounding box in local space.
   * Set by createBoxGeometry / createSphereGeometry / createPlaneGeometry.
   * You may set this manually for custom geometry to enable frustum culling.
   */
  boundingBox = void 0;
  /**
   * Bounding sphere in local space.
   * Set by createBoxGeometry / createSphereGeometry / createPlaneGeometry.
   * You may set this manually for custom geometry to enable frustum culling.
   */
  boundingSphere = void 0;
  /**
   * Set to true after dispose() is called.
   * The renderer checks this flag to skip rendering and clean up GPU resources.
   */
  disposed = false;
  /**
   * Internal callback set by the renderer to clean up GPU resources.
   * @internal
   */
  _onDispose = null;
  /**
   * Get a named buffer with optional type narrowing.
   */
  getBuffer(name) {
    return this.buffers.get(name);
  }
  /**
   * Set a named buffer.
   * Works for vertex attributes, storage buffers, or any buffer type.
   * Automatically bumps version when a new buffer name is added.
   * For REF_COUNTED buffers, increments usage count.
   *
   * @example Vertex attribute
   * geometry.setBuffer('position', new GpuBuffer(d.vec3f, { data: positions, usage: 'vertex' }));
   *
   * @example Storage buffer
   * geometry.setBuffer('particles', new GpuBuffer(d.array(Particle), { data: new Float32Array(1000 * stride), usage: 'storage' }));
   */
  setBuffer(name, buffer) {
    const existing = this.buffers.get(name);
    if (existing && existing !== buffer) {
      existing.decreaseUsages();
    }
    const isNew = !existing;
    this.buffers.set(name, buffer);
    if (existing !== buffer) {
      buffer.increaseUsages();
    }
    if (isNew) {
      this.version++;
    }
    return this;
  }
  /**
   * Remove a buffer by name.
   * Automatically bumps version when a buffer is removed.
   * For REF_COUNTED buffers, decrements usage count.
   */
  removeBuffer(name) {
    const buffer = this.buffers.get(name);
    if (buffer) {
      buffer.decreaseUsages();
      this.buffers.delete(name);
      this.version++;
    }
    return this;
  }
  /**
   * Set the indirect draw buffer.
   * For REF_COUNTED buffers, manages usage count properly.
   * @param buffer The indirect buffer, or undefined to clear.
   * @param offset Byte offset into the buffer where draw parameters begin.
   */
  setIndirect(buffer, offset2 = 0) {
    const existing = this.indirect;
    if (existing && existing !== buffer) {
      existing.decreaseUsages();
    }
    this.indirect = buffer;
    this.indirectOffset = offset2;
    if (buffer && existing !== buffer) {
      buffer.increaseUsages();
    }
    return this;
  }
  /**
   * Set the index buffer.
   * For REF_COUNTED buffers, manages usage count properly.
   * @param buffer The index buffer, or undefined to clear. Must have 'index' usage.
   */
  setIndex(buffer) {
    const existing = this.index;
    if (existing && existing !== buffer) {
      existing.decreaseUsages();
    }
    this.index = buffer;
    if (buffer && existing !== buffer) {
      buffer.increaseUsages();
    }
    return this;
  }
  /**
   * Frees GPU-related resources allocated for this geometry.
   * For REF_COUNTED buffers, decrements usage count (may trigger buffer disposal).
   * Call this method when the geometry is no longer used.
   */
  dispose() {
    if (this.disposed)
      return;
    this.disposed = true;
    for (const buffer of this.buffers.values()) {
      buffer.decreaseUsages();
    }
    this.index?.decreaseUsages();
    this.indirect?.decreaseUsages();
    this._onDispose?.();
  }
};
var Material = class {
  /** Material name, for debugging. */
  name;
  /** Vertex node. Use `positionClip` for standard MVP transform. */
  vertex;
  /** Fragment output. Can be vec4f, OutputStructNode for MRT, or undefined for depth-only. */
  fragment;
  /** f32 depth override, written to @builtin(frag_depth) */
  depth;
  /** Controls draw sort order (opaque vs transparent) AND the default for depthWrite. */
  transparent;
  /** Optional blend state. Only meaningful when transparent=true or custom blending. */
  blend;
  /** Whether the fragment shader writes color. When false, the color target's write mask is 0. */
  colorWrite;
  /** Whether depth testing is active. When false, depthCompare is forced to 'always'. */
  depthTest;
  /** Whether to write to the depth buffer. Default: true for opaque, false for transparent. */
  depthWrite;
  /** Depth comparison function. Default 'less'. Forced to 'always' when depthTest=false. */
  depthCompare;
  /** Back-face culling mode. Default 'back'. */
  cullMode;
  /** Alpha-to-coverage. Meaningful only when renderer.samples > 1. Default false. */
  alphaToCoverage;
  /** Constant depth bias in depth buffer precision steps. Default 0. */
  depthBias;
  /** Depth bias scaled by the fragment's slope (dz/dx, dz/dy). Default 0. */
  depthBiasSlopeScale;
  /** Maximum absolute depth bias value. Default 0 (no clamp). */
  depthBiasClamp;
  /** Whether the stencil test is active. When false, the pipeline uses a no-op stencil state. */
  stencilTest;
  /** Stencil comparison function. Only used when stencilTest=true. */
  stencilFunc;
  /** Reference value the stencil test compares against; applied via setStencilReference. */
  stencilRef;
  /** Bitmask AND-ed with the reference and stored value before comparing. */
  stencilReadMask;
  /** Bitmask selecting which stencil bits may be written. */
  stencilWriteMask;
  /** Op applied when the stencil test fails. */
  stencilFail;
  /** Op applied when the stencil test passes but the depth test fails. */
  stencilZFail;
  /** Op applied when both the stencil and depth tests pass. */
  stencilZPass;
  /** Per-face override for back-face stencil ops, or null to use the front-face ops on both faces. */
  stencilBack;
  /**
   * Named uniforms for this material.
   * Used for name-based uniform resolution: uniform('roughness', d.f32) resolves
   * to material.uniforms.get('roughness') at render time.
   */
  uniforms = /* @__PURE__ */ new Map();
  constructor(opts) {
    this.name = opts.name ?? "";
    this.vertex = opts.vertex;
    this.fragment = opts.fragment;
    this.depth = opts.depth;
    this.transparent = opts.transparent ?? false;
    this.blend = opts.blend;
    this.colorWrite = opts.colorWrite ?? true;
    this.depthTest = opts.depthTest ?? true;
    this.depthWrite = opts.depthWrite ?? !this.transparent;
    this.depthCompare = opts.depthCompare ?? "less";
    this.cullMode = opts.cullMode ?? "back";
    this.alphaToCoverage = opts.alphaToCoverage ?? false;
    this.depthBias = opts.depthBias ?? 0;
    this.depthBiasSlopeScale = opts.depthBiasSlopeScale ?? 0;
    this.depthBiasClamp = opts.depthBiasClamp ?? 0;
    this.stencilTest = opts.stencilTest ?? false;
    this.stencilFunc = opts.stencilFunc ?? "always";
    this.stencilRef = opts.stencilRef ?? 0;
    this.stencilReadMask = opts.stencilReadMask ?? 255;
    this.stencilWriteMask = opts.stencilWriteMask ?? 255;
    this.stencilFail = opts.stencilFail ?? "keep";
    this.stencilZFail = opts.stencilZFail ?? "keep";
    this.stencilZPass = opts.stencilZPass ?? "keep";
    this.stencilBack = opts.stencilBack ?? null;
  }
  /**
   * Incremented whenever the material's node graph configuration changes in a
   * way that requires a shader recompile.  The renderer includes this in the
   * RenderObject cache key so that bumping it triggers recompilation on the
   * next frame.
   */
  version = 0;
  /**
   * Setting needsUpdate = true increments version, which causes the renderer
   * to recompile the material's shader on the next frame.
   */
  set needsUpdate(value) {
    if (value === true)
      this.version++;
  }
  /**
   * Set to true after dispose() is called.
   * The renderer checks this flag to skip rendering and clean up GPU resources.
   */
  disposed = false;
  /**
   * Internal callback set by the renderer to clean up GPU resources (e.g., pipelines).
   * @internal
   */
  _onDispose = null;
  /**
   * Frees GPU-related resources allocated for this material.
   * Call this method when the material is no longer used.
   */
  dispose() {
    if (this.disposed)
      return;
    this.disposed = true;
    this._onDispose?.();
  }
};
var UniformUpdateType = {
  NONE: "none",
  FRAME: "frame",
  RENDER: "render",
  OBJECT: "object"
};
var UniformGroup = class {
  name;
  shared;
  order;
  updateType;
  constructor(name, shared, order, updateType = UniformUpdateType.NONE) {
    this.name = name;
    this.shared = shared;
    this.order = order;
    this.updateType = updateType;
  }
};
var uniformGroup = (name, order = 1, updateType = UniformUpdateType.NONE) => new UniformGroup(name, false, order, updateType);
var sharedUniformGroup = (name, order = 0, updateType = UniformUpdateType.NONE) => new UniformGroup(name, true, order, updateType);
var frameGroup = /* @__PURE__ */ sharedUniformGroup("frame", 0, UniformUpdateType.FRAME);
var renderGroup = /* @__PURE__ */ sharedUniformGroup("render", 0, UniformUpdateType.RENDER);
var objectGroup = /* @__PURE__ */ uniformGroup("object", 1, UniformUpdateType.OBJECT);
var Uniform = class {
  isUniform = true;
  schema;
  /** Determines @group index, update cadence, and packing. Mutable, but only
   *  read at compile time, set it before the owning node is first rendered. */
  group;
  value = null;
  constructor(schema2, initialValue, group = objectGroup) {
    this.schema = schema2;
    this.group = group;
    if (initialValue !== void 0) {
      this.value = initialValue;
    }
  }
};
var f32$1 = { type: "f32", wgslType: "f32", glslType: "float", scalar: "f32", len: 1 };
var i32$1 = { type: "i32", wgslType: "i32", glslType: "int", scalar: "i32", len: 1 };
var u32$1 = { type: "u32", wgslType: "u32", glslType: "uint", scalar: "u32", len: 1 };
var bool$1 = { type: "bool", wgslType: "bool", glslType: "bool", scalar: "bool", len: 1 };
var f16$1 = { type: "f16", wgslType: "f16", scalar: "f16", len: 1 };
var vec2f$1 = { type: "vec2f", wgslType: "vec2f", glslType: "vec2", scalar: "f32", len: 2 };
var vec2i$1 = { type: "vec2i", wgslType: "vec2i", glslType: "ivec2", scalar: "i32", len: 2 };
var vec2u$1 = { type: "vec2u", wgslType: "vec2u", glslType: "uvec2", scalar: "u32", len: 2 };
var vec2bool = {
  type: "vec2<bool>",
  wgslType: "vec2<bool>",
  glslType: "bvec2",
  scalar: "bool",
  len: 2
};
var vec2h$1 = { type: "vec2h", wgslType: "vec2h", scalar: "f16", len: 2 };
var vec3f$1 = { type: "vec3f", wgslType: "vec3f", glslType: "vec3", scalar: "f32", len: 3 };
var vec3i$1 = { type: "vec3i", wgslType: "vec3i", glslType: "ivec3", scalar: "i32", len: 3 };
var vec3u$1 = { type: "vec3u", wgslType: "vec3u", glslType: "uvec3", scalar: "u32", len: 3 };
var vec3bool = {
  type: "vec3<bool>",
  wgslType: "vec3<bool>",
  glslType: "bvec3",
  scalar: "bool",
  len: 3
};
var vec3h$1 = { type: "vec3h", wgslType: "vec3h", scalar: "f16", len: 3 };
var vec4f$1 = { type: "vec4f", wgslType: "vec4f", glslType: "vec4", scalar: "f32", len: 4 };
var vec4i$1 = { type: "vec4i", wgslType: "vec4i", glslType: "ivec4", scalar: "i32", len: 4 };
var vec4u$1 = { type: "vec4u", wgslType: "vec4u", glslType: "uvec4", scalar: "u32", len: 4 };
var vec4bool = {
  type: "vec4<bool>",
  wgslType: "vec4<bool>",
  glslType: "bvec4",
  scalar: "bool",
  len: 4
};
var vec4h$1 = { type: "vec4h", wgslType: "vec4h", scalar: "f16", len: 4 };
var mat2x2f$1 = { type: "mat2x2f", wgslType: "mat2x2f", glslType: "mat2", scalar: "f32", cols: 2, rows: 2 };
var mat2x3f$1 = { type: "mat2x3f", wgslType: "mat2x3f", glslType: "mat2x3", scalar: "f32", cols: 2, rows: 3 };
var mat2x4f$1 = { type: "mat2x4f", wgslType: "mat2x4f", glslType: "mat2x4", scalar: "f32", cols: 2, rows: 4 };
var mat3x2f$1 = { type: "mat3x2f", wgslType: "mat3x2f", glslType: "mat3x2", scalar: "f32", cols: 3, rows: 2 };
var mat3x3f$1 = { type: "mat3x3f", wgslType: "mat3x3f", glslType: "mat3", scalar: "f32", cols: 3, rows: 3 };
var mat3x4f$1 = { type: "mat3x4f", wgslType: "mat3x4f", glslType: "mat3x4", scalar: "f32", cols: 3, rows: 4 };
var mat4x2f$1 = { type: "mat4x2f", wgslType: "mat4x2f", glslType: "mat4x2", scalar: "f32", cols: 4, rows: 2 };
var mat4x3f$1 = { type: "mat4x3f", wgslType: "mat4x3f", glslType: "mat4x3", scalar: "f32", cols: 4, rows: 3 };
var mat4x4f$1 = { type: "mat4x4f", wgslType: "mat4x4f", glslType: "mat4", scalar: "f32", cols: 4, rows: 4 };
var mat2x2h$1 = { type: "mat2x2h", wgslType: "mat2x2h" };
var mat2x3h$1 = { type: "mat2x3h", wgslType: "mat2x3h" };
var mat2x4h$1 = { type: "mat2x4h", wgslType: "mat2x4h" };
var mat3x2h$1 = { type: "mat3x2h", wgslType: "mat3x2h" };
var mat3x3h$1 = { type: "mat3x3h", wgslType: "mat3x3h" };
var mat3x4h$1 = { type: "mat3x4h", wgslType: "mat3x4h" };
var mat4x2h$1 = { type: "mat4x2h", wgslType: "mat4x2h" };
var mat4x3h$1 = { type: "mat4x3h", wgslType: "mat4x3h" };
var mat4x4h$1 = { type: "mat4x4h", wgslType: "mat4x4h" };
function texture1d(sampleType) {
  const s = sampleType ?? f32$1;
  return { type: "texture_1d", wgslType: `texture_1d<${s.wgslType}>`, sampleType: s };
}
function texture2d(sampleType) {
  const s = sampleType ?? f32$1;
  return { type: "texture_2d", wgslType: `texture_2d<${s.wgslType}>`, sampleType: s };
}
function texture2dArray(sampleType) {
  const s = sampleType ?? f32$1;
  return { type: "texture_2d_array", wgslType: `texture_2d_array<${s.wgslType}>`, sampleType: s };
}
function texture3d(sampleType) {
  const s = sampleType ?? f32$1;
  return { type: "texture_3d", wgslType: `texture_3d<${s.wgslType}>`, sampleType: s };
}
function textureCube(sampleType) {
  const s = sampleType ?? f32$1;
  return { type: "texture_cube", wgslType: `texture_cube<${s.wgslType}>`, sampleType: s };
}
function textureCubeArray(sampleType) {
  const s = sampleType ?? f32$1;
  return { type: "texture_cube_array", wgslType: `texture_cube_array<${s.wgslType}>`, sampleType: s };
}
function textureMultisampled2d(sampleType) {
  const s = sampleType ?? f32$1;
  return { type: "texture_multisampled_2d", wgslType: `texture_multisampled_2d<${s.wgslType}>`, sampleType: s };
}
function sampleResultOf(s) {
  if (s.type === "f32")
    return vec4f$1;
  if (s.type === "i32")
    return vec4i$1;
  return vec4u$1;
}
function textureSampleResultOf(desc) {
  if (isDepthTextureDesc(desc))
    return f32$1;
  return sampleResultOf(desc.sampleType);
}
var textureDepth2d = { type: "texture_depth_2d", wgslType: "texture_depth_2d" };
var textureDepth2dArray = { type: "texture_depth_2d_array", wgslType: "texture_depth_2d_array" };
var textureDepthCube = { type: "texture_depth_cube", wgslType: "texture_depth_cube" };
var textureDepthCubeArray = {
  type: "texture_depth_cube_array",
  wgslType: "texture_depth_cube_array"
};
var textureDepthMultisampled2d = {
  type: "texture_depth_multisampled_2d",
  wgslType: "texture_depth_multisampled_2d"
};
var STORAGE_FORMATS = {
  rgba8unorm: { channel: "f32", readWrite: false },
  rgba8snorm: { channel: "f32", readWrite: false },
  rgba8uint: { channel: "u32", readWrite: false },
  rgba8sint: { channel: "i32", readWrite: false },
  bgra8unorm: { channel: "f32", readWrite: false },
  rgba16uint: { channel: "u32", readWrite: false },
  rgba16sint: { channel: "i32", readWrite: false },
  rgba16float: { channel: "f32", readWrite: false },
  r32uint: { channel: "u32", readWrite: true },
  r32sint: { channel: "i32", readWrite: true },
  r32float: { channel: "f32", readWrite: true },
  rg32uint: { channel: "u32", readWrite: false },
  rg32sint: { channel: "i32", readWrite: false },
  rg32float: { channel: "f32", readWrite: false },
  rgba32uint: { channel: "u32", readWrite: false },
  rgba32sint: { channel: "i32", readWrite: false },
  rgba32float: { channel: "f32", readWrite: false }
};
function storageValueOf(format) {
  const channel = STORAGE_FORMATS[format].channel;
  if (channel === "u32")
    return vec4u$1;
  if (channel === "i32")
    return vec4i$1;
  return vec4f$1;
}
function textureStorage1d(format, access) {
  const f = format ?? "rgba8unorm";
  const a = access ?? "write";
  return { type: "texture_storage_1d", wgslType: `texture_storage_1d<${f}, ${a}>`, dim: "1d", format: f, access: a };
}
function textureStorage2d(format, access) {
  const f = format ?? "rgba8unorm";
  const a = access ?? "write";
  return { type: "texture_storage_2d", wgslType: `texture_storage_2d<${f}, ${a}>`, dim: "2d", format: f, access: a };
}
function textureStorage2dArray(format, access) {
  const f = format ?? "rgba8unorm";
  const a = access ?? "write";
  return {
    type: "texture_storage_2d_array",
    wgslType: `texture_storage_2d_array<${f}, ${a}>`,
    dim: "2d_array",
    format: f,
    access: a
  };
}
function textureStorage3d(format, access) {
  const f = format ?? "rgba8unorm";
  const a = access ?? "write";
  return { type: "texture_storage_3d", wgslType: `texture_storage_3d<${f}, ${a}>`, dim: "3d", format: f, access: a };
}
var sampler$1 = { type: "sampler", wgslType: "sampler" };
var samplerComparison = { type: "sampler_comparison", wgslType: "sampler_comparison" };
var Void = { type: "void", wgslType: "void" };
var WgslFn = { type: "wgslfn", wgslType: "wgslfn" };
var unorm8x4 = { type: "unorm8x4", wgslType: "vec4f", glslType: "vec4" };
var snorm8x4 = { type: "snorm8x4", wgslType: "vec4f", glslType: "vec4" };
var half2x16 = { type: "half2x16", wgslType: "vec2f", glslType: "vec2" };
var unorm2x16 = { type: "unorm2x16", wgslType: "vec2f", glslType: "vec2" };
var snorm2x16 = { type: "snorm2x16", wgslType: "vec2f", glslType: "vec2" };
var PACKED_SPECS = {
  unorm8x4: { lanes: 4, unpackFn: "unpack4x8unorm" },
  snorm8x4: { lanes: 4, unpackFn: "unpack4x8snorm" },
  half2x16: { lanes: 2, unpackFn: "unpack2x16float" },
  unorm2x16: { lanes: 2, unpackFn: "unpack2x16unorm" },
  snorm2x16: { lanes: 2, unpackFn: "unpack2x16snorm" }
};
var PACKED_TYPE_SET = new Set(Object.keys(PACKED_SPECS));
function isPackedDesc(desc) {
  return PACKED_TYPE_SET.has(desc.type);
}
function bits(fields2) {
  const list = [];
  let shift = 0;
  for (const [name, width] of Object.entries(fields2)) {
    if (!Number.isInteger(width) || width <= 0) {
      throw new Error(`[gpucat] d.bits: field '${name}' width must be a positive integer, got ${width}`);
    }
    list.push({ name, width, shift });
    shift += width;
  }
  if (shift > 32)
    throw new Error(`[gpucat] d.bits: total width ${shift} exceeds 32 bits`);
  return { type: "bits", wgslType: "u32", glslType: "uint", fields: list };
}
function isBitsDesc(desc) {
  return desc.type === "bits";
}
function isAtomicDesc(desc) {
  return desc.type === "atomic";
}
function isStructDesc(desc) {
  return desc.type === "struct";
}
function isArrayDesc(desc) {
  return desc.type === "array";
}
function isSizedArrayDesc(desc) {
  return desc.type === "sized-array";
}
function isTextureDesc(desc) {
  return desc.type.startsWith("texture_") && !desc.type.startsWith("texture_depth_") && !desc.type.startsWith("texture_storage_");
}
function isDepthTextureDesc(desc) {
  return desc.type.startsWith("texture_depth_");
}
function isStorageTextureDesc(desc) {
  return desc.type.startsWith("texture_storage_");
}
function isAnyTextureDesc(desc) {
  return desc.type.startsWith("texture_");
}
function isCubeTextureDesc(desc) {
  return desc.type === "texture_cube" || desc.type === "texture_depth_cube";
}
function isCubeArrayTextureDesc(desc) {
  return desc.type === "texture_cube_array" || desc.type === "texture_depth_cube_array";
}
function isArrayTextureDesc(desc) {
  return desc.type === "texture_2d_array" || desc.type === "texture_depth_2d_array";
}
function textureDimension(desc) {
  if (desc.type === "texture_1d" || desc.type === "texture_storage_1d")
    return "1d";
  if (desc.type === "texture_3d" || desc.type === "texture_storage_3d")
    return "3d";
  return "2d";
}
function textureViewDimension(desc) {
  switch (desc.type) {
    case "texture_1d":
      return "1d";
    case "texture_2d":
    case "texture_depth_2d":
    case "texture_multisampled_2d":
    case "texture_depth_multisampled_2d":
      return "2d";
    case "texture_2d_array":
    case "texture_depth_2d_array":
      return "2d-array";
    case "texture_cube":
    case "texture_depth_cube":
      return "cube";
    case "texture_cube_array":
    case "texture_depth_cube_array":
      return "cube-array";
    case "texture_3d":
    case "texture_storage_3d":
      return "3d";
    case "texture_storage_1d":
      return "1d";
    case "texture_storage_2d":
      return "2d";
    case "texture_storage_2d_array":
      return "2d-array";
    default:
      return "2d";
  }
}
function isSamplerDesc(desc) {
  return desc.type === "sampler";
}
function isSamplerComparisonDesc(desc) {
  return desc.type === "sampler_comparison";
}
function isMatDesc(desc) {
  return desc.wgslType.startsWith("mat");
}
function isVecDesc(desc) {
  return desc.wgslType.startsWith("vec");
}
function isStructDef(desc) {
  return isStructDesc(desc);
}
function atomic(inner) {
  if (inner.type === "i32") {
    return { type: "atomic", wgslType: "atomic<i32>", inner };
  }
  return { type: "atomic", wgslType: "atomic<u32>", inner };
}
function array$1(element2) {
  return { type: "array", wgslType: `array<${element2.wgslType}>`, element: element2 };
}
function sizedArray(element2, length3) {
  return { type: "sized-array", wgslType: `array<${element2.wgslType}, ${length3}>`, element: element2, length: length3 };
}
var samplerDesc = () => ({
  type: "sampler",
  wgslType: "sampler"
});
var samplerComparisonDesc = () => ({
  type: "sampler_comparison",
  wgslType: "sampler_comparison"
});
function roundUp$1(n, align) {
  return Math.ceil(n / align) * align;
}
function wgslAlignOf(desc) {
  if (isStructDesc(desc)) {
    let maxAlign = 4;
    for (const field2 of Object.values(desc.fields)) {
      maxAlign = Math.max(maxAlign, wgslAlignOf(field2));
    }
    return maxAlign;
  }
  if (isArrayDesc(desc) || isSizedArrayDesc(desc))
    return wgslAlignOf(desc.element);
  if (isAtomicDesc(desc))
    return 4;
  const t = desc.wgslType;
  if (t === "f16" || t === "vec2h")
    return 4;
  if (t === "vec3h" || t === "vec4h")
    return 8;
  if (t === "mat2x2h")
    return 4;
  if (t === "mat2x3h" || t === "mat3x2h")
    return 8;
  if (t === "mat2x4h" || t === "mat4x2h")
    return 8;
  if (t === "mat3x3h" || t === "mat3x4h" || t === "mat4x3h" || t === "mat4x4h")
    return 8;
  if (t === "f32" || t === "i32" || t === "u32" || t === "bool")
    return 4;
  if (t === "vec2f" || t === "vec2i" || t === "vec2u" || t === "vec2<bool>")
    return 8;
  if (t === "vec3f" || t === "vec3i" || t === "vec3u" || t === "vec3<bool>")
    return 16;
  if (t === "vec4f" || t === "vec4i" || t === "vec4u" || t === "vec4<bool>")
    return 16;
  if (t === "mat2x2f")
    return 8;
  if (t === "mat2x3f" || t === "mat3x3f" || t === "mat4x3f")
    return 16;
  if (t === "mat2x4f" || t === "mat3x4f" || t === "mat4x4f")
    return 16;
  if (t === "mat3x2f" || t === "mat4x2f")
    return 8;
  throw new Error(`[gpucat] wgslAlignOf: unsupported type '${t}'`);
}
function wgslSizeOf(desc) {
  if (isStructDesc(desc)) {
    const structAlign = wgslAlignOf(desc);
    let offset2 = 0;
    for (const field2 of Object.values(desc.fields)) {
      offset2 = roundUp$1(offset2, wgslAlignOf(field2)) + wgslSizeOf(field2);
    }
    return roundUp$1(offset2, structAlign);
  }
  if (isSizedArrayDesc(desc)) {
    return desc.length * wgslStrideOf(desc.element);
  }
  if (isArrayDesc(desc)) {
    throw new Error(`[gpucat] wgslSizeOf: cannot compute static size of runtime-sized array '${desc.wgslType}'`);
  }
  if (isAtomicDesc(desc))
    return 4;
  const t = desc.wgslType;
  if (t === "f16")
    return 2;
  if (t === "f32" || t === "i32" || t === "u32" || t === "bool")
    return 4;
  if (t === "vec2f" || t === "vec2i" || t === "vec2u" || t === "vec2<bool>")
    return 8;
  if (t === "vec2h")
    return 4;
  if (t === "vec3f" || t === "vec3i" || t === "vec3u" || t === "vec3<bool>")
    return 12;
  if (t === "vec3h")
    return 6;
  if (t === "vec4f" || t === "vec4i" || t === "vec4u" || t === "vec4<bool>")
    return 16;
  if (t === "vec4h")
    return 8;
  if (t === "mat2x2f")
    return 2 * 8;
  if (t === "mat2x2h")
    return 2 * 4;
  if (t === "mat3x2f")
    return 3 * 8;
  if (t === "mat3x2h")
    return 3 * 4;
  if (t === "mat4x2f")
    return 4 * 8;
  if (t === "mat4x2h")
    return 4 * 4;
  if (t === "mat2x3f")
    return 2 * 16;
  if (t === "mat2x3h")
    return 2 * 8;
  if (t === "mat3x3f")
    return 3 * 16;
  if (t === "mat3x3h")
    return 3 * 8;
  if (t === "mat4x3f")
    return 4 * 16;
  if (t === "mat4x3h")
    return 4 * 8;
  if (t === "mat2x4f")
    return 2 * 16;
  if (t === "mat2x4h")
    return 2 * 8;
  if (t === "mat3x4f")
    return 3 * 16;
  if (t === "mat3x4h")
    return 3 * 8;
  if (t === "mat4x4f")
    return 4 * 16;
  if (t === "mat4x4h")
    return 4 * 8;
  throw new Error(`[gpucat] wgslSizeOf: unsupported type '${t}'`);
}
function wgslStrideOf(desc) {
  return roundUp$1(wgslSizeOf(desc), wgslAlignOf(desc));
}
function itemSizeOf(desc) {
  if (isAtomicDesc(desc))
    return 1;
  const t = desc.wgslType;
  if (t === "f32" || t === "i32" || t === "u32" || t === "bool" || t === "f16")
    return 1;
  if (t === "vec2f" || t === "vec2i" || t === "vec2u" || t === "vec2<bool>" || t === "vec2h")
    return 2;
  if (t === "vec3f" || t === "vec3i" || t === "vec3u" || t === "vec3<bool>" || t === "vec3h")
    return 3;
  if (t === "vec4f" || t === "vec4i" || t === "vec4u" || t === "vec4<bool>" || t === "vec4h")
    return 4;
  if (t === "mat2x2f" || t === "mat2x2h")
    return 4;
  if (t === "mat2x3f" || t === "mat3x2f" || t === "mat2x3h" || t === "mat3x2h")
    return 6;
  if (t === "mat2x4f" || t === "mat4x2f" || t === "mat2x4h" || t === "mat4x2h")
    return 8;
  if (t === "mat3x3f" || t === "mat3x3h")
    return 9;
  if (t === "mat3x4f" || t === "mat4x3f" || t === "mat3x4h" || t === "mat4x3h")
    return 12;
  if (t === "mat4x4f" || t === "mat4x4h")
    return 16;
  throw new Error(`[gpucat] itemSizeOf: unsupported type '${t}'`);
}
function typedArrayCtorOf(desc) {
  const t = desc.wgslType;
  if (t === "i32" || t === "vec2i" || t === "vec3i" || t === "vec4i")
    return Int32Array;
  if (t === "u32" || t === "vec2u" || t === "vec3u" || t === "vec4u")
    return Uint32Array;
  return Float32Array;
}
var WGSL_TYPE_TO_DESC = {
  f32: f32$1,
  i32: i32$1,
  u32: u32$1,
  bool: bool$1,
  f16: f16$1,
  vec2f: vec2f$1,
  vec3f: vec3f$1,
  vec4f: vec4f$1,
  vec2i: vec2i$1,
  vec3i: vec3i$1,
  vec4i: vec4i$1,
  vec2u: vec2u$1,
  vec3u: vec3u$1,
  vec4u: vec4u$1,
  vec2h: vec2h$1,
  vec3h: vec3h$1,
  vec4h: vec4h$1,
  "vec2<bool>": vec2bool,
  "vec3<bool>": vec3bool,
  "vec4<bool>": vec4bool,
  mat2x2f: mat2x2f$1,
  mat2x3f: mat2x3f$1,
  mat2x4f: mat2x4f$1,
  mat3x2f: mat3x2f$1,
  mat3x3f: mat3x3f$1,
  mat3x4f: mat3x4f$1,
  mat4x2f: mat4x2f$1,
  mat4x3f: mat4x3f$1,
  mat4x4f: mat4x4f$1,
  mat2x2h: mat2x2h$1,
  mat2x3h: mat2x3h$1,
  mat2x4h: mat2x4h$1,
  mat3x2h: mat3x2h$1,
  mat3x3h: mat3x3h$1,
  mat3x4h: mat3x4h$1,
  mat4x2h: mat4x2h$1,
  mat4x3h: mat4x3h$1,
  mat4x4h: mat4x4h$1,
  sampler: sampler$1,
  sampler_comparison: samplerComparison,
  void: Void
};
function descFromWgslType(wgslType) {
  const desc = WGSL_TYPE_TO_DESC[wgslType];
  if (desc)
    return desc;
  return { type: "string", wgslType };
}
var GLSL_TYPE_TO_DESC = (() => {
  const map = {};
  for (const desc of Object.values(WGSL_TYPE_TO_DESC)) {
    const glslType2 = desc.glslType;
    if (glslType2 !== void 0)
      map[glslType2] = desc;
  }
  return map;
})();
function descFromGlslType(glslType2) {
  const desc = GLSL_TYPE_TO_DESC[glslType2];
  if (desc)
    return desc;
  return { type: "string", wgslType: glslType2 };
}
var VEC_ELEMENT_DESC = {
  vec2f: f32$1,
  vec3f: f32$1,
  vec4f: f32$1,
  vec2i: i32$1,
  vec3i: i32$1,
  vec4i: i32$1,
  vec2u: u32$1,
  vec3u: u32$1,
  vec4u: u32$1,
  vec2h: f16$1,
  vec3h: f16$1,
  vec4h: f16$1,
  vec2: f32$1,
  vec3: f32$1,
  vec4: f32$1,
  "vec2<bool>": bool$1,
  "vec3<bool>": bool$1,
  "vec4<bool>": bool$1
};
var VEC2_DESC = {
  f32: vec2f$1,
  i32: vec2i$1,
  u32: vec2u$1,
  f16: vec2h$1,
  bool: vec2bool
};
var VEC3_DESC = {
  f32: vec3f$1,
  i32: vec3i$1,
  u32: vec3u$1,
  f16: vec3h$1,
  bool: vec3bool
};
var VEC4_DESC = {
  f32: vec4f$1,
  i32: vec4i$1,
  u32: vec4u$1,
  f16: vec4h$1,
  bool: vec4bool
};
var SCALAR_DESC = { f32: f32$1, i32: i32$1, u32: u32$1, bool: bool$1, f16: f16$1 };
function vecElementDescOrSelf(desc) {
  const elem = VEC_ELEMENT_DESC[desc.wgslType];
  return elem ?? desc;
}
function vec2DescOf(desc) {
  const elem = VEC_ELEMENT_DESC[desc.wgslType] ?? SCALAR_DESC[desc.wgslType];
  return VEC2_DESC[elem?.wgslType ?? "f32"] ?? vec2f$1;
}
function vec3DescOf(desc) {
  const elem = VEC_ELEMENT_DESC[desc.wgslType] ?? SCALAR_DESC[desc.wgslType];
  return VEC3_DESC[elem?.wgslType ?? "f32"] ?? vec3f$1;
}
function vec4DescOf(desc) {
  const elem = VEC_ELEMENT_DESC[desc.wgslType] ?? SCALAR_DESC[desc.wgslType];
  return VEC4_DESC[elem?.wgslType ?? "f32"] ?? vec4f$1;
}
var MAT_COLUMN_DESC = {
  mat2x2f: vec2f$1,
  mat3x2f: vec2f$1,
  mat4x2f: vec2f$1,
  mat2x3f: vec3f$1,
  mat3x3f: vec3f$1,
  mat4x3f: vec3f$1,
  mat2x4f: vec4f$1,
  mat3x4f: vec4f$1,
  mat4x4f: vec4f$1,
  mat2x2h: vec2h$1,
  mat3x2h: vec2h$1,
  mat4x2h: vec2h$1,
  mat2x3h: vec3h$1,
  mat3x3h: vec3h$1,
  mat4x3h: vec3h$1,
  mat2x4h: vec4h$1,
  mat3x4h: vec4h$1,
  mat4x4h: vec4h$1
};
function matColumnDesc(desc) {
  return MAT_COLUMN_DESC[desc.wgslType];
}
var MAT_TYPES_SET = /* @__PURE__ */ new Set([
  "mat2x2f",
  "mat2x3f",
  "mat2x4f",
  "mat3x2f",
  "mat3x3f",
  "mat3x4f",
  "mat4x2f",
  "mat4x3f",
  "mat4x4f",
  "mat2x2h",
  "mat2x3h",
  "mat2x4h",
  "mat3x2h",
  "mat3x3h",
  "mat3x4h",
  "mat4x2h",
  "mat4x3h",
  "mat4x4h"
]);
var VEC_TYPES_SET = new Set(Object.keys(VEC_ELEMENT_DESC));
var SCALAR_TYPES_SET = /* @__PURE__ */ new Set(["f32", "i32", "u32", "bool", "f16"]);
function mulResultDesc(a, b) {
  if (MAT_TYPES_SET.has(a.wgslType))
    return VEC_TYPES_SET.has(b.wgslType) ? b : a;
  if (SCALAR_TYPES_SET.has(b.wgslType))
    return a;
  if (SCALAR_TYPES_SET.has(a.wgslType))
    return b;
  return a;
}
function arithResultDesc(a, b) {
  if (SCALAR_TYPES_SET.has(a.wgslType))
    return SCALAR_TYPES_SET.has(b.wgslType) ? a : b;
  return a;
}
var COMPARE_RESULT = {
  vec2f: vec2bool,
  vec2i: vec2bool,
  vec2u: vec2bool,
  vec2h: vec2bool,
  vec3f: vec3bool,
  vec3i: vec3bool,
  vec3u: vec3bool,
  vec3h: vec3bool,
  vec4f: vec4bool,
  vec4i: vec4bool,
  vec4u: vec4bool,
  vec4h: vec4bool
};
function compareResultDesc(d2) {
  return COMPARE_RESULT[d2.wgslType] ?? bool$1;
}
var schema = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  PACKED_SPECS,
  STORAGE_FORMATS,
  Void,
  WgslFn,
  arithResultDesc,
  array: array$1,
  atomic,
  bits,
  bool: bool$1,
  compareResultDesc,
  descFromGlslType,
  descFromWgslType,
  f16: f16$1,
  f32: f32$1,
  half2x16,
  i32: i32$1,
  isAnyTextureDesc,
  isArrayDesc,
  isArrayTextureDesc,
  isAtomicDesc,
  isBitsDesc,
  isCubeArrayTextureDesc,
  isCubeTextureDesc,
  isDepthTextureDesc,
  isMatDesc,
  isPackedDesc,
  isSamplerComparisonDesc,
  isSamplerDesc,
  isSizedArrayDesc,
  isStorageTextureDesc,
  isStructDef,
  isStructDesc,
  isTextureDesc,
  isVecDesc,
  itemSizeOf,
  mat2x2f: mat2x2f$1,
  mat2x2h: mat2x2h$1,
  mat2x3f: mat2x3f$1,
  mat2x3h: mat2x3h$1,
  mat2x4f: mat2x4f$1,
  mat2x4h: mat2x4h$1,
  mat3x2f: mat3x2f$1,
  mat3x2h: mat3x2h$1,
  mat3x3f: mat3x3f$1,
  mat3x3h: mat3x3h$1,
  mat3x4f: mat3x4f$1,
  mat3x4h: mat3x4h$1,
  mat4x2f: mat4x2f$1,
  mat4x2h: mat4x2h$1,
  mat4x3f: mat4x3f$1,
  mat4x3h: mat4x3h$1,
  mat4x4f: mat4x4f$1,
  mat4x4h: mat4x4h$1,
  matColumnDesc,
  mulResultDesc,
  roundUp: roundUp$1,
  sampleResultOf,
  sampler: sampler$1,
  samplerComparison,
  samplerComparisonDesc,
  samplerDesc,
  sizedArray,
  snorm2x16,
  snorm8x4,
  storageValueOf,
  texture1d,
  texture2d,
  texture2dArray,
  texture3d,
  textureCube,
  textureCubeArray,
  textureDepth2d,
  textureDepth2dArray,
  textureDepthCube,
  textureDepthCubeArray,
  textureDepthMultisampled2d,
  textureDimension,
  textureMultisampled2d,
  textureSampleResultOf,
  textureStorage1d,
  textureStorage2d,
  textureStorage2dArray,
  textureStorage3d,
  textureViewDimension,
  typedArrayCtorOf,
  u32: u32$1,
  unorm2x16,
  unorm8x4,
  vec2DescOf,
  vec2bool,
  vec2f: vec2f$1,
  vec2h: vec2h$1,
  vec2i: vec2i$1,
  vec2u: vec2u$1,
  vec3DescOf,
  vec3bool,
  vec3f: vec3f$1,
  vec3h: vec3h$1,
  vec3i: vec3i$1,
  vec3u: vec3u$1,
  vec4DescOf,
  vec4bool,
  vec4f: vec4f$1,
  vec4h: vec4h$1,
  vec4i: vec4i$1,
  vec4u: vec4u$1,
  vecElementDescOrSelf,
  wgslAlignOf,
  wgslSizeOf,
  wgslStrideOf
});
function roundsElementsTo16(memLayout) {
  return memLayout !== "std430";
}
function matColumnsAlwaysVec4(memLayout) {
  return memLayout === "std140";
}
function matColumnStrideF32(rows, memLayout) {
  if (matColumnsAlwaysVec4(memLayout))
    return 16;
  return rows === 2 ? 8 : 16;
}
var layoutCache = /* @__PURE__ */ new WeakMap();
function getLayout(schema2, memLayout) {
  let byMemoryLayout = layoutCache.get(schema2);
  if (!byMemoryLayout) {
    byMemoryLayout = /* @__PURE__ */ new Map();
    layoutCache.set(schema2, byMemoryLayout);
  }
  let layout = byMemoryLayout.get(memLayout);
  if (!layout) {
    layout = compileLayout(schema2, memLayout);
    byMemoryLayout.set(memLayout, layout);
  }
  return layout;
}
function toDataView(src) {
  if (src instanceof ArrayBuffer) {
    return new DataView(src);
  }
  return new DataView(src.buffer, src.byteOffset, src.byteLength);
}
function packTo(schema2, dest, offset2, value, memLayout = "std430") {
  const layout = getLayout(schema2, memLayout);
  layout.write(toDataView(dest), offset2, value);
}
function layoutSizeOf(schema2, memLayout = "std430") {
  return getLayout(schema2, memLayout).totalSize;
}
function layoutStrideOf(schema2, memLayout = "std430") {
  return getLayout(schema2, memLayout).stride;
}
function structFieldLayout(schema2, memLayout = "std430") {
  const fields2 = [];
  let offset2 = 0;
  for (const [name, fieldSchema] of Object.entries(schema2.fields)) {
    offset2 = roundUp(offset2, alignOf(fieldSchema, memLayout));
    fields2.push({ name, type: fieldSchema, byteOffset: offset2, byteSize: sizeOf(fieldSchema, memLayout) });
    offset2 += sizeOf(fieldSchema, memLayout);
  }
  const strideBytes = layoutStrideOf(schema2, memLayout);
  return { fields: fields2, strideBytes, texelStride: Math.ceil(strideBytes / 16) };
}
function layoutAlignOf(schema2, memLayout = "std430") {
  return alignOf(schema2, memLayout);
}
function packToView(schema2, view2, offset2, value, memLayout = "std430") {
  const layout = getLayout(schema2, memLayout);
  layout.write(view2, offset2, value);
}
function roundUp(n, align) {
  return Math.ceil(n / align) * align;
}
function alignOf(schema2, memLayout) {
  if (roundsElementsTo16(memLayout)) {
    if (isSizedArrayDesc(schema2) || isArrayDesc(schema2)) {
      return roundUp(alignOf(schema2.element, memLayout), 16);
    }
    if (isStructDesc(schema2)) {
      let maxAlign = 4;
      for (const field2 of Object.values(schema2.fields)) {
        maxAlign = Math.max(maxAlign, alignOf(field2, memLayout));
      }
      return memLayout === "std140" ? roundUp(maxAlign, 16) : maxAlign;
    }
  }
  if (matColumnsAlwaysVec4(memLayout) && !isAtomicDesc(schema2)) {
    const t = schema2.wgslType;
    if (typeof t === "string" && /^mat\dx\df$/.test(t))
      return 16;
  }
  return storageAlignOf(schema2);
}
function storageAlignOf(schema2) {
  if (isPackedDesc(schema2) || isBitsDesc(schema2))
    return 4;
  if (isStructDesc(schema2)) {
    let maxAlign = 4;
    for (const field2 of Object.values(schema2.fields)) {
      maxAlign = Math.max(maxAlign, storageAlignOf(field2));
    }
    return maxAlign;
  }
  if (isSizedArrayDesc(schema2) || isArrayDesc(schema2)) {
    return storageAlignOf(schema2.element);
  }
  if (isAtomicDesc(schema2))
    return 4;
  const t = schema2.wgslType;
  if (t === "f16" || t === "vec2h")
    return 4;
  if (t === "vec3h" || t === "vec4h")
    return 8;
  if (t === "mat2x2h")
    return 4;
  if (t === "mat2x3h" || t === "mat3x2h")
    return 8;
  if (t === "mat2x4h" || t === "mat4x2h")
    return 8;
  if (t === "mat3x3h" || t === "mat3x4h" || t === "mat4x3h" || t === "mat4x4h")
    return 8;
  if (t === "f32" || t === "i32" || t === "u32" || t === "bool")
    return 4;
  if (t === "vec2f" || t === "vec2i" || t === "vec2u" || t === "vec2<bool>")
    return 8;
  if (t === "vec3f" || t === "vec3i" || t === "vec3u" || t === "vec3<bool>")
    return 16;
  if (t === "vec4f" || t === "vec4i" || t === "vec4u" || t === "vec4<bool>")
    return 16;
  if (t === "mat2x2f")
    return 8;
  if (t === "mat3x2f" || t === "mat4x2f")
    return 8;
  if (t === "mat2x3f" || t === "mat3x3f" || t === "mat4x3f")
    return 16;
  if (t === "mat2x4f" || t === "mat3x4f" || t === "mat4x4f")
    return 16;
  throw new Error(`[gpucat] alignOf: unsupported type '${t}'`);
}
function sizeOf(schema2, memLayout) {
  if (isPackedDesc(schema2) || isBitsDesc(schema2))
    return 4;
  if (isStructDesc(schema2)) {
    const structAlign = alignOf(schema2, memLayout);
    let offset2 = 0;
    for (const field2 of Object.values(schema2.fields)) {
      offset2 = roundUp(offset2, alignOf(field2, memLayout));
      offset2 += sizeOf(field2, memLayout);
    }
    return roundUp(offset2, structAlign);
  }
  if (isSizedArrayDesc(schema2)) {
    const elementStride = arrayElementStrideOf(schema2.element, memLayout);
    return schema2.length * elementStride;
  }
  if (isArrayDesc(schema2)) {
    throw new Error("[gpucat] sizeOf: cannot compute size of runtime-sized array");
  }
  if (isAtomicDesc(schema2))
    return 4;
  const t = schema2.wgslType;
  if (t === "f16")
    return 2;
  if (t === "f32" || t === "i32" || t === "u32" || t === "bool")
    return 4;
  if (t === "vec2h")
    return 4;
  if (t === "vec2f" || t === "vec2i" || t === "vec2u" || t === "vec2<bool>")
    return 8;
  if (t === "vec3h")
    return 6;
  if (t === "vec3f" || t === "vec3i" || t === "vec3u" || t === "vec3<bool>")
    return 12;
  if (t === "vec4h")
    return 8;
  if (t === "vec4f" || t === "vec4i" || t === "vec4u" || t === "vec4<bool>")
    return 16;
  {
    const m = t.match(/^mat(\d)x(\d)f$/);
    if (m) {
      const cols = parseInt(m[1], 10);
      const rows = parseInt(m[2], 10);
      return cols * matColumnStrideF32(rows, memLayout);
    }
  }
  if (t === "mat2x2h")
    return 2 * 4;
  if (t === "mat3x2h")
    return 3 * 4;
  if (t === "mat4x2h")
    return 4 * 4;
  if (t === "mat2x3h")
    return 2 * 8;
  if (t === "mat3x3h")
    return 3 * 8;
  if (t === "mat4x3h")
    return 4 * 8;
  if (t === "mat2x4h")
    return 2 * 8;
  if (t === "mat3x4h")
    return 3 * 8;
  if (t === "mat4x4h")
    return 4 * 8;
  throw new Error(`[gpucat] sizeOf: unsupported type '${t}'`);
}
function strideOf(schema2, memLayout) {
  return roundUp(sizeOf(schema2, memLayout), alignOf(schema2, memLayout));
}
function arrayElementStrideOf(elementSchema, memLayout) {
  const baseStride = strideOf(elementSchema, memLayout);
  if (roundsElementsTo16(memLayout)) {
    return roundUp(baseStride, 16);
  }
  return baseStride;
}
function emitWrites(ctx, schema2, accessor) {
  if (isStructDesc(schema2)) {
    emitStructWrites(ctx, schema2, accessor);
  } else if (isSizedArrayDesc(schema2)) {
    emitArrayWrites(ctx, schema2, accessor);
  } else {
    emitPrimitiveWrite(ctx, schema2, accessor);
  }
}
function emitStructWrites(ctx, schema2, accessor) {
  for (const [key, fieldSchema] of Object.entries(schema2.fields)) {
    ctx.offset = roundUp(ctx.offset, alignOf(fieldSchema, ctx.memLayout));
    emitWrites(ctx, fieldSchema, `${accessor}.${key}`);
  }
  const structAlign = alignOf(schema2, ctx.memLayout);
  ctx.offset = roundUp(ctx.offset, structAlign);
}
function emitArrayWrites(ctx, schema2, accessor) {
  const stride = arrayElementStrideOf(schema2.element, ctx.memLayout);
  const startOffset = ctx.offset;
  for (let i = 0; i < schema2.length; i++) {
    ctx.offset = startOffset + i * stride;
    emitWrites(ctx, schema2.element, `${accessor}[${i}]`);
  }
  ctx.offset = startOffset + schema2.length * stride;
}
function packedWriteExpr(packedType, a) {
  const u8 = (i) => `(Math.round(Math.min(Math.max(${a}[${i}],0),1)*255)&255)`;
  const s8 = (i) => `(Math.round(Math.min(Math.max(${a}[${i}],-1),1)*127)&255)`;
  const u16 = (i) => `(Math.round(Math.min(Math.max(${a}[${i}],0),1)*65535)&65535)`;
  const s16 = (i) => `(Math.round(Math.min(Math.max(${a}[${i}],-1),1)*32767)&65535)`;
  switch (packedType) {
    case "unorm8x4":
      return `((${u8(0)}|(${u8(1)}<<8)|(${u8(2)}<<16)|(${u8(3)}<<24))>>>0)`;
    case "snorm8x4":
      return `((${s8(0)}|(${s8(1)}<<8)|(${s8(2)}<<16)|(${s8(3)}<<24))>>>0)`;
    case "half2x16":
      return `((f16(${a}[0])|(f16(${a}[1])<<16))>>>0)`;
    case "unorm2x16":
      return `((${u16(0)}|(${u16(1)}<<16))>>>0)`;
    case "snorm2x16":
      return `((${s16(0)}|(${s16(1)}<<16))>>>0)`;
    default:
      throw new Error(`[gpucat] pack: unknown packed type '${packedType}'`);
  }
}
function packedReadExpr(packedType, u) {
  switch (packedType) {
    case "unorm8x4":
      return `[(${u}&255)/255,((${u}>>>8)&255)/255,((${u}>>>16)&255)/255,((${u}>>>24)&255)/255]`;
    case "snorm8x4":
      return `[Math.max((((${u}&255)<<24)>>24)/127,-1),Math.max(((((${u}>>>8)&255)<<24)>>24)/127,-1),Math.max(((((${u}>>>16)&255)<<24)>>24)/127,-1),Math.max(((((${u}>>>24)&255)<<24)>>24)/127,-1)]`;
    case "half2x16":
      return `[f16r(${u}&0xFFFF),f16r((${u}>>>16)&0xFFFF)]`;
    case "unorm2x16":
      return `[(${u}&0xFFFF)/65535,((${u}>>>16)&0xFFFF)/65535]`;
    case "snorm2x16":
      return `[Math.max((((${u}&0xFFFF)<<16)>>16)/32767,-1),Math.max(((((${u}>>>16)&0xFFFF)<<16)>>16)/32767,-1)]`;
    default:
      throw new Error(`[gpucat] pack: unknown packed type '${packedType}'`);
  }
}
function emitPrimitiveWrite(ctx, schema2, accessor) {
  const t = schema2.wgslType;
  const off = ctx.offset;
  if (isPackedDesc(schema2)) {
    ctx.lines.push(`v.setUint32(o+${off},${packedWriteExpr(schema2.type, accessor)},true);`);
    ctx.offset += 4;
    return;
  }
  if (isBitsDesc(schema2)) {
    const expr = schema2.fields.map((f) => {
      const mask = f.width >= 32 ? 4294967295 : (1 << f.width) - 1 >>> 0;
      return `((${accessor}.${f.name}&${mask})<<${f.shift})`;
    }).join("|");
    ctx.lines.push(`v.setUint32(o+${off},(${expr})>>>0,true);`);
    ctx.offset += 4;
    return;
  }
  if (t === "f32") {
    ctx.lines.push(`v.setFloat32(o+${off},${accessor},true);`);
    ctx.offset += 4;
    return;
  }
  if (t === "i32") {
    ctx.lines.push(`v.setInt32(o+${off},${accessor},true);`);
    ctx.offset += 4;
    return;
  }
  if (t === "u32" || t === "bool") {
    ctx.lines.push(`v.setUint32(o+${off},${accessor},true);`);
    ctx.offset += 4;
    return;
  }
  if (t === "f16") {
    ctx.lines.push(`v.setUint16(o+${off},f16(${accessor}),true);`);
    ctx.offset += 2;
    return;
  }
  if (t === "vec2f") {
    ctx.lines.push(`v.setFloat32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setFloat32(o+${off + 4},${accessor}[1],true);`);
    ctx.offset += 8;
    return;
  }
  if (t === "vec2i") {
    ctx.lines.push(`v.setInt32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setInt32(o+${off + 4},${accessor}[1],true);`);
    ctx.offset += 8;
    return;
  }
  if (t === "vec2u" || t === "vec2<bool>") {
    ctx.lines.push(`v.setUint32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setUint32(o+${off + 4},${accessor}[1],true);`);
    ctx.offset += 8;
    return;
  }
  if (t === "vec2h") {
    ctx.lines.push(`v.setUint16(o+${off},f16(${accessor}[0]),true);`);
    ctx.lines.push(`v.setUint16(o+${off + 2},f16(${accessor}[1]),true);`);
    ctx.offset += 4;
    return;
  }
  if (t === "vec3f") {
    ctx.lines.push(`v.setFloat32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setFloat32(o+${off + 4},${accessor}[1],true);`);
    ctx.lines.push(`v.setFloat32(o+${off + 8},${accessor}[2],true);`);
    ctx.offset += 12;
    return;
  }
  if (t === "vec3i") {
    ctx.lines.push(`v.setInt32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setInt32(o+${off + 4},${accessor}[1],true);`);
    ctx.lines.push(`v.setInt32(o+${off + 8},${accessor}[2],true);`);
    ctx.offset += 12;
    return;
  }
  if (t === "vec3u" || t === "vec3<bool>") {
    ctx.lines.push(`v.setUint32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setUint32(o+${off + 4},${accessor}[1],true);`);
    ctx.lines.push(`v.setUint32(o+${off + 8},${accessor}[2],true);`);
    ctx.offset += 12;
    return;
  }
  if (t === "vec3h") {
    ctx.lines.push(`v.setUint16(o+${off},f16(${accessor}[0]),true);`);
    ctx.lines.push(`v.setUint16(o+${off + 2},f16(${accessor}[1]),true);`);
    ctx.lines.push(`v.setUint16(o+${off + 4},f16(${accessor}[2]),true);`);
    ctx.offset += 6;
    return;
  }
  if (t === "vec4f") {
    ctx.lines.push(`v.setFloat32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setFloat32(o+${off + 4},${accessor}[1],true);`);
    ctx.lines.push(`v.setFloat32(o+${off + 8},${accessor}[2],true);`);
    ctx.lines.push(`v.setFloat32(o+${off + 12},${accessor}[3],true);`);
    ctx.offset += 16;
    return;
  }
  if (t === "vec4i") {
    ctx.lines.push(`v.setInt32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setInt32(o+${off + 4},${accessor}[1],true);`);
    ctx.lines.push(`v.setInt32(o+${off + 8},${accessor}[2],true);`);
    ctx.lines.push(`v.setInt32(o+${off + 12},${accessor}[3],true);`);
    ctx.offset += 16;
    return;
  }
  if (t === "vec4u" || t === "vec4<bool>") {
    ctx.lines.push(`v.setUint32(o+${off},${accessor}[0],true);`);
    ctx.lines.push(`v.setUint32(o+${off + 4},${accessor}[1],true);`);
    ctx.lines.push(`v.setUint32(o+${off + 8},${accessor}[2],true);`);
    ctx.lines.push(`v.setUint32(o+${off + 12},${accessor}[3],true);`);
    ctx.offset += 16;
    return;
  }
  if (t === "vec4h") {
    ctx.lines.push(`v.setUint16(o+${off},f16(${accessor}[0]),true);`);
    ctx.lines.push(`v.setUint16(o+${off + 2},f16(${accessor}[1]),true);`);
    ctx.lines.push(`v.setUint16(o+${off + 4},f16(${accessor}[2]),true);`);
    ctx.lines.push(`v.setUint16(o+${off + 6},f16(${accessor}[3]),true);`);
    ctx.offset += 8;
    return;
  }
  if (t.startsWith("mat") && t.endsWith("f")) {
    emitMatrixWriteF32(ctx, t, accessor);
    return;
  }
  if (t.startsWith("mat") && t.endsWith("h")) {
    emitMatrixWriteF16(ctx, t, accessor);
    return;
  }
  if (isAtomicDesc(schema2)) {
    const inner = schema2.inner.wgslType;
    if (inner === "i32") {
      ctx.lines.push(`v.setInt32(o+${off},${accessor},true);`);
    } else {
      ctx.lines.push(`v.setUint32(o+${off},${accessor},true);`);
    }
    ctx.offset += 4;
    return;
  }
  throw new Error(`[gpucat] emitPrimitiveWrite: unsupported type '${t}'`);
}
function emitMatrixWriteF32(ctx, t, accessor) {
  const match = t.match(/mat(\d)x(\d)f/);
  if (!match)
    throw new Error(`Invalid matrix type: ${t}`);
  const cols = parseInt(match[1], 10);
  const rows = parseInt(match[2], 10);
  const colStride = matColumnStrideF32(rows, ctx.memLayout);
  let off = ctx.offset;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const idx = c * rows + r;
      ctx.lines.push(`v.setFloat32(o+${off + r * 4},${accessor}[${idx}],true);`);
    }
    off += colStride;
  }
  ctx.offset = off;
}
function emitMatrixWriteF16(ctx, t, accessor) {
  const match = t.match(/mat(\d)x(\d)h/);
  if (!match)
    throw new Error(`Invalid matrix type: ${t}`);
  const cols = parseInt(match[1], 10);
  const rows = parseInt(match[2], 10);
  const colStride = rows === 2 ? 4 : 8;
  let off = ctx.offset;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const idx = c * rows + r;
      ctx.lines.push(`v.setUint16(o+${off + r * 2},f16(${accessor}[${idx}]),true);`);
    }
    off += colStride;
  }
  ctx.offset = off;
}
function emitReads(ctx, schema2) {
  if (isStructDesc(schema2)) {
    return emitStructRead(ctx, schema2);
  } else if (isSizedArrayDesc(schema2)) {
    return emitArrayRead(ctx, schema2);
  } else {
    return emitPrimitiveRead(ctx, schema2);
  }
}
function emitStructRead(ctx, schema2) {
  const fields2 = [];
  for (const [key, fieldSchema] of Object.entries(schema2.fields)) {
    ctx.offset = roundUp(ctx.offset, alignOf(fieldSchema, ctx.memLayout));
    const valueExpr = emitReads(ctx, fieldSchema);
    fields2.push(`${key}:${valueExpr}`);
  }
  const structAlign = alignOf(schema2, ctx.memLayout);
  ctx.offset = roundUp(ctx.offset, structAlign);
  return `{${fields2.join(",")}}`;
}
function emitArrayRead(ctx, schema2) {
  const elements = [];
  const stride = arrayElementStrideOf(schema2.element, ctx.memLayout);
  const startOffset = ctx.offset;
  for (let i = 0; i < schema2.length; i++) {
    ctx.offset = startOffset + i * stride;
    elements.push(emitReads(ctx, schema2.element));
  }
  ctx.offset = startOffset + schema2.length * stride;
  return `[${elements.join(",")}]`;
}
function emitPrimitiveRead(ctx, schema2) {
  const t = schema2.wgslType;
  const off = ctx.offset;
  if (isPackedDesc(schema2)) {
    ctx.offset += 4;
    return packedReadExpr(schema2.type, `v.getUint32(o+${off},true)`);
  }
  if (isBitsDesc(schema2)) {
    ctx.offset += 4;
    const u = `v.getUint32(o+${off},true)`;
    const parts = schema2.fields.map((f) => {
      const mask = f.width >= 32 ? 4294967295 : (1 << f.width) - 1 >>> 0;
      return `${f.name}:(((${u})>>>${f.shift})&${mask})>>>0`;
    }).join(",");
    return `{${parts}}`;
  }
  if (t === "f32") {
    ctx.offset += 4;
    return `v.getFloat32(o+${off},true)`;
  }
  if (t === "i32") {
    ctx.offset += 4;
    return `v.getInt32(o+${off},true)`;
  }
  if (t === "u32" || t === "bool") {
    ctx.offset += 4;
    return `v.getUint32(o+${off},true)`;
  }
  if (t === "f16") {
    ctx.offset += 2;
    return `f16r(v.getUint16(o+${off},true))`;
  }
  if (t === "vec2f") {
    ctx.offset += 8;
    return `[v.getFloat32(o+${off},true),v.getFloat32(o+${off + 4},true)]`;
  }
  if (t === "vec2i") {
    ctx.offset += 8;
    return `[v.getInt32(o+${off},true),v.getInt32(o+${off + 4},true)]`;
  }
  if (t === "vec2u" || t === "vec2<bool>") {
    ctx.offset += 8;
    return `[v.getUint32(o+${off},true),v.getUint32(o+${off + 4},true)]`;
  }
  if (t === "vec2h") {
    ctx.offset += 4;
    return `[f16r(v.getUint16(o+${off},true)),f16r(v.getUint16(o+${off + 2},true))]`;
  }
  if (t === "vec3f") {
    ctx.offset += 12;
    return `[v.getFloat32(o+${off},true),v.getFloat32(o+${off + 4},true),v.getFloat32(o+${off + 8},true)]`;
  }
  if (t === "vec3i") {
    ctx.offset += 12;
    return `[v.getInt32(o+${off},true),v.getInt32(o+${off + 4},true),v.getInt32(o+${off + 8},true)]`;
  }
  if (t === "vec3u" || t === "vec3<bool>") {
    ctx.offset += 12;
    return `[v.getUint32(o+${off},true),v.getUint32(o+${off + 4},true),v.getUint32(o+${off + 8},true)]`;
  }
  if (t === "vec3h") {
    ctx.offset += 6;
    return `[f16r(v.getUint16(o+${off},true)),f16r(v.getUint16(o+${off + 2},true)),f16r(v.getUint16(o+${off + 4},true))]`;
  }
  if (t === "vec4f") {
    ctx.offset += 16;
    return `[v.getFloat32(o+${off},true),v.getFloat32(o+${off + 4},true),v.getFloat32(o+${off + 8},true),v.getFloat32(o+${off + 12},true)]`;
  }
  if (t === "vec4i") {
    ctx.offset += 16;
    return `[v.getInt32(o+${off},true),v.getInt32(o+${off + 4},true),v.getInt32(o+${off + 8},true),v.getInt32(o+${off + 12},true)]`;
  }
  if (t === "vec4u" || t === "vec4<bool>") {
    ctx.offset += 16;
    return `[v.getUint32(o+${off},true),v.getUint32(o+${off + 4},true),v.getUint32(o+${off + 8},true),v.getUint32(o+${off + 12},true)]`;
  }
  if (t === "vec4h") {
    ctx.offset += 8;
    return `[f16r(v.getUint16(o+${off},true)),f16r(v.getUint16(o+${off + 2},true)),f16r(v.getUint16(o+${off + 4},true)),f16r(v.getUint16(o+${off + 6},true))]`;
  }
  if (t.startsWith("mat") && t.endsWith("f")) {
    return emitMatrixReadF32(ctx, t);
  }
  if (t.startsWith("mat") && t.endsWith("h")) {
    return emitMatrixReadF16(ctx, t);
  }
  if (isAtomicDesc(schema2)) {
    ctx.offset += 4;
    const inner = schema2.inner.wgslType;
    if (inner === "i32") {
      return `v.getInt32(o+${off},true)`;
    } else {
      return `v.getUint32(o+${off},true)`;
    }
  }
  throw new Error(`[gpucat] emitPrimitiveRead: unsupported type '${t}'`);
}
function emitMatrixReadF32(ctx, t) {
  const match = t.match(/mat(\d)x(\d)f/);
  if (!match)
    throw new Error(`Invalid matrix type: ${t}`);
  const cols = parseInt(match[1], 10);
  const rows = parseInt(match[2], 10);
  const colStride = matColumnStrideF32(rows, ctx.memLayout);
  const elements = [];
  let off = ctx.offset;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      elements.push(`v.getFloat32(o+${off + r * 4},true)`);
    }
    off += colStride;
  }
  ctx.offset = off;
  return `[${elements.join(",")}]`;
}
function emitMatrixReadF16(ctx, t) {
  const match = t.match(/mat(\d)x(\d)h/);
  if (!match)
    throw new Error(`Invalid matrix type: ${t}`);
  const cols = parseInt(match[1], 10);
  const rows = parseInt(match[2], 10);
  const colStride = rows === 2 ? 4 : 8;
  const elements = [];
  let off = ctx.offset;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      elements.push(`f16r(v.getUint16(o+${off + r * 2},true))`);
    }
    off += colStride;
  }
  ctx.offset = off;
  return `[${elements.join(",")}]`;
}
function f32ToF16Bits(value) {
  const f322 = new Float32Array(1);
  const u322 = new Uint32Array(f322.buffer);
  f322[0] = value;
  const bits2 = u322[0];
  const sign3 = bits2 >> 31 & 1;
  const exp32 = bits2 >> 23 & 255;
  const mant32 = bits2 & 8388607;
  let exp16;
  let mant16;
  if (exp32 === 0) {
    exp16 = 0;
    mant16 = 0;
  } else if (exp32 === 255) {
    exp16 = 31;
    mant16 = mant32 ? 512 : 0;
  } else {
    const newExp = exp32 - 127 + 15;
    if (newExp >= 31) {
      exp16 = 31;
      mant16 = 0;
    } else if (newExp <= 0) {
      exp16 = 0;
      mant16 = 0;
    } else {
      exp16 = newExp;
      mant16 = mant32 >> 13;
    }
  }
  return sign3 << 15 | exp16 << 10 | mant16;
}
function f16BitsToF32(bits2) {
  const sign3 = bits2 >> 15 & 1;
  const exp16 = bits2 >> 10 & 31;
  const mant16 = bits2 & 1023;
  let exp32;
  let mant32;
  if (exp16 === 0) {
    if (mant16 === 0) {
      exp32 = 0;
      mant32 = 0;
    } else {
      let e = -1;
      let m = mant16;
      while ((m & 1024) === 0) {
        m <<= 1;
        e -= 1;
      }
      exp32 = 127 - 15 + e + 1;
      mant32 = (m & 1023) << 13;
    }
  } else if (exp16 === 31) {
    exp32 = 255;
    mant32 = mant16 ? 4194304 : 0;
  } else {
    exp32 = exp16 - 15 + 127;
    mant32 = mant16 << 13;
  }
  const u322 = new Uint32Array(1);
  const f322 = new Float32Array(u322.buffer);
  u322[0] = sign3 << 31 | exp32 << 23 | mant32;
  return f322[0];
}
function compileLayout(schema2, memLayout) {
  const writeCtx = { memLayout, offset: 0, lines: [] };
  emitWrites(writeCtx, schema2, "d");
  const totalSize = sizeOf(schema2, memLayout);
  const stride = strideOf(schema2, memLayout);
  const writeCode = `return function(v,o,d){${writeCtx.lines.join("")}}`;
  const readCtx = { memLayout, offset: 0 };
  const readExpr = emitReads(readCtx, schema2);
  const readCode = `return function(v,o){return ${readExpr}}`;
  const write = new Function("f16", writeCode)(f32ToF16Bits);
  const read = new Function("f16r", readCode)(f16BitsToF32);
  return { totalSize, stride, write, read };
}
var BufferLifecycle;
(function(BufferLifecycle2) {
  BufferLifecycle2[BufferLifecycle2["REF_COUNTED"] = 0] = "REF_COUNTED";
  BufferLifecycle2[BufferLifecycle2["MANUAL"] = 1] = "MANUAL";
})(BufferLifecycle || (BufferLifecycle = {}));
function deriveVertexFormat(array2, itemSize) {
  if (array2 instanceof Float32Array) {
    switch (itemSize) {
      case 1:
        return "float32";
      case 2:
        return "float32x2";
      case 3:
        return "float32x3";
      case 4:
        return "float32x4";
    }
  } else if (array2 instanceof Int32Array) {
    switch (itemSize) {
      case 1:
        return "sint32";
      case 2:
        return "sint32x2";
      case 3:
        return "sint32x3";
      case 4:
        return "sint32x4";
    }
  } else if (array2 instanceof Uint32Array) {
    switch (itemSize) {
      case 1:
        return "uint32";
      case 2:
        return "uint32x2";
      case 3:
        return "uint32x3";
      case 4:
        return "uint32x4";
    }
  } else if (array2 instanceof Int16Array) {
    switch (itemSize) {
      case 2:
        return "sint16x2";
      case 4:
        return "sint16x4";
    }
  } else if (array2 instanceof Uint16Array) {
    switch (itemSize) {
      case 2:
        return "uint16x2";
      case 4:
        return "uint16x4";
    }
  } else if (array2 instanceof Int8Array) {
    switch (itemSize) {
      case 2:
        return "sint8x2";
      case 4:
        return "sint8x4";
    }
  } else if (array2 instanceof Uint8Array) {
    switch (itemSize) {
      case 2:
        return "uint8x2";
      case 4:
        return "uint8x4";
    }
  }
  return void 0;
}
function getIndexFormat(array2) {
  if (array2 instanceof Uint16Array)
    return "uint16";
  if (array2 instanceof Uint32Array)
    return "uint32";
  return void 0;
}
function normalizeUsage(usage) {
  if (!usage)
    return /* @__PURE__ */ new Set(["vertex"]);
  if (Array.isArray(usage))
    return new Set(usage);
  return /* @__PURE__ */ new Set([usage]);
}
function schemaItemSize(schema2) {
  if (isArrayDesc(schema2) || isSizedArrayDesc(schema2)) {
    const element2 = schema2.element;
    return schemaItemSize(element2);
  }
  if (isStructDesc(schema2))
    return wgslSizeOf(schema2) / 4;
  return itemSizeOf(schema2);
}
var GpuBuffer = class {
  isGpuBuffer = true;
  /** Type descriptor (d.vec3f, d.array(Particle), etc.) */
  schema;
  /** Allowed usages */
  usage;
  /** How this buffer's lifecycle is managed */
  lifecycle;
  /** Usage count for REF_COUNTED buffers. When this hits 0, GPU resources are disposed. */
  _usages = 0;
  /** CPU-side typed array. Can be set to null after onUpload releases memory. */
  array;
  /** Number of elements */
  count;
  /** Components per element (e.g., 3 for vec3f) */
  itemSize;
  /** Version for dirty tracking. Incremented when needsUpdate is set. */
  version = 0;
  /** Pending partial-upload ranges (flat component indices). */
  updateRanges = [];
  /** Callback after GPU upload (e.g., release CPU memory via `this.array = null`). */
  onUpload = null;
  /** The GPUVertexFormat for vertex buffers (e.g., 'float32x3'). Derived or explicit. */
  format;
  /** Set to true after dispose() is called. */
  disposed = false;
  /** Renderer-set callback to destroy GPU resources when dispose() is called. */
  _onDispose = null;
  constructor(schema2, options = {}) {
    this.schema = schema2;
    this.usage = normalizeUsage(options.usage);
    this.lifecycle = options.lifecycle ?? BufferLifecycle.MANUAL;
    this.itemSize = schemaItemSize(schema2);
    if (options.data && options.count !== void 0) {
      throw new Error("GpuBuffer: provide either `data` or `count`, not both");
    }
    if (options.data) {
      this.array = options.data;
      this.count = options.data.length / this.itemSize;
    } else if (options.count !== void 0) {
      const ArrayCtor = isStructDesc(schema2) ? Float32Array : typedArrayCtorOf(schema2);
      this.array = new ArrayCtor(options.count * this.itemSize);
      this.count = options.count;
    } else {
      this.array = null;
      this.count = 0;
    }
    if (this.usage.has("vertex") && this.array) {
      this.format = deriveVertexFormat(this.array, this.itemSize);
    } else {
      this.format = void 0;
    }
    if (this.usage.has("index") && this.array) {
      if (!(this.array instanceof Uint16Array) && !(this.array instanceof Uint32Array)) {
        throw new Error("GpuBuffer: index buffers must use Uint16Array or Uint32Array");
      }
    }
  }
  /** Mark buffer as needing re-upload */
  set needsUpdate(_) {
    this.version++;
  }
  /** Register a dirty range for partial re-upload */
  addUpdateRange(start, count) {
    this.updateRanges.push({ start, count });
  }
  /** Clear pending update ranges (called by renderer after upload) */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Pack `value` into element `index`, encoding it per `schema` (std430, the storage-buffer layout)
   * into `this.array` and queuing a partial re-upload (`addUpdateRange` + version bump). The common
   * CPU-side write, parallel to {@link DataTexture.packAtIndex}: on WebGPU the renderer `writeBuffer`s
   * just this range; on WebGL2 (where a read-only storage buffer is reinterpreted as an rgba32uint
   * texture) it `texSubImage2D`s just the covering rows.
   *
   * `schema` is the ELEMENT type: `d.mat4x4f` for an `array<mat4x4f>` buffer, or the struct for
   * `array<Struct>`. Its std430 stride must match the buffer's element stride (byteLength / count),
   * else this throws rather than silently misaligning.
   */
  packAtIndex(schema2, index2, value) {
    const arr = this.array;
    if (arr == null) {
      throw new Error("[GpuBuffer] packAtIndex(): buffer has no CPU `array` to write into (its data was released after upload).");
    }
    const strideBytes = layoutStrideOf(schema2, "std430");
    const elementStride = arr.byteLength / this.count;
    if (strideBytes !== elementStride) {
      throw new Error(`[GpuBuffer] packAtIndex(): schema std430 stride ${strideBytes}B does not match the buffer's element stride ${elementStride}B (${this.count} elements over ${arr.byteLength}B) \u2014 pass the element schema whose layout matches the buffer.`);
    }
    return this.packAtByte(schema2, index2 * strideBytes, value);
  }
  /**
   * Pack `value` (encoded per `schema`, std430) at a raw BYTE offset into `this.array`, the low-level
   * primitive under {@link packAtIndex} and the buffer analogue of {@link DataTexture.packAtTexel}.
   * Byte offsets are honest to `pack.ts`/std430 (which address in bytes); `byteOffset` must be a
   * multiple of the array's component size. Queues a partial upload of exactly this element's
   * components; a subsequent `needsUpdate = true` (full re-upload) supersedes queued ranges.
   */
  packAtByte(schema2, byteOffset, value) {
    const arr = this.array;
    if (arr == null) {
      throw new Error("[GpuBuffer] packAtByte(): buffer has no CPU `array` to write into (its data was released after upload).");
    }
    const bytesPerComponent = arr.BYTES_PER_ELEMENT;
    if (byteOffset % bytesPerComponent !== 0) {
      throw new Error(`[GpuBuffer] packAtByte(): byteOffset ${byteOffset} is not a multiple of the array's ${bytesPerComponent}-byte component size.`);
    }
    const componentOffset = byteOffset / bytesPerComponent;
    const componentCount = layoutStrideOf(schema2, "std430") / bytesPerComponent;
    packTo(schema2, arr, byteOffset, value, "std430");
    this.addUpdateRange(componentOffset, componentCount);
    this.needsUpdate = true;
    return this;
  }
  /**
   * Bulk write: pack an entire array of `values` from element 0, encoding each per `schema` (std430)
   * at its element stride, then flag ONE full re-upload (`needsUpdate` + cleared partial ranges, a
   * whole-array write supersedes any queued `packAtIndex` ranges on both backends). `schema` is the
   * ELEMENT type; `values.length` must not exceed the buffer's element `count`.
   */
  pack(schema2, values) {
    const arr = this.array;
    if (arr == null) {
      throw new Error("[GpuBuffer] pack(): buffer has no CPU `array` to write into (its data was released after upload).");
    }
    if (values.length > this.count) {
      throw new Error(`[GpuBuffer] pack(): ${values.length} values exceed the buffer's ${this.count}-element capacity.`);
    }
    const strideBytes = layoutStrideOf(schema2, "std430");
    const elementStride = arr.byteLength / this.count;
    if (strideBytes !== elementStride) {
      throw new Error(`[GpuBuffer] pack(): schema std430 stride ${strideBytes}B does not match the buffer's element stride ${elementStride}B (${this.count} elements over ${arr.byteLength}B) \u2014 pass the element schema whose layout matches the buffer.`);
    }
    const view2 = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
    for (let i = 0; i < values.length; i++) {
      packToView(schema2, view2, i * strideBytes, values[i], "std430");
    }
    this.clearUpdateRanges();
    this.needsUpdate = true;
    return this;
  }
  /**
   * Increment usage count.
   * For REF_COUNTED buffers: tracks usage and can "revive" a disposed buffer.
   * For MANUAL buffers: no-op (lifecycle is user-managed).
   * @returns this for chaining
   */
  increaseUsages() {
    if (this.lifecycle !== BufferLifecycle.REF_COUNTED)
      return this;
    if (this.disposed) {
      this.disposed = false;
      this.version++;
    }
    this._usages++;
    return this;
  }
  /**
   * Decrement usage count.
   * For REF_COUNTED buffers: decrements count and disposes GPU resources when it hits 0.
   * For MANUAL buffers: no-op (lifecycle is user-managed).
   */
  decreaseUsages() {
    if (this.lifecycle !== BufferLifecycle.REF_COUNTED)
      return;
    if (this._usages <= 0) {
      throw new Error("decreaseUsages() called but _usages is already 0");
    }
    this._usages--;
    if (this._usages === 0) {
      this._disposeGpuResources();
    }
  }
  /**
   * Internal: dispose GPU resources without clearing CPU data.
   * Used by decreaseUsages() to allow revival.
   */
  _disposeGpuResources() {
    if (this.disposed)
      return;
    this.disposed = true;
    this._onDispose?.();
    this._onDispose = null;
  }
  /**
   * Dispose of this buffer's resources.
   * For MANUAL buffers: destroys GPU buffer and cleans up CPU-side data.
   * For REF_COUNTED buffers: throws error (use decreaseUsages() instead).
   */
  dispose() {
    if (this.lifecycle === BufferLifecycle.REF_COUNTED) {
      throw new Error("dispose() is not valid for REF_COUNTED buffers. Use decreaseUsages() instead.");
    }
    if (this.disposed)
      return;
    this.disposed = true;
    this._onDispose?.();
    this._onDispose = null;
    this.array = null;
    this.updateRanges.length = 0;
    this.onUpload = null;
  }
};
function createVertexBuffer(schema2, data) {
  return new GpuBuffer(schema2, {
    data,
    usage: "vertex",
    lifecycle: BufferLifecycle.REF_COUNTED
  });
}
function createIndexBuffer(data) {
  return new GpuBuffer(u32$1, {
    // Cast is safe: we're storing uint16/uint32 indices, itemSize=1 matches
    data,
    usage: "index",
    lifecycle: BufferLifecycle.REF_COUNTED
  });
}
var BOX_VERTEX_COUNT = 24;
var BOX_INDEX_COUNT = 36;
function writeFace(positions, normals, uvs, indices, faceIndex, ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, nx, ny, nz) {
  const base2 = faceIndex * 4;
  const pi = base2 * 3;
  const ui = base2 * 2;
  const ii = faceIndex * 6;
  positions[pi] = ax;
  positions[pi + 1] = ay;
  positions[pi + 2] = az;
  positions[pi + 3] = bx;
  positions[pi + 4] = by;
  positions[pi + 5] = bz;
  positions[pi + 6] = cx;
  positions[pi + 7] = cy;
  positions[pi + 8] = cz;
  positions[pi + 9] = dx;
  positions[pi + 10] = dy;
  positions[pi + 11] = dz;
  normals[pi] = nx;
  normals[pi + 1] = ny;
  normals[pi + 2] = nz;
  normals[pi + 3] = nx;
  normals[pi + 4] = ny;
  normals[pi + 5] = nz;
  normals[pi + 6] = nx;
  normals[pi + 7] = ny;
  normals[pi + 8] = nz;
  normals[pi + 9] = nx;
  normals[pi + 10] = ny;
  normals[pi + 11] = nz;
  uvs[ui] = 0;
  uvs[ui + 1] = 0;
  uvs[ui + 2] = 1;
  uvs[ui + 3] = 0;
  uvs[ui + 4] = 1;
  uvs[ui + 5] = 1;
  uvs[ui + 6] = 0;
  uvs[ui + 7] = 1;
  indices[ii] = base2;
  indices[ii + 1] = base2 + 1;
  indices[ii + 2] = base2 + 2;
  indices[ii + 3] = base2;
  indices[ii + 4] = base2 + 2;
  indices[ii + 5] = base2 + 3;
}
function createBoxGeometry(width = 1, height = 1, depth = 1) {
  const hw = width / 2;
  const hh = height / 2;
  const hd = depth / 2;
  const positions = new Float32Array(BOX_VERTEX_COUNT * 3);
  const normals = new Float32Array(BOX_VERTEX_COUNT * 3);
  const uvs = new Float32Array(BOX_VERTEX_COUNT * 2);
  const indices = new Uint16Array(BOX_INDEX_COUNT);
  writeFace(positions, normals, uvs, indices, 0, hw, -hh, -hd, hw, hh, -hd, hw, hh, hd, hw, -hh, hd, 1, 0, 0);
  writeFace(positions, normals, uvs, indices, 1, -hw, -hh, hd, -hw, hh, hd, -hw, hh, -hd, -hw, -hh, -hd, -1, 0, 0);
  writeFace(positions, normals, uvs, indices, 2, -hw, hh, -hd, -hw, hh, hd, hw, hh, hd, hw, hh, -hd, 0, 1, 0);
  writeFace(positions, normals, uvs, indices, 3, -hw, -hh, hd, -hw, -hh, -hd, hw, -hh, -hd, hw, -hh, hd, 0, -1, 0);
  writeFace(positions, normals, uvs, indices, 4, -hw, -hh, hd, hw, -hh, hd, hw, hh, hd, -hw, hh, hd, 0, 0, 1);
  writeFace(positions, normals, uvs, indices, 5, hw, -hh, -hd, -hw, -hh, -hd, -hw, hh, -hd, hw, hh, -hd, 0, 0, -1);
  const geom = new Geometry();
  geom.setBuffer("position", createVertexBuffer(vec3f$1, positions));
  geom.setBuffer("normal", createVertexBuffer(vec3f$1, normals));
  geom.setBuffer("uv", createVertexBuffer(vec2f$1, uvs));
  geom.setIndex(createIndexBuffer(indices));
  geom.boundingBox = [-hw, -hh, -hd, hw, hh, hd];
  geom.boundingSphere = { center: [0, 0, 0], radius: Math.sqrt(hw * hw + hh * hh + hd * hd) };
  return geom;
}
function createSphereGeometry(radius = 0.5, widthSegments = 16, heightSegments = 8) {
  widthSegments = Math.max(3, Math.floor(widthSegments));
  heightSegments = Math.max(2, Math.floor(heightSegments));
  const thetaEnd = Math.PI;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const grid = [];
  let index2 = 0;
  for (let iy = 0; iy <= heightSegments; iy++) {
    const verticesRow = [];
    const v = iy / heightSegments;
    let uOffset = 0;
    if (iy === 0)
      uOffset = 0.5 / widthSegments;
    else if (iy === heightSegments)
      uOffset = -0.5 / widthSegments;
    for (let ix = 0; ix <= widthSegments; ix++) {
      const u = ix / widthSegments;
      const x = -radius * Math.cos(u * Math.PI * 2) * Math.sin(v * Math.PI);
      const y = radius * Math.cos(v * Math.PI);
      const z = radius * Math.sin(u * Math.PI * 2) * Math.sin(v * Math.PI);
      positions.push(x, y, z);
      const len3 = Math.hypot(x, y, z) || 1;
      normals.push(x / len3, y / len3, z / len3);
      uvs.push(u + uOffset, 1 - v);
      verticesRow.push(index2++);
    }
    grid.push(verticesRow);
  }
  for (let iy = 0; iy < heightSegments; iy++) {
    for (let ix = 0; ix < widthSegments; ix++) {
      const a = grid[iy][ix + 1];
      const b = grid[iy][ix];
      const c = grid[iy + 1][ix];
      const dd = grid[iy + 1][ix + 1];
      if (iy !== 0)
        indices.push(a, b, dd);
      if (iy !== heightSegments - 1 || thetaEnd < Math.PI)
        indices.push(b, c, dd);
    }
  }
  const geom = new Geometry();
  geom.setBuffer("position", createVertexBuffer(vec3f$1, new Float32Array(positions)));
  geom.setBuffer("normal", createVertexBuffer(vec3f$1, new Float32Array(normals)));
  geom.setBuffer("uv", createVertexBuffer(vec2f$1, new Float32Array(uvs)));
  geom.setIndex(createIndexBuffer(new Uint16Array(indices)));
  geom.boundingBox = [-radius, -radius, -radius, radius, radius, radius];
  geom.boundingSphere = { center: [0, 0, 0], radius };
  return geom;
}
function createFullscreenTriangleGeometry(flipY = false) {
  const positions = new Float32Array([
    -1,
    -1,
    0,
    // bottom-left clip
    3,
    -1,
    0,
    // bottom-right clip (oversized)
    -1,
    3,
    0
    // top-left clip (oversized)
  ]);
  const uvsData = flipY ? new Float32Array([0, -1, 2, -1, 0, 1]) : new Float32Array([0, 1, 2, 1, 0, -1]);
  const geom = new Geometry();
  geom.setBuffer("position", createVertexBuffer(vec3f$1, positions));
  geom.setBuffer("uv", createVertexBuffer(vec2f$1, uvsData));
  geom.drawRange.count = 3;
  return geom;
}
var _nodeId = 0;
var VEC_ELEMENT = {
  vec2f: "f32",
  vec3f: "f32",
  vec4f: "f32",
  vec2i: "i32",
  vec3i: "i32",
  vec4i: "i32",
  vec2u: "u32",
  vec3u: "u32",
  vec4u: "u32",
  vec2h: "f16",
  vec3h: "f16",
  vec4h: "f16"
};
new Set(Object.keys(VEC_ELEMENT));
var currentStack = null;
function pushStack(stack) {
  const prev = currentStack;
  currentStack = stack;
  return prev;
}
function popStack(prev) {
  currentStack = prev;
}
function addToStack(node2) {
  if (currentStack === null)
    throw new Error(`[gpucat] Control flow (toVar, If, For, Return, Discard) must be called inside a Fn body. You are calling it outside of any Fn, wrap your code in Fn([...], () => { ... }).`);
  currentStack.push(node2);
}
var NodeUpdateType = {
  NONE: "none",
  FRAME: "frame",
  RENDER: "render",
  OBJECT: "object"
};
var NodeKind;
(function(NodeKind2) {
  NodeKind2[NodeKind2["Literal"] = 0] = "Literal";
  NodeKind2[NodeKind2["BinaryOp"] = 1] = "BinaryOp";
  NodeKind2[NodeKind2["Call"] = 2] = "Call";
  NodeKind2[NodeKind2["Construct"] = 3] = "Construct";
  NodeKind2[NodeKind2["Field"] = 4] = "Field";
  NodeKind2[NodeKind2["Index"] = 5] = "Index";
  NodeKind2[NodeKind2["Array"] = 6] = "Array";
  NodeKind2[NodeKind2["Conditional"] = 7] = "Conditional";
  NodeKind2[NodeKind2["Builtin"] = 8] = "Builtin";
  NodeKind2[NodeKind2["ComputeIndex"] = 9] = "ComputeIndex";
  NodeKind2[NodeKind2["Parameter"] = 10] = "Parameter";
  NodeKind2[NodeKind2["Struct"] = 11] = "Struct";
  NodeKind2[NodeKind2["Let"] = 12] = "Let";
  NodeKind2[NodeKind2["Var"] = 13] = "Var";
  NodeKind2[NodeKind2["PrivateVar"] = 14] = "PrivateVar";
  NodeKind2[NodeKind2["WorkgroupVar"] = 15] = "WorkgroupVar";
  NodeKind2[NodeKind2["Assign"] = 16] = "Assign";
  NodeKind2[NodeKind2["Return"] = 17] = "Return";
  NodeKind2[NodeKind2["Break"] = 18] = "Break";
  NodeKind2[NodeKind2["Continue"] = 19] = "Continue";
  NodeKind2[NodeKind2["Discard"] = 20] = "Discard";
  NodeKind2[NodeKind2["Loop"] = 21] = "Loop";
  NodeKind2[NodeKind2["If"] = 22] = "If";
  NodeKind2[NodeKind2["Stack"] = 23] = "Stack";
  NodeKind2[NodeKind2["Fn"] = 24] = "Fn";
  NodeKind2[NodeKind2["WgslFunction"] = 25] = "WgslFunction";
  NodeKind2[NodeKind2["Wgsl"] = 26] = "Wgsl";
  NodeKind2[NodeKind2["Uniform"] = 27] = "Uniform";
  NodeKind2[NodeKind2["Attribute"] = 28] = "Attribute";
  NodeKind2[NodeKind2["Varying"] = 29] = "Varying";
  NodeKind2[NodeKind2["Storage"] = 30] = "Storage";
  NodeKind2[NodeKind2["OutputStruct"] = 31] = "OutputStruct";
  NodeKind2[NodeKind2["MRT"] = 32] = "MRT";
  NodeKind2[NodeKind2["TextureBinding"] = 33] = "TextureBinding";
  NodeKind2[NodeKind2["StorageTextureBinding"] = 34] = "StorageTextureBinding";
  NodeKind2[NodeKind2["Sampler"] = 35] = "Sampler";
  NodeKind2[NodeKind2["Texture"] = 36] = "Texture";
  NodeKind2[NodeKind2["CubeTexture"] = 37] = "CubeTexture";
  NodeKind2[NodeKind2["DepthTexture"] = 38] = "DepthTexture";
  NodeKind2[NodeKind2["ArrayTexture"] = 39] = "ArrayTexture";
  NodeKind2[NodeKind2["Pass"] = 40] = "Pass";
  NodeKind2[NodeKind2["Inspector"] = 41] = "Inspector";
  NodeKind2[NodeKind2["SubBuild"] = 42] = "SubBuild";
  NodeKind2[NodeKind2["Node"] = 43] = "Node";
})(NodeKind || (NodeKind = {}));
var Node = class {
  id;
  type;
  /** Numeric discriminant for fast, tree-shakeable dispatch. Subclasses override. */
  kind = NodeKind.Node;
  _beforeNodes = null;
  updateType = NodeUpdateType.NONE;
  updateBeforeType = NodeUpdateType.NONE;
  updateAfterType = NodeUpdateType.NONE;
  global = false;
  parents = false;
  isNode = true;
  constructor(type) {
    this.id = _nodeId++;
    this.type = type;
  }
  onUpdate(callback, updateType) {
    this.updateType = updateType;
    this.update = callback;
    return this;
  }
  onRenderUpdate(callback) {
    return this.onUpdate(callback, NodeUpdateType.RENDER);
  }
  onObjectUpdate(callback) {
    return this.onUpdate(callback, NodeUpdateType.OBJECT);
  }
  onFrameUpdate(callback) {
    return this.onUpdate(callback, NodeUpdateType.FRAME);
  }
  onBeforeUpdate(callback, updateType) {
    this.updateBeforeType = updateType;
    this.updateBefore = callback;
    return this;
  }
  onBeforeRender(callback) {
    return this.onBeforeUpdate(callback, NodeUpdateType.RENDER);
  }
  onBeforeObject(callback) {
    return this.onBeforeUpdate(callback, NodeUpdateType.OBJECT);
  }
  onBeforeFrame(callback) {
    return this.onBeforeUpdate(callback, NodeUpdateType.FRAME);
  }
  onAfterUpdate(callback, updateType) {
    this.updateAfterType = updateType;
    this.updateAfter = callback;
    return this;
  }
  onAfterRender(callback) {
    return this.onAfterUpdate(callback, NodeUpdateType.RENDER);
  }
  onAfterObject(callback) {
    return this.onAfterUpdate(callback, NodeUpdateType.OBJECT);
  }
  onAfterFrame(callback) {
    return this.onAfterUpdate(callback, NodeUpdateType.FRAME);
  }
  before(node2) {
    if (this._beforeNodes === null)
      this._beforeNodes = [];
    this._beforeNodes.push(node2);
    return this;
  }
  // ── Type conversions ──────────────────────────────────────────────────────
  toF32() {
    return new CallNode(f32$1, "f32", [this]);
  }
  toF16() {
    return new CallNode(f16$1, "f16", [this]);
  }
  toU32() {
    return new CallNode(u32$1, "u32", [this]);
  }
  toI32() {
    return new CallNode(i32$1, "i32", [this]);
  }
  // ── Field access ──────────────────────────────────────────────────────────
  field(name) {
    return field(this, name);
  }
  fields() {
    return fields(this);
  }
  // ── Comparisons ───────────────────────────────────────────────────────────
  greaterThan(b) {
    return greaterThan(this, b);
  }
  lessThan(b) {
    return lessThan(this, b);
  }
  greaterThanEqual(b) {
    return greaterThanEqual(this, b);
  }
  lessThanEqual(b) {
    return lessThanEqual(this, b);
  }
  equal(b) {
    return equal(this, b);
  }
  notEqual(b) {
    return notEqual(this, b);
  }
  /** `select(falseVal, trueVal, this)`, use `this` node as the condition. */
  select(ifTrue, ifFalse) {
    return new ConditionalNode(this, ifTrue, ifFalse);
  }
  any() {
    return any(this);
  }
  all() {
    return all(this);
  }
  // ── Math ──────────────────────────────────────────────────────────────────
  add(b) {
    return add$1(this, b);
  }
  sub(b) {
    return sub$1(this, b);
  }
  div(b) {
    return div(this, b);
  }
  mul(b) {
    return mul(this, b);
  }
  abs() {
    return abs(this);
  }
  floor() {
    return floor(this);
  }
  ceil() {
    return ceil(this);
  }
  fract() {
    return fract(this);
  }
  sqrt() {
    return sqrt(this);
  }
  sin() {
    return sin(this);
  }
  cos() {
    return cos(this);
  }
  negate() {
    return negate$1(this);
  }
  normalize() {
    return normalize$1(this);
  }
  length() {
    return length(this);
  }
  dot(b) {
    return dot(this, b);
  }
  cross(b) {
    return cross(this, b);
  }
  pow(b) {
    return pow(this, b);
  }
  max(b) {
    return max$1(this, b);
  }
  min(b) {
    return min$1(this, b);
  }
  clamp(lo, hi) {
    return clamp$1(this, lo, hi);
  }
  mix(b, t) {
    return mix(this, b, t);
  }
  step(x) {
    return step(this, x);
  }
  smoothstep(hi, x) {
    return smoothstep(this, hi, x);
  }
  dpdx() {
    return dpdx(this);
  }
  dpdy() {
    return dpdy(this);
  }
  fwidth() {
    return fwidth(this);
  }
  dpdxCoarse() {
    return dpdxCoarse(this);
  }
  dpdyCoarse() {
    return dpdyCoarse(this);
  }
  fwidthCoarse() {
    return fwidthCoarse(this);
  }
  dpdxFine() {
    return dpdxFine(this);
  }
  dpdyFine() {
    return dpdyFine(this);
  }
  fwidthFine() {
    return fwidthFine(this);
  }
  // ── Element access ────────────────────────────────────────────────────────
  element(idx) {
    const t = this.type;
    if (t.type === "array" || t.type === "sized-array") {
      return new IndexNode(t.element, this, idx);
    }
    if (isMatDesc(t)) {
      return new IndexNode(matColumnDesc(t), this, idx);
    }
    if (isVecDesc(t)) {
      return new IndexNode(vecElementDescOrSelf(t), this, idx);
    }
    throw new Error(`[gpucat] Cannot index into type '${t.wgslType}', only array, matrix, and vector types support .element().`);
  }
  // ── Lang ──────────────────────────────────────────────────────────────────
  assign(value) {
    addToStack(new AssignNode(this, value));
  }
  toVar(label) {
    return makeVar(this, label);
  }
  toConst(label) {
    return makeLet(this, label);
  }
  addAssign(v) {
    addToStack(new AssignNode(this, add$1(this, v)));
  }
  subAssign(v) {
    addToStack(new AssignNode(this, sub$1(this, v)));
  }
  mulAssign(v) {
    addToStack(new AssignNode(this, mul(this, v)));
  }
  divAssign(v) {
    addToStack(new AssignNode(this, div(this, v)));
  }
  sign() {
    return sign(this);
  }
  mod(b) {
    return mod(this, b);
  }
  oneMinus() {
    return sub$1(f32(1), this);
  }
  or(b) {
    return or(this, b);
  }
  and(b) {
    return and(this, b);
  }
  not() {
    return not(this);
  }
  bitwiseAnd(b) {
    return bitwiseAnd(this, b);
  }
  bitwiseOr(b) {
    return bitwiseOr(this, b);
  }
  bitwiseXor(b) {
    return bitwiseXor(this, b);
  }
  shiftLeft(b) {
    return shiftLeft(this, b);
  }
  shiftRight(b) {
    return shiftRight(this, b);
  }
  transpose() {
    return new CallNode(this.type, "transpose", [this]);
  }
  // ── Swizzles ──────────────────────────────────────────────────────────────
  get x() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "x");
  }
  get y() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "y");
  }
  get z() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "z");
  }
  get w() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "w");
  }
  get r() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "x");
  }
  get g() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "y");
  }
  get b() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "z");
  }
  get a() {
    return new FieldNode(vecElementDescOrSelf(this.type), this, "w");
  }
  get xx() {
    return new FieldNode(vec2DescOf(this.type), this, "xx");
  }
  get xy() {
    return new FieldNode(vec2DescOf(this.type), this, "xy");
  }
  get xz() {
    return new FieldNode(vec2DescOf(this.type), this, "xz");
  }
  get xw() {
    return new FieldNode(vec2DescOf(this.type), this, "xw");
  }
  get yx() {
    return new FieldNode(vec2DescOf(this.type), this, "yx");
  }
  get yy() {
    return new FieldNode(vec2DescOf(this.type), this, "yy");
  }
  get yz() {
    return new FieldNode(vec2DescOf(this.type), this, "yz");
  }
  get yw() {
    return new FieldNode(vec2DescOf(this.type), this, "yw");
  }
  get zx() {
    return new FieldNode(vec2DescOf(this.type), this, "zx");
  }
  get zy() {
    return new FieldNode(vec2DescOf(this.type), this, "zy");
  }
  get zz() {
    return new FieldNode(vec2DescOf(this.type), this, "zz");
  }
  get zw() {
    return new FieldNode(vec2DescOf(this.type), this, "zw");
  }
  get wx() {
    return new FieldNode(vec2DescOf(this.type), this, "wx");
  }
  get wy() {
    return new FieldNode(vec2DescOf(this.type), this, "wy");
  }
  get wz() {
    return new FieldNode(vec2DescOf(this.type), this, "wz");
  }
  get ww() {
    return new FieldNode(vec2DescOf(this.type), this, "ww");
  }
  get rr() {
    return new FieldNode(vec2DescOf(this.type), this, "xx");
  }
  get rg() {
    return new FieldNode(vec2DescOf(this.type), this, "xy");
  }
  get rb() {
    return new FieldNode(vec2DescOf(this.type), this, "xz");
  }
  get ra() {
    return new FieldNode(vec2DescOf(this.type), this, "xw");
  }
  get gr() {
    return new FieldNode(vec2DescOf(this.type), this, "yx");
  }
  get gg() {
    return new FieldNode(vec2DescOf(this.type), this, "yy");
  }
  get gb() {
    return new FieldNode(vec2DescOf(this.type), this, "yz");
  }
  get ga() {
    return new FieldNode(vec2DescOf(this.type), this, "yw");
  }
  get br() {
    return new FieldNode(vec2DescOf(this.type), this, "zx");
  }
  get bg() {
    return new FieldNode(vec2DescOf(this.type), this, "zy");
  }
  get bb() {
    return new FieldNode(vec2DescOf(this.type), this, "zz");
  }
  get ba() {
    return new FieldNode(vec2DescOf(this.type), this, "zw");
  }
  get ar() {
    return new FieldNode(vec2DescOf(this.type), this, "wx");
  }
  get ag() {
    return new FieldNode(vec2DescOf(this.type), this, "wy");
  }
  get ab() {
    return new FieldNode(vec2DescOf(this.type), this, "wz");
  }
  get aa() {
    return new FieldNode(vec2DescOf(this.type), this, "ww");
  }
  get xxx() {
    return new FieldNode(vec3DescOf(this.type), this, "xxx");
  }
  get xxy() {
    return new FieldNode(vec3DescOf(this.type), this, "xxy");
  }
  get xxz() {
    return new FieldNode(vec3DescOf(this.type), this, "xxz");
  }
  get xxw() {
    return new FieldNode(vec3DescOf(this.type), this, "xxw");
  }
  get xyx() {
    return new FieldNode(vec3DescOf(this.type), this, "xyx");
  }
  get xyy() {
    return new FieldNode(vec3DescOf(this.type), this, "xyy");
  }
  get xyz() {
    return new FieldNode(vec3DescOf(this.type), this, "xyz");
  }
  get xyw() {
    return new FieldNode(vec3DescOf(this.type), this, "xyw");
  }
  get xzx() {
    return new FieldNode(vec3DescOf(this.type), this, "xzx");
  }
  get xzy() {
    return new FieldNode(vec3DescOf(this.type), this, "xzy");
  }
  get xzz() {
    return new FieldNode(vec3DescOf(this.type), this, "xzz");
  }
  get xzw() {
    return new FieldNode(vec3DescOf(this.type), this, "xzw");
  }
  get xwx() {
    return new FieldNode(vec3DescOf(this.type), this, "xwx");
  }
  get xwy() {
    return new FieldNode(vec3DescOf(this.type), this, "xwy");
  }
  get xwz() {
    return new FieldNode(vec3DescOf(this.type), this, "xwz");
  }
  get xww() {
    return new FieldNode(vec3DescOf(this.type), this, "xww");
  }
  get yxx() {
    return new FieldNode(vec3DescOf(this.type), this, "yxx");
  }
  get yxy() {
    return new FieldNode(vec3DescOf(this.type), this, "yxy");
  }
  get yxz() {
    return new FieldNode(vec3DescOf(this.type), this, "yxz");
  }
  get yxw() {
    return new FieldNode(vec3DescOf(this.type), this, "yxw");
  }
  get yyx() {
    return new FieldNode(vec3DescOf(this.type), this, "yyx");
  }
  get yyy() {
    return new FieldNode(vec3DescOf(this.type), this, "yyy");
  }
  get yyz() {
    return new FieldNode(vec3DescOf(this.type), this, "yyz");
  }
  get yyw() {
    return new FieldNode(vec3DescOf(this.type), this, "yyw");
  }
  get yzx() {
    return new FieldNode(vec3DescOf(this.type), this, "yzx");
  }
  get yzy() {
    return new FieldNode(vec3DescOf(this.type), this, "yzy");
  }
  get yzz() {
    return new FieldNode(vec3DescOf(this.type), this, "yzz");
  }
  get yzw() {
    return new FieldNode(vec3DescOf(this.type), this, "yzw");
  }
  get ywx() {
    return new FieldNode(vec3DescOf(this.type), this, "ywx");
  }
  get ywy() {
    return new FieldNode(vec3DescOf(this.type), this, "ywy");
  }
  get ywz() {
    return new FieldNode(vec3DescOf(this.type), this, "ywz");
  }
  get yww() {
    return new FieldNode(vec3DescOf(this.type), this, "yww");
  }
  get zxx() {
    return new FieldNode(vec3DescOf(this.type), this, "zxx");
  }
  get zxy() {
    return new FieldNode(vec3DescOf(this.type), this, "zxy");
  }
  get zxz() {
    return new FieldNode(vec3DescOf(this.type), this, "zxz");
  }
  get zxw() {
    return new FieldNode(vec3DescOf(this.type), this, "zxw");
  }
  get zyx() {
    return new FieldNode(vec3DescOf(this.type), this, "zyx");
  }
  get zyy() {
    return new FieldNode(vec3DescOf(this.type), this, "zyy");
  }
  get zyz() {
    return new FieldNode(vec3DescOf(this.type), this, "zyz");
  }
  get zyw() {
    return new FieldNode(vec3DescOf(this.type), this, "zyw");
  }
  get zzx() {
    return new FieldNode(vec3DescOf(this.type), this, "zzx");
  }
  get zzy() {
    return new FieldNode(vec3DescOf(this.type), this, "zzy");
  }
  get zzz() {
    return new FieldNode(vec3DescOf(this.type), this, "zzz");
  }
  get zzw() {
    return new FieldNode(vec3DescOf(this.type), this, "zzw");
  }
  get zwx() {
    return new FieldNode(vec3DescOf(this.type), this, "zwx");
  }
  get zwy() {
    return new FieldNode(vec3DescOf(this.type), this, "zwy");
  }
  get zwz() {
    return new FieldNode(vec3DescOf(this.type), this, "zwz");
  }
  get zww() {
    return new FieldNode(vec3DescOf(this.type), this, "zww");
  }
  get wxx() {
    return new FieldNode(vec3DescOf(this.type), this, "wxx");
  }
  get wxy() {
    return new FieldNode(vec3DescOf(this.type), this, "wxy");
  }
  get wxz() {
    return new FieldNode(vec3DescOf(this.type), this, "wxz");
  }
  get wxw() {
    return new FieldNode(vec3DescOf(this.type), this, "wxw");
  }
  get wyx() {
    return new FieldNode(vec3DescOf(this.type), this, "wyx");
  }
  get wyy() {
    return new FieldNode(vec3DescOf(this.type), this, "wyy");
  }
  get wyz() {
    return new FieldNode(vec3DescOf(this.type), this, "wyz");
  }
  get wyw() {
    return new FieldNode(vec3DescOf(this.type), this, "wyw");
  }
  get wzx() {
    return new FieldNode(vec3DescOf(this.type), this, "wzx");
  }
  get wzy() {
    return new FieldNode(vec3DescOf(this.type), this, "wzy");
  }
  get wzz() {
    return new FieldNode(vec3DescOf(this.type), this, "wzz");
  }
  get wzw() {
    return new FieldNode(vec3DescOf(this.type), this, "wzw");
  }
  get wwx() {
    return new FieldNode(vec3DescOf(this.type), this, "wwx");
  }
  get wwy() {
    return new FieldNode(vec3DescOf(this.type), this, "wwy");
  }
  get wwz() {
    return new FieldNode(vec3DescOf(this.type), this, "wwz");
  }
  get www() {
    return new FieldNode(vec3DescOf(this.type), this, "www");
  }
  get rrr() {
    return new FieldNode(vec3DescOf(this.type), this, "xxx");
  }
  get rrg() {
    return new FieldNode(vec3DescOf(this.type), this, "xxy");
  }
  get rrb() {
    return new FieldNode(vec3DescOf(this.type), this, "xxz");
  }
  get rra() {
    return new FieldNode(vec3DescOf(this.type), this, "xxw");
  }
  get rgr() {
    return new FieldNode(vec3DescOf(this.type), this, "xyx");
  }
  get rgg() {
    return new FieldNode(vec3DescOf(this.type), this, "xyy");
  }
  get rgb() {
    return new FieldNode(vec3DescOf(this.type), this, "xyz");
  }
  get rga() {
    return new FieldNode(vec3DescOf(this.type), this, "xyw");
  }
  get rbr() {
    return new FieldNode(vec3DescOf(this.type), this, "xzx");
  }
  get rbg() {
    return new FieldNode(vec3DescOf(this.type), this, "xzy");
  }
  get rbb() {
    return new FieldNode(vec3DescOf(this.type), this, "xzz");
  }
  get rba() {
    return new FieldNode(vec3DescOf(this.type), this, "xzw");
  }
  get rar() {
    return new FieldNode(vec3DescOf(this.type), this, "xwx");
  }
  get rag() {
    return new FieldNode(vec3DescOf(this.type), this, "xwy");
  }
  get rab() {
    return new FieldNode(vec3DescOf(this.type), this, "xwz");
  }
  get raa() {
    return new FieldNode(vec3DescOf(this.type), this, "xww");
  }
  get grr() {
    return new FieldNode(vec3DescOf(this.type), this, "yxx");
  }
  get grg() {
    return new FieldNode(vec3DescOf(this.type), this, "yxy");
  }
  get grb() {
    return new FieldNode(vec3DescOf(this.type), this, "yxz");
  }
  get gra() {
    return new FieldNode(vec3DescOf(this.type), this, "yxw");
  }
  get ggr() {
    return new FieldNode(vec3DescOf(this.type), this, "yyx");
  }
  get ggg() {
    return new FieldNode(vec3DescOf(this.type), this, "yyy");
  }
  get ggb() {
    return new FieldNode(vec3DescOf(this.type), this, "yyz");
  }
  get gga() {
    return new FieldNode(vec3DescOf(this.type), this, "yyw");
  }
  get gbr() {
    return new FieldNode(vec3DescOf(this.type), this, "yzx");
  }
  get gbg() {
    return new FieldNode(vec3DescOf(this.type), this, "yzy");
  }
  get gbb() {
    return new FieldNode(vec3DescOf(this.type), this, "yzz");
  }
  get gba() {
    return new FieldNode(vec3DescOf(this.type), this, "yzw");
  }
  get gar() {
    return new FieldNode(vec3DescOf(this.type), this, "ywx");
  }
  get gag() {
    return new FieldNode(vec3DescOf(this.type), this, "ywy");
  }
  get gab() {
    return new FieldNode(vec3DescOf(this.type), this, "ywz");
  }
  get gaa() {
    return new FieldNode(vec3DescOf(this.type), this, "yww");
  }
  get brr() {
    return new FieldNode(vec3DescOf(this.type), this, "zxx");
  }
  get brg() {
    return new FieldNode(vec3DescOf(this.type), this, "zxy");
  }
  get brb() {
    return new FieldNode(vec3DescOf(this.type), this, "zxz");
  }
  get bra() {
    return new FieldNode(vec3DescOf(this.type), this, "zxw");
  }
  get bgr() {
    return new FieldNode(vec3DescOf(this.type), this, "zyx");
  }
  get bgg() {
    return new FieldNode(vec3DescOf(this.type), this, "zyy");
  }
  get bgb() {
    return new FieldNode(vec3DescOf(this.type), this, "zyz");
  }
  get bga() {
    return new FieldNode(vec3DescOf(this.type), this, "zyw");
  }
  get bbr() {
    return new FieldNode(vec3DescOf(this.type), this, "zzx");
  }
  get bbg() {
    return new FieldNode(vec3DescOf(this.type), this, "zzy");
  }
  get bbb() {
    return new FieldNode(vec3DescOf(this.type), this, "zzz");
  }
  get bba() {
    return new FieldNode(vec3DescOf(this.type), this, "zzw");
  }
  get bar() {
    return new FieldNode(vec3DescOf(this.type), this, "zwx");
  }
  get bag() {
    return new FieldNode(vec3DescOf(this.type), this, "zwy");
  }
  get bab() {
    return new FieldNode(vec3DescOf(this.type), this, "zwz");
  }
  get baa() {
    return new FieldNode(vec3DescOf(this.type), this, "zww");
  }
  get arr() {
    return new FieldNode(vec3DescOf(this.type), this, "wxx");
  }
  get arg() {
    return new FieldNode(vec3DescOf(this.type), this, "wxy");
  }
  get arb() {
    return new FieldNode(vec3DescOf(this.type), this, "wxz");
  }
  get ara() {
    return new FieldNode(vec3DescOf(this.type), this, "wxw");
  }
  get agr() {
    return new FieldNode(vec3DescOf(this.type), this, "wyx");
  }
  get agg() {
    return new FieldNode(vec3DescOf(this.type), this, "wyy");
  }
  get agb() {
    return new FieldNode(vec3DescOf(this.type), this, "wyz");
  }
  get aga() {
    return new FieldNode(vec3DescOf(this.type), this, "wyw");
  }
  get abr() {
    return new FieldNode(vec3DescOf(this.type), this, "wzx");
  }
  get abg() {
    return new FieldNode(vec3DescOf(this.type), this, "wzy");
  }
  get abb() {
    return new FieldNode(vec3DescOf(this.type), this, "wzz");
  }
  get aba() {
    return new FieldNode(vec3DescOf(this.type), this, "wzw");
  }
  get aar() {
    return new FieldNode(vec3DescOf(this.type), this, "wwx");
  }
  get aag() {
    return new FieldNode(vec3DescOf(this.type), this, "wwy");
  }
  get aab() {
    return new FieldNode(vec3DescOf(this.type), this, "wwz");
  }
  get aaa() {
    return new FieldNode(vec3DescOf(this.type), this, "www");
  }
  get xyzw() {
    return new FieldNode(vec4DescOf(this.type), this, "xyzw");
  }
  get xywz() {
    return new FieldNode(vec4DescOf(this.type), this, "xywz");
  }
  get xzyw() {
    return new FieldNode(vec4DescOf(this.type), this, "xzyw");
  }
  get xzwy() {
    return new FieldNode(vec4DescOf(this.type), this, "xzwy");
  }
  get xwyz() {
    return new FieldNode(vec4DescOf(this.type), this, "xwyz");
  }
  get xwzy() {
    return new FieldNode(vec4DescOf(this.type), this, "xwzy");
  }
  get yxzw() {
    return new FieldNode(vec4DescOf(this.type), this, "yxzw");
  }
  get yxwz() {
    return new FieldNode(vec4DescOf(this.type), this, "yxwz");
  }
  get yzxw() {
    return new FieldNode(vec4DescOf(this.type), this, "yzxw");
  }
  get yzwx() {
    return new FieldNode(vec4DescOf(this.type), this, "yzwx");
  }
  get ywxz() {
    return new FieldNode(vec4DescOf(this.type), this, "ywxz");
  }
  get ywzx() {
    return new FieldNode(vec4DescOf(this.type), this, "ywzx");
  }
  get zxyw() {
    return new FieldNode(vec4DescOf(this.type), this, "zxyw");
  }
  get zxwy() {
    return new FieldNode(vec4DescOf(this.type), this, "zxwy");
  }
  get zyxw() {
    return new FieldNode(vec4DescOf(this.type), this, "zyxw");
  }
  get zywx() {
    return new FieldNode(vec4DescOf(this.type), this, "zywx");
  }
  get zwxy() {
    return new FieldNode(vec4DescOf(this.type), this, "zwxy");
  }
  get zwyx() {
    return new FieldNode(vec4DescOf(this.type), this, "zwyx");
  }
  get wxyz() {
    return new FieldNode(vec4DescOf(this.type), this, "wxyz");
  }
  get wxzy() {
    return new FieldNode(vec4DescOf(this.type), this, "wxzy");
  }
  get wyxz() {
    return new FieldNode(vec4DescOf(this.type), this, "wyxz");
  }
  get wyzx() {
    return new FieldNode(vec4DescOf(this.type), this, "wyzx");
  }
  get wzxy() {
    return new FieldNode(vec4DescOf(this.type), this, "wzxy");
  }
  get wzyx() {
    return new FieldNode(vec4DescOf(this.type), this, "wzyx");
  }
  get rgba() {
    return new FieldNode(vec4DescOf(this.type), this, "xyzw");
  }
  get rgab() {
    return new FieldNode(vec4DescOf(this.type), this, "xywz");
  }
  get rbga() {
    return new FieldNode(vec4DescOf(this.type), this, "xzyw");
  }
  get rbag() {
    return new FieldNode(vec4DescOf(this.type), this, "xzwy");
  }
  get ragb() {
    return new FieldNode(vec4DescOf(this.type), this, "xwyz");
  }
  get rabg() {
    return new FieldNode(vec4DescOf(this.type), this, "xwzy");
  }
  get grba() {
    return new FieldNode(vec4DescOf(this.type), this, "yxzw");
  }
  get grab() {
    return new FieldNode(vec4DescOf(this.type), this, "yxwz");
  }
  get gbra() {
    return new FieldNode(vec4DescOf(this.type), this, "yzxw");
  }
  get gbar() {
    return new FieldNode(vec4DescOf(this.type), this, "yzwx");
  }
  get garb() {
    return new FieldNode(vec4DescOf(this.type), this, "ywxz");
  }
  get gabr() {
    return new FieldNode(vec4DescOf(this.type), this, "ywzx");
  }
  get brga() {
    return new FieldNode(vec4DescOf(this.type), this, "zxyw");
  }
  get brag() {
    return new FieldNode(vec4DescOf(this.type), this, "zxwy");
  }
  get bgra() {
    return new FieldNode(vec4DescOf(this.type), this, "zyxw");
  }
  get bgar() {
    return new FieldNode(vec4DescOf(this.type), this, "zywx");
  }
  get barg() {
    return new FieldNode(vec4DescOf(this.type), this, "zwxy");
  }
  get bagr() {
    return new FieldNode(vec4DescOf(this.type), this, "zwyx");
  }
  get argb() {
    return new FieldNode(vec4DescOf(this.type), this, "wxyz");
  }
  get arbg() {
    return new FieldNode(vec4DescOf(this.type), this, "wxzy");
  }
  get agrb() {
    return new FieldNode(vec4DescOf(this.type), this, "wyxz");
  }
  get agbr() {
    return new FieldNode(vec4DescOf(this.type), this, "wyzx");
  }
  get abrg() {
    return new FieldNode(vec4DescOf(this.type), this, "wzxy");
  }
  get abgr() {
    return new FieldNode(vec4DescOf(this.type), this, "wzyx");
  }
  // ── Inspector ─────────────────────────────────────────────────────────────
  inspect(name) {
    const inspector = new InspectorNode(this, name);
    this.before(inspector);
    return this;
  }
};
function isNode(v) {
  return v instanceof Node;
}
function node() {
  return new Node(Void);
}
var InspectorNode = class extends Node {
  kind = NodeKind.Inspector;
  /** The original node being inspected. */
  wrappedNode;
  /** Display name for the inspector UI. */
  inspectorName;
  constructor(node2, name) {
    super(node2.type);
    this.wrappedNode = node2;
    this.inspectorName = name ?? String(node2.id);
    this.updateType = NodeUpdateType.FRAME;
  }
  /**
   * Called by the node update system every frame.
   * Registers this node with the renderer's inspector.
   */
  update = (frame2) => {
    const inspector = frame2.renderer.inspector;
    if (inspector)
      inspector.inspect(this);
  };
  /**
   * Returns the display name for the inspector.
   */
  getName() {
    return this.inspectorName;
  }
};
var LiteralNode = class extends Node {
  value;
  kind = NodeKind.Literal;
  constructor(type, value) {
    super(type);
    this.value = value;
  }
};
var LetNode = class extends Node {
  varName;
  init;
  kind = NodeKind.Let;
  constructor(type, varName, init) {
    super(type);
    this.varName = varName;
    this.init = init;
  }
};
var VarNode = class extends Node {
  varName;
  init;
  kind = NodeKind.Var;
  constructor(type, varName, init) {
    super(type);
    this.varName = varName;
    this.init = init;
  }
};
var AssignNode = class extends Node {
  target;
  value;
  kind = NodeKind.Assign;
  constructor(target, value) {
    super(Void);
    this.target = target;
    this.value = value;
  }
};
var BinaryOpNode = class extends Node {
  op;
  left;
  right;
  kind = NodeKind.BinaryOp;
  constructor(op, type, left, right) {
    super(type);
    this.op = op;
    this.left = left;
    this.right = right;
  }
};
var CallNode = class extends Node {
  fn;
  args;
  kind = NodeKind.Call;
  fnNode;
  // eslint-disable-line @typescript-eslint/no-explicit-any
  wgslFnNode;
  constructor(type, fn, args, fnNode, wgslFnNode) {
    super(type);
    this.fn = fn;
    this.args = args;
    this.fnNode = fnNode;
    this.wgslFnNode = wgslFnNode;
  }
};
var ConstructNode = class extends Node {
  args;
  kind = NodeKind.Construct;
  constructor(type, args) {
    super(type);
    this.args = args;
  }
};
var FieldNode = class extends Node {
  object;
  fieldName;
  kind = NodeKind.Field;
  constructor(type, object, fieldName) {
    super(type);
    this.object = object;
    this.fieldName = fieldName;
  }
};
var ArrayNode = class extends Node {
  kind = NodeKind.Array;
  elements;
  constructor(elementType, elements) {
    const sizedArrayDesc = {
      type: "sized-array",
      wgslType: `array<${elementType.wgslType}, ${elements.length}>`,
      element: elementType,
      length: elements.length
    };
    super(sizedArrayDesc);
    this.elements = elements;
  }
};
var IndexNode = class extends Node {
  array;
  index;
  kind = NodeKind.Index;
  constructor(type, array2, index2) {
    super(type);
    this.array = array2;
    this.index = index2;
  }
};
var field = (node2, name) => {
  const structDesc = node2.type;
  const fieldType = structDesc.fields[name];
  return new FieldNode(fieldType, node2, name);
};
var index = (array2, idx) => {
  const t = array2.type;
  let elementDesc;
  if (t.type === "array" || t.type === "sized-array") {
    elementDesc = t.element;
  } else if (isMatDesc(t)) {
    elementDesc = matColumnDesc(t);
  } else if (isVecDesc(t)) {
    elementDesc = vecElementDescOrSelf(t);
  } else {
    throw new Error(`[gpucat] Cannot index into type '${t.wgslType}', only array, matrix, and vector types support indexing.`);
  }
  return new IndexNode(elementDesc, array2, idx);
};
function fields(node2) {
  const desc = node2.type;
  if (!desc || typeof desc !== "object" || !("fields" in desc)) {
    throw new Error("[gpucat] fields() requires a struct-typed node");
  }
  const structFields = desc.fields;
  const result = { $node: node2 };
  for (const [fieldName, fieldDesc] of Object.entries(structFields)) {
    result[fieldName] = new FieldNode(fieldDesc, node2, fieldName);
  }
  return result;
}
var bitcastF32 = (node2) => new CallNode(f32$1, "bitcast<f32>", [node2]);
var bitcastI32 = (node2) => new CallNode(i32$1, "bitcast<i32>", [node2]);
var greaterThan = (a, b) => new BinaryOpNode(">", compareResultDesc(a.type), a, b);
var lessThan = (a, b) => new BinaryOpNode("<", compareResultDesc(a.type), a, b);
var greaterThanEqual = (a, b) => new BinaryOpNode(">=", compareResultDesc(a.type), a, b);
var lessThanEqual = (a, b) => new BinaryOpNode("<=", compareResultDesc(a.type), a, b);
var equal = (a, b) => new BinaryOpNode("==", compareResultDesc(a.type), a, b);
var notEqual = (a, b) => new BinaryOpNode("!=", compareResultDesc(a.type), a, b);
var any = (a) => new CallNode(bool$1, "any", [a]);
var all = (a) => new CallNode(bool$1, "all", [a]);
function array(elements) {
  return new ArrayNode(elements[0].type, elements);
}
function f32(v = 0) {
  if (isNode(v))
    return new CallNode(f32$1, "f32", [v]);
  return new LiteralNode(f32$1, v);
}
function i32(v = 0) {
  if (isNode(v))
    return new CallNode(i32$1, "i32", [v]);
  return new LiteralNode(i32$1, Math.trunc(v));
}
function u32(v = 0) {
  if (isNode(v))
    return new CallNode(u32$1, "u32", [v]);
  return new LiteralNode(u32$1, Math.trunc(v));
}
var bool = (v) => new LiteralNode(bool$1, v ? 1 : 0);
function wrapScalar(v, elemType) {
  if (isNode(v))
    return v;
  if (elemType === "bool")
    return new LiteralNode(bool$1, v ? 1 : 0);
  if (elemType === "i32")
    return new LiteralNode(i32$1, Math.trunc(v));
  if (elemType === "u32")
    return new LiteralNode(u32$1, Math.trunc(v));
  if (elemType === "f16")
    return new LiteralNode(f16$1, v);
  return new LiteralNode(f32$1, v);
}
function elemOf(type) {
  if (type.endsWith("h"))
    return "f16";
  if (type.endsWith("f"))
    return "f32";
  if (type.endsWith("i"))
    return "i32";
  if (type.endsWith("u"))
    return "u32";
  return "bool";
}
function makeVec2(desc) {
  const e = elemOf(desc.wgslType);
  function ctor(a, b) {
    if (b === void 0)
      return new ConstructNode(desc, [wrapScalar(a, e)]);
    return new ConstructNode(desc, [wrapScalar(a, e), wrapScalar(b, e)]);
  }
  return ctor;
}
function makeVec3(desc) {
  const e = elemOf(desc.wgslType);
  function ctor(a, b, c) {
    if (b === void 0)
      return new ConstructNode(desc, [wrapScalar(a, e)]);
    if (c === void 0)
      return new ConstructNode(desc, [wrapScalar(a, e), wrapScalar(b, e)]);
    return new ConstructNode(desc, [wrapScalar(a, e), wrapScalar(b, e), wrapScalar(c, e)]);
  }
  return ctor;
}
function makeVec4(desc) {
  const e = elemOf(desc.wgslType);
  function ctor(a, b, c, dVal) {
    if (b === void 0)
      return new ConstructNode(desc, [wrapScalar(a, e)]);
    if (c === void 0)
      return new ConstructNode(desc, [wrapScalar(a, e), wrapScalar(b, e)]);
    if (dVal === void 0)
      return new ConstructNode(desc, [wrapScalar(a, e), wrapScalar(b, e), wrapScalar(c, e)]);
    return new ConstructNode(desc, [wrapScalar(a, e), wrapScalar(b, e), wrapScalar(c, e), wrapScalar(dVal, e)]);
  }
  return ctor;
}
var vec2 = makeVec2(vec2f$1);
var vec3 = makeVec3(vec3f$1);
var vec4 = makeVec4(vec4f$1);
var vec2f = makeVec2(vec2f$1);
var vec3f = makeVec3(vec3f$1);
var vec4f = makeVec4(vec4f$1);
var vec2i = makeVec2(vec2i$1);
var vec3i = makeVec3(vec3i$1);
var vec4i = makeVec4(vec4i$1);
var vec2u = makeVec2(vec2u$1);
var vec3u = makeVec3(vec3u$1);
var vec4u = makeVec4(vec4u$1);
var vec2h = makeVec2(vec2h$1);
var vec3h = makeVec3(vec3h$1);
var vec4h = makeVec4(vec4h$1);
var vec2b = makeVec2(vec2bool);
var vec3b = makeVec3(vec3bool);
var vec4b = makeVec4(vec4bool);
var mat4 = (c0, c1, c2, c3) => new ConstructNode(mat4x4f$1, [c0, c1, c2, c3]);
function mat3(c0, c1, c2, s10, s11, s12, s20, s21, s22) {
  if (s10 !== void 0) {
    return new ConstructNode(mat3x3f$1, [c0, c1, c2, s10, s11, s12, s20, s21, s22]);
  }
  if (c1 !== void 0 && c2 !== void 0) {
    return new ConstructNode(mat3x3f$1, [c0, c1, c2]);
  }
  const z = new LiteralNode(f32$1, 0);
  return new ConstructNode(mat3x3f$1, [c0, z, z, z, c0, z, z, z, c0]);
}
var add$1 = (a, b) => new BinaryOpNode("+", arithResultDesc(a.type, b.type), a, b);
var sub$1 = (a, b) => new BinaryOpNode("-", arithResultDesc(a.type, b.type), a, b);
var div = (a, b) => new BinaryOpNode("/", arithResultDesc(a.type, b.type), a, b);
var mul = (a, b) => new BinaryOpNode("*", mulResultDesc(a.type, b.type), a, b);
var dot = (a, b) => new CallNode(f32$1, "dot", [a, b]);
var cross = (a, b) => new CallNode(a.type, "cross", [a, b]);
var normalize$1 = (a) => new CallNode(a.type, "normalize", [a]);
var length = (a) => new CallNode(f32$1, "length", [a]);
var abs = (a) => new CallNode(a.type, "abs", [a]);
var floor = (a) => new CallNode(a.type, "floor", [a]);
var ceil = (a) => new CallNode(a.type, "ceil", [a]);
var fract = (a) => new CallNode(a.type, "fract", [a]);
var sqrt = (a) => new CallNode(a.type, "sqrt", [a]);
var sin = (a) => new CallNode(a.type, "sin", [a]);
var cos = (a) => new CallNode(a.type, "cos", [a]);
var negate$1 = (a) => new CallNode(a.type, "negate", [a]);
var pow = (a, b) => new CallNode(a.type, "pow", [a, b]);
function max$1(a, b, ...rest) {
  let result = new CallNode(a.type, "max", [a, b]);
  for (const n of rest) {
    result = new CallNode(a.type, "max", [result, n]);
  }
  return result;
}
function min$1(a, b, ...rest) {
  let result = new CallNode(a.type, "min", [a, b]);
  for (const n of rest) {
    result = new CallNode(a.type, "min", [result, n]);
  }
  return result;
}
var clamp$1 = (a, lo, hi) => new CallNode(a.type, "clamp", [a, lo, hi]);
var mix = (a, b, t) => new CallNode(a.type, "mix", [a, b, t]);
var step = (edge, x) => new CallNode(x.type, "step", [edge, x]);
var smoothstep = (lo, hi, x) => new CallNode(x.type, "smoothstep", [lo, hi, x]);
var sign = (a) => new CallNode(a.type, "sign", [a]);
var mod = (a, b) => new BinaryOpNode("%", a.type, a, b);
var or = (a, b) => new BinaryOpNode("||", bool$1, a, b);
var and = (a, b) => new BinaryOpNode("&&", bool$1, a, b);
var not = (a) => new CallNode(bool$1, "not", [a]);
var dpdx = (a) => new CallNode(a.type, "dpdx", [a]);
var dpdy = (a) => new CallNode(a.type, "dpdy", [a]);
var fwidth = (a) => new CallNode(a.type, "fwidth", [a]);
var dpdxCoarse = (a) => new CallNode(a.type, "dpdxCoarse", [a]);
var dpdyCoarse = (a) => new CallNode(a.type, "dpdyCoarse", [a]);
var fwidthCoarse = (a) => new CallNode(a.type, "fwidthCoarse", [a]);
var dpdxFine = (a) => new CallNode(a.type, "dpdxFine", [a]);
var dpdyFine = (a) => new CallNode(a.type, "dpdyFine", [a]);
var fwidthFine = (a) => new CallNode(a.type, "fwidthFine", [a]);
var bitwiseAnd = (a, b) => new BinaryOpNode("&", a.type, a, b);
var bitwiseOr = (a, b) => new BinaryOpNode("|", a.type, a, b);
var bitwiseXor = (a, b) => new BinaryOpNode("^", a.type, a, b);
var shiftLeft = (a, b) => new BinaryOpNode("<<", a.type, a, b);
var shiftRight = (a, b) => new BinaryOpNode(">>", a.type, a, b);
var StackNode = class extends Node {
  kind = NodeKind.Stack;
  body;
  constructor(initial) {
    super(Void);
    this.body = initial ? [...initial] : [];
  }
  push(node2) {
    this.body.push(node2);
  }
};
var FnNode = class extends Node {
  kind = NodeKind.Fn;
  fnName;
  paramDescs;
  jsFunc;
  constructor(returnType, paramDescs, jsFunc, fnName) {
    super(returnType);
    this.fnName = fnName ?? `fn_${this.id}`;
    this.paramDescs = paramDescs;
    this.jsFunc = jsFunc;
  }
  compute(opts) {
    return compute(this, opts);
  }
  trace() {
    const params = this.paramDescs.map((pd, i) => {
      const paramName = "name" in pd ? pd.name : void 0;
      const desc = "name" in pd ? pd.type : pd;
      return new ParameterNode(desc, i, paramName);
    });
    const stack = new StackNode();
    const prev = pushStack(stack);
    let output;
    try {
      output = this.jsFunc(...params);
    } finally {
      popStack(prev);
    }
    return { params, body: stack, output };
  }
};
var ParameterNode = class extends Node {
  paramIndex;
  paramName;
  kind = NodeKind.Parameter;
  constructor(type, paramIndex, paramName) {
    super(type);
    this.paramIndex = paramIndex;
    this.paramName = paramName;
  }
};
var ReturnNode = class extends Node {
  value;
  kind = NodeKind.Return;
  constructor(value) {
    super(value.type);
    this.value = value;
  }
};
var ConditionalNode = class extends Node {
  condition;
  ifTrue;
  kind = NodeKind.Conditional;
  ifFalse;
  constructor(condition, ifTrue, ifFalse) {
    super(ifTrue.type);
    this.condition = condition;
    this.ifTrue = ifTrue;
    this.ifFalse = ifFalse;
  }
};
var IfNode = class extends Node {
  condition;
  thenBody;
  kind = NodeKind.If;
  elseIfBranches = [];
  elseBody = null;
  constructor(condition, thenBody) {
    super(Void);
    this.condition = condition;
    this.thenBody = thenBody;
  }
};
var _loopVarCounter = 0;
var LoopNode = class extends Node {
  config;
  loopVar;
  callbackKey;
  body;
  kind = NodeKind.Loop;
  constructor(config, loopVar, callbackKey, body) {
    super(Void);
    this.config = config;
    this.loopVar = loopVar;
    this.callbackKey = callbackKey;
    this.body = body;
  }
};
var BreakNode = class extends Node {
  kind = NodeKind.Break;
  constructor() {
    super(Void);
  }
};
function If(condition, thenBody) {
  const thenStack = new StackNode();
  const prev = pushStack(thenStack);
  try {
    thenBody();
  } finally {
    popStack(prev);
  }
  const ifNode = new IfNode(condition, thenStack);
  addToStack(ifNode);
  const chain = {
    ElseIf(c, body) {
      const s = new StackNode();
      const f = pushStack(s);
      try {
        body();
      } finally {
        popStack(f);
      }
      ifNode.elseIfBranches.push({ condition: c, body: s });
      return chain;
    },
    Else(body) {
      const s = new StackNode();
      const f = pushStack(s);
      try {
        body();
      } finally {
        popStack(f);
      }
      ifNode.elseBody = s;
      return chain;
    }
  };
  return chain;
}
function Loop(o, callback) {
  let loopVarType = i32$1;
  let callbackKey = "i";
  const varName = `_loop_${_loopVarCounter++}`;
  if (typeof o === "object" && o !== null && !(o instanceof Node)) {
    const cfg = o;
    if (cfg.type)
      loopVarType = cfg.type;
    if (cfg.name)
      callbackKey = cfg.name;
  }
  const loopVar = new ParameterNode(loopVarType, 0, varName);
  const bodyStack = new StackNode();
  const prev = pushStack(bodyStack);
  try {
    callback({ [callbackKey]: loopVar });
  } finally {
    popStack(prev);
  }
  const node2 = new LoopNode(o, loopVar, callbackKey, bodyStack);
  addToStack(node2);
  return node2;
}
function Return(value) {
  if (value !== void 0)
    addToStack(new ReturnNode(value));
  else
    addToStack(new ReturnNode(new LiteralNode(Void, 0)));
}
function Break() {
  addToStack(new BreakNode());
}
function Fn(jsFunc, layout) {
  const paramDescs = layout?.params ?? [];
  const dummyParams = paramDescs.map((pd, i) => {
    const paramName = "name" in pd ? pd.name : void 0;
    const desc = "name" in pd ? pd.type : pd;
    return new ParameterNode(desc, i, paramName);
  });
  const traceStack = new StackNode();
  const prev = pushStack(traceStack);
  let inferred;
  try {
    const output = jsFunc(...dummyParams);
    inferred = output != null ? output.type : Void;
  } finally {
    popStack(prev);
  }
  let returnType = inferred;
  if (layout?.return) {
    if (inferred.wgslType !== layout.return.wgslType) {
      throw new Error(`[gpucat] Fn '${layout.name}' declares return '${layout.return.wgslType}' but the body returns '${inferred.wgslType}'.`);
    }
    returnType = layout.return;
  }
  if (returnType === Void && paramDescs.length === 0 && !layout) {
    return new FnNode(Void, [], jsFunc, void 0);
  }
  const fnNode = new FnNode(returnType, paramDescs, jsFunc, layout?.name);
  return (...args) => new CallNode(returnType, fnNode.fnName, args, fnNode);
}
function makeVar(init, label) {
  const varName = label ? `var_${_nodeId}_${label}` : `var_${_nodeId}`;
  const v = new VarNode(init.type, varName, init);
  if (currentStack !== null)
    currentStack.push(v);
  return v;
}
function makeLet(init, label) {
  const varName = label ? `let_${_nodeId}_${label}` : `let_${_nodeId}`;
  const v = new LetNode(init.type, varName, init);
  if (currentStack !== null)
    currentStack.push(v);
  return v;
}
var _computeCounter = 0;
var ComputeNode = class {
  id;
  fn;
  workgroupSize;
  name;
  /**
   * Set to true after dispose() is called.
   * The renderer checks this flag to skip dispatch and clean up GPU resources.
   */
  disposed = false;
  /**
   * Internal callback set by the renderer to clean up GPU resources (pipelines, caches).
   * @internal
   */
  _onDispose = null;
  constructor(opts) {
    this.id = `_compute_${_computeCounter++}`;
    this.fn = opts.fn;
    this.workgroupSize = opts.workgroupSize;
    this.name = opts.name;
  }
  /**
   * Frees GPU-related resources allocated for this compute node.
   * Call this method when the compute node is no longer used.
   */
  dispose() {
    if (this.disposed)
      return;
    this.disposed = true;
    this._onDispose?.();
  }
};
function compute(fn, opts) {
  return new ComputeNode({ fn, ...opts });
}
function struct(name, fields2) {
  const members = Object.entries(fields2).map(([n, desc]) => ({ name: n, type: desc }));
  const structDesc = { type: "struct", wgslType: name, glslType: name, name, fields: fields2 };
  const node2 = new StructNode(structDesc, members);
  const nestedDefs = /* @__PURE__ */ new Map();
  for (const desc of Object.values(fields2)) {
    if (isStructDef(desc))
      nestedDefs.set(desc.wgslType, desc);
  }
  function construct(fieldNodes) {
    const args = members.map((m) => fieldNodes[m.name]);
    return new ConstructNode(def, args);
  }
  const def = { type: "struct", wgslType: name, glslType: name, name, fields: fields2, members, node: node2, nestedDefs, construct };
  return def;
}
var StructNode = class extends Node {
  members;
  kind = NodeKind.Struct;
  constructor(desc, members) {
    super(desc);
    this.members = members;
  }
};
var AttributeNode = class extends Node {
  kind = NodeKind.Attribute;
  /** Either a name (geometry lookup) or direct GpuBuffer reference */
  source;
  /** Byte stride between elements. 0 = tightly packed. */
  stride;
  /** Byte offset within each stride. */
  offset;
  /** Whether this is per-instance data (stepMode: 'instance'). */
  instanced;
  constructor(desc, source, options = {}) {
    super(desc);
    this.source = source;
    this.stride = options.stride ?? 0;
    this.offset = options.offset ?? 0;
    this.instanced = options.instanced ?? false;
  }
  /** Whether this is a name-based lookup. */
  get isNamedReference() {
    return typeof this.source === "string";
  }
  /** Get the name, or null if buffer-based. */
  get name() {
    return typeof this.source === "string" ? this.source : null;
  }
  /** Get the buffer, or null if name-based. */
  get buffer() {
    return typeof this.source === "string" ? null : this.source;
  }
};
function attribute(nameOrBufferOrData, schemaOrOptions, maybeOptions) {
  if (typeof nameOrBufferOrData === "string") {
    const name = nameOrBufferOrData;
    const schema3 = schemaOrOptions;
    const options2 = maybeOptions ?? {};
    return new AttributeNode(schema3, name, options2);
  }
  if ("isGpuBuffer" in nameOrBufferOrData) {
    const buffer2 = nameOrBufferOrData;
    const options2 = schemaOrOptions ?? {};
    return new AttributeNode(buffer2.schema, buffer2, options2);
  }
  const data = nameOrBufferOrData;
  const schema2 = schemaOrOptions;
  const options = maybeOptions ?? {};
  const buffer = new GpuBuffer(schema2, {
    data,
    usage: "vertex"
  });
  return new AttributeNode(schema2, buffer, options);
}
var uv = (index2 = 0) => new AttributeNode(vec2f$1, "uv" + (index2 > 0 ? index2 : ""));
var BuiltinNode = class extends Node {
  builtinKind;
  kind = NodeKind.Builtin;
  constructor(builtinKind, desc) {
    super(desc);
    this.builtinKind = builtinKind;
  }
};
var builtin = (builtinKind, desc) => new BuiltinNode(builtinKind, desc);
var instanceIndex = /* @__PURE__ */ builtin("instance_index", u32$1);
var fragCoord = /* @__PURE__ */ builtin("position", vec4f$1);
var ComputeIndexNode = class extends Node {
  kind = NodeKind.ComputeIndex;
  constructor() {
    super(u32$1);
  }
};
var computeIndex = /* @__PURE__ */ new ComputeIndexNode();
var UniformNode = class extends Node {
  kind = NodeKind.Uniform;
  /** uniform name */
  name;
  /** The underlying Uniform data container */
  uniform;
  /**
   * The uniform group, determines the WGSL @group index, update cadence, and
   * struct packing. Defaults to `objectGroup`; reassign (e.g. `u.group = renderGroup`)
   * before the node is first rendered to move it to a shared group.
   */
  get group() {
    return this.uniform.group;
  }
  set group(g) {
    this.uniform.group = g;
  }
  /** Get the current value */
  get value() {
    return this.uniform.value;
  }
  /** Set value directly */
  set value(v) {
    this.uniform.value = v;
  }
  constructor(uniform2, name) {
    super(uniform2.schema);
    this.uniform = uniform2;
    this.name = name;
  }
  /**
   * Register an update callback that runs per frame/render/object.
   * The callback returns a value which is assigned to the uniform's value.
   */
  onUpdate(callback, updateType) {
    this.updateType = updateType;
    this.update = (frame2) => {
      const value = callback(frame2);
      if (value !== void 0) {
        this.uniform.value = value;
      }
    };
    return this;
  }
  /** Register an update callback for FRAME update type. */
  onFrameUpdate(callback) {
    return this.onUpdate(callback, UniformUpdateType.FRAME);
  }
  /** Register an update callback for RENDER update type. */
  onRenderUpdate(callback) {
    return this.onUpdate(callback, UniformUpdateType.RENDER);
  }
  /** Register an update callback for OBJECT update type. */
  onObjectUpdate(callback) {
    return this.onUpdate(callback, UniformUpdateType.OBJECT);
  }
};
function uniform(init, nameOrSchema) {
  if (typeof init === "object" && init !== null && "isUniform" in init) {
    const u2 = init;
    return new UniformNode(u2, `uniform_${_nodeId}`);
  }
  if (typeof init === "string") {
    const name2 = init;
    const schema2 = nameOrSchema;
    if (schema2 && "fields" in schema2 && "construct" in schema2) {
      const def = schema2;
      const u3 = new Uniform(def);
      const node2 = new UniformNode(u3, name2);
      return fields(node2);
    }
    const u2 = new Uniform(schema2);
    return new UniformNode(u2, name2);
  }
  const initNode = init;
  const name = nameOrSchema;
  const uniformId = name ?? `${initNode.type.wgslType}_${_nodeId}`;
  const initialValue = extractValue(initNode);
  const u = new Uniform(initNode.type, initialValue);
  return new UniformNode(u, uniformId);
}
function extractValue(node2) {
  if (node2.kind === NodeKind.Literal) {
    return node2.value;
  }
  if (node2.kind === NodeKind.Construct) {
    const values = [];
    for (const arg of node2.args) {
      const lit = arg.kind === NodeKind.Literal ? arg : null;
      if (lit && typeof lit.value === "number") {
        values.push(lit.value);
      } else {
        return void 0;
      }
    }
    return values;
  }
  return void 0;
}
var cameraProjectionMatrix = /* @__PURE__ */ new UniformNode(new Uniform(mat4x4f$1, void 0, renderGroup), "cameraProjectionMatrix").onRenderUpdate((frame2) => frame2.camera.projectionMatrix);
var cameraViewMatrix = /* @__PURE__ */ new UniformNode(new Uniform(mat4x4f$1, void 0, renderGroup), "cameraViewMatrix").onRenderUpdate((frame2) => frame2.camera.matrixWorldInverse);
var cameraNear = /* @__PURE__ */ new UniformNode(new Uniform(f32$1, void 0, renderGroup), "cameraNear").onRenderUpdate((frame2) => frame2.camera.near);
var cameraFar = /* @__PURE__ */ new UniformNode(new Uniform(f32$1, void 0, renderGroup), "cameraFar").onRenderUpdate((frame2) => frame2.camera.far);
var _samplerId = 0;
var GpuSampler = class {
  isGpuSampler = true;
  id = _samplerId++;
  minFilter;
  magFilter;
  mipmapFilter;
  addressModeU;
  addressModeV;
  addressModeW;
  maxAnisotropy;
  lodMinClamp;
  lodMaxClamp;
  /** For comparison samplers (shadow mapping) */
  compare;
  /** Renderer-set callback to clean up cache entry */
  _onDispose = null;
  disposed = false;
  constructor(options = {}) {
    this.minFilter = options.minFilter ?? "linear";
    this.magFilter = options.magFilter ?? "linear";
    this.mipmapFilter = options.mipmapFilter ?? "linear";
    this.addressModeU = options.addressModeU ?? "clamp-to-edge";
    this.addressModeV = options.addressModeV ?? "clamp-to-edge";
    this.addressModeW = options.addressModeW ?? "clamp-to-edge";
    this.maxAnisotropy = options.maxAnisotropy ?? 1;
    this.lodMinClamp = options.lodMinClamp ?? 0;
    this.lodMaxClamp = options.lodMaxClamp ?? 32;
    this.compare = options.compare;
  }
  /** Is this a comparison sampler? */
  get isComparison() {
    return this.compare !== void 0;
  }
  /** Settings key for deduplication */
  get settingsKey() {
    const base2 = `${this.minFilter}-${this.magFilter}-${this.mipmapFilter}-${this.addressModeU}-${this.addressModeV}-${this.addressModeW}-${this.maxAnisotropy}-${this.lodMinClamp}-${this.lodMaxClamp}`;
    return this.compare ? `${base2}-cmp-${this.compare}` : base2;
  }
  dispose() {
    if (this.disposed)
      return;
    this.disposed = true;
    this._onDispose?.();
    this._onDispose = null;
  }
};
var _sourceId = 0;
var Source = class {
  /** unique numeric ID */
  id;
  /** the data definition of a texture, can be an ImageBitmap, HTMLImageElement, canvas, video, or null */
  data;
  /** when set to `false`, the engine performs memory allocation but does not transfer data to GPU memory, useful for deferred loading */
  dataReady = true;
  /** version number, incremented when `needsUpdate` is set to true, used for dirty checking by the renderer */
  version = 0;
  /**
   * Constructs a new Source
   * @param data the data definition (ImageBitmap, HTMLImageElement, etc.)
   */
  constructor(data) {
    this.id = _sourceId++;
    this.data = data;
  }
  /** when set to `true`, increments the version counter to trigger a GPU upload on the next render */
  set needsUpdate(value) {
    if (value === true)
      this.version++;
  }
  /** returns the width of the source data, or 0 if no data */
  get width() {
    const data = this.data;
    if (!data || typeof data !== "object")
      return 0;
    if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) {
      return data.videoWidth;
    }
    if (typeof VideoFrame !== "undefined" && data instanceof VideoFrame) {
      return data.displayWidth;
    }
    if ("width" in data && typeof data.width === "number") {
      return data.width;
    }
    return 0;
  }
  /** returns the height of the source data, or 0 if no data */
  get height() {
    const data = this.data;
    if (!data || typeof data !== "object")
      return 0;
    if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) {
      return data.videoHeight;
    }
    if (typeof VideoFrame !== "undefined" && data instanceof VideoFrame) {
      return data.displayHeight;
    }
    if ("height" in data && typeof data.height === "number") {
      return data.height;
    }
    return 0;
  }
  /** returns the depth of the source data (for 3D textures), or 0 */
  get depth() {
    const data = this.data;
    if (!data || typeof data !== "object")
      return 0;
    if ("depth" in data && typeof data.depth === "number") {
      return data.depth;
    }
    return 0;
  }
};
var TEXTURE_USAGE = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
};
var _textureId = 0;
var GpuTexture = class {
  isGpuTexture = true;
  /** Unique ID */
  id = _textureId++;
  /** Schema type descriptor, source of truth for WGSL type */
  type;
  /** GPU texture dimension ('1d', '2d', '3d') */
  dimension;
  /** View dimension for createView() */
  viewDimension;
  // ─────────────────────────────────────────────────────────────────────────
  // GPUTextureDescriptor fields
  // ─────────────────────────────────────────────────────────────────────────
  width;
  height;
  depthOrArrayLayers;
  format;
  usage;
  mipLevelCount;
  sampleCount;
  // ─────────────────────────────────────────────────────────────────────────
  // Source data
  // ─────────────────────────────────────────────────────────────────────────
  /** Primary source (for 2D/3D) */
  source = null;
  /** Per-layer/face sources (for array/cube textures) */
  sources = [];
  /**
   * User-supplied mip levels (index 0 = level 1; level 0 lives in `source`/`sources`).
   * When non-empty the renderer uploads these and skips render-pass mip generation.
   */
  mipmaps = [];
  /** Generate mipmaps on upload */
  generateMipmaps = false;
  /** Storage textures: regenerate mips after a compute pass writes this texture (if it has mips). */
  mipmapsAutoUpdate = true;
  /** Flip Y on upload (for image sources) */
  flipY = false;
  /** Premultiply alpha on upload */
  premultiplyAlpha = false;
  // ─────────────────────────────────────────────────────────────────────────
  // Dirty tracking (same pattern as GpuBuffer)
  // ─────────────────────────────────────────────────────────────────────────
  /** Version number, incremented when needsUpdate is set */
  version = 0;
  /** Mark texture as needing a FULL re-upload. Takes priority over {@link updateRanges}. */
  set needsUpdate(_) {
    this.version++;
    this.needsFullUpload = true;
  }
  /** Track which layers need updating (for 2D array textures) */
  layerUpdates = /* @__PURE__ */ new Set();
  /**
   * Pending partial-upload regions as TEXEL ranges `{start, count}` into `source.data`, for 2D
   * source-backed textures. When non-empty at upload and {@link needsFullUpload} is not set, the renderer
   * uploads only the covering rows (`texSubImage2D` / `writeTexture`) instead of the whole texture.
   * Mirrors {@link layerUpdates}. Populated via {@link addUpdateRange}; cleared by the renderer after
   * upload. Overridden by a full upload (needsUpdate / resize).
   */
  updateRanges = [];
  /**
   * When true, the next upload re-specifies the whole texture (set by `needsUpdate`, a resize, or the
   * first upload) and takes priority over {@link updateRanges}. The renderer resets it after uploading.
   */
  needsFullUpload = false;
  /** Queue a partial (texel-range) update and trigger a re-upload, WITHOUT forcing a full upload. */
  addUpdateRange(start, count) {
    this.updateRanges.push({ start, count });
    this.version++;
  }
  // ─────────────────────────────────────────────────────────────────────────
  // Render target flag
  // ─────────────────────────────────────────────────────────────────────────
  /**
   * Whether this texture is a render target (managed by RenderTarget system).
   * When true, the renderer skips source data upload - the GPU texture is
   * created and managed by RenderTarget.
   */
  isRenderTargetTexture = false;
  /**
   * Render target this texture belongs to (color or depth attachment), or null.
   * Lets the bind path lazily (re)allocate a sampled render target whose own
   * render pass hasn't run this frame, e.g. it was resized between renders.
   */
  renderTarget = null;
  // ─────────────────────────────────────────────────────────────────────────
  // Lifecycle
  // ─────────────────────────────────────────────────────────────────────────
  /** Renderer-set callback to destroy GPU resources */
  _onDispose = null;
  /** Set to true after dispose() */
  disposed = false;
  // ─────────────────────────────────────────────────────────────────────────
  // Constructor
  // ─────────────────────────────────────────────────────────────────────────
  constructor(type, options) {
    this.type = type;
    this.dimension = textureDimension(type);
    this.viewDimension = textureViewDimension(type);
    const { width, height, depthOrArrayLayers } = extractTextureSize(type, options);
    this.width = width;
    this.height = height;
    this.depthOrArrayLayers = depthOrArrayLayers;
    this.format = options.format ?? (isStorageTextureDesc(type) ? type.format : isDepthTextureDesc(type) ? "depth32float" : "rgba8unorm");
    this.usage = options.usage ?? (isStorageTextureDesc(type) ? TEXTURE_USAGE.STORAGE_BINDING | TEXTURE_USAGE.TEXTURE_BINDING | TEXTURE_USAGE.COPY_DST | TEXTURE_USAGE.COPY_SRC : TEXTURE_USAGE.TEXTURE_BINDING | TEXTURE_USAGE.COPY_DST);
    this.mipmapsAutoUpdate = options.mipmapsAutoUpdate ?? true;
    this.mipLevelCount = options.mipLevelCount ?? 1;
    this.sampleCount = options.sampleCount ?? 1;
    this.generateMipmaps = options.generateMipmaps ?? false;
    this.flipY = options.flipY ?? false;
    this.premultiplyAlpha = options.premultiplyAlpha ?? false;
    const opts = options;
    if (opts.mipmaps) {
      this.mipmaps = opts.mipmaps.map((s) => s instanceof Source ? s : new Source(s));
    }
    if (opts.source) {
      this.source = opts.source instanceof Source ? opts.source : new Source(opts.source);
    }
    if (opts.sources) {
      this.sources = opts.sources.map((s) => s instanceof Source ? s : new Source(s));
    }
    if (opts.faces) {
      this.sources = opts.faces.map((s) => s instanceof Source ? s : new Source(s));
    }
  }
  // Convenience getters
  /** For cube textures: the size (width = height) */
  get size() {
    return this.width;
  }
  /** For 2D array: number of layers */
  get layers() {
    return this.depthOrArrayLayers;
  }
  /** For 3D: depth */
  get depth() {
    return this.depthOrArrayLayers;
  }
  /** For cube array: number of cubes */
  get cubeCount() {
    return this.depthOrArrayLayers / 6;
  }
  /** Is this a depth texture? */
  get isDepth() {
    return isDepthTextureDesc(this.type);
  }
  /** Is all source data ready for upload? */
  get isComplete() {
    if (this.source && !this.source.dataReady)
      return false;
    for (const s of this.sources) {
      if (!s.dataReady)
        return false;
    }
    if (isCubeTextureDesc(this.type) && this.sources.length !== 6)
      return false;
    return true;
  }
  dispose() {
    if (this.disposed)
      return;
    this.disposed = true;
    this._onDispose?.();
    this._onDispose = null;
    this.source = null;
    this.sources = [];
    this.mipmaps = [];
  }
};
function extractTextureSize(type, options) {
  const viewDim = textureViewDimension(type);
  const opts = options;
  switch (viewDim) {
    case "cube":
      return { width: opts.size, height: opts.size, depthOrArrayLayers: 6 };
    case "cube-array":
      return {
        width: opts.size,
        height: opts.size,
        depthOrArrayLayers: opts.cubeCount * 6
      };
    case "2d-array":
      return { width: opts.width, height: opts.height, depthOrArrayLayers: opts.layers };
    case "3d":
      return { width: opts.width, height: opts.height, depthOrArrayLayers: opts.depth };
    case "1d":
      return { width: opts.width, height: 1, depthOrArrayLayers: 1 };
    default:
      return { width: opts.width, height: opts.height, depthOrArrayLayers: 1 };
  }
}
var Texture = class _Texture {
  /** Type flag for runtime type checking */
  isTexture = true;
  /** The underlying GPU texture resource */
  _gpuTexture;
  /** The underlying sampler */
  _gpuSampler;
  /** Optional name for debugging */
  name = "";
  /**
   * Callback fired when the texture is updated.
   */
  onUpdate = null;
  /**
   * Whether this texture belongs to a render target. Forwards to the underlying `GpuTexture` (the
   * single source of truth the backends read), so setting it on the wrapper always takes effect;
   * a plain field here would silently not reach the `GpuTexture`, making the backend treat the
   * texture as a source upload (0-sized storage) instead of a render-target allocation.
   * @default false
   */
  get isRenderTargetTexture() {
    return this._gpuTexture.isRenderTargetTexture;
  }
  set isRenderTargetTexture(value) {
    this._gpuTexture.isRenderTargetTexture = value;
  }
  /**
   * Constructs a new Texture.
   *
   * @param image - The image source (ImageBitmap, HTMLImageElement, Source, etc.)
   * @param options - Texture options
   */
  constructor(image, options = {}) {
    const src = image instanceof Source ? image : image !== null ? new Source(image) : null;
    this._gpuTexture = new GpuTexture(texture2d(), {
      width: src?.width || 1,
      height: src?.height || 1,
      source: src ?? void 0,
      format: options.format,
      generateMipmaps: options.generateMipmaps ?? true,
      flipY: options.flipY ?? false,
      premultiplyAlpha: options.premultiplyAlpha ?? false
    });
    this._gpuSampler = new GpuSampler({
      addressModeU: options.wrapS ?? "clamp-to-edge",
      addressModeV: options.wrapT ?? "clamp-to-edge",
      magFilter: options.magFilter ?? "linear",
      minFilter: options.minFilter ?? "linear",
      mipmapFilter: options.mipmapFilter ?? "linear",
      maxAnisotropy: options.anisotropy ?? 1
    });
  }
  // ─── Convenience getters/setters that forward to internals ───
  /** Unique numeric ID */
  get id() {
    return this._gpuTexture.id;
  }
  /** Returns the width of the source, or 1 if no data. */
  get width() {
    return this._gpuTexture.width;
  }
  /** Returns the height of the source, or 1 if no data. */
  get height() {
    return this._gpuTexture.height;
  }
  /** The data source for this texture. */
  get source() {
    return this._gpuTexture.source;
  }
  set source(s) {
    this._gpuTexture.source = s;
    if (s) {
      this._gpuTexture.width = s.width || 1;
      this._gpuTexture.height = s.height || 1;
    }
  }
  /** Convenience getter for the source data. */
  get image() {
    return this._gpuTexture.source?.data;
  }
  /** Convenience setter for the source data. */
  set image(value) {
    if (this._gpuTexture.source) {
      this._gpuTexture.source.data = value;
    } else if (value !== null) {
      this._gpuTexture.source = new Source(value);
    }
  }
  /** Horizontal wrap mode (U direction). */
  get wrapS() {
    return this._gpuSampler.addressModeU;
  }
  set wrapS(v) {
    this._gpuSampler.addressModeU = v;
  }
  /** Vertical wrap mode (V direction). */
  get wrapT() {
    return this._gpuSampler.addressModeV;
  }
  set wrapT(v) {
    this._gpuSampler.addressModeV = v;
  }
  /** Magnification filter. */
  get magFilter() {
    return this._gpuSampler.magFilter;
  }
  set magFilter(v) {
    this._gpuSampler.magFilter = v;
  }
  /** Minification filter. */
  get minFilter() {
    return this._gpuSampler.minFilter;
  }
  set minFilter(v) {
    this._gpuSampler.minFilter = v;
  }
  /** Mipmap filter mode. */
  get mipmapFilter() {
    return this._gpuSampler.mipmapFilter;
  }
  set mipmapFilter(v) {
    this._gpuSampler.mipmapFilter = v;
  }
  /** Anisotropic filtering level. */
  get anisotropy() {
    return this._gpuSampler.maxAnisotropy;
  }
  set anisotropy(v) {
    this._gpuSampler.maxAnisotropy = v;
  }
  /** WebGPU texture format. */
  get format() {
    return this._gpuTexture.format;
  }
  set format(v) {
    this._gpuTexture.format = v;
  }
  /** Whether to auto-generate mipmaps. */
  get generateMipmaps() {
    return this._gpuTexture.generateMipmaps;
  }
  set generateMipmaps(v) {
    this._gpuTexture.generateMipmaps = v;
  }
  /**
   * User-provided mip levels (index 0 = level 1). When non-empty the renderer
   * uploads these and skips auto-generation. Empty by default.
   */
  get mipmaps() {
    return this._gpuTexture.mipmaps;
  }
  set mipmaps(v) {
    this._gpuTexture.mipmaps = v;
  }
  /** Whether to flip the image vertically when uploading. */
  get flipY() {
    return this._gpuTexture.flipY;
  }
  set flipY(v) {
    this._gpuTexture.flipY = v;
  }
  /** Whether to premultiply alpha. */
  get premultiplyAlpha() {
    return this._gpuTexture.premultiplyAlpha;
  }
  set premultiplyAlpha(v) {
    this._gpuTexture.premultiplyAlpha = v;
  }
  /** Version for dirty tracking. */
  get version() {
    return this._gpuTexture.version;
  }
  /** Set to `true` to trigger a GPU upload on the next render. */
  set needsUpdate(value) {
    if (value) {
      this._gpuTexture.needsUpdate = true;
      if (this._gpuTexture.source) {
        this._gpuTexture.source.needsUpdate = true;
      }
      this.onUpdate?.(this);
    }
  }
  /** Renderer-set callback to destroy GPU resources. */
  // TODO: did we ever need it?
  // get _onDispose(): (() => void) | null { return this._gpuTexture._onDispose; }
  // set _onDispose(v: (() => void) | null) { this._gpuTexture._onDispose = v; }
  /**
   * Creates a clone of this texture.
   * Note: The clone shares the same Source by default.
   */
  clone() {
    const tex = new _Texture(this.source, {
      wrapS: this.wrapS,
      wrapT: this.wrapT,
      magFilter: this.magFilter,
      minFilter: this.minFilter,
      mipmapFilter: this.mipmapFilter,
      anisotropy: this.anisotropy,
      format: this.format,
      generateMipmaps: this.generateMipmaps,
      flipY: this.flipY,
      premultiplyAlpha: this.premultiplyAlpha
    });
    tex.name = this.name;
    tex.mipmaps = [...this.mipmaps];
    return tex;
  }
  /**
   * Disposes of the texture and its GPU resources.
   */
  dispose() {
    this._gpuTexture.dispose();
    this._gpuSampler.dispose();
  }
};
var DepthTexture = class _DepthTexture {
  isDepthTexture = true;
  /** The underlying GPU texture resource */
  _gpuTexture;
  /** The underlying sampler */
  _gpuSampler;
  /** Optional name for debugging */
  name = "";
  /**
   * Constructs a new DepthTexture.
   *
   * @param width - The width of the texture
   * @param height - The height of the texture
   * @param format - The depth format (default: 'depth24plus')
   */
  constructor(width, height, format = "depth24plus") {
    this._gpuTexture = new GpuTexture(textureDepth2d, {
      width,
      height,
      format,
      // Spec-fixed numeric flags (not the WebGPU `GPUTextureUsage` global), so a DepthTexture can be
      // constructed under a WebGL2 context / headless where that global is undefined.
      usage: TEXTURE_USAGE.RENDER_ATTACHMENT | TEXTURE_USAGE.TEXTURE_BINDING
    });
    this._gpuSampler = new GpuSampler({
      compare: "less",
      magFilter: "linear",
      minFilter: "linear"
    });
  }
  get id() {
    return this._gpuTexture.id;
  }
  get width() {
    return this._gpuTexture.width;
  }
  get height() {
    return this._gpuTexture.height;
  }
  get format() {
    return this._gpuTexture.format;
  }
  get compareFunction() {
    return this._gpuSampler.compare;
  }
  set compareFunction(v) {
    this._gpuSampler.compare = v;
  }
  /** Version for dirty tracking. */
  get version() {
    return this._gpuTexture.version;
  }
  /** Mark as needing re-upload. */
  set needsUpdate(v) {
    if (v)
      this._gpuTexture.needsUpdate = true;
  }
  /** Set the size of the depth texture. */
  setSize(width, height) {
    if (this._gpuTexture.width !== width || this._gpuTexture.height !== height) {
      this._gpuTexture.width = width;
      this._gpuTexture.height = height;
      this._gpuTexture.needsUpdate = true;
    }
  }
  clone() {
    const tex = new _DepthTexture(this.width, this.height, this.format);
    tex.name = this.name;
    tex.compareFunction = this.compareFunction;
    return tex;
  }
  dispose() {
    this._gpuTexture.dispose();
    this._gpuSampler.dispose();
  }
};
var RenderTarget = class {
  isRenderTarget = true;
  /** Brand set true on CubeRenderTarget; declared here so `rt.isCubeRenderTarget` types on a RenderTarget ref. */
  isCubeRenderTarget;
  /** The width of the render target */
  width;
  /** The height of the render target */
  height;
  /** The MSAA sample count of the render target */
  samples;
  /**
   * Array of color attachment textures.
   * Each has its own mutable `.format` (per-attachment formats supported by mutating `textures[i].format`).
   * Each has a `.name` for MRT mapping; the first texture is also accessible via the `texture` getter.
   */
  textures;
  /**
   * The depth ATTACHMENT texture — always present when the target has a depth buffer, and what the
   * backends read to build/attach depth (so depth testing always works). Internal: it is NOT the
   * sampling surface. Consumers sample via the public {@link depthTexture} getter, which only exposes
   * this when the depth is declared sampled.
   */
  _depthAttachment = null;
  /**
   * The depth attachment exposed for SAMPLING, or null when the depth isn't declared sampled.
   * three.js-aligned: a render target's depth is readable as a texture only when you opt in
   * (`depthSampled: true`, an explicit `depthTexture`, or `PassNode.getDepthTextureNode()`), mirroring
   * three.js where the *presence* of `renderTarget.depthTexture` is the signal. The actual depth
   * attachment for depth testing always exists (see {@link _depthAttachment}); returning null here
   * makes sampling an undeclared depth fail loud (a null at wiring time) instead of silently reading
   * an unwritten texture — which on the WebGL backend reads as ~1.0 everywhere, e.g. no shadows.
   */
  get depthTexture() {
    return this.depthSampled ? this._depthAttachment : null;
  }
  /**
   * Whether the depth attachment is sampled. When false and the target owns an
   * auto-allocated depth, the WebGL backend attaches a depth RENDERBUFFER instead
   * of a texture (three.js parity, more broadly FBO-complete; depth-testing still
   * works). Set true by `PassNode.getDepthTextureNode()` or the `depthSampled` option.
   * WebGPU always allocates the attachment as a texture, so it is unaffected.
   */
  depthSampled = false;
  /**
   * Viewport for renders into this target as a `Vec4` [x, y, width, height] in the target's pixels
   * (top-left origin); null = full target. A render into a target uses the target's own viewport/scissor,
   * never the renderer's swapchain one, so a swapchain compositing viewport can't leak into a
   * render-to-texture (or cube) pass.
   */
  viewport = null;
  /** Scissor rect as a `Vec4` [x, y, width, height] in the target's pixels; null = full target. Clips only while scissorTest is on. */
  scissor = null;
  /** Whether the scissor test is enabled for renders into this target. */
  scissorTest = false;
  /** Constructs a new render target */
  constructor(width, height, opts = {}) {
    this.width = width;
    this.height = height;
    this.samples = opts.samples ?? 1;
    const defaultFormat2 = opts.colorFormat ?? "rgba16float";
    const count = opts.count ?? 1;
    this.textures = [];
    for (let i = 0; i < count; i++) {
      const texture2 = createRenderTargetTexture(this, width, height, defaultFormat2);
      texture2.name = i === 0 ? "output" : `output${i}`;
      texture2._gpuTexture.renderTarget = this;
      this.textures.push(texture2);
    }
    if (opts.depthTexture) {
      this._depthAttachment = opts.depthTexture;
      this._depthAttachment._gpuTexture.isRenderTargetTexture = true;
      this.depthSampled = true;
    } else if (opts.depthBuffer !== false) {
      const depthFormat = opts.depthFormat ?? (opts.stencilBuffer ? "depth24plus-stencil8" : "depth24plus");
      const depthTexture2 = new DepthTexture(width, height, depthFormat);
      depthTexture2.name = "depth";
      depthTexture2._gpuTexture.isRenderTargetTexture = true;
      this._depthAttachment = depthTexture2;
      this.depthSampled = opts.depthSampled ?? false;
    }
    if (this._depthAttachment) {
      this._depthAttachment._gpuTexture.renderTarget = this;
    }
  }
  /** The first color attachment texture, or undefined when count=0 (depth-only target). */
  get texture() {
    return this.textures[0];
  }
  set texture(value) {
    if (value === void 0) {
      this.textures.length = 0;
      return;
    }
    if (this.textures.length === 0) {
      this.textures.push(value);
    } else {
      this.textures[0] = value;
    }
  }
  /**
   * Resize the render target. Old GPU resources are NOT destroyed here: the
   * renderer reallocates lazily on next use in `ensureRenderTargetTexturesAllocated`,
   * where `setRenderTargetTexture` destroys the old texture and creates the new
   * one atomically. Marking `needsUpdate` (+ the size mismatch) is enough to
   * trigger that: a version-driven reallocation rather than eager destruction.
   *
   * Eagerly disposing here would destroy a GPU texture synchronously, opening a
   * window where another pass that already recorded a draw against it (e.g. a
   * shared depth attachment) submits with a destroyed texture. The lazy path has
   * no such window.
   */
  setSize(width, height) {
    if (this.width === width && this.height === height)
      return;
    this.width = width;
    this.height = height;
    for (const tex of this.textures) {
      tex._gpuTexture.width = width;
      tex._gpuTexture.height = height;
      tex._gpuTexture.needsUpdate = true;
    }
    if (this._depthAttachment) {
      this._depthAttachment.setSize(width, height);
    }
  }
  /**
   * Dispose of the render target's GPU resources.
   * This triggers the _onDispose callbacks set by the renderer cache.
   */
  dispose() {
    for (const tex of this.textures) {
      tex._gpuTexture.dispose();
    }
    if (this._depthAttachment) {
      this._depthAttachment._gpuTexture.dispose();
    }
  }
  /** Returns the texture index for the given name, or -1 if not found. */
  getTextureIndex(name) {
    for (let i = 0; i < this.textures.length; i++) {
      if (this.textures[i].name === name)
        return i;
    }
    return -1;
  }
};
function createRenderTargetTexture(_renderTarget, width, height, format) {
  const image = { width, height };
  const texture2 = new Texture(image);
  texture2.format = format;
  texture2.isRenderTargetTexture = true;
  texture2.generateMipmaps = false;
  texture2.flipY = false;
  texture2._gpuTexture.isRenderTargetTexture = true;
  return texture2;
}
var SubBuildNode = class extends Node {
  node;
  subBuildName;
  kind = NodeKind.SubBuild;
  constructor(node2, subBuildName, nodeType = null) {
    super(nodeType ?? node2.type);
    this.node = node2;
    this.subBuildName = subBuildName;
  }
};
function subBuild(node2, name, type = null) {
  return new SubBuildNode(node2, name, type);
}
var VaryingNode = class extends Node {
  kind = NodeKind.Varying;
  /** The source node wrapped with subBuild('VERTEX') */
  node;
  /** The name of the varying in the shader (auto-generated if null) */
  name;
  /** Interpolation type */
  interpolationType = null;
  /** Interpolation sampling */
  interpolationSampling = null;
  constructor(source, name = null) {
    super(source.type);
    this.node = subBuild(source, "VERTEX");
    this.name = name;
    this.global = true;
  }
  /**
   * Set the WGSL @interpolate qualifier for this varying.
   */
  setInterpolation(type, sampling) {
    this.interpolationType = type;
    this.interpolationSampling = sampling ?? null;
    return this;
  }
};
var varying = (source, name) => new VaryingNode(source, name ?? null);
var SamplerNode = class _SamplerNode extends Node {
  kind = NodeKind.Sampler;
  /** The GpuSampler - always has a valid default */
  value = new GpuSampler();
  /** Unique ID for this sampler instance */
  samplerId;
  /** Uniform group, determines @group index. */
  group;
  constructor(desc, samplerId, group = objectGroup) {
    super(desc);
    this.samplerId = samplerId;
    this.group = group;
  }
  /** Settings key from the GpuSampler (for deduplication) */
  get settingsKey() {
    return this.value.settingsKey;
  }
  /** Sampling parameters (forwarded from GpuSampler) */
  get minFilter() {
    return this.value.minFilter;
  }
  get magFilter() {
    return this.value.magFilter;
  }
  get mipmapFilter() {
    return this.value.mipmapFilter;
  }
  get addressModeU() {
    return this.value.addressModeU;
  }
  get addressModeV() {
    return this.value.addressModeV;
  }
  get addressModeW() {
    return this.value.addressModeW;
  }
  get maxAnisotropy() {
    return this.value.maxAnisotropy;
  }
  get compare() {
    return this.value.compare;
  }
  /** Clone this sampler (shares same GpuSampler reference) */
  clone() {
    const cloned = new _SamplerNode(this.type, this.samplerId, this.group);
    cloned.value = this.value;
    return cloned;
  }
};
function storageMirrorBytesPerTexel(element2) {
  const stride = layoutStrideOf(element2, "std430");
  if (stride === 4)
    return 4;
  if (stride === 8)
    return 8;
  if (stride % 16 === 0)
    return 16;
  throw new Error(`[gpucat] storage() read-lowering: element stride ${stride} bytes has no whole-texel WebGL layout (supported: 4 \u2192 r32uint, 8 \u2192 rg32uint, multiples of 16 \u2192 rgba32uint). Pad the element to a multiple of 16 bytes to read it on WebGL2.`);
}
var TextureBindingNode = class extends Node {
  kind = NodeKind.TextureBinding;
  /** The GpuTexture */
  value = null;
  /**
   * When set, this binding is NOT a GpuTexture but a read-only storage `GpuBuffer` reinterpreted as an
   * `rgba32uint` texture — the WebGL `storage()` read-lowering (WebGL2 has no SSBO). `value` stays null;
   * the renderer reads the buffer's bytes directly as `width × height` u32 texels and caches one GL
   * texture per `GpuBuffer`. WebGPU never sets this (storage stays a native `array<Struct>` there).
   */
  storageBufferSource = null;
  /**
   * When set, this binding's texture is the OUTPUT of a render pass, refreshed each frame by that pass.
   * Carrying the source on the binding (not on a bespoke node subclass) is what lets any sampling node —
   * color or depth — share one lifecycle: `getChildren` reaches `passNode` through here so discovery
   * renders the source pass and orders it before consumers, and because `.sample()`/`.load()` clones
   * SHARE this binding, that wiring survives cloning automatically. `previous` selects the ping-pong
   * (last-frame) texture. `value` is (re)written from the pass each frame; the pass owns the texture.
   */
  passSource = null;
  /** Unique ID for this texture binding (e.g. 'tAlbedo', 'tShadowMap'). */
  textureId;
  /** Uniform group, determines @group index. */
  group;
  constructor(desc, textureId, group = objectGroup) {
    super(desc);
    this.textureId = textureId;
    this.group = group;
  }
};
function textureResultVec4(desc) {
  const sampleType = desc.sampleType?.type;
  return sampleType === "u32" ? vec4u$1 : sampleType === "i32" ? vec4i$1 : vec4f$1;
}
var TextureNode = class _TextureNode extends Node {
  kind = NodeKind.Texture;
  /** The texture binding, holds GPU resource, textureId, group. */
  bindingNode;
  /**
   * The texture coordinate node, derived from the texture's dimensionality:
   * `vec2f` for 2D, `vec3f` for 3D (e.g. raymarching a volume or a 3D LUT),
   * `f32` for 1D. Defaults to varying(uv()) (2D).
   */
  uvNode;
  /**
   * The reference node
   * When sampling with different UVs, this points to the base texture node.
   */
  referenceNode = null;
  /**
   * The sampler node for this texture.
   * Auto-created by texture() factory from texture settings.
   * Can be set explicitly for custom sampler sharing.
   */
  samplerNode = null;
  /** Current sampling mode */
  samplingMode = "sample";
  /** Level node for textureSampleLevel (f32 for regular textures) */
  levelNode = null;
  /** Bias node for textureSampleBias */
  biasNode = null;
  /** Gradient nodes for textureSampleGrad [ddx, ddy] */
  gradNode = null;
  /** Offset node for sampling with offset (2D and 2D-array only, must be const) */
  offsetNode = null;
  /** Integer coordinates for textureLoad */
  loadCoords = null;
  /** Level for textureLoad (i32) */
  loadLevel = null;
  constructor(bindingNode, uvNode = null) {
    super(textureResultVec4(bindingNode.type));
    this.bindingNode = bindingNode;
    this.uvNode = uvNode ?? varying(uv());
  }
  /** Get the base texture node (follows referenceNode chain) */
  getBase() {
    return this.referenceNode ? this.referenceNode.getBase() : this;
  }
  /** Convert this texture node to a sampler type */
  convert(type) {
    const desc = type === "sampler" ? sampler$1 : samplerComparison;
    return new CallNode(desc, type, [this]);
  }
  /** Clone this texture node with all sampling properties */
  clone() {
    const cloned = new _TextureNode(this.bindingNode, this.uvNode);
    cloned.referenceNode = this.referenceNode;
    cloned.samplerNode = this.samplerNode;
    cloned.samplingMode = this.samplingMode;
    cloned.levelNode = this.levelNode;
    cloned.biasNode = this.biasNode;
    cloned.gradNode = this.gradNode;
    cloned.offsetNode = this.offsetNode;
    cloned.loadCoords = this.loadCoords;
    cloned.loadLevel = this.loadLevel;
    return cloned;
  }
  /** Sample the texture at the given coordinates (vec2 for 2D, vec3 for 3D, f32 for 1D). */
  sample(uvNode) {
    const textureNode = this.clone();
    textureNode.uvNode = uvNode;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Use textureSampleLevel with explicit mip level */
  level(levelNode) {
    const textureNode = this.clone();
    textureNode.samplingMode = "level";
    textureNode.levelNode = levelNode;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Use textureSampleBias with mip level bias */
  bias(biasNode) {
    const textureNode = this.clone();
    textureNode.samplingMode = "bias";
    textureNode.biasNode = biasNode;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Use textureSampleGrad with explicit gradients */
  grad(ddx, ddy) {
    const textureNode = this.clone();
    textureNode.samplingMode = "grad";
    textureNode.gradNode = [ddx, ddy];
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Add offset to sampling (2D and 2D-array only, must be const expression) */
  offset(offsetNode) {
    const textureNode = this.clone();
    textureNode.offsetNode = offsetNode;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  load(a, b) {
    if (a.type === "struct") {
      const schema2 = a;
      const layout = structFieldLayout(schema2);
      const idx = ensureU32(b);
      const texelBase = layout.texelStride === 1 ? idx : idx.mul(u32(layout.texelStride));
      return buildRecordAccessor(this.getBase(), schema2, texelBase, storageRowWidth(this.getBase()));
    }
    const textureNode = this.clone();
    textureNode.samplingMode = "load";
    textureNode.loadCoords = a;
    textureNode.loadLevel = b ?? null;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Read a struct record starting at an explicit TEXEL index (the primitive under {@link load}). */
  loadAt(schema2, texel) {
    return buildRecordAccessor(this.getBase(), schema2, ensureU32(texel), storageRowWidth(this.getBase()));
  }
};
function ensureU32(n) {
  return n.type.wgslType === "u32" ? n : u32(n);
}
function readTexel(base2, texelIndex, width) {
  const x = i32(texelIndex.mod(width));
  const y = i32(texelIndex.div(width));
  return base2.load(vec2i(x, y), i32(0));
}
function storageRowWidth(base2) {
  return textureDimensions(base2.bindingNode).x;
}
function decodeField(base2, texelBase, width, byteOffset, type) {
  const texelWithin = Math.floor(byteOffset / 16);
  const comp = byteOffset % 16 / 4;
  const t = type.wgslType;
  const texAt = (tw) => readTexel(base2, tw === 0 ? texelBase : texelBase.add(u32(tw)), width);
  const lane = (texel2, i) => [texel2.x, texel2.y, texel2.z, texel2.w][i];
  const texel = texAt(texelWithin);
  if (isPackedDesc(type)) {
    const spec = PACKED_SPECS[type.type];
    const logical = spec.lanes === 4 ? vec4f$1 : vec2f$1;
    return new CallNode(logical, spec.unpackFn, [lane(texel, comp)]);
  }
  if (isBitsDesc(type)) {
    const laneNode = lane(texel, comp);
    const sub3 = {};
    for (const bf of type.fields) {
      Object.defineProperty(sub3, bf.name, {
        enumerable: true,
        get: () => {
          const shifted = bf.shift === 0 ? laneNode : shiftRight(laneNode, u32(bf.shift));
          if (bf.width >= 32)
            return shifted;
          const mask = (1 << bf.width) - 1 >>> 0;
          return bitwiseAnd(shifted, u32(mask));
        }
      });
    }
    return sub3;
  }
  if ("scalar" in type && "len" in type) {
    const len3 = type.len;
    const lanes = (reinterpret) => Array.from({ length: len3 }, (_, k) => reinterpret(lane(texel, comp + k)));
    if (type.scalar === "u32") {
      if (len3 === 4)
        return texel;
      const c = lanes((l) => l);
      if (len3 === 1)
        return c[0];
      return len3 === 2 ? vec2u(c[0], c[1]) : vec3u(c[0], c[1], c[2]);
    }
    if (type.scalar === "i32") {
      const c = lanes(bitcastI32);
      if (len3 === 1)
        return c[0];
      return len3 === 2 ? vec2i(c[0], c[1]) : len3 === 3 ? vec3i(c[0], c[1], c[2]) : vec4i(c[0], c[1], c[2], c[3]);
    }
    if (type.scalar === "f32") {
      const c = lanes(bitcastF32);
      if (len3 === 1)
        return c[0];
      return len3 === 2 ? vec2f(c[0], c[1]) : len3 === 3 ? vec3(c[0], c[1], c[2]) : vec4(c[0], c[1], c[2], c[3]);
    }
  }
  if ("cols" in type && "rows" in type) {
    const cols = type.cols;
    const rows = type.rows;
    if (rows !== 3 && rows !== 4) {
      throw new Error(`[gpucat] structured-texture load: matrix '${t}' (2-row column packing) not yet supported`);
    }
    const columns = Array.from({ length: cols }, (_, c) => {
      const ct = texAt(texelWithin + c);
      return rows === 4 ? vec4(bitcastF32(lane(ct, 0)), bitcastF32(lane(ct, 1)), bitcastF32(lane(ct, 2)), bitcastF32(lane(ct, 3))) : vec3(bitcastF32(lane(ct, 0)), bitcastF32(lane(ct, 1)), bitcastF32(lane(ct, 2)));
    });
    if (cols === 4 && rows === 4) {
      const c = columns;
      return mat4(c[0], c[1], c[2], c[3]);
    }
    if (cols === 3 && rows === 3) {
      const c = columns;
      return mat3(c[0], c[1], c[2]);
    }
    throw new Error(`[gpucat] structured-texture load: matrix '${t}' not yet supported`);
  }
  if (isStructDesc(type)) {
    const layout = structFieldLayout(type);
    const members = layout.fields.map((f) => decodeField(base2, texelBase, width, byteOffset + f.byteOffset, f.type));
    return new ConstructNode(type, members);
  }
  throw new Error(`[gpucat] structured-texture load: field type '${t}' not supported`);
}
function buildRecordAccessor(base2, schema2, texelBase, width) {
  const layout = structFieldLayout(schema2);
  const acc = {};
  for (const f of layout.fields) {
    Object.defineProperty(acc, f.name, {
      enumerable: true,
      get: () => decodeField(base2, texelBase, width, f.byteOffset, f.type)
    });
  }
  return acc;
}
var _samplerIdCounter = 0;
function sampler(source, group = objectGroup) {
  if ("isGpuSampler" in source) {
    const node2 = new SamplerNode(sampler$1, `s${_samplerIdCounter++}`, group);
    node2.value = source;
    return node2;
  } else {
    const node2 = new SamplerNode(sampler$1, `s${source.id}`, group);
    node2.value = source._gpuSampler;
    return node2;
  }
}
var _textureIdCounter = 0;
function sampledDescForStorage(desc) {
  const channel = STORAGE_FORMATS[desc.format].channel;
  const sampleType = channel === "u32" ? u32$1 : channel === "i32" ? i32$1 : f32$1;
  switch (desc.dim) {
    case "1d":
      return texture1d(sampleType);
    case "2d_array":
      return texture2dArray(sampleType);
    case "3d":
      return texture3d(sampleType);
    default:
      return texture2d(sampleType);
  }
}
function texture(source, gpuSampler) {
  if ("isGpuTexture" in source) {
    if (!gpuSampler) {
      throw new Error("texture(): GpuSampler required when passing GpuTexture directly");
    }
    if (isStorageTextureDesc(source.type)) {
      const sampledDesc = sampledDescForStorage(source.type);
      const binding2 = new TextureBindingNode(sampledDesc, `t${_textureIdCounter++}`);
      binding2.value = source;
      const node3 = new TextureNode(binding2);
      node3.samplerNode = sampler(gpuSampler, binding2.group);
      return node3;
    }
    const sampledSource = source;
    const desc = sampledSource.type;
    const binding = new TextureBindingNode(desc, `t${_textureIdCounter++}`);
    binding.value = sampledSource;
    const node2 = new TextureNode(binding);
    node2.samplerNode = sampler(gpuSampler, binding.group);
    return node2;
  } else {
    const gpuTex = source._gpuTexture;
    const desc = gpuTex.type;
    const binding = new TextureBindingNode(desc, `t${source.id}`);
    binding.value = gpuTex;
    const node2 = new TextureNode(binding);
    node2.samplerNode = sampler(source._gpuSampler, binding.group);
    return node2;
  }
}
var DepthTextureNode = class _DepthTextureNode extends Node {
  kind = NodeKind.DepthTexture;
  /** The texture binding, holds GPU resource, textureId, group. */
  bindingNode;
  /**
   * The UV node for texture coordinates (vec2f).
   * Defaults to varying(uv()) if not specified.
   */
  uvNode;
  /**
   * The reference node.
   * When sampling with different UVs, this points to the base texture node.
   */
  referenceNode = null;
  /**
   * The sampler node for this texture.
   * Auto-created by depthTexture() factory from texture settings.
   * This is a regular sampler for textureSample/textureSampleLevel.
   * For comparison sampling, use comparisonSampler() and the free functions.
   */
  samplerNode = null;
  /** Current sampling mode */
  samplingMode = "sample";
  /** Level node for textureSampleLevel (i32 for depth textures) */
  levelNode = null;
  /** Offset node for sampling with offset (must be const expression) */
  offsetNode = null;
  /** Integer coordinates for textureLoad */
  loadCoords = null;
  /** Level for textureLoad (i32) */
  loadLevel = null;
  constructor(bindingNode, uvNode = null) {
    super(f32$1);
    this.bindingNode = bindingNode;
    this.uvNode = uvNode ?? varying(uv());
  }
  /** Get the base texture node (follows referenceNode chain) */
  getBase() {
    return this.referenceNode ? this.referenceNode.getBase() : this;
  }
  /** Clone this texture node */
  clone() {
    const cloned = new _DepthTextureNode(this.bindingNode, this.uvNode);
    cloned.referenceNode = this.referenceNode;
    cloned.samplerNode = this.samplerNode;
    cloned.samplingMode = this.samplingMode;
    cloned.levelNode = this.levelNode;
    cloned.offsetNode = this.offsetNode;
    cloned.loadCoords = this.loadCoords;
    cloned.loadLevel = this.loadLevel;
    return cloned;
  }
  /** Sample the depth texture at the given UV coordinates */
  sample(uvNode) {
    const textureNode = this.clone();
    textureNode.uvNode = uvNode;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Use textureSampleLevel with explicit mip level (i32 for depth textures) */
  level(levelNode) {
    const textureNode = this.clone();
    textureNode.samplingMode = "level";
    textureNode.levelNode = levelNode;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Add offset to sampling (must be const expression) */
  offset(offsetNode) {
    const textureNode = this.clone();
    textureNode.offsetNode = offsetNode;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
  /** Use textureLoad for direct texel fetch (no filtering) */
  load(coords, level) {
    const textureNode = this.clone();
    textureNode.samplingMode = "load";
    textureNode.loadCoords = coords;
    textureNode.loadLevel = level ?? null;
    textureNode.referenceNode = this.getBase();
    return textureNode;
  }
};
function plainDepthSampler(src) {
  if (src.compare === void 0)
    return src;
  return new GpuSampler({
    minFilter: src.minFilter,
    magFilter: src.magFilter,
    mipmapFilter: src.mipmapFilter,
    addressModeU: src.addressModeU,
    addressModeV: src.addressModeV,
    addressModeW: src.addressModeW,
    maxAnisotropy: src.maxAnisotropy,
    lodMinClamp: src.lodMinClamp,
    lodMaxClamp: src.lodMaxClamp
  });
}
function depthTexture(source, gpuSampler) {
  if ("isGpuTexture" in source) {
    if (!gpuSampler) {
      throw new Error("depthTexture(): GpuSampler required when passing GpuTexture directly");
    }
    const desc = source.type;
    const binding = new TextureBindingNode(desc, `t${_textureIdCounter++}`);
    binding.value = source;
    const node2 = new DepthTextureNode(binding);
    node2.samplerNode = sampler(plainDepthSampler(gpuSampler), binding.group);
    return node2;
  } else {
    const gpuTex = source._gpuTexture;
    const desc = gpuTex.type;
    const binding = new TextureBindingNode(desc, `t${source.id}`);
    binding.value = gpuTex;
    const node2 = new DepthTextureNode(binding);
    node2.samplerNode = sampler(plainDepthSampler(source._gpuSampler), binding.group);
    return node2;
  }
}
function textureDimensions(t, level) {
  const args = level ? [t, level] : [t];
  return new CallNode(vec2u$1, "textureDimensions", args);
}
var screenCoordinate = fragCoord.xy;
var screenSize = /* @__PURE__ */ new UniformNode(new Uniform(vec2f$1, void 0, renderGroup), "screenSize").onRenderUpdate(({ width, height }) => [width, height]);
var screenUV = /* @__PURE__ */ (() => {
  return div(screenCoordinate, screenSize);
})();
var _passCount = 0;
var PassNode = class extends Node {
  kind = NodeKind.Pass;
  /** @static */
  static FRAGMENT = "fragment";
  /** @static */
  static DEPTH = "depth";
  /**
   * The scope of the pass. The scope determines whether the node outputs a fragment or depth.
   */
  scope;
  /** A reference to the scene. */
  scene;
  /** A reference to the camera. */
  camera;
  /** Options for the internal render target. */
  options;
  /** Stable unique string used to namespace texture/sampler IDs. */
  passId;
  clearColor;
  renderTarget;
  updateBeforeType = "frame";
  deps = [];
  wgsl = "";
  _pixelRatio = 1;
  _width = 1;
  _height = 1;
  _resolutionScale = 1;
  _mrt = null;
  _textures = {};
  _textureNodes = {};
  _previousTextures = {};
  _previousTextureNodes = {};
  _depthTextureNodes = {};
  _viewZNodes = {};
  _linearDepthNodes = {};
  constructor(scope, scene2, camera2, options = {}) {
    const autoId = `_pass${_passCount++}`;
    const pid = options.label ?? autoId;
    super(vec4f$1);
    this.scope = scope;
    this.scene = scene2;
    this.camera = camera2;
    this.options = options;
    this.passId = pid;
    this.clearColor = options.clearColor ?? [0, 0, 0, 1];
    const renderTarget = new RenderTarget(this._width * this._pixelRatio, this._height * this._pixelRatio, {
      colorFormat: options.colorFormat ?? "rgba16float",
      depthFormat: "depth24plus",
      samples: options.samples ?? 1,
      count: 1
    });
    renderTarget.texture.name = "output";
    this.renderTarget = renderTarget;
    this._textures["output"] = renderTarget.texture;
    if (renderTarget._depthAttachment) {
      this._textures["depth"] = renderTarget._depthAttachment;
    }
  }
  /**
   * Sets the resolution scale for the pass.
   * The resolution scale is a factor that is multiplied with the renderer's width and height.
   */
  setResolutionScale(resolutionScale) {
    this._resolutionScale = resolutionScale;
    return this;
  }
  /** Gets the current resolution scale of the pass. */
  getResolutionScale() {
    return this._resolutionScale;
  }
  /**
   * Sets the size of the pass's render target. Honors the pixel ratio.
   */
  setSize(width, height) {
    this._width = width;
    this._height = height;
    const effectiveWidth = Math.floor(this._width * this._pixelRatio * this._resolutionScale);
    const effectiveHeight = Math.floor(this._height * this._pixelRatio * this._resolutionScale);
    this.renderTarget.setSize(effectiveWidth, effectiveHeight);
  }
  /** Sets the pixel ratio for the pass's render target and updates the size. */
  setPixelRatio(pixelRatio) {
    this._pixelRatio = pixelRatio;
    this.setSize(this._width, this._height);
  }
  /** Sets the given MRT node to setup MRT for this pass. */
  setMRT(mrt) {
    this._mrt = mrt;
    return this;
  }
  /** Returns the current MRT node. */
  getMRT() {
    return this._mrt;
  }
  /**
   * Returns the texture for the given output name.
   * Creates a new texture slot if it doesn't exist.
   */
  getTexture(name) {
    let texture2 = this._textures[name];
    if (texture2 === void 0) {
      const refTexture = this.renderTarget.texture;
      const image = { width: this.renderTarget.width, height: this.renderTarget.height };
      texture2 = new Texture(image);
      texture2.format = refTexture.format;
      texture2.isRenderTargetTexture = true;
      texture2.generateMipmaps = false;
      texture2.flipY = false;
      texture2.name = name;
      this._textures[name] = texture2;
      this.renderTarget.textures.push(texture2);
    }
    return texture2;
  }
  /**
   * Returns the texture holding the data of the previous frame for the given output name.
   */
  getPreviousTexture(name) {
    let texture2 = this._previousTextures[name];
    if (texture2 === void 0) {
      const currentTexture = this.getTexture(name);
      const image = { width: this.renderTarget.width, height: this.renderTarget.height };
      texture2 = new Texture(image);
      texture2.format = currentTexture.format;
      texture2.isRenderTargetTexture = true;
      texture2.generateMipmaps = false;
      texture2.flipY = false;
      texture2.name = name;
      this._previousTextures[name] = texture2;
    }
    return texture2;
  }
  /**
   * Switches current and previous textures for the given output name.
   */
  toggleTexture(name) {
    const prevTexture = this._previousTextures[name];
    if (prevTexture !== void 0) {
      const texture2 = this._textures[name];
      if (texture2 && !("isDepthTexture" in texture2)) {
        const index2 = this.renderTarget.textures.indexOf(texture2);
        if (index2 !== -1 && !("isDepthTexture" in prevTexture)) {
          this.renderTarget.textures[index2] = prevTexture;
        }
      }
      this._textures[name] = prevTexture;
      this._previousTextures[name] = texture2;
    }
  }
  /**
   * Returns the underlying DepthTexture for the given attachment (typically
   * `'depth'`). Null if the pass has no depth attachment.
   */
  getDepthTexture(name = "depth") {
    const tex = this._textures[name];
    return tex && "isDepthTexture" in tex ? tex : null;
  }
  /**
   * Returns a depth-typed texture node for the given attachment.
   * Use this instead of `getTextureNode('depth')`, depth-format render
   * targets must be bound as `texture_depth_2d` (sampleType 'depth')
   * because WebGPU rejects them as filterable Float.
   *
   * The pass's depth attachment is a stable reference (RenderTarget.setSize
   * mutates in place), so the binding's `value` is set once at construction
   * and never needs to be refreshed.
   */
  getDepthTextureNode(name = "depth") {
    let node2 = this._depthTextureNodes[name];
    if (node2 === void 0) {
      this.renderTarget.depthSampled = true;
      const depthTex = this.getDepthTexture(name);
      if (!depthTex)
        throw new Error(`PassNode: no '${name}' depth attachment to bind`);
      node2 = depthTexture(depthTex);
      node2.bindingNode.passSource = { passNode: this, textureName: name, previous: false };
      this._depthTextureNodes[name] = node2;
    }
    return node2;
  }
  /**
   * Returns the texture node for the given output name.
   */
  getTextureNode(name = "output") {
    let textureNode = this._textureNodes[name];
    if (textureNode === void 0) {
      textureNode = texture(this.getTexture(name));
      textureNode.bindingNode.passSource = { passNode: this, textureName: name, previous: false };
      this._textureNodes[name] = textureNode;
    }
    return textureNode;
  }
  /**
   * Returns the previous texture node for the given output name.
   */
  getPreviousTextureNode(name = "output") {
    let textureNode = this._previousTextureNodes[name];
    if (textureNode === void 0) {
      if (this._textureNodes[name] === void 0) {
        this.getTextureNode(name);
      }
      textureNode = texture(this.getPreviousTexture(name));
      textureNode.bindingNode.passSource = { passNode: this, textureName: name, previous: true };
      this._previousTextureNodes[name] = textureNode;
    }
    return textureNode;
  }
  /**
   * Returns a viewZ node of this pass.
   * Uses cameraNear/cameraFar builtin nodes for correct depth reconstruction.
   */
  getViewZNode(name = "depth") {
    let viewZNode = this._viewZNodes[name];
    if (viewZNode === void 0) {
      const depthNode = this.getDepthTextureNode(name);
      const depth = depthNode.load(vec2i(screenCoordinate));
      viewZNode = cameraNear.mul(cameraFar).div(cameraFar.sub(cameraNear).mul(depth).sub(cameraFar));
      this._viewZNodes[name] = viewZNode;
    }
    return viewZNode;
  }
  /**
   * Returns a linear depth node of this pass.
   * Uses cameraNear/cameraFar builtin nodes for correct depth reconstruction.
   */
  getLinearDepthNode(name = "depth") {
    let linearDepthNode = this._linearDepthNodes[name];
    if (linearDepthNode === void 0) {
      const viewZNode = this.getViewZNode(name);
      linearDepthNode = viewZNode.add(cameraNear).div(cameraNear.sub(cameraFar));
      this._linearDepthNodes[name] = linearDepthNode;
    }
    return linearDepthNode;
  }
  /**
   * Execute this pass's scene render before the final composite quad.
   */
  updateBefore(frame2) {
    const renderer2 = frame2.renderer;
    const { scene: scene2, camera: camera2 } = this;
    this._pixelRatio = 1;
    this.setSize(frame2.width, frame2.height);
    const currentRenderTarget = renderer2.renderTarget;
    const currentMRT = renderer2.mrt;
    const currentClearColor = renderer2.clearColor;
    cameraNear.value = camera2.near;
    cameraFar.value = camera2.far;
    for (const name in this._previousTextures) {
      this.toggleTexture(name);
    }
    renderer2.renderTarget = this.renderTarget;
    renderer2.mrt = this._mrt;
    renderer2.clearColor = this.clearColor;
    renderer2.render(scene2, camera2, this.passId);
    renderer2.renderTarget = currentRenderTarget;
    renderer2.mrt = currentMRT;
    renderer2.clearColor = currentClearColor;
    this._updateTextureResources();
  }
  _updateTextureResources() {
    for (const name in this._textureNodes) {
      this._textureNodes[name].bindingNode.value = this.getTexture(name)._gpuTexture;
    }
    for (const name in this._previousTextureNodes) {
      this._previousTextureNodes[name].bindingNode.value = this.getPreviousTexture(name)._gpuTexture;
    }
    for (const name in this._depthTextureNodes) {
      const depthTex = this.getDepthTexture(name);
      if (depthTex)
        this._depthTextureNodes[name].bindingNode.value = depthTex._gpuTexture;
    }
  }
  /**
   * Frees internal resources. Should be called when the node is no longer in use.
   */
  dispose() {
    this.renderTarget.dispose();
  }
};
var pass = (scene2, camera2, options) => {
  return new PassNode(PassNode.FRAGMENT, scene2, camera2, options);
};
var acesToneMapping = Fn((color2) => {
  const c = color2.toConst("c");
  const a = c.mul(c.mul(f32(2.51)).add(vec3f(0.03))).toVar("a");
  const b = c.mul(c.mul(f32(2.43)).add(vec3f(0.59))).add(vec3f(0.14)).toVar("b");
  const result = a.div(b).clamp(vec3f(0), vec3f(1)).toVar("result");
  return result;
}, { name: "acesToneMapping", params: [{ name: "color", type: vec3f$1 }] });
var reinhardToneMapping = Fn((color2) => {
  const result = color2.div(vec3f(1).add(color2)).toVar("result");
  return result;
}, { name: "reinhardToneMapping", params: [{ name: "color", type: vec3f$1 }] });
var sRGBTransferEOTF = Fn((color2) => {
  const a = color2.mul(f32(0.9478672986)).add(f32(0.0521327014)).pow(vec3f(2.4)).toVar("a");
  const b = color2.mul(f32(0.0773993808)).toVar("b");
  const factor = color2.lessThanEqual(vec3f(0.04045)).toVar("factor");
  const result = factor.select(b, a).toVar("result");
  return result;
}, { name: "sRGBTransferEOTF", params: [{ name: "color", type: vec3f$1 }] });
var sRGBTransferOETF = Fn((color2) => {
  const a = color2.pow(vec3f(0.41666)).mul(f32(1.055)).sub(f32(0.055)).toVar("a");
  const b = color2.mul(f32(12.92)).toVar("b");
  const factor = color2.lessThanEqual(vec3f(31308e-7)).toVar("factor");
  const result = factor.select(b, a).toVar("result");
  return result;
}, { name: "sRGBTransferOETF", params: [{ name: "color", type: vec3f$1 }] });
var EDGE_STEP_COUNT = 6;
var EDGE_GUESS = 8;
var CONTRAST_THRESHOLD = 0.0312;
var RELATIVE_THRESHOLD = 0.063;
var SUBPIXEL_BLENDING = 1;
function fxaa(textureNode) {
  const invSize = uniform(vec2(0, 0), "fxaaInvSize");
  const invSizeUpdater = node().onFrameUpdate(() => {
    const tex = textureNode.bindingNode.value;
    if (tex) {
      invSize.value = [1 / tex.width, 1 / tex.height];
    }
  });
  const EDGE_STEPS = array([f32(1), f32(1.5), f32(2), f32(2), f32(2), f32(4)]);
  const Sample = Fn((uv2) => {
    return textureNode.sample(uv2).level(f32(0));
  }, { name: "FxaaSample", params: [{ name: "uv", type: vec2f$1 }] });
  const SampleLuminance = Fn((uv2) => {
    return Sample(uv2).rgb.dot(vec3(0.3, 0.59, 0.11));
  }, { name: "FxaaSampleLuminance", params: [{ name: "uv", type: vec2f$1 }] });
  const SampleLuminanceOffset = Fn((texSize, uv2, uOffset, vOffset) => {
    const shiftedUv = uv2.add(texSize.mul(vec2(uOffset, vOffset)));
    return SampleLuminance(shiftedUv);
  }, {
    name: "FxaaSampleLuminanceOffset",
    params: [
      { name: "texSize", type: vec2f$1 },
      { name: "uv", type: vec2f$1 },
      { name: "uOffset", type: f32$1 },
      { name: "vOffset", type: f32$1 }
    ]
  });
  const ApplyFXAA = Fn((uv2, texSize) => {
    const m = SampleLuminance(uv2);
    const n = SampleLuminanceOffset(texSize, uv2, f32(0), f32(-1));
    const e = SampleLuminanceOffset(texSize, uv2, f32(1), f32(0));
    const s = SampleLuminanceOffset(texSize, uv2, f32(0), f32(1));
    const w = SampleLuminanceOffset(texSize, uv2, f32(-1), f32(0));
    const ne = SampleLuminanceOffset(texSize, uv2, f32(1), f32(-1));
    const nw = SampleLuminanceOffset(texSize, uv2, f32(-1), f32(-1));
    const se = SampleLuminanceOffset(texSize, uv2, f32(1), f32(1));
    const sw = SampleLuminanceOffset(texSize, uv2, f32(-1), f32(1));
    const highest = max$1(s, e, n, w, m);
    const lowest = min$1(s, e, n, w, m);
    const contrast = highest.sub(lowest).toVar("contrast");
    const threshold = max$1(f32(CONTRAST_THRESHOLD), f32(RELATIVE_THRESHOLD).mul(highest));
    If(contrast.lessThan(threshold), () => {
      Return(Sample(uv2));
    });
    const filterSum = f32(2).mul(s.add(e).add(n).add(w)).add(se.add(sw).add(ne).add(nw)).mul(f32(1 / 12));
    const filterDiff = abs(filterSum.sub(m));
    const filterClamped = clamp$1(filterDiff.div(max$1(contrast, f32(1e-4))), f32(0), f32(1));
    const pixelBlendFactor = smoothstep(f32(0), f32(1), filterClamped).toVar("pixelBlendFactor");
    const pixelBlend = pixelBlendFactor.mul(pixelBlendFactor).mul(f32(SUBPIXEL_BLENDING)).toVar("pixelBlend");
    const horizontal = abs(s.add(n).sub(m.mul(f32(2)))).mul(f32(2)).add(abs(se.add(ne).sub(e.mul(f32(2))))).add(abs(sw.add(nw).sub(w.mul(f32(2)))));
    const vertical = abs(e.add(w).sub(m.mul(f32(2)))).mul(f32(2)).add(abs(se.add(sw).sub(s.mul(f32(2))))).add(abs(ne.add(nw).sub(n.mul(f32(2)))));
    const isHorizontal = horizontal.greaterThanEqual(vertical);
    const pLuminance = isHorizontal.select(s, e);
    const nLuminance = isHorizontal.select(n, w);
    const pGradient = abs(pLuminance.sub(m));
    const nGradient = abs(nLuminance.sub(m));
    const pixelStep = isHorizontal.select(texSize.y, texSize.x).toVar("pixelStep");
    const oppositeLuminance = f32(0).toVar("oppositeLum");
    const gradient = f32(0).toVar("gradient");
    If(pGradient.lessThan(nGradient), () => {
      pixelStep.assign(pixelStep.negate());
      oppositeLuminance.assign(nLuminance);
      gradient.assign(nGradient);
    }).Else(() => {
      oppositeLuminance.assign(pLuminance);
      gradient.assign(pGradient);
    });
    const uvEdge = uv2.toVar("uvEdge");
    const edgeStep = vec2(0, 0).toVar("edgeStep");
    If(isHorizontal, () => {
      uvEdge.y.addAssign(pixelStep.mul(f32(0.5)));
      edgeStep.assign(vec2(texSize.x, f32(0)));
    }).Else(() => {
      uvEdge.x.addAssign(pixelStep.mul(f32(0.5)));
      edgeStep.assign(vec2(f32(0), texSize.y));
    });
    const edgeLuminance = m.add(oppositeLuminance).mul(f32(0.5));
    const gradientThreshold = gradient.mul(f32(0.25));
    const puv = uvEdge.add(edgeStep.mul(EDGE_STEPS.element(f32(0).toU32()))).toVar("puv");
    const pLuminanceDelta = SampleLuminance(puv).sub(edgeLuminance).toVar("pLumDelta");
    const pAtEnd = abs(pLuminanceDelta).greaterThanEqual(gradientThreshold).toVar("pAtEnd");
    Loop({ start: 1, end: EDGE_STEP_COUNT }, ({ i }) => {
      If(pAtEnd, () => {
        Break();
      });
      puv.addAssign(edgeStep.mul(EDGE_STEPS.element(i)));
      pLuminanceDelta.assign(SampleLuminance(puv).sub(edgeLuminance));
      pAtEnd.assign(abs(pLuminanceDelta).greaterThanEqual(gradientThreshold));
    });
    If(pAtEnd.not(), () => {
      puv.addAssign(edgeStep.mul(f32(EDGE_GUESS)));
    });
    const nuv = uvEdge.sub(edgeStep.mul(EDGE_STEPS.element(f32(0).toU32()))).toVar("nuv");
    const nLuminanceDelta = SampleLuminance(nuv).sub(edgeLuminance).toVar("nLumDelta");
    const nAtEnd = abs(nLuminanceDelta).greaterThanEqual(gradientThreshold).toVar("nAtEnd");
    Loop({ start: 1, end: EDGE_STEP_COUNT }, ({ i }) => {
      If(nAtEnd, () => {
        Break();
      });
      nuv.subAssign(edgeStep.mul(EDGE_STEPS.element(i)));
      nLuminanceDelta.assign(SampleLuminance(nuv).sub(edgeLuminance));
      nAtEnd.assign(abs(nLuminanceDelta).greaterThanEqual(gradientThreshold));
    });
    If(nAtEnd.not(), () => {
      nuv.subAssign(edgeStep.mul(f32(EDGE_GUESS)));
    });
    const pDistance = f32(0).toVar("pDist");
    const nDistance = f32(0).toVar("nDist");
    If(isHorizontal, () => {
      pDistance.assign(puv.x.sub(uv2.x));
      nDistance.assign(uv2.x.sub(nuv.x));
    }).Else(() => {
      pDistance.assign(puv.y.sub(uv2.y));
      nDistance.assign(uv2.y.sub(nuv.y));
    });
    const shortestDistance = f32(0).toVar("shortestDist");
    const deltaSign = bool(false).toVar("deltaSign");
    If(pDistance.lessThanEqual(nDistance), () => {
      shortestDistance.assign(pDistance);
      deltaSign.assign(pLuminanceDelta.greaterThanEqual(f32(0)));
    }).Else(() => {
      shortestDistance.assign(nDistance);
      deltaSign.assign(nLuminanceDelta.greaterThanEqual(f32(0)));
    });
    const edgeBlend = f32(0).toVar("edgeBlend");
    const mDeltaSign = m.sub(edgeLuminance).greaterThanEqual(f32(0));
    If(deltaSign.equal(mDeltaSign), () => {
      edgeBlend.assign(f32(0));
    }).Else(() => {
      edgeBlend.assign(f32(0.5).sub(shortestDistance.div(pDistance.add(nDistance))));
    });
    const finalBlend = max$1(pixelBlend, edgeBlend).toVar("finalBlend");
    const finalUv = uv2.toVar("finalUv");
    If(isHorizontal, () => {
      finalUv.y.addAssign(pixelStep.mul(finalBlend));
    }).Else(() => {
      finalUv.x.addAssign(pixelStep.mul(finalBlend));
    });
    return Sample(finalUv);
  }, {
    name: "ApplyFXAA",
    params: [
      { name: "uv", type: vec2f$1 },
      { name: "texSize", type: vec2f$1 }
    ]
  });
  return ApplyFXAA(screenUV, invSize).before(invSizeUpdater);
}
var DrawIndirect = struct("DrawIndirect", {
  vertexCount: u32$1,
  instanceCount: u32$1,
  firstVertex: u32$1,
  firstInstance: u32$1
});
var DrawIndexedIndirect = struct("DrawIndexedIndirect", {
  indexCount: u32$1,
  instanceCount: u32$1,
  firstIndex: u32$1,
  baseVertex: u32$1,
  firstInstance: u32$1
});
var modelWorldMatrix = /* @__PURE__ */ new UniformNode(new Uniform(mat4x4f$1, void 0, objectGroup), "modelWorldMatrix").onObjectUpdate((frame2) => frame2.object.matrixWorld);
var positionClip = (() => {
  const pos = attribute("position", vec3f$1);
  const localPos = vec4f(pos, f32(1));
  const worldPos = mul(modelWorldMatrix, localPos);
  const viewPos = mul(cameraViewMatrix, worldPos);
  const clipPos = mul(cameraProjectionMatrix, viewPos);
  return clipPos;
})();
var StorageNode = class _StorageNode extends Node {
  kind = NodeKind.Storage;
  /** Buffer name (for geometry.buffers lookup), null if value-based */
  bufferName;
  /** Direct buffer reference, null if name-based */
  value;
  /** The WGSL type string, e.g. 'array<mat4x4f>'. Emitted verbatim. */
  storageType;
  /** Access mode for the storage buffer. */
  access;
  /** Whether the node is atomic or not. */
  isAtomic = false;
  /** Uniform group, determines @group index. Defaults to objectGroup. */
  group;
  constructor(schema2, nameOrBuffer, access = "read", group = objectGroup) {
    super(schema2);
    if (typeof nameOrBuffer === "string") {
      this.bufferName = nameOrBuffer;
      this.value = null;
    } else {
      this.bufferName = null;
      this.value = nameOrBuffer;
    }
    this.storageType = schema2.wgslType;
    this.access = access;
    this.group = group;
  }
  /** Whether this is a named reference (resolved from geometry.buffers) */
  get isNamedReference() {
    return this.bufferName !== null;
  }
  /** Whether this is an indirect storage buffer (has 'indirect' usage) */
  get isIndirectStorageBuffer() {
    return this.value?.usage.has("indirect") ?? false;
  }
  /** Defines whether the node is atomic or not */
  setAtomic(value) {
    this.isAtomic = value;
    return this;
  }
  /** Convenience method for making this node atomic */
  toAtomic() {
    return this.setAtomic(true);
  }
  /** Convenience method for configuring read-only access */
  toReadOnly() {
    if (this.access === "read")
      return this;
    if (this.bufferName !== null) {
      return new _StorageNode(this.type, this.bufferName, "read", this.group);
    } else {
      return new _StorageNode(this.type, this.value, "read", this.group);
    }
  }
};
function storage(nameOrBuffer, schemaOrAccess, accessArg) {
  if (typeof nameOrBuffer === "string") {
    const schema2 = schemaOrAccess;
    const access = accessArg ?? "read";
    return new StorageNode(schema2, nameOrBuffer, access, objectGroup);
  } else {
    const buffer = nameOrBuffer;
    const access = schemaOrAccess ?? "read";
    return new StorageNode(buffer.schema, buffer, access, objectGroup);
  }
}
var _raycaster = new Raycaster();
var _tempVec = vec3_exports.create();
var _tempVec2 = vec3_exports.create();
var _tempQuat = quat_exports.create();
var _tempQuat2 = quat_exports.create();
var _tempMat = mat4_exports.create();
var bindGroupIdCounter = 0;
function createUniformBindGroup(block) {
  const binding = {
    kind: "uniform",
    block,
    bufferKey: null,
    lastFrameId: -1,
    lastRenderId: -1,
    currentBuffer: null,
    scratchBuffer: null
  };
  return {
    id: bindGroupIdCounter++,
    name: block.groupName,
    groupIndex: block.groupIndex,
    shared: block.shared,
    bindings: [binding],
    isBindGroup: true
  };
}
function createResourceBindGroup(name, groupIndex, shared, storage2, textures, storageTextures, samplers) {
  const bindings = [];
  for (const entry of storage2) {
    bindings.push({ kind: "storage", entry, lastBuffer: null });
  }
  for (const entry of textures) {
    bindings.push({ kind: "texture", entry, generation: 0, lastTexture: null });
  }
  for (const entry of storageTextures) {
    bindings.push({ kind: "storageTexture", entry, generation: 0, lastTexture: null });
  }
  for (const entry of samplers) {
    bindings.push({ kind: "sampler", entry, samplerKey: null });
  }
  return {
    id: bindGroupIdCounter++,
    name,
    groupIndex,
    shared,
    bindings,
    isBindGroup: true
  };
}
function cloneBindGroup(source) {
  const clonedBindings = source.bindings.map((binding) => {
    switch (binding.kind) {
      case "uniform":
        return {
          kind: "uniform",
          block: binding.block,
          bufferKey: null,
          // New buffer key for cloned group
          lastFrameId: -1,
          lastRenderId: -1,
          currentBuffer: null,
          scratchBuffer: null
        };
      case "storage":
        return {
          kind: "storage",
          entry: binding.entry,
          lastBuffer: null
        };
      case "texture":
        return {
          kind: "texture",
          entry: binding.entry,
          generation: 0,
          lastTexture: null
        };
      case "storageTexture":
        return {
          kind: "storageTexture",
          entry: binding.entry,
          generation: 0,
          lastTexture: null
        };
      case "sampler":
        return {
          kind: "sampler",
          entry: binding.entry,
          samplerKey: null
        };
    }
  });
  return {
    id: bindGroupIdCounter++,
    name: source.name,
    groupIndex: source.groupIndex,
    shared: source.shared,
    bindings: clonedBindings,
    isBindGroup: true
  };
}
var _bindingGroupsCache = /* @__PURE__ */ new WeakMap();
function hashString$1(str4) {
  let hash = 0;
  for (let i = 0; i < str4.length; i++) {
    const char = str4.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(36);
}
function createNodeBuilderState(compileResult, cacheKey, context) {
  const bindings = buildTemplateBindGroups(compileResult.uniformGroups, compileResult.storage, compileResult.textures, compileResult.storageTextures, compileResult.samplers, context);
  return {
    // Render shaders: combined vertex+fragment in single module
    vertexCode: compileResult.code,
    fragmentCode: null,
    // Same module, different entry point
    // No compute
    computeCode: null,
    workgroupSize: null,
    // Bindings
    attributes: compileResult.attributes,
    vertexBufferGroups: compileResult.vertexBufferGroups,
    uniformGroups: compileResult.uniformGroups,
    storage: compileResult.storage,
    textures: compileResult.textures,
    samplers: compileResult.samplers,
    varyings: compileResult.varyings,
    builtinsUsed: compileResult.builtinsUsed,
    bindings,
    updateBeforeNodes: compileResult.updateBeforeNodes,
    updateAfterNodes: compileResult.updateAfterNodes,
    updateNodes: compileResult.updateNodes,
    cacheKey,
    isNodeBuilderState: true
  };
}
function createNodeBuilderStateForCompute(compileResult, context) {
  const bindings = buildTemplateBindGroups(
    compileResult.uniformGroups,
    compileResult.storage,
    [],
    // no sampled textures for compute
    compileResult.storageTextures,
    [],
    // no samplers for compute (for now)
    context
  );
  return {
    // No render shaders
    vertexCode: null,
    fragmentCode: null,
    // Compute shader
    computeCode: compileResult.code,
    workgroupSize: compileResult.workgroupSize,
    // Bindings
    attributes: [],
    // no vertex attributes for compute
    vertexBufferGroups: [],
    // no vertex buffer groups for compute
    uniformGroups: compileResult.uniformGroups,
    storage: compileResult.storage,
    textures: [],
    // no textures for compute (for now)
    samplers: [],
    // no samplers for compute (for now)
    varyings: [],
    // no varyings for compute
    builtinsUsed: compileResult.builtinsUsed,
    bindings,
    updateBeforeNodes: [],
    // compute doesn't have these yet
    updateAfterNodes: [],
    updateNodes: [],
    cacheKey: "",
    // no cache key for compute pipelines
    isNodeBuilderState: true
  };
}
function buildTemplateBindGroups(uniformGroups, storage2, textures, storageTextures, samplers, context) {
  let contextCache = _bindingGroupsCache.get(context);
  if (contextCache === void 0) {
    contextCache = /* @__PURE__ */ new Map();
    _bindingGroupsCache.set(context, contextCache);
  }
  const groupIndices = /* @__PURE__ */ new Set();
  for (const ug of uniformGroups) {
    if (ug.members.length > 0)
      groupIndices.add(ug.groupIndex);
  }
  for (const s of storage2)
    groupIndices.add(s.group);
  for (const t of textures)
    groupIndices.add(t.group);
  for (const st of storageTextures)
    groupIndices.add(st.group);
  for (const s of samplers)
    groupIndices.add(s.group);
  const bindGroups = [];
  const sortedIndices = [...groupIndices].sort((a, b) => a - b);
  for (const groupIdx of sortedIndices) {
    const uniformGroup2 = uniformGroups.find((g) => g.groupIndex === groupIdx && g.members.length > 0);
    const groupStorage = storage2.filter((s) => s.group === groupIdx);
    const groupTextures = textures.filter((t) => t.group === groupIdx);
    const groupStorageTextures = storageTextures.filter((st) => st.group === groupIdx);
    const groupSamplers = samplers.filter((s) => s.group === groupIdx);
    const shared = uniformGroup2?.shared ?? false;
    if (uniformGroup2 && groupStorage.length === 0 && groupTextures.length === 0 && groupStorageTextures.length === 0 && groupSamplers.length === 0) {
      if (shared) {
        const members = [...uniformGroup2.members].sort((a, b) => a.node.id - b.node.id);
        const cacheKeyString = members.map((m) => m.node.id).join(",");
        const cacheKey = hashString$1(cacheKeyString);
        let bindGroup = contextCache.get(cacheKey);
        if (bindGroup === void 0) {
          bindGroup = createUniformBindGroup(uniformGroup2);
          contextCache.set(cacheKey, bindGroup);
        }
        bindGroups.push(bindGroup);
      } else {
        bindGroups.push(createUniformBindGroup(uniformGroup2));
      }
    } else if (uniformGroup2) {
      const bindGroup = createUniformBindGroup(uniformGroup2);
      for (const s of groupStorage) {
        bindGroup.bindings.push({ kind: "storage", entry: s, lastBuffer: null });
      }
      for (const t of groupTextures) {
        bindGroup.bindings.push({ kind: "texture", entry: t, generation: 0, lastTexture: null });
      }
      for (const st of groupStorageTextures) {
        bindGroup.bindings.push({ kind: "storageTexture", entry: st, generation: 0, lastTexture: null });
      }
      for (const s of groupSamplers) {
        bindGroup.bindings.push({ kind: "sampler", entry: s, samplerKey: null });
      }
      bindGroups.push(bindGroup);
    } else {
      bindGroups.push(createResourceBindGroup(`group${groupIdx}`, groupIdx, shared, groupStorage, groupTextures, groupStorageTextures, groupSamplers));
    }
  }
  return bindGroups;
}
function createBindings(state) {
  const bindings = [];
  for (const templateGroup of state.bindings) {
    if (templateGroup.shared) {
      bindings.push(templateGroup);
    } else {
      bindings.push(cloneBindGroup(templateGroup));
    }
  }
  return bindings;
}
var renderObjectIdCounter = 0;
function createRenderObject(mesh, material, scene2, camera2, renderContext) {
  return {
    id: renderObjectIdCounter++,
    // Source references
    mesh,
    material,
    geometry: mesh.geometry,
    camera: camera2,
    scene: scene2,
    renderContext,
    passId: "",
    // Compiled state (lazy)
    nodeBuilderState: null,
    _bindings: null,
    // Cache keys
    initialCacheKey: "",
    version: 0,
    materialVersion: 0,
    geometryVersion: 0,
    // Pipeline key cache
    _cachedPipelineKey: null,
    _pipelineKeyVersion: 0,
    // Disposal
    onDispose: null,
    disposed: false
  };
}
function disposeRenderObject(renderObject) {
  if (renderObject.disposed)
    return;
  renderObject.disposed = true;
  renderObject.onDispose?.();
  renderObject.nodeBuilderState = null;
  renderObject._bindings = null;
  renderObject.onDispose = null;
}
function getBindings(renderObject) {
  if (renderObject._bindings !== null) {
    return renderObject._bindings;
  }
  if (renderObject.nodeBuilderState === null) {
    throw new Error("Cannot get bindings: nodeBuilderState is not set");
  }
  renderObject._bindings = createBindings(renderObject.nodeBuilderState);
  return renderObject._bindings;
}
function computeRenderObjectCacheKey(material, geometry, renderContext, maxTextureSize) {
  const parts = [];
  if (maxTextureSize !== void 0)
    parts.push(`m${maxTextureSize}`);
  parts.push(material.transparent ? "t" : "o");
  parts.push(material.depthTest ? "d" : "");
  parts.push(material.depthWrite ? "w" : "");
  parts.push(material.depthCompare);
  parts.push(material.cullMode);
  parts.push(material.alphaToCoverage ? "a" : "");
  parts.push(`v${material.version}`);
  if (material.blend) {
    parts.push("b");
    parts.push(material.blend.color?.operation ?? "add");
    parts.push(material.blend.alpha?.operation ?? "add");
  }
  const bufferKeys = [];
  for (const [name, buffer] of geometry.buffers) {
    bufferKeys.push(`${name}:${buffer.format ?? "auto"}`);
  }
  bufferKeys.sort();
  parts.push(bufferKeys.join(","));
  if (geometry.index) {
    const fmt = getIndexFormat(geometry.index.array);
    if (fmt)
      parts.push(fmt);
  }
  parts.push(`s${renderContext.sampleCount}`);
  parts.push(renderContext.depth ? "D" : "");
  parts.push(renderContext.stencil ? "S" : "");
  return parts.join("|");
}
function createRenderObjectsState() {
  return {
    passCaches: /* @__PURE__ */ new Map(),
    renderObjects: /* @__PURE__ */ new Set()
  };
}
function getPassCache(state, passId) {
  let cache = state.passCaches.get(passId);
  if (!cache) {
    cache = /* @__PURE__ */ new WeakMap();
    state.passCaches.set(passId, cache);
  }
  return cache;
}
function getRenderObject(state, mesh, material, scene2, camera2, renderContext, passId = "default") {
  const cache = getPassCache(state, passId);
  const materialMap = cache.get(mesh);
  const contextMap = materialMap?.get(material);
  let renderObject = contextMap?.get(renderContext);
  if (!renderObject) {
    renderObject = createRenderObject(mesh, material, scene2, camera2, renderContext);
    renderObject.initialCacheKey = computeRenderObjectCacheKey(material, mesh.geometry, renderContext);
    renderObject.passId = passId;
    renderObject.onDispose = () => {
      cache.get(mesh)?.get(material)?.delete(renderContext);
      state.renderObjects.delete(renderObject);
    };
    if (!material._onDispose) {
      material._onDispose = () => {
        disposeRenderObjectsForMaterial(state, material);
      };
    }
    let mMap = materialMap;
    if (!mMap) {
      mMap = /* @__PURE__ */ new WeakMap();
      cache.set(mesh, mMap);
    }
    let cMap = contextMap;
    if (!cMap) {
      cMap = /* @__PURE__ */ new WeakMap();
      mMap.set(material, cMap);
    }
    cMap.set(renderContext, renderObject);
    state.renderObjects.add(renderObject);
  } else {
    renderObject.camera = camera2;
    renderObject.scene = scene2;
    renderObject.passId = passId;
  }
  return renderObject;
}
function disposeRenderObjectsForMaterial(state, material) {
  for (const renderObject of state.renderObjects) {
    if (renderObject.material === material) {
      disposeRenderObject(renderObject);
    }
  }
}
function createBufferCache() {
  return {
    bufferMap: /* @__PURE__ */ new WeakMap(),
    rawMap: /* @__PURE__ */ new WeakMap(),
    bufferCount: 0,
    rawCount: 0
  };
}
function setupDispose$1(cache, buffer) {
  if (buffer._onDispose)
    return;
  buffer._onDispose = () => {
    const entry = cache.bufferMap.get(buffer);
    if (entry) {
      entry.buf.destroy();
    }
  };
}
function deriveGPUUsage(buffer) {
  let flags = GPUBufferUsage.COPY_DST;
  if (buffer.usage.has("vertex"))
    flags |= GPUBufferUsage.VERTEX;
  if (buffer.usage.has("index"))
    flags |= GPUBufferUsage.INDEX;
  if (buffer.usage.has("storage"))
    flags |= GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC;
  if (buffer.usage.has("indirect"))
    flags |= GPUBufferUsage.INDIRECT | GPUBufferUsage.STORAGE;
  if (buffer.usage.has("uniform"))
    flags |= GPUBufferUsage.UNIFORM;
  return flags;
}
function ensureUploaded(cache, device, buffer) {
  const arr = buffer.array;
  if (!arr) {
    const entry2 = cache.bufferMap.get(buffer);
    if (!entry2) {
      throw new Error("[gpucat] ensureUploaded: buffer.array is null but GPU buffer was never created");
    }
    return entry2.buf;
  }
  const byteLength = alignTo4(arr.byteLength);
  const entry = cache.bufferMap.get(buffer);
  if (!entry || entry.buf.size < byteLength) {
    entry?.buf.destroy();
    const buf2 = device.createBuffer({
      size: byteLength,
      usage: deriveGPUUsage(buffer)
    });
    if (!entry)
      cache.bufferCount++;
    device.queue.writeBuffer(buf2, 0, arr.buffer, arr.byteOffset, arr.byteLength);
    cache.bufferMap.set(buffer, { buf: buf2, version: buffer.version });
    setupDispose$1(cache, buffer);
    buffer.onUpload?.();
    return buf2;
  }
  const { buf } = entry;
  if (buffer.updateRanges.length > 0) {
    const bytesPerComponent = arr.BYTES_PER_ELEMENT;
    for (const { start, count } of buffer.updateRanges) {
      const byteOffset = start * bytesPerComponent;
      const byteCount = count * bytesPerComponent;
      device.queue.writeBuffer(buf, byteOffset, arr.buffer, arr.byteOffset + byteOffset, byteCount);
    }
    buffer.clearUpdateRanges();
    entry.version = buffer.version;
  } else if (buffer.version !== entry.version) {
    device.queue.writeBuffer(buf, 0, arr.buffer, arr.byteOffset, arr.byteLength);
    entry.version = buffer.version;
  }
  return buf;
}
function getUploaded(cache, buffer) {
  return cache.bufferMap.get(buffer)?.buf;
}
function resolveStorageBuffer(node2, geometry, buffers) {
  if (node2.isNamedReference) {
    const name = node2.bufferName;
    const buffer = buffers?.[name] ?? geometry?.buffers.get(name);
    if (!buffer) {
      throw new Error(`[gpucat] resolveStorageBuffer: buffer '${name}' not found in compute buffers map or geometry.buffers`);
    }
    return buffer;
  } else {
    const buffer = node2.value;
    if (!buffer) {
      throw new Error("[gpucat] resolveStorageBuffer: node.value is null");
    }
    return buffer;
  }
}
function uploadRaw(cache, device, key, data, usage) {
  let buf = cache.rawMap.get(key);
  const byteLength = alignTo4(data.byteLength);
  const isNew = !buf;
  let created = false;
  if (!buf || buf.size < byteLength) {
    buf?.destroy();
    buf = device.createBuffer({ size: byteLength, usage });
    cache.rawMap.set(key, buf);
    created = true;
    if (isNew) {
      cache.rawCount++;
    }
  }
  device.queue.writeBuffer(buf, 0, data.buffer, data.byteOffset, data.byteLength);
  return { buffer: buf, created };
}
function getRaw(cache, key) {
  return cache.rawMap.get(key);
}
function alignTo4(n) {
  return Math.ceil(n / 4) * 4;
}
function getChildren(rawNode) {
  const node2 = rawNode;
  const children = [];
  if (node2._beforeNodes) {
    children.push(...node2._beforeNodes);
  }
  if (node2.kind === NodeKind.BinaryOp) {
    children.push(node2.left, node2.right);
  } else if (node2.kind === NodeKind.Call) {
    children.push(...node2.args);
  } else if (node2.kind === NodeKind.Construct) {
    children.push(...node2.args);
  } else if (node2.kind === NodeKind.Field) {
    children.push(node2.object);
  } else if (node2.kind === NodeKind.Index) {
    children.push(node2.array, node2.index);
  } else if (node2.kind === NodeKind.Varying) {
    children.push(node2.node.node);
  } else if (node2.kind === NodeKind.Assign) {
    children.push(node2.target, node2.value);
  } else if (node2.kind === NodeKind.Let || node2.kind === NodeKind.Var) {
    children.push(node2.init);
  } else if (node2.kind === NodeKind.PrivateVar) {
    if (node2.init)
      children.push(node2.init);
  } else if (node2.kind === NodeKind.WorkgroupVar) ;
  else if (node2.kind === NodeKind.Conditional) {
    children.push(node2.condition, node2.ifTrue);
    if (node2.ifFalse)
      children.push(node2.ifFalse);
  } else if (node2.kind === NodeKind.Wgsl) {
    children.push(...node2.deps);
  } else if (node2.kind === NodeKind.Return) {
    children.push(node2.value);
  } else if (node2.kind === NodeKind.Inspector) {
    children.push(node2.wrappedNode);
  } else if (node2.kind === NodeKind.Pass) {
    const textureNode = node2.scope === "fragment" ? node2.getTextureNode() : node2.getLinearDepthNode();
    children.push(textureNode);
  } else if (node2.kind === NodeKind.TextureBinding) {
    if (node2.passSource)
      children.push(node2.passSource.passNode);
  } else if (node2.kind === NodeKind.StorageTextureBinding) ;
  else if (node2.kind === NodeKind.Texture) {
    children.push(node2.bindingNode);
    if (node2.samplerNode) {
      children.push(node2.samplerNode);
    }
    if (node2.uvNode) {
      children.push(node2.uvNode);
    }
    if (node2.levelNode) {
      children.push(node2.levelNode);
    }
    if (node2.biasNode) {
      children.push(node2.biasNode);
    }
    if (node2.gradNode) {
      children.push(node2.gradNode[0], node2.gradNode[1]);
    }
    if (node2.offsetNode) {
      children.push(node2.offsetNode);
    }
    if (node2.loadCoords) {
      children.push(node2.loadCoords);
    }
    if (node2.loadLevel) {
      children.push(node2.loadLevel);
    }
  } else if (node2.kind === NodeKind.CubeTexture) {
    children.push(node2.bindingNode);
    if (node2.samplerNode) {
      children.push(node2.samplerNode);
    }
    if (node2.directionNode) {
      children.push(node2.directionNode);
    }
    if (node2.levelNode) {
      children.push(node2.levelNode);
    }
    if (node2.biasNode) {
      children.push(node2.biasNode);
    }
    if (node2.gradNode) {
      children.push(node2.gradNode[0], node2.gradNode[1]);
    }
  } else if (node2.kind === NodeKind.DepthTexture) {
    children.push(node2.bindingNode);
    if (node2.samplerNode) {
      children.push(node2.samplerNode);
    }
    if (node2.uvNode) {
      children.push(node2.uvNode);
    }
    if (node2.levelNode) {
      children.push(node2.levelNode);
    }
    if (node2.offsetNode) {
      children.push(node2.offsetNode);
    }
    if (node2.loadCoords) {
      children.push(node2.loadCoords);
    }
    if (node2.loadLevel) {
      children.push(node2.loadLevel);
    }
  } else if (node2.kind === NodeKind.ArrayTexture) {
    children.push(node2.bindingNode);
    if (node2.samplerNode) {
      children.push(node2.samplerNode);
    }
    if (node2.uvNode) {
      children.push(node2.uvNode);
    }
    children.push(node2.layerNode);
    if (node2.levelNode) {
      children.push(node2.levelNode);
    }
    if (node2.biasNode) {
      children.push(node2.biasNode);
    }
    if (node2.gradNode) {
      children.push(node2.gradNode[0], node2.gradNode[1]);
    }
    if (node2.offsetNode) {
      children.push(node2.offsetNode);
    }
    if (node2.loadCoords) {
      children.push(node2.loadCoords);
    }
    if (node2.loadLevel) {
      children.push(node2.loadLevel);
    }
  } else if (node2.kind === NodeKind.MRT) {
    children.push(...Object.values(node2.outputNodes));
  } else if (node2.kind === NodeKind.OutputStruct) {
    children.push(...node2.members);
  } else if (node2.kind === NodeKind.Loop) {
    children.push(node2.body);
  } else if (node2.kind === NodeKind.If) {
    children.push(node2.condition);
    children.push(...node2.thenBody.body);
    for (const branch of node2.elseIfBranches) {
      children.push(branch.condition);
      children.push(...branch.body.body);
    }
    if (node2.elseBody) {
      children.push(...node2.elseBody.body);
    }
  } else if (node2.kind === NodeKind.Stack) {
    children.push(...node2.body);
  }
  return children;
}
function walkTypeForStructs(type, register) {
  if (isStructDef(type)) {
    register(type);
    return;
  }
  if (isArrayDesc(type) || isSizedArrayDesc(type)) {
    walkTypeForStructs(type.element, register);
    return;
  }
}
function glslType(desc) {
  if (!("glslType" in desc)) {
    throw new Error(`[glsl] type '${desc.wgslType}' not yet supported in the GLSL emitter`);
  }
  return desc.glslType;
}
function glslScalarKind(desc) {
  if (!("len" in desc) || desc.scalar === "f16")
    return null;
  return desc.scalar;
}
function glslVecLen(desc) {
  return "len" in desc ? desc.len : null;
}
function isBoolVec(desc) {
  return "len" in desc && desc.scalar === "bool" && desc.len > 1;
}
function glslCtorFor(len3, scalar) {
  const prefix = scalar === "f32" ? "" : scalar === "i32" ? "i" : scalar === "u32" ? "u" : "b";
  if (len3 === 1)
    return scalar === "f32" ? "float" : scalar === "i32" ? "int" : scalar === "u32" ? "uint" : "bool";
  return `${prefix}vec${len3}`;
}
function coerceOperandScalar(node2, expr, target) {
  const kind = glslScalarKind(node2.type);
  if (kind === null || kind === target)
    return expr;
  const len3 = glslVecLen(node2.type);
  if (len3 === null)
    return expr;
  return `${glslCtorFor(len3, target)}(${expr})`;
}
function glslVaryingQualifier(node2) {
  const scalarKind = glslScalarKind(node2.type);
  const isInteger = scalarKind === "i32" || scalarKind === "u32";
  const interp = node2.interpolationType;
  if (interp === "linear") {
    throw new Error(`[glsl] varying '${node2.name ?? ""}' uses linear (noperspective) interpolation, which is not supported on the WebGL2 backend`);
  }
  if (interp === "flat" || isInteger)
    return "flat ";
  const sampling = node2.interpolationSampling;
  if (sampling === "sample") {
    throw new Error(`[glsl] varying '${node2.name ?? ""}' uses 'sample' interpolation (sample-rate shading), which is GLSL ES 3.20+ and not supported on the WebGL2 backend`);
  }
  if (sampling === "centroid")
    return "centroid ";
  return "";
}
var VEC_COMPARE_FN = {
  "<": "lessThan",
  "<=": "lessThanEqual",
  ">": "greaterThan",
  ">=": "greaterThanEqual",
  "==": "equal",
  "!=": "notEqual"
};
var CALL_RENAMES = {
  fract: "fract",
  mix: "mix",
  // Type-constructor conversions (f32(x) -> float(x), vec3u(...) -> uvec3(...)) are NOT listed here:
  // generateCall resolves them straight from the target descriptor's `glslType` field (a constructor
  // call is spelled with its result type's WGSL name), so this table holds only genuine builtin renames.
  // Derivative builtins: WGSL spells them dpdx/dpdy; GLSL ES 3.00 uses dFdx/dFdy. fwidth is spelled
  // the same in both, listed for clarity. (The coarse/fine variants have no GLSL ES 3.00 form and
  // are rejected in generateCall below.)
  dpdx: "dFdx",
  dpdy: "dFdy",
  fwidth: "fwidth",
  // WGSL math builtins whose GLSL ES 3.00 spelling differs (same args, just renamed) — emitting the
  // WGSL name verbatim is a "no matching function" compile error otherwise. NOTE: the integer bit
  // builtins (countOneBits/reverseBits/firstLeadingBit/firstTrailingBit → bitCount/bitfieldReverse/
  // findMSB/findLSB) are GLSL ES 3.10 / desktop-4.0 only, NOT WebGL2's ES 3.00, so they are rejected
  // in generateCall rather than renamed (they'd fail to compile).
  atan2: "atan",
  // GLSL's 2-arg atan(y, x) IS atan2
  inverseSqrt: "inversesqrt"
  // WGSL and GLSL agree on the remaining common math builtins; further overrides go here.
};
var UNSUPPORTED_DERIVATIVES = /* @__PURE__ */ new Set(["dpdxCoarse", "dpdyCoarse", "fwidthCoarse", "dpdxFine", "dpdyFine", "fwidthFine"]);
function glslLiteral(wgslType, value) {
  if (typeof value === "string")
    return value;
  const scalar = (t, v) => {
    switch (t) {
      case "f32":
        return Number.isInteger(v) ? `${v}.0` : `${v}`;
      case "i32":
        return `${Math.trunc(v)}`;
      case "u32":
        return `${Math.trunc(v)}u`;
      case "bool":
        return v !== 0 ? "true" : "false";
      default:
        throw new Error(`[glsl] scalar literal of type '${t}' not yet supported in the GLSL emitter`);
    }
  };
  if (typeof value === "number")
    return scalar(wgslType, value);
  const desc = descFromWgslType(wgslType);
  if (!("glslType" in desc)) {
    throw new Error(`[glsl] literal of type '${wgslType}' not yet supported in the GLSL emitter`);
  }
  const elemScalar = "scalar" in desc && (desc.scalar === "i32" || desc.scalar === "u32") ? desc.scalar : "f32";
  const components = value.map((v) => scalar(elemScalar, v));
  return `${desc.glslType}(${components.join(", ")})`;
}
function createGlslContext(stage, discovery) {
  return {
    stage,
    uniforms: discovery.uniforms,
    usageCount: discovery.nodeIdToUsages,
    mutatedNodes: discovery.mutatedNodes,
    privateVars: discovery.privateVars,
    fnDefs: discovery.fnDefs,
    rawFnDefs: discovery.wgslFnDefs,
    structDefs: discovery.structDefs,
    // Fresh per-context: the emitter registers textures/samplers as it walks each stage.
    textures: /* @__PURE__ */ new Map(),
    textureSamplers: /* @__PURE__ */ new Map(),
    flipYTextures: /* @__PURE__ */ new Set(),
    flipHelperFns: /* @__PURE__ */ new Set(),
    // Populated once by compileGlsl (shared across stages) — see storage() read-lowering.
    storageMirrors: /* @__PURE__ */ new Map(),
    attributes: /* @__PURE__ */ new Map(),
    varyings: /* @__PURE__ */ new Map(),
    builtins: /* @__PURE__ */ new Set(),
    nodeVars: /* @__PURE__ */ new Map(),
    varCounter: 0,
    indentLevel: 1,
    code: [],
    hoistBuffer: [],
    hoistedIds: /* @__PURE__ */ new Set(),
    paramIds: /* @__PURE__ */ new Set()
  };
}
function unsupported(kind) {
  throw new Error(`[glsl] ${kind} not yet supported in the GLSL emitter`);
}
function storageMirrorOf(ctx, idxNode) {
  const arr = idxNode.array;
  if (arr.kind !== NodeKind.Storage)
    return null;
  return ctx.storageMirrors.get(arr.id) ?? null;
}
function isStorageMirrorTexture(ctx, id) {
  let ids = ctx.storageMirrorTextureIds;
  if (ids === void 0) {
    ids = /* @__PURE__ */ new Set();
    for (const mirror of ctx.storageMirrors.values())
      ids.add(mirror.base.bindingNode.textureId);
    ctx.storageMirrorTextureIds = ids;
  }
  return ids.has(id);
}
function matchStorageRead(ctx, node2) {
  if (node2.kind === NodeKind.Field) {
    const obj = node2.object;
    if (obj.kind !== NodeKind.Index)
      return null;
    const idxNode = obj;
    const mirror = storageMirrorOf(ctx, idxNode);
    if (!mirror)
      return null;
    const elementSchema = idxNode.type;
    if (!isStructDesc(elementSchema))
      return null;
    const layout = structFieldLayout(elementSchema);
    const f = layout.fields.find((ff) => ff.name === node2.fieldName);
    if (!f)
      return null;
    return {
      base: mirror.base,
      texelBase: storageTexelBase(idxNode.index, layout.texelStride),
      width: mirror.widthNode,
      byteOffset: f.byteOffset,
      type: f.type
    };
  }
  if (node2.kind === NodeKind.Index) {
    const idxNode = node2;
    const mirror = storageMirrorOf(ctx, idxNode);
    if (!mirror)
      return null;
    const elementSchema = idxNode.type;
    const texelStride = Math.ceil(layoutStrideOf(elementSchema, "std430") / 16);
    return {
      base: mirror.base,
      texelBase: storageTexelBase(idxNode.index, texelStride),
      width: mirror.widthNode,
      byteOffset: 0,
      type: elementSchema
    };
  }
  return null;
}
function lowerStorageRead(ctx, m) {
  return generateExpr$1(ctx, decodeField(m.base, m.texelBase, m.width, m.byteOffset, m.type));
}
function storageTexelBase(indexNode, texelStride) {
  const idx = u32(indexNode);
  return texelStride === 1 ? idx : idx.mul(u32(texelStride));
}
function generateExpr$1(ctx, rawNode) {
  const node2 = rawNode;
  if (ctx.nodeVars.has(node2.id)) {
    return ctx.nodeVars.get(node2.id);
  }
  let expr;
  switch (node2.kind) {
    case NodeKind.Literal:
      expr = glslLiteral(node2.type.wgslType, node2.value);
      break;
    case NodeKind.Uniform:
      expr = generateUniform$1(ctx, node2);
      break;
    case NodeKind.Attribute:
      expr = generateAttribute$1(ctx, node2);
      break;
    case NodeKind.Varying:
      expr = generateVarying$1(ctx, node2);
      break;
    case NodeKind.Builtin:
      expr = generateBuiltin$1(ctx, node2);
      break;
    case NodeKind.BinaryOp: {
      let left = generateExpr$1(ctx, node2.left);
      let right = generateExpr$1(ctx, node2.right);
      const leftKind = glslScalarKind(node2.left.type);
      const rightKind = glslScalarKind(node2.right.type);
      const isShift = node2.op === "<<" || node2.op === ">>";
      if (!isShift && leftKind && rightKind && leftKind !== rightKind && leftKind !== "bool" && rightKind !== "bool") {
        const target = leftKind === "f32" || rightKind === "f32" ? "f32" : glslScalarKind(node2.type) ?? "i32";
        left = coerceOperandScalar(node2.left, left, target);
        right = coerceOperandScalar(node2.right, right, target);
      }
      const glslFn = VEC_COMPARE_FN[node2.op];
      if (glslFn && isBoolVec(node2.type)) {
        expr = `${glslFn}(${left}, ${right})`;
      } else if (node2.op === "%" && node2.type.wgslType.includes("f32")) {
        expr = `mod(${left}, ${right})`;
      } else {
        expr = `(${left} ${node2.op} ${right})`;
      }
      break;
    }
    case NodeKind.Construct: {
      const args = node2.args.map((a) => generateExpr$1(ctx, a));
      const typeName = isStructDesc(node2.type) ? node2.type.wgslType : glslType(node2.type);
      expr = `${typeName}(${args.join(", ")})`;
      break;
    }
    case NodeKind.Array: {
      const elems = node2.elements.map((e) => generateExpr$1(ctx, e));
      const elemType = glslType(node2.type.element);
      expr = `${elemType}[${node2.elements.length}](${elems.join(", ")})`;
      break;
    }
    case NodeKind.Pass: {
      const textureNode = node2.scope === "depth" ? node2.getLinearDepthNode() : node2.getTextureNode();
      expr = generateExpr$1(ctx, textureNode);
      break;
    }
    case NodeKind.Field: {
      const storageRead = matchStorageRead(ctx, node2);
      if (storageRead) {
        expr = lowerStorageRead(ctx, storageRead);
        break;
      }
      const obj = generateExpr$1(ctx, node2.object);
      expr = `${obj}.${node2.fieldName}`;
      break;
    }
    case NodeKind.Index: {
      const storageRead = matchStorageRead(ctx, node2);
      if (storageRead) {
        expr = lowerStorageRead(ctx, storageRead);
        break;
      }
      const arr = generateExpr$1(ctx, node2.array);
      const idx = generateExpr$1(ctx, node2.index);
      expr = `${arr}[${idx}]`;
      break;
    }
    case NodeKind.Call:
      expr = generateCall$1(ctx, node2);
      break;
    case NodeKind.TextureBinding:
      expr = generateTextureBinding$1(ctx, node2);
      break;
    case NodeKind.Sampler:
      unsupported("standalone sampler value (GLSL uses combined samplers)");
      break;
    case NodeKind.Texture:
      expr = generateTexture$1(ctx, node2);
      break;
    case NodeKind.CubeTexture:
      expr = generateCubeTexture$1(ctx, node2);
      break;
    case NodeKind.DepthTexture:
      expr = generateDepthTexture$1(ctx, node2);
      break;
    case NodeKind.ArrayTexture:
      expr = generateArrayTexture$1(ctx, node2);
      break;
    case NodeKind.Conditional: {
      const condIsVec = isBoolVec(node2.condition.type);
      const resultScalar = glslScalarKind(node2.type);
      if (condIsVec && resultScalar !== "f32") {
        const len3 = glslVecLen(node2.type);
        if (len3 === null || len3 === 1 || resultScalar === null) {
          unsupported(`componentwise select producing '${node2.type.wgslType}'`);
        }
        const ind = "    ".repeat(ctx.indentLevel);
        const cv = `_sc${ctx.varCounter++}`;
        const tv = `_st${ctx.varCounter++}`;
        const fv = `_sf${ctx.varCounter++}`;
        const ifFalse = node2.ifFalse;
        if (!ifFalse)
          unsupported(`componentwise select of '${node2.type.wgslType}' without an ifFalse value`);
        ctx.code.push(`${ind}${glslLocalDecl(node2.condition.type, cv)} = ${generateExpr$1(ctx, node2.condition)};`);
        ctx.code.push(`${ind}${glslLocalDecl(node2.type, tv)} = ${generateExpr$1(ctx, node2.ifTrue)};`);
        ctx.code.push(`${ind}${glslLocalDecl(node2.type, fv)} = ${generateExpr$1(ctx, ifFalse)};`);
        const comps = ["x", "y", "z", "w"].slice(0, len3).map((c) => `(${cv}.${c} ? ${tv}.${c} : ${fv}.${c})`);
        expr = `${glslCtorFor(len3, resultScalar)}(${comps.join(", ")})`;
        break;
      }
      const cond = generateExpr$1(ctx, node2.condition);
      const t = generateExpr$1(ctx, node2.ifTrue);
      let f;
      if (node2.ifFalse) {
        f = generateExpr$1(ctx, node2.ifFalse);
      } else if (isStructDesc(node2.type) || isSizedArrayDesc(node2.type)) {
        unsupported(`select without an ifFalse value producing '${node2.type.wgslType}' (no zero literal for struct/array)`);
      } else {
        f = `${glslType(node2.type)}(0)`;
      }
      expr = condIsVec ? `mix(${f}, ${t}, ${cond})` : `(${cond} ? ${t} : ${f})`;
      break;
    }
    case NodeKind.Let:
    case NodeKind.Var: {
      if (!ctx.nodeVars.has(node2.id)) {
        const ind = "    ".repeat(ctx.indentLevel);
        const init = generateExpr$1(ctx, node2.init);
        ctx.code.push(`${ind}${glslLocalDecl(node2.type, node2.varName)} = ${init};`);
        ctx.nodeVars.set(node2.id, node2.varName);
      }
      expr = node2.varName;
      break;
    }
    case NodeKind.PrivateVar:
      ctx.nodeVars.set(node2.id, node2.varName);
      expr = node2.varName;
      break;
    case NodeKind.Parameter:
      expr = node2.paramName ?? `p${node2.paramIndex}`;
      break;
    case NodeKind.Wgsl: {
      if (node2.glsl === void 0) {
        throw new Error(`[glsl] this inline wgsl\`\` node has no \`glsl\` variant; add one (glsl\`\` or .glslSource\`\`) to run on the WebGL backend`);
      }
      let glslStr = node2.glsl;
      for (let i = 0; i < node2.deps.length; i++) {
        const depExpr = generateExpr$1(ctx, node2.deps[i]);
        glslStr = glslStr.replace(new RegExp(`\\$${i}`, "g"), depExpr);
      }
      expr = glslStr;
      break;
    }
    case NodeKind.Inspector:
      expr = generateExpr$1(ctx, node2.wrappedNode);
      break;
    // Everything else is explicitly out-of-scope: fail loudly with a clear message rather than
    // emit wrong GLSL.
    default:
      unsupported(`node kind '${node2.constructor.name}'`);
  }
  const usage = ctx.usageCount.get(node2.id) ?? 1;
  if (usage > 1 && !ctx.nodeVars.has(node2.id) && !isTrivialExpr$1(node2)) {
    const varName = `_v${ctx.varCounter++}`;
    const decl = glslLocalDecl(node2.type, varName);
    if (ctx.indentLevel > 1 && isTopHoistable(ctx, node2)) {
      ctx.hoistBuffer.push(`    ${decl} = ${expr};`);
      ctx.hoistedIds.add(node2.id);
    } else {
      const ind = "    ".repeat(ctx.indentLevel);
      ctx.code.push(`${ind}${decl} = ${expr};`);
    }
    ctx.nodeVars.set(node2.id, varName);
    return varName;
  }
  return expr;
}
function isTopHoistable(ctx, rawNode) {
  const seen2 = /* @__PURE__ */ new Set();
  const walk2 = (raw) => {
    const node2 = raw;
    if (ctx.hoistedIds.has(node2.id) || ctx.paramIds.has(node2.id))
      return true;
    if (ctx.nodeVars.has(node2.id))
      return false;
    if (seen2.has(node2.id))
      return true;
    seen2.add(node2.id);
    switch (node2.kind) {
      // Non-memoized leaves declared at the top of the shader — in scope from the first line.
      case NodeKind.Uniform:
      case NodeKind.Attribute:
      case NodeKind.Varying:
      case NodeKind.Builtin:
      case NodeKind.Literal:
      case NodeKind.Sampler:
      case NodeKind.TextureBinding:
      case NodeKind.PrivateVar:
        return true;
      default:
        for (const child of getChildren(node2)) {
          if (!walk2(child))
            return false;
        }
        return true;
    }
  };
  return walk2(rawNode);
}
function glslLocalDecl(desc, varName) {
  if (isStructDesc(desc))
    return `${desc.wgslType} ${varName}`;
  if (isSizedArrayDesc(desc))
    return `${glslType(desc.element)} ${varName}[${desc.length}]`;
  return `${glslType(desc)} ${varName}`;
}
function isTrivialExpr$1(node2) {
  return node2.kind === NodeKind.Literal || node2.kind === NodeKind.Builtin || node2.kind === NodeKind.Field || node2.kind === NodeKind.Uniform || node2.kind === NodeKind.Attribute || // Variable / parameter references are already names — cheap to repeat.
  node2.kind === NodeKind.Let || node2.kind === NodeKind.Var || node2.kind === NodeKind.PrivateVar || node2.kind === NodeKind.Parameter || // A combined-sampler uniform is a global name — cheap to repeat, never worth hoisting.
  node2.kind === NodeKind.TextureBinding;
}
function generateUniform$1(ctx, node2) {
  ctx.uniforms.set(node2.name, { node: node2, group: node2.group });
  return `uniforms_${node2.group.name}.${node2.name}`;
}
function distinctAttributeCount(ctx) {
  const locations = /* @__PURE__ */ new Set();
  for (const entry of ctx.attributes.values())
    locations.add(entry.location);
  return locations.size;
}
function distinctAttributes(ctx) {
  const byLocation = /* @__PURE__ */ new Map();
  for (const entry of ctx.attributes.values()) {
    if (!byLocation.has(entry.location))
      byLocation.set(entry.location, entry);
  }
  return Array.from(byLocation.values()).sort((a, b) => a.location - b.location);
}
var GLSL_RESERVED_NAMES = /* @__PURE__ */ new Set([
  // Common built-in functions.
  "radians",
  "degrees",
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "sinh",
  "cosh",
  "tanh",
  "asinh",
  "acosh",
  "atanh",
  "pow",
  "exp",
  "log",
  "exp2",
  "log2",
  "sqrt",
  "inversesqrt",
  "abs",
  "sign",
  "floor",
  "trunc",
  "round",
  "roundEven",
  "ceil",
  "fract",
  "mod",
  "modf",
  "min",
  "max",
  "clamp",
  "mix",
  "step",
  "smoothstep",
  "isnan",
  "isinf",
  "floatBitsToInt",
  "floatBitsToUint",
  "intBitsToFloat",
  "uintBitsToFloat",
  "fma",
  "frexp",
  "ldexp",
  "packSnorm2x16",
  "unpackSnorm2x16",
  "packUnorm2x16",
  "unpackUnorm2x16",
  "packHalf2x16",
  "unpackHalf2x16",
  "length",
  "distance",
  "dot",
  "cross",
  "normalize",
  "faceforward",
  "reflect",
  "refract",
  "matrixCompMult",
  "outerProduct",
  "transpose",
  "determinant",
  "inverse",
  "lessThan",
  "lessThanEqual",
  "greaterThan",
  "greaterThanEqual",
  "equal",
  "notEqual",
  "any",
  "all",
  "not",
  "texture",
  "textureProj",
  "textureLod",
  "textureOffset",
  "texelFetch",
  "texelFetchOffset",
  "textureProjOffset",
  "textureLodOffset",
  "textureProjLod",
  "textureProjLodOffset",
  "textureGrad",
  "textureGradOffset",
  "textureProjGrad",
  "textureProjGradOffset",
  "textureSize",
  "textureGather",
  "dFdx",
  "dFdy",
  "fwidth",
  "emitVertex",
  "endPrimitive",
  // Keywords / reserved words.
  "const",
  "uniform",
  "buffer",
  "shared",
  "attribute",
  "varying",
  "coherent",
  "volatile",
  "restrict",
  "readonly",
  "writeonly",
  "layout",
  "centroid",
  "flat",
  "smooth",
  "noperspective",
  "patch",
  "sample",
  "break",
  "continue",
  "do",
  "for",
  "while",
  "switch",
  "case",
  "default",
  "if",
  "else",
  "in",
  "out",
  "inout",
  "float",
  "int",
  "void",
  "bool",
  "true",
  "false",
  "invariant",
  "precise",
  "discard",
  "return",
  "mat2",
  "mat3",
  "mat4",
  "vec2",
  "vec3",
  "vec4",
  "ivec2",
  "ivec3",
  "ivec4",
  "bvec2",
  "bvec3",
  "bvec4",
  "uint",
  "uvec2",
  "uvec3",
  "uvec4",
  "lowp",
  "mediump",
  "highp",
  "precision",
  "sampler2D",
  "sampler3D",
  "samplerCube",
  "struct",
  "main",
  // GLSL ES 3.00 reserved-for-future-use words — illegal as identifiers even though unused.
  "input",
  "output",
  "filter",
  "sizeof",
  "cast",
  "namespace",
  "using",
  "common",
  "partition",
  "active",
  "asm",
  "class",
  "union",
  "enum",
  "typedef",
  "template",
  "this",
  "resource",
  "goto",
  "inline",
  "noinline",
  "public",
  "static",
  "extern",
  "external",
  "interface",
  "long",
  "short",
  "double",
  "half",
  "fixed",
  "unsigned",
  "superp",
  "hvec2",
  "hvec3",
  "hvec4",
  "dvec2",
  "dvec3",
  "dvec4",
  "fvec2",
  "fvec3",
  "fvec4",
  "sampler1D",
  "sampler1DShadow",
  "sampler2DRectShadow",
  "row_major",
  "packed"
]);
function glslFnName(name) {
  return GLSL_RESERVED_NAMES.has(name) ? `fn_${name}` : name;
}
function glslOutputName(name) {
  return GLSL_RESERVED_NAMES.has(name) ? `out_${name}` : name;
}
function generateAttribute$1(ctx, node2) {
  if (ctx.stage !== "vertex") {
    const attrName = node2.name ?? `(unnamed attribute id=${node2.id})`;
    throw new Error(`[glsl] AttributeNode '${attrName}' can only be used in vertex stage, but was used in ${ctx.stage} stage. Use varying() to pass vertex data to the fragment stage.`);
  }
  const existing = ctx.attributes.get(node2.id);
  if (existing)
    return existing.shaderName;
  let sameNameSeen = false;
  if (node2.isNamedReference && node2.name) {
    for (const entry of ctx.attributes.values()) {
      if (!entry.node.isNamedReference || entry.node.name !== node2.name)
        continue;
      sameNameSeen = true;
      if (entry.node.offset === node2.offset && entry.node.stride === node2.stride) {
        ctx.attributes.set(node2.id, entry);
        return entry.shaderName;
      }
    }
  }
  const location = distinctAttributeCount(ctx);
  const shaderName = node2.isNamedReference && node2.name ? sameNameSeen ? `a_${node2.name}_${location}` : `a_${node2.name}` : `a_buf_${location}`;
  ctx.attributes.set(node2.id, { shaderName, type: node2.type, location, node: node2 });
  return shaderName;
}
function generateVarying$1(ctx, node2) {
  const name = node2.name ?? `v_${node2.id}`;
  if (ctx.stage === "vertex") {
    const sourceNode = node2.node.node;
    const sourceExpr = generateExpr$1(ctx, sourceNode);
    ctx.varyings.set(name, { node: node2, vertexExpr: sourceExpr });
    return sourceExpr;
  }
  if (!ctx.varyings.has(name)) {
    ctx.varyings.set(name, { node: node2, vertexExpr: "" });
  }
  return name;
}
function generateBuiltin$1(ctx, node2) {
  ctx.builtins.add(node2.builtinKind);
  switch (node2.builtinKind) {
    // gl_VertexID / gl_InstanceID are signed `int` in GLSL, but the node's declared type is u32
    // (matching WGSL's @builtin(vertex_index)/instance_index). Wrap in uint(...) so the emitted
    // expression's type matches the node's u32 type and doesn't mismatch in a u32 context.
    case "vertex_index":
      return "uint(gl_VertexID)";
    case "instance_index":
      return "(u_drawBase + uint(gl_InstanceID))";
    case "position":
      if (ctx.stage === "fragment")
        return "(vec4(gl_FragCoord.x, u_fragCoordFlipHeight - gl_FragCoord.y, gl_FragCoord.z, gl_FragCoord.w))";
      unsupported("builtin 'position' in vertex stage");
      break;
    default:
      unsupported(`builtin '${node2.builtinKind}'`);
  }
}
var TEXTURE_FNS = /* @__PURE__ */ new Set([
  "textureSample",
  "textureSampleLevel",
  "textureSampleBias",
  "textureSampleGrad",
  "textureSampleCompare",
  "textureSampleCompareLevel",
  "textureLoad",
  "textureDimensions",
  "textureNumLevels",
  "textureNumLayers",
  "textureGather",
  "textureGatherCompare",
  "textureStore"
]);
function generateCall$1(ctx, node2) {
  if (node2.wgslFnNode) {
    const fn2 = node2.wgslFnNode;
    if (!fn2.glslCode) {
      throw new Error(`[glsl] this wgslFn has no \`glsl\` variant; add one (wgslFn(src, { ..., glsl }) or glslFn) to run on the WebGL backend`);
    }
    const args2 = node2.args.map((a) => generateExpr$1(ctx, a));
    return `${node2.fn}(${args2.join(", ")})`;
  }
  if (node2.fnNode) {
    const fn2 = node2.fnNode;
    if (!ctx.fnDefs.has(fn2.fnName)) {
      ctx.fnDefs.set(fn2.fnName, { fn: fn2, traced: fn2.trace() });
    }
    const args2 = node2.args.map((a) => generateExpr$1(ctx, a));
    return `${glslFnName(fn2.fnName)}(${args2.join(", ")})`;
  }
  if (TEXTURE_FNS.has(node2.fn)) {
    return generateTextureCall(ctx, node2);
  }
  const args = node2.args.map((a) => generateExpr$1(ctx, a));
  if (node2.fn === "negate" && args.length === 1)
    return `(-${args[0]})`;
  if (node2.fn === "not" && args.length === 1)
    return `(!${args[0]})`;
  if (node2.fn === "ndcDepthToStorage" && args.length === 1)
    return `((${args[0]}) * 0.5 + 0.5)`;
  if (UNSUPPORTED_DERIVATIVES.has(node2.fn)) {
    throw new Error(`[glsl] ${node2.fn} (coarse/fine derivative) is not supported on the WebGL2 backend; use dpdx/dpdy/fwidth`);
  }
  const bc = node2.fn.match(/^bitcast<(f32|u32|i32)>$/);
  if (bc && args.length === 1) {
    const to = bc[1];
    const from = node2.args[0].type.wgslType;
    if (to === "f32")
      return `${from === "i32" ? "intBitsToFloat" : "uintBitsToFloat"}(${args[0]})`;
    if (to === "u32")
      return `${from === "f32" ? "floatBitsToUint" : "uint"}(${args[0]})`;
    return `${from === "f32" ? "floatBitsToInt" : "int"}(${args[0]})`;
  }
  if (node2.fn === "unpack2x16float")
    return `unpackHalf2x16(${args[0]})`;
  if (node2.fn === "unpack2x16unorm")
    return `unpackUnorm2x16(${args[0]})`;
  if (node2.fn === "unpack2x16snorm")
    return `unpackSnorm2x16(${args[0]})`;
  if (node2.fn === "unpack4x8unorm") {
    const p = args[0];
    return `(vec4(uvec4(${p}&0xFFu,(${p}>>8u)&0xFFu,(${p}>>16u)&0xFFu,(${p}>>24u)&0xFFu))/255.0)`;
  }
  if (node2.fn === "unpack4x8snorm") {
    const p = args[0];
    return `max(vec4(ivec4(int(${p}<<24u)>>24,int(${p}<<16u)>>24,int(${p}<<8u)>>24,int(${p})>>24))/127.0,vec4(-1.0))`;
  }
  if (ES300_UNAVAILABLE_FNS.has(node2.fn)) {
    throw new Error(`[glsl] '${node2.fn}' has no GLSL ES 3.00 (WebGL2) builtin \u2014 the integer bit-count/scan functions are ES 3.10+ / desktop-only; not yet supported on the WebGL backend (needs a polyfill)`);
  }
  if (node2.fn === node2.type.wgslType && "glslType" in node2.type) {
    return `${node2.type.glslType}(${args.join(", ")})`;
  }
  const fn = CALL_RENAMES[node2.fn] ?? node2.fn;
  return `${fn}(${args.join(", ")})`;
}
var ES300_UNAVAILABLE_FNS = /* @__PURE__ */ new Set(["countOneBits", "reverseBits", "firstLeadingBit", "firstTrailingBit"]);
function implicitSample(ctx, name, coord, bias) {
  if (ctx.stage === "vertex")
    return `textureLod(${name}, ${coord}, 0.0)`;
  return bias !== void 0 ? `texture(${name}, ${coord}, ${bias})` : `texture(${name}, ${coord})`;
}
function generateTextureCall(ctx, node2) {
  const rawArgs = node2.args;
  const bindingIndex = node2.fn === "textureGather" ? 1 : 0;
  const binding = rawArgs[bindingIndex];
  if (!binding || binding.kind !== NodeKind.TextureBinding) {
    unsupported(`texture builtin '${node2.fn}' whose texture argument is not a texture binding`);
  }
  const tex = binding;
  const samplerArg = rawArgs[bindingIndex + 1];
  const sampler3 = samplerArg && samplerArg.kind === NodeKind.Sampler ? samplerArg : null;
  const name = registerTexture(ctx, tex, sampler3);
  const f = textureFlip(ctx, tex);
  const restFrom = (i) => rawArgs.slice(i).map((a) => generateExpr$1(ctx, a));
  const constOffset = (i) => {
    const off = rawArgs[i];
    if (off.kind !== NodeKind.Construct && off.kind !== NodeKind.Literal) {
      throw new Error(`[glsl] texture sampling offset must be a constant expression on the WebGL backend (got ${off.constructor.name})`);
    }
    return generateExpr$1(ctx, off);
  };
  switch (node2.fn) {
    case "textureSample": {
      const coords = f.uv(generateExpr$1(ctx, rawArgs[2]));
      if (rawArgs.length > 3) {
        const off = constOffset(3);
        return ctx.stage === "vertex" ? `textureLodOffset(${name}, ${coords}, 0.0, ${off})` : `textureOffset(${name}, ${coords}, ${off})`;
      }
      return implicitSample(ctx, name, coords);
    }
    case "textureSampleLevel": {
      const coords = f.uv(generateExpr$1(ctx, rawArgs[2]));
      const level = generateExpr$1(ctx, rawArgs[3]);
      if (rawArgs.length > 4)
        return `textureLodOffset(${name}, ${coords}, ${level}, ${constOffset(4)})`;
      return `textureLod(${name}, ${coords}, ${level})`;
    }
    case "textureSampleBias": {
      const coords = f.uv(generateExpr$1(ctx, rawArgs[2]));
      const bias = generateExpr$1(ctx, rawArgs[3]);
      if (rawArgs.length > 4) {
        const off = constOffset(4);
        return ctx.stage === "vertex" ? `textureLodOffset(${name}, ${coords}, 0.0, ${off})` : `textureOffset(${name}, ${coords}, ${off}, ${bias})`;
      }
      return implicitSample(ctx, name, coords, bias);
    }
    case "textureSampleGrad": {
      const [rawCoords, rawDdx, rawDdy] = restFrom(2);
      const coords = f.uv(rawCoords);
      const ddx = f.grad(rawDdx);
      const ddy = f.grad(rawDdy);
      if (rawArgs.length > 5)
        return `textureGradOffset(${name}, ${coords}, ${ddx}, ${ddy}, ${constOffset(5)})`;
      return `textureGrad(${name}, ${coords}, ${ddx}, ${ddy})`;
    }
    case "textureSampleCompare": {
      const coords = f.uv(generateExpr$1(ctx, rawArgs[2]));
      const depthRef = generateExpr$1(ctx, rawArgs[3]);
      if (rawArgs.length > 4)
        return `textureOffset(${name}, vec3(${coords}, ${depthRef}), ${constOffset(4)})`;
      return `texture(${name}, vec3(${coords}, ${depthRef}))`;
    }
    case "textureSampleCompareLevel": {
      const coords = f.uv(generateExpr$1(ctx, rawArgs[2]));
      const depthRef = generateExpr$1(ctx, rawArgs[3]);
      const level = `float(${generateExpr$1(ctx, rawArgs[4])})`;
      if (rawArgs.length > 5)
        return `textureLodOffset(${name}, vec3(${coords}, ${depthRef}), ${level}, ${constOffset(5)})`;
      return `textureLod(${name}, vec3(${coords}, ${depthRef}), ${level})`;
    }
    case "textureGather":
    case "textureGatherCompare": {
      throw new Error(`[glsl] ${node2.fn} is a GLSL ES 3.10 builtin with no GLSL ES 3.00 form; not supported on the WebGL2 backend`);
    }
    case "textureLoad": {
      const coords = generateExpr$1(ctx, rawArgs[1]);
      const level = rawArgs[2] ? generateExpr$1(ctx, rawArgs[2]) : "0";
      const coordExpr = f.texel(`ivec2(${coords})`, `textureSize(${name}, ${level}).y`);
      return `texelFetch(${name}, ${coordExpr}, ${level})`;
    }
    case "textureDimensions": {
      const level = rawArgs[1] ? `int(${generateExpr$1(ctx, rawArgs[1])})` : "0";
      return `${glslType(node2.type)}(textureSize(${name}, ${level}))`;
    }
    case "textureNumLayers": {
      return `uint(textureSize(${name}, 0).z)`;
    }
    case "textureNumLevels": {
      throw new Error(`[glsl] textureNumLevels has no GLSL ES 3.00 builtin and is not supported on the WebGL2 backend`);
    }
    default:
      throw new Error(`[glsl] texture builtin '${node2.fn}' not yet supported in the GLSL emitter`);
  }
}
function samplerUniformName$1(textureId) {
  return `u_${textureId}`.replace(/_{2,}/g, "_");
}
function flipUniformName$1(textureId) {
  return `u_flipY_${textureId}`.replace(/_{2,}/g, "_");
}
function textureNeedsFlip(binding) {
  const type = binding.type.type;
  return type === "texture_2d" || type === "texture_depth_2d";
}
function textureFlip(ctx, binding) {
  const flip = textureNeedsFlip(binding) && !isStorageMirrorTexture(ctx, binding.textureId);
  const name = flipUniformName$1(binding.textureId);
  const wrap = (fn, ...args) => {
    ctx.flipYTextures.add(binding.textureId);
    ctx.flipHelperFns.add(fn);
    return `${fn}(${name}, ${args.join(", ")})`;
  };
  return {
    flip,
    /** Normalized uv → `1 - v`. */
    uv: (uvExpr) => flip ? wrap("_flipY2f", uvExpr) : uvExpr,
    /** Integer texelFetch coord → `h - y - 1`; caller passes the sampled-level height expression. */
    texel: (coordExpr, heightExpr) => flip ? wrap("_flipY2i", coordExpr, heightExpr) : coordExpr,
    /** A grad derivative's Y is negated under an active flip (`v → 1-v` flips `dv/dscreen`). */
    grad: (gradExpr) => flip ? wrap("_flipYd", gradExpr) : gradExpr
  };
}
function glslSamplerType(desc, isComparison) {
  const type = desc.type;
  if (isDepthTextureDesc(desc)) {
    switch (type) {
      case "texture_depth_2d":
        return isComparison ? "sampler2DShadow" : "sampler2D";
      case "texture_depth_2d_array":
        return isComparison ? "sampler2DArrayShadow" : "sampler2DArray";
      case "texture_depth_cube":
        return isComparison ? "samplerCubeShadow" : "samplerCube";
      default:
        throw new Error(`[glsl] depth texture '${type}' not yet supported in the GLSL emitter`);
    }
  }
  const sampleType = desc.sampleType;
  const prefix = sampleType?.type === "i32" ? "i" : sampleType?.type === "u32" ? "u" : "";
  switch (type) {
    case "texture_2d":
      return `${prefix}sampler2D`;
    case "texture_cube":
      return `${prefix}samplerCube`;
    case "texture_2d_array":
      return `${prefix}sampler2DArray`;
    case "texture_3d":
      return `${prefix}sampler3D`;
    default:
      throw new Error(`[glsl] texture '${type}' not yet supported in the GLSL emitter`);
  }
}
function registerTexture(ctx, binding, samplerNode) {
  const id = binding.textureId;
  if (!ctx.textures.has(id)) {
    ctx.textures.set(id, binding);
  }
  if (samplerNode && !ctx.textureSamplers.has(id)) {
    ctx.textureSamplers.set(id, samplerNode);
  }
  return samplerUniformName$1(id);
}
function generateTextureBinding$1(ctx, node2) {
  return registerTexture(ctx, node2, null);
}
function ensureSampler(node2) {
  if (!node2.samplerNode) {
    node2.samplerNode = new SamplerNode(sampler$1, node2.bindingNode.textureId, node2.bindingNode.group);
  }
  return node2.samplerNode;
}
function generateTexture$1(ctx, node2) {
  const binding = node2.bindingNode;
  const id = binding.textureId;
  const f = textureFlip(ctx, binding);
  if (node2.samplingMode === "load") {
    if (!node2.loadCoords)
      throw new Error(`[glsl] TextureNode '${id}' in load mode has no loadCoords`);
    const name2 = registerTexture(ctx, binding, null);
    const coords = generateExpr$1(ctx, node2.loadCoords);
    const level = node2.loadLevel ? generateExpr$1(ctx, node2.loadLevel) : "0";
    const coordExpr = f.texel(`ivec2(${coords})`, `textureSize(${name2}, ${level}).y`);
    return `texelFetch(${name2}, ${coordExpr}, ${level})`;
  }
  const name = registerTexture(ctx, binding, ensureSampler(node2));
  if (!node2.uvNode)
    throw new Error(`[glsl] TextureNode '${id}' has no uvNode. Use texture.sample(uv).`);
  const uv2 = f.uv(generateExpr$1(ctx, node2.uvNode));
  if (node2.offsetNode)
    throw new Error(`[glsl] texture sampling offset not yet supported in the GLSL emitter`);
  switch (node2.samplingMode) {
    case "grad": {
      if (!node2.gradNode)
        throw new Error(`[glsl] TextureNode '${id}' in grad mode has no gradNode`);
      const ddx = f.grad(generateExpr$1(ctx, node2.gradNode[0]));
      const ddy = f.grad(generateExpr$1(ctx, node2.gradNode[1]));
      return `textureGrad(${name}, ${uv2}, ${ddx}, ${ddy})`;
    }
    case "bias": {
      if (!node2.biasNode)
        throw new Error(`[glsl] TextureNode '${id}' in bias mode has no biasNode`);
      return implicitSample(ctx, name, uv2, generateExpr$1(ctx, node2.biasNode));
    }
    case "level": {
      if (!node2.levelNode)
        throw new Error(`[glsl] TextureNode '${id}' in level mode has no levelNode`);
      return `textureLod(${name}, ${uv2}, ${generateExpr$1(ctx, node2.levelNode)})`;
    }
    default:
      return implicitSample(ctx, name, uv2);
  }
}
function generateCubeTexture$1(ctx, node2) {
  const binding = node2.bindingNode;
  const id = binding.textureId;
  const name = registerTexture(ctx, binding, ensureSampler(node2));
  if (!node2.directionNode)
    throw new Error(`[glsl] CubeTextureNode '${id}' has no directionNode. Use cube.sample(dir).`);
  const dir = `((${generateExpr$1(ctx, node2.directionNode)}) * vec3(-1.0, 1.0, 1.0))`;
  switch (node2.samplingMode) {
    case "grad": {
      if (!node2.gradNode)
        throw new Error(`[glsl] CubeTextureNode '${id}' in grad mode has no gradNode`);
      const ddx = generateExpr$1(ctx, node2.gradNode[0]);
      const ddy = generateExpr$1(ctx, node2.gradNode[1]);
      return `textureGrad(${name}, ${dir}, ${ddx}, ${ddy})`;
    }
    case "bias": {
      if (!node2.biasNode)
        throw new Error(`[glsl] CubeTextureNode '${id}' in bias mode has no biasNode`);
      return implicitSample(ctx, name, dir, generateExpr$1(ctx, node2.biasNode));
    }
    case "level": {
      if (!node2.levelNode)
        throw new Error(`[glsl] CubeTextureNode '${id}' in level mode has no levelNode`);
      return `textureLod(${name}, ${dir}, ${generateExpr$1(ctx, node2.levelNode)})`;
    }
    default:
      return implicitSample(ctx, name, dir);
  }
}
function generateDepthTexture$1(ctx, node2) {
  const binding = node2.bindingNode;
  const id = binding.textureId;
  const f = textureFlip(ctx, binding);
  if (node2.samplingMode === "load") {
    if (!node2.loadCoords)
      throw new Error(`[glsl] DepthTextureNode '${id}' in load mode has no loadCoords`);
    const name2 = registerTexture(ctx, binding, null);
    const coords = generateExpr$1(ctx, node2.loadCoords);
    const level = node2.loadLevel ? generateExpr$1(ctx, node2.loadLevel) : "0";
    const coordExpr = f.texel(`ivec2(${coords})`, `textureSize(${name2}, ${level}).y`);
    return `texelFetch(${name2}, ${coordExpr}, ${level}).x`;
  }
  const name = registerTexture(ctx, binding, node2.samplerNode);
  const uv2 = f.uv(generateExpr$1(ctx, node2.uvNode));
  if (node2.offsetNode)
    throw new Error(`[glsl] depth-texture sampling offset not yet supported in the GLSL emitter`);
  if (node2.samplingMode === "level") {
    if (!node2.levelNode)
      throw new Error(`[glsl] DepthTextureNode '${id}' in level mode has no levelNode`);
    return `textureLod(${name}, ${uv2}, float(${generateExpr$1(ctx, node2.levelNode)})).x`;
  }
  return `${implicitSample(ctx, name, uv2)}.x`;
}
function generateArrayTexture$1(ctx, node2) {
  const binding = node2.bindingNode;
  const id = binding.textureId;
  const layer = generateExpr$1(ctx, node2.layerNode);
  if (node2.samplingMode === "load") {
    if (!node2.loadCoords)
      throw new Error(`[glsl] ArrayTextureNode '${id}' in load mode has no loadCoords`);
    const name2 = registerTexture(ctx, binding, null);
    const coords = generateExpr$1(ctx, node2.loadCoords);
    const level = node2.loadLevel ? generateExpr$1(ctx, node2.loadLevel) : "0";
    return `texelFetch(${name2}, ivec3(ivec2(${coords}), ${layer}), ${level})`;
  }
  const name = registerTexture(ctx, binding, ensureSampler(node2));
  if (!node2.uvNode)
    throw new Error(`[glsl] ArrayTextureNode '${id}' has no uvNode. Use array.sample(uv).`);
  const uv2 = generateExpr$1(ctx, node2.uvNode);
  if (node2.offsetNode)
    throw new Error(`[glsl] array texture sampling offset not yet supported in the GLSL emitter`);
  const coord = `vec3(${uv2}, float(${layer}))`;
  switch (node2.samplingMode) {
    case "grad": {
      if (!node2.gradNode)
        throw new Error(`[glsl] ArrayTextureNode '${id}' in grad mode has no gradNode`);
      const ddx = generateExpr$1(ctx, node2.gradNode[0]);
      const ddy = generateExpr$1(ctx, node2.gradNode[1]);
      return `textureGrad(${name}, ${coord}, ${ddx}, ${ddy})`;
    }
    case "bias": {
      if (!node2.biasNode)
        throw new Error(`[glsl] ArrayTextureNode '${id}' in bias mode has no biasNode`);
      return implicitSample(ctx, name, coord, generateExpr$1(ctx, node2.biasNode));
    }
    case "level": {
      if (!node2.levelNode)
        throw new Error(`[glsl] ArrayTextureNode '${id}' in level mode has no levelNode`);
      return `textureLod(${name}, ${coord}, ${generateExpr$1(ctx, node2.levelNode)})`;
    }
    default:
      return implicitSample(ctx, name, coord);
  }
}
function emitGlslStructs(ctx) {
  const lines2 = [];
  for (const [, def] of ctx.structDefs) {
    lines2.push(`struct ${def.wgslType} {`);
    for (const member of def.members) {
      lines2.push(`    ${glslLocalDecl(member.type, member.name)};`);
    }
    lines2.push(`};`);
    lines2.push("");
  }
  return lines2.length > 0 ? lines2.join("\n") : "";
}
function emitGlslUniformBlocks(ctx) {
  const groups = /* @__PURE__ */ new Map();
  for (const [, { node: node2, group }] of ctx.uniforms) {
    let entry = groups.get(group.name);
    if (!entry) {
      entry = { group, uniforms: [] };
      groups.set(group.name, entry);
    }
    entry.uniforms.push(node2);
  }
  const sorted = [...groups.values()].sort((a, b) => a.group.order - b.group.order);
  const lines2 = [];
  const uniformBlocks = [];
  sorted.forEach((entry, groupIndex) => {
    if (entry.uniforms.length === 0)
      return;
    const groupName = entry.group.name;
    lines2.push(`layout(std140) uniform Uniforms_${groupName} {`);
    const members = [];
    let offset2 = 0;
    let structAlign = 4;
    const orderedUniforms = entry.group.shared ? [...entry.uniforms].sort((a, b) => a.id - b.id) : entry.uniforms;
    for (const u of orderedUniforms) {
      const align = layoutAlignOf(u.type, "std140");
      const size3 = layoutSizeOf(u.type, "std140");
      offset2 = Math.ceil(offset2 / align) * align;
      lines2.push(`    ${glslLocalDecl(u.type, u.name)};`);
      members.push({ uniformId: u.name, schema: u.type, offset: offset2, size: size3, node: u });
      offset2 += size3;
      structAlign = Math.max(structAlign, align);
    }
    lines2.push(`} uniforms_${groupName};`);
    lines2.push("");
    const totalBytes = Math.ceil(offset2 / structAlign) * structAlign;
    uniformBlocks.push({
      groupName,
      groupIndex,
      binding: 0,
      shared: entry.group.shared,
      members,
      totalBytes,
      group: entry.group
    });
  });
  return { glsl: lines2.join("\n"), uniformBlocks };
}
function emitGlslTextures(ctx) {
  const groups = /* @__PURE__ */ new Map();
  for (const [, binding] of ctx.textures) {
    let entry = groups.get(binding.group.name);
    if (!entry) {
      entry = { group: binding.group, textures: [] };
      groups.set(binding.group.name, entry);
    }
    entry.textures.push(binding);
  }
  const sortedGroups = [...groups.values()].sort((a, b) => a.group.order - b.group.order);
  const lines2 = [];
  const textures = [];
  const samplers = [];
  const samplerTypes = /* @__PURE__ */ new Set();
  let unit = 0;
  sortedGroups.forEach((entry, groupIndex) => {
    for (const binding of entry.textures) {
      const id = binding.textureId;
      const name = samplerUniformName$1(id);
      const isComparison = Boolean(ctx.textureSamplers.get(id)?.compare);
      const samplerType = glslSamplerType(binding.type, isComparison);
      samplerTypes.add(samplerType);
      lines2.push(`uniform ${samplerType} ${name};`);
      if (ctx.flipYTextures.has(id))
        lines2.push(`uniform bool ${flipUniformName$1(id)};`);
      textures.push({
        textureId: id,
        // The declared combined-sampler type — the GLSL analogue of WGSL's texture var type.
        type: samplerType,
        group: groupIndex,
        binding: unit,
        node: binding
      });
      const samplerNode = ctx.textureSamplers.get(id);
      if (samplerNode) {
        samplers.push({
          samplerId: `${id}_sampler`,
          type: samplerNode.compare ? "sampler_comparison" : "sampler",
          group: groupIndex,
          binding: unit,
          samplerNode
        });
      }
      unit++;
    }
  });
  const precisionDefaults = [...samplerTypes].map((t) => `precision highp ${t};`);
  const flipHelperDefs = {
    _flipY2f: "vec2 _flipY2f(bool f, vec2 uv) { return f ? vec2(uv.x, 1.0 - uv.y) : uv; }",
    // uv → 1 - v
    _flipY2i: "ivec2 _flipY2i(bool f, ivec2 c, int h) { return f ? ivec2(c.x, h - c.y - 1) : c; }",
    // texel → h-y-1
    _flipYd: "vec2 _flipYd(bool f, vec2 g) { return f ? vec2(g.x, -g.y) : g; }"
    // grad Y sign under flip
  };
  const flipHelpers = ["_flipY2f", "_flipY2i", "_flipYd"].filter((fn) => ctx.flipHelperFns.has(fn)).map((fn) => flipHelperDefs[fn]);
  return { glsl: [...precisionDefaults, ...lines2, ...flipHelpers].join("\n"), textures, samplers };
}
function generateStmt$1(ctx, rawNode) {
  const node2 = rawNode;
  const ind = "    ".repeat(ctx.indentLevel);
  switch (node2.kind) {
    case NodeKind.Let: {
      const init = generateExpr$1(ctx, node2.init);
      ctx.code.push(`${ind}${glslLocalDecl(node2.type, node2.varName)} = ${init};`);
      ctx.nodeVars.set(node2.id, node2.varName);
      break;
    }
    case NodeKind.Var: {
      const init = generateExpr$1(ctx, node2.init);
      ctx.code.push(`${ind}${glslLocalDecl(node2.type, node2.varName)} = ${init};`);
      ctx.nodeVars.set(node2.id, node2.varName);
      break;
    }
    case NodeKind.Assign: {
      const target = generateExpr$1(ctx, node2.target);
      const value = generateExpr$1(ctx, node2.value);
      ctx.code.push(`${ind}${target} = ${value};`);
      break;
    }
    case NodeKind.If:
      generateIfStmt$1(ctx, node2);
      break;
    case NodeKind.Loop:
      generateLoopStmt$1(ctx, node2);
      break;
    case NodeKind.Break:
      ctx.code.push(`${ind}break;`);
      break;
    case NodeKind.Continue:
      ctx.code.push(`${ind}continue;`);
      break;
    case NodeKind.Discard:
      if (ctx.stage !== "fragment") {
        throw new Error(`[glsl] discard is only valid in the fragment stage, but was used in the ${ctx.stage} stage`);
      }
      ctx.code.push(`${ind}discard;`);
      break;
    case NodeKind.Return: {
      if (node2.value.type.wgslType === "void") {
        ctx.code.push(`${ind}return;`);
      } else {
        ctx.code.push(`${ind}return ${generateExpr$1(ctx, node2.value)};`);
      }
      break;
    }
    case NodeKind.Stack:
      for (const child of node2.body)
        generateStmt$1(ctx, child);
      break;
    default: {
      const expr = generateExpr$1(ctx, node2);
      const hoisted = ctx.nodeVars.get(node2.id);
      if (expr && !expr.startsWith("/*") && expr !== hoisted) {
        ctx.code.push(`${ind}${expr};`);
      }
    }
  }
}
function generateIfStmt$1(ctx, node2) {
  const ind = "    ".repeat(ctx.indentLevel);
  const cond = generateExpr$1(ctx, node2.condition);
  ctx.code.push(`${ind}if (${cond}) {`);
  ctx.indentLevel++;
  for (const child of node2.thenBody.body)
    generateStmt$1(ctx, child);
  ctx.indentLevel--;
  for (const branch of node2.elseIfBranches) {
    const branchCond = generateExpr$1(ctx, branch.condition);
    ctx.code.push(`${ind}} else if (${branchCond}) {`);
    ctx.indentLevel++;
    for (const child of branch.body.body)
      generateStmt$1(ctx, child);
    ctx.indentLevel--;
  }
  if (node2.elseBody && node2.elseBody.body.length > 0) {
    ctx.code.push(`${ind}} else {`);
    ctx.indentLevel++;
    for (const child of node2.elseBody.body)
      generateStmt$1(ctx, child);
    ctx.indentLevel--;
  }
  ctx.code.push(`${ind}}`);
}
function generateLoopStmt$1(ctx, node2) {
  const { config, loopVar, body } = node2;
  const depth = ctx.indentLevel - 1;
  const varName = `i_${depth}_${ctx.varCounter++}`;
  ctx.nodeVars.set(loopVar.id, varName);
  let loopHeader;
  if (typeof config === "number") {
    loopHeader = `for (int ${varName} = 0; ${varName} < ${config}; ${varName}++)`;
  } else if (isNode(config) && (config.kind === NodeKind.Literal || config.kind === NodeKind.Uniform)) {
    const endExpr = generateExpr$1(ctx, config);
    loopHeader = `for (int ${varName} = 0; ${varName} < ${endExpr}; ${varName}++)`;
  } else if (isNode(config)) {
    loopHeader = `while (${generateExpr$1(ctx, config)})`;
  } else if (typeof config === "object" && config !== null) {
    const cfg = config;
    const typeDesc = cfg.type ?? i32$1;
    const typeStr = glslType(typeDesc);
    const getExpr = (v) => {
      if (v === void 0)
        return void 0;
      if (typeof v === "number")
        return glslLiteral(typeDesc.wgslType, v);
      return generateExpr$1(ctx, v);
    };
    const startExpr = getExpr(cfg.start) ?? "0";
    const endExpr = getExpr(cfg.end) ?? "0";
    const condition = cfg.condition ?? "<";
    loopHeader = `for (${typeStr} ${varName} = ${startExpr}; ${varName} ${condition} ${endExpr}; ${varName}++)`;
  } else {
    loopHeader = `/* unknown loop range type */`;
  }
  const ind = "    ".repeat(ctx.indentLevel);
  ctx.code.push(`${ind}${loopHeader} {`);
  ctx.indentLevel++;
  for (const stmt of body.body)
    generateStmt$1(ctx, stmt);
  ctx.indentLevel--;
  ctx.code.push(`${ind}}`);
}
function emitGlslModuleScopeVars(ctx) {
  const lines2 = [];
  for (const [, node2] of ctx.privateVars) {
    if (node2.init) {
      lines2.push(`${glslType(node2.type)} ${node2.varName} = ${glslModuleScopeInitExpr(node2.init)};`);
    } else {
      lines2.push(`${glslType(node2.type)} ${node2.varName};`);
    }
  }
  return lines2.length > 0 ? lines2.join("\n") + "\n" : "";
}
function glslModuleScopeInitExpr(rawNode) {
  const node2 = rawNode;
  if (node2.kind === NodeKind.Literal) {
    return glslLiteral(node2.type.wgslType, node2.value);
  }
  if (node2.kind === NodeKind.Construct) {
    const args = node2.args.map((a) => glslModuleScopeInitExpr(a));
    return `${glslType(node2.type)}(${args.join(", ")})`;
  }
  if (node2.kind === NodeKind.BinaryOp) {
    return `(${glslModuleScopeInitExpr(node2.left)} ${node2.op} ${glslModuleScopeInitExpr(node2.right)})`;
  }
  if (node2.kind === NodeKind.Call) {
    const args = node2.args.map((a) => glslModuleScopeInitExpr(a));
    return `${node2.fn}(${args.join(", ")})`;
  }
  throw new Error(`[glsl] module-scope variable initializer must be a const-expression (literal / constructor / const-evaluable builtin); got ${node2.constructor.name}`);
}
function emitGlslRawFunctions(ctx, allow) {
  const lines2 = [];
  const emitted = /* @__PURE__ */ new Set();
  const emitOne = (fn) => {
    if (!fn.glslCode) {
      throw new Error(`[glsl] this wgslFn/glslFn has no \`glsl\` variant; add one to run on the WebGL backend`);
    }
    if (emitted.has(fn.glslCode))
      return;
    lines2.push(fn.glslCode.trim());
    lines2.push("");
    emitted.add(fn.glslCode);
  };
  for (const [, fn] of ctx.rawFnDefs) {
    if (allow && !allow.has(fn))
      continue;
    for (const inc of fn.includes) {
      if (inc.kind === NodeKind.WgslFunction)
        emitOne(inc);
    }
    emitOne(fn);
  }
  return lines2.join("\n");
}
function tracedFnCallees(traced) {
  const callees = [];
  const seen2 = /* @__PURE__ */ new Set();
  const walk2 = (rawNode) => {
    const node2 = rawNode;
    if (seen2.has(node2.id))
      return;
    seen2.add(node2.id);
    if (node2.kind === NodeKind.Call) {
      const fnNode = node2.fnNode;
      if (fnNode)
        callees.push(fnNode.fnName);
    }
    for (const child of getChildren(node2))
      walk2(child);
  };
  walk2(traced.body);
  walk2(traced.output);
  return callees;
}
function collectStageFns(ctx, roots) {
  const dsl = /* @__PURE__ */ new Set();
  const raw = /* @__PURE__ */ new Set();
  const seen2 = /* @__PURE__ */ new Set();
  const visitRaw = (fn) => {
    if (raw.has(fn))
      return;
    raw.add(fn);
    for (const inc of fn.includes)
      visitRaw(inc);
  };
  const walk2 = (rawNode) => {
    if (!rawNode)
      return;
    const node2 = rawNode;
    if (seen2.has(node2.id))
      return;
    seen2.add(node2.id);
    if (node2.kind === NodeKind.Varying)
      return;
    if (node2.kind === NodeKind.Call) {
      const call = node2;
      if (call.fnNode && !dsl.has(call.fnNode.fnName)) {
        dsl.add(call.fnNode.fnName);
        const traced = ctx.fnDefs.get(call.fnNode.fnName)?.traced ?? call.fnNode.trace();
        walk2(traced.body);
        walk2(traced.output);
      }
      if (call.wgslFnNode)
        visitRaw(call.wgslFnNode);
    }
    for (const child of getChildren(node2))
      walk2(child);
  };
  for (const root of roots)
    walk2(root);
  return { dsl, raw };
}
function emitGlslDslFunctions(ctx, allow) {
  const lines2 = [];
  const orderedNames = [];
  const done = /* @__PURE__ */ new Set();
  const visiting = /* @__PURE__ */ new Set();
  const visit = (name) => {
    if (done.has(name) || visiting.has(name))
      return;
    visiting.add(name);
    const entry = ctx.fnDefs.get(name);
    if (entry) {
      for (const callee of tracedFnCallees(entry.traced))
        visit(callee);
    }
    visiting.delete(name);
    done.add(name);
    orderedNames.push(name);
  };
  for (const name of ctx.fnDefs.keys()) {
    if (allow && !allow.has(name))
      continue;
    visit(name);
  }
  for (const name of orderedNames) {
    const entry = ctx.fnDefs.get(name);
    if (!entry)
      continue;
    const { fn, traced } = entry;
    const params = traced.params.map((p, i) => {
      const pName = p.paramName ?? `p${i}`;
      return `${glslType(p.type)} ${pName}`;
    }).join(", ");
    const fnCtx = {
      ...ctx,
      attributes: /* @__PURE__ */ new Map(),
      varyings: /* @__PURE__ */ new Map(),
      builtins: ctx.builtins,
      nodeVars: /* @__PURE__ */ new Map(),
      varCounter: 0,
      indentLevel: 1,
      code: [],
      hoistBuffer: [],
      hoistedIds: /* @__PURE__ */ new Set(),
      paramIds: /* @__PURE__ */ new Set()
    };
    for (const p of traced.params) {
      fnCtx.nodeVars.set(p.id, p.paramName ?? `p${p.paramIndex}`);
      fnCtx.paramIds.add(p.id);
    }
    for (const stmt of traced.body.body)
      generateStmt$1(fnCtx, stmt);
    const retType = fn.type.wgslType === "void" ? "void" : glslType(fn.type);
    const retExpr = fn.type.wgslType !== "void" ? generateExpr$1(fnCtx, traced.output) : null;
    lines2.push(`${retType} ${glslFnName(name)}(${params}) {`);
    lines2.push(...fnCtx.hoistBuffer);
    lines2.push(...fnCtx.code);
    if (retExpr !== null)
      lines2.push(`    return ${retExpr};`);
    lines2.push(`}`);
    lines2.push("");
  }
  return lines2.join("\n");
}
function collectGlslVaryings(roots, ctx) {
  const visited = /* @__PURE__ */ new Set();
  function visit(rawNode) {
    const node2 = rawNode;
    if (visited.has(node2.id))
      return;
    visited.add(node2.id);
    if (node2.kind === NodeKind.Varying) {
      const name = node2.name ?? `v_${node2.id}`;
      if (!ctx.varyings.has(name)) {
        const sourceExpr = generateExpr$1(ctx, node2.node.node);
        ctx.varyings.set(name, { node: node2, vertexExpr: sourceExpr });
      }
    }
    for (const child of getChildren(node2))
      visit(child);
  }
  for (const root of roots)
    visit(root);
}
function generateGlslVertexShader(slots, ctx) {
  const lines2 = [];
  const clipExpr = generateExpr$1(ctx, slots.vertex);
  const renderAttributes = distinctAttributes(ctx);
  for (const attr of renderAttributes) {
    lines2.push(`layout(location = ${attr.location}) in ${glslType(attr.type)} ${attr.shaderName};`);
  }
  if (renderAttributes.length > 0)
    lines2.push("");
  for (const [name, { node: node2 }] of ctx.varyings) {
    lines2.push(`${glslVaryingQualifier(node2)}out ${glslType(node2.type)} ${name};`);
  }
  if (ctx.varyings.size > 0)
    lines2.push("");
  if (ctx.builtins.has("instance_index")) {
    lines2.push("uniform highp uint u_drawBase;");
    lines2.push("");
  }
  lines2.push("void main() {");
  lines2.push(...ctx.hoistBuffer);
  lines2.push(...ctx.code);
  for (const [name, { vertexExpr }] of ctx.varyings) {
    lines2.push(`    ${name} = ${vertexExpr};`);
  }
  lines2.push(`    gl_Position = ${clipExpr};`);
  lines2.push("}");
  return lines2.join("\n");
}
var FRAGMENT_ONLY_DERIVATIVES = /* @__PURE__ */ new Set([
  "dpdx",
  "dpdy",
  "fwidth",
  "dpdxCoarse",
  "dpdyCoarse",
  "fwidthCoarse",
  "dpdxFine",
  "dpdyFine",
  "fwidthFine"
]);
var IMPLICIT_LOD_TEXTURE_FNS = /* @__PURE__ */ new Set([
  "textureSample",
  "textureSampleBias",
  "textureSampleCompare",
  "textureGather",
  "textureGatherCompare"
]);
function validateTransformFeedbackBody(roots) {
  const seen2 = /* @__PURE__ */ new Set();
  const walk2 = (rawNode) => {
    const node2 = rawNode;
    if (seen2.has(node2.id))
      return;
    seen2.add(node2.id);
    switch (node2.kind) {
      case NodeKind.Discard:
        throw new Error(`[transformFeedback] 'discard' is a fragment-only op and can't be used in a transform-feedback kernel.`);
      case NodeKind.Storage:
        throw new Error(`[transformFeedback] storage() buffers are not part of the transform-feedback DSL; use named attribute inputs / captured-varying outputs (or a WebGPU compute() for scatter/atomics).`);
      case NodeKind.StorageTextureBinding:
        throw new Error(`[transformFeedback] storage textures are not supported in a transform-feedback kernel.`);
      case NodeKind.WorkgroupVar:
        throw new Error(`[transformFeedback] workgroup variables are compute-only and can't be used in a transform-feedback kernel.`);
      case NodeKind.Call: {
        const call = node2;
        if (FRAGMENT_ONLY_DERIVATIVES.has(call.fn)) {
          throw new Error(`[transformFeedback] '${call.fn}' is a fragment-only derivative and can't be used in a transform-feedback kernel.`);
        }
        if (IMPLICIT_LOD_TEXTURE_FNS.has(call.fn)) {
          throw new Error(`[transformFeedback] '${call.fn}' uses implicit-LOD sampling (screen-space derivatives), which is undefined in a transform-feedback vertex kernel; use textureLoad() or textureSampleLevel() with an explicit lod.`);
        }
        if (call.fn === "workgroupBarrier" || call.fn === "storageBarrier" || call.fn === "textureBarrier") {
          throw new Error(`[transformFeedback] '${call.fn}()' is compute-only and can't be used in a transform-feedback kernel.`);
        }
        if (call.fn.startsWith("atomic")) {
          throw new Error(`[transformFeedback] atomics ('${call.fn}') are not part of the transform-feedback DSL; use a WebGPU compute().`);
        }
        break;
      }
    }
    for (const child of getChildren(node2))
      walk2(child);
  };
  for (const root of roots)
    walk2(root);
}
function generateGlslTransformFeedbackShader(ctx, body, outputs) {
  if (ctx.stage !== "vertex") {
    throw new Error(`[transformFeedback] the kernel body must be emitted in the vertex stage (got '${ctx.stage}').`);
  }
  validateTransformFeedbackBody([body, ...outputs.map((o) => o.expr)]);
  for (const stmt of body.body)
    generateStmt$1(ctx, stmt);
  const outputMeta = outputs.map((o) => {
    const type = validateTransformFeedbackOutputType(o.name, o.expr.type);
    return { name: o.name, varyingName: `v_${o.name}`, type, expr: generateExpr$1(ctx, o.expr) };
  });
  const lines2 = [];
  const attributeList = distinctAttributes(ctx);
  for (const attr of attributeList) {
    lines2.push(`layout(location = ${attr.location}) in ${glslType(attr.type)} ${attr.shaderName};`);
  }
  if (attributeList.length > 0)
    lines2.push("");
  for (const out of outputMeta) {
    const scalarKind = glslScalarKind(out.type);
    const flat = scalarKind === "i32" || scalarKind === "u32" ? "flat " : "";
    lines2.push(`${flat}out ${glslType(out.type)} ${out.varyingName};`);
  }
  if (outputMeta.length > 0)
    lines2.push("");
  if (ctx.builtins.has("instance_index")) {
    lines2.push("uniform highp uint u_drawBase;");
    lines2.push("");
  }
  lines2.push("void main() {");
  lines2.push(...ctx.hoistBuffer);
  lines2.push(...ctx.code);
  for (const out of outputMeta) {
    lines2.push(`    ${out.varyingName} = ${out.expr};`);
  }
  lines2.push("    gl_Position = vec4(0.0);");
  lines2.push("}");
  return {
    main: lines2.join("\n"),
    attributes: attributeList.map((a) => ({ shaderName: a.shaderName, type: a.type, location: a.location })),
    outputs: outputMeta
  };
}
function validateTransformFeedbackOutputType(name, type) {
  if (isStructDesc(type)) {
    throw new Error(`[transformFeedback] output '${name}' is a struct, which is not supported (v1); return the fields as separate scalar/vec2/vec4 outputs.`);
  }
  const wgsl = type.wgslType;
  if (wgsl === "vec3f" || wgsl === "vec3i" || wgsl === "vec3u") {
    throw new Error(`[transformFeedback] output '${name}' is a vec3 (${wgsl}), which does not round-trip cleanly through transform feedback (v1); use vec4f.`);
  }
  glslType(type);
  return type;
}
function generateGlslFragmentShader(fragmentNode, ctx, varyings, depthNode = null) {
  const lines2 = [];
  const hasColor = fragmentNode != null;
  const hasDepth = depthNode != null;
  for (const [name, data] of varyings) {
    if (!ctx.varyings.has(name))
      ctx.varyings.set(name, data);
  }
  const mrtNode = hasColor && fragmentNode.kind === NodeKind.MRT ? fragmentNode : null;
  let mrtOutputs = null;
  let colorExpr = "";
  if (mrtNode) {
    mrtOutputs = [];
    if (mrtNode.members.length > 0) {
      for (let i = 0; i < mrtNode.members.length; i++) {
        const member = mrtNode.members[i];
        if (!member)
          continue;
        const name = mrtNode._resolvedNames[i] || `output_${i}`;
        mrtOutputs.push({
          name: glslOutputName(name),
          location: i,
          expr: generateExpr$1(ctx, member),
          type: glslType(member.type)
        });
      }
    } else {
      let loc = 0;
      for (const name in mrtNode.outputNodes) {
        const member = mrtNode.outputNodes[name];
        mrtOutputs.push({
          name: glslOutputName(name),
          location: loc,
          expr: generateExpr$1(ctx, member),
          type: glslType(member.type)
        });
        loc++;
      }
    }
  } else if (hasColor) {
    colorExpr = generateExpr$1(ctx, fragmentNode);
  }
  const depthExpr = hasDepth ? generateExpr$1(ctx, depthNode) : "";
  for (const [name, { node: node2 }] of ctx.varyings) {
    lines2.push(`${glslVaryingQualifier(node2)}in ${glslType(node2.type)} ${name};`);
  }
  if (ctx.varyings.size > 0)
    lines2.push("");
  if (mrtOutputs) {
    for (const { name, location, type } of mrtOutputs) {
      lines2.push(`layout(location = ${location}) out ${type} ${name};`);
    }
    lines2.push("");
  } else if (hasColor) {
    lines2.push("layout(location = 0) out vec4 fragColor;");
    lines2.push("");
  }
  if (ctx.builtins.has("position")) {
    lines2.push("uniform highp float u_fragCoordFlipHeight;");
    lines2.push("");
  }
  lines2.push("void main() {");
  lines2.push(...ctx.hoistBuffer);
  lines2.push(...ctx.code);
  if (mrtOutputs) {
    for (const { name, expr } of mrtOutputs) {
      lines2.push(`    ${name} = ${expr};`);
    }
  } else if (hasColor) {
    lines2.push(`    fragColor = ${colorExpr};`);
  }
  if (hasDepth) {
    lines2.push(`    gl_FragDepth = ${depthExpr};`);
  }
  lines2.push("}");
  return lines2.join("\n");
}
function constLiteral(type, value) {
  if (typeof value === "string")
    return value;
  if (typeof value === "number") {
    switch (type) {
      case "f32":
        return Number.isInteger(value) ? `${value}.0` : `${value}`;
      case "f16":
        return Number.isInteger(value) ? `${value}.0h` : `${value}h`;
      case "i32":
        return `${Math.trunc(value)}i`;
      case "u32":
        return `${Math.trunc(value)}u`;
      case "bool":
        return value !== 0 ? "true" : "false";
      default:
        return `${value}`;
    }
  }
  const components = value.map((v) => {
    if (type.startsWith("vec") && type.endsWith("f"))
      return Number.isInteger(v) ? `${v}.0` : `${v}`;
    if (type.startsWith("vec") && type.endsWith("h"))
      return Number.isInteger(v) ? `${v}.0h` : `${v}h`;
    if (type.startsWith("vec") && type.endsWith("i"))
      return `${Math.trunc(v)}i`;
    if (type.startsWith("vec") && type.endsWith("u"))
      return `${Math.trunc(v)}u`;
    if (type === "vec2<bool>" || type === "vec3<bool>" || type === "vec4<bool>")
      return v !== 0 ? "true" : "false";
    if (type.startsWith("mat") && type.endsWith("h"))
      return Number.isInteger(v) ? `${v}.0h` : `${v}h`;
    if (type.startsWith("mat"))
      return Number.isInteger(v) ? `${v}.0` : `${v}`;
    return `${v}`;
  });
  if (components.length === 0)
    return `${type}()`;
  return `${type}(${components.join(", ")})`;
}
function emptyDiscovery() {
  return {
    nodeIdToUsages: /* @__PURE__ */ new Map(),
    mutatedNodes: /* @__PURE__ */ new Set(),
    fnDefs: /* @__PURE__ */ new Map(),
    wgslFnDefs: /* @__PURE__ */ new Map(),
    structDefs: /* @__PURE__ */ new Map(),
    storageNames: /* @__PURE__ */ new Map(),
    textures: /* @__PURE__ */ new Map(),
    storageTextures: /* @__PURE__ */ new Map(),
    samplers: /* @__PURE__ */ new Map(),
    uniforms: /* @__PURE__ */ new Map(),
    storages: /* @__PURE__ */ new Map(),
    privateVars: /* @__PURE__ */ new Map(),
    workgroupVars: /* @__PURE__ */ new Map(),
    nodeIdToNode: /* @__PURE__ */ new Map(),
    updateBeforeNodes: [],
    updateAfterNodes: [],
    updateNodes: []
  };
}
function createContext$1(stage, isRender, discovery) {
  return {
    stage,
    isRender,
    // Discovered facts — referenced directly (no throwaway empty maps).
    uniforms: discovery.uniforms,
    storages: discovery.storages,
    storageNames: discovery.storageNames,
    textures: discovery.textures,
    storageTextures: discovery.storageTextures,
    samplers: discovery.samplers,
    privateVars: discovery.privateVars,
    workgroupVars: discovery.workgroupVars,
    structDefs: discovery.structDefs,
    usageCount: discovery.nodeIdToUsages,
    mutatedNodes: discovery.mutatedNodes,
    fnDefs: discovery.fnDefs,
    wgslFnDefs: discovery.wgslFnDefs,
    // Per-stage emission scratch — fresh each call.
    attributes: /* @__PURE__ */ new Map(),
    attrCounter: 0,
    varyings: /* @__PURE__ */ new Map(),
    builtins: /* @__PURE__ */ new Set(),
    structs: /* @__PURE__ */ new Map(),
    nodeVars: /* @__PURE__ */ new Map(),
    varCounter: 0,
    indentLevel: 1,
    code: [],
    graphNodes: /* @__PURE__ */ new Map(),
    graphEdges: /* @__PURE__ */ new Map(),
    graphInfo: /* @__PURE__ */ new Map()
  };
}
function collectVaryings(roots, ctx) {
  const visited = /* @__PURE__ */ new Set();
  function visit(rawNode) {
    const node2 = rawNode;
    if (visited.has(node2.id))
      return;
    visited.add(node2.id);
    if (node2.kind === NodeKind.Varying) {
      const name = node2.name ?? `v_${node2.id}`;
      if (!ctx.varyings.has(name)) {
        const sourceNode = node2.node.node;
        const sourceExpr = generateExpr(ctx, sourceNode);
        ctx.varyings.set(name, { node: node2, vertexExpr: sourceExpr });
      }
    }
    for (const child of getChildren(node2)) {
      visit(child);
    }
  }
  for (const root of roots) {
    visit(root);
  }
}
function generateExpr(ctx, rawNode) {
  const node2 = rawNode;
  ctx.graphNodes.set(node2.id, node2);
  if (ctx.nodeVars.has(node2.id)) {
    return ctx.nodeVars.get(node2.id);
  }
  let expr;
  if (node2.kind === NodeKind.Literal) {
    expr = constLiteral(node2.type.wgslType, node2.value);
  } else if (node2.kind === NodeKind.Uniform) {
    expr = generateUniform(ctx, node2);
  } else if (node2.kind === NodeKind.Attribute) {
    expr = generateAttribute(ctx, node2);
  } else if (node2.kind === NodeKind.Storage) {
    expr = generateStorage(ctx, node2);
  } else if (node2.kind === NodeKind.Pass) {
    const textureNode = node2.scope === "fragment" ? node2.getTextureNode() : node2.getLinearDepthNode();
    expr = generateExpr(ctx, textureNode);
  } else if (node2.kind === NodeKind.TextureBinding) {
    expr = generateTextureBinding(ctx, node2);
  } else if (node2.kind === NodeKind.StorageTextureBinding) {
    expr = generateStorageTextureBinding(ctx, node2);
  } else if (node2.kind === NodeKind.Texture) {
    expr = generateTexture(ctx, node2);
  } else if (node2.kind === NodeKind.CubeTexture) {
    expr = generateCubeTexture(ctx, node2);
  } else if (node2.kind === NodeKind.DepthTexture) {
    expr = generateDepthTexture(ctx, node2);
  } else if (node2.kind === NodeKind.ArrayTexture) {
    expr = generateArrayTexture(ctx, node2);
  } else if (node2.kind === NodeKind.Sampler) {
    expr = generateSampler(ctx, node2);
  } else if (node2.kind === NodeKind.Varying) {
    expr = generateVarying(ctx, node2);
  } else if (node2.kind === NodeKind.BinaryOp) {
    const left = generateExpr(ctx, node2.left);
    const right = generateExpr(ctx, node2.right);
    expr = `(${left} ${node2.op} ${right})`;
  } else if (node2.kind === NodeKind.Call) {
    expr = generateCall(ctx, node2);
  } else if (node2.kind === NodeKind.Array) {
    const args = node2.elements.map((e) => generateExpr(ctx, e));
    expr = `array<${node2.type.element.wgslType}, ${node2.elements.length}>(${args.join(", ")})`;
  } else if (node2.kind === NodeKind.Construct) {
    const args = node2.args.map((a) => generateExpr(ctx, a));
    expr = `${node2.type.wgslType}(${args.join(", ")})`;
  } else if (node2.kind === NodeKind.Field) {
    const obj = generateExpr(ctx, node2.object);
    expr = `${obj}.${node2.fieldName}`;
  } else if (node2.kind === NodeKind.Index) {
    const arr = generateExpr(ctx, node2.array);
    const idx = generateExpr(ctx, node2.index);
    expr = `${arr}[${idx}]`;
  } else if (node2.kind === NodeKind.Builtin) {
    expr = generateBuiltin(ctx, node2);
  } else if (node2.kind === NodeKind.ComputeIndex) {
    expr = "computeIndex";
  } else if (node2.kind === NodeKind.Conditional) {
    const cond = generateExpr(ctx, node2.condition);
    const t = generateExpr(ctx, node2.ifTrue);
    const f = node2.ifFalse ? generateExpr(ctx, node2.ifFalse) : `${node2.type.wgslType}()`;
    expr = `select(${f}, ${t}, ${cond})`;
  } else if (node2.kind === NodeKind.Wgsl) {
    if (node2.wgsl === void 0) {
      throw new Error(`[wgsl] this inline node has only a GLSL variant (glsl\`\`); add a WGSL source to run on the WebGPU backend`);
    }
    let wgsl = node2.wgsl;
    for (let i = 0; i < node2.deps.length; i++) {
      const depExpr = generateExpr(ctx, node2.deps[i]);
      wgsl = wgsl.replace(new RegExp(`\\$${i}`, "g"), depExpr);
    }
    expr = wgsl;
  } else if (node2.kind === NodeKind.Let) {
    if (!ctx.nodeVars.has(node2.id)) {
      const init = generateExpr(ctx, node2.init);
      ctx.code.push(`    let ${node2.varName} = ${init};`);
      ctx.nodeVars.set(node2.id, node2.varName);
    }
    expr = node2.varName;
  } else if (node2.kind === NodeKind.Var) {
    if (!ctx.nodeVars.has(node2.id)) {
      const init = generateExpr(ctx, node2.init);
      ctx.code.push(`    var ${node2.varName} = ${init};`);
      ctx.nodeVars.set(node2.id, node2.varName);
    }
    expr = node2.varName;
  } else if (node2.kind === NodeKind.PrivateVar) {
    ctx.nodeVars.set(node2.id, node2.varName);
    expr = node2.varName;
  } else if (node2.kind === NodeKind.WorkgroupVar) {
    if (ctx.stage !== "compute") {
      throw new Error(`[builder] WorkgroupVarNode '${node2.varName}' can only be used in compute shaders, but was used in ${ctx.stage} stage.`);
    }
    ctx.nodeVars.set(node2.id, node2.varName);
    expr = node2.varName;
  } else if (node2.kind === NodeKind.Parameter) {
    expr = node2.paramName ?? `p${node2.paramIndex}`;
  } else if (node2.kind === NodeKind.Inspector) {
    expr = generateExpr(ctx, node2.wrappedNode);
  } else if (node2.kind === NodeKind.OutputStruct || node2.kind === NodeKind.MRT) {
    expr = `/* OutputStruct */`;
  } else {
    console.warn(`[builder] Unknown node kind for expr: ${node2.constructor.name}`, node2);
    expr = `/* unknown: ${node2.constructor.name} */`;
  }
  const usage = ctx.usageCount.get(node2.id) ?? 1;
  if (usage > 1 && !ctx.nodeVars.has(node2.id) && !isTrivialExpr(node2) && !isNonCopyable(node2)) {
    const varName = `_v${ctx.varCounter++}`;
    const keyword = ctx.mutatedNodes.has(node2.id) ? "var" : "let";
    ctx.code.push(`    ${keyword} ${varName} = ${expr};`);
    ctx.nodeVars.set(node2.id, varName);
    const info = ctx.graphInfo.get(node2.id);
    if (info) {
      info.cseVar = varName;
    }
    return varName;
  }
  return expr;
}
function containsAtomics(desc) {
  if (isAtomicDesc(desc))
    return true;
  if (isStructDesc(desc)) {
    for (const fieldDesc of Object.values(desc.fields)) {
      if (containsAtomics(fieldDesc))
        return true;
    }
  }
  if (isArrayDesc(desc) || isSizedArrayDesc(desc)) {
    return containsAtomics(desc.element);
  }
  return false;
}
function isTrivialExpr(node2) {
  return node2.kind === NodeKind.Literal || node2.kind === NodeKind.Let || node2.kind === NodeKind.Var || node2.kind === NodeKind.PrivateVar || node2.kind === NodeKind.WorkgroupVar || node2.kind === NodeKind.Parameter || node2.kind === NodeKind.Builtin || node2.kind === NodeKind.Field || // binding references are global names
  node2.kind === NodeKind.Storage || node2.kind === NodeKind.Uniform || node2.kind === NodeKind.TextureBinding || node2.kind === NodeKind.Sampler || node2.kind === NodeKind.Attribute;
}
function isNonCopyable(node2) {
  if (containsAtomics(node2.type))
    return true;
  if (isStorageElementAccess(node2))
    return true;
  return false;
}
function isStorageElementAccess(rawNode) {
  const node2 = rawNode;
  if (node2.kind === NodeKind.Index) {
    if (node2.array.kind === NodeKind.Storage)
      return true;
    return isStorageElementAccess(node2.array);
  }
  if (node2.kind === NodeKind.Field)
    return isStorageElementAccess(node2.object);
  return false;
}
function generateUniform(ctx, node2) {
  const name = node2.name;
  const group = node2.group;
  ctx.uniforms.set(name, { node: node2, group });
  return `uniforms_${group.name}.${name}`;
}
function generateAttribute(ctx, node2) {
  if (ctx.stage !== "vertex") {
    const attrName = node2.name ?? `(unnamed attribute id=${node2.id})`;
    throw new Error(`[builder] AttributeNode '${attrName}' can only be used in vertex stage, but was used in ${ctx.stage} stage. Use varying() to pass vertex data to fragment stage. Common cause: TextureNode with default uvNode (which uses uv() attribute) being sampled in fragment shader without explicit UV coordinates. Fix: use textureNode.sample(yourUV) with a varying or fragment-stage UV.`);
  }
  const existing = ctx.attributes.get(node2.id);
  if (existing) {
    return `input.${existing.shaderName}`;
  }
  const location = ctx.attributes.size;
  const index2 = ctx.attrCounter++;
  if (node2.isNamedReference) {
    const geomName = node2.name;
    const shaderName2 = `_${geomName}_${index2}`;
    ctx.attributes.set(node2.id, {
      kind: "geometry",
      name: geomName,
      shaderName: shaderName2,
      type: node2.type.wgslType,
      location,
      node: node2,
      stride: node2.stride,
      offset: node2.offset,
      instanced: node2.instanced
    });
    return `input.${shaderName2}`;
  }
  const shaderName = `_buf_${index2}`;
  ctx.attributes.set(node2.id, {
    kind: "buffer",
    name: null,
    shaderName,
    type: node2.type.wgslType,
    location,
    node: node2,
    stride: node2.stride,
    offset: node2.offset,
    instanced: node2.instanced
  });
  return `input.${shaderName}`;
}
function generateStorage(ctx, node2) {
  const name = ctx.storageNames.get(node2.id);
  if (!ctx.storages.has(name)) {
    ctx.storages.set(name, node2);
  }
  return name;
}
function generateTextureBinding(ctx, node2) {
  const name = node2.textureId;
  if (!ctx.textures.has(name)) {
    ctx.textures.set(name, node2);
  }
  return name;
}
function generateStorageTextureBinding(ctx, node2) {
  const name = node2.textureId;
  if (!ctx.storageTextures.has(name)) {
    ctx.storageTextures.set(name, node2);
  }
  return name;
}
function generateTexture(ctx, node2) {
  const binding = node2.bindingNode;
  const name = generateTextureBinding(ctx, binding);
  if (node2.samplingMode === "load") {
    if (!node2.loadCoords) {
      throw new Error(`[builder] TextureNode '${name}' in load mode has no loadCoords`);
    }
    const coordsExpr = generateExpr(ctx, node2.loadCoords);
    const levelExpr = node2.loadLevel ? generateExpr(ctx, node2.loadLevel) : "0";
    return `textureLoad(${name}, ${coordsExpr}, ${levelExpr})`;
  }
  let samplerNode = node2.samplerNode;
  if (!samplerNode) {
    samplerNode = new SamplerNode(sampler$1, name, binding.group);
    node2.samplerNode = samplerNode;
  }
  const samplerName = generateSampler(ctx, samplerNode);
  if (!node2.uvNode) {
    throw new Error(`[builder] TextureNode '${name}' has no uvNode. Set uvNode or use texture.sample(uvNode).`);
  }
  const uvExpr = generateExpr(ctx, node2.uvNode);
  const offsetSuffix = node2.offsetNode ? `, ${generateExpr(ctx, node2.offsetNode)}` : "";
  if (node2.samplingMode === "grad") {
    if (!node2.gradNode) {
      throw new Error(`[builder] TextureNode '${name}' in grad mode has no gradNode`);
    }
    const ddx = generateExpr(ctx, node2.gradNode[0]);
    const ddy = generateExpr(ctx, node2.gradNode[1]);
    return `textureSampleGrad(${name}, ${samplerName}, ${uvExpr}, ${ddx}, ${ddy}${offsetSuffix})`;
  }
  if (node2.samplingMode === "bias") {
    if (!node2.biasNode) {
      throw new Error(`[builder] TextureNode '${name}' in bias mode has no biasNode`);
    }
    const bias = generateExpr(ctx, node2.biasNode);
    return `textureSampleBias(${name}, ${samplerName}, ${uvExpr}, ${bias}${offsetSuffix})`;
  }
  if (node2.samplingMode === "level") {
    if (!node2.levelNode) {
      throw new Error(`[builder] TextureNode '${name}' in level mode has no levelNode`);
    }
    const level = generateExpr(ctx, node2.levelNode);
    return `textureSampleLevel(${name}, ${samplerName}, ${uvExpr}, ${level}${offsetSuffix})`;
  }
  return `textureSample(${name}, ${samplerName}, ${uvExpr}${offsetSuffix})`;
}
function generateCubeTexture(ctx, node2) {
  const binding = node2.bindingNode;
  const name = generateTextureBinding(ctx, binding);
  let samplerNode = node2.samplerNode;
  if (!samplerNode) {
    samplerNode = new SamplerNode(sampler$1, name, binding.group);
    node2.samplerNode = samplerNode;
  }
  const samplerName = generateSampler(ctx, samplerNode);
  if (!node2.directionNode) {
    throw new Error(`[builder] CubeTextureNode '${name}' has no directionNode. Use cubeTexture.sample(direction).`);
  }
  const rawDir = generateExpr(ctx, node2.directionNode);
  const sampleDir = `((${rawDir}) * vec3f(-1.0, 1.0, 1.0))`;
  if (node2.samplingMode === "grad") {
    if (!node2.gradNode) {
      throw new Error(`[builder] CubeTextureNode '${name}' in grad mode has no gradNode`);
    }
    const ddx = generateExpr(ctx, node2.gradNode[0]);
    const ddy = generateExpr(ctx, node2.gradNode[1]);
    return `textureSampleGrad(${name}, ${samplerName}, ${sampleDir}, ${ddx}, ${ddy})`;
  }
  if (node2.samplingMode === "bias") {
    if (!node2.biasNode) {
      throw new Error(`[builder] CubeTextureNode '${name}' in bias mode has no biasNode`);
    }
    const bias = generateExpr(ctx, node2.biasNode);
    return `textureSampleBias(${name}, ${samplerName}, ${sampleDir}, ${bias})`;
  }
  if (node2.samplingMode === "level") {
    if (!node2.levelNode) {
      throw new Error(`[builder] CubeTextureNode '${name}' in level mode has no levelNode`);
    }
    const level = generateExpr(ctx, node2.levelNode);
    return `textureSampleLevel(${name}, ${samplerName}, ${sampleDir}, ${level})`;
  }
  return `textureSample(${name}, ${samplerName}, ${sampleDir})`;
}
function generateDepthTexture(ctx, node2) {
  const binding = node2.bindingNode;
  const name = generateTextureBinding(ctx, binding);
  if (node2.samplingMode === "load") {
    if (!node2.loadCoords) {
      throw new Error(`[builder] DepthTextureNode '${name}' in load mode has no loadCoords`);
    }
    const coordsExpr = generateExpr(ctx, node2.loadCoords);
    const levelExpr = node2.loadLevel ? generateExpr(ctx, node2.loadLevel) : "0";
    return `textureLoad(${name}, ${coordsExpr}, ${levelExpr})`;
  }
  let samplerNode = node2.samplerNode;
  if (!samplerNode) {
    samplerNode = new SamplerNode(sampler$1, name, binding.group);
    node2.samplerNode = samplerNode;
  }
  const samplerName = generateSampler(ctx, samplerNode);
  if (!node2.uvNode) {
    throw new Error(`[builder] DepthTextureNode '${name}' has no uvNode. Set uvNode or use depthTexture.sample(uvNode).`);
  }
  const uvExpr = generateExpr(ctx, node2.uvNode);
  const offsetSuffix = node2.offsetNode ? `, ${generateExpr(ctx, node2.offsetNode)}` : "";
  if (node2.samplingMode === "level") {
    if (!node2.levelNode) {
      throw new Error(`[builder] DepthTextureNode '${name}' in level mode has no levelNode`);
    }
    const level = generateExpr(ctx, node2.levelNode);
    return `textureSampleLevel(${name}, ${samplerName}, ${uvExpr}, ${level}${offsetSuffix})`;
  }
  return `textureSample(${name}, ${samplerName}, ${uvExpr}${offsetSuffix})`;
}
function generateArrayTexture(ctx, node2) {
  const binding = node2.bindingNode;
  const name = generateTextureBinding(ctx, binding);
  const layerExpr = generateExpr(ctx, node2.layerNode);
  if (node2.samplingMode === "load") {
    if (!node2.loadCoords) {
      throw new Error(`[builder] ArrayTextureNode '${name}' in load mode has no loadCoords`);
    }
    const coordsExpr = generateExpr(ctx, node2.loadCoords);
    const levelExpr = node2.loadLevel ? generateExpr(ctx, node2.loadLevel) : "0";
    return `textureLoad(${name}, ${coordsExpr}, ${layerExpr}, ${levelExpr})`;
  }
  let samplerNode = node2.samplerNode;
  if (!samplerNode) {
    samplerNode = new SamplerNode(sampler$1, name, binding.group);
    node2.samplerNode = samplerNode;
  }
  const samplerName = generateSampler(ctx, samplerNode);
  if (!node2.uvNode) {
    throw new Error(`[builder] ArrayTextureNode '${name}' has no uvNode. Set uvNode or use arrayTexture.sample(uvNode).`);
  }
  const uvExpr = generateExpr(ctx, node2.uvNode);
  const offsetSuffix = node2.offsetNode ? `, ${generateExpr(ctx, node2.offsetNode)}` : "";
  if (node2.samplingMode === "grad") {
    if (!node2.gradNode) {
      throw new Error(`[builder] ArrayTextureNode '${name}' in grad mode has no gradNode`);
    }
    const ddx = generateExpr(ctx, node2.gradNode[0]);
    const ddy = generateExpr(ctx, node2.gradNode[1]);
    return `textureSampleGrad(${name}, ${samplerName}, ${uvExpr}, ${layerExpr}, ${ddx}, ${ddy}${offsetSuffix})`;
  }
  if (node2.samplingMode === "bias") {
    if (!node2.biasNode) {
      throw new Error(`[builder] ArrayTextureNode '${name}' in bias mode has no biasNode`);
    }
    const bias = generateExpr(ctx, node2.biasNode);
    return `textureSampleBias(${name}, ${samplerName}, ${uvExpr}, ${layerExpr}, ${bias}${offsetSuffix})`;
  }
  if (node2.samplingMode === "level") {
    if (!node2.levelNode) {
      throw new Error(`[builder] ArrayTextureNode '${name}' in level mode has no levelNode`);
    }
    const level = generateExpr(ctx, node2.levelNode);
    return `textureSampleLevel(${name}, ${samplerName}, ${uvExpr}, ${layerExpr}, ${level}${offsetSuffix})`;
  }
  return `textureSample(${name}, ${samplerName}, ${uvExpr}, ${layerExpr}${offsetSuffix})`;
}
function generateSampler(ctx, node2) {
  const key = node2.settingsKey;
  if (!ctx.samplers.has(key)) {
    ctx.samplers.set(key, node2);
  }
  const registeredSampler = ctx.samplers.get(key);
  return `${registeredSampler.samplerId}_sampler`;
}
function generateVarying(ctx, node2) {
  if (ctx.stage === "compute") {
    throw new Error(`[builder] VaryingNode not allowed in compute shaders`);
  }
  const name = node2.name ?? `v_${node2.id}`;
  if (ctx.stage === "vertex") {
    const sourceNode = node2.node.node;
    const sourceExpr = generateExpr(ctx, sourceNode);
    ctx.varyings.set(name, { node: node2, vertexExpr: sourceExpr });
    return sourceExpr;
  } else {
    if (!ctx.varyings.has(name)) {
      ctx.varyings.set(name, { node: node2, vertexExpr: "" });
    }
    return `input.${name}`;
  }
}
function generateBuiltin(ctx, node2) {
  ctx.builtins.add(node2.builtinKind);
  const builtinMap = {
    vertex_index: "input.vertex_index",
    instance_index: "input.instance_index",
    global_invocation_id: "global_id",
    local_invocation_id: "local_id",
    local_invocation_index: "local_index",
    workgroup_id: "workgroup_id",
    num_workgroups: "num_workgroups",
    position: ctx.stage === "fragment" ? "input.position" : "output.position"
  };
  return builtinMap[node2.builtinKind] ?? `/* unknown builtin: ${node2.builtinKind} */`;
}
function generateCall(ctx, node2) {
  if (node2.fnNode) {
    const fn = node2.fnNode;
    if (!ctx.fnDefs.has(fn.fnName)) {
      const traced = fn.trace();
      ctx.fnDefs.set(fn.fnName, { fn, traced });
    }
  }
  if (node2.wgslFnNode) {
    const fn = node2.wgslFnNode;
    if (!fn.code) {
      throw new Error(`[wgsl] this function has only a GLSL variant (glslFn); add a WGSL source to run on the WebGPU backend`);
    }
    if (!ctx.wgslFnDefs.has(fn.code)) {
      ctx.wgslFnDefs.set(fn.code, fn);
      for (const inc of fn.includes) {
        if (inc.kind === NodeKind.WgslFunction && !ctx.wgslFnDefs.has(inc.code)) {
          ctx.wgslFnDefs.set(inc.code, inc);
        }
      }
    }
  }
  const args = node2.args.map((a) => generateExpr(ctx, a));
  if (node2.fn === "negate" && args.length === 1) {
    return `(-${args[0]})`;
  }
  if (node2.fn === "not" && args.length === 1) {
    return `(!${args[0]})`;
  }
  if (node2.fn === "ndcDepthToStorage" && args.length === 1) {
    return `(${args[0]})`;
  }
  const atomicFns = [
    "atomicAdd",
    "atomicSub",
    "atomicMax",
    "atomicMin",
    "atomicAnd",
    "atomicOr",
    "atomicXor",
    "atomicStore",
    "atomicLoad",
    "atomicExchange",
    "atomicCompareExchangeWeak"
  ];
  if (atomicFns.includes(node2.fn) && args.length >= 1) {
    const [ptr, ...rest] = args;
    return `${node2.fn}(&${ptr}, ${rest.join(", ")})`;
  }
  return `${node2.fn}(${args.join(", ")})`;
}
function generateStmt(ctx, rawNode) {
  const node2 = rawNode;
  const ind = "    ".repeat(ctx.indentLevel);
  if (node2.kind === NodeKind.Let) {
    const init = generateExpr(ctx, node2.init);
    ctx.code.push(`${ind}let ${node2.varName} = ${init};`);
    ctx.nodeVars.set(node2.id, node2.varName);
  } else if (node2.kind === NodeKind.Var) {
    const init = generateExpr(ctx, node2.init);
    ctx.code.push(`${ind}var ${node2.varName} = ${init};`);
    ctx.nodeVars.set(node2.id, node2.varName);
  } else if (node2.kind === NodeKind.Assign) {
    const target = generateExpr(ctx, node2.target);
    const value = generateExpr(ctx, node2.value);
    ctx.code.push(`${ind}${target} = ${value};`);
  } else if (node2.kind === NodeKind.If) {
    generateIfStmt(ctx, node2);
  } else if (node2.kind === NodeKind.Loop) {
    generateLoopStmt(ctx, node2);
  } else if (node2.kind === NodeKind.Break) {
    ctx.code.push(`${ind}break;`);
  } else if (node2.kind === NodeKind.Continue) {
    ctx.code.push(`${ind}continue;`);
  } else if (node2.kind === NodeKind.Discard) {
    ctx.code.push(`${ind}discard;`);
  } else if (node2.kind === NodeKind.Return) {
    if (node2.value.type.wgslType === "void") {
      ctx.code.push(`${ind}return;`);
    } else {
      const val = generateExpr(ctx, node2.value);
      ctx.code.push(`${ind}return ${val};`);
    }
  } else if (node2.kind === NodeKind.Stack) {
    for (const child of node2.body) {
      generateStmt(ctx, child);
    }
  } else {
    const expr = generateExpr(ctx, node2);
    const hoisted = ctx.nodeVars.get(node2.id);
    if (expr && !expr.startsWith("/*") && expr !== hoisted) {
      ctx.code.push(`${ind}${expr};`);
    }
  }
}
function generateIfStmt(ctx, node2) {
  const ind = "    ".repeat(ctx.indentLevel);
  const cond = generateExpr(ctx, node2.condition);
  ctx.code.push(`${ind}if (${cond}) {`);
  ctx.indentLevel++;
  for (const child of node2.thenBody.body) {
    generateStmt(ctx, child);
  }
  ctx.indentLevel--;
  for (const branch of node2.elseIfBranches) {
    const branchCond = generateExpr(ctx, branch.condition);
    ctx.code.push(`${ind}} else if (${branchCond}) {`);
    ctx.indentLevel++;
    for (const child of branch.body.body) {
      generateStmt(ctx, child);
    }
    ctx.indentLevel--;
  }
  if (node2.elseBody && node2.elseBody.body.length > 0) {
    ctx.code.push(`${ind}} else {`);
    ctx.indentLevel++;
    for (const child of node2.elseBody.body) {
      generateStmt(ctx, child);
    }
    ctx.indentLevel--;
  }
  ctx.code.push(`${ind}}`);
}
function generateLoopStmt(ctx, node2) {
  const { config, loopVar, body } = node2;
  const depth = ctx.indentLevel - 1;
  const wgslVarName = `i_${depth}_${ctx.varCounter++}`;
  ctx.nodeVars.set(loopVar.id, wgslVarName);
  let loopHeader;
  if (typeof config === "number") {
    loopHeader = `for (var ${wgslVarName}: i32 = 0i; ${wgslVarName} < ${config}i; ${wgslVarName}++)`;
  } else if (isNode(config) && (config.kind === NodeKind.Literal || config.kind === NodeKind.Uniform)) {
    const endExpr = generateExpr(ctx, config);
    loopHeader = `for (var ${wgslVarName}: i32 = 0i; ${wgslVarName} < ${endExpr}; ${wgslVarName}++)`;
  } else if (isNode(config)) {
    loopHeader = `while (${generateExpr(ctx, config)})`;
  } else if (typeof config === "object" && config !== null) {
    const cfg = config;
    const typeDesc = cfg.type ?? i32$1;
    const typeStr = typeDesc.wgslType;
    const getExpr = (v) => {
      if (v === void 0)
        return void 0;
      if (typeof v === "number")
        return constLiteral(typeStr, v);
      return generateExpr(ctx, v);
    };
    const startExpr = getExpr(cfg.start) ?? "0i";
    const endExpr = getExpr(cfg.end) ?? "0i";
    const condition = cfg.condition ?? "<";
    loopHeader = `for (var ${wgslVarName}: ${typeStr} = ${startExpr}; ${wgslVarName} ${condition} ${endExpr}; ${wgslVarName}++)`;
  } else {
    loopHeader = `/* unknown loop range type */`;
  }
  const ind = "    ".repeat(ctx.indentLevel);
  ctx.code.push(`${ind}${loopHeader} {`);
  ctx.indentLevel++;
  for (const stmt of body.body) {
    generateStmt(ctx, stmt);
  }
  ctx.indentLevel--;
  ctx.code.push(`${ind}}`);
}
function emitModuleScopeVars(ctx) {
  const lines2 = [];
  for (const [, node2] of ctx.privateVars) {
    if (node2.init) {
      const initExpr = generateModuleScopeInitExpr(node2.init);
      lines2.push(`var<private> ${node2.varName}: ${node2.type.wgslType} = ${initExpr};`);
    } else {
      lines2.push(`var<private> ${node2.varName}: ${node2.type.wgslType};`);
    }
  }
  for (const [, node2] of ctx.workgroupVars) {
    lines2.push(`var<workgroup> ${node2.varName}: ${node2.type.wgslType};`);
  }
  return lines2.length > 0 ? lines2.join("\n") + "\n" : "";
}
function generateModuleScopeInitExpr(rawNode) {
  const node2 = rawNode;
  if (node2.kind === NodeKind.Literal) {
    return constLiteral(node2.type.wgslType, node2.value);
  } else if (node2.kind === NodeKind.Construct) {
    const args = node2.args.map((a) => generateModuleScopeInitExpr(a));
    return `${node2.type.wgslType}(${args.join(", ")})`;
  } else if (node2.kind === NodeKind.BinaryOp) {
    const left = generateModuleScopeInitExpr(node2.left);
    const right = generateModuleScopeInitExpr(node2.right);
    return `(${left} ${node2.op} ${right})`;
  } else if (node2.kind === NodeKind.Call) {
    const args = node2.args.map((a) => generateModuleScopeInitExpr(a));
    return `${node2.fn}(${args.join(", ")})`;
  } else {
    throw new Error(`[builder] Module-scope variable initializer must be a const-expression. Got ${node2.constructor.name}. Only literals, constructors, and const-evaluable built-in functions are allowed.`);
  }
}
function emitAllBindings(ctx) {
  const groupsByName = /* @__PURE__ */ new Map();
  const getGroup = (group) => {
    const name = group.name;
    if (!groupsByName.has(name)) {
      groupsByName.set(name, {
        group,
        groupIndex: group.order,
        // temporary, will be reassigned after sorting
        uniforms: [],
        storages: [],
        textures: [],
        storageTextures: [],
        samplers: []
      });
    }
    return groupsByName.get(name);
  };
  for (const [_name, { node: node2, group }] of ctx.uniforms) {
    getGroup(group).uniforms.push(node2);
  }
  for (const [name, node2] of ctx.storages) {
    getGroup(node2.group).storages.push({ name, node: node2 });
  }
  for (const [name, node2] of ctx.textures) {
    getGroup(node2.group).textures.push({ name, node: node2 });
  }
  for (const [name, node2] of ctx.storageTextures) {
    getGroup(node2.group).storageTextures.push({ name, node: node2 });
  }
  for (const [_settingsKey, node2] of ctx.samplers) {
    const name = node2.samplerId;
    getGroup(node2.group).samplers.push({ name, node: node2 });
  }
  const sortedGroups = [...groupsByName.values()].sort((a, b) => a.group.order - b.group.order);
  for (let i = 0; i < sortedGroups.length; i++) {
    sortedGroups[i].groupIndex = i;
  }
  const lines2 = [];
  const uniformBlocks = [];
  const storageEntries = [];
  const textureEntries = [];
  const storageTextureEntries = [];
  const samplerEntries = [];
  for (const [_typeName, def] of ctx.structDefs) {
    lines2.push(`struct ${def.wgslType} {`);
    for (const member of def.members) {
      lines2.push(`    ${member.name}: ${member.type.wgslType},`);
    }
    lines2.push(`}`);
    lines2.push("");
  }
  for (const bindGroup of sortedGroups) {
    const groupIndex = bindGroup.groupIndex;
    const groupName = bindGroup.group.name;
    let bindingIndex = 0;
    if (bindGroup.uniforms.length > 0) {
      lines2.push(`struct Uniforms_${groupName} {`);
      const members = [];
      let offset2 = 0;
      const orderedUniforms = bindGroup.group.shared ? [...bindGroup.uniforms].sort((a, b) => a.id - b.id) : bindGroup.uniforms;
      for (const u of orderedUniforms) {
        const align = layoutAlignOf(u.type, "wgsl-uniform");
        const size3 = layoutSizeOf(u.type, "wgsl-uniform");
        offset2 = Math.ceil(offset2 / align) * align;
        lines2.push(`    ${u.name}: ${u.type.wgslType},`);
        members.push({
          uniformId: u.name,
          schema: u.type,
          offset: offset2,
          size: size3,
          node: u
        });
        offset2 += size3;
      }
      lines2.push(`}`);
      lines2.push(`@group(${groupIndex}) @binding(${bindingIndex}) var<uniform> uniforms_${groupName}: Uniforms_${groupName};`);
      lines2.push("");
      let structAlign = 4;
      for (const u of bindGroup.uniforms) {
        structAlign = Math.max(structAlign, layoutAlignOf(u.type, "wgsl-uniform"));
      }
      const totalBytes = Math.ceil(offset2 / structAlign) * structAlign;
      uniformBlocks.push({
        groupName,
        groupIndex,
        binding: bindingIndex,
        shared: bindGroup.group.shared,
        members,
        totalBytes,
        group: bindGroup.group
      });
      bindingIndex++;
    }
    for (const { name, node: node2 } of bindGroup.storages) {
      const access = ctx.stage === "compute" ? node2.access : "read";
      const accessStr = access === "read_write" ? "read_write" : "read";
      lines2.push(`@group(${groupIndex}) @binding(${bindingIndex}) var<storage, ${accessStr}> ${name}: ${node2.storageType};`);
      storageEntries.push({
        node: node2,
        name,
        type: node2.storageType,
        access,
        group: groupIndex,
        binding: bindingIndex
      });
      bindingIndex++;
    }
    for (const { name, node: node2 } of bindGroup.textures) {
      lines2.push(`@group(${groupIndex}) @binding(${bindingIndex}) var ${name}: ${node2.type.wgslType};`);
      textureEntries.push({
        textureId: name,
        type: node2.type.wgslType,
        group: groupIndex,
        binding: bindingIndex,
        node: node2
      });
      bindingIndex++;
    }
    for (const { name, node: node2 } of bindGroup.storageTextures) {
      const access = ctx.stage === "compute" ? node2.access : "read";
      if (access !== node2.access && node2.access !== "read") {
        throw new Error(`[gpucat] storage texture '${name}' uses access '${node2.access}' but is referenced in a ${ctx.stage} shader; write/read_write storage textures are compute-only.`);
      }
      const wgslType = `texture_storage_${node2.dim}<${node2.format}, ${access}>`;
      lines2.push(`@group(${groupIndex}) @binding(${bindingIndex}) var ${name}: ${wgslType};`);
      storageTextureEntries.push({
        textureId: name,
        type: wgslType,
        format: node2.format,
        access,
        dim: node2.dim,
        group: groupIndex,
        binding: bindingIndex,
        node: node2
      });
      bindingIndex++;
    }
    for (const { name, node: node2 } of bindGroup.samplers) {
      const samplerType = node2.compare ? "sampler_comparison" : "sampler";
      lines2.push(`@group(${groupIndex}) @binding(${bindingIndex}) var ${name}_sampler: ${samplerType};`);
      samplerEntries.push({
        samplerId: `${name}_sampler`,
        type: samplerType,
        group: groupIndex,
        binding: bindingIndex,
        samplerNode: node2
      });
      bindingIndex++;
    }
  }
  return {
    wgsl: lines2.join("\n"),
    uniformBlocks,
    storageEntries,
    textureEntries,
    storageTextureEntries,
    samplerEntries
  };
}
function emitWgslFunctions(ctx) {
  const lines2 = [];
  const emitted = /* @__PURE__ */ new Set();
  for (const [_code, fn] of ctx.wgslFnDefs) {
    for (const inc of fn.includes) {
      if (inc.kind === NodeKind.WgslFunction && !emitted.has(inc.code)) {
        lines2.push(inc.code.trim());
        lines2.push("");
        emitted.add(inc.code);
      }
    }
    if (!emitted.has(fn.code)) {
      lines2.push(fn.code.trim());
      lines2.push("");
      emitted.add(fn.code);
    }
  }
  return lines2.join("\n");
}
function emitDslFunctions(ctx) {
  const lines2 = [];
  for (const [name, { fn, traced }] of ctx.fnDefs) {
    const params = traced.params.map((p, i) => {
      const pName = p.paramName ?? `p${i}`;
      return `${pName}: ${p.type.wgslType}`;
    }).join(", ");
    const fnDiscovery = emptyDiscovery();
    fnDiscovery.nodeIdToUsages = ctx.usageCount;
    fnDiscovery.fnDefs = ctx.fnDefs;
    fnDiscovery.wgslFnDefs = ctx.wgslFnDefs;
    fnDiscovery.textures = ctx.textures;
    fnDiscovery.samplers = ctx.samplers;
    fnDiscovery.uniforms = ctx.uniforms;
    fnDiscovery.storages = ctx.storages;
    fnDiscovery.storageNames = ctx.storageNames;
    const fnCtx = createContext$1(ctx.stage, ctx.isRender, fnDiscovery);
    for (const p of traced.params) {
      fnCtx.nodeVars.set(p.id, p.paramName ?? `p${p.paramIndex}`);
    }
    for (const stmt of traced.body.body) {
      generateStmt(fnCtx, stmt);
    }
    const returnExpr = generateExpr(fnCtx, traced.output);
    lines2.push(`fn ${name}(${params}) -> ${fn.type.wgslType} {`);
    lines2.push(...fnCtx.code);
    if (fn.type.wgslType !== "void") {
      lines2.push(`    return ${returnExpr};`);
    }
    lines2.push(`}`);
    lines2.push("");
  }
  return lines2.join("\n");
}
function generateVertexShader(slots, ctx) {
  const lines2 = [];
  const vertexExpr = generateExpr(ctx, slots.vertex);
  const hasVertexIndex = ctx.builtins.has("vertex_index");
  const hasInstanceIndex = ctx.builtins.has("instance_index");
  const hasInputs = ctx.attributes.size > 0 || hasVertexIndex || hasInstanceIndex;
  if (hasInputs) {
    lines2.push("struct VertexInput {");
    for (const [, attr] of ctx.attributes) {
      lines2.push(`    @location(${attr.location}) ${attr.shaderName}: ${attr.type},`);
    }
    if (hasVertexIndex) {
      lines2.push(`    @builtin(vertex_index) vertex_index: u32,`);
    }
    if (hasInstanceIndex) {
      lines2.push(`    @builtin(instance_index) instance_index: u32,`);
    }
    lines2.push("}");
    lines2.push("");
  }
  lines2.push("struct VertexOutput {");
  lines2.push("    @builtin(position) position: vec4f,");
  let varyingLoc = 0;
  for (const [name, { node: node2 }] of ctx.varyings) {
    let interp = "";
    if (node2.interpolationType) {
      interp = ` @interpolate(${node2.interpolationType}`;
      if (node2.interpolationSampling) {
        interp += `, ${node2.interpolationSampling}`;
      }
      interp += ")";
    }
    lines2.push(`    @location(${varyingLoc})${interp} ${name}: ${node2.type.wgslType},`);
    varyingLoc++;
  }
  lines2.push("}");
  lines2.push("");
  lines2.push("@vertex");
  if (hasInputs) {
    lines2.push("fn vs_main(input: VertexInput) -> VertexOutput {");
  } else {
    lines2.push("fn vs_main() -> VertexOutput {");
  }
  lines2.push("    var output: VertexOutput;");
  lines2.push(...ctx.code);
  lines2.push(`    output.position = ${vertexExpr};`);
  for (const [name, { vertexExpr: vertexExpr2 }] of ctx.varyings) {
    lines2.push(`    output.${name} = ${vertexExpr2};`);
  }
  lines2.push("    return output;");
  lines2.push("}");
  return lines2.join("\n");
}
function generateFragmentShader(fragmentNode, ctx, varyings, depthNode = null) {
  const lines2 = [];
  for (const [name, data] of varyings) {
    if (!ctx.varyings.has(name)) {
      ctx.varyings.set(name, data);
    }
  }
  const hasColor = fragmentNode != null;
  const hasDepth = depthNode != null;
  const fragmentExpr = hasColor ? generateExpr(ctx, fragmentNode) : "";
  const hasFragCoord = ctx.builtins.has("position");
  const hasInputs = ctx.varyings.size > 0 || hasFragCoord;
  if (hasInputs) {
    lines2.push("struct FragmentInput {");
    if (hasFragCoord) {
      lines2.push("    @builtin(position) position: vec4f,");
    }
    let varyingLoc = 0;
    for (const [name, { node: node2 }] of ctx.varyings) {
      let interp = "";
      if (node2.interpolationType) {
        interp = ` @interpolate(${node2.interpolationType}`;
        if (node2.interpolationSampling) {
          interp += `, ${node2.interpolationSampling}`;
        }
        interp += ")";
      }
      lines2.push(`    @location(${varyingLoc})${interp} ${name}: ${node2.type.wgslType},`);
      varyingLoc++;
    }
    lines2.push("}");
    lines2.push("");
  }
  const isMRT = hasColor && fragmentNode.kind === NodeKind.MRT;
  const mrtNode = isMRT ? fragmentNode : null;
  let mrtExprs = null;
  if (isMRT && mrtNode) {
    mrtExprs = [];
    if (mrtNode.members.length > 0) {
      for (let i = 0; i < mrtNode.members.length; i++) {
        const member = mrtNode.members[i];
        if (!member)
          continue;
        const name = mrtNode._resolvedNames[i] || `output_${i}`;
        const expr = generateExpr(ctx, member);
        mrtExprs.push({ name, expr });
      }
    } else {
      for (const name in mrtNode.outputNodes) {
        const expr = generateExpr(ctx, mrtNode.outputNodes[name]);
        mrtExprs.push({ name, expr });
      }
    }
  }
  const depthExpr = hasDepth ? generateExpr(ctx, depthNode) : "";
  const useStruct = isMRT || hasDepth;
  const frag_depth_name = "frag_depth";
  if (useStruct) {
    lines2.push("struct FragmentOutput {");
    if (isMRT && mrtNode) {
      if (mrtNode.members.length > 0) {
        for (let i = 0; i < mrtNode.members.length; i++) {
          const member = mrtNode.members[i];
          if (!member)
            continue;
          const name = mrtNode._resolvedNames[i] || `output_${i}`;
          lines2.push(`    @location(${i}) ${name}: ${member.type.wgslType},`);
        }
      } else {
        let loc = 0;
        for (const name in mrtNode.outputNodes) {
          lines2.push(`    @location(${loc}) ${name}: ${mrtNode.outputNodes[name].type.wgslType},`);
          loc++;
        }
      }
    } else if (hasColor) {
      lines2.push(`    @location(0) color: vec4f,`);
    }
    if (hasDepth) {
      lines2.push(`    @builtin(frag_depth) ${frag_depth_name}: f32,`);
    }
    lines2.push("}");
  }
  lines2.push("");
  lines2.push("@fragment");
  if (useStruct) {
    if (hasInputs) {
      lines2.push("fn fs_main(input: FragmentInput) -> FragmentOutput {");
    } else {
      lines2.push("fn fs_main() -> FragmentOutput {");
    }
    lines2.push("    var output: FragmentOutput;");
  } else {
    if (hasInputs) {
      lines2.push("fn fs_main(input: FragmentInput) -> @location(0) vec4f {");
    } else {
      lines2.push("fn fs_main() -> @location(0) vec4f {");
    }
  }
  lines2.push(...ctx.code);
  if (useStruct) {
    if (isMRT && mrtExprs) {
      for (const { name, expr } of mrtExprs) {
        lines2.push(`    output.${name} = ${expr};`);
      }
    } else if (hasColor) {
      lines2.push(`    output.color = ${fragmentExpr};`);
    }
    if (hasDepth) {
      lines2.push(`    output.${frag_depth_name} = ${depthExpr};`);
    }
    lines2.push("    return output;");
  } else {
    lines2.push(`    return ${fragmentExpr};`);
  }
  lines2.push("}");
  return lines2.join("\n");
}
function generateComputeShader(node2, traced, ctx) {
  const lines2 = [];
  const fn = node2.fn;
  for (const stmt of traced.body.body) {
    generateStmt(ctx, stmt);
  }
  if (fn.type.wgslType !== "void") {
    const outputExpr = generateExpr(ctx, traced.output);
    ctx.code.push(`    // Output: ${outputExpr}`);
  }
  const wgSize = node2.workgroupSize ?? [64, 1, 1];
  const [WX, WY, WZ] = wgSize;
  const usesComputeIndex = (ctx.usageCount.get(computeIndex.id) ?? 0) > 0;
  if (usesComputeIndex) {
    ctx.builtins.add("global_invocation_id");
    ctx.builtins.add("num_workgroups");
    lines2.push("var<private> computeIndex: u32;");
    lines2.push("");
  }
  lines2.push(`@compute @workgroup_size(${WX}, ${WY}, ${WZ})`);
  lines2.push("fn cs_main(");
  const builtinParams = [];
  if (ctx.builtins.has("global_invocation_id")) {
    builtinParams.push("    @builtin(global_invocation_id) global_id: vec3u");
  }
  if (ctx.builtins.has("local_invocation_id")) {
    builtinParams.push("    @builtin(local_invocation_id) local_id: vec3u");
  }
  if (ctx.builtins.has("local_invocation_index")) {
    builtinParams.push("    @builtin(local_invocation_index) local_index: u32");
  }
  if (ctx.builtins.has("workgroup_id")) {
    builtinParams.push("    @builtin(workgroup_id) workgroup_id: vec3u");
  }
  if (ctx.builtins.has("num_workgroups")) {
    builtinParams.push("    @builtin(num_workgroups) num_workgroups: vec3u");
  }
  lines2.push(builtinParams.join(",\n"));
  lines2.push(") {");
  if (usesComputeIndex) {
    lines2.push(`    computeIndex = global_id.x + global_id.y * (${WX}u * num_workgroups.x) + global_id.z * (${WX}u * num_workgroups.x) * (${WY}u * num_workgroups.y);`);
  }
  lines2.push(...ctx.code);
  lines2.push("}");
  return lines2.join("\n");
}
function compile(slots) {
  const hasFragment = slots.fragment != null;
  const hasDepth = slots.depth != null;
  const emitFragment = hasFragment || hasDepth;
  const roots = [slots.vertex];
  if (slots.fragment)
    roots.push(slots.fragment);
  if (slots.depth)
    roots.push(slots.depth);
  const discovered = discover(roots);
  const vertexCtx = createContext$1("vertex", true, discovered);
  const fragmentCtx = createContext$1("fragment", true, discovered);
  if (emitFragment) {
    const fragmentRoots = [];
    if (hasFragment)
      fragmentRoots.push(slots.fragment);
    if (hasDepth)
      fragmentRoots.push(slots.depth);
    collectVaryings(fragmentRoots, vertexCtx);
  }
  const vertexBody = generateVertexShader(slots, vertexCtx);
  let fragmentBody = "";
  if (emitFragment) {
    fragmentBody = generateFragmentShader(slots.fragment ?? null, fragmentCtx, vertexCtx.varyings, slots.depth ?? null);
  }
  const { wgsl: bindingsWgsl, uniformBlocks, storageEntries, textureEntries: textures, storageTextureEntries: storageTextures, samplerEntries: samplers } = emitAllBindings(vertexCtx);
  const moduleScopeVarsWgsl = emitModuleScopeVars(vertexCtx);
  const wgslFnsCode = emitWgslFunctions(vertexCtx);
  const dslFnsCode = emitDslFunctions(vertexCtx);
  const codeParts = [
    "// Bindings (uniforms, storage, textures, samplers)",
    bindingsWgsl,
    "// Module-scope variables",
    moduleScopeVarsWgsl,
    "// WGSL Functions",
    wgslFnsCode,
    "// DSL Functions",
    dslFnsCode,
    "// Vertex Shader",
    vertexBody
  ];
  if (emitFragment) {
    codeParts.push("", "// Fragment Shader", fragmentBody);
  }
  const code = codeParts.filter(Boolean).join("\n");
  const graphNodes = /* @__PURE__ */ new Map();
  const graphEdges = /* @__PURE__ */ new Map();
  const graphInfo = /* @__PURE__ */ new Map();
  for (const [id, node2] of discovered.nodeIdToNode) {
    graphNodes.set(id, node2);
    graphEdges.set(id, getChildren(node2).map((c) => c.id));
    graphInfo.set(id, {
      stages: [],
      cseVar: vertexCtx.nodeVars.get(id) ?? fragmentCtx.nodeVars.get(id),
      usageCount: discovered.nodeIdToUsages.get(id) ?? 0,
      expression: void 0
    });
  }
  const varyingEntries = [];
  let loc = 0;
  for (const [name, { node: node2 }] of vertexCtx.varyings) {
    varyingEntries.push({
      name,
      type: node2.type.wgslType,
      location: loc++,
      interpolationType: node2.interpolationType ?? null,
      interpolationSampling: node2.interpolationSampling ?? null
    });
  }
  const allAttributes = Array.from(vertexCtx.attributes.values());
  const vertexBufferGroups = groupAttributesByBuffer(allAttributes);
  return {
    code,
    vertexEntryPoint: "vs_main",
    fragmentEntryPoint: emitFragment ? "fs_main" : null,
    attributes: allAttributes,
    vertexBufferGroups,
    varyings: varyingEntries,
    uniformGroups: uniformBlocks,
    storage: storageEntries,
    textures,
    storageTextures,
    samplers,
    builtinsUsed: /* @__PURE__ */ new Set([...vertexCtx.builtins, ...fragmentCtx.builtins]),
    updateBeforeNodes: discovered.updateBeforeNodes,
    updateAfterNodes: discovered.updateAfterNodes,
    updateNodes: discovered.updateNodes,
    graphNodes,
    graphEdges,
    graphInfo
  };
}
function createStorageBinding(node2, maxTextureSize) {
  const binding = new TextureBindingNode(texture2d(u32$1), `storage${node2.id}`);
  const element2 = node2.type.element ?? node2.type;
  const bytesPerTexel = storageMirrorBytesPerTexel(element2);
  if (node2.value != null) {
    const arr = node2.value.array;
    if (arr == null) {
      throw new Error(`[glsl] storage() read-lowering needs a CPU-backed buffer, but this storage buffer has no \`array\` (its CPU data was released after upload); keep the data resident to read it on WebGL`);
    }
    if (arr.byteLength === 0 || arr.byteLength % bytesPerTexel !== 0) {
      throw new Error(`[glsl] storage() read-lowering: buffer byte length ${arr.byteLength} must be a non-zero multiple of ${bytesPerTexel} (whole texels) to reinterpret as a WebGL texture`);
    }
    const totalTexels = arr.byteLength / bytesPerTexel;
    const cap = maxTextureSize ?? 2048;
    const width = Math.min(totalTexels, cap);
    binding.storageBufferSource = { buffer: node2.value, width, height: Math.ceil(totalTexels / width), bytesPerTexel };
  } else {
    binding.storageBufferSource = { name: node2.bufferName, bytesPerTexel };
  }
  const base2 = new TextureNode(binding);
  return { base: base2, widthNode: storageRowWidth(base2) };
}
function compileGlsl(slots, opts = {}) {
  const hasFragment = slots.fragment != null;
  const hasDepth = slots.depth != null;
  const emitFragment = hasFragment || hasDepth;
  const roots = [slots.vertex];
  if (slots.fragment)
    roots.push(slots.fragment);
  if (slots.depth)
    roots.push(slots.depth);
  const discovered = discover(roots);
  const registerGlslStructDef = (def) => {
    if (discovered.structDefs.has(def.wgslType))
      return;
    for (const nested of def.nestedDefs.values())
      registerGlslStructDef(nested);
    discovered.structDefs.set(def.wgslType, def);
  };
  for (const node2 of discovered.nodeIdToNode.values()) {
    walkTypeForStructs(node2.type, registerGlslStructDef);
  }
  const storageMirrors = /* @__PURE__ */ new Map();
  for (const node2 of discovered.storages.values()) {
    if (node2.access !== "read") {
      throw new Error(`[glsl] storage() on the WebGL2 backend supports only read-only buffers (reinterpreted as a texture); '${node2.access}' (read_write / atomic / compute) storage is not supported`);
    }
    storageMirrors.set(node2.id, createStorageBinding(node2, opts.maxTextureSize));
  }
  if (discovered.storageTextures.size > 0) {
    throw new Error(`[glsl] storage textures are not yet supported in the GLSL emitter`);
  }
  if (discovered.workgroupVars.size > 0) {
    throw new Error(`[glsl] workgroup variables are not yet supported in the GLSL emitter`);
  }
  const vertexCtx = createGlslContext("vertex", discovered);
  const fragmentCtx = createGlslContext("fragment", discovered);
  vertexCtx.storageMirrors = storageMirrors;
  fragmentCtx.storageMirrors = storageMirrors;
  if (emitFragment) {
    const fragmentRoots = [];
    if (hasFragment)
      fragmentRoots.push(slots.fragment);
    if (hasDepth)
      fragmentRoots.push(slots.depth);
    collectGlslVaryings(fragmentRoots, vertexCtx);
  }
  const vertexBody = generateGlslVertexShader(slots, vertexCtx);
  let fragmentBody = "";
  if (emitFragment) {
    fragmentBody = generateGlslFragmentShader(slots.fragment ?? null, fragmentCtx, vertexCtx.varyings, slots.depth ?? null);
  }
  for (const [id, binding] of fragmentCtx.textures) {
    if (!vertexCtx.textures.has(id))
      vertexCtx.textures.set(id, binding);
  }
  for (const [id, samplerNode] of fragmentCtx.textureSamplers) {
    if (!vertexCtx.textureSamplers.has(id))
      vertexCtx.textureSamplers.set(id, samplerNode);
  }
  for (const [name, def] of fragmentCtx.fnDefs) {
    if (!vertexCtx.fnDefs.has(name))
      vertexCtx.fnDefs.set(name, def);
  }
  const structsGlsl = emitGlslStructs(vertexCtx);
  const { glsl: uniformBlocksGlsl, uniformBlocks } = emitGlslUniformBlocks(vertexCtx);
  const moduleScopeVarsGlsl = emitGlslModuleScopeVars(vertexCtx);
  const vertexRoots = [slots.vertex];
  for (const { node: node2 } of vertexCtx.varyings.values())
    vertexRoots.push(node2.node.node);
  const vertexFns = collectStageFns(vertexCtx, vertexRoots);
  const rawFnsGlsl = emitGlslRawFunctions(vertexCtx, vertexFns.raw);
  const dslFnsGlsl = emitGlslDslFunctions(vertexCtx, vertexFns.dsl);
  let fragmentRawFnsGlsl = "";
  let fragmentDslFnsGlsl = "";
  if (emitFragment) {
    const fragmentFns = collectStageFns(fragmentCtx, [slots.fragment ?? null, slots.depth ?? null]);
    fragmentRawFnsGlsl = emitGlslRawFunctions(fragmentCtx, fragmentFns.raw);
    fragmentDslFnsGlsl = emitGlslDslFunctions(fragmentCtx, fragmentFns.dsl);
  }
  for (const [id, binding] of fragmentCtx.textures) {
    if (!vertexCtx.textures.has(id))
      vertexCtx.textures.set(id, binding);
  }
  for (const [id, samplerNode] of fragmentCtx.textureSamplers) {
    if (!vertexCtx.textureSamplers.has(id))
      vertexCtx.textureSamplers.set(id, samplerNode);
  }
  for (const id of fragmentCtx.flipYTextures)
    vertexCtx.flipYTextures.add(id);
  for (const fn of fragmentCtx.flipHelperFns)
    vertexCtx.flipHelperFns.add(fn);
  const { glsl: samplersGlsl, textures: textureEntries, samplers: samplerEntries } = emitGlslTextures(vertexCtx);
  const version = "#version 300 es";
  const structsSection = structsGlsl ? `// Structs
${structsGlsl}` : "";
  const samplersSection = samplersGlsl ? `// Combined samplers
${samplersGlsl}` : "";
  const moduleScopeSection = moduleScopeVarsGlsl ? `// Module-scope variables
${moduleScopeVarsGlsl}` : "";
  const vertexRawFnsSection = rawFnsGlsl ? `// Raw functions (wgslFn/glslFn)
${rawFnsGlsl}` : "";
  const vertexDslFnsSection = dslFnsGlsl ? `// Functions
${dslFnsGlsl}` : "";
  const fragmentRawFnsSection = fragmentRawFnsGlsl ? `// Raw functions (wgslFn/glslFn)
${fragmentRawFnsGlsl}` : "";
  const fragmentDslFnsSection = fragmentDslFnsGlsl ? `// Functions
${fragmentDslFnsGlsl}` : "";
  const vertexParts = [
    version,
    "",
    structsSection,
    "// Uniform blocks (std140)",
    uniformBlocksGlsl,
    samplersSection,
    moduleScopeSection,
    vertexRawFnsSection,
    vertexDslFnsSection,
    "// Vertex shader",
    vertexBody
  ];
  const fragmentParts = emitFragment ? [
    version,
    "",
    // GLSL ES 3.00 fragment shaders have no default float precision — one must be declared
    // before any float-typed declaration (struct fields, UBO members, varyings). It sits at
    // the very top so every downstream section is covered. (Vertex defaults to highp, so it
    // needs none.) The qualifier is 'highp' by default (byte-identical to the golden
    // snapshots); the WebGL backend can request 'mediump'/'lowp' via CompileGlslOptions.
    `precision ${opts.precision ?? "highp"} float;`,
    `precision ${opts.precision ?? "highp"} int;`,
    "",
    structsSection,
    "// Uniform blocks (std140)",
    uniformBlocksGlsl,
    samplersSection,
    moduleScopeSection,
    fragmentRawFnsSection,
    fragmentDslFnsSection,
    "// Fragment shader",
    fragmentBody
  ] : [];
  const codeParts = [vertexParts.filter(Boolean).join("\n")];
  if (emitFragment) {
    codeParts.push("", "// ---- fragment stage ----", "", fragmentParts.filter(Boolean).join("\n"));
  }
  const code = codeParts.join("\n");
  const graphNodes = /* @__PURE__ */ new Map();
  const graphEdges = /* @__PURE__ */ new Map();
  const graphInfo = /* @__PURE__ */ new Map();
  for (const [id, node2] of discovered.nodeIdToNode) {
    graphNodes.set(id, node2);
    graphEdges.set(id, getChildren(node2).map((c) => c.id));
    graphInfo.set(id, {
      stages: [],
      cseVar: vertexCtx.nodeVars.get(id) ?? fragmentCtx.nodeVars.get(id),
      usageCount: discovered.nodeIdToUsages.get(id) ?? 0,
      expression: void 0
    });
  }
  const varyingEntries = [];
  let loc = 0;
  for (const [name, { node: node2 }] of vertexCtx.varyings) {
    varyingEntries.push({
      name,
      type: node2.type.wgslType,
      location: loc++,
      interpolationType: node2.interpolationType ?? null,
      interpolationSampling: node2.interpolationSampling ?? null
    });
  }
  const allAttributes = Array.from(vertexCtx.attributes.values()).map((a) => ({
    kind: a.node.isNamedReference ? "geometry" : "buffer",
    name: a.node.isNamedReference ? a.node.name ?? null : null,
    shaderName: a.shaderName,
    type: a.type.wgslType,
    location: a.location,
    node: a.node,
    stride: a.node.stride,
    offset: a.node.offset,
    instanced: a.node.instanced
  }));
  const vertexBufferGroups = groupAttributesByBuffer(allAttributes);
  return {
    code,
    vertexEntryPoint: "main",
    fragmentEntryPoint: emitFragment ? "main" : null,
    attributes: allAttributes,
    vertexBufferGroups,
    varyings: varyingEntries,
    uniformGroups: uniformBlocks,
    storage: [],
    textures: textureEntries,
    storageTextures: [],
    samplers: samplerEntries,
    builtinsUsed: /* @__PURE__ */ new Set([...vertexCtx.builtins, ...fragmentCtx.builtins]),
    updateBeforeNodes: discovered.updateBeforeNodes,
    updateAfterNodes: discovered.updateAfterNodes,
    updateNodes: discovered.updateNodes,
    graphNodes,
    graphEdges,
    graphInfo
  };
}
function compileCompute(node2) {
  const fn = node2.fn;
  const traced = fn.trace();
  const roots = [traced.body, traced.output].filter((n) => n != null);
  const discovered = discover(roots);
  const ctx = createContext$1("compute", false, discovered);
  const computeBody = generateComputeShader(node2, traced, ctx);
  const { wgsl: bindingsWgsl, uniformBlocks, storageEntries, storageTextureEntries: storageTextures } = emitAllBindings(ctx);
  const moduleScopeVarsWgsl = emitModuleScopeVars(ctx);
  const wgslFnsCode = emitWgslFunctions(ctx);
  const dslFnsCode = emitDslFunctions(ctx);
  const code = [
    "// Bindings (uniforms, storage, textures, samplers)",
    bindingsWgsl,
    "// Module-scope variables",
    moduleScopeVarsWgsl,
    "// WGSL Functions",
    wgslFnsCode,
    "// DSL Functions",
    dslFnsCode,
    "// Compute Shader",
    computeBody
  ].filter(Boolean).join("\n");
  const computeStorage = storageEntries.map((e) => ({
    node: e.node,
    name: e.name,
    type: e.type,
    access: e.access,
    group: e.group,
    binding: e.binding
  }));
  return {
    code,
    storage: computeStorage,
    storageTextures,
    workgroupSize: node2.workgroupSize ?? [64, 1, 1],
    builtinsUsed: ctx.builtins,
    uniformGroups: uniformBlocks
  };
}
function compileTransformFeedback(node2, opts = {}) {
  if (Object.keys(node2.outputs).length > 4) {
    throw new Error(`[transformFeedback] a kernel may capture at most 4 outputs (MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS); '${node2.name ?? node2.id}' declares ${Object.keys(node2.outputs).length}.`);
  }
  const outputEntries = Object.keys(node2.outputs).map((name) => ({ name, expr: node2.outputExprs[name] }));
  const roots = [node2.body, ...outputEntries.map((o) => o.expr)];
  const discovered = discover(roots);
  const registerGlslStructDef = (def) => {
    if (discovered.structDefs.has(def.wgslType))
      return;
    for (const nested of def.nestedDefs.values())
      registerGlslStructDef(nested);
    discovered.structDefs.set(def.wgslType, def);
  };
  for (const n of discovered.nodeIdToNode.values()) {
    walkTypeForStructs(n.type, registerGlslStructDef);
  }
  if (discovered.storages.size > 0 || discovered.storageNames.size > 0) {
    throw new Error(`[transformFeedback] storage buffers are not part of the transform-feedback DSL`);
  }
  if (discovered.storageTextures.size > 0) {
    throw new Error(`[transformFeedback] storage textures are not supported in a transform-feedback kernel`);
  }
  if (discovered.workgroupVars.size > 0) {
    throw new Error(`[transformFeedback] workgroup variables are compute-only and can't be used in a transform-feedback kernel`);
  }
  const ctx = createGlslContext("vertex", discovered);
  const { main, attributes, outputs } = generateGlslTransformFeedbackShader(ctx, node2.body, outputEntries);
  const structsGlsl = emitGlslStructs(ctx);
  const { glsl: uniformBlocksGlsl, uniformBlocks } = emitGlslUniformBlocks(ctx);
  const moduleScopeVarsGlsl = emitGlslModuleScopeVars(ctx);
  const rawFnsGlsl = emitGlslRawFunctions(ctx);
  const dslFnsGlsl = emitGlslDslFunctions(ctx);
  const { glsl: samplersGlsl, textures: textureEntries, samplers: samplerEntries } = emitGlslTextures(ctx);
  const version = "#version 300 es";
  const structsSection = structsGlsl ? `// Structs
${structsGlsl}` : "";
  const samplersSection = samplersGlsl ? `// Combined samplers
${samplersGlsl}` : "";
  const moduleScopeSection = moduleScopeVarsGlsl ? `// Module-scope variables
${moduleScopeVarsGlsl}` : "";
  const rawFnsSection = rawFnsGlsl ? `// Raw functions (wgslFn/glslFn)
${rawFnsGlsl}` : "";
  const dslFnsSection = dslFnsGlsl ? `// Functions
${dslFnsGlsl}` : "";
  const vertexCode = [
    version,
    // The vertex stage defaults to highp; a precision qualifier is emitted only when a non-default
    // was requested, keeping texture-free kernels byte-clean.
    opts.precision && opts.precision !== "highp" ? `precision ${opts.precision} float;
precision ${opts.precision} int;
` : "",
    structsSection,
    "// Uniform blocks (std140)",
    uniformBlocksGlsl,
    samplersSection,
    moduleScopeSection,
    rawFnsSection,
    dslFnsSection,
    "// Transform-feedback vertex shader",
    main
  ].filter(Boolean).join("\n");
  const fragmentCode = ["#version 300 es", "precision highp float;", "void main() {}"].join("\n");
  const feedbackVaryings = outputs.map((o) => o.varyingName);
  const inputAttributes = attributes.map((a) => ({ name: a.shaderName, type: a.type.wgslType, location: a.location }));
  return {
    vertexCode,
    fragmentCode,
    feedbackVaryings,
    inputAttributes,
    uniformGroups: uniformBlocks,
    textures: textureEntries,
    samplers: samplerEntries,
    builtinsUsed: ctx.builtins
  };
}
function groupAttributesByBuffer(entries) {
  const nameGroups = /* @__PURE__ */ new Map();
  const bufferGroups = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    let group;
    if (entry.kind === "geometry") {
      const geomName = entry.name;
      group = nameGroups.get(geomName);
      if (!group) {
        group = {
          name: geomName,
          buffer: null,
          stride: entry.stride,
          instanced: entry.instanced,
          attributes: []
        };
        nameGroups.set(geomName, group);
      }
    } else {
      const buffer = entry.node.buffer;
      group = bufferGroups.get(buffer);
      if (!group) {
        group = {
          name: null,
          buffer,
          stride: entry.stride,
          instanced: entry.instanced,
          attributes: []
        };
        bufferGroups.set(buffer, group);
      }
    }
    if (group.stride !== entry.stride) {
      throw new Error(`[gpucat] Interleaved attributes sharing buffer must have matching stride. Got ${entry.stride} but group has ${group.stride}.`);
    }
    if (group.instanced !== entry.instanced) {
      throw new Error(`[gpucat] Interleaved attributes sharing buffer must have matching instanced flag.`);
    }
    group.attributes.push({
      type: entry.type,
      offset: entry.offset,
      shaderLocation: entry.location
    });
  }
  return [...nameGroups.values(), ...bufferGroups.values()];
}
function discover(roots) {
  const nodeIdToNode = /* @__PURE__ */ new Map();
  const nodeIdToUsages = /* @__PURE__ */ new Map();
  const visited = /* @__PURE__ */ new Set();
  const mutatedNodes = /* @__PURE__ */ new Set();
  const fnDefs = /* @__PURE__ */ new Map();
  const wgslFnDefs = /* @__PURE__ */ new Map();
  const structDefs = /* @__PURE__ */ new Map();
  const storageNames = /* @__PURE__ */ new Map();
  const textures = /* @__PURE__ */ new Map();
  const storageTextures = /* @__PURE__ */ new Map();
  const samplers = /* @__PURE__ */ new Map();
  const uniforms = /* @__PURE__ */ new Map();
  const storages = /* @__PURE__ */ new Map();
  const privateVars = /* @__PURE__ */ new Map();
  const workgroupVars = /* @__PURE__ */ new Map();
  const updateBeforeNodes = [];
  const updateAfterNodes = [];
  const updateNodes = [];
  function registerStructDef(def) {
    if (structDefs.has(def.wgslType))
      return;
    for (const nested of def.nestedDefs.values()) {
      registerStructDef(nested);
    }
    structDefs.set(def.wgslType, def);
  }
  function markTargetChain(rawNode) {
    const node2 = rawNode;
    mutatedNodes.add(node2.id);
    if (node2.kind === NodeKind.Field) {
      markTargetChain(node2.object);
    } else if (node2.kind === NodeKind.Index) {
      markTargetChain(node2.array);
    }
  }
  function registerSampler(samplerNode) {
    const key = samplerNode.settingsKey;
    if (!samplers.has(key)) {
      samplers.set(key, samplerNode);
    }
  }
  function registerTextureWithSampler(textureNode) {
    const binding = textureNode.bindingNode;
    const name = binding.textureId;
    if (!textures.has(name)) {
      textures.set(name, binding);
    }
    if (textureNode.samplingMode !== "load") {
      let samplerNode = textureNode.samplerNode;
      if (!samplerNode) {
        samplerNode = new SamplerNode(sampler$1, name, binding.group);
        textureNode.samplerNode = samplerNode;
      }
      registerSampler(samplerNode);
    }
  }
  function visit(rawNode) {
    const node2 = rawNode;
    nodeIdToUsages.set(node2.id, (nodeIdToUsages.get(node2.id) ?? 0) + 1);
    if (visited.has(node2.id))
      return;
    visited.add(node2.id);
    nodeIdToNode.set(node2.id, node2);
    if (node2.updateBeforeType !== "none" && node2.updateBefore) {
      updateBeforeNodes.push(node2);
    }
    if (node2.updateAfterType !== "none" && node2.updateAfter) {
      updateAfterNodes.push(node2);
    }
    if (node2.updateType !== "none" && node2.update) {
      updateNodes.push(node2);
    }
    if (node2.kind === NodeKind.Assign) {
      markTargetChain(node2.target);
    }
    if (node2.kind === NodeKind.Call && node2.fnNode) {
      const fn = node2.fnNode;
      if (!fnDefs.has(fn.fnName)) {
        const traced = fn.trace();
        fnDefs.set(fn.fnName, { fn, traced });
        visit(traced.body);
        visit(traced.output);
      }
    }
    if (node2.kind === NodeKind.Call && node2.wgslFnNode) {
      const fn = node2.wgslFnNode;
      const key = fn.code || `glsl:${fn.glslCode ?? ""}`;
      if (!wgslFnDefs.has(key)) {
        wgslFnDefs.set(key, fn);
        for (const inc of fn.includes) {
          if (inc.kind === NodeKind.WgslFunction) {
            const incKey = inc.code || `glsl:${inc.glslCode ?? ""}`;
            if (!wgslFnDefs.has(incKey))
              wgslFnDefs.set(incKey, inc);
          }
        }
      }
    }
    if (node2.kind === NodeKind.Storage) {
      if (!storageNames.has(node2.id)) {
        storageNames.set(node2.id, `_storage${storageNames.size}`);
      }
      const storageName = storageNames.get(node2.id);
      if (!storages.has(storageName)) {
        storages.set(storageName, node2);
      }
      walkTypeForStructs(node2.type, registerStructDef);
    }
    if (node2.kind === NodeKind.TextureBinding) {
      const name = node2.textureId;
      if (!textures.has(name)) {
        textures.set(name, node2);
      }
    }
    if (node2.kind === NodeKind.StorageTextureBinding) {
      const name = node2.textureId;
      if (!storageTextures.has(name)) {
        storageTextures.set(name, node2);
      }
    }
    if (node2.kind === NodeKind.Texture) {
      registerTextureWithSampler(node2);
    }
    if (node2.kind === NodeKind.CubeTexture) {
      registerTextureWithSampler(node2);
    }
    if (node2.kind === NodeKind.DepthTexture) {
      registerTextureWithSampler(node2);
    }
    if (node2.kind === NodeKind.ArrayTexture) {
      registerTextureWithSampler(node2);
    }
    if (node2.kind === NodeKind.Sampler) {
      registerSampler(node2);
    }
    if (node2.kind === NodeKind.Uniform) {
      const name = node2.name;
      const group = node2.group;
      if (!uniforms.has(name)) {
        uniforms.set(name, { node: node2, group });
      }
      walkTypeForStructs(node2.type, registerStructDef);
    }
    if (node2.kind === NodeKind.PrivateVar) {
      if (!privateVars.has(node2.id)) {
        privateVars.set(node2.id, node2);
      }
    }
    if (node2.kind === NodeKind.WorkgroupVar) {
      if (!workgroupVars.has(node2.id)) {
        workgroupVars.set(node2.id, node2);
      }
    }
    for (const child of getChildren(node2)) {
      visit(child);
    }
  }
  for (const root of roots) {
    visit(root);
  }
  return {
    nodeIdToNode,
    nodeIdToUsages,
    mutatedNodes,
    fnDefs,
    wgslFnDefs,
    structDefs,
    storageNames,
    updateBeforeNodes,
    updateAfterNodes,
    updateNodes,
    textures,
    storageTextures,
    samplers,
    uniforms,
    storages,
    privateVars,
    workgroupVars
  };
}
var NodeFrame = class {
  /**
   * Frame ID, incremented once per top-level render()/compute() call.
   * Used for FRAME-level update deduplication.
   */
  frameId = 0;
  /**
   * Render ID — a globally-unique id for the current render() call.
   * Multiple renders can happen per frame (shadows, reflections, VR).
   * Used for RENDER-level update deduplication, so it MUST be unique per render;
   * assign it only via {@link beginRender} (never `renderId++`).
   */
  renderId = 0;
  /**
   * Monotonic backing counter for renderId. Never reset, so ids are never reused.
   * Advance it via {@link beginRender} rather than mutating directly.
   */
  renderIdCounter = 0;
  /**
   * Begin a render scope: assign a fresh, globally-unique `renderId` and return the
   * previous one. A nested render passes the returned value to {@link endRender} to
   * restore its parent's scope on exit.
   *
   * Using a monotonic counter (rather than `renderId++`) is what keeps ids unique
   * across the save/restore: after a nested render restores the parent id, the next
   * render still gets a brand-new id instead of colliding with the nested one — a
   * collision would wrongly dedup-skip that render's RENDER-scope updates.
   */
  beginRender() {
    const previous = this.renderId;
    this.renderId = ++this.renderIdCounter;
    return previous;
  }
  /** End a nested render scope, restoring the parent render's `renderId`. */
  endRender(previousRenderId) {
    this.renderId = previousRenderId;
  }
  // Render Context (set before each update cycle)
  /**
   * The current renderer (backend-neutral contract).
   */
  renderer = null;
  /**
   * The current camera being rendered from.
   */
  camera = null;
  /**
   * The current object (mesh) being rendered.
   * Set for OBJECT-level updates.
   */
  object = null;
  /**
   * The current scene/object being rendered.
   */
  scene = null;
  /**
   * The current material being rendered.
   */
  material = null;
  /**
   * Render target width in pixels.
   */
  width = 0;
  /**
   * Render target height in pixels.
   */
  height = 0;
  // Deduplication Maps
  /**
   * Used to control Node.update() calls.
   * Maps nodes to their last update frame/render IDs.
   */
  updateMap = /* @__PURE__ */ new WeakMap();
  /**
   * Used to control Node.updateBefore() calls.
   */
  updateBeforeMap = /* @__PURE__ */ new WeakMap();
  /**
   * Used to control Node.updateAfter() calls.
   */
  updateAfterMap = /* @__PURE__ */ new WeakMap();
  // Methods
  _getMaps(map, node2) {
    let maps = map.get(node2);
    if (!maps) {
      maps = { frameId: -1, renderId: -1 };
      map.set(node2, maps);
    }
    return maps;
  }
  /**
   * Execute updateBefore for a node, respecting its updateBeforeType.
   */
  updateBeforeNode(node2) {
    const updateType = node2.updateBeforeType;
    if (updateType === "none")
      return;
    const maps = this._getMaps(this.updateBeforeMap, node2);
    if (updateType === "frame") {
      if (maps.frameId !== this.frameId) {
        const prev = maps.frameId;
        maps.frameId = this.frameId;
        if (node2.updateBefore(this) === false) {
          maps.frameId = prev;
        }
      }
    } else if (updateType === "render") {
      if (maps.renderId !== this.renderId) {
        const prev = maps.renderId;
        maps.renderId = this.renderId;
        if (node2.updateBefore(this) === false) {
          maps.renderId = prev;
        }
      }
    } else if (updateType === "object") {
      node2.updateBefore(this);
    }
  }
  /**
   * Execute update for a node, respecting its updateType.
   */
  updateNode(node2) {
    const updateType = node2.updateType;
    if (updateType === "none")
      return;
    const maps = this._getMaps(this.updateMap, node2);
    if (updateType === "frame") {
      if (maps.frameId !== this.frameId) {
        const prev = maps.frameId;
        maps.frameId = this.frameId;
        if (node2.update(this) === false) {
          maps.frameId = prev;
        }
      }
    } else if (updateType === "render") {
      if (maps.renderId !== this.renderId) {
        const prev = maps.renderId;
        maps.renderId = this.renderId;
        if (node2.update(this) === false) {
          maps.renderId = prev;
        }
      }
    } else if (updateType === "object") {
      node2.update(this);
    }
  }
  /**
   * Execute updateAfter for a node, respecting its updateAfterType.
   */
  updateAfterNode(node2) {
    const updateType = node2.updateAfterType;
    if (updateType === "none")
      return;
    const maps = this._getMaps(this.updateAfterMap, node2);
    if (updateType === "frame") {
      if (maps.frameId !== this.frameId) {
        const prev = maps.frameId;
        maps.frameId = this.frameId;
        if (node2.updateAfter(this) === false) {
          maps.frameId = prev;
        }
      }
    } else if (updateType === "render") {
      if (maps.renderId !== this.renderId) {
        const prev = maps.renderId;
        maps.renderId = this.renderId;
        if (node2.updateAfter(this) === false) {
          maps.renderId = prev;
        }
      }
    } else if (updateType === "object") {
      node2.updateAfter(this);
    }
  }
};
function createNodeFrame() {
  return new NodeFrame();
}
function createNodeManagerState() {
  return {
    nodeStates: /* @__PURE__ */ new WeakMap(),
    computeStates: /* @__PURE__ */ new Map(),
    nodeFrame: createNodeFrame()
  };
}
function getNodeFrameForRender(state, renderObject) {
  const frame2 = state.nodeFrame;
  frame2.object = renderObject.mesh;
  frame2.camera = renderObject.camera;
  frame2.material = renderObject.material;
  frame2.scene = renderObject.scene;
  return frame2;
}
function setNodeBuilderState(state, renderObject, nodeState) {
  state.nodeStates.set(renderObject, nodeState);
  renderObject.nodeBuilderState = nodeState;
}
function compileNodeState(state, renderObject, cacheKey, compile2) {
  const material = renderObject.material;
  const compileResult = compile2({
    vertex: material.vertex,
    fragment: material.fragment,
    depth: material.depth
  });
  const nodeState = createNodeBuilderState(compileResult, cacheKey, renderObject.renderContext);
  setNodeBuilderState(state, renderObject, nodeState);
  renderObject.materialVersion = material.version;
  renderObject.geometryVersion = renderObject.geometry.version;
  return { nodeState, compileResult };
}
function needsNodeUpdate(_state, renderObject) {
  if (!renderObject.nodeBuilderState)
    return true;
  return renderObject.material.version !== renderObject.materialVersion || renderObject.geometry.version !== renderObject.geometryVersion;
}
function updateBefore(state, renderObject) {
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState)
    return;
  const frame2 = getNodeFrameForRender(state, renderObject);
  for (const node2 of nodeState.updateBeforeNodes) {
    frame2.updateBeforeNode(node2);
  }
}
function updateForRender$1(state, renderObject) {
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState)
    return;
  const frame2 = getNodeFrameForRender(state, renderObject);
  for (const node2 of nodeState.updateNodes) {
    frame2.updateNode(node2);
  }
}
function updateAfter(state, renderObject) {
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState)
    return;
  const frame2 = getNodeFrameForRender(state, renderObject);
  for (const node2 of nodeState.updateAfterNodes) {
    frame2.updateAfterNode(node2);
  }
}
function getForCompute$1(state, computeNode, context) {
  let nodeState = state.computeStates.get(computeNode.id);
  if (!nodeState) {
    nodeState = compileComputeNode(state, computeNode, context);
  }
  return nodeState;
}
function updateForCompute(state, computeNode) {
  const nodeState = state.computeStates.get(computeNode.id);
  if (!nodeState)
    return;
  const frame2 = state.nodeFrame;
  for (const node2 of nodeState.updateNodes) {
    frame2.updateNode(node2);
  }
}
function compileComputeNode(state, computeNode, context) {
  const compileResult = compileCompute(computeNode);
  const updateNodes = [];
  for (const ug of compileResult.uniformGroups) {
    for (const member of ug.members) {
      const node2 = member.node;
      if (node2.update) {
        updateNodes.push({
          id: node2.id,
          updateType: node2.updateType ?? "frame",
          update: (frame2) => {
            node2.update(frame2);
            return true;
          }
        });
      }
    }
  }
  const nodeState = createNodeBuilderStateForCompute(compileResult, context);
  nodeState.updateNodes = updateNodes;
  state.computeStates.set(computeNode.id, nodeState);
  return nodeState;
}
function deleteForCompute(state, computeNode) {
  state.computeStates.delete(computeNode.id);
}
function sampleTypeForFormat(format, float32Filterable) {
  if (!format)
    return "float";
  if (format.endsWith("uint"))
    return "uint";
  if (format.endsWith("sint"))
    return "sint";
  if (format === "r32float" || format === "rg32float" || format === "rgba32float") {
    return float32Filterable ? "float" : "unfilterable-float";
  }
  return "float";
}
function textureBindingLayout(entry, float32Filterable) {
  const wgslType = entry.type;
  const layout = {};
  if (wgslType.includes("cube_array"))
    layout.viewDimension = "cube-array";
  else if (wgslType.includes("cube"))
    layout.viewDimension = "cube";
  else if (wgslType.includes("2d_array"))
    layout.viewDimension = "2d-array";
  else if (wgslType.includes("3d"))
    layout.viewDimension = "3d";
  const isMultisampled = wgslType.includes("multisampled");
  if (isMultisampled)
    layout.multisampled = true;
  if (wgslType.startsWith("texture_depth")) {
    layout.sampleType = "depth";
  } else if (isMultisampled) {
    layout.sampleType = "unfilterable-float";
  } else {
    const format = entry.node.value?.format;
    layout.sampleType = format ? sampleTypeForFormat(format, float32Filterable) : "float";
  }
  return layout;
}
function samplerBindingType(entry) {
  if (entry.type === "sampler_comparison")
    return "comparison";
  const sampler3 = entry.samplerNode?.value;
  if (sampler3?.compare)
    return "comparison";
  if (sampler3 && sampler3.minFilter === "nearest" && sampler3.magFilter === "nearest" && sampler3.mipmapFilter === "nearest") {
    return "non-filtering";
  }
  return "filtering";
}
function createBindGroupLayoutCache() {
  return { cache: /* @__PURE__ */ new Map() };
}
function getBindGroupLayout(cache, device, entries) {
  const key = makeBindGroupLayoutKey(entries);
  let layout = cache.cache.get(key);
  if (!layout) {
    layout = device.createBindGroupLayout({ entries });
    cache.cache.set(key, layout);
  }
  return layout;
}
function makeBindGroupLayoutKey(entries) {
  const normalized = entries.map((e) => ({
    b: e.binding,
    v: e.visibility,
    buf: e.buffer ? { t: e.buffer.type } : null,
    sam: e.sampler ? { t: e.sampler.type } : null,
    tex: e.texture ? { s: e.texture.sampleType, v: e.texture.viewDimension } : null,
    stor: e.storageTexture ? { f: e.storageTexture.format, a: e.storageTexture.access, v: e.storageTexture.viewDimension } : null
  }));
  return hashString(JSON.stringify(normalized));
}
function hashString(str4) {
  let hash = 5381;
  for (let i = 0; i < str4.length; i++) {
    hash = (hash << 5) + hash + str4.charCodeAt(i);
    hash |= 0;
  }
  return (hash >>> 0).toString(36);
}
function buildComputeBindGroupLayouts(device, bindings, layoutCache2) {
  const vis = GPUShaderStage.COMPUTE;
  const float32Filterable = device.features.has("float32-filterable");
  const sortedBindings = [...bindings].sort((a, b) => a.groupIndex - b.groupIndex);
  const layouts = [];
  for (const bindGroup of sortedBindings) {
    const entries = [];
    for (const binding of bindGroup.bindings) {
      switch (binding.kind) {
        case "uniform":
          entries.push({
            binding: binding.block.binding,
            visibility: vis,
            buffer: { type: "uniform" }
          });
          break;
        case "storage":
          entries.push({
            binding: binding.entry.binding,
            visibility: vis,
            buffer: {
              type: binding.entry.access === "read_write" ? "storage" : "read-only-storage"
            }
          });
          break;
        case "texture": {
          entries.push({
            binding: binding.entry.binding,
            visibility: vis,
            texture: textureBindingLayout(binding.entry, float32Filterable)
          });
          break;
        }
        case "storageTexture": {
          const access = binding.entry.access === "write" ? "write-only" : binding.entry.access === "read_write" ? "read-write" : "read-only";
          const viewDimension = binding.entry.dim === "1d" ? "1d" : binding.entry.dim === "2d_array" ? "2d-array" : binding.entry.dim === "3d" ? "3d" : "2d";
          entries.push({
            binding: binding.entry.binding,
            visibility: vis,
            storageTexture: {
              access,
              format: binding.entry.format,
              viewDimension
            }
          });
          break;
        }
        case "sampler":
          entries.push({
            binding: binding.entry.binding,
            visibility: vis,
            sampler: { type: samplerBindingType(binding.entry) }
          });
          break;
      }
    }
    entries.sort((a, b) => a.binding - b.binding);
    layouts.push(getBindGroupLayout(layoutCache2, device, entries));
  }
  return layouts;
}
var DEPTH_FORMAT = "depth24plus";
var DEPTH_STENCIL_FORMAT = "depth24plus-stencil8";
function formatHasStencil(format) {
  return format.includes("stencil");
}
function stencilFaceState(material, back = false) {
  const b = back ? material.stencilBack : null;
  return {
    compare: b?.func ?? material.stencilFunc,
    failOp: b?.fail ?? material.stencilFail,
    depthFailOp: b?.zFail ?? material.stencilZFail,
    passOp: b?.zPass ?? material.stencilZPass
  };
}
function createPipelinesState(bindGroupLayoutCache) {
  return {
    bindGroupLayoutCache,
    renderPipelines: /* @__PURE__ */ new Map(),
    computePipelines: /* @__PURE__ */ new Map(),
    canvasFormat: "bgra8unorm",
    canvasDepthFormat: DEPTH_FORMAT
  };
}
function getRenderContextColorFormats(renderContext, canvasFormat) {
  const rt = renderContext.renderTarget;
  if (rt === null)
    return [canvasFormat];
  const out = [];
  for (const tex of rt.textures)
    out.push(tex.format);
  return out;
}
function getRenderContextDepthFormat(renderContext, canvasDepthFormat) {
  const rt = renderContext.renderTarget;
  if (rt === null)
    return canvasDepthFormat;
  return rt._depthAttachment ? rt._depthAttachment.format : null;
}
function getForRender(state, device, renderObject, bindGroupLayouts, promises = null) {
  const colorFormats = getRenderContextColorFormats(renderObject.renderContext, state.canvasFormat);
  const depthFormat = getRenderContextDepthFormat(renderObject.renderContext, state.canvasDepthFormat);
  const cacheKey = getCachedPipelineKey(renderObject, renderObject.renderContext.sampleCount, colorFormats, depthFormat);
  let entry = state.renderPipelines.get(cacheKey);
  if (entry)
    return entry;
  const nodeState = renderObject.nodeBuilderState;
  entry = {
    pipeline: null,
    cacheKey
  };
  state.renderPipelines.set(cacheKey, entry);
  const descriptor = buildRenderPipelineDescriptor(device, renderObject, nodeState, bindGroupLayouts, colorFormats, depthFormat);
  if (promises === null) {
    entry.pipeline = device.createRenderPipeline(descriptor);
  } else {
    const p = (async () => {
      try {
        entry.pipeline = await device.createRenderPipelineAsync(descriptor);
      } catch (err) {
        console.error("[pipelines] render pipeline compilation failed:", err);
      }
    })();
    promises.push(p);
  }
  return entry;
}
function buildRenderPipelineDescriptor(device, renderObject, nodeState, bindGroupLayouts, colorFormats, depthFormat) {
  const material = renderObject.material;
  const geometry = renderObject.geometry;
  const renderContext = renderObject.renderContext;
  const vertexBufferLayouts = buildVertexBufferLayouts(geometry, nodeState);
  const pipelineLayout = device.createPipelineLayout({
    bindGroupLayouts
  });
  const shaderCode = nodeState.vertexCode;
  const shaderModule = device.createShaderModule({
    code: shaderCode
  });
  shaderModule.getCompilationInfo().then((info) => {
    for (const msg of info.messages) {
      if (msg.type === "error") {
        console.error(`[gpucat shader error] line ${msg.lineNum}: ${msg.message}
${shaderCode}`);
      }
    }
  });
  const materialBlending = material.transparent ? material.blend ?? getDefaultBlendState() : void 0;
  const targetCount = getTargetCount(material.fragment);
  const textures = renderContext.renderTarget?.textures ?? null;
  const mrt = renderContext.mrt;
  const colorTargets = [];
  for (let i = 0; i < targetCount; i++) {
    let blend;
    if (mrt !== null && textures !== null) {
      const blendMode = mrt.getBlendMode(textures[i]?.name ?? "");
      if (blendMode.blending === "material") {
        blend = materialBlending;
      } else if (blendMode.blending !== "no") {
        blend = _getBlending(blendMode);
      }
    } else {
      blend = materialBlending;
    }
    colorTargets.push({
      format: colorFormats[i] ?? colorFormats[0],
      blend,
      writeMask: material.colorWrite ? GPUColorWrite.ALL : 0
    });
  }
  const hasFragDepth = material.depth != null;
  const fragment = targetCount > 0 || hasFragDepth ? {
    module: shaderModule,
    entryPoint: "fs_main",
    targets: colorTargets
  } : void 0;
  return {
    layout: pipelineLayout,
    vertex: {
      module: shaderModule,
      entryPoint: "vs_main",
      buffers: vertexBufferLayouts
    },
    fragment,
    primitive: {
      topology: "triangle-list",
      cullMode: material.cullMode,
      frontFace: "ccw"
    },
    depthStencil: depthFormat ? {
      format: depthFormat,
      depthWriteEnabled: material.depthWrite,
      depthCompare: material.depthTest ? material.depthCompare : "always",
      depthBias: material.depthBias,
      depthBiasSlopeScale: material.depthBiasSlopeScale,
      depthBiasClamp: material.depthBiasClamp,
      // Stencil state is only valid on a stencil-capable format; when the material doesn't
      // opt in, the fields are omitted and WebGPU applies its no-op defaults (always/keep).
      ...formatHasStencil(depthFormat) && material.stencilTest ? {
        stencilFront: stencilFaceState(material),
        stencilBack: stencilFaceState(material, true),
        stencilReadMask: material.stencilReadMask,
        stencilWriteMask: material.stencilWriteMask
      } : {}
    } : void 0,
    multisample: {
      count: renderContext.sampleCount >= 4 ? 4 : 1,
      alphaToCoverageEnabled: material.alphaToCoverage
    }
  };
}
function getForCompute(state, device, nodes, node2, computeContext, promises = null) {
  const key = node2.id;
  let entry = state.computePipelines.get(key);
  if (entry)
    return entry;
  if (!node2._onDispose) {
    node2._onDispose = () => {
      deleteForCompute(nodes, node2);
      state.computePipelines.delete(node2.id);
    };
  }
  const nodeBuilderState = getForCompute$1(nodes, node2, computeContext);
  const bindGroupLayouts = buildComputeBindGroupLayouts(device, nodeBuilderState.bindings, state.bindGroupLayoutCache);
  const pipelineLayout = device.createPipelineLayout({ bindGroupLayouts });
  const shaderModule = device.createShaderModule({ code: nodeBuilderState.computeCode });
  entry = {
    pipeline: null,
    nodeBuilderState
  };
  state.computePipelines.set(key, entry);
  const descriptor = {
    layout: pipelineLayout,
    compute: { module: shaderModule, entryPoint: "cs_main" }
  };
  if (promises === null) {
    entry.pipeline = device.createComputePipeline(descriptor);
  } else {
    const p = (async () => {
      try {
        entry.pipeline = await device.createComputePipelineAsync(descriptor);
      } catch (err) {
        console.error("[pipelines] compute pipeline compilation failed:", err);
      }
    })();
    promises.push(p);
  }
  return entry;
}
function getTargetCount(fragmentNode) {
  if (!fragmentNode)
    return 0;
  if (fragmentNode.kind === NodeKind.OutputStruct || fragmentNode.kind === NodeKind.MRT) {
    return Math.max(1, fragmentNode.members.length);
  }
  return 1;
}
function getCachedPipelineKey(renderObject, samples, colorFormats, depthFormat) {
  const currentVersion = renderObject.material.version;
  if (renderObject._cachedPipelineKey !== null && renderObject._pipelineKeyVersion === currentVersion) {
    return renderObject._cachedPipelineKey;
  }
  const key = makeRenderPipelineKey(renderObject.material, samples, colorFormats, depthFormat, renderObject.renderContext.mrt);
  renderObject._cachedPipelineKey = key;
  renderObject._pipelineKeyVersion = currentVersion;
  return key;
}
function makeRenderPipelineKey(material, samples, formats, depthFormat, mrt) {
  const posId = material.vertex ? material.vertex.id : "__default__";
  const colId = material.fragment ? material.fragment.id : "__depthOnly__";
  const depId = material.depth ? material.depth.id : "__none__";
  const rs = [
    material.transparent ? 1 : 0,
    material.colorWrite ? 1 : 0,
    material.depthWrite ? 1 : 0,
    material.depthTest ? 1 : 0,
    material.depthCompare,
    material.cullMode,
    material.alphaToCoverage ? 1 : 0,
    material.depthBias,
    material.depthBiasSlopeScale,
    material.depthBiasClamp,
    // Stencil state baked into the pipeline (stencilRef is dynamic, set via setStencilReference).
    material.stencilTest ? 1 : 0,
    material.stencilFunc,
    material.stencilReadMask,
    material.stencilWriteMask,
    material.stencilFail,
    material.stencilZFail,
    material.stencilZPass,
    material.stencilBack ? JSON.stringify(material.stencilBack) : "none",
    getTargetCount(material.fragment),
    samples,
    formats.join(","),
    depthFormat ?? "none",
    material.blend ? JSON.stringify(material.blend) : "none",
    mrt ? `mrt${mrt.id}` : "none"
  ].join("|");
  return `${posId}::${colId}::${depId}::${rs}`;
}
function buildVertexBufferLayouts(geometry, nodeState) {
  const layouts = [];
  for (const group of nodeState.vertexBufferGroups) {
    const gpuAttributes = [];
    for (const attr of group.attributes) {
      const format = wgslTypeToVertexFormat(attr.type);
      gpuAttributes.push({
        format,
        offset: attr.offset,
        shaderLocation: attr.shaderLocation
      });
    }
    let arrayStride;
    if (group.stride > 0) {
      arrayStride = group.stride;
    } else if (group.name !== null) {
      const buffer = geometry.buffers.get(group.name);
      if (!buffer)
        continue;
      arrayStride = getBytesPerElement(buffer.format);
    } else {
      const firstAttr = group.attributes[0];
      arrayStride = wgslTypeItemSize(firstAttr.type) * 4;
    }
    layouts.push({
      arrayStride,
      stepMode: group.instanced ? "instance" : "vertex",
      attributes: gpuAttributes
    });
  }
  return layouts;
}
function getBytesPerElement(format) {
  if (!format)
    return 16;
  const formatSizes = {
    float32: 4,
    float32x2: 8,
    float32x3: 12,
    float32x4: 16,
    sint32: 4,
    sint32x2: 8,
    sint32x3: 12,
    sint32x4: 16,
    uint32: 4,
    uint32x2: 8,
    uint32x3: 12,
    uint32x4: 16,
    sint16x2: 4,
    sint16x4: 8,
    uint16x2: 4,
    uint16x4: 8,
    sint8x2: 2,
    sint8x4: 4,
    uint8x2: 2,
    uint8x4: 4
  };
  return formatSizes[format] ?? 16;
}
function wgslTypeToVertexFormat(type) {
  switch (type) {
    case "f32":
      return "float32";
    case "vec2f":
      return "float32x2";
    case "vec3f":
      return "float32x3";
    case "vec4f":
      return "float32x4";
    case "i32":
      return "sint32";
    case "vec2i":
      return "sint32x2";
    case "vec3i":
      return "sint32x3";
    case "vec4i":
      return "sint32x4";
    case "u32":
      return "uint32";
    case "vec2u":
      return "uint32x2";
    case "vec3u":
      return "uint32x3";
    case "vec4u":
      return "uint32x4";
    default:
      return "float32x4";
  }
}
function wgslTypeItemSize(type) {
  switch (type) {
    case "f32":
    case "i32":
    case "u32":
      return 1;
    case "vec2f":
    case "vec2i":
    case "vec2u":
      return 2;
    case "vec3f":
    case "vec3i":
    case "vec3u":
      return 3;
    case "vec4f":
    case "vec4i":
    case "vec4u":
      return 4;
    default:
      return 4;
  }
}
function getDefaultBlendState() {
  return {
    color: {
      srcFactor: "src-alpha",
      dstFactor: "one-minus-src-alpha",
      operation: "add"
    },
    alpha: {
      srcFactor: "one",
      dstFactor: "one-minus-src-alpha",
      operation: "add"
    }
  };
}
var _add = (srcRGB, dstRGB, srcA, dstA) => ({
  color: { srcFactor: srcRGB, dstFactor: dstRGB, operation: "add" },
  alpha: { srcFactor: srcA, dstFactor: dstA, operation: "add" }
});
function _getBlending(blendMode) {
  const { blending, premultiplyAlpha: pm } = blendMode;
  if (blending === "custom") {
    const { blendSrc, blendDst, blendEquation } = blendMode;
    return {
      color: { srcFactor: blendSrc, dstFactor: blendDst, operation: blendEquation },
      alpha: {
        srcFactor: blendMode.blendSrcAlpha ?? blendSrc,
        dstFactor: blendMode.blendDstAlpha ?? blendDst,
        operation: blendMode.blendEquationAlpha ?? blendEquation
      }
    };
  }
  switch (blending) {
    case "normal":
      return pm ? _add("one", "one-minus-src-alpha", "one", "one-minus-src-alpha") : _add("src-alpha", "one-minus-src-alpha", "one", "one-minus-src-alpha");
    case "additive":
      return pm ? _add("one", "one", "one", "one") : _add("src-alpha", "one", "one", "one");
    case "subtractive":
      if (pm)
        return _add("zero", "one-minus-src", "zero", "one");
      break;
    case "multiply":
      if (pm)
        return _add("dst", "one-minus-src-alpha", "zero", "one");
      break;
  }
  console.error(`[pipelines] ${blending} blending requires premultiplyAlpha=true.`);
  return getDefaultBlendState();
}
var _geometry = /* @__PURE__ */ createFullscreenTriangleGeometry();
var _camera = /* @__PURE__ */ new Camera();
_camera.name = "__quadCamera__";
var QuadMesh = class extends Mesh {
  /**
   * The camera used to render the quad mesh.
   */
  camera = _camera;
  /**
   * Type flag for identification.
   */
  isQuadMesh = true;
  /**
   * @param material - The material to render the quad with.
   */
  constructor(material) {
    super(_geometry, material);
    this.name = "__quadMesh__";
  }
  /**
   * Renders the quad mesh to the renderer's current target.
   *
   * Uses the renderer's current state:
   * - Canvas target (set via `renderer.setCanvasTarget()`)
   * - Render target (set via `renderer.setRenderTarget()`)
   * - Clear color
   * - MSAA samples (only for default canvas target)
   *
   * @param renderer - The renderer.
   * @param passId - Optional pass label (inspector + GPU tooling). Defaults to the renderer's `'render'`.
   */
  render(renderer2, passId) {
    renderer2.render(this, this.camera, passId);
  }
};
var CanvasTarget = class {
  /** The canvas this target wraps. An `OffscreenCanvas` is accepted for headless/worker use. */
  canvas;
  /**
   * True when this is the renderer's default (main) canvas target.
   * Set by the renderer after construction; the inspector preview targets are not default.
   * The renderer sets isDefaultCanvasTarget = true on the initial target.
   */
  isDefaultCanvasTarget = false;
  /** Width in logical pixels. */
  _width;
  /** Height in logical pixels. */
  _height;
  /** Pixel ratio for high-DPI displays. */
  _pixelRatio = 1;
  /** Alpha compositing mode for the canvas. */
  alphaMode;
  constructor(canvas3, opts = {}) {
    this.canvas = canvas3;
    this._width = canvas3.width;
    this._height = canvas3.height;
    this.alphaMode = opts.alphaMode ?? "opaque";
  }
  /**
   * Get the pixel ratio.
   */
  getPixelRatio() {
    return this._pixelRatio;
  }
  /**
   * Set the pixel ratio and resize the canvas to match.
   */
  setPixelRatio(value) {
    if (this._pixelRatio === value)
      return;
    this._pixelRatio = value;
    this.setSize(this._width, this._height);
  }
  /**
   * Returns the drawing buffer size in physical pixels (honors pixel ratio).
   */
  getDrawingBufferSize() {
    return {
      width: Math.floor(this._width * this._pixelRatio),
      height: Math.floor(this._height * this._pixelRatio)
    };
  }
  /**
   * Returns the size in logical pixels (does not honor pixel ratio).
   */
  getSize() {
    return { width: this._width, height: this._height };
  }
  /**
   * Set the size of the canvas in logical pixels.
   * Updates canvas.width/height (physical) and fires 'resize'.
   */
  setSize(width, height, updateStyle = true) {
    this._width = width;
    this._height = height;
    this.canvas.width = Math.floor(width * this._pixelRatio);
    this.canvas.height = Math.floor(height * this._pixelRatio);
    if (updateStyle && "style" in this.canvas) {
      this.canvas.style.width = `${width}px`;
      this.canvas.style.height = `${height}px`;
    }
  }
  /**
   * Set the drawing buffer size directly (width, height, pixelRatio all at once).
   */
  setDrawingBufferSize(width, height, pixelRatio) {
    this._width = width;
    this._height = height;
    this._pixelRatio = pixelRatio;
    this.canvas.width = Math.floor(width * pixelRatio);
    this.canvas.height = Math.floor(height * pixelRatio);
    this.setSize(width, height, false);
  }
  /**
   * Dispose this target. The backend owns the graphics context and releases it separately.
   */
  dispose() {
  }
};
function createRenderObjectGpuCache() {
  return {
    data: /* @__PURE__ */ new WeakMap()
  };
}
function createRenderObjectGpu() {
  return {
    pipeline: null,
    bindGroups: null,
    vertexBuffers: null,
    indexBuffer: null
  };
}
function getRenderObjectGpu(cache, renderObject) {
  let gpu = cache.data.get(renderObject);
  if (!gpu) {
    gpu = createRenderObjectGpu();
    cache.data.set(renderObject, gpu);
  }
  return gpu;
}
var MIPMAP_SHADER = (
  /* wgsl */
  `
struct Varys {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
}

@group(0) @binding(0) var imgSampler: sampler;
@group(0) @binding(1) var img: texture_2d<f32>;

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> Varys {
    // Fullscreen triangle: vertices at (-1,-1), (3,-1), (-1,3)
    var pos = array<vec2f, 3>(
        vec2f(-1.0, -1.0),
        vec2f(3.0, -1.0),
        vec2f(-1.0, 3.0)
    );

    var out: Varys;
    out.position = vec4f(pos[vertexIndex], 0.0, 1.0);
    // UV: map clip space to texture space
    // Clip Y=-1 (bottom) -> V=1, Clip Y=+1 (top) -> V=0
    out.uv = pos[vertexIndex] * vec2f(0.5, -0.5) + vec2f(0.5, 0.5);
    return out;
}

@fragment
fn fs_main(v: Varys) -> @location(0) vec4f {
    return textureSample(img, imgSampler, v.uv);
}
`
);
var MIPMAP_CUBE_SHADER = (
  /* wgsl */
  `
struct Varys {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) @interpolate(flat) face: u32,
}

@group(0) @binding(0) var imgSampler: sampler;
@group(0) @binding(1) var img: texture_cube<f32>;
@group(0) @binding(2) var<uniform> faceIndex: u32;

// Face direction matrices - convert 2D UV to 3D cube direction
// Each row: [right.x, up.x, forward.x], [right.y, up.y, forward.y], [right.z, up.z, forward.z]
const FACE_DIRS = array<mat3x3f, 6>(
    mat3x3f(vec3f( 0,  0, -1), vec3f( 0, -1,  0), vec3f( 1,  0,  0)),  // +X
    mat3x3f(vec3f( 0,  0,  1), vec3f( 0, -1,  0), vec3f(-1,  0,  0)),  // -X
    mat3x3f(vec3f( 1,  0,  0), vec3f( 0,  0,  1), vec3f( 0,  1,  0)),  // +Y
    mat3x3f(vec3f( 1,  0,  0), vec3f( 0,  0, -1), vec3f( 0, -1,  0)),  // -Y
    mat3x3f(vec3f( 1,  0,  0), vec3f( 0, -1,  0), vec3f( 0,  0,  1)),  // +Z
    mat3x3f(vec3f(-1,  0,  0), vec3f( 0, -1,  0), vec3f( 0,  0, -1)),  // -Z
);

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> Varys {
    var pos = array<vec2f, 3>(
        vec2f(-1.0, -1.0),
        vec2f(3.0, -1.0),
        vec2f(-1.0, 3.0)
    );

    var out: Varys;
    out.position = vec4f(pos[vertexIndex], 0.0, 1.0);
    out.uv = pos[vertexIndex] * vec2f(0.5, -0.5) + vec2f(0.5, 0.5);
    out.face = faceIndex;
    return out;
}

@fragment
fn fs_cube(v: Varys) -> @location(0) vec4f {
    // Convert UV to direction using face matrix
    let uv = v.uv * 2.0 - 1.0;
    let dir = FACE_DIRS[v.face] * vec3f(uv, 1.0);
    return textureSample(img, imgSampler, normalize(dir));
}
`
);
function createMipmapState(device) {
  const sampler3 = device.createSampler({
    minFilter: "linear",
    magFilter: "linear"
  });
  const shaderModule2D = device.createShaderModule({
    label: "mipmap-2d",
    code: MIPMAP_SHADER
  });
  const shaderModuleCube = device.createShaderModule({
    label: "mipmap-cube",
    code: MIPMAP_CUBE_SHADER
  });
  const faceIndexBuffer = device.createBuffer({
    label: "mipmap-face-index",
    size: 4,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
  });
  return {
    device,
    sampler: sampler3,
    pipelines2D: /* @__PURE__ */ new Map(),
    pipelinesCube: /* @__PURE__ */ new Map(),
    shaderModule2D,
    shaderModuleCube,
    faceIndexBuffer
  };
}
function getPipeline2D(state, format) {
  let pipeline = state.pipelines2D.get(format);
  if (pipeline)
    return pipeline;
  pipeline = state.device.createRenderPipeline({
    label: `mipmap-2d-${format}`,
    layout: "auto",
    vertex: {
      module: state.shaderModule2D,
      entryPoint: "vs_main"
    },
    fragment: {
      module: state.shaderModule2D,
      entryPoint: "fs_main",
      targets: [{ format }]
    },
    primitive: {
      topology: "triangle-list"
    }
  });
  state.pipelines2D.set(format, pipeline);
  return pipeline;
}
function getPipelineCube(state, format) {
  let pipeline = state.pipelinesCube.get(format);
  if (pipeline)
    return pipeline;
  pipeline = state.device.createRenderPipeline({
    label: `mipmap-cube-${format}`,
    layout: "auto",
    vertex: {
      module: state.shaderModuleCube,
      entryPoint: "vs_main"
    },
    fragment: {
      module: state.shaderModuleCube,
      entryPoint: "fs_cube",
      targets: [{ format }]
    },
    primitive: {
      topology: "triangle-list"
    }
  });
  state.pipelinesCube.set(format, pipeline);
  return pipeline;
}
function generateMipmaps2D(state, texture2, encoder) {
  const { device, sampler: sampler3 } = state;
  const format = texture2.format;
  const mipLevelCount2 = texture2.mipLevelCount;
  if (mipLevelCount2 <= 1)
    return;
  const pipeline = getPipeline2D(state, format);
  const ownEncoder = !encoder;
  encoder = encoder ?? device.createCommandEncoder({ label: "mipmap-encoder" });
  for (let mipLevel = 1; mipLevel < mipLevelCount2; mipLevel++) {
    const srcView = texture2.createView({
      baseMipLevel: mipLevel - 1,
      mipLevelCount: 1
    });
    const dstView = texture2.createView({
      baseMipLevel: mipLevel,
      mipLevelCount: 1
    });
    const bindGroup = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: sampler3 },
        { binding: 1, resource: srcView }
      ]
    });
    const pass2 = encoder.beginRenderPass({
      colorAttachments: [
        {
          view: dstView,
          loadOp: "clear",
          storeOp: "store"
        }
      ]
    });
    pass2.setPipeline(pipeline);
    pass2.setBindGroup(0, bindGroup);
    pass2.draw(3);
    pass2.end();
  }
  if (ownEncoder) {
    device.queue.submit([encoder.finish()]);
  }
}
function generateMipmapsCube(state, texture2, encoder) {
  const { device, sampler: sampler3, faceIndexBuffer } = state;
  const format = texture2.format;
  const mipLevelCount2 = texture2.mipLevelCount;
  if (mipLevelCount2 <= 1)
    return;
  const pipeline = getPipelineCube(state, format);
  const ownEncoder = !encoder;
  encoder = encoder ?? device.createCommandEncoder({ label: "mipmap-cube-encoder" });
  for (let mipLevel = 1; mipLevel < mipLevelCount2; mipLevel++) {
    const srcView = texture2.createView({
      dimension: "cube",
      baseMipLevel: mipLevel - 1,
      mipLevelCount: 1
    });
    for (let face = 0; face < 6; face++) {
      device.queue.writeBuffer(faceIndexBuffer, 0, new Uint32Array([face]));
      const dstView = texture2.createView({
        dimension: "2d",
        baseMipLevel: mipLevel,
        mipLevelCount: 1,
        baseArrayLayer: face,
        arrayLayerCount: 1
      });
      const bindGroup = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: sampler3 },
          { binding: 1, resource: srcView },
          { binding: 2, resource: { buffer: faceIndexBuffer } }
        ]
      });
      const pass2 = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: dstView,
            loadOp: "clear",
            storeOp: "store"
          }
        ]
      });
      pass2.setPipeline(pipeline);
      pass2.setBindGroup(0, bindGroup);
      pass2.draw(3);
      pass2.end();
    }
  }
  if (ownEncoder) {
    device.queue.submit([encoder.finish()]);
  }
}
function generateMipmapsArray(state, texture2, layerCount, encoder) {
  const { device, sampler: sampler3 } = state;
  const format = texture2.format;
  const mipLevelCount2 = texture2.mipLevelCount;
  if (mipLevelCount2 <= 1)
    return;
  const pipeline = getPipeline2D(state, format);
  const ownEncoder = !encoder;
  encoder = encoder ?? device.createCommandEncoder({ label: "mipmap-array-encoder" });
  for (let mipLevel = 1; mipLevel < mipLevelCount2; mipLevel++) {
    for (let layer = 0; layer < layerCount; layer++) {
      const srcView = texture2.createView({
        dimension: "2d",
        baseMipLevel: mipLevel - 1,
        mipLevelCount: 1,
        baseArrayLayer: layer,
        arrayLayerCount: 1
      });
      const dstView = texture2.createView({
        dimension: "2d",
        baseMipLevel: mipLevel,
        mipLevelCount: 1,
        baseArrayLayer: layer,
        arrayLayerCount: 1
      });
      const bindGroup = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: sampler3 },
          { binding: 1, resource: srcView }
        ]
      });
      const pass2 = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: dstView,
            loadOp: "clear",
            storeOp: "store"
          }
        ]
      });
      pass2.setPipeline(pipeline);
      pass2.setBindGroup(0, bindGroup);
      pass2.draw(3);
      pass2.end();
    }
  }
  if (ownEncoder) {
    device.queue.submit([encoder.finish()]);
  }
}
function generateMipmaps(state, texture2, isCube2 = false, arrayLayerCount = 0, encoder) {
  if (isCube2) {
    generateMipmapsCube(state, texture2, encoder);
  } else if (arrayLayerCount > 1) {
    generateMipmapsArray(state, texture2, arrayLayerCount, encoder);
  } else {
    generateMipmaps2D(state, texture2, encoder);
  }
}
function disposeMipmapState(state) {
  state.faceIndexBuffer.destroy();
  state.pipelines2D.clear();
  state.pipelinesCube.clear();
}
function collapseUpdateRanges(ranges, unitsPerRow) {
  let min4 = Number.POSITIVE_INFINITY;
  let max4 = Number.NEGATIVE_INFINITY;
  for (const r of ranges) {
    if (r.count <= 0)
      continue;
    if (r.start < min4)
      min4 = r.start;
    if (r.start + r.count - 1 > max4)
      max4 = r.start + r.count - 1;
  }
  if (!Number.isFinite(min4))
    return null;
  const rowStart = Math.floor(min4 / unitsPerRow);
  const rowEnd = Math.floor(max4 / unitsPerRow);
  return { rowStart, rowCount: rowEnd - rowStart + 1 };
}
function createSwapchainDepthTexture(device, width, height, sampleCount, format = "depth24plus") {
  return device.createTexture({
    size: [width, height],
    format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
    sampleCount
  });
}
function createSwapchainMsaaTexture(device, width, height, format, sampleCount) {
  return device.createTexture({
    size: [width, height],
    format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
    sampleCount
  });
}
function createTextureCache() {
  return {
    textureMap: /* @__PURE__ */ new WeakMap(),
    samplerCache: /* @__PURE__ */ new Map(),
    defaultTextures: /* @__PURE__ */ new Map(),
    mipmapState: null,
    textureCount: 0,
    samplerCount: 0
  };
}
function setupDispose(cache, texture2) {
  if (texture2._onDispose)
    return;
  texture2._onDispose = () => {
    const data = cache.textureMap.get(texture2);
    if (data && !data.isDefaultTexture) {
      data.texture.destroy();
      data.msaaTexture?.destroy();
    }
  };
}
function getMipmapState(cache, device) {
  if (!cache.mipmapState) {
    cache.mipmapState = createMipmapState(device);
  }
  return cache.mipmapState;
}
function generateTextureMipmaps(cache, device, texture2) {
  const data = cache.textureMap.get(texture2);
  if (!data || data.isDefaultTexture)
    return;
  if (data.texture.mipLevelCount <= 1)
    return;
  const isCube2 = texture2.viewDimension === "cube" || texture2.viewDimension === "cube-array";
  const isArray = texture2.viewDimension === "2d-array";
  const mipmapState = getMipmapState(cache, device);
  generateMipmaps(mipmapState, data.texture, isCube2, isArray ? texture2.depthOrArrayLayers : 0);
}
function uploadPartialTextureData(device, texture2, data, span) {
  const source = texture2.source;
  if (!source || !source.data || !isTypedArrayData(source.data))
    return;
  const view2 = source.data.data;
  const width = texture2.width;
  const bytesPerPixel = getBytesPerPixel(texture2.format);
  const bytesPerRow = width * bytesPerPixel;
  const { y0, rows } = span;
  device.queue.writeTexture({ texture: data.texture, origin: { x: 0, y: y0, z: 0 } }, view2.buffer, { offset: view2.byteOffset + y0 * bytesPerRow, bytesPerRow, rowsPerImage: rows }, [width, rows]);
}
function updateTexture$1(cache, device, texture2) {
  let data = cache.textureMap.get(texture2);
  if (data?.initialized && data.version === texture2.version) {
    return data;
  }
  if (data?.initialized && !data.isDefaultTexture && !texture2.needsFullUpload && texture2.updateRanges.length > 0 && texture2.viewDimension === "2d" && !texture2.type.type.startsWith("texture_storage_") && data.texture.width === texture2.width && data.texture.height === texture2.height && isSourceReady(texture2.source) && isTypedArrayData(texture2.source?.data ?? null)) {
    const span = collapseUpdateRanges(texture2.updateRanges, texture2.width);
    if (span && span.rowCount <= texture2.height / 2) {
      uploadPartialTextureData(device, texture2, data, { y0: span.rowStart, rows: span.rowCount });
      texture2.updateRanges.length = 0;
      data.version = texture2.version;
      return data;
    }
  }
  const isCube2 = texture2.viewDimension === "cube" || texture2.viewDimension === "cube-array";
  const isArray = texture2.viewDimension === "2d-array";
  const isStorage = texture2.type.type.startsWith("texture_storage_");
  if (isStorage) {
    if (data && data.version === texture2.version) {
      return data;
    }
    const gpuTextureResource = createGPUTexture(device, texture2);
    if (!data) {
      data = {
        texture: gpuTextureResource,
        version: texture2.version,
        generation: texture2.version,
        initialized: true,
        isDefaultTexture: false
      };
      cache.textureMap.set(texture2, data);
      cache.textureCount++;
      setupDispose(cache, texture2);
    } else {
      data.texture.destroy();
      data.texture = gpuTextureResource;
      data.version = texture2.version;
      data.generation = texture2.version;
    }
    return data;
  }
  const notReady = isCube2 ? !areCubeSourcesReady(texture2) : isArray ? !areArraySourcesReady(texture2) : !isSourceReady(texture2.source);
  if (notReady) {
    if (!data) {
      const format = texture2.format;
      const defaultTex = getDefaultTexture(cache, device, format);
      data = {
        texture: defaultTex,
        version: 0,
        generation: 0,
        initialized: true,
        isDefaultTexture: true
      };
      cache.textureMap.set(texture2, data);
    }
    return data;
  }
  const sizeChanged = !!data && !data.isDefaultTexture && (data.texture.width !== texture2.width || data.texture.height !== texture2.height);
  if (!data || data.isDefaultTexture || sizeChanged) {
    const gpuTextureResource = createGPUTexture(device, texture2);
    if (!data) {
      data = {
        texture: gpuTextureResource,
        version: texture2.version,
        generation: texture2.version,
        initialized: true,
        isDefaultTexture: false
      };
      cache.textureMap.set(texture2, data);
      cache.textureCount++;
    } else if (data.isDefaultTexture) {
      data.texture = gpuTextureResource;
      data.generation = texture2.version;
      data.isDefaultTexture = false;
      cache.textureCount++;
    } else {
      data.texture.destroy();
      data.texture = gpuTextureResource;
      data.generation = texture2.version;
    }
    setupDispose(cache, texture2);
  }
  uploadTextureData(device, texture2, data);
  if (texture2.mipmaps.length > 0) {
    uploadExplicitMips$1(device, texture2, data);
  } else if (texture2.generateMipmaps && data.texture.mipLevelCount > 1) {
    const mipmapState = getMipmapState(cache, device);
    generateMipmaps(mipmapState, data.texture, isCube2, isArray ? texture2.depthOrArrayLayers : 0);
  }
  texture2.updateRanges.length = 0;
  texture2.needsFullUpload = false;
  data.version = texture2.version;
  data.initialized = true;
  return data;
}
function isSourceReady(source) {
  if (!source)
    return false;
  if (!source.dataReady)
    return false;
  const data = source.data;
  if (!data)
    return false;
  if (data.complete === false)
    return false;
  return true;
}
function areCubeSourcesReady(texture2) {
  if (texture2.sources.length < 6)
    return false;
  for (let i = 0; i < 6; i++) {
    if (!isSourceReady(texture2.sources[i]))
      return false;
  }
  return true;
}
function areArraySourcesReady(texture2) {
  if (texture2.source) {
    return isSourceReady(texture2.source);
  }
  if (texture2.sources.length < texture2.depthOrArrayLayers)
    return false;
  for (let i = 0; i < texture2.depthOrArrayLayers; i++) {
    if (!isSourceReady(texture2.sources[i]))
      return false;
  }
  return true;
}
function createGPUTexture(device, texture2) {
  const mipLevelCount2 = texture2.mipmaps.length > 0 ? texture2.mipmaps.length + 1 : texture2.generateMipmaps ? Math.floor(Math.log2(Math.max(texture2.width, texture2.height))) + 1 : texture2.mipLevelCount;
  const isStorage = texture2.type.type.startsWith("texture_storage_");
  const usage = !isStorage || mipLevelCount2 > 1 ? texture2.usage | GPUTextureUsage.RENDER_ATTACHMENT : texture2.usage;
  const gpuTexture = device.createTexture({
    dimension: texture2.dimension,
    size: [texture2.width, texture2.height, texture2.depthOrArrayLayers],
    format: texture2.format,
    usage,
    mipLevelCount: mipLevelCount2,
    sampleCount: texture2.sampleCount
  });
  return gpuTexture;
}
function uploadTextureData(device, texture2, data) {
  const viewDim = texture2.viewDimension;
  if (viewDim === "cube" || viewDim === "cube-array") {
    uploadCubeTextureData(device, texture2, data);
    return;
  }
  if (viewDim === "2d-array") {
    uploadArrayTextureData(device, texture2, data);
    return;
  }
  const source = texture2.source;
  if (!source || !source.data)
    return;
  const sourceData = source.data;
  const width = texture2.width;
  const height = texture2.height;
  if (isTypedArrayData(sourceData)) {
    const bytesPerPixel = getBytesPerPixel(texture2.format);
    const view2 = sourceData.data;
    device.queue.writeTexture({ texture: data.texture }, view2.buffer, { offset: view2.byteOffset, bytesPerRow: width * bytesPerPixel, rowsPerImage: height }, [width, height]);
  } else if (isExternalImage$1(sourceData)) {
    device.queue.copyExternalImageToTexture({ source: sourceData, flipY: texture2.flipY }, { texture: data.texture, premultipliedAlpha: texture2.premultiplyAlpha }, [width, height]);
  }
}
function isTypedArrayData(data) {
  if (!data || typeof data !== "object")
    return false;
  const d2 = data;
  return d2.data !== void 0 && ArrayBuffer.isView(d2.data);
}
function isExternalImage$1(data) {
  if (!data || typeof data !== "object")
    return false;
  return typeof ImageBitmap !== "undefined" && data instanceof ImageBitmap || typeof HTMLImageElement !== "undefined" && data instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && data instanceof HTMLCanvasElement || typeof OffscreenCanvas !== "undefined" && data instanceof OffscreenCanvas || typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement || typeof VideoFrame !== "undefined" && data instanceof VideoFrame || typeof ImageData !== "undefined" && data instanceof ImageData;
}
function uploadCubeTextureData(device, texture2, data) {
  const sources = texture2.sources;
  if (sources.length < 6)
    return;
  const width = texture2.width;
  const height = texture2.height;
  for (let faceIndex = 0; faceIndex < 6; faceIndex++) {
    const source = sources[faceIndex];
    if (!source.dataReady)
      continue;
    const faceData = source.data;
    if (!faceData)
      continue;
    if (isExternalImage$1(faceData)) {
      device.queue.copyExternalImageToTexture({ source: faceData, flipY: texture2.flipY }, {
        texture: data.texture,
        premultipliedAlpha: texture2.premultiplyAlpha,
        origin: { x: 0, y: 0, z: faceIndex }
      }, [width, height]);
    }
  }
}
function uploadArrayTextureData(device, texture2, data) {
  const width = texture2.width;
  const height = texture2.height;
  const bytesPerPixel = getBytesPerPixel(texture2.format);
  const layerCount = texture2.depthOrArrayLayers;
  if (texture2.sources.length > 0) {
    for (let layer = 0; layer < texture2.sources.length && layer < layerCount; layer++) {
      const source2 = texture2.sources[layer];
      if (!source2.dataReady)
        continue;
      const layerData = source2.data;
      if (!layerData)
        continue;
      if (isTypedArrayData(layerData)) {
        const srcData2 = layerData.data;
        device.queue.writeTexture({ texture: data.texture, origin: { x: 0, y: 0, z: layer } }, srcData2.buffer, {
          offset: srcData2.byteOffset,
          bytesPerRow: width * bytesPerPixel,
          rowsPerImage: height
        }, [width, height]);
      } else if (isExternalImage$1(layerData)) {
        device.queue.copyExternalImageToTexture({ source: layerData, flipY: texture2.flipY }, {
          texture: data.texture,
          premultipliedAlpha: texture2.premultiplyAlpha,
          origin: { x: 0, y: 0, z: layer }
        }, [width, height]);
      }
    }
    return;
  }
  const source = texture2.source;
  if (!source || !source.dataReady)
    return;
  const sourceData = source.data;
  if (!sourceData || !isTypedArrayData(sourceData))
    return;
  const srcData = sourceData.data;
  device.queue.writeTexture({ texture: data.texture }, srcData.buffer, {
    offset: srcData.byteOffset,
    bytesPerRow: width * bytesPerPixel,
    rowsPerImage: height
  }, [width, height, layerCount]);
}
function uploadExplicitMips$1(device, texture2, data) {
  const bytesPerPixel = getBytesPerPixel(texture2.format);
  for (let i = 0; i < texture2.mipmaps.length; i++) {
    const source = texture2.mipmaps[i];
    if (!source.dataReady)
      continue;
    const img = source.data;
    if (!img)
      continue;
    const mipLevel = i + 1;
    const width = source.width;
    const height = source.height;
    const layers = Math.max(source.depth, 1);
    if (isTypedArrayData(img)) {
      const srcData = img.data;
      device.queue.writeTexture({ texture: data.texture, mipLevel }, srcData.buffer, {
        offset: srcData.byteOffset,
        bytesPerRow: width * bytesPerPixel,
        rowsPerImage: height
      }, [width, height, layers]);
    } else if (isExternalImage$1(img)) {
      device.queue.copyExternalImageToTexture({ source: img, flipY: texture2.flipY }, { texture: data.texture, premultipliedAlpha: texture2.premultiplyAlpha, mipLevel }, [width, height]);
    }
  }
}
function getBytesPerPixel(format) {
  switch (format) {
    case "r8unorm":
    case "r8snorm":
    case "r8uint":
    case "r8sint":
      return 1;
    case "r16uint":
    case "r16sint":
    case "r16float":
    case "rg8unorm":
    case "rg8snorm":
    case "rg8uint":
    case "rg8sint":
      return 2;
    case "r32uint":
    case "r32sint":
    case "r32float":
    case "rg16uint":
    case "rg16sint":
    case "rg16float":
    case "rgba8unorm":
    case "rgba8unorm-srgb":
    case "rgba8snorm":
    case "rgba8uint":
    case "rgba8sint":
    case "bgra8unorm":
    case "bgra8unorm-srgb":
      return 4;
    case "rg32uint":
    case "rg32sint":
    case "rg32float":
    case "rgba16uint":
    case "rgba16sint":
    case "rgba16float":
      return 8;
    case "rgba32uint":
    case "rgba32sint":
    case "rgba32float":
      return 16;
    default:
      return 4;
  }
}
function getDefaultTexture(cache, device, format) {
  let tex = cache.defaultTextures.get(format);
  if (tex)
    return tex;
  tex = device.createTexture({
    size: [1, 1],
    format,
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
  });
  const bytesPerPixel = getBytesPerPixel(format);
  const data = new Uint8Array(bytesPerPixel);
  data.fill(255);
  device.queue.writeTexture({ texture: tex }, data, { bytesPerRow: bytesPerPixel }, [1, 1]);
  cache.defaultTextures.set(format, tex);
  return tex;
}
function getSampler(cache, device, gpuSampler) {
  const key = gpuSampler.settingsKey;
  const data = cache.samplerCache.get(key);
  if (data) {
    data.usedTimes++;
    return data.sampler;
  }
  let { minFilter, magFilter, mipmapFilter, maxAnisotropy } = gpuSampler;
  if (maxAnisotropy > 1) {
    if (minFilter !== "linear" || magFilter !== "linear" || mipmapFilter !== "linear") {
      maxAnisotropy = 1;
    }
  }
  const sampler3 = device.createSampler({
    magFilter,
    minFilter,
    mipmapFilter,
    addressModeU: gpuSampler.addressModeU,
    addressModeV: gpuSampler.addressModeV,
    addressModeW: gpuSampler.addressModeW,
    maxAnisotropy,
    compare: gpuSampler.compare
  });
  cache.samplerCache.set(key, { sampler: sampler3, usedTimes: 1 });
  cache.samplerCount++;
  return sampler3;
}
function getTextureData(cache, texture2) {
  return cache.textureMap.get(texture2) ?? null;
}
function getRenderTargetView(data) {
  if (!data.view) {
    data.view = data.texture.createView();
  }
  return data.view;
}
function getRenderTargetMsaaView(data) {
  if (!data.msaaTexture)
    return null;
  if (!data.msaaView) {
    data.msaaView = data.msaaTexture.createView();
  }
  return data.msaaView;
}
function setRenderTargetTexture(cache, texture2, gpuTextureResource, msaaTexture = null) {
  const existing = cache.textureMap.get(texture2);
  if (existing) {
    if (existing.texture !== gpuTextureResource && !existing.isDefaultTexture) {
      existing.texture.destroy();
    }
    if (existing.msaaTexture && existing.msaaTexture !== msaaTexture) {
      existing.msaaTexture.destroy();
    }
    existing.texture = gpuTextureResource;
    existing.msaaTexture = msaaTexture;
    existing.view = null;
    existing.msaaView = null;
    existing.generation++;
    existing.version = texture2.version;
    existing.initialized = true;
    existing.isDefaultTexture = false;
  } else {
    cache.textureMap.set(texture2, {
      texture: gpuTextureResource,
      msaaTexture,
      version: texture2.version,
      generation: 1,
      initialized: true,
      isDefaultTexture: false
    });
    cache.textureCount++;
  }
  texture2.disposed = false;
  setupDispose(cache, texture2);
}
function hasRenderTargetTextureAllocation(cache, texture2, width, height, format, sampleCount, mipLevelCount2) {
  if (texture2.disposed)
    return false;
  const data = cache.textureMap.get(texture2);
  if (!data || data.isDefaultTexture)
    return false;
  const gpu = data.texture;
  return gpu.width === width && gpu.height === height && gpu.format === format && gpu.sampleCount === sampleCount && gpu.mipLevelCount === mipLevelCount2;
}
function hasMatchingMsaaAllocation(cache, texture2, width, height, format, sampleCount) {
  const msaa = cache.textureMap.get(texture2)?.msaaTexture;
  if (sampleCount <= 1)
    return !msaa;
  return !!msaa && msaa.width === width && msaa.height === height && msaa.format === format && msaa.sampleCount === sampleCount;
}
function ensureRenderTargetTexturesAllocated(cache, device, renderTarget) {
  if (renderTarget.isCubeRenderTarget) {
    ensureCubeRenderTargetTexturesAllocated(cache, device, renderTarget);
    return;
  }
  const { width, height } = renderTarget;
  const sampleCount = renderTarget.samples > 1 ? renderTarget.samples : 1;
  let needsAllocation = false;
  for (const tex of renderTarget.textures) {
    if (!hasRenderTargetTextureAllocation(cache, tex._gpuTexture, width, height, tex.format, 1, 1) || !hasMatchingMsaaAllocation(cache, tex._gpuTexture, width, height, tex.format, sampleCount)) {
      needsAllocation = true;
      break;
    }
  }
  if (!needsAllocation && renderTarget._depthAttachment) {
    needsAllocation = !hasRenderTargetTextureAllocation(cache, renderTarget._depthAttachment._gpuTexture, width, height, renderTarget._depthAttachment.format, sampleCount, 1);
  }
  if (!needsAllocation)
    return;
  for (const tex of renderTarget.textures) {
    const resolveTexture = device.createTexture({
      size: [width, height],
      format: tex.format,
      usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_SRC,
      sampleCount: 1
    });
    const msaaTexture = sampleCount > 1 ? device.createTexture({
      size: [width, height],
      format: tex.format,
      usage: GPUTextureUsage.RENDER_ATTACHMENT,
      sampleCount,
      mipLevelCount: 1
    }) : null;
    setRenderTargetTexture(cache, tex._gpuTexture, resolveTexture, msaaTexture);
  }
  if (renderTarget._depthAttachment) {
    const gpuDepthTexture = device.createTexture({
      size: [width, height],
      format: renderTarget._depthAttachment.format,
      usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
      sampleCount
    });
    setRenderTargetTexture(cache, renderTarget._depthAttachment._gpuTexture, gpuDepthTexture);
  }
}
function ensureCubeRenderTargetTexturesAllocated(cache, device, renderTarget) {
  const cubeMipCount = renderTarget.texture.generateMipmaps ? Math.floor(Math.log2(renderTarget.size)) + 1 : 1;
  const cubeReady = hasRenderTargetTextureAllocation(cache, renderTarget.texture._gpuTexture, renderTarget.size, renderTarget.size, renderTarget.texture.format, 1, cubeMipCount);
  const depthReady = !renderTarget._depthAttachment || hasRenderTargetTextureAllocation(cache, renderTarget._depthAttachment._gpuTexture, renderTarget.size, renderTarget.size, renderTarget._depthAttachment.format, 1, 1);
  if (cubeReady && depthReady)
    return;
  const colorTex = device.createTexture({
    dimension: "2d",
    size: [renderTarget.size, renderTarget.size, 6],
    format: renderTarget.texture.format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_SRC,
    mipLevelCount: cubeMipCount,
    sampleCount: 1
  });
  setRenderTargetTexture(cache, renderTarget.texture._gpuTexture, colorTex);
  if (renderTarget._depthAttachment) {
    const depthTex = device.createTexture({
      size: [renderTarget.size, renderTarget.size],
      format: renderTarget._depthAttachment.format,
      usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
      sampleCount: 1
    });
    setRenderTargetTexture(cache, renderTarget._depthAttachment._gpuTexture, depthTex);
  }
}
function createBindingsState(layoutCache2) {
  return {
    layoutCache: layoutCache2,
    data: /* @__PURE__ */ new WeakMap()
  };
}
function storageViewDimension(dim) {
  switch (dim) {
    case "1d":
      return "1d";
    case "2d_array":
      return "2d-array";
    case "3d":
      return "3d";
    default:
      return "2d";
  }
}
function storageLayoutAccess(access) {
  switch (access) {
    case "write":
      return "write-only";
    case "read_write":
      return "read-write";
    default:
      return "read-only";
  }
}
function getData(state, bindGroup) {
  let data = state.data.get(bindGroup);
  if (!data) {
    data = {
      bindGroup: null,
      bindGroupLayout: null,
      needsUpdate: true
    };
    state.data.set(bindGroup, data);
  }
  return data;
}
function updateRenderBindings(state, renderObject, frame2, device, bufferCache, textureCache, renderObjectGpuCache) {
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState)
    return;
  const bindGroups = getBindings(renderObject);
  const gpuBindGroups = [];
  for (const bindGroup of bindGroups) {
    initBindGroup(state, bindGroup, device, GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT);
    const data = getData(state, bindGroup);
    updateRenderBindGroup(data, bindGroup, renderObject, frame2, device, bufferCache, textureCache);
    if (data.needsUpdate || !data.bindGroup) {
      rebuildGPUBindGroup(device, bufferCache, textureCache, bindGroup, data, renderObject.geometry, null);
      data.needsUpdate = false;
    }
    if (data.bindGroup) {
      gpuBindGroups.push(data.bindGroup);
    }
  }
  getRenderObjectGpu(renderObjectGpuCache, renderObject).bindGroups = gpuBindGroups;
}
function updateComputeBindings(state, nodeBuilderState, frame2, device, bufferCache, textureCache, buffers) {
  const gpuBindGroups = [];
  for (const bindGroup of nodeBuilderState.bindings) {
    initBindGroup(state, bindGroup, device, GPUShaderStage.COMPUTE);
    const data = getData(state, bindGroup);
    updateComputeBindGroup(data, bufferCache, textureCache, device, bindGroup, frame2, buffers);
    if (data.needsUpdate || !data.bindGroup) {
      rebuildGPUBindGroup(device, bufferCache, textureCache, bindGroup, data, null, buffers);
      data.needsUpdate = false;
    }
    if (data.bindGroup) {
      gpuBindGroups.push(data.bindGroup);
    }
  }
  return gpuBindGroups;
}
function initRenderBindings(state, renderObject, device) {
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState)
    return;
  const bindGroups = getBindings(renderObject);
  for (const bindGroup of bindGroups) {
    initBindGroup(state, bindGroup, device, GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT);
  }
}
function getRenderBindGroupLayouts(state, renderObject) {
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState)
    return [];
  const bindGroups = getBindings(renderObject);
  const layouts = [];
  for (const bindGroup of bindGroups) {
    const data = getData(state, bindGroup);
    if (data.bindGroupLayout) {
      layouts.push(data.bindGroupLayout);
    }
  }
  return layouts;
}
function initBindGroup(state, bindGroup, device, visibility) {
  const data = getData(state, bindGroup);
  if (data.bindGroupLayout)
    return;
  const entries = buildLayoutEntries(bindGroup, visibility, device);
  data.bindGroupLayout = getBindGroupLayout(state.layoutCache, device, entries);
}
function buildLayoutEntries(bindGroup, visibility, device) {
  const float32Filterable = device.features.has("float32-filterable");
  const entries = [];
  for (const binding of bindGroup.bindings) {
    switch (binding.kind) {
      case "uniform":
        entries.push({
          binding: binding.block.binding,
          visibility,
          buffer: { type: "uniform" }
        });
        break;
      case "storage":
        entries.push({
          binding: binding.entry.binding,
          visibility,
          buffer: {
            type: binding.entry.access === "read_write" ? "storage" : "read-only-storage"
          }
        });
        break;
      case "texture": {
        entries.push({
          binding: binding.entry.binding,
          visibility,
          texture: textureBindingLayout(binding.entry, float32Filterable)
        });
        break;
      }
      case "storageTexture": {
        entries.push({
          binding: binding.entry.binding,
          visibility,
          storageTexture: {
            access: storageLayoutAccess(binding.entry.access),
            format: binding.entry.format,
            viewDimension: storageViewDimension(binding.entry.dim)
          }
        });
        break;
      }
      case "sampler":
        entries.push({
          binding: binding.entry.binding,
          visibility,
          sampler: {
            type: samplerBindingType(binding.entry)
          }
        });
        break;
    }
  }
  entries.sort((a, b) => a.binding - b.binding);
  return entries;
}
function updateRenderBindGroup(data, bindGroup, renderObject, frame2, device, bufferCache, textureCache) {
  for (const binding of bindGroup.bindings) {
    switch (binding.kind) {
      case "uniform":
        updateUniformBinding(bufferCache, device, binding, frame2, data, renderObject.material);
        break;
      case "texture":
        updateTextureBinding(textureCache, device, binding, data);
        break;
      case "storageTexture":
        updateStorageTextureBinding(textureCache, device, binding, data);
        break;
      case "sampler":
        updateSamplerBinding(textureCache, device, binding, data);
        break;
      case "storage":
        updateStorageBinding(bufferCache, device, binding, data, renderObject.geometry, null);
        break;
    }
  }
}
function updateUniformBinding(bufferCache, device, binding, frame2, data, material = null) {
  const block = binding.block;
  if (block.group.shared) {
    const updateType = block.group.updateType;
    if (updateType === "frame") {
      if (binding.lastFrameId === frame2.frameId)
        return;
      binding.lastFrameId = frame2.frameId;
    } else if (updateType === "render") {
      if (binding.lastRenderId === frame2.renderId)
        return;
      binding.lastRenderId = frame2.renderId;
    }
  }
  invokeUniformGroupCallbacks(block, frame2);
  if (!binding.bufferKey) {
    binding.bufferKey = {};
  }
  const requiredBytes = block.totalBytes;
  if (!binding.currentBuffer || binding.currentBuffer.byteLength !== requiredBytes) {
    binding.currentBuffer = new ArrayBuffer(requiredBytes);
    binding.scratchBuffer = new ArrayBuffer(requiredBytes);
  }
  const changed = packAndCompare(block, binding.currentBuffer, binding.scratchBuffer, material);
  const uploaded = !!getRaw(bufferCache, binding.bufferKey);
  if (changed || !uploaded) {
    if (changed) {
      const temp = binding.currentBuffer;
      binding.currentBuffer = binding.scratchBuffer;
      binding.scratchBuffer = temp;
    }
    const U = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST;
    const f32View = new Float32Array(binding.currentBuffer);
    const result = uploadRaw(bufferCache, device, binding.bufferKey, f32View, U);
    if (result.created) {
      data.needsUpdate = true;
    }
  }
}
function packAndCompare(block, currentBuffer, scratchBuffer, material) {
  const view2 = new DataView(scratchBuffer);
  for (const m of block.members) {
    let value = m.node.uniform.value;
    if (value === null && material) {
      const matUniform = material.uniforms.get(m.node.name);
      if (matUniform) {
        value = matUniform.value;
      }
    }
    if (value === null || value === void 0)
      continue;
    packToView(m.schema, view2, m.offset, value, "wgsl-uniform");
  }
  const current = new Uint32Array(currentBuffer);
  const scratch = new Uint32Array(scratchBuffer);
  const len3 = current.length;
  for (let i = 0; i < len3; i++) {
    if (current[i] !== scratch[i]) {
      return true;
    }
  }
  return false;
}
function updateTextureBinding(textureCache, device, binding, data) {
  const textureNode = binding.entry.node;
  const gpuTexture = textureNode.value;
  if (gpuTexture === null)
    return;
  if (gpuTexture !== binding.lastTexture) {
    binding.lastTexture = gpuTexture;
    data.needsUpdate = true;
  }
  if (!gpuTexture.isRenderTargetTexture) {
    const texData = updateTexture$1(textureCache, device, gpuTexture);
    if (binding.generation !== texData.generation) {
      binding.generation = texData.generation;
      data.needsUpdate = true;
    }
  } else {
    if (gpuTexture.renderTarget) {
      ensureRenderTargetTexturesAllocated(textureCache, device, gpuTexture.renderTarget);
    }
    const texData = getTextureData(textureCache, gpuTexture);
    if (texData) {
      if (binding.generation !== texData.generation) {
        binding.generation = texData.generation;
        data.needsUpdate = true;
      }
    }
  }
}
function updateStorageTextureBinding(textureCache, device, binding, data) {
  const gpuTexture = binding.entry.node.value;
  if (gpuTexture === null)
    return;
  if (gpuTexture !== binding.lastTexture) {
    binding.lastTexture = gpuTexture;
    data.needsUpdate = true;
  }
  const texData = updateTexture$1(textureCache, device, gpuTexture);
  if (binding.generation !== texData.generation) {
    binding.generation = texData.generation;
    data.needsUpdate = true;
  }
}
function updateSamplerBinding(textureCache, device, binding, data) {
  const samplerNode = binding.entry.samplerNode;
  const gpuSampler = samplerNode.value;
  getSampler(textureCache, device, gpuSampler);
  const samplerKey = gpuSampler.settingsKey;
  if (binding.samplerKey !== samplerKey) {
    binding.samplerKey = samplerKey;
    data.needsUpdate = true;
  }
}
function updateStorageBinding(bufferCache, device, binding, data, geometry, buffers) {
  const node2 = binding.entry.node;
  const buffer = resolveStorageBuffer(node2, geometry, buffers);
  if (buffer !== binding.lastBuffer) {
    binding.lastBuffer = buffer;
    data.needsUpdate = true;
  }
  ensureUploaded(bufferCache, device, buffer);
}
function rebuildGPUBindGroup(device, bufferCache, textureCache, bindGroup, data, geometry, buffers) {
  if (!data.bindGroupLayout)
    return;
  const entries = [];
  for (const binding of bindGroup.bindings) {
    switch (binding.kind) {
      case "uniform": {
        if (binding.bufferKey) {
          const buffer = getRaw(bufferCache, binding.bufferKey);
          if (buffer) {
            entries.push({ binding: binding.block.binding, resource: { buffer } });
          }
        }
        break;
      }
      case "storage": {
        const buffer = resolveStorageBuffer(binding.entry.node, geometry, buffers);
        const buf = getUploaded(bufferCache, buffer);
        if (buf) {
          entries.push({ binding: binding.entry.binding, resource: { buffer: buf } });
        }
        break;
      }
      case "texture": {
        const textureNode = binding.entry.node;
        const gpuTexture = textureNode.value;
        if (!gpuTexture)
          break;
        const texData = getTextureData(textureCache, gpuTexture);
        if (texData) {
          const view2 = texData.texture.createView({ dimension: gpuTexture.viewDimension });
          entries.push({ binding: binding.entry.binding, resource: view2 });
        }
        break;
      }
      case "storageTexture": {
        const gpuTexture = binding.entry.node.value;
        if (!gpuTexture)
          break;
        const texData = getTextureData(textureCache, gpuTexture);
        if (texData) {
          const view2 = texData.texture.createView({
            dimension: storageViewDimension(binding.entry.dim),
            baseMipLevel: binding.entry.node.mipLevel,
            mipLevelCount: 1
          });
          entries.push({ binding: binding.entry.binding, resource: view2 });
        }
        break;
      }
      case "sampler": {
        const samplerNode = binding.entry.samplerNode;
        const gpuSampler = samplerNode.value;
        if (!gpuSampler)
          break;
        const samplerData = textureCache.samplerCache.get(gpuSampler.settingsKey);
        if (samplerData) {
          entries.push({ binding: binding.entry.binding, resource: samplerData.sampler });
        }
        break;
      }
    }
  }
  entries.sort((a, b) => a.binding - b.binding);
  if (entries.length > 0) {
    data.bindGroup = device.createBindGroup({
      layout: data.bindGroupLayout,
      entries
    });
  }
}
function invokeUniformGroupCallbacks(block, frame2) {
  for (const m of block.members) {
    const node2 = m.node;
    if (node2.update) {
      frame2.updateNode(node2);
    }
  }
}
function updateComputeBindGroup(data, bufferCache, textureCache, device, bindGroup, frame2, buffers) {
  for (const binding of bindGroup.bindings) {
    switch (binding.kind) {
      case "uniform":
        updateUniformBinding(bufferCache, device, binding, frame2, data);
        break;
      case "storage":
        updateStorageBinding(bufferCache, device, binding, data, null, buffers);
        break;
      case "texture":
        updateTextureBinding(textureCache, device, binding, data);
        break;
      case "storageTexture":
        updateStorageTextureBinding(textureCache, device, binding, data);
        break;
      case "sampler":
        updateSamplerBinding(textureCache, device, binding, data);
        break;
    }
  }
}
var box3_exports = /* @__PURE__ */ __exportAll({
  center: () => center,
  clone: () => clone$2,
  containsBox3: () => containsBox3,
  containsPoint: () => containsPoint$1,
  copy: () => copy$2,
  create: () => create$4,
  empty: () => empty,
  equals: () => equals$1,
  exactEquals: () => exactEquals$1,
  expandByExtents: () => expandByExtents,
  expandByMargin: () => expandByMargin,
  expandByPoint: () => expandByPoint,
  extents: () => extents,
  intersectsBox3: () => intersectsBox3$2,
  intersectsPlane3: () => intersectsPlane3,
  intersectsSphere: () => intersectsSphere$1,
  intersectsTriangle3: () => intersectsTriangle3,
  max: () => max,
  min: () => min,
  scale: () => scale,
  set: () => set$1,
  setFromCenterAndSize: () => setFromCenterAndSize,
  setFromVectors: () => setFromVectors,
  size: () => size,
  surfaceArea: () => surfaceArea,
  transformMat4: () => transformMat4,
  union: () => union
});
function create$4() {
  return [
    Number.POSITIVE_INFINITY,
    Number.POSITIVE_INFINITY,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    Number.NEGATIVE_INFINITY
  ];
}
function clone$2(box) {
  return [
    box[0],
    box[1],
    box[2],
    box[3],
    box[4],
    box[5]
  ];
}
function copy$2(out, box) {
  out[0] = box[0];
  out[1] = box[1];
  out[2] = box[2];
  out[3] = box[3];
  out[4] = box[4];
  out[5] = box[5];
  return out;
}
function set$1(out, minX, minY, minZ, maxX, maxY, maxZ) {
  out[0] = minX;
  out[1] = minY;
  out[2] = minZ;
  out[3] = maxX;
  out[4] = maxY;
  out[5] = maxZ;
  return out;
}
function setFromVectors(out, min4, max4) {
  out[0] = min4[0];
  out[1] = min4[1];
  out[2] = min4[2];
  out[3] = max4[0];
  out[4] = max4[1];
  out[5] = max4[2];
  return out;
}
function min(out, box) {
  out[0] = box[0];
  out[1] = box[1];
  out[2] = box[2];
  return out;
}
function max(out, box) {
  out[0] = box[3];
  out[1] = box[4];
  out[2] = box[5];
  return out;
}
function empty(out) {
  out[0] = Number.POSITIVE_INFINITY;
  out[1] = Number.POSITIVE_INFINITY;
  out[2] = Number.POSITIVE_INFINITY;
  out[3] = Number.NEGATIVE_INFINITY;
  out[4] = Number.NEGATIVE_INFINITY;
  out[5] = Number.NEGATIVE_INFINITY;
  return out;
}
function exactEquals$1(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5];
}
function equals$1(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const a3 = a[3];
  const a4 = a[4];
  const a5 = a[5];
  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  const b3 = b[3];
  const b4 = b[4];
  const b5 = b[5];
  return Math.abs(a0 - b0) <= 1e-6 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= 1e-6 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= 1e-6 * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= 1e-6 * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= 1e-6 * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= 1e-6 * Math.max(1, Math.abs(a5), Math.abs(b5));
}
var _setFromCenterAndSize_halfSize = /* @__PURE__ */ create$2$1();
var _setFromCenterAndSize_min = /* @__PURE__ */ create$2$1();
var _setFromCenterAndSize_max = /* @__PURE__ */ create$2$1();
function setFromCenterAndSize(out, center3, size3) {
  const halfSize = scale$2(_setFromCenterAndSize_halfSize, size3, 0.5);
  sub$2(_setFromCenterAndSize_min, center3, halfSize);
  add$2(_setFromCenterAndSize_max, center3, halfSize);
  out[0] = _setFromCenterAndSize_min[0];
  out[1] = _setFromCenterAndSize_min[1];
  out[2] = _setFromCenterAndSize_min[2];
  out[3] = _setFromCenterAndSize_max[0];
  out[4] = _setFromCenterAndSize_max[1];
  out[5] = _setFromCenterAndSize_max[2];
  return out;
}
function expandByPoint(out, box, point) {
  out[0] = Math.min(box[0], point[0]);
  out[1] = Math.min(box[1], point[1]);
  out[2] = Math.min(box[2], point[2]);
  out[3] = Math.max(box[3], point[0]);
  out[4] = Math.max(box[4], point[1]);
  out[5] = Math.max(box[5], point[2]);
  return out;
}
function expandByExtents(out, box, vector) {
  out[0] = box[0] - vector[0];
  out[1] = box[1] - vector[1];
  out[2] = box[2] - vector[2];
  out[3] = box[3] + vector[0];
  out[4] = box[4] + vector[1];
  out[5] = box[5] + vector[2];
  return out;
}
function expandByMargin(out, box, margin) {
  out[0] = box[0] - margin;
  out[1] = box[1] - margin;
  out[2] = box[2] - margin;
  out[3] = box[3] + margin;
  out[4] = box[4] + margin;
  out[5] = box[5] + margin;
  return out;
}
function union(out, boxA, boxB) {
  out[0] = Math.min(boxA[0], boxB[0]);
  out[1] = Math.min(boxA[1], boxB[1]);
  out[2] = Math.min(boxA[2], boxB[2]);
  out[3] = Math.max(boxA[3], boxB[3]);
  out[4] = Math.max(boxA[4], boxB[4]);
  out[5] = Math.max(boxA[5], boxB[5]);
  return out;
}
function center(out, box) {
  out[0] = (box[0] + box[3]) * 0.5;
  out[1] = (box[1] + box[4]) * 0.5;
  out[2] = (box[2] + box[5]) * 0.5;
  return out;
}
function extents(out, box) {
  out[0] = (box[3] - box[0]) * 0.5;
  out[1] = (box[4] - box[1]) * 0.5;
  out[2] = (box[5] - box[2]) * 0.5;
  return out;
}
function size(out, box) {
  out[0] = box[3] - box[0];
  out[1] = box[4] - box[1];
  out[2] = box[5] - box[2];
  return out;
}
function surfaceArea(box) {
  const width = box[3] - box[0];
  const height = box[4] - box[1];
  const depth = box[5] - box[2];
  return 2 * (width * height + width * depth + height * depth);
}
function scale(out, box, scale5) {
  const minX = box[0] * scale5[0];
  const maxX = box[3] * scale5[0];
  const minY = box[1] * scale5[1];
  const maxY = box[4] * scale5[1];
  const minZ = box[2] * scale5[2];
  const maxZ = box[5] * scale5[2];
  out[0] = Math.min(minX, maxX);
  out[3] = Math.max(minX, maxX);
  out[1] = Math.min(minY, maxY);
  out[4] = Math.max(minY, maxY);
  out[2] = Math.min(minZ, maxZ);
  out[5] = Math.max(minZ, maxZ);
  return out;
}
function transformMat4(out, box, mat) {
  const bMinX = box[0];
  const bMinY = box[1];
  const bMinZ = box[2];
  const bMaxX = box[3];
  const bMaxY = box[4];
  const bMaxZ = box[5];
  if (bMinX > bMaxX || bMinY > bMaxY || bMinZ > bMaxZ) {
    out[0] = Number.POSITIVE_INFINITY;
    out[1] = Number.POSITIVE_INFINITY;
    out[2] = Number.POSITIVE_INFINITY;
    out[3] = Number.NEGATIVE_INFINITY;
    out[4] = Number.NEGATIVE_INFINITY;
    out[5] = Number.NEGATIVE_INFINITY;
    return out;
  }
  const cx = (bMinX + bMaxX) * 0.5;
  const cy = (bMinY + bMaxY) * 0.5;
  const cz = (bMinZ + bMaxZ) * 0.5;
  const ex = (bMaxX - bMinX) * 0.5;
  const ey = (bMaxY - bMinY) * 0.5;
  const ez = (bMaxZ - bMinZ) * 0.5;
  const m0 = mat[0], m1 = mat[1], m2 = mat[2];
  const m4 = mat[4], m5 = mat[5], m6 = mat[6];
  const m8 = mat[8], m9 = mat[9], m10 = mat[10];
  const tcx = m0 * cx + m4 * cy + m8 * cz + mat[12];
  const tcy = m1 * cx + m5 * cy + m9 * cz + mat[13];
  const tcz = m2 * cx + m6 * cy + m10 * cz + mat[14];
  const tex = Math.abs(m0) * ex + Math.abs(m4) * ey + Math.abs(m8) * ez;
  const tey = Math.abs(m1) * ex + Math.abs(m5) * ey + Math.abs(m9) * ez;
  const tez = Math.abs(m2) * ex + Math.abs(m6) * ey + Math.abs(m10) * ez;
  out[0] = tcx - tex;
  out[1] = tcy - tey;
  out[2] = tcz - tez;
  out[3] = tcx + tex;
  out[4] = tcy + tey;
  out[5] = tcz + tez;
  return out;
}
function containsPoint$1(box, point) {
  return point[0] >= box[0] && point[0] <= box[3] && point[1] >= box[1] && point[1] <= box[4] && point[2] >= box[2] && point[2] <= box[5];
}
function containsBox3(container, contained) {
  return contained[0] >= container[0] && contained[3] <= container[3] && contained[1] >= container[1] && contained[4] <= container[4] && contained[2] >= container[2] && contained[5] <= container[5];
}
function intersectsBox3$2(boxA, boxB) {
  return boxA[0] <= boxB[3] && boxA[3] >= boxB[0] && boxA[1] <= boxB[4] && boxA[4] >= boxB[1] && boxA[2] <= boxB[5] && boxA[5] >= boxB[2];
}
var _center = [
  0,
  0,
  0
];
var _extents = [
  0,
  0,
  0
];
var _v0 = [
  0,
  0,
  0
];
var _v1 = [
  0,
  0,
  0
];
var _v2 = [
  0,
  0,
  0
];
var _f0 = [
  0,
  0,
  0
];
var _f1 = [
  0,
  0,
  0
];
var _f2 = [
  0,
  0,
  0
];
var _triangleNormal = [
  0,
  0,
  0
];
var _closestPoint = [
  0,
  0,
  0
];
var _axesCross = new Array(27);
var _axesBoxFaces = [
  1,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  1
];
var _axisTriangle = [
  0,
  0,
  0
];
function _satForAxes(axes, axisCount) {
  for (let i = 0; i < axisCount; i++) {
    const ax = axes[i * 3 + 0];
    const ay = axes[i * 3 + 1];
    const az = axes[i * 3 + 2];
    if (ax === 0 && ay === 0 && az === 0) continue;
    const p0 = _v0[0] * ax + _v0[1] * ay + _v0[2] * az;
    const p1 = _v1[0] * ax + _v1[1] * ay + _v1[2] * az;
    const p2 = _v2[0] * ax + _v2[1] * ay + _v2[2] * az;
    let minP = p0;
    let maxP = p0;
    if (p1 < minP) minP = p1;
    else if (p1 > maxP) maxP = p1;
    if (p2 < minP) minP = p2;
    else if (p2 > maxP) maxP = p2;
    const r = _extents[0] * Math.abs(ax) + _extents[1] * Math.abs(ay) + _extents[2] * Math.abs(az);
    if (maxP < -r || minP > r) return false;
  }
  return true;
}
function intersectsTriangle3(box, a, b, c) {
  if (box[0] > box[3] || box[1] > box[4] || box[2] > box[5]) return false;
  _center[0] = (box[0] + box[3]) * 0.5;
  _center[1] = (box[1] + box[4]) * 0.5;
  _center[2] = (box[2] + box[5]) * 0.5;
  _extents[0] = box[3] - _center[0];
  _extents[1] = box[4] - _center[1];
  _extents[2] = box[5] - _center[2];
  _v0[0] = a[0] - _center[0];
  _v0[1] = a[1] - _center[1];
  _v0[2] = a[2] - _center[2];
  _v1[0] = b[0] - _center[0];
  _v1[1] = b[1] - _center[1];
  _v1[2] = b[2] - _center[2];
  _v2[0] = c[0] - _center[0];
  _v2[1] = c[1] - _center[1];
  _v2[2] = c[2] - _center[2];
  _f0[0] = _v1[0] - _v0[0];
  _f0[1] = _v1[1] - _v0[1];
  _f0[2] = _v1[2] - _v0[2];
  _f1[0] = _v2[0] - _v1[0];
  _f1[1] = _v2[1] - _v1[1];
  _f1[2] = _v2[2] - _v1[2];
  _f2[0] = _v0[0] - _v2[0];
  _f2[1] = _v0[1] - _v2[1];
  _f2[2] = _v0[2] - _v2[2];
  _axesCross[0] = 0;
  _axesCross[1] = -_f0[2];
  _axesCross[2] = _f0[1];
  _axesCross[3] = 0;
  _axesCross[4] = -_f1[2];
  _axesCross[5] = _f1[1];
  _axesCross[6] = 0;
  _axesCross[7] = -_f2[2];
  _axesCross[8] = _f2[1];
  _axesCross[9] = _f0[2];
  _axesCross[10] = 0;
  _axesCross[11] = -_f0[0];
  _axesCross[12] = _f1[2];
  _axesCross[13] = 0;
  _axesCross[14] = -_f1[0];
  _axesCross[15] = _f2[2];
  _axesCross[16] = 0;
  _axesCross[17] = -_f2[0];
  _axesCross[18] = -_f0[1];
  _axesCross[19] = _f0[0];
  _axesCross[20] = 0;
  _axesCross[21] = -_f1[1];
  _axesCross[22] = _f1[0];
  _axesCross[23] = 0;
  _axesCross[24] = -_f2[1];
  _axesCross[25] = _f2[0];
  _axesCross[26] = 0;
  if (!_satForAxes(_axesCross, 9)) return false;
  if (!_satForAxes(_axesBoxFaces, 3)) return false;
  cross$2(_triangleNormal, _f0, _f1);
  _axisTriangle[0] = _triangleNormal[0];
  _axisTriangle[1] = _triangleNormal[1];
  _axisTriangle[2] = _triangleNormal[2];
  return _satForAxes(_axisTriangle, 1);
}
function intersectsSphere$1(box, sphere) {
  const { center: center3, radius } = sphere;
  _closestPoint[0] = center3[0] < box[0] ? box[0] : center3[0] > box[3] ? box[3] : center3[0];
  _closestPoint[1] = center3[1] < box[1] ? box[1] : center3[1] > box[4] ? box[4] : center3[1];
  _closestPoint[2] = center3[2] < box[2] ? box[2] : center3[2] > box[5] ? box[5] : center3[2];
  const dx = _closestPoint[0] - center3[0];
  const dy = _closestPoint[1] - center3[1];
  const dz = _closestPoint[2] - center3[2];
  return dx * dx + dy * dy + dz * dz <= radius * radius;
}
function intersectsPlane3(box, plane) {
  const { normal, constant } = plane;
  let minDot = 0;
  let maxDot = 0;
  if (normal[0] > 0) {
    minDot = normal[0] * box[0];
    maxDot = normal[0] * box[3];
  } else {
    minDot = normal[0] * box[3];
    maxDot = normal[0] * box[0];
  }
  if (normal[1] > 0) {
    minDot += normal[1] * box[1];
    maxDot += normal[1] * box[4];
  } else {
    minDot += normal[1] * box[4];
    maxDot += normal[1] * box[1];
  }
  if (normal[2] > 0) {
    minDot += normal[2] * box[2];
    maxDot += normal[2] * box[5];
  } else {
    minDot += normal[2] * box[5];
    maxDot += normal[2] * box[2];
  }
  return minDot + constant <= 0 && maxDot + constant >= 0;
}
var plane3_exports = /* @__PURE__ */ __exportAll({
  clone: () => clone$1,
  copy: () => copy$1,
  create: () => create$2,
  distanceToPoint: () => distanceToPoint,
  equals: () => equals,
  exactEquals: () => exactEquals,
  fromCoplanarPoints: () => fromCoplanarPoints,
  fromNormalAndConstant: () => fromNormalAndConstant,
  fromNormalAndPoint: () => fromNormalAndPoint,
  intersect: () => intersect,
  intersectsSphere: () => intersectsSphere$2,
  negate: () => negate,
  normalize: () => normalize,
  offset: () => offset,
  projectPoint: () => projectPoint,
  transform: () => transform
});
function create$2() {
  return {
    normal: [
      0,
      1,
      0
    ],
    constant: 0
  };
}
function fromNormalAndConstant(out, normal, constant) {
  copy$2$1(out.normal, normal);
  out.constant = constant;
  return out;
}
function fromNormalAndPoint(out, normal, point) {
  copy$2$1(out.normal, normal);
  out.constant = -dot$4(normal, point);
  return out;
}
function fromCoplanarPoints(out, a, b, c) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const v1x = b[0] - ax;
  const v1y = b[1] - ay;
  const v1z = b[2] - az;
  const v2x = c[0] - ax;
  const v2y = c[1] - ay;
  const v2z = c[2] - az;
  let nx = v1y * v2z - v1z * v2y;
  let ny = v1z * v2x - v1x * v2z;
  let nz = v1x * v2y - v1y * v2x;
  let len3 = nx * nx + ny * ny + nz * nz;
  if (len3 > 0) len3 = 1 / Math.sqrt(len3);
  nx *= len3;
  ny *= len3;
  nz *= len3;
  out.normal[0] = nx;
  out.normal[1] = ny;
  out.normal[2] = nz;
  out.constant = -(nx * ax + ny * ay + nz * az);
  return out;
}
function clone$1(plane) {
  return {
    normal: clone$2$1(plane.normal),
    constant: plane.constant
  };
}
function copy$1(out, plane) {
  copy$2$1(out.normal, plane.normal);
  out.constant = plane.constant;
  return out;
}
function normalize(out, plane) {
  const invMagnitude = 1 / length$4(plane.normal);
  scale$2(out.normal, plane.normal, invMagnitude);
  out.constant = plane.constant * invMagnitude;
  return out;
}
function negate(out, plane) {
  negate$2(out.normal, plane.normal);
  out.constant = -plane.constant;
  return out;
}
function offset(out, plane, distance3) {
  copy$2$1(out.normal, plane.normal);
  out.constant = plane.constant - distance3;
  return out;
}
function distanceToPoint(plane, point) {
  return dot$4(plane.normal, point) + plane.constant;
}
function projectPoint(out, plane, point) {
  const distance3 = distanceToPoint(plane, point);
  return scaleAndAdd(out, point, plane.normal, -distance3);
}
function transform(out, plane, matrix) {
  const inx = plane.normal[0];
  const iny = plane.normal[1];
  const inz = plane.normal[2];
  const px = inx * -plane.constant;
  const py = iny * -plane.constant;
  const pz = inz * -plane.constant;
  let nx = matrix[0] * inx + matrix[4] * iny + matrix[8] * inz;
  let ny = matrix[1] * inx + matrix[5] * iny + matrix[9] * inz;
  let nz = matrix[2] * inx + matrix[6] * iny + matrix[10] * inz;
  let w = matrix[3] * px + matrix[7] * py + matrix[11] * pz + matrix[15];
  w = w || 1;
  const tpx = (matrix[0] * px + matrix[4] * py + matrix[8] * pz + matrix[12]) / w;
  const tpy = (matrix[1] * px + matrix[5] * py + matrix[9] * pz + matrix[13]) / w;
  const tpz = (matrix[2] * px + matrix[6] * py + matrix[10] * pz + matrix[14]) / w;
  let len3 = nx * nx + ny * ny + nz * nz;
  if (len3 > 0) len3 = 1 / Math.sqrt(len3);
  nx *= len3;
  ny *= len3;
  nz *= len3;
  out.normal[0] = nx;
  out.normal[1] = ny;
  out.normal[2] = nz;
  out.constant = -(nx * tpx + ny * tpy + nz * tpz);
  return out;
}
function intersectsSphere$2(plane, sphere) {
  return Math.abs(distanceToPoint(plane, sphere.center)) <= sphere.radius;
}
function exactEquals(a, b) {
  return exactEquals$2$1(a.normal, b.normal) && a.constant === b.constant;
}
function intersect(out, p1, p2, p3) {
  const n1x = p1.normal[0];
  const n1y = p1.normal[1];
  const n1z = p1.normal[2];
  const n2x = p2.normal[0];
  const n2y = p2.normal[1];
  const n2z = p2.normal[2];
  const n3x = p3.normal[0];
  const n3y = p3.normal[1];
  const n3z = p3.normal[2];
  const c1x = n2y * n3z - n2z * n3y;
  const c1y = n2z * n3x - n2x * n3z;
  const c1z = n2x * n3y - n2y * n3x;
  const denom = n1x * c1x + n1y * c1y + n1z * c1z;
  if (Math.abs(denom) < 1e-6) return false;
  const c2x = n3y * n1z - n3z * n1y;
  const c2y = n3z * n1x - n3x * n1z;
  const c2z = n3x * n1y - n3y * n1x;
  const c3x = n1y * n2z - n1z * n2y;
  const c3y = n1z * n2x - n1x * n2z;
  const c3z = n1x * n2y - n1y * n2x;
  const d1 = p1.constant;
  const d2 = p2.constant;
  const d3 = p3.constant;
  const s = -1 / denom;
  out[0] = (d1 * c1x + d2 * c2x + d3 * c3x) * s;
  out[1] = (d1 * c1y + d2 * c2y + d3 * c3y) * s;
  out[2] = (d1 * c1z + d2 * c2z + d3 * c3z) * s;
  return true;
}
function equals(a, b) {
  return equals$2$1(a.normal, b.normal) && Math.abs(a.constant - b.constant) < 1e-6;
}
function create() {
  return [
    plane3_exports.create(),
    plane3_exports.create(),
    plane3_exports.create(),
    plane3_exports.create(),
    plane3_exports.create(),
    plane3_exports.create()
  ];
}
function setFromViewProjectionMatrix(out, proj, view2, coordinateSystem = CoordinateSystem.WEBGPU) {
  const vp = mat4_exports.create();
  mat4_exports.multiply(vp, proj, view2);
  const m = vp;
  setPlane(out[0], m[0] + m[3], m[4] + m[7], m[8] + m[11], m[12] + m[15]);
  setPlane(out[1], -m[0] + m[3], -m[4] + m[7], -m[8] + m[11], -m[12] + m[15]);
  setPlane(out[2], m[1] + m[3], m[5] + m[7], m[9] + m[11], m[13] + m[15]);
  setPlane(out[3], -m[1] + m[3], -m[5] + m[7], -m[9] + m[11], -m[13] + m[15]);
  if (coordinateSystem === CoordinateSystem.WEBGL) {
    setPlane(out[4], m[2] + m[3], m[6] + m[7], m[10] + m[11], m[14] + m[15]);
  } else {
    setPlane(out[4], m[2], m[6], m[10], m[14]);
  }
  setPlane(out[5], -m[2] + m[3], -m[6] + m[7], -m[10] + m[11], -m[14] + m[15]);
  for (let i = 0; i < 6; i++) {
    plane3_exports.normalize(out[i], out[i]);
  }
  return out;
}
function intersectsSphere(f, s) {
  const { center: center3, radius } = s;
  for (let i = 0; i < 6; i++) {
    if (plane3_exports.distanceToPoint(f[i], center3) < -radius) {
      return false;
    }
  }
  return true;
}
function intersectsBox3(f, box) {
  const [minX, minY, minZ, maxX, maxY, maxZ] = box;
  for (let i = 0; i < 6; i++) {
    const p = f[i];
    const nx = p.normal[0];
    const ny = p.normal[1];
    const nz = p.normal[2];
    const px = nx >= 0 ? maxX : minX;
    const py = ny >= 0 ? maxY : minY;
    const pz = nz >= 0 ? maxZ : minZ;
    if (nx * px + ny * py + nz * pz + p.constant < 0) {
      return false;
    }
  }
  return true;
}
function setPlane(out, nx, ny, nz, d2) {
  out.normal[0] = nx;
  out.normal[1] = ny;
  out.normal[2] = nz;
  out.constant = d2;
}
function writeQuad(s, segmentOffset, sx, sy, sz, ex, ey, ez, instanceStart, instanceEnd, side, uv2, indices) {
  const vi = (segmentOffset + s) * 4;
  for (let v = 0; v < 4; v++) {
    instanceStart[(vi + v) * 3 + 0] = sx;
    instanceStart[(vi + v) * 3 + 1] = sy;
    instanceStart[(vi + v) * 3 + 2] = sz;
    instanceEnd[(vi + v) * 3 + 0] = ex;
    instanceEnd[(vi + v) * 3 + 1] = ey;
    instanceEnd[(vi + v) * 3 + 2] = ez;
  }
  side[vi + 0] = -1;
  side[vi + 1] = -1;
  side[vi + 2] = 1;
  side[vi + 3] = 1;
  uv2[(vi + 0) * 2] = 0;
  uv2[(vi + 0) * 2 + 1] = 0;
  uv2[(vi + 1) * 2] = 1;
  uv2[(vi + 1) * 2 + 1] = 0;
  uv2[(vi + 2) * 2] = 0;
  uv2[(vi + 2) * 2 + 1] = 1;
  uv2[(vi + 3) * 2] = 1;
  uv2[(vi + 3) * 2 + 1] = 1;
  const ii = (segmentOffset + s) * 6;
  indices[ii + 0] = vi + 0;
  indices[ii + 1] = vi + 1;
  indices[ii + 2] = vi + 2;
  indices[ii + 3] = vi + 1;
  indices[ii + 4] = vi + 3;
  indices[ii + 5] = vi + 2;
}
function writeSegmentPairs(src, segmentCount, instanceStart, instanceEnd, side, uv2, indices, segmentOffset = 0) {
  for (let s = 0; s < segmentCount; s++) {
    const si2 = s * 2;
    writeQuad(s, segmentOffset, src[si2 * 3], src[si2 * 3 + 1], src[si2 * 3 + 2], src[(si2 + 1) * 3], src[(si2 + 1) * 3 + 1], src[(si2 + 1) * 3 + 2], instanceStart, instanceEnd, side, uv2, indices);
  }
}
var LineSegmentsGeometry = class extends Geometry {
  _maxSegments;
  _segmentCount;
  constructor(points, maxPoints) {
    super();
    const src = points instanceof Float32Array ? points : new Float32Array(points);
    const pointCount = Math.floor(src.length / 3);
    if (pointCount < 2)
      throw new Error("LineSegmentsGeometry: need at least 2 points (one pair)");
    const segmentCount = Math.floor(pointCount / 2);
    const maxSegs = maxPoints !== void 0 ? Math.floor(maxPoints / 2) : segmentCount;
    if (maxSegs < segmentCount) {
      throw new Error("LineSegmentsGeometry: maxPoints is smaller than the initial point count");
    }
    const maxVerts = maxSegs * 4;
    const instanceStart = new Float32Array(maxVerts * 3);
    const instanceEnd = new Float32Array(maxVerts * 3);
    const side = new Float32Array(maxVerts);
    const uv2 = new Float32Array(maxVerts * 2);
    const indices = new Uint32Array(maxSegs * 6);
    writeSegmentPairs(src, segmentCount, instanceStart, instanceEnd, side, uv2, indices);
    this.setBuffer("instanceStart", createVertexBuffer(vec3f$1, instanceStart));
    this.setBuffer("instanceEnd", createVertexBuffer(vec3f$1, instanceEnd));
    this.setBuffer("side", createVertexBuffer(f32$1, side));
    this.setBuffer("uv", createVertexBuffer(vec2f$1, uv2));
    this.setIndex(createIndexBuffer(indices));
    this._maxSegments = maxSegs;
    this._segmentCount = segmentCount;
    this.drawRange = { start: 0, count: segmentCount * 6 };
  }
  /** Number of segments currently drawn. */
  get segmentCount() {
    return this._segmentCount;
  }
  /**
   * Update the segment data in-place.
   *
   * If the new point count fits within the pre-allocated capacity, this only
   * writes into existing typed arrays and adjusts `drawRange.count`, no GPU
   * buffer reallocation occurs. If the new count exceeds capacity, buffers are
   * reallocated to the new size (capacity grows, never shrinks).
   *
   * @param points  New flat [x,y,z,...] array. At least 2 points.
   */
  update(points) {
    const src = points instanceof Float32Array ? points : new Float32Array(points);
    const pointCount = Math.floor(src.length / 3);
    if (pointCount < 2)
      throw new Error("LineSegmentsGeometry.update: need at least 2 points");
    const segmentCount = Math.floor(pointCount / 2);
    if (segmentCount > this._maxSegments) {
      const maxVerts = segmentCount * 4;
      const instanceStart = new Float32Array(maxVerts * 3);
      const instanceEnd = new Float32Array(maxVerts * 3);
      const side = new Float32Array(maxVerts);
      const uv2 = new Float32Array(maxVerts * 2);
      const indices = new Uint32Array(segmentCount * 6);
      writeSegmentPairs(src, segmentCount, instanceStart, instanceEnd, side, uv2, indices);
      this.setBuffer("instanceStart", createVertexBuffer(vec3f$1, instanceStart));
      this.setBuffer("instanceEnd", createVertexBuffer(vec3f$1, instanceEnd));
      this.setBuffer("side", createVertexBuffer(f32$1, side));
      this.setBuffer("uv", createVertexBuffer(vec2f$1, uv2));
      this.setIndex(createIndexBuffer(indices));
      this._maxSegments = segmentCount;
    } else {
      const startBuf = this.getBuffer("instanceStart");
      const endBuf = this.getBuffer("instanceEnd");
      const sideBuf = this.getBuffer("side");
      const uvBuf = this.getBuffer("uv");
      const idxBuf = this.index;
      writeSegmentPairs(src, segmentCount, startBuf.array, endBuf.array, sideBuf.array, uvBuf.array, idxBuf.array);
      startBuf.version++;
      endBuf.version++;
      sideBuf.version++;
      uvBuf.version++;
      idxBuf.version++;
    }
    this._segmentCount = segmentCount;
    this.drawRange = { start: 0, count: segmentCount * 6 };
  }
  /**
   * Compute per-segment distances and store as 'instanceDistanceStart' /
   * 'instanceDistanceEnd' vertex buffers.
   *
   * For disjoint pairs each segment is independent: distanceStart = 0,
   * distanceEnd = length(end - start). Used by dash shaders.
   *
   * Call after construction or after update(). Returns `this` for chaining.
   */
  computeLineDistances() {
    const n = this._segmentCount;
    const startBuf = this.getBuffer("instanceStart");
    const endBuf = this.getBuffer("instanceEnd");
    const starts = startBuf.array;
    const ends = endBuf.array;
    const dStart = new Float32Array(n * 4);
    const dEnd = new Float32Array(n * 4);
    for (let s = 0; s < n; s++) {
      const vi = s * 4;
      const ax = starts[vi * 3], ay = starts[vi * 3 + 1], az = starts[vi * 3 + 2];
      const bx = ends[vi * 3], by = ends[vi * 3 + 1], bz = ends[vi * 3 + 2];
      const len3 = Math.sqrt((bx - ax) ** 2 + (by - ay) ** 2 + (bz - az) ** 2);
      for (let v = 0; v < 4; v++) {
        dStart[vi + v] = 0;
        dEnd[vi + v] = len3;
      }
    }
    const existingDS = this.getBuffer("instanceDistanceStart");
    const existingDE = this.getBuffer("instanceDistanceEnd");
    if (existingDS?.array && existingDS.array.length === dStart.length) {
      existingDS.array.set(dStart);
      existingDS.version++;
      existingDE.array.set(dEnd);
      existingDE.version++;
    } else {
      this.setBuffer("instanceDistanceStart", createVertexBuffer(f32$1, dStart));
      this.setBuffer("instanceDistanceEnd", createVertexBuffer(f32$1, dEnd));
    }
    return this;
  }
};
function lineVertex(lineWidthNode, worldUnits = false) {
  const startAttr = attribute("instanceStart", vec3f$1);
  const endAttr = attribute("instanceEnd", vec3f$1);
  const sideAttr = attribute("side", f32$1);
  const uvAttr = attribute("uv", vec2f$1);
  const mv = mul(cameraViewMatrix, modelWorldMatrix);
  const toView = (p) => mul(mv, vec4f(p, 1));
  const viewStart = toView(startAttr);
  const viewEnd = toView(endAttr);
  const atEnd = uvAttr.x.greaterThanEqual(f32(0.5));
  const viewPos = atEnd.select(viewEnd, viewStart);
  if (worldUnits) {
    const lineDir = normalize$1(sub$1(viewEnd.xyz, viewStart.xyz));
    const midpoint = mul(add$1(viewStart.xyz, viewEnd.xyz), f32(0.5));
    const viewFwd = normalize$1(midpoint.negate());
    const up = normalize$1(cross(lineDir, viewFwd));
    const hw = mul(lineWidthNode, f32(0.5));
    const offset2 = mul(up, mul(hw, sideAttr));
    const offsetView = vec4f(add$1(viewPos.xyz, offset2), f32(1));
    return mul(cameraProjectionMatrix, offsetView);
  }
  const clipStart = mul(cameraProjectionMatrix, viewStart);
  const clipEnd = mul(cameraProjectionMatrix, viewEnd);
  const clipPos = atEnd.select(clipEnd, clipStart);
  const ndcStart = div(clipStart.xy, clipStart.w);
  const ndcEnd = div(clipEnd.xy, clipEnd.w);
  const aspect = div(screenSize.x, screenSize.y);
  const rawDir = sub$1(ndcEnd, ndcStart);
  const dirCorrected = vec2f(mul(rawDir.x, aspect), rawDir.y);
  const dir = normalize$1(dirCorrected);
  const perp = vec2f(div(dir.y.negate(), aspect), dir.x);
  const halfOffset = mul(perp, div(mul(lineWidthNode, f32(0.5)), screenSize.y));
  const offsetClip = mul(halfOffset, clipPos.w);
  const finalXY = add$1(clipPos.xy, mul(offsetClip, sideAttr));
  return vec4f(finalXY, clipPos.zw);
}
var LineMaterial = class extends Material {
  lineWidthUniform;
  worldUnits;
  constructor(opts = {}) {
    const lineWidthUniform = uniform(f32(opts.lineWidth ?? 2), "lineWidth");
    const color2 = opts.color ?? vec4f(1, 1, 1, 1);
    super({
      vertex: lineVertex(lineWidthUniform, opts.worldUnits ?? false),
      fragment: color2,
      cullMode: "none",
      transparent: opts.transparent ?? false,
      blend: opts.blend,
      depthWrite: !(opts.transparent ?? false)
    });
    this.lineWidthUniform = lineWidthUniform;
    this.worldUnits = opts.worldUnits ?? false;
  }
  /** Line width in pixels (or world units if the material was created with worldUnits=true). */
  get lineWidth() {
    return this.lineWidthUniform.value;
  }
  set lineWidth(px) {
    this.lineWidthUniform.value = px;
  }
};
var _start = [0, 0, 0];
var _end = [0, 0, 0];
var _start4 = new Float64Array(4);
var _end4 = new Float64Array(4);
function applyMat4Vec4(out, m, x, y, z, w) {
  out[0] = m[0] * x + m[4] * y + m[8] * z + m[12] * w;
  out[1] = m[1] * x + m[5] * y + m[9] * z + m[13] * w;
  out[2] = m[2] * x + m[6] * y + m[10] * z + m[14] * w;
  out[3] = m[3] * x + m[7] * y + m[11] * z + m[15] * w;
}
function closestPointOnSegment(out, point, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const len22 = dx * dx + dy * dy + dz * dz;
  let t = 0;
  if (len22 > 1e-20) {
    t = ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy + (point[2] - a[2]) * dz) / len22;
    t = Math.max(0, Math.min(1, t));
  }
  out[0] = a[0] + t * dx;
  out[1] = a[1] + t * dy;
  out[2] = a[2] + t * dz;
  return t;
}
function distanceSqToSegment(rayOrigin, rayDir, a, b, point, pointOnLine) {
  closestPointOnSegment(pointOnLine, rayOrigin, a, b);
  const dx = pointOnLine[0] - rayOrigin[0];
  const dy = pointOnLine[1] - rayOrigin[1];
  const dz = pointOnLine[2] - rayOrigin[2];
  const t = dx * rayDir[0] + dy * rayDir[1] + dz * rayDir[2];
  point[0] = rayOrigin[0] + t * rayDir[0];
  point[1] = rayOrigin[1] + t * rayDir[1];
  point[2] = rayOrigin[2] + t * rayDir[2];
  const ex = pointOnLine[0] - point[0];
  const ey = pointOnLine[1] - point[1];
  const ez = pointOnLine[2] - point[2];
  return ex * ex + ey * ey + ez * ez;
}
function raycastWorldUnits(object, starts, ends, n, matrixWorld, raycaster, lineWidth, intersects) {
  const ray = raycaster.ray;
  const point = [0, 0, 0];
  const pointOnLine = [0, 0, 0];
  for (let s = 0; s < n; s++) {
    const vi = s * 4 * 3;
    _start[0] = starts[vi];
    _start[1] = starts[vi + 1];
    _start[2] = starts[vi + 2];
    _end[0] = ends[vi];
    _end[1] = ends[vi + 1];
    _end[2] = ends[vi + 2];
    vec3_exports.transformMat4(_start, _start, matrixWorld);
    vec3_exports.transformMat4(_end, _end, matrixWorld);
    distanceSqToSegment(ray.origin, ray.direction, _start, _end, point, pointOnLine);
    const isInside = Math.sqrt((point[0] - pointOnLine[0]) ** 2 + (point[1] - pointOnLine[1]) ** 2 + (point[2] - pointOnLine[2]) ** 2) < lineWidth * 0.5;
    if (isInside) {
      intersects.push({
        distance: vec3_exports.distance(ray.origin, point),
        point: [...point],
        object,
        faceIndex: s
      });
    }
  }
}
function raycastScreenSpace(object, starts, ends, n, matrixWorld, raycaster, lineWidth, intersects) {
  const camera2 = raycaster.camera;
  const proj = camera2.projectionMatrix;
  const screenVal = screenSize.value;
  if (!screenVal)
    return;
  const sw = screenVal[0], sh = screenVal[1];
  const mv = mat4_exports.create();
  mat4_exports.multiply(mv, camera2.matrixWorldInverse, matrixWorld);
  const near = -camera2.near;
  const ssOrigin = new Float64Array(4);
  ssOrigin[0] = raycaster.ray.origin[0] + raycaster.ray.direction[0];
  ssOrigin[1] = raycaster.ray.origin[1] + raycaster.ray.direction[1];
  ssOrigin[2] = raycaster.ray.origin[2] + raycaster.ray.direction[2];
  ssOrigin[3] = 1;
  applyMat4Vec4(ssOrigin, camera2.matrixWorldInverse, ssOrigin[0], ssOrigin[1], ssOrigin[2], ssOrigin[3]);
  applyMat4Vec4(ssOrigin, proj, ssOrigin[0], ssOrigin[1], ssOrigin[2], ssOrigin[3]);
  const ssOw = ssOrigin[3];
  const ssOx = ssOrigin[0] / ssOw * sw * 0.5;
  const ssOy = ssOrigin[1] / ssOw * sh * 0.5;
  const point = [0, 0, 0];
  const pointOnLine = [0, 0, 0];
  for (let s = 0; s < n; s++) {
    const vi = s * 4 * 3;
    const ax = starts[vi], ay = starts[vi + 1], az = starts[vi + 2];
    const bx = ends[vi], by = ends[vi + 1], bz = ends[vi + 2];
    _start4[0] = mv[0] * ax + mv[4] * ay + mv[8] * az + mv[12];
    _start4[1] = mv[1] * ax + mv[5] * ay + mv[9] * az + mv[13];
    _start4[2] = mv[2] * ax + mv[6] * ay + mv[10] * az + mv[14];
    _start4[3] = 1;
    _end4[0] = mv[0] * bx + mv[4] * by + mv[8] * bz + mv[12];
    _end4[1] = mv[1] * bx + mv[5] * by + mv[9] * bz + mv[13];
    _end4[2] = mv[2] * bx + mv[6] * by + mv[10] * bz + mv[14];
    _end4[3] = 1;
    if (_start4[2] > near && _end4[2] > near)
      continue;
    if (_start4[2] > near) {
      const t = (_start4[2] - near) / (_start4[2] - _end4[2]);
      _start4[0] = _start4[0] + t * (_end4[0] - _start4[0]);
      _start4[1] = _start4[1] + t * (_end4[1] - _start4[1]);
      _start4[2] = near;
    } else if (_end4[2] > near) {
      const t = (_end4[2] - near) / (_end4[2] - _start4[2]);
      _end4[0] = _end4[0] + t * (_start4[0] - _end4[0]);
      _end4[1] = _end4[1] + t * (_start4[1] - _end4[1]);
      _end4[2] = near;
    }
    applyMat4Vec4(_start4, proj, _start4[0], _start4[1], _start4[2], 1);
    applyMat4Vec4(_end4, proj, _end4[0], _end4[1], _end4[2], 1);
    const sInvW = 1 / _start4[3];
    const eInvW = 1 / _end4[3];
    _start4[0] *= sInvW;
    _start4[1] *= sInvW;
    _start4[2] *= sInvW;
    _end4[0] *= eInvW;
    _end4[1] *= eInvW;
    _end4[2] *= eInvW;
    const spx = _start4[0] * sw * 0.5;
    const spy = _start4[1] * sh * 0.5;
    const epx = _end4[0] * sw * 0.5;
    const epy = _end4[1] * sh * 0.5;
    const sdx = epx - spx, sdy = epy - spy;
    const segLen2 = sdx * sdx + sdy * sdy;
    let param = 0;
    if (segLen2 > 1e-10) {
      param = Math.max(0, Math.min(1, ((ssOx - spx) * sdx + (ssOy - spy) * sdy) / segLen2));
    }
    const cpx = spx + param * sdx;
    const cpy = spy + param * sdy;
    const cpz = _start4[2] + param * (_end4[2] - _start4[2]);
    if (cpz < -1 || cpz > 1)
      continue;
    const pixDist = Math.sqrt((ssOx - cpx) ** 2 + (ssOy - cpy) ** 2);
    const isInside = pixDist < lineWidth * 0.5;
    if (isInside) {
      _start[0] = starts[vi];
      _start[1] = starts[vi + 1];
      _start[2] = starts[vi + 2];
      _end[0] = ends[vi];
      _end[1] = ends[vi + 1];
      _end[2] = ends[vi + 2];
      vec3_exports.transformMat4(_start, _start, matrixWorld);
      vec3_exports.transformMat4(_end, _end, matrixWorld);
      distanceSqToSegment(raycaster.ray.origin, raycaster.ray.direction, _start, _end, point, pointOnLine);
      intersects.push({
        distance: vec3_exports.distance(raycaster.ray.origin, point),
        point: [...point],
        object,
        faceIndex: s
      });
    }
  }
}
function raycastLine(object, material, geometry, raycaster, threshold, intersects) {
  const matrixWorld = object.matrixWorld;
  const startBuf = geometry.getBuffer("instanceStart");
  const endBuf = geometry.getBuffer("instanceEnd");
  if (!startBuf?.array || !endBuf?.array)
    return;
  const starts = startBuf.array;
  const ends = endBuf.array;
  const n = geometry.segmentCount;
  const lineWidth = material.lineWidth + threshold;
  if (material.worldUnits) {
    if (geometry.boundingBox) {
      const worldBox = [
        geometry.boundingBox[0],
        geometry.boundingBox[1],
        geometry.boundingBox[2],
        geometry.boundingBox[3],
        geometry.boundingBox[4],
        geometry.boundingBox[5]
      ];
      const m = lineWidth * 0.5;
      worldBox[0] -= m;
      worldBox[1] -= m;
      worldBox[2] -= m;
      worldBox[3] += m;
      worldBox[4] += m;
      worldBox[5] += m;
      if (!rayIntersectsBox3(raycaster.ray.origin, raycaster.ray.direction, worldBox, raycaster.far))
        return;
    }
    raycastWorldUnits(object, starts, ends, n, matrixWorld, raycaster, lineWidth, intersects);
  } else {
    if (!raycaster.camera) {
      console.error("LineSegments/Line: raycaster.camera must be set for screen-space raycasting.");
      return;
    }
    const screenVal = screenSize.value;
    if (!screenVal)
      return;
    raycastScreenSpace(object, starts, ends, n, matrixWorld, raycaster, lineWidth, intersects);
  }
}
var LineSegments = class extends Mesh {
  /**
   * Extra pick radius added to `material.lineWidth` for raycasting, in the same
   * units as the material (pixels for screen-space, world units for world-units mode).
   */
  threshold = 0;
  constructor(geometry, material) {
    super(geometry, material);
  }
  raycast(raycaster, intersects) {
    raycastLine(this, this.material, this.geometry, raycaster, this.threshold, intersects);
  }
};
var renderContextIdCounter = 0;
var computeContextIdCounter = 0;
function createComputeContext() {
  return {
    id: computeContextIdCounter++,
    isComputeContext: true
  };
}
function createRenderContext() {
  return {
    id: renderContextIdCounter++,
    // MRT
    mrt: null,
    // Clear state
    clearColor: true,
    clearColorValue: { r: 0, g: 0, b: 0, a: 1 },
    clearDepth: true,
    clearDepthValue: 1,
    clearStencil: true,
    clearStencilValue: 0,
    // Attachments
    color: true,
    depth: true,
    stencil: false,
    // Viewport/scissor
    viewport: false,
    viewportValue: { x: 0, y: 0, width: 0, height: 0, minDepth: 0, maxDepth: 1 },
    scissor: false,
    scissorValue: { x: 0, y: 0, width: 0, height: 0 },
    // Dimensions
    width: 0,
    height: 0,
    // Render target
    renderTarget: null,
    textures: null,
    depthTexture: null,
    activeCubeFace: 0,
    activeMipmapLevel: 0,
    // MSAA
    sampleCount: 1,
    // Context
    camera: null,
    // Type flag
    isRenderContext: true
  };
}
function createRenderContextsState() {
  return {
    contexts: /* @__PURE__ */ new Map(),
    defaultClearDepth: 1,
    defaultClearStencil: 0
  };
}
function buildAttachmentState(renderTarget) {
  if (renderTarget === null) {
    return "default";
  }
  const formats = renderTarget.textures.map((t) => t.format).join(",");
  const count = renderTarget.textures.length;
  const samples = renderTarget.samples;
  const depth = renderTarget._depthAttachment !== null;
  const stencil = renderTarget._depthAttachment !== null && renderTarget._depthAttachment.format.includes("stencil");
  return `${count}:${formats}:${samples}:${depth}:${stencil}`;
}
function buildMrtState(mrt) {
  if (mrt === null) {
    return "default";
  }
  return String(mrt.id);
}
function buildCacheKey(renderTarget, mrt, callDepth) {
  const attachmentState = buildAttachmentState(renderTarget);
  const mrtState = buildMrtState(mrt);
  return `${attachmentState}-${mrtState}-${callDepth}`;
}
function getRenderContext(state, renderTarget, mrt, callDepth) {
  const cacheKey = buildCacheKey(renderTarget, mrt, callDepth);
  let context = state.contexts.get(cacheKey);
  if (context === void 0) {
    context = createRenderContext();
    context.mrt = mrt;
    context.renderTarget = renderTarget;
    state.contexts.set(cacheKey, context);
  }
  if (renderTarget !== null) {
    context.sampleCount = renderTarget.samples === 0 ? 1 : renderTarget.samples;
    context.depth = renderTarget._depthAttachment !== null;
    context.stencil = renderTarget._depthAttachment !== null && renderTarget._depthAttachment.format.includes("stencil");
  }
  context.clearDepthValue = state.defaultClearDepth;
  context.clearStencilValue = state.defaultClearStencil;
  return context;
}
var renderItemIdCounter = 0;
function createRenderList() {
  return {
    object: null,
    camera: null,
    renderItems: [],
    renderItemsIndex: 0,
    opaque: [],
    transparent: [],
    occlusionQueryCount: 0
  };
}
function createRenderListsState() {
  return {
    lists: /* @__PURE__ */ new WeakMap()
  };
}
function getRenderList(state, object, camera2) {
  let cameraMap = state.lists.get(object);
  if (!cameraMap) {
    cameraMap = /* @__PURE__ */ new WeakMap();
    state.lists.set(object, cameraMap);
  }
  let list = cameraMap.get(camera2);
  if (!list) {
    list = createRenderList();
    cameraMap.set(camera2, list);
  }
  return list;
}
function beginRenderList(list, object, camera2) {
  list.object = object;
  list.camera = camera2;
  list.renderItemsIndex = 0;
  list.opaque.length = 0;
  list.transparent.length = 0;
  list.occlusionQueryCount = 0;
}
function getNextRenderItem(list) {
  const index2 = list.renderItemsIndex;
  let item = list.renderItems[index2];
  if (item === void 0) {
    item = {
      id: renderItemIdCounter++,
      mesh: null,
      geometry: null,
      material: null,
      groupOrder: 0,
      renderOrder: 0,
      z: 0
    };
    list.renderItems.push(item);
  }
  list.renderItemsIndex++;
  return item;
}
function pushRenderItem(list, mesh, geometry, material, groupOrder, z) {
  const item = getNextRenderItem(list);
  item.mesh = mesh;
  item.geometry = geometry;
  item.material = material;
  item.groupOrder = groupOrder;
  item.renderOrder = mesh.renderOrder;
  item.z = z;
  if (material.transparent) {
    list.transparent.push(item);
  } else {
    list.opaque.push(item);
  }
}
function sortRenderList(list, customOpaqueSort, customTransparentSort) {
  if (list.opaque.length > 1) {
    list.opaque.sort(painterSortStable);
  }
  if (list.transparent.length > 1) {
    list.transparent.sort(reversePainterSortStable);
  }
}
function painterSortStable(a, b) {
  if (a.groupOrder !== b.groupOrder) {
    return a.groupOrder - b.groupOrder;
  }
  if (a.renderOrder !== b.renderOrder) {
    return a.renderOrder - b.renderOrder;
  }
  if (a.z !== b.z) {
    return a.z - b.z;
  }
  return a.id - b.id;
}
function reversePainterSortStable(a, b) {
  if (a.groupOrder !== b.groupOrder) {
    return a.groupOrder - b.groupOrder;
  }
  if (a.renderOrder !== b.renderOrder) {
    return a.renderOrder - b.renderOrder;
  }
  if (a.z !== b.z) {
    return b.z - a.z;
  }
  return a.id - b.id;
}
var _frustum = create();
var _worldBox = [0, 0, 0, 0, 0, 0];
var _worldSphere = { center: [0, 0, 0], radius: 0 };
function collectRenderList(state, object, camera2, overrideMaterial = null) {
  const list = getRenderList(state, object, camera2);
  beginRenderList(list, object, camera2);
  setFromViewProjectionMatrix(_frustum, camera2.projectionMatrix, camera2.matrixWorldInverse, camera2.coordinateSystem);
  walkObject(list, object, camera2, overrideMaterial);
  sortRenderList(list);
  return list;
}
function walkObject(list, obj, camera2, overrideMaterial) {
  if (!obj.visible)
    return;
  if (obj.isMesh) {
    const mesh = obj;
    if (isMeshVisible(mesh)) {
      const material = overrideMaterial ?? mesh.material;
      const z = computeViewZ(mesh, camera2);
      pushRenderItem(
        list,
        mesh,
        mesh.geometry,
        material,
        0,
        // groupOrder - could be mesh.renderOrder or layer
        z
      );
    }
  }
  for (const child of obj.children) {
    walkObject(list, child, camera2, overrideMaterial);
  }
}
function isMeshVisible(mesh) {
  const geom = mesh.geometry;
  const wm = mesh.matrixWorld;
  if (geom.disposed)
    return false;
  if (!mesh.frustumCulled)
    return true;
  if (geom.boundingSphere !== void 0) {
    const ls = geom.boundingSphere;
    const cx = ls.center[0];
    const cy = ls.center[1];
    const cz = ls.center[2];
    _worldSphere.center[0] = wm[0] * cx + wm[4] * cy + wm[8] * cz + wm[12];
    _worldSphere.center[1] = wm[1] * cx + wm[5] * cy + wm[9] * cz + wm[13];
    _worldSphere.center[2] = wm[2] * cx + wm[6] * cy + wm[10] * cz + wm[14];
    const sx = Math.sqrt(wm[0] * wm[0] + wm[1] * wm[1] + wm[2] * wm[2]);
    const sy = Math.sqrt(wm[4] * wm[4] + wm[5] * wm[5] + wm[6] * wm[6]);
    const sz = Math.sqrt(wm[8] * wm[8] + wm[9] * wm[9] + wm[10] * wm[10]);
    _worldSphere.radius = ls.radius * Math.max(sx, sy, sz);
    return intersectsSphere(_frustum, _worldSphere);
  }
  if (geom.boundingBox !== void 0) {
    box3_exports.transformMat4(_worldBox, geom.boundingBox, wm);
    return intersectsBox3(_frustum, _worldBox);
  }
  return true;
}
function computeViewZ(mesh, camera2) {
  const wm = mesh.matrixWorld;
  const vm = camera2.matrixWorldInverse;
  const wx = wm[12];
  const wy = wm[13];
  const wz = wm[14];
  return vm[2] * wx + vm[6] * wy + vm[10] * wz + vm[14];
}
function isOffscreenCanvas(c) {
  return typeof OffscreenCanvas !== "undefined" && c instanceof OffscreenCanvas;
}
function canvas(r) {
  if (!r._canvasTarget) {
    throw new Error("[Renderer] no canvas: renderer was created in headless mode. Render to a RenderTarget instead.");
  }
  return r._canvasTarget.canvas;
}
function domElement(r) {
  const c = canvas(r);
  if (isOffscreenCanvas(c)) {
    throw new Error("[Renderer] domElement is an OffscreenCanvas and is not a DOM element. Use `renderer.canvas` (and readRenderTargetPixels for output) in worker/headless contexts.");
  }
  return c;
}
function frameWidth(r) {
  if (r.renderTarget)
    return r.renderTarget.width;
  if (r._canvasTarget)
    return canvas(r).width || 1;
  return 1;
}
function frameHeight(r) {
  if (r.renderTarget)
    return r.renderTarget.height;
  if (r._canvasTarget)
    return canvas(r).height || 1;
  return 1;
}
function handleDeviceLost(r, info) {
  console.error(`[WebGPURenderer] WebGPU Device Lost:
  Message: ${info.message}
  Reason: ${info.reason ?? "unknown"}`);
  r._isDeviceLost = true;
  r.onDeviceLost?.(info);
}
function setPixelRatio(r, value) {
  if (!r._canvasTarget) {
    throw new Error("[WebGPURenderer] setPixelRatio is not available in headless mode.");
  }
  r._canvasTarget.setPixelRatio(value);
}
function setViewport(r, x, y = 0, width = 0, height = 0, minDepth = 0, maxDepth = 1) {
  if (Array.isArray(x)) {
    r._viewport = [x[0], x[1], x[2], x[3]];
    r._viewportMinDepth = 0;
    r._viewportMaxDepth = 1;
  } else {
    r._viewport = [x, y, width, height];
    r._viewportMinDepth = minDepth;
    r._viewportMaxDepth = maxDepth;
  }
}
function getViewport(r) {
  if (r._viewport)
    return [...r._viewport];
  const w = r._canvasTarget?.getSize().width ?? 0;
  const h = r._canvasTarget?.getSize().height ?? 0;
  return [0, 0, w, h];
}
function setScissor(r, x, y = 0, width = 0, height = 0) {
  r._scissor = Array.isArray(x) ? [x[0], x[1], x[2], x[3]] : [x, y, width, height];
}
function getScissor(r) {
  if (r._scissor)
    return [...r._scissor];
  const w = r._canvasTarget?.getSize().width ?? 0;
  const h = r._canvasTarget?.getSize().height ?? 0;
  return [0, 0, w, h];
}
function setScissorTest(r, enable) {
  r._scissorTest = enable;
}
function prepareRenderObjects(r, scene2, camera2, passCtx, passId, overrideMaterial, prepare) {
  const inspector = r.inspector;
  if (inspector)
    inspector.perf.start("collectRenderList");
  const renderList = collectRenderList(r._renderLists, scene2, camera2, overrideMaterial);
  if (inspector)
    inspector.perf.end("collectRenderList");
  const preparedObjects = [];
  for (const items of [renderList.opaque, renderList.transparent]) {
    for (const item of items) {
      if (!item.mesh || !item.material || !item.geometry)
        continue;
      const renderObject = getRenderObject(r._renderObjects, item.mesh, item.material, scene2, camera2, passCtx, passId);
      if (!prepare(r._nodes, renderObject))
        continue;
      if (inspector)
        inspector.perf.start("updateBefore");
      updateBefore(r._nodes, renderObject);
      if (inspector)
        inspector.perf.end("updateBefore");
      preparedObjects.push({ renderObject, item });
    }
  }
  return preparedObjects;
}
function resolveViewportScissor(r, passCtx) {
  const rt = r.renderTarget;
  const viewport = rt ? rt.viewport : r._viewport;
  const scissor = rt ? rt.scissor : r._scissor;
  const scissorTest = rt ? rt.scissorTest : r._scissorTest;
  const minDepth = rt ? 0 : r._viewportMinDepth;
  const maxDepth = rt ? 1 : r._viewportMaxDepth;
  const pr = rt ? 1 : r._canvasTarget?.getPixelRatio() ?? 1;
  const fbW = passCtx.width;
  const fbH = passCtx.height;
  if (viewport) {
    const vv = passCtx.viewportValue;
    vv.x = Math.floor(viewport[0] * pr);
    vv.y = Math.floor(viewport[1] * pr);
    vv.width = Math.floor(viewport[2] * pr);
    vv.height = Math.floor(viewport[3] * pr);
    vv.minDepth = minDepth;
    vv.maxDepth = maxDepth;
    passCtx.viewport = true;
  } else {
    passCtx.viewport = false;
  }
  if (scissorTest && scissor) {
    const sv = passCtx.scissorValue;
    let x = Math.floor(scissor[0] * pr);
    let y = Math.floor(scissor[1] * pr);
    let w = Math.floor(scissor[2] * pr);
    let h = Math.floor(scissor[3] * pr);
    if (x < 0) {
      w += x;
      x = 0;
    }
    if (y < 0) {
      h += y;
      y = 0;
    }
    w = Math.max(0, Math.min(w, fbW - x));
    h = Math.max(0, Math.min(h, fbH - y));
    sv.x = x;
    sv.y = y;
    sv.width = w;
    sv.height = h;
    passCtx.scissor = !(x === 0 && y === 0 && w === fbW && h === fbH);
  } else {
    passCtx.scissor = false;
  }
}
function createContext(canvas3, attrs) {
  const gl = canvas3.getContext("webgl2", attrs);
  if (!gl) {
    throw new Error("[WebGLRenderer] WebGL2 is not available in this environment.");
  }
  gl.getExtension("EXT_color_buffer_float");
  gl.getExtension("EXT_color_buffer_half_float");
  gl.getExtension("OES_texture_float_linear");
  gl.getExtension("EXT_float_blend");
  gl.getExtension("EXT_disjoint_timer_query_webgl2");
  return gl;
}
function createGeometriesState$1() {
  return { data: /* @__PURE__ */ new WeakMap() };
}
function getGeometryBuffers(state, geometry) {
  let gb = state.data.get(geometry);
  if (!gb) {
    gb = {
      attributeBuffers: /* @__PURE__ */ new Map(),
      attributeVersions: /* @__PURE__ */ new Map(),
      attributeSizes: /* @__PURE__ */ new Map(),
      indexBuffer: null,
      indexVersion: -1,
      indexSize: -1,
      vaos: /* @__PURE__ */ new Map()
    };
    state.data.set(geometry, gb);
  }
  return gb;
}
function glIndexType(gl, array2) {
  if (array2 instanceof Uint8Array)
    return gl.UNSIGNED_BYTE;
  if (array2 instanceof Uint16Array)
    return gl.UNSIGNED_SHORT;
  if (array2 instanceof Uint32Array)
    return gl.UNSIGNED_INT;
  const ctorName = array2?.constructor?.name ?? typeof array2;
  throw new Error(`[WebGLRenderer] index buffer array type '${ctorName}' is not supported on the WebGL2 backend (expected Uint8Array, Uint16Array, or Uint32Array).`);
}
function attribFormat(type) {
  switch (type) {
    case "f32":
      return { glType: "float", size: 1, slots: 1, byteSize: 4 };
    case "vec2f":
      return { glType: "float", size: 2, slots: 1, byteSize: 8 };
    case "vec3f":
      return { glType: "float", size: 3, slots: 1, byteSize: 12 };
    case "vec4f":
      return { glType: "float", size: 4, slots: 1, byteSize: 16 };
    case "i32":
      return { glType: "int", size: 1, slots: 1, byteSize: 4 };
    case "vec2i":
      return { glType: "int", size: 2, slots: 1, byteSize: 8 };
    case "vec3i":
      return { glType: "int", size: 3, slots: 1, byteSize: 12 };
    case "vec4i":
      return { glType: "int", size: 4, slots: 1, byteSize: 16 };
    case "u32":
      return { glType: "uint", size: 1, slots: 1, byteSize: 4 };
    case "vec2u":
      return { glType: "uint", size: 2, slots: 1, byteSize: 8 };
    case "vec3u":
      return { glType: "uint", size: 3, slots: 1, byteSize: 12 };
    case "vec4u":
      return { glType: "uint", size: 4, slots: 1, byteSize: 16 };
    case "mat2x2f":
      return { glType: "float", size: 2, slots: 2, byteSize: 16 };
    case "mat3x3f":
      return { glType: "float", size: 3, slots: 3, byteSize: 36 };
    case "mat4x4f":
      return { glType: "float", size: 4, slots: 4, byteSize: 64 };
    default:
      throw new Error(`[WebGLRenderer] vertex attribute format '${type}' is not supported on the WebGL2 backend.`);
  }
}
function glComponentType(gl, glType) {
  switch (glType) {
    case "int":
      return gl.INT;
    case "uint":
      return gl.UNSIGNED_INT;
    default:
      return gl.FLOAT;
  }
}
function uploadDirtyRanges(gl, target, array2, buffer) {
  const ranges = buffer.updateRanges;
  ranges.sort((a, b) => a.start - b.start);
  let mergeIndex = 0;
  for (let i = 1; i < ranges.length; i++) {
    const prev = ranges[mergeIndex];
    const r = ranges[i];
    if (r.start <= prev.start + prev.count + 1) {
      prev.count = Math.max(prev.count, r.start + r.count - prev.start);
    } else {
      mergeIndex++;
      ranges[mergeIndex] = r;
    }
  }
  ranges.length = mergeIndex + 1;
  const bpe = array2.BYTES_PER_ELEMENT;
  for (let i = 0; i < ranges.length; i++) {
    const r = ranges[i];
    gl.bufferSubData(target, r.start * bpe, array2, r.start, r.count);
  }
  buffer.clearUpdateRanges();
}
function ensureAttributeBuffer(gl, gb, name, buffer) {
  const array2 = buffer.array;
  if (!array2)
    throw new Error(`[WebGLRenderer] attribute buffer '${name}' has null array.`);
  let glBuffer = gb.attributeBuffers.get(name);
  const lastSize = gb.attributeSizes.get(name) ?? -1;
  if (!glBuffer || lastSize < array2.byteLength) {
    if (!glBuffer) {
      const created = gl.createBuffer();
      if (!created)
        throw new Error("[WebGLRenderer] gl.createBuffer returned null.");
      glBuffer = created;
      gb.attributeBuffers.set(name, glBuffer);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, glBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, array2, gl.STATIC_DRAW);
    gb.attributeSizes.set(name, array2.byteLength);
    gb.attributeVersions.set(name, buffer.version);
    buffer.clearUpdateRanges();
    return glBuffer;
  }
  if (buffer.updateRanges.length > 0) {
    gl.bindBuffer(gl.ARRAY_BUFFER, glBuffer);
    uploadDirtyRanges(gl, gl.ARRAY_BUFFER, array2, buffer);
    gb.attributeVersions.set(name, buffer.version);
  } else if (gb.attributeVersions.get(name) !== buffer.version) {
    gl.bindBuffer(gl.ARRAY_BUFFER, glBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, array2);
    gb.attributeVersions.set(name, buffer.version);
  }
  return glBuffer;
}
function ensureIndexBuffer(gl, gb, index2) {
  const array2 = index2.array;
  if (!array2)
    throw new Error("[WebGLRenderer] index buffer has null array.");
  if (!gb.indexBuffer || gb.indexSize < array2.byteLength) {
    if (!gb.indexBuffer) {
      const created = gl.createBuffer();
      if (!created)
        throw new Error("[WebGLRenderer] gl.createBuffer returned null (index).");
      gb.indexBuffer = created;
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gb.indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, array2, gl.STATIC_DRAW);
    gb.indexSize = array2.byteLength;
    gb.indexVersion = index2.version;
    index2.clearUpdateRanges();
    return gb.indexBuffer;
  }
  if (index2.updateRanges.length > 0) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gb.indexBuffer);
    uploadDirtyRanges(gl, gl.ELEMENT_ARRAY_BUFFER, array2, index2);
    gb.indexVersion = index2.version;
  } else if (gb.indexVersion !== index2.version) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gb.indexBuffer);
    gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, array2);
    gb.indexVersion = index2.version;
  }
  return gb.indexBuffer;
}
function prepareGeometry(gl, state, geometry, nodeState, program) {
  const gb = getGeometryBuffers(state, geometry);
  gl.bindVertexArray(null);
  for (const group of nodeState.vertexBufferGroups) {
    if (group.name !== null) {
      const buffer = geometry.buffers.get(group.name);
      if (buffer)
        ensureAttributeBuffer(gl, gb, group.name, buffer);
    } else if (group.buffer) {
      const key = `__direct_${group.attributes[0]?.shaderLocation ?? 0}`;
      ensureAttributeBuffer(gl, gb, key, group.buffer);
    }
  }
  let indexType = null;
  if (geometry.index) {
    ensureIndexBuffer(gl, gb, geometry.index);
    indexType = glIndexType(gl, geometry.index.array);
  }
  let vao = gb.vaos.get(program);
  if (!vao) {
    const created = gl.createVertexArray();
    if (!created)
      throw new Error("[WebGLRenderer] gl.createVertexArray returned null.");
    vao = created;
    gb.vaos.set(program, vao);
    gl.bindVertexArray(vao);
    for (const group of nodeState.vertexBufferGroups) {
      let glBuffer;
      if (group.name !== null) {
        glBuffer = gb.attributeBuffers.get(group.name);
      } else if (group.buffer) {
        const key = `__direct_${group.attributes[0]?.shaderLocation ?? 0}`;
        glBuffer = gb.attributeBuffers.get(key);
      }
      if (!glBuffer)
        continue;
      gl.bindBuffer(gl.ARRAY_BUFFER, glBuffer);
      for (const attr of group.attributes) {
        const fmt = attribFormat(attr.type);
        const compType = glComponentType(gl, fmt.glType);
        const stride = group.stride > 0 ? group.stride : fmt.byteSize;
        const columnBytes = fmt.size * 4;
        for (let slot = 0; slot < fmt.slots; slot++) {
          const location = attr.shaderLocation + slot;
          const offset2 = attr.offset + slot * columnBytes;
          if (state.maxVertexAttribs == null) {
            state.maxVertexAttribs = gl.getParameter(gl.MAX_VERTEX_ATTRIBS);
          }
          if (location >= state.maxVertexAttribs) {
            throw new Error(`[WebGLRenderer] a geometry uses vertex attribute location ${location}, but this device's MAX_VERTEX_ATTRIBS=${state.maxVertexAttribs}; reduce the number of vertex attributes on the WebGL2 backend.`);
          }
          gl.enableVertexAttribArray(location);
          if (fmt.glType === "float") {
            gl.vertexAttribPointer(location, fmt.size, compType, false, stride, offset2);
          } else {
            gl.vertexAttribIPointer(location, fmt.size, compType, stride, offset2);
          }
          if (group.instanced)
            gl.vertexAttribDivisor(location, 1);
        }
      }
    }
    if (gb.indexBuffer) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gb.indexBuffer);
    }
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
  }
  return { vao, indexType };
}
var FRAGMENT_STAGE_MARKER = "// ---- fragment stage ----";
function createProgramCache() {
  return { programs: /* @__PURE__ */ new Map() };
}
function splitStages(code) {
  const idx = code.indexOf(FRAGMENT_STAGE_MARKER);
  if (idx === -1) {
    return {
      vertex: code,
      fragment: "#version 300 es\nprecision highp float;\nvoid main() {}"
    };
  }
  return {
    vertex: code.slice(0, idx).trimEnd(),
    // Skip past the marker line to the start of the fragment source.
    fragment: code.slice(idx + FRAGMENT_STAGE_MARKER.length).trimStart()
  };
}
function compileShader$1(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader)
    throw new Error("[WebGLRenderer] gl.createShader returned null.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log2 = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    const stage = type === gl.VERTEX_SHADER ? "vertex" : "fragment";
    throw new Error(`[WebGLRenderer] ${stage} shader compile failed:
${log2}
---- source ----
${source}`);
  }
  return shader;
}
function getProgram(gl, cache, code, uniformGroups) {
  const existing = cache.programs.get(code);
  if (existing)
    return existing;
  const { vertex, fragment } = splitStages(code);
  const vs = compileShader$1(gl, gl.VERTEX_SHADER, vertex);
  const fs = compileShader$1(gl, gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!program)
    throw new Error("[WebGLRenderer] gl.createProgram returned null.");
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log2 = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(`[WebGLRenderer] program link failed:
${log2}`);
  }
  const uboBindingPoints = /* @__PURE__ */ new Map();
  let nextBindingPoint = 0;
  for (const group of uniformGroups) {
    if (group.members.length === 0)
      continue;
    if (uboBindingPoints.has(group.groupName))
      continue;
    const blockName = `Uniforms_${group.groupName}`;
    const blockIndex = gl.getUniformBlockIndex(program, blockName);
    if (blockIndex === gl.INVALID_INDEX)
      continue;
    const bindingPoint = nextBindingPoint++;
    gl.uniformBlockBinding(program, blockIndex, bindingPoint);
    uboBindingPoints.set(group.groupName, bindingPoint);
  }
  const drawBaseLocation = gl.getUniformLocation(program, "u_drawBase");
  const fragCoordFlipHeightLocation = gl.getUniformLocation(program, "u_fragCoordFlipHeight");
  const info = {
    program,
    uboBindingPoints,
    samplerLocations: /* @__PURE__ */ new Map(),
    flipLocations: /* @__PURE__ */ new Map(),
    drawBaseLocation,
    fragCoordFlipHeightLocation
  };
  cache.programs.set(code, info);
  return info;
}
function createTransformFeedbackProgram(gl, vertex, fragment, feedbackVaryings, uniformGroups) {
  const vs = compileShader$1(gl, gl.VERTEX_SHADER, vertex);
  const fs = compileShader$1(gl, gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!program)
    throw new Error("[WebGLRenderer] gl.createProgram returned null.");
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.transformFeedbackVaryings(program, feedbackVaryings, gl.SEPARATE_ATTRIBS);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log2 = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(`[WebGLRenderer] transform-feedback program link failed:
${log2}`);
  }
  const uboBindingPoints = /* @__PURE__ */ new Map();
  let nextBindingPoint = 0;
  for (const group of uniformGroups) {
    if (group.members.length === 0)
      continue;
    if (uboBindingPoints.has(group.groupName))
      continue;
    const blockName = `Uniforms_${group.groupName}`;
    const blockIndex = gl.getUniformBlockIndex(program, blockName);
    if (blockIndex === gl.INVALID_INDEX)
      continue;
    const bindingPoint = nextBindingPoint++;
    gl.uniformBlockBinding(program, blockIndex, bindingPoint);
    uboBindingPoints.set(group.groupName, bindingPoint);
  }
  return { program, uboBindingPoints, samplerLocations: /* @__PURE__ */ new Map(), flipLocations: /* @__PURE__ */ new Map() };
}
function disposePrograms(gl, cache) {
  for (const { program } of cache.programs.values()) {
    gl.deleteProgram(program);
  }
  cache.programs.clear();
}
function getProgramCacheStats(cache) {
  return { programCount: cache.programs.size };
}
function createRenderObjectGlCache() {
  return { data: /* @__PURE__ */ new WeakMap() };
}
function getRenderObjectGl(cache, renderObject) {
  let gl = cache.data.get(renderObject);
  if (!gl) {
    gl = { program: null };
    cache.data.set(renderObject, gl);
  }
  return gl;
}
function prepareRenderObject$1(gl, nodes, programs, _geometries, renderObjectGl, renderObject, glslOptions) {
  if (renderObject.geometry.indirect) {
    throw new Error("[WebGLRenderer] indirect draw (geometry.indirect) is not supported on the WebGL2 backend; use WebGPURenderer.");
  }
  if (needsNodeUpdate(nodes, renderObject)) {
    const cacheKey = computeRenderObjectCacheKey(renderObject.material, renderObject.geometry, renderObject.renderContext, glslOptions?.maxTextureSize);
    const compile2 = glslOptions ? (slots) => compileGlsl(slots, glslOptions) : compileGlsl;
    compileNodeState(nodes, renderObject, cacheKey, compile2);
    getRenderObjectGl(renderObjectGl, renderObject).program = null;
  }
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState || !nodeState.vertexCode)
    return false;
  getBindings(renderObject);
  const payload = getRenderObjectGl(renderObjectGl, renderObject);
  if (!payload.program) {
    payload.program = getProgram(gl, programs, nodeState.vertexCode, nodeState.uniformGroups);
  }
  return true;
}
function glMinFilter(gl, min4, mip, hasMips) {
  if (!hasMips)
    return min4 === "nearest" ? gl.NEAREST : gl.LINEAR;
  if (min4 === "nearest") {
    return mip === "nearest" ? gl.NEAREST_MIPMAP_NEAREST : gl.NEAREST_MIPMAP_LINEAR;
  }
  return mip === "nearest" ? gl.LINEAR_MIPMAP_NEAREST : gl.LINEAR_MIPMAP_LINEAR;
}
function glMagFilter(gl, mag) {
  return mag === "nearest" ? gl.NEAREST : gl.LINEAR;
}
function glWrap(gl, mode) {
  switch (mode) {
    case "repeat":
      return gl.REPEAT;
    case "mirror-repeat":
      return gl.MIRRORED_REPEAT;
    default:
      return gl.CLAMP_TO_EDGE;
  }
}
function glCompareFunc(gl, compare) {
  switch (compare) {
    case "never":
      return gl.NEVER;
    case "less":
      return gl.LESS;
    case "equal":
      return gl.EQUAL;
    case "less-equal":
      return gl.LEQUAL;
    case "greater":
      return gl.GREATER;
    case "not-equal":
      return gl.NOTEQUAL;
    case "greater-equal":
      return gl.GEQUAL;
    default:
      return gl.ALWAYS;
  }
}
function createGlSamplersState() {
  return { cache: /* @__PURE__ */ new Map(), all: /* @__PURE__ */ new Set(), maxAnisotropy: null };
}
function getMaxAnisotropy(gl, state) {
  if (state.maxAnisotropy === null) {
    const ext = gl.getExtension("EXT_texture_filter_anisotropic");
    state.maxAnisotropy = ext ? gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
  }
  return state.maxAnisotropy;
}
function getGlSampler(gl, state, gpuSampler, hasMips) {
  const key = `${gpuSampler.settingsKey}|mips=${hasMips}`;
  const existing = state.cache.get(key);
  if (existing)
    return existing;
  const sampler3 = gl.createSampler();
  if (!sampler3)
    throw new Error("[WebGLRenderer] gl.createSampler returned null.");
  gl.samplerParameteri(sampler3, gl.TEXTURE_MIN_FILTER, glMinFilter(gl, gpuSampler.minFilter, gpuSampler.mipmapFilter, hasMips));
  gl.samplerParameteri(sampler3, gl.TEXTURE_MAG_FILTER, glMagFilter(gl, gpuSampler.magFilter));
  gl.samplerParameteri(sampler3, gl.TEXTURE_WRAP_S, glWrap(gl, gpuSampler.addressModeU));
  gl.samplerParameteri(sampler3, gl.TEXTURE_WRAP_T, glWrap(gl, gpuSampler.addressModeV));
  gl.samplerParameteri(sampler3, gl.TEXTURE_WRAP_R, glWrap(gl, gpuSampler.addressModeW));
  if (gpuSampler.compare) {
    gl.samplerParameteri(sampler3, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.samplerParameteri(sampler3, gl.TEXTURE_COMPARE_FUNC, glCompareFunc(gl, gpuSampler.compare));
  }
  if (gpuSampler.maxAnisotropy > 1) {
    const max4 = getMaxAnisotropy(gl, state);
    if (max4 > 0) {
      const ext = gl.getExtension("EXT_texture_filter_anisotropic");
      gl.samplerParameterf(sampler3, ext.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(gpuSampler.maxAnisotropy, max4));
    }
  }
  state.cache.set(key, sampler3);
  state.all.add(sampler3);
  return sampler3;
}
function disposeGlSamplers(gl, state) {
  for (const s of state.all)
    gl.deleteSampler(s);
  state.all.clear();
  state.cache.clear();
}
function getGlSamplersStats(state) {
  return { samplerCount: state.all.size };
}
function glFormat(gl, format) {
  switch (format) {
    // 8-bit unorm color.
    case "rgba8unorm":
    case "rgba8unorm-srgb":
      return {
        internalFormat: format.endsWith("srgb") ? gl.SRGB8_ALPHA8 : gl.RGBA8,
        format: gl.RGBA,
        type: gl.UNSIGNED_BYTE,
        isDepth: false
      };
    case "bgra8unorm":
      throw new Error("[WebGLRenderer] bgra8unorm is not supported on the WebGL2 backend (no BGRA internal format); use 'rgba8unorm' instead.");
    case "rg8unorm":
      return { internalFormat: gl.RG8, format: gl.RG, type: gl.UNSIGNED_BYTE, isDepth: false };
    case "r8unorm":
      return { internalFormat: gl.R8, format: gl.RED, type: gl.UNSIGNED_BYTE, isDepth: false };
    // 16-bit float color.
    case "rgba16float":
      return { internalFormat: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT, isDepth: false };
    case "rg16float":
      return { internalFormat: gl.RG16F, format: gl.RG, type: gl.HALF_FLOAT, isDepth: false };
    case "r16float":
      return { internalFormat: gl.R16F, format: gl.RED, type: gl.HALF_FLOAT, isDepth: false };
    // 32-bit float color.
    case "rgba32float":
      return { internalFormat: gl.RGBA32F, format: gl.RGBA, type: gl.FLOAT, isDepth: false };
    case "rg32float":
      return { internalFormat: gl.RG32F, format: gl.RG, type: gl.FLOAT, isDepth: false };
    case "r32float":
      return { internalFormat: gl.R32F, format: gl.RED, type: gl.FLOAT, isDepth: false };
    // Integer color (never filterable → texelFetch-only; NEAREST enforced at creation). The
    // client format is the *_INTEGER variant; the type sizes the source typed array's components.
    case "r8uint":
      return { internalFormat: gl.R8UI, format: gl.RED_INTEGER, type: gl.UNSIGNED_BYTE, isDepth: false };
    case "rg8uint":
      return { internalFormat: gl.RG8UI, format: gl.RG_INTEGER, type: gl.UNSIGNED_BYTE, isDepth: false };
    case "rgba8uint":
      return { internalFormat: gl.RGBA8UI, format: gl.RGBA_INTEGER, type: gl.UNSIGNED_BYTE, isDepth: false };
    case "r8sint":
      return { internalFormat: gl.R8I, format: gl.RED_INTEGER, type: gl.BYTE, isDepth: false };
    case "rg8sint":
      return { internalFormat: gl.RG8I, format: gl.RG_INTEGER, type: gl.BYTE, isDepth: false };
    case "rgba8sint":
      return { internalFormat: gl.RGBA8I, format: gl.RGBA_INTEGER, type: gl.BYTE, isDepth: false };
    case "r16uint":
      return { internalFormat: gl.R16UI, format: gl.RED_INTEGER, type: gl.UNSIGNED_SHORT, isDepth: false };
    case "rg16uint":
      return { internalFormat: gl.RG16UI, format: gl.RG_INTEGER, type: gl.UNSIGNED_SHORT, isDepth: false };
    case "rgba16uint":
      return { internalFormat: gl.RGBA16UI, format: gl.RGBA_INTEGER, type: gl.UNSIGNED_SHORT, isDepth: false };
    case "r16sint":
      return { internalFormat: gl.R16I, format: gl.RED_INTEGER, type: gl.SHORT, isDepth: false };
    case "rg16sint":
      return { internalFormat: gl.RG16I, format: gl.RG_INTEGER, type: gl.SHORT, isDepth: false };
    case "rgba16sint":
      return { internalFormat: gl.RGBA16I, format: gl.RGBA_INTEGER, type: gl.SHORT, isDepth: false };
    case "r32uint":
      return { internalFormat: gl.R32UI, format: gl.RED_INTEGER, type: gl.UNSIGNED_INT, isDepth: false };
    case "rg32uint":
      return { internalFormat: gl.RG32UI, format: gl.RG_INTEGER, type: gl.UNSIGNED_INT, isDepth: false };
    case "rgba32uint":
      return { internalFormat: gl.RGBA32UI, format: gl.RGBA_INTEGER, type: gl.UNSIGNED_INT, isDepth: false };
    case "r32sint":
      return { internalFormat: gl.R32I, format: gl.RED_INTEGER, type: gl.INT, isDepth: false };
    case "rg32sint":
      return { internalFormat: gl.RG32I, format: gl.RG_INTEGER, type: gl.INT, isDepth: false };
    case "rgba32sint":
      return { internalFormat: gl.RGBA32I, format: gl.RGBA_INTEGER, type: gl.INT, isDepth: false };
    // Depth / depth-stencil.
    case "depth16unorm":
      return { internalFormat: gl.DEPTH_COMPONENT16, format: gl.DEPTH_COMPONENT, type: gl.UNSIGNED_SHORT, isDepth: true };
    case "depth24plus":
      return { internalFormat: gl.DEPTH_COMPONENT24, format: gl.DEPTH_COMPONENT, type: gl.UNSIGNED_INT, isDepth: true };
    case "depth32float":
      return { internalFormat: gl.DEPTH_COMPONENT32F, format: gl.DEPTH_COMPONENT, type: gl.FLOAT, isDepth: true };
    case "depth24plus-stencil8":
      return { internalFormat: gl.DEPTH24_STENCIL8, format: gl.DEPTH_STENCIL, type: gl.UNSIGNED_INT_24_8, isDepth: true };
    case "depth32float-stencil8":
      return {
        internalFormat: gl.DEPTH32F_STENCIL8,
        format: gl.DEPTH_STENCIL,
        type: gl.FLOAT_32_UNSIGNED_INT_24_8_REV,
        isDepth: true
      };
    default:
      throw new Error(`[WebGLRenderer] texture format '${format}' is not supported on the WebGL2 backend.`);
  }
}
function isIntegerTextureFormat(format) {
  return format.endsWith("uint") || format.endsWith("sint");
}
function isDepthTextureFormat(format) {
  return format.startsWith("depth");
}
function isNonFilterableFormat(gl, format) {
  if (isDepthTextureFormat(format))
    return true;
  const cls = mipmapClassOf(format);
  if (cls === "integer")
    return true;
  if (cls === "float32")
    return !gl.getExtension("OES_texture_float_linear");
  return false;
}
function mipmapClassOf(format) {
  if (isIntegerTextureFormat(format))
    return "integer";
  if (format.includes("32float"))
    return "float32";
  if (format.includes("16float"))
    return "float16";
  return "unorm";
}
var mipmapWarned = /* @__PURE__ */ new Set();
function canGenerateMipmap(gl, format) {
  const cls = mipmapClassOf(format);
  if (cls === "unorm" || cls === "float16")
    return true;
  if (cls === "float32") {
    if (gl.getExtension("OES_texture_float_linear"))
      return true;
    if (!mipmapWarned.has(format)) {
      mipmapWarned.add(format);
      console.warn(`[WebGLRenderer] skipping generateMipmap for '${format}': 32-bit float linear filtering (OES_texture_float_linear) is unavailable, so mip generation would error.`);
    }
    return false;
  }
  if (!mipmapWarned.has(format)) {
    mipmapWarned.add(format);
    console.warn(`[WebGLRenderer] skipping generateMipmap for integer format '${format}': not texture-filterable.`);
  }
  return false;
}
function glTarget(gl, texture2) {
  switch (texture2.viewDimension) {
    case "cube":
      return gl.TEXTURE_CUBE_MAP;
    case "cube-array":
      throw new Error("[WebGLRenderer] cube-array textures are not supported on the WebGL2 backend.");
    case "2d-array":
      return gl.TEXTURE_2D_ARRAY;
    case "3d":
      return gl.TEXTURE_3D;
    default:
      return gl.TEXTURE_2D;
  }
}
function createGlTexturesState() {
  return { data: /* @__PURE__ */ new WeakMap(), bufferData: /* @__PURE__ */ new WeakMap(), all: /* @__PURE__ */ new Set() };
}
function uploadStorageRows(gl, arr, width, fullRows, remainder, rowFrom, rowTo, bytesPerTexel, glFormat2) {
  const comps = bytesPerTexel / 4;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const fullTo = Math.min(rowTo, fullRows - 1);
  if (fullTo >= rowFrom) {
    const count = fullTo - rowFrom + 1;
    const view2 = new Uint32Array(arr.buffer, arr.byteOffset + rowFrom * width * bytesPerTexel, count * width * comps);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, rowFrom, width, count, glFormat2, gl.UNSIGNED_INT, view2);
  }
  if (remainder > 0 && rowFrom <= fullRows && rowTo >= fullRows) {
    const view2 = new Uint32Array(arr.buffer, arr.byteOffset + fullRows * width * bytesPerTexel, remainder * comps);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, fullRows, remainder, 1, glFormat2, gl.UNSIGNED_INT, view2);
  }
}
function storageTexelFormat(gl, bytesPerTexel) {
  if (bytesPerTexel === 4)
    return { internalFormat: gl.R32UI, glFormat: gl.RED_INTEGER };
  if (bytesPerTexel === 8)
    return { internalFormat: gl.RG32UI, glFormat: gl.RG_INTEGER };
  return { internalFormat: gl.RGBA32UI, glFormat: gl.RGBA_INTEGER };
}
function updateStorageBufferTexture(gl, state, source) {
  const { buffer, width, height, bytesPerTexel } = source;
  const arr = buffer.array;
  if (arr == null) {
    throw new Error("[WebGLRenderer] storage() read-lowering: the storage buffer has no CPU `array` to reinterpret (its data was released after upload); keep it resident to sample it on WebGL2.");
  }
  const { internalFormat, glFormat: glFormat2 } = storageTexelFormat(gl, bytesPerTexel);
  const comps = bytesPerTexel / 4;
  if (state.maxTextureSize == null)
    state.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  const max4 = state.maxTextureSize;
  if (width > max4 || height > max4) {
    throw new Error(`[WebGLRenderer] storage() read-lowering: the buffer needs a ${width}\xD7${height} texel grid, which exceeds this device's MAX_TEXTURE_SIZE=${max4}; split or reshape the buffer.`);
  }
  const totalTexels = arr.byteLength / bytesPerTexel;
  const fullRows = Math.floor(totalTexels / width);
  const remainder = totalTexels - fullRows * width;
  let data = state.bufferData.get(buffer);
  if (!data) {
    const texture2 = gl.createTexture();
    if (!texture2)
      throw new Error("[WebGLRenderer] gl.createTexture returned null (storage buffer texture).");
    state.all.add(texture2);
    gl.bindTexture(gl.TEXTURE_2D, texture2);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, glFormat2, gl.UNSIGNED_INT, null);
    setDefaultMinFilter(gl, gl.TEXTURE_2D, false, true);
    uploadStorageRows(gl, arr, width, fullRows, remainder, 0, height - 1, bytesPerTexel, glFormat2);
    data = { texture: texture2, version: buffer.version, width, height };
    state.bufferData.set(buffer, data);
    return texture2;
  }
  const sizeChanged = data.width !== width || data.height !== height;
  if (!sizeChanged && data.version === buffer.version && buffer.updateRanges.length === 0) {
    return data.texture;
  }
  gl.bindTexture(gl.TEXTURE_2D, data.texture);
  if (sizeChanged) {
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, glFormat2, gl.UNSIGNED_INT, null);
    uploadStorageRows(gl, arr, width, fullRows, remainder, 0, height - 1, bytesPerTexel, glFormat2);
    data.width = width;
    data.height = height;
  } else {
    const raw = buffer.updateRanges.length > 0 ? collapseUpdateRanges(buffer.updateRanges, width * comps) : null;
    const y0 = raw ? Math.max(0, raw.rowStart) : 0;
    const y1 = raw ? Math.min(height - 1, raw.rowStart + raw.rowCount - 1) : -1;
    if (raw && y1 >= y0 && y1 - y0 + 1 <= height / 2) {
      uploadStorageRows(gl, arr, width, fullRows, remainder, y0, y1, bytesPerTexel, glFormat2);
    } else {
      uploadStorageRows(gl, arr, width, fullRows, remainder, 0, height - 1, bytesPerTexel, glFormat2);
    }
  }
  buffer.clearUpdateRanges();
  data.version = buffer.version;
  return data.texture;
}
function getGlTextureData(state, texture2) {
  return state.data.get(texture2) ?? null;
}
function setDefaultMinFilter(gl, target, generateMipmaps2, nonFilterable) {
  const min4 = nonFilterable ? gl.NEAREST : generateMipmaps2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR;
  gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, min4);
  gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, nonFilterable ? gl.NEAREST : gl.LINEAR);
  gl.texParameteri(target, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(target, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}
function ensureGlTexture(gl, state, texture2) {
  let data = state.data.get(texture2);
  if (!data) {
    const glTexture = gl.createTexture();
    if (!glTexture)
      throw new Error("[WebGLRenderer] gl.createTexture returned null.");
    state.all.add(glTexture);
    data = {
      texture: glTexture,
      target: glTarget(gl, texture2),
      fmt: glFormat(gl, texture2.format),
      version: -1,
      generation: 0,
      allocated: false,
      allocW: 0,
      allocH: 0
    };
    state.data.set(texture2, data);
  }
  return data;
}
function mipLevelCount(texture2) {
  if (texture2.mipmaps.length > 0) {
    return texture2.mipmaps.length + 1;
  }
  if (texture2.generateMipmaps) {
    return Math.floor(Math.log2(Math.max(texture2.width, texture2.height))) + 1;
  }
  return Math.max(1, texture2.mipLevelCount);
}
function typedArrayOf(sourceData) {
  if (sourceData && typeof sourceData === "object" && "data" in sourceData) {
    const d2 = sourceData.data;
    if (ArrayBuffer.isView(d2))
      return d2;
  }
  return null;
}
function isExternalImage(data) {
  if (!data || typeof data !== "object")
    return false;
  return typeof ImageBitmap !== "undefined" && data instanceof ImageBitmap || typeof HTMLImageElement !== "undefined" && data instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && data instanceof HTMLCanvasElement || typeof OffscreenCanvas !== "undefined" && data instanceof OffscreenCanvas || typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement || typeof ImageData !== "undefined" && data instanceof ImageData;
}
function upload2D(gl, texture2, data) {
  const source = texture2.source;
  if (!source || !source.data)
    return;
  const { internalFormat, format, type } = data.fmt;
  const w = texture2.width;
  const h = texture2.height;
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, texture2.flipY);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, texture2.premultiplyAlpha);
  const typed = typedArrayOf(source.data);
  if (typed) {
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, typed);
  } else if (isExternalImage(source.data)) {
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, format, type, source.data);
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
}
function uploadPartial2D(gl, texture2, data, span) {
  const source = texture2.source;
  if (!source || !source.data)
    return;
  const typed = typedArrayOf(source.data);
  if (!typed)
    return;
  const { format, type } = data.fmt;
  const width = texture2.width;
  const comps = Math.round(typed.length / (width * texture2.height));
  const { y0, rows } = span;
  const start = y0 * width * comps;
  const sub3 = typed.subarray(start, start + rows * width * comps);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y0, width, rows, format, type, sub3);
}
function uploadCube(gl, texture2, data) {
  if (texture2.sources.length < 6)
    return;
  const { internalFormat, format, type } = data.fmt;
  const w = texture2.width;
  const h = texture2.height;
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, texture2.flipY);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, texture2.premultiplyAlpha);
  for (let face = 0; face < 6; face++) {
    const source = texture2.sources[face];
    if (!source?.data)
      continue;
    const target = gl.TEXTURE_CUBE_MAP_POSITIVE_X + face;
    const typed = typedArrayOf(source.data);
    if (typed) {
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(target, 0, internalFormat, w, h, 0, format, type, typed);
    } else if (isExternalImage(source.data)) {
      gl.texImage2D(target, 0, internalFormat, format, type, source.data);
    }
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
}
function uploadArray(gl, texture2, data) {
  const { internalFormat, format, type } = data.fmt;
  const w = texture2.width;
  const h = texture2.height;
  const layers = texture2.depthOrArrayLayers;
  const levels = mipLevelCount(texture2);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, levels, internalFormat, w, h, layers);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, texture2.flipY);
  if (texture2.sources.length > 0) {
    for (let layer = 0; layer < texture2.sources.length && layer < layers; layer++) {
      const typed = typedArrayOf(texture2.sources[layer]?.data);
      if (typed) {
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, w, h, 1, format, type, typed);
      } else if (isExternalImage(texture2.sources[layer]?.data)) {
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, w, h, 1, format, type, texture2.sources[layer].data);
      }
    }
  } else if (texture2.source) {
    const typed = typedArrayOf(texture2.source.data);
    if (typed) {
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, 0, w, h, layers, format, type, typed);
    }
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
}
function upload3D(gl, texture2, data) {
  const { internalFormat, format, type } = data.fmt;
  const w = texture2.width;
  const h = texture2.height;
  const depth = texture2.depthOrArrayLayers;
  const levels = mipLevelCount(texture2);
  if (texture2.mipmaps.length > 0) {
    throw new Error("[WebGLRenderer] explicit mipmaps for 3D textures are not supported on the WebGL2 backend.");
  }
  gl.texStorage3D(gl.TEXTURE_3D, levels, internalFormat, w, h, depth);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, texture2.flipY);
  const typed = typedArrayOf(texture2.source?.data);
  if (typed) {
    gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, 0, w, h, depth, format, type, typed);
  } else if (isExternalImage(texture2.source?.data)) {
    gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, 0, w, h, 1, format, type, texture2.source.data);
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
}
function uploadExplicitMips(gl, texture2, data) {
  const { format, type } = data.fmt;
  const dim = texture2.viewDimension;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, texture2.flipY);
  for (let i = 0; i < texture2.mipmaps.length; i++) {
    const source = texture2.mipmaps[i];
    if (!source?.data)
      continue;
    const level = i + 1;
    const w = source.width;
    const h = source.height;
    const typed = typedArrayOf(source.data);
    const external = isExternalImage(source.data);
    if (!typed && !external)
      continue;
    if (dim === "2d-array") {
      const layers = Math.max(source.depth, 1);
      if (typed) {
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, level, 0, 0, 0, w, h, layers, format, type, typed);
      }
    } else if (dim === "cube") {
      throw new Error("[WebGLRenderer] explicit mipmaps for cube textures are not supported on the WebGL2 backend.");
    } else {
      const { internalFormat } = data.fmt;
      if (typed) {
        gl.texImage2D(gl.TEXTURE_2D, level, internalFormat, w, h, 0, format, type, typed);
      } else if (external) {
        gl.texImage2D(gl.TEXTURE_2D, level, internalFormat, format, type, source.data);
      }
    }
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
}
function updateTexture(gl, state, texture2) {
  const data = ensureGlTexture(gl, state, texture2);
  if (data.allocated && data.version === texture2.version)
    return data;
  if (data.allocated && !texture2.needsFullUpload && texture2.updateRanges.length > 0 && texture2.viewDimension === "2d" && !texture2.isRenderTargetTexture && data.allocW === texture2.width && data.allocH === texture2.height) {
    const span = collapseUpdateRanges(texture2.updateRanges, texture2.width);
    if (span && span.rowCount <= texture2.height / 2) {
      gl.bindTexture(data.target, data.texture);
      uploadPartial2D(gl, texture2, data, { y0: span.rowStart, rows: span.rowCount });
      texture2.updateRanges.length = 0;
      data.version = texture2.version;
      return data;
    }
  }
  if (data.allocated) {
    gl.deleteTexture(data.texture);
    state.all.delete(data.texture);
    const fresh = gl.createTexture();
    if (!fresh)
      throw new Error("[WebGLRenderer] gl.createTexture returned null.");
    state.all.add(fresh);
    data.texture = fresh;
    data.allocated = false;
  }
  data.fmt = glFormat(gl, texture2.format);
  data.target = glTarget(gl, texture2);
  gl.bindTexture(data.target, data.texture);
  setDefaultMinFilter(gl, data.target, texture2.generateMipmaps, isNonFilterableFormat(gl, texture2.format));
  const dim = texture2.viewDimension;
  if (texture2.isRenderTargetTexture) {
    allocateRenderTargetStorage(gl, texture2, data);
  } else if (dim === "cube" || dim === "cube-array") {
    uploadCube(gl, texture2, data);
  } else if (dim === "2d-array") {
    uploadArray(gl, texture2, data);
  } else if (dim === "3d") {
    upload3D(gl, texture2, data);
  } else {
    upload2D(gl, texture2, data);
  }
  if (!texture2.isRenderTargetTexture && !data.fmt.isDepth && texture2.mipmaps.length > 0) {
    uploadExplicitMips(gl, texture2, data);
  } else if (texture2.generateMipmaps && !texture2.isRenderTargetTexture && !data.fmt.isDepth && canGenerateMipmap(gl, texture2.format)) {
    gl.generateMipmap(data.target);
  }
  texture2.updateRanges.length = 0;
  texture2.needsFullUpload = false;
  data.allocW = texture2.width;
  data.allocH = texture2.height;
  data.version = texture2.version;
  data.generation++;
  data.allocated = true;
  return data;
}
function allocateRenderTargetStorage(gl, texture2, data) {
  const w = texture2.width;
  const h = texture2.height;
  const levels = mipLevelCount(texture2);
  if (data.target === gl.TEXTURE_CUBE_MAP) {
    gl.texStorage2D(gl.TEXTURE_CUBE_MAP, levels, data.fmt.internalFormat, w, h);
  } else if (levels > 1) {
    gl.texStorage2D(gl.TEXTURE_2D, levels, data.fmt.internalFormat, w, h);
  } else {
    gl.texImage2D(gl.TEXTURE_2D, 0, data.fmt.internalFormat, w, h, 0, data.fmt.format, data.fmt.type, null);
  }
  data.allocW = w;
  data.allocH = h;
}
function generateRenderTargetMipmaps(gl, state, texture2) {
  if (!texture2.generateMipmaps)
    return;
  if (!canGenerateMipmap(gl, texture2.format))
    return;
  const data = state.data.get(texture2);
  if (!data || !data.allocated)
    return;
  gl.bindTexture(data.target, data.texture);
  gl.generateMipmap(data.target);
}
function disposeGlTextures(gl, state) {
  for (const tex of state.all)
    gl.deleteTexture(tex);
  state.all.clear();
}
function getGlTexturesStats(state) {
  return { textureCount: state.all.size };
}
function samplerUniformName(textureId) {
  return `u_${textureId}`;
}
function flipUniformName(textureId) {
  return `u_flipY_${textureId}`.replace(/_{2,}/g, "_");
}
var floatLinearSupported = null;
function assertFloatLinearFilterable(gl, textureFormat, gpuSampler) {
  if (!textureFormat.includes("32float"))
    return;
  if (!gpuSampler)
    return;
  const usesLinear = gpuSampler.minFilter === "linear" || gpuSampler.magFilter === "linear" || gpuSampler.mipmapFilter === "linear";
  if (!usesLinear)
    return;
  if (floatLinearSupported === null)
    floatLinearSupported = !!gl.getExtension("OES_texture_float_linear");
  if (!floatLinearSupported) {
    throw new Error(`[WebGLRenderer] linear filtering of 32-bit float textures requires OES_texture_float_linear, which is not available; use a 'nearest' filter for '${textureFormat}' textures on the WebGL2 backend.`);
  }
}
function assertIntegerNotFiltered(textureFormat, gpuSampler) {
  if (!gpuSampler)
    return;
  if (!isIntegerTextureFormat(textureFormat))
    return;
  const usesLinear = gpuSampler.minFilter === "linear" || gpuSampler.magFilter === "linear" || gpuSampler.mipmapFilter === "linear";
  if (!usesLinear)
    return;
  throw new Error(`[WebGLRenderer] integer texture format '${textureFormat}' is not texture-filterable; a 'linear' sampler samples it as incomplete (black). Use a 'nearest' filter (or read it with texelFetch/.load()) on the WebGL2 backend.`);
}
function getSamplerLocation(gl, programInfo, name) {
  if (programInfo.samplerLocations.has(name)) {
    return programInfo.samplerLocations.get(name) ?? null;
  }
  const loc = gl.getUniformLocation(programInfo.program, name);
  programInfo.samplerLocations.set(name, loc);
  return loc;
}
function getFlipLocation(gl, programInfo, name) {
  if (programInfo.flipLocations.has(name)) {
    return programInfo.flipLocations.get(name) ?? null;
  }
  const loc = gl.getUniformLocation(programInfo.program, name);
  programInfo.flipLocations.set(name, loc);
  return loc;
}
function resolveStorageSource(gl, textures, renderObject, source) {
  if (!("name" in source))
    return source;
  const buffer = renderObject.geometry.getBuffer(source.name);
  if (!buffer) {
    throw new Error(`[WebGLRenderer] storage('${source.name}') read-lowering: no buffer bound for that name on the geometry \u2014 call geometry.setBuffer('${source.name}', buffer).`);
  }
  const arr = buffer.array;
  if (arr == null) {
    throw new Error(`[WebGLRenderer] storage('${source.name}') read-lowering: the buffer has no CPU \`array\` to reinterpret (released after upload); keep it resident to sample it on WebGL2.`);
  }
  const bytesPerTexel = source.bytesPerTexel;
  if (arr.byteLength === 0 || arr.byteLength % bytesPerTexel !== 0) {
    throw new Error(`[WebGLRenderer] storage('${source.name}') read-lowering: buffer byte length ${arr.byteLength} must be a non-zero multiple of ${bytesPerTexel} (whole texels) to reinterpret as a texture.`);
  }
  if (textures.maxTextureSize == null)
    textures.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  const totalTexels = arr.byteLength / bytesPerTexel;
  const width = Math.min(totalTexels, textures.maxTextureSize);
  return { buffer, width, height: Math.ceil(totalTexels / width), bytesPerTexel };
}
function bindTextures(gl, textures, samplers, renderObject, programInfo) {
  const bindGroups = getBindings(renderObject);
  for (const bindGroup of bindGroups) {
    for (const binding of bindGroup.bindings) {
      if (binding.kind === "storageTexture") {
        throw new Error("[WebGLRenderer] storage textures are not supported on the WebGL2 backend.");
      }
      if (binding.kind !== "texture")
        continue;
      const entry = binding.entry;
      const unit = entry.binding;
      if (textures.maxTextureUnits == null) {
        textures.maxTextureUnits = gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
      }
      if (unit >= textures.maxTextureUnits) {
        throw new Error(`[WebGLRenderer] a material samples more textures + storage buffers than this device's MAX_COMBINED_TEXTURE_IMAGE_UNITS=${textures.maxTextureUnits} (needs unit ${unit}); reduce the number sampled by one material on the WebGL2 backend.`);
      }
      gl.activeTexture(gl.TEXTURE0 + unit);
      const storageSource = entry.node.storageBufferSource;
      if (storageSource) {
        const resolved = resolveStorageSource(gl, textures, renderObject, storageSource);
        const glTexture = updateStorageBufferTexture(gl, textures, resolved);
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, glTexture);
        gl.bindSampler(unit, null);
        const loc2 = getSamplerLocation(gl, programInfo, samplerUniformName(entry.textureId));
        if (loc2)
          gl.uniform1i(loc2, unit);
        continue;
      }
      const gpuTexture = entry.node.value;
      if (!gpuTexture)
        continue;
      let texData = getGlTextureData(textures, gpuTexture);
      if (!gpuTexture.isRenderTargetTexture) {
        texData = updateTexture(gl, textures, gpuTexture);
      } else if (!texData) {
        texData = updateTexture(gl, textures, gpuTexture);
      }
      if (!texData)
        continue;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(texData.target, texData.texture);
      const gpuSampler = findSamplerForUnit(bindGroups, unit);
      assertFloatLinearFilterable(gl, gpuTexture.format, gpuSampler);
      assertIntegerNotFiltered(gpuTexture.format, gpuSampler);
      if (gpuSampler) {
        const hasMips = gpuTexture.generateMipmaps;
        const glSampler = getGlSampler(gl, samplers, gpuSampler, hasMips);
        gl.bindSampler(unit, glSampler);
      } else {
        gl.bindSampler(unit, null);
      }
      const loc = getSamplerLocation(gl, programInfo, samplerUniformName(entry.textureId));
      if (loc)
        gl.uniform1i(loc, unit);
      const flipLoc = getFlipLocation(gl, programInfo, flipUniformName(entry.textureId));
      if (flipLoc)
        gl.uniform1i(flipLoc, gpuTexture.isRenderTargetTexture ? 1 : 0);
    }
  }
}
function bindStandaloneTextures(gl, textures, samplers, textureEntries, samplerEntries, programInfo) {
  for (const entry of textureEntries) {
    const unit = entry.binding;
    const gpuTexture = entry.node.value;
    if (!gpuTexture) {
      throw new Error(`[WebGLRenderer] transform-feedback kernel samples texture '${entry.textureId}' but no GpuTexture is bound to it (set the DataTexture on the texture node before dispatch).`);
    }
    let texData = getGlTextureData(textures, gpuTexture);
    if (!gpuTexture.isRenderTargetTexture) {
      texData = updateTexture(gl, textures, gpuTexture);
    } else if (!texData) {
      texData = updateTexture(gl, textures, gpuTexture);
    }
    if (!texData)
      continue;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(texData.target, texData.texture);
    const gpuSampler = findStandaloneSamplerForUnit(samplerEntries, unit);
    assertFloatLinearFilterable(gl, gpuTexture.format, gpuSampler);
    assertIntegerNotFiltered(gpuTexture.format, gpuSampler);
    if (gpuSampler) {
      const hasMips = gpuTexture.generateMipmaps;
      const glSampler = getGlSampler(gl, samplers, gpuSampler, hasMips);
      gl.bindSampler(unit, glSampler);
    } else {
      gl.bindSampler(unit, null);
    }
    const loc = getSamplerLocation(gl, programInfo, samplerUniformName(entry.textureId));
    if (loc)
      gl.uniform1i(loc, unit);
  }
}
function findStandaloneSamplerForUnit(samplerEntries, unit) {
  for (const entry of samplerEntries) {
    if (entry.binding === unit)
      return entry.samplerNode.value;
  }
  return null;
}
function findSamplerForUnit(bindGroups, unit) {
  for (const bindGroup of bindGroups) {
    for (const binding of bindGroup.bindings) {
      if (binding.kind === "sampler" && binding.entry.binding === unit) {
        return binding.entry.samplerNode.value;
      }
    }
  }
  return null;
}
function createUniformsState() {
  return { data: /* @__PURE__ */ new WeakMap(), standalone: /* @__PURE__ */ new WeakMap(), all: /* @__PURE__ */ new Set() };
}
function getUboData(gl, state, binding, byteLength) {
  let data = state.data.get(binding);
  if (!data || data.staging.byteLength !== byteLength) {
    const ubo = data?.ubo ?? gl.createBuffer();
    if (!ubo)
      throw new Error("[WebGLRenderer] gl.createBuffer returned null (UBO).");
    if (!data)
      state.all.add(ubo);
    data = { ubo, staging: new ArrayBuffer(byteLength), uploaded: false };
    state.data.set(binding, data);
  }
  return data;
}
function packGroup(block, view2, material) {
  for (const m of block.members) {
    let value = m.node.uniform.value;
    if (value === null && material) {
      const matUniform = material.uniforms.get(m.node.name);
      if (matUniform)
        value = matUniform.value;
    }
    if (value === null || value === void 0)
      continue;
    packToView(m.schema, view2, m.offset, value, "std140");
  }
}
function bytesDiffer(a, b) {
  const av = new Uint32Array(a);
  const bv = new Uint32Array(b);
  for (let i = 0; i < av.length; i++) {
    if (av[i] !== bv[i])
      return true;
  }
  return false;
}
function updateAndBindUniformGroup(gl, state, binding, frame2, bindingPoint, material) {
  const block = binding.block;
  let skipCallbacks = false;
  if (block.group.shared) {
    const updateType = block.group.updateType;
    if (updateType === "frame") {
      if (binding.lastFrameId === frame2.frameId)
        skipCallbacks = true;
      else
        binding.lastFrameId = frame2.frameId;
    } else if (updateType === "render") {
      if (binding.lastRenderId === frame2.renderId)
        skipCallbacks = true;
      else
        binding.lastRenderId = frame2.renderId;
    }
  }
  const data = getUboData(gl, state, binding, block.totalBytes);
  if (!skipCallbacks) {
    invokeUniformGroupCallbacks(block, frame2);
    const scratch = new ArrayBuffer(block.totalBytes);
    packGroup(block, new DataView(scratch), material);
    if (!data.uploaded || bytesDiffer(scratch, data.staging)) {
      data.staging = scratch;
      gl.bindBuffer(gl.UNIFORM_BUFFER, data.ubo);
      if (!data.uploaded) {
        gl.bufferData(gl.UNIFORM_BUFFER, scratch, gl.DYNAMIC_DRAW);
        data.uploaded = true;
      } else {
        gl.bufferSubData(gl.UNIFORM_BUFFER, 0, scratch);
      }
    }
  } else if (!data.uploaded) {
    packGroup(block, new DataView(data.staging), material);
    gl.bindBuffer(gl.UNIFORM_BUFFER, data.ubo);
    gl.bufferData(gl.UNIFORM_BUFFER, data.staging, gl.DYNAMIC_DRAW);
    data.uploaded = true;
  }
  gl.bindBufferBase(gl.UNIFORM_BUFFER, bindingPoint, data.ubo);
}
function getStandaloneUboData(gl, state, block, byteLength) {
  let data = state.standalone.get(block);
  if (!data || data.staging.byteLength !== byteLength) {
    const ubo = data?.ubo ?? gl.createBuffer();
    if (!ubo)
      throw new Error("[WebGLRenderer] gl.createBuffer returned null (standalone UBO).");
    if (!data)
      state.all.add(ubo);
    data = { ubo, staging: new ArrayBuffer(byteLength), uploaded: false };
    state.standalone.set(block, data);
  }
  return data;
}
function updateAndBindStandaloneUniformGroup(gl, state, block, frame2, bindingPoint) {
  invokeUniformGroupCallbacks(block, frame2);
  const data = getStandaloneUboData(gl, state, block, block.totalBytes);
  const scratch = new ArrayBuffer(block.totalBytes);
  packGroup(block, new DataView(scratch), null);
  if (!data.uploaded || bytesDiffer(scratch, data.staging)) {
    data.staging = scratch;
    gl.bindBuffer(gl.UNIFORM_BUFFER, data.ubo);
    if (!data.uploaded) {
      gl.bufferData(gl.UNIFORM_BUFFER, scratch, gl.DYNAMIC_DRAW);
      data.uploaded = true;
    } else {
      gl.bufferSubData(gl.UNIFORM_BUFFER, 0, scratch);
    }
  }
  gl.bindBufferBase(gl.UNIFORM_BUFFER, bindingPoint, data.ubo);
}
function disposeUniforms(gl, state) {
  for (const ubo of state.all)
    gl.deleteBuffer(ubo);
  state.all.clear();
}
function getUniformsStats(state) {
  return { uboCount: state.all.size };
}
function extractVertexSrc(code) {
  const idx = code.indexOf(FRAGMENT_STAGE_MARKER);
  return (idx === -1 ? code : code.slice(0, idx)).trimEnd();
}
function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader)
    throw new Error("[WebGLRenderer] createShader returned null.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log2 = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    const stage = type === gl.VERTEX_SHADER ? "vertex" : "fragment";
    throw new Error(`[WebGLRenderer] ${stage} shader compile failed:
${log2}
---- source ----
${source}`);
  }
  return shader;
}
function buildProbeGl(gl, ro, patchedFragment, previous) {
  if (previous && previous.fragmentSrc === patchedFragment)
    return previous;
  if (previous)
    disposeProbeGl(gl, previous);
  const nodeState = ro.nodeBuilderState;
  if (!nodeState || !nodeState.vertexCode) {
    throw new Error("[WebGLRenderer] RenderObject has no compiled GLSL.");
  }
  const vertexSrc = extractVertexSrc(nodeState.vertexCode);
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertexSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, patchedFragment);
  const program = gl.createProgram();
  if (!program)
    throw new Error("[WebGLRenderer] createProgram returned null.");
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log2 = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(`[WebGLRenderer] program link failed:
${log2}`);
  }
  const uboBindingPoints = /* @__PURE__ */ new Map();
  let nextBindingPoint = 0;
  for (const group of nodeState.uniformGroups) {
    if (group.members.length === 0)
      continue;
    if (uboBindingPoints.has(group.groupName))
      continue;
    const blockIndex = gl.getUniformBlockIndex(program, `Uniforms_${group.groupName}`);
    if (blockIndex === gl.INVALID_INDEX)
      continue;
    const bindingPoint = nextBindingPoint++;
    gl.uniformBlockBinding(program, blockIndex, bindingPoint);
    uboBindingPoints.set(group.groupName, bindingPoint);
  }
  const colorTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, colorTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  const depthRb = gl.createRenderbuffer();
  gl.bindRenderbuffer(gl.RENDERBUFFER, depthRb);
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, 1, 1);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, colorTex, 0);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRb);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return {
    program,
    uboBindingPoints,
    samplerLocations: /* @__PURE__ */ new Map(),
    fbo,
    colorTex,
    depthRb,
    fragmentSrc: patchedFragment
  };
}
function disposeProbeGl(gl, p) {
  gl.deleteProgram(p.program);
  gl.deleteFramebuffer(p.fbo);
  gl.deleteTexture(p.colorTex);
  gl.deleteRenderbuffer(p.depthRb);
}
function createProbeState() {
  return { gl: null };
}
function disposeProbeState(gl, state) {
  if (gl && state.gl)
    disposeProbeGl(gl, state.gl);
  state.gl = null;
}
function renderProbe(gl, state, caches, ro, patchedFragment) {
  const mesh = ro.mesh;
  if (mesh.count === 0)
    return null;
  const nodeState = ro.nodeBuilderState;
  if (!nodeState)
    return null;
  const geometry = ro.geometry;
  const p = buildProbeGl(gl, ro, patchedFragment, state.gl);
  state.gl = p;
  const programInfo = {
    program: p.program,
    uboBindingPoints: p.uboBindingPoints,
    samplerLocations: p.samplerLocations,
    flipLocations: /* @__PURE__ */ new Map()
  };
  gl.bindFramebuffer(gl.FRAMEBUFFER, p.fbo);
  gl.viewport(0, 0, 1, 1);
  gl.disable(gl.SCISSOR_TEST);
  gl.clearColor(0, 0, 0, 1);
  gl.clearDepth(1);
  gl.depthMask(true);
  gl.colorMask(true, true, true, true);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LESS);
  gl.disable(gl.CULL_FACE);
  gl.disable(gl.BLEND);
  gl.useProgram(p.program);
  const bindGroups = getBindings(ro);
  for (const bindGroup of bindGroups) {
    for (const binding of bindGroup.bindings) {
      if (binding.kind !== "uniform")
        continue;
      const bindingPoint = p.uboBindingPoints.get(binding.block.groupName);
      if (bindingPoint === void 0)
        continue;
      updateAndBindUniformGroup(gl, caches.uniforms, binding, caches.frame, bindingPoint, ro.material);
    }
  }
  bindTextures(gl, caches.textures, caches.samplers, ro, programInfo);
  const drawInfo = prepareGeometry(gl, caches.geometries, geometry, nodeState, p.program);
  gl.bindVertexArray(drawInfo.vao);
  const instances = mesh.count;
  const start = geometry.drawRange.start;
  if (geometry.index && drawInfo.indexType !== null) {
    const indexArray = geometry.index.array;
    const count = Math.min(geometry.drawRange.count, indexArray.length);
    const bytesPerIndex = drawInfo.indexType === gl.UNSIGNED_BYTE ? 1 : drawInfo.indexType === gl.UNSIGNED_SHORT ? 2 : 4;
    gl.drawElementsInstanced(gl.TRIANGLES, count, drawInfo.indexType, start * bytesPerIndex, instances);
  } else {
    const position = geometry.buffers.get("position");
    const vertexCount = geometry.drawRange.count === Infinity ? position?.count ?? 3 : Math.min(geometry.drawRange.count, position?.count ?? geometry.drawRange.count);
    gl.drawArraysInstanced(gl.TRIANGLES, start, vertexCount, instances);
  }
  const pixel = new Uint8Array(4);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  gl.bindVertexArray(null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.useProgram(null);
  return pixel;
}
function createGlRenderTargetsState() {
  return { data: /* @__PURE__ */ new WeakMap(), fbos: /* @__PURE__ */ new Set(), renderbuffers: /* @__PURE__ */ new Set(), msaaWarned: false, pendingResolve: null };
}
function depthFormatHasStencil(format) {
  return format === "depth24plus-stencil8" || format === "depth32float-stencil8";
}
function depthRenderbufferInternalFormat(gl, format) {
  switch (format) {
    case "depth16unorm":
      return gl.DEPTH_COMPONENT16;
    case "depth32float":
      return gl.DEPTH_COMPONENT32F;
    case "depth24plus-stencil8":
      return gl.DEPTH24_STENCIL8;
    case "depth32float-stencil8":
      return gl.DEPTH32F_STENCIL8;
    default:
      return gl.DEPTH_COMPONENT24;
  }
}
function ensureColorRenderable(gl, format) {
  const is16f = format.includes("16float");
  const is32f = format.includes("32float");
  if (!is16f && !is32f)
    return;
  const hasFloat = !!gl.getExtension("EXT_color_buffer_float");
  const hasHalfFloat = !!gl.getExtension("EXT_color_buffer_half_float");
  if (hasFloat)
    return;
  if (is16f && hasHalfFloat)
    return;
  const ext = is32f ? "EXT_color_buffer_float" : "EXT_color_buffer_float / EXT_color_buffer_half_float";
  throw new Error(`[WebGLRenderer] float render target format '${format}' requires ${ext}, which is not available; float-renderable render targets are not supported on the WebGL2 backend without it.`);
}
function isCube(rt) {
  return rt.isCubeRenderTarget === true;
}
function bindRenderTargetFramebuffer(gl, state, textures, renderTarget) {
  const colorGenerations = [];
  for (const tex of renderTarget.textures) {
    const data = updateTexture(gl, textures, tex._gpuTexture);
    colorGenerations.push(data.generation);
  }
  let depthGeneration = -1;
  if (renderTarget._depthAttachment && renderTarget.depthSampled) {
    const data = updateTexture(gl, textures, renderTarget._depthAttachment._gpuTexture);
    depthGeneration = data.generation;
  }
  let fboData = state.data.get(renderTarget);
  const sizeChanged = fboData ? fboData.width !== renderTarget.width || fboData.height !== renderTarget.height : true;
  const depthModeChanged = fboData ? fboData.depthSampled !== renderTarget.depthSampled : false;
  const generationsChanged = fboData && (fboData.depthGeneration !== depthGeneration || fboData.colorGenerations.length !== colorGenerations.length || fboData.colorGenerations.some((g, i) => g !== colorGenerations[i]));
  if (!fboData || sizeChanged || depthModeChanged || generationsChanged) {
    fboData = rebuildFbo(gl, state, textures, renderTarget, fboData, colorGenerations, depthGeneration);
  }
  if (isCube(renderTarget) && fboData.attachedFace !== renderTarget.activeFace) {
    attachCubeFace(gl, textures, renderTarget, fboData);
  }
  const hasStencil = depthFormatHasStencil(renderTarget._depthAttachment?.format);
  if (fboData.msaa) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboData.msaa.fbo);
    state.pendingResolve = renderTarget;
  } else {
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboData.fbo);
    state.pendingResolve = null;
  }
  return { hasStencil };
}
function attachCubeFace(gl, textures, renderTarget, fboData) {
  const data = getGlTextureData(textures, renderTarget.texture._gpuTexture);
  if (!data)
    return;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fboData.fbo);
  const faceTarget = gl.TEXTURE_CUBE_MAP_POSITIVE_X + renderTarget.activeFace;
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, faceTarget, data.texture, renderTarget.activeMipmapLevel);
  fboData.attachedFace = renderTarget.activeFace;
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  if (status !== gl.FRAMEBUFFER_COMPLETE) {
    throw new Error(`[WebGLRenderer] cube framebuffer is incomplete (face ${renderTarget.activeFace}, status 0x${status.toString(16)}); rendering into an incomplete framebuffer is not supported on the WebGL2 backend.`);
  }
}
function rebuildFbo(gl, state, textures, renderTarget, existing, colorGenerations, depthGeneration) {
  let fbo = existing?.fbo;
  if (!fbo) {
    const created = gl.createFramebuffer();
    if (!created)
      throw new Error("[WebGLRenderer] gl.createFramebuffer returned null.");
    fbo = created;
    state.fbos.add(fbo);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  const cube = isCube(renderTarget);
  let attachedFace = -1;
  const drawBuffers = [];
  renderTarget.textures.forEach((tex, i) => {
    const data = getGlTextureData(textures, tex._gpuTexture);
    if (!data)
      return;
    ensureColorRenderable(gl, tex.format);
    const attachment = gl.COLOR_ATTACHMENT0 + i;
    if (cube) {
      const faceTarget = gl.TEXTURE_CUBE_MAP_POSITIVE_X + renderTarget.activeFace;
      gl.framebufferTexture2D(gl.FRAMEBUFFER, attachment, faceTarget, data.texture, renderTarget.activeMipmapLevel);
      attachedFace = renderTarget.activeFace;
    } else {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, attachment, gl.TEXTURE_2D, data.texture, 0);
    }
    drawBuffers.push(attachment);
  });
  if (drawBuffers.length > 0) {
    gl.drawBuffers(drawBuffers);
  } else {
    gl.drawBuffers([gl.NONE]);
  }
  let depthRenderbuffer = existing?.depthRenderbuffer ?? null;
  const freeDepthRenderbuffer = () => {
    if (depthRenderbuffer) {
      gl.deleteRenderbuffer(depthRenderbuffer);
      state.renderbuffers.delete(depthRenderbuffer);
      depthRenderbuffer = null;
    }
  };
  if (renderTarget._depthAttachment && renderTarget.depthSampled) {
    freeDepthRenderbuffer();
    const data = getGlTextureData(textures, renderTarget._depthAttachment._gpuTexture);
    if (data) {
      const stencil = depthFormatHasStencil(renderTarget._depthAttachment.format);
      const attachment = stencil ? gl.DEPTH_STENCIL_ATTACHMENT : gl.DEPTH_ATTACHMENT;
      gl.framebufferTexture2D(gl.FRAMEBUFFER, attachment, gl.TEXTURE_2D, data.texture, 0);
    }
  } else if (renderTarget._depthAttachment) {
    const stencil = depthFormatHasStencil(renderTarget._depthAttachment.format);
    const internalFormat = depthRenderbufferInternalFormat(gl, renderTarget._depthAttachment.format);
    if (!depthRenderbuffer) {
      const created = gl.createRenderbuffer();
      if (!created)
        throw new Error("[WebGLRenderer] gl.createRenderbuffer returned null (depth).");
      depthRenderbuffer = created;
      state.renderbuffers.add(depthRenderbuffer);
    }
    gl.bindRenderbuffer(gl.RENDERBUFFER, depthRenderbuffer);
    gl.renderbufferStorage(gl.RENDERBUFFER, internalFormat, renderTarget.width, renderTarget.height);
    const attachment = stencil ? gl.DEPTH_STENCIL_ATTACHMENT : gl.DEPTH_ATTACHMENT;
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, attachment, gl.RENDERBUFFER, depthRenderbuffer);
  } else {
    freeDepthRenderbuffer();
  }
  if (gl.isContextLost()) {
    throw new Error("[WebGLRenderer] WebGL2 context is lost; cannot build a framebuffer. This is usually too many live WebGL contexts on the page (each canvas/renderer holds one; the browser evicts the oldest) or a GPU-process crash, not a render-target format problem. See the `webglcontextlost` reason.");
  }
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  if (status !== gl.FRAMEBUFFER_COMPLETE) {
    const describe = (label, tex) => {
      if (!tex)
        return `${label}: (none)`;
      const d2 = getGlTextureData(textures, tex._gpuTexture);
      const gl_ = d2 ? `${d2.allocW}x${d2.allocH} allocated=${d2.allocated}` : "no GL texture";
      return `${label}: format=${tex.format} logical=${tex._gpuTexture.width}x${tex._gpuTexture.height} gl=${gl_}`;
    };
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererStr = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    const glErr = gl.getError();
    const depthMode = !renderTarget._depthAttachment ? "none" : renderTarget.depthSampled ? "texture" : "renderbuffer";
    const TYPE_NAME = { [gl.NONE]: "none", [gl.TEXTURE]: "tex", [gl.RENDERBUFFER]: "rbo" };
    const liveAttachment = (label, point) => {
      const type = gl.getFramebufferAttachmentParameter(gl.FRAMEBUFFER, point, gl.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE);
      if (type === gl.NONE)
        return `${label}=none`;
      const sz = (p) => gl.getFramebufferAttachmentParameter(gl.FRAMEBUFFER, point, p);
      const bits2 = `r${sz(gl.FRAMEBUFFER_ATTACHMENT_RED_SIZE)}g${sz(gl.FRAMEBUFFER_ATTACHMENT_GREEN_SIZE)}b${sz(gl.FRAMEBUFFER_ATTACHMENT_BLUE_SIZE)}a${sz(gl.FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE)}d${sz(gl.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)}s${sz(gl.FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE)}`;
      gl.getError();
      return `${label}=${TYPE_NAME[type] ?? type}(${bits2})`;
    };
    const parts = [
      `target=${renderTarget.width}x${renderTarget.height}`,
      ...renderTarget.textures.map((t, i) => describe(`color[${i}]`, t)),
      `depth[${depthMode}]: ${describe("", renderTarget._depthAttachment)}`,
      `renderer=${rendererStr}`,
      `glError=0x${glErr.toString(16)}`,
      `LIVE ${liveAttachment("color0", gl.COLOR_ATTACHMENT0)} ${liveAttachment("depth", gl.DEPTH_ATTACHMENT)} ${liveAttachment("stencil", gl.STENCIL_ATTACHMENT)} ${liveAttachment("depthStencil", gl.DEPTH_STENCIL_ATTACHMENT)}`
    ];
    throw new Error(`[WebGLRenderer] framebuffer is incomplete (status 0x${status.toString(16)}); rendering into an incomplete framebuffer is not supported on the WebGL2 backend. ${parts.join(" | ")}`);
  }
  let msaa = existing?.msaa ?? null;
  if (msaa) {
    deleteMsaa(gl, state, msaa);
    msaa = null;
  }
  if (renderTarget.samples > 1 && !cube) {
    msaa = buildMsaaFbo(gl, state, textures, renderTarget);
  }
  const fboData = {
    fbo,
    depthRenderbuffer,
    depthSampled: renderTarget.depthSampled,
    colorGenerations,
    depthGeneration,
    width: renderTarget.width,
    height: renderTarget.height,
    attachedFace,
    msaa
  };
  state.data.set(renderTarget, fboData);
  return fboData;
}
function buildMsaaFbo(gl, state, textures, renderTarget) {
  const w = renderTarget.width;
  const h = renderTarget.height;
  let samples = renderTarget.samples;
  const colorRenderbuffers = [];
  const fbo = gl.createFramebuffer();
  if (!fbo)
    return null;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  const drawBuffers = [];
  for (let i = 0; i < renderTarget.textures.length; i++) {
    const tex = renderTarget.textures[i];
    const data = getGlTextureData(textures, tex._gpuTexture);
    if (!data)
      continue;
    const internalFormat = data.fmt.internalFormat;
    const maxSamples = gl.getInternalformatParameter(gl.RENDERBUFFER, internalFormat, gl.SAMPLES);
    const supported = maxSamples && maxSamples.length > 0 ? maxSamples[0] : 0;
    if (!supported || supported < 2) {
      gl.deleteFramebuffer(fbo);
      for (const rb2 of colorRenderbuffers)
        gl.deleteRenderbuffer(rb2);
      warnMsaaFallback(state);
      return null;
    }
    samples = Math.min(samples, supported);
    const rb = gl.createRenderbuffer();
    if (!rb) {
      gl.deleteFramebuffer(fbo);
      for (const r of colorRenderbuffers)
        gl.deleteRenderbuffer(r);
      warnMsaaFallback(state);
      return null;
    }
    state.renderbuffers.add(rb);
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, internalFormat, w, h);
    const attachment = gl.COLOR_ATTACHMENT0 + i;
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, attachment, gl.RENDERBUFFER, rb);
    colorRenderbuffers.push(rb);
    drawBuffers.push(attachment);
  }
  if (drawBuffers.length > 0)
    gl.drawBuffers(drawBuffers);
  let depthRenderbuffer = null;
  if (renderTarget._depthAttachment) {
    const depthData = getGlTextureData(textures, renderTarget._depthAttachment._gpuTexture);
    if (depthData) {
      const rb = gl.createRenderbuffer();
      if (rb) {
        state.renderbuffers.add(rb);
        gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, depthData.fmt.internalFormat, w, h);
        const stencil = depthFormatHasStencil(renderTarget._depthAttachment.format);
        const attachment = stencil ? gl.DEPTH_STENCIL_ATTACHMENT : gl.DEPTH_ATTACHMENT;
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, attachment, gl.RENDERBUFFER, rb);
        depthRenderbuffer = rb;
      }
    }
  }
  gl.bindRenderbuffer(gl.RENDERBUFFER, null);
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  if (status !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteFramebuffer(fbo);
    for (const rb of colorRenderbuffers) {
      gl.deleteRenderbuffer(rb);
      state.renderbuffers.delete(rb);
    }
    if (depthRenderbuffer) {
      gl.deleteRenderbuffer(depthRenderbuffer);
      state.renderbuffers.delete(depthRenderbuffer);
    }
    warnMsaaFallback(state);
    return null;
  }
  state.fbos.add(fbo);
  return { fbo, colorRenderbuffers, depthRenderbuffer, samples };
}
function warnMsaaFallback(state) {
  if (state.msaaWarned)
    return;
  console.warn("[WebGLRenderer] MSAA render target sample count/format unsupported; rendering single-sampled.");
  state.msaaWarned = true;
}
function deleteMsaa(gl, state, msaa) {
  gl.deleteFramebuffer(msaa.fbo);
  state.fbos.delete(msaa.fbo);
  for (const rb of msaa.colorRenderbuffers) {
    gl.deleteRenderbuffer(rb);
    state.renderbuffers.delete(rb);
  }
  if (msaa.depthRenderbuffer) {
    gl.deleteRenderbuffer(msaa.depthRenderbuffer);
    state.renderbuffers.delete(msaa.depthRenderbuffer);
  }
}
function resolveActiveRenderTarget(gl, state) {
  const rt = state.pendingResolve;
  state.pendingResolve = null;
  if (!rt)
    return;
  const fboData = state.data.get(rt);
  if (!fboData || !fboData.msaa)
    return;
  const w = fboData.width;
  const h = fboData.height;
  const count = fboData.msaa.colorRenderbuffers.length;
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fboData.msaa.fbo);
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fboData.fbo);
  gl.disable(gl.SCISSOR_TEST);
  for (let i = 0; i < count; i++) {
    gl.readBuffer(gl.COLOR_ATTACHMENT0 + i);
    gl.drawBuffers(Array.from({ length: count }, (_, j) => j === i ? gl.COLOR_ATTACHMENT0 + i : gl.NONE));
    gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, fboData.fbo);
  gl.drawBuffers(Array.from({ length: count }, (_, i) => gl.COLOR_ATTACHMENT0 + i));
  gl.readBuffer(gl.COLOR_ATTACHMENT0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
function disposeGlRenderTargets(gl, state) {
  for (const fbo of state.fbos)
    gl.deleteFramebuffer(fbo);
  for (const rb of state.renderbuffers)
    gl.deleteRenderbuffer(rb);
  state.fbos.clear();
  state.renderbuffers.clear();
}
function getGlRenderTargetsStats(state) {
  return { fboCount: state.fbos.size, renderbufferCount: state.renderbuffers.size };
}
function createGlStateCache() {
  return {
    depthTest: null,
    depthWrite: null,
    depthCompare: null,
    cullMode: null,
    blendKey: null,
    colorWrite: null,
    stencilKey: null,
    stencilRef: null,
    polygonOffset: null,
    polygonOffsetFactor: null,
    polygonOffsetUnits: null,
    alphaToCoverage: null
  };
}
function establishPassBaseline(gl) {
  gl.frontFace(gl.CCW);
  gl.stencilMask(255);
  gl.disable(gl.RASTERIZER_DISCARD);
}
function compareFunc(gl, compare) {
  switch (compare) {
    case "never":
      return gl.NEVER;
    case "less":
      return gl.LESS;
    case "equal":
      return gl.EQUAL;
    case "less-equal":
      return gl.LEQUAL;
    case "greater":
      return gl.GREATER;
    case "not-equal":
      return gl.NOTEQUAL;
    case "greater-equal":
      return gl.GEQUAL;
    default:
      return gl.ALWAYS;
  }
}
function blendFactor(gl, factor) {
  switch (factor) {
    case "zero":
      return gl.ZERO;
    case "one":
      return gl.ONE;
    case "src":
      return gl.SRC_COLOR;
    case "one-minus-src":
      return gl.ONE_MINUS_SRC_COLOR;
    case "src-alpha":
      return gl.SRC_ALPHA;
    case "one-minus-src-alpha":
      return gl.ONE_MINUS_SRC_ALPHA;
    case "dst":
      return gl.DST_COLOR;
    case "one-minus-dst":
      return gl.ONE_MINUS_DST_COLOR;
    case "dst-alpha":
      return gl.DST_ALPHA;
    case "one-minus-dst-alpha":
      return gl.ONE_MINUS_DST_ALPHA;
    case "src-alpha-saturated":
      return gl.SRC_ALPHA_SATURATE;
    // 'constant' / 'one-minus-constant' map to GL_CONSTANT_COLOR / GL_ONE_MINUS_CONSTANT_COLOR,
    // which read the blend constant set by gl.blendColor(). gpucat's Material/GPUBlendState models
    // no blend-constant value (WebGPU's setBlendConstant is never called), so there is nothing to
    // feed gl.blendColor — a constant-factor blend would silently blend against (0,0,0,0). Fail
    // loud instead of blending against black.
    case "constant":
    case "one-minus-constant":
      throw new Error(`[WebGLRenderer] blend factor '${factor}' is not supported on WebGL2: gpucat does not model a blend constant (no setBlendConstant equivalent), so gl.blendColor cannot be set.`);
    default:
      return gl.ONE;
  }
}
function blendOp(gl, op) {
  switch (op) {
    case "subtract":
      return gl.FUNC_SUBTRACT;
    case "reverse-subtract":
      return gl.FUNC_REVERSE_SUBTRACT;
    case "min":
      return gl.MIN;
    case "max":
      return gl.MAX;
    default:
      return gl.FUNC_ADD;
  }
}
function stencilOp(gl, op) {
  switch (op) {
    case "zero":
      return gl.ZERO;
    case "replace":
      return gl.REPLACE;
    case "invert":
      return gl.INVERT;
    case "increment-clamp":
      return gl.INCR;
    case "decrement-clamp":
      return gl.DECR;
    case "increment-wrap":
      return gl.INCR_WRAP;
    case "decrement-wrap":
      return gl.DECR_WRAP;
    default:
      return gl.KEEP;
  }
}
function setDepthState(gl, cache, material) {
  const compare = material.depthTest ? material.depthCompare : "always";
  if (cache.depthTest !== true) {
    gl.enable(gl.DEPTH_TEST);
    cache.depthTest = true;
  }
  if (cache.depthCompare !== compare) {
    gl.depthFunc(compareFunc(gl, compare));
    cache.depthCompare = compare;
  }
  if (cache.depthWrite !== material.depthWrite) {
    gl.depthMask(material.depthWrite);
    cache.depthWrite = material.depthWrite;
  }
}
function setCullState(gl, cache, material) {
  const mode = material.cullMode;
  if (cache.cullMode === mode)
    return;
  cache.cullMode = mode;
  if (mode === "none" || mode === void 0) {
    gl.disable(gl.CULL_FACE);
    return;
  }
  gl.enable(gl.CULL_FACE);
  gl.frontFace(gl.CCW);
  gl.cullFace(mode === "front" ? gl.FRONT : gl.BACK);
}
function setBlendState(gl, cache, material) {
  const blend = material.transparent ? material.blend : void 0;
  const key = blend ? JSON.stringify(blend) : "none";
  if (cache.blendKey === key)
    return;
  cache.blendKey = key;
  if (!blend) {
    gl.disable(gl.BLEND);
    return;
  }
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(blendFactor(gl, blend.color.srcFactor ?? "one"), blendFactor(gl, blend.color.dstFactor ?? "zero"), blendFactor(gl, blend.alpha.srcFactor ?? "one"), blendFactor(gl, blend.alpha.dstFactor ?? "zero"));
  gl.blendEquationSeparate(blendOp(gl, blend.color.operation ?? "add"), blendOp(gl, blend.alpha.operation ?? "add"));
}
function setDepthBiasState(gl, cache, material) {
  const factor = material.depthBiasSlopeScale;
  const units = material.depthBias;
  const enabled = factor !== 0 || units !== 0;
  if (cache.polygonOffset !== enabled) {
    if (enabled)
      gl.enable(gl.POLYGON_OFFSET_FILL);
    else
      gl.disable(gl.POLYGON_OFFSET_FILL);
    cache.polygonOffset = enabled;
  }
  if (enabled && (cache.polygonOffsetFactor !== factor || cache.polygonOffsetUnits !== units)) {
    gl.polygonOffset(factor, units);
    cache.polygonOffsetFactor = factor;
    cache.polygonOffsetUnits = units;
  }
}
function setAlphaToCoverageState(gl, cache, material) {
  if (cache.alphaToCoverage === material.alphaToCoverage)
    return;
  cache.alphaToCoverage = material.alphaToCoverage;
  if (material.alphaToCoverage)
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  else
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
}
function setColorWriteState(gl, cache, material) {
  if (cache.colorWrite === material.colorWrite)
    return;
  cache.colorWrite = material.colorWrite;
  const w = material.colorWrite;
  gl.colorMask(w, w, w, w);
}
function setStencilState(gl, cache, material, hasStencil) {
  const enabled = hasStencil && material.stencilTest;
  const key = enabled ? [
    material.stencilFunc,
    material.stencilRef,
    material.stencilReadMask,
    material.stencilWriteMask,
    material.stencilFail,
    material.stencilZFail,
    material.stencilZPass,
    material.stencilBack ? JSON.stringify(material.stencilBack) : "front"
  ].join("|") : "off";
  if (cache.stencilKey === key && cache.stencilRef === material.stencilRef)
    return;
  cache.stencilKey = key;
  cache.stencilRef = material.stencilRef;
  if (!enabled) {
    gl.disable(gl.STENCIL_TEST);
    return;
  }
  gl.enable(gl.STENCIL_TEST);
  gl.stencilMask(material.stencilWriteMask);
  gl.stencilFuncSeparate(gl.FRONT, compareFunc(gl, material.stencilFunc), material.stencilRef, material.stencilReadMask);
  gl.stencilOpSeparate(gl.FRONT, stencilOp(gl, material.stencilFail), stencilOp(gl, material.stencilZFail), stencilOp(gl, material.stencilZPass));
  const back = material.stencilBack;
  gl.stencilFuncSeparate(gl.BACK, compareFunc(gl, back?.func ?? material.stencilFunc), material.stencilRef, material.stencilReadMask);
  gl.stencilOpSeparate(gl.BACK, stencilOp(gl, back?.fail ?? material.stencilFail), stencilOp(gl, back?.zFail ?? material.stencilZFail), stencilOp(gl, back?.zPass ?? material.stencilZPass));
}
function applyMaterialState(gl, cache, material, hasStencil) {
  setDepthState(gl, cache, material);
  setDepthBiasState(gl, cache, material);
  setCullState(gl, cache, material);
  setBlendState(gl, cache, material);
  setAlphaToCoverageState(gl, cache, material);
  setColorWriteState(gl, cache, material);
  setStencilState(gl, cache, material, hasStencil);
}
function bindFramebuffer(gl, caches, params) {
  if (params.renderTarget) {
    return bindRenderTargetFramebuffer(gl, caches.renderTargets, caches.textures, params.renderTarget);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { hasStencil: params.swapchainStencil };
}
function applyViewportScissor(gl, passCtx) {
  if (passCtx.viewport) {
    const v = passCtx.viewportValue;
    gl.viewport(v.x, passCtx.height - v.y - v.height, v.width, v.height);
    gl.depthRange(v.minDepth, v.maxDepth);
  } else {
    gl.viewport(0, 0, passCtx.width, passCtx.height);
    gl.depthRange(0, 1);
  }
  if (passCtx.scissor) {
    const s = passCtx.scissorValue;
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(s.x, passCtx.height - s.y - s.height, s.width, s.height);
  } else {
    gl.disable(gl.SCISSOR_TEST);
  }
}
function clearBuffers(gl, params, color2, depth, stencil, hasStencil) {
  let mask = 0;
  if (color2) {
    const { r, g, b, a } = params.clearColor;
    gl.clearColor(r, g, b, a);
    gl.colorMask(true, true, true, true);
    mask |= gl.COLOR_BUFFER_BIT;
  }
  if (depth) {
    gl.clearDepth(1);
    gl.depthMask(true);
    mask |= gl.DEPTH_BUFFER_BIT;
  }
  if (stencil && hasStencil) {
    gl.clearStencil(params.clearStencilValue);
    gl.stencilMask(255);
    mask |= gl.STENCIL_BUFFER_BIT;
  }
  if (mask !== 0)
    gl.clear(mask);
}
function clear$1(gl, caches, params, color2, depth, stencil) {
  const { hasStencil } = bindFramebuffer(gl, caches, params);
  gl.disable(gl.SCISSOR_TEST);
  clearBuffers(gl, params, color2, depth, stencil, hasStencil);
  resolveActiveRenderTarget(gl, caches.renderTargets);
}
function assertUniformMrtBlend(passCtx) {
  const mrt = passCtx.mrt;
  const textures = passCtx.renderTarget?.textures;
  if (!mrt || !textures || textures.length < 2)
    return;
  const keyOf = (name) => {
    const b = mrt.getBlendMode(name);
    if (b.blending === "material" || b.blending === "no")
      return "default";
    return `${b.blending}:${b.blendSrc},${b.blendDst},${b.blendEquation},${b.blendSrcAlpha},${b.blendDstAlpha},${b.blendEquationAlpha}`;
  };
  const first = keyOf(textures[0]?.name ?? "");
  for (let i = 1; i < textures.length; i++) {
    if (keyOf(textures[i]?.name ?? "") !== first) {
      throw new Error("[WebGLRenderer] per-attachment blend modes are not supported on the WebGL2 backend.");
    }
  }
}
function executeRenderPass$1(gl, caches, nodes, passCtx, prepared, params, inspector) {
  assertUniformMrtBlend(passCtx);
  const { hasStencil: targetStencil } = bindFramebuffer(gl, caches, params);
  applyViewportScissor(gl, passCtx);
  if (params.autoClear) {
    clearBuffers(gl, params, true, true, params.autoClearStencil, targetStencil);
  }
  if (prepared.length === 0) {
    resolveActiveRenderTarget(gl, caches.renderTargets);
    return;
  }
  const hasStencil = !!passCtx.stencil;
  establishPassBaseline(gl);
  const stateCache = createGlStateCache();
  let currentProgram = null;
  let currentVao = null;
  const frame2 = nodes.nodeFrame;
  for (const { renderObject, item } of prepared) {
    const mesh = item.mesh;
    const material = item.material;
    const geometry = item.geometry;
    const nodeState = renderObject.nodeBuilderState;
    if (mesh.count === 0 && mesh.draws === void 0)
      continue;
    frame2.object = mesh;
    frame2.material = material;
    frame2.camera = renderObject.camera;
    frame2.scene = renderObject.scene;
    updateForRender$1(nodes, renderObject);
    const payload = getRenderObjectGl(caches.renderObjectGl, renderObject);
    const programInfo = payload.program;
    if (!programInfo)
      continue;
    if (currentProgram !== programInfo.program) {
      gl.useProgram(programInfo.program);
      currentProgram = programInfo.program;
      if (programInfo.fragCoordFlipHeightLocation != null) {
        gl.uniform1f(programInfo.fragCoordFlipHeightLocation, passCtx.height);
      }
      if (inspector)
        inspector.setPipeline(mesh.name || material.constructor.name);
    }
    const bindGroups = getBindings(renderObject);
    let bindGroupIndex = 0;
    for (const bindGroup of bindGroups) {
      for (const binding of bindGroup.bindings) {
        if (binding.kind !== "uniform")
          continue;
        const bindingPoint = programInfo.uboBindingPoints.get(binding.block.groupName);
        if (bindingPoint === void 0)
          continue;
        updateAndBindUniformGroup(gl, caches.uniforms, binding, frame2, bindingPoint, material);
      }
      if (inspector)
        inspector.setBindGroup(bindGroupIndex, mesh.name || "");
      bindGroupIndex++;
    }
    bindTextures(gl, caches.textures, caches.samplers, renderObject, programInfo);
    const drawInfo = prepareGeometry(gl, caches.geometries, geometry, nodeState, programInfo.program);
    gl.bindVertexArray(drawInfo.vao);
    if (currentVao !== drawInfo.vao) {
      currentVao = drawInfo.vao;
      if (inspector) {
        inspector.setVertexBuffer(0);
        if (geometry.index && drawInfo.indexType !== null)
          inspector.setIndexBuffer();
      }
    }
    applyMaterialState(gl, stateCache, material, hasStencil);
    const drawBaseLoc = programInfo.drawBaseLocation ?? null;
    if (mesh.draws !== void 0) {
      if (geometry.index && drawInfo.indexType !== null) {
        const bytesPerIndex = drawInfo.indexType === gl.UNSIGNED_BYTE ? 1 : drawInfo.indexType === gl.UNSIGNED_SHORT ? 2 : 4;
        for (const d2 of mesh.draws) {
          if (d2.instanceCount <= 0)
            continue;
          if (drawBaseLoc !== null)
            gl.uniform1ui(drawBaseLoc, d2.firstInstance);
          gl.drawElementsInstanced(gl.TRIANGLES, d2.indexCount, drawInfo.indexType, d2.firstIndex * bytesPerIndex, d2.instanceCount);
          if (inspector)
            inspector.drawIndexed(d2.indexCount, d2.instanceCount);
        }
      } else {
        for (const d2 of mesh.draws) {
          if (d2.instanceCount <= 0)
            continue;
          if (drawBaseLoc !== null)
            gl.uniform1ui(drawBaseLoc, d2.firstInstance);
          gl.drawArraysInstanced(gl.TRIANGLES, d2.firstVertex, d2.vertexCount, d2.instanceCount);
          if (inspector)
            inspector.draw(d2.vertexCount, d2.instanceCount);
        }
      }
    } else {
      if (drawBaseLoc !== null)
        gl.uniform1ui(drawBaseLoc, 0);
      const instances = mesh.count;
      const start = geometry.drawRange.start;
      if (geometry.index && drawInfo.indexType !== null) {
        const indexArray = geometry.index.array;
        const count = Math.min(geometry.drawRange.count, indexArray.length - start);
        const bytesPerIndex = drawInfo.indexType === gl.UNSIGNED_BYTE ? 1 : drawInfo.indexType === gl.UNSIGNED_SHORT ? 2 : 4;
        gl.drawElementsInstanced(gl.TRIANGLES, count, drawInfo.indexType, start * bytesPerIndex, instances);
        if (inspector)
          inspector.drawIndexed(count, instances);
      } else {
        const position = geometry.buffers.get("position");
        const available = (position?.count ?? geometry.drawRange.count) - start;
        const vertexCount = geometry.drawRange.count === Infinity ? (position?.count ?? 3) - start : Math.min(geometry.drawRange.count, available);
        gl.drawArraysInstanced(gl.TRIANGLES, start, vertexCount, instances);
        if (inspector)
          inspector.draw(vertexCount, instances);
      }
    }
    updateAfter(nodes, renderObject);
  }
  gl.bindVertexArray(null);
  resolveActiveRenderTarget(gl, caches.renderTargets);
}
function readRenderTargetPixels(gl, state, textures, renderTarget, attachmentIndex = 0, layer = 0) {
  const tex = renderTarget.textures[attachmentIndex];
  if (!tex) {
    throw new Error(`[readRenderTargetPixels] no color attachment at index ${attachmentIndex}.`);
  }
  const fmt = tex.format;
  if (fmt !== "rgba8unorm" && fmt !== "rgba8unorm-srgb") {
    throw new Error(`[readRenderTargetPixels] unsupported attachment format '${fmt}' at index ${attachmentIndex}; the WebGL2 backend reads back only rgba8unorm / rgba8unorm-srgb targets (render through an rgba8unorm RenderTarget first).`);
  }
  const fboData = state.data.get(renderTarget);
  if (!fboData) {
    throw new Error("[readRenderTargetPixels] render target has not been rendered to yet; render() into it first.");
  }
  if (state.pendingResolve === renderTarget) {
    resolveActiveRenderTarget(gl, state);
  }
  const { width, height } = renderTarget;
  const prevRead = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
  if (renderTarget.isCubeRenderTarget === true) {
    const cube = renderTarget;
    const data = getGlTextureData(textures, cube.texture._gpuTexture);
    if (!data) {
      throw new Error("[readRenderTargetPixels] cube render target has no GL texture; render() into it first.");
    }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fboData.fbo);
    gl.framebufferTexture2D(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + layer, data.texture, cube.activeMipmapLevel);
    fboData.attachedFace = layer;
  } else {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fboData.fbo);
  }
  gl.readBuffer(gl.COLOR_ATTACHMENT0 + attachmentIndex);
  const raw = new Uint8Array(width * height * 4);
  gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, raw);
  const out = new Uint8Array(width * height * 4);
  const rowBytes = width * 4;
  for (let y = 0; y < height; y++) {
    const src = (height - 1 - y) * rowBytes;
    out.set(raw.subarray(src, src + rowBytes), y * rowBytes);
  }
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, prevRead);
  return out;
}
function createTransformFeedbackState() {
  return {
    nodes: /* @__PURE__ */ new WeakMap(),
    buffers: /* @__PURE__ */ new WeakMap(),
    tf: null,
    allPrograms: /* @__PURE__ */ new Set(),
    allVaos: /* @__PURE__ */ new Set(),
    allBuffers: /* @__PURE__ */ new Set()
  };
}
function ensureIoBuffer(gl, state, buffer, role, name) {
  let entry = state.buffers.get(buffer);
  if (!entry) {
    const glBuffer = gl.createBuffer();
    if (!glBuffer)
      throw new Error("[WebGLRenderer] gl.createBuffer returned null (transform-feedback IO).");
    entry = { glBuffer, version: -1 };
    state.buffers.set(buffer, entry);
    state.allBuffers.add(glBuffer);
    const prevDispose = buffer._onDispose;
    buffer._onDispose = () => {
      prevDispose?.();
      const e = state.buffers.get(buffer);
      if (e) {
        gl.deleteBuffer(e.glBuffer);
        state.allBuffers.delete(e.glBuffer);
        state.buffers.delete(buffer);
      }
    };
  }
  if (entry.version !== buffer.version) {
    const array2 = buffer.array;
    gl.bindBuffer(gl.ARRAY_BUFFER, entry.glBuffer);
    if (array2) {
      gl.bufferData(gl.ARRAY_BUFFER, array2, role === "output" ? gl.DYNAMIC_COPY : gl.STATIC_DRAW);
    } else if (role === "output") {
      throw new Error(`[WebGLRenderer] transform-feedback output buffer '${name}' has a null array; allocate it with { count } or { data } so its size is known.`);
    } else {
      throw new Error(`[WebGLRenderer] transform-feedback input buffer '${name}' has a null array.`);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    entry.version = buffer.version;
  }
  return entry.glBuffer;
}
function getNodeCache(gl, state, node2, precision) {
  let cache = state.nodes.get(node2);
  if (cache)
    return cache;
  const compiled = compileTransformFeedback(node2, precision ? { precision } : {});
  const programInfo = createTransformFeedbackProgram(gl, compiled.vertexCode, compiled.fragmentCode, compiled.feedbackVaryings, compiled.uniformGroups);
  const vao = gl.createVertexArray();
  if (!vao)
    throw new Error("[WebGLRenderer] gl.createVertexArray returned null (transform-feedback).");
  cache = { compiled, programInfo, vao };
  state.nodes.set(node2, cache);
  state.allPrograms.add(programInfo.program);
  state.allVaos.add(vao);
  const prevDispose = node2._onDispose;
  node2._onDispose = () => {
    prevDispose?.();
    const c = state.nodes.get(node2);
    if (c) {
      gl.deleteProgram(c.programInfo.program);
      gl.deleteVertexArray(c.vao);
      state.allPrograms.delete(c.programInfo.program);
      state.allVaos.delete(c.vao);
      state.nodes.delete(node2);
    }
  };
  return cache;
}
function runTransformFeedback(gl, state, node2, opts, precision, frame2, uniforms, textures, samplers) {
  const { inputs, outputs, count, instanceCount } = opts;
  const inputBuffers = new Set(Object.values(inputs));
  for (const outBuf of Object.values(outputs)) {
    if (inputBuffers.has(outBuf)) {
      throw new Error(`[WebGLRenderer] transform-feedback output buffer can't also be an input; use distinct buffers and ping-pong`);
    }
  }
  const cache = getNodeCache(gl, state, node2, precision);
  const { compiled, programInfo, vao } = cache;
  for (const attr of compiled.inputAttributes) {
    const key = attr.name.startsWith("a_") ? attr.name.slice(2) : attr.name;
    if (!inputs[key]) {
      throw new Error(`[WebGLRenderer] transform-feedback kernel input '${key}' has no bound buffer.`);
    }
  }
  gl.useProgram(programInfo.program);
  for (const group of compiled.uniformGroups) {
    if (group.members.length === 0)
      continue;
    const bindingPoint = programInfo.uboBindingPoints.get(group.groupName);
    if (bindingPoint === void 0)
      continue;
    updateAndBindStandaloneUniformGroup(gl, uniforms, group, frame2, bindingPoint);
  }
  if (compiled.textures.length > 0) {
    bindStandaloneTextures(gl, textures, samplers, compiled.textures, compiled.samplers, programInfo);
  }
  gl.bindVertexArray(vao);
  for (const attr of compiled.inputAttributes) {
    const key = attr.name.startsWith("a_") ? attr.name.slice(2) : attr.name;
    const glBuffer = ensureIoBuffer(gl, state, inputs[key], "input", key);
    const fmt = attribFormat(attr.type);
    const compType = glComponentType(gl, fmt.glType);
    const columnBytes = fmt.size * 4;
    for (let slot = 0; slot < fmt.slots; slot++) {
      const location = attr.location + slot;
      const offset2 = slot * columnBytes;
      gl.bindBuffer(gl.ARRAY_BUFFER, glBuffer);
      gl.enableVertexAttribArray(location);
      if (fmt.glType === "float") {
        gl.vertexAttribPointer(location, fmt.size, compType, false, fmt.byteSize, offset2);
      } else {
        gl.vertexAttribIPointer(location, fmt.size, compType, fmt.byteSize, offset2);
      }
      gl.vertexAttribDivisor(location, 0);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  if (!state.tf) {
    const tf = gl.createTransformFeedback();
    if (!tf)
      throw new Error("[WebGLRenderer] gl.createTransformFeedback returned null.");
    state.tf = tf;
  }
  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, state.tf);
  for (let i = 0; i < compiled.feedbackVaryings.length; i++) {
    const varying2 = compiled.feedbackVaryings[i];
    const key = varying2.startsWith("v_") ? varying2.slice(2) : varying2;
    const outGpuBuffer = outputs[key];
    if (!outGpuBuffer) {
      throw new Error(`[WebGLRenderer] transform-feedback kernel output '${key}' has no bound buffer.`);
    }
    const glOut = ensureIoBuffer(gl, state, outGpuBuffer, "output", key);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, i, glOut);
  }
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.beginTransformFeedback(gl.POINTS);
  if (instanceCount !== void 0) {
    gl.drawArraysInstanced(gl.POINTS, 0, count, instanceCount);
  } else {
    gl.drawArrays(gl.POINTS, 0, count);
  }
  gl.endTransformFeedback();
  gl.disable(gl.RASTERIZER_DISCARD);
  for (let i = 0; i < compiled.feedbackVaryings.length; i++) {
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, i, null);
  }
  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
  gl.bindVertexArray(null);
  gl.useProgram(null);
}
function getGlBufferFor(state, buffer) {
  return state.buffers.get(buffer)?.glBuffer ?? null;
}
function clientWaitAsync(gl, sync, maxPolls = 4e3) {
  return new Promise((resolve, reject) => {
    let polls = 0;
    const poll = (flags) => {
      const status = gl.clientWaitSync(sync, flags, 0);
      if (status === gl.WAIT_FAILED) {
        reject(new Error("[WebGLRenderer] readBufferAsync: clientWaitSync returned WAIT_FAILED."));
        return;
      }
      if (status === gl.TIMEOUT_EXPIRED) {
        if (polls >= maxPolls) {
          reject(new Error(`[WebGLRenderer] readBufferAsync: fence not signalled after ${polls} polls (TIMEOUT_EXPIRED). The GPU never completed the copy \u2014 this is the single-threaded busy-loop failure mode; readback must yield across event-loop ticks.`));
          return;
        }
        polls++;
        setTimeout(() => poll(0), 0);
        return;
      }
      resolve();
    };
    poll(gl.SYNC_FLUSH_COMMANDS_BIT);
  });
}
async function readBufferAsync(gl, state, buffer) {
  const src = state.buffers.get(buffer)?.glBuffer ?? null;
  if (!src) {
    throw new Error("[WebGLRenderer] readBufferAsync: no GL buffer backs this GpuBuffer \u2014 it was never used by a transformFeedback() call (nothing to read back).");
  }
  const ArrayCtor = typedArrayCtorOf(buffer.schema);
  const length3 = buffer.count * buffer.itemSize;
  const dst = new ArrayCtor(length3);
  const byteLength = dst.byteLength;
  const staging = gl.createBuffer();
  if (!staging)
    throw new Error("[WebGLRenderer] readBufferAsync: gl.createBuffer returned null (staging).");
  gl.bindBuffer(gl.COPY_READ_BUFFER, src);
  gl.bindBuffer(gl.COPY_WRITE_BUFFER, staging);
  gl.bufferData(gl.COPY_WRITE_BUFFER, byteLength, gl.STREAM_READ);
  gl.copyBufferSubData(gl.COPY_READ_BUFFER, gl.COPY_WRITE_BUFFER, 0, 0, byteLength);
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  if (!sync)
    throw new Error("[WebGLRenderer] readBufferAsync: gl.fenceSync returned null.");
  gl.flush();
  try {
    await clientWaitAsync(gl, sync);
  } finally {
    gl.deleteSync(sync);
  }
  gl.bindBuffer(gl.COPY_WRITE_BUFFER, staging);
  gl.getBufferSubData(gl.COPY_WRITE_BUFFER, 0, dst);
  gl.deleteBuffer(staging);
  gl.bindBuffer(gl.COPY_READ_BUFFER, null);
  gl.bindBuffer(gl.COPY_WRITE_BUFFER, null);
  return dst;
}
function disposeTransformFeedback(gl, state) {
  for (const program of state.allPrograms)
    gl.deleteProgram(program);
  for (const vao of state.allVaos)
    gl.deleteVertexArray(vao);
  for (const buf of state.allBuffers)
    gl.deleteBuffer(buf);
  if (state.tf)
    gl.deleteTransformFeedback(state.tf);
  state.allPrograms.clear();
  state.allVaos.clear();
  state.allBuffers.clear();
  state.tf = null;
  state.nodes = /* @__PURE__ */ new WeakMap();
  state.buffers = /* @__PURE__ */ new WeakMap();
}
var WebGLRenderer = class {
  /** Which graphics backend this renderer drives. Runtime discriminant for feature-detection. */
  backend = "webgl";
  /** @internal */
  _initialized = false;
  /** @internal */
  _isDeviceLost = false;
  /** @internal */
  _inspector = null;
  get inspector() {
    return this._inspector;
  }
  set inspector(next2) {
    this.setInspector(next2);
  }
  /** Install or remove the inspector. Equivalent to assigning `renderer.inspector`. */
  setInspector(next2) {
    if (this._inspector === next2)
      return;
    this._inspector?.setRenderer(null);
    this._inspector = next2;
    next2?.setRenderer(this);
  }
  /** The canvas for the current target — an `OffscreenCanvas` in worker/headless mode. */
  get canvas() {
    return canvas(this);
  }
  /**
   * The canvas as a DOM element, for insertion into the page
   * (`document.body.appendChild(renderer.domElement)`). Throws if the target is an `OffscreenCanvas`
   * (worker/headless) — use {@link canvas} there.
   */
  get domElement() {
    return domElement(this);
  }
  // WebGL2 device state — owned directly as fields. Assigned in init().
  // WebGL2 is immediate mode: no command encoder, no swapchain object.
  /** The WebGL2 rendering context in use. Assigned in `init()`. @internal */
  gl = null;
  /** Bound `webglcontextlost` listener, registered in init() and removed in dispose(). @internal */
  _onContextLost = null;
  /** Bound `webglcontextrestored` listener, registered in init() and removed in dispose(). @internal */
  _onContextRestored = null;
  // Device resource caches — created once in the constructor, immutable
  // references thereafter. GL handles inside are created lazily on first use
  // (they need the context, which init() acquires).
  /** GLSL program cache (compile/link, keyed by source). @internal */
  _programs;
  /** Per-geometry GL buffers + VAOs. @internal */
  _geometries;
  /** Per-uniform-group std140 UBO cache. @internal */
  _uniforms;
  /** Per-RenderObject GL device payload (linked program). @internal */
  _renderObjectGl;
  /** Per-GpuTexture GL texture cache (upload + allocation). @internal */
  _textures;
  /** Per-GpuSampler GL sampler-object cache. @internal */
  _samplers;
  /** Per-RenderTarget GL framebuffer (FBO) cache. @internal */
  _renderTargets;
  /** Transform-feedback runtime state (per-node program/VAO + I/O buffer cache). @internal */
  _transformFeedback;
  /** Inspector shader-probe state (one active patched program + 1×1 readback FBO). @internal */
  _probe = createProbeState();
  /** The primary color/attachment format. Fixed at 'rgba8unorm' for the default framebuffer. @internal */
  format = "rgba8unorm";
  /** Last known drawing-buffer size in physical pixels. @internal */
  _width = 1;
  /** @internal */
  _height = 1;
  /** Construction options, captured for init(). @internal */
  _opts;
  /** Cached `gl.MAX_TEXTURE_SIZE`, read once at init. Threaded into the storage() lowering's grid-width
   *  pick (bigger buffers tile into a device-sized grid). @internal */
  _maxTextureSize;
  /** MSAA sample count (0 or 1 = no MSAA). */
  samples;
  /** Whether the default framebuffer carries a stencil aspect. */
  stencil;
  onDeviceLost = null;
  /** @internal */
  _renderContexts;
  /** @internal — unused by WebGL (no compute), kept to satisfy RendererState. */
  _computeContext;
  /** @internal */
  _nodes;
  /** @internal */
  _renderObjects;
  /** @internal */
  _renderLists;
  /** @internal */
  _renderCallDepth = 0;
  /** clear color for the final composite pass. defaults to opaque black. */
  clearColor = [0, 0, 0, 1];
  /** when false, render() preserves the framebuffer's existing contents instead of clearing. */
  autoClear = true;
  /** When true (and autoClear is true), the stencil buffer is cleared each render. */
  autoClearStencil = true;
  /** Value the stencil buffer is cleared to (0-255). Default 0. */
  clearStencilValue = 0;
  /** @internal */
  _viewport = null;
  /** @internal */
  _scissor = null;
  /** @internal */
  _scissorTest = false;
  /** @internal */
  _viewportMinDepth = 0;
  /** @internal */
  _viewportMaxDepth = 1;
  /** current MRT configuration. */
  mrt = null;
  /** current render target; null renders to the default framebuffer. */
  renderTarget = null;
  /** when set, all meshes render with this material instead of their own. */
  overrideMaterial = null;
  /** @internal current canvas target. */
  _canvasTarget = null;
  setCanvasTarget(canvasTarget) {
    this._canvasTarget = canvasTarget;
    return this;
  }
  getCanvasTarget() {
    return this._canvasTarget;
  }
  constructor(opts = {}) {
    this._opts = opts;
    let samples = 0;
    if (opts.samples !== void 0) {
      samples = opts.samples <= 1 ? 0 : opts.samples;
    } else if (opts.antialias) {
      samples = 4;
    }
    this.samples = samples;
    this.stencil = opts.stencil ?? false;
    const canvas3 = opts.canvas ?? document.createElement("canvas");
    if (!opts.canvas) {
      canvas3.style.display = "block";
    }
    this._canvasTarget = new CanvasTarget(canvas3, { alphaMode: opts.alpha ? "premultiplied" : "opaque" });
    this._canvasTarget.isDefaultCanvasTarget = true;
    if (opts.pixelRatio !== void 0)
      this._canvasTarget.setPixelRatio(opts.pixelRatio);
    this._renderContexts = createRenderContextsState();
    this._computeContext = createComputeContext();
    this._nodes = createNodeManagerState();
    this._renderLists = createRenderListsState();
    this._renderObjects = createRenderObjectsState();
    this._programs = createProgramCache();
    this._geometries = createGeometriesState$1();
    this._uniforms = createUniformsState();
    this._renderObjectGl = createRenderObjectGlCache();
    this._textures = createGlTexturesState();
    this._samplers = createGlSamplersState();
    this._renderTargets = createGlRenderTargetsState();
    this._transformFeedback = createTransformFeedbackState();
  }
  /**
   * Acquire the WebGL2 context and set the initial viewport. Must be called (and awaited) before the
   * first render(). Async to match the `WebGPURenderer` init contract.
   */
  // eslint-disable-next-line @typescript-eslint/require-await
  async init() {
    if (this._initialized)
      return this;
    const { width, height } = this._canvasTarget.getDrawingBufferSize();
    this._width = width || 1;
    this._height = height || 1;
    this.gl = createContext(this.canvas, {
      alpha: this._opts.alpha ?? false,
      depth: this._opts.depth ?? true,
      stencil: this.stencil,
      antialias: this.samples > 1,
      powerPreference: this._opts.powerPreference ?? "default",
      preserveDrawingBuffer: this._opts.preserveDrawingBuffer ?? false,
      failIfMajorPerformanceCaveat: this._opts.failIfMajorPerformanceCaveat ?? false
    });
    this.gl.viewport(0, 0, this._width, this._height);
    const maxTex = this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);
    this._maxTextureSize = typeof maxTex === "number" && maxTex > 0 ? maxTex : void 0;
    const canvas3 = this.canvas;
    this._onContextLost = (e) => {
      e.preventDefault();
      this._isDeviceLost = true;
      const statusMessage = e.statusMessage || "";
      console.error(`[WebGLRenderer] WebGL2 context lost. reason: ${statusMessage || "(none given)"}`);
      this.onDeviceLost?.({
        api: "WebGL2",
        message: `WebGL2 context lost${statusMessage ? `: ${statusMessage}` : ""}`,
        reason: statusMessage || null,
        originalEvent: e
      });
    };
    this._onContextRestored = () => {
      this._isDeviceLost = false;
      console.warn("[WebGLRenderer] WebGL2 context restored; GL resources were invalidated and are not yet automatically re-created. Recreate the renderer to resume rendering.");
    };
    canvas3.addEventListener("webglcontextlost", this._onContextLost, false);
    canvas3.addEventListener("webglcontextrestored", this._onContextRestored, false);
    this._initialized = true;
    return this;
  }
  /** set the device pixel ratio. call before setSize(). */
  setPixelRatio(value) {
    setPixelRatio(this, value);
  }
  /** resize the canvas to logical pixel dimensions (physical = logical * pixelRatio). */
  setSize(width, height, updateStyle = true) {
    if (!this._canvasTarget) {
      throw new Error("[WebGLRenderer] no canvas target.");
    }
    this._canvasTarget.setSize(width, height, updateStyle);
    if (!this._initialized)
      return;
    const { width: pw, height: ph } = this._canvasTarget.getDrawingBufferSize();
    this._width = pw || 1;
    this._height = ph || 1;
    if (this.gl)
      this.gl.viewport(0, 0, this._width, this._height);
  }
  setViewport(x, y = 0, width = 0, height = 0, minDepth = 0, maxDepth = 1) {
    setViewport(this, x, y, width, height, minDepth, maxDepth);
  }
  getViewport() {
    return getViewport(this);
  }
  setScissor(x, y = 0, width = 0, height = 0) {
    setScissor(this, x, y, width, height);
  }
  getScissor() {
    return getScissor(this);
  }
  setScissorTest(enable) {
    setScissorTest(this, enable);
  }
  getScissorTest() {
    return this._scissorTest;
  }
  /**
   * Manually clear the current framebuffer (color and/or depth and/or stencil) to clearColor,
   * ignoring autoClear and viewport/scissor.
   */
  clear(color2 = true, depth = true, stencil = false) {
    if (this._isDeviceLost || !this._initialized || !this.gl)
      return;
    if (!this.renderTarget) {
      if (!this._canvasTarget)
        return;
      if (this.canvas.width === 0 || this.canvas.height === 0)
        return;
    }
    const [cr, cg, cb, ca] = this.clearColor;
    clear$1(this.gl, {
      geometries: this._geometries,
      uniforms: this._uniforms,
      renderObjectGl: this._renderObjectGl,
      textures: this._textures,
      samplers: this._samplers,
      renderTargets: this._renderTargets
    }, {
      renderTarget: this.renderTarget,
      clearColor: { r: cr, g: cg, b: cb, a: ca },
      autoClearStencil: this.autoClearStencil,
      clearStencilValue: this.clearStencilValue,
      swapchainStencil: this.stencil
    }, color2, depth, stencil);
  }
  /** Minimal feature query. No optional WebGL2 features are surfaced yet. */
  hasFeature(_feature) {
    return false;
  }
  /**
   * Snapshot of GL device-resource counts for the Inspector's Memory tab. Reads the private GL
   * caches directly (they're not exposed as public fields). Geometry VAOs and per-RenderObject GL
   * payloads live in WeakMaps (not enumerable) so aren't counted; render-object count comes from the
   * neutral `_renderObjects` set (see the Memory tab). Bytes aren't tracked per resource yet, so this
   * is counts-only for now. @internal
   */
  getMemoryStats() {
    return {
      ...getProgramCacheStats(this._programs),
      ...getUniformsStats(this._uniforms),
      ...getGlTexturesStats(this._textures),
      ...getGlSamplersStats(this._samplers),
      ...getGlRenderTargetsStats(this._renderTargets)
    };
  }
  saveRendererState() {
    return {
      renderTarget: this.renderTarget,
      mrt: this.mrt,
      clearColor: [...this.clearColor],
      overrideMaterial: this.overrideMaterial
    };
  }
  restoreRendererState(state) {
    this.renderTarget = state.renderTarget;
    this.mrt = state.mrt;
    this.clearColor = state.clearColor;
    this.overrideMaterial = state.overrideMaterial;
  }
  /**
   * Render a scene from a camera's perspective. Mirrors `WebGPURenderer.render()`'s neutral sequence,
   * minus the encoder/submit/error-scope steps (WebGL2 is immediate mode).
   */
  render(scene2, camera2, passId = "render") {
    if (this._isDeviceLost)
      return;
    if (!this._initialized || !this.gl) {
      throw new Error("[WebGLRenderer] render() called before init(). Await renderer.init() first.");
    }
    if (!this.renderTarget) {
      if (!this._canvasTarget) {
        throw new Error("[WebGLRenderer] render() requires renderer.renderTarget or a canvas.");
      }
      if (this.canvas.width === 0 || this.canvas.height === 0)
        return;
    }
    if (camera2.coordinateSystem !== CoordinateSystem.WEBGL) {
      camera2.coordinateSystem = CoordinateSystem.WEBGL;
      camera2.updateProjectionMatrix();
    }
    const frame2 = this._nodes.nodeFrame;
    const inspector = this.inspector;
    if (this._renderCallDepth === 0) {
      frame2.frameId++;
      if (inspector)
        inspector.begin(frame2.frameId);
    }
    this._renderCallDepth++;
    const previousRenderId = frame2.beginRender();
    if (inspector)
      inspector.perf.start("render");
    const renderTarget = this.renderTarget;
    const mrt = this.mrt;
    if (mrt && renderTarget) {
      mrt.resolveOutputs((name) => renderTarget.getTextureIndex(name));
    }
    const samples = renderTarget?.samples ?? this.samples;
    const primaryColorFormat = renderTarget?.textures[0]?.format ?? this.format;
    const width = renderTarget ? renderTarget.width : this.canvas.width || 1;
    const height = renderTarget ? renderTarget.height : this.canvas.height || 1;
    const [cr, cg, cb, ca] = this.clearColor;
    if (inspector) {
      inspector.beginRenderScene(passId, scene2, samples, primaryColorFormat, frame2.frameId);
      inspector.beginRender(passId, frame2.frameId);
    }
    frame2.renderer = this;
    frame2.camera = camera2;
    frame2.scene = scene2;
    frame2.width = width;
    frame2.height = height;
    const passCtx = getRenderContext(this._renderContexts, renderTarget, mrt, 0);
    passCtx.sampleCount = samples;
    passCtx.width = width;
    passCtx.height = height;
    passCtx.camera = camera2;
    passCtx.clearColorValue = { r: cr, g: cg, b: cb, a: ca };
    if (!renderTarget)
      passCtx.stencil = this.stencil;
    resolveViewportScissor(this, passCtx);
    const preparedObjects = prepareRenderObjects(this, scene2, camera2, passCtx, passId, this.overrideMaterial, (nodes, renderObject) => prepareRenderObject$1(this.gl, nodes, this._programs, this._geometries, this._renderObjectGl, renderObject, { precision: this._opts.precision, maxTextureSize: this._maxTextureSize }));
    const passParams = {
      renderTarget,
      clearColor: { r: cr, g: cg, b: cb, a: ca },
      autoClear: this.autoClear,
      autoClearStencil: this.autoClearStencil,
      clearStencilValue: this.clearStencilValue,
      swapchainStencil: this.stencil
    };
    executeRenderPass$1(this.gl, {
      geometries: this._geometries,
      uniforms: this._uniforms,
      renderObjectGl: this._renderObjectGl,
      textures: this._textures,
      samplers: this._samplers,
      renderTargets: this._renderTargets
    }, this._nodes, passCtx, preparedObjects, passParams, inspector);
    if (renderTarget) {
      for (const tex of renderTarget.textures) {
        if (tex.generateMipmaps)
          generateRenderTargetMipmaps(this.gl, this._textures, tex._gpuTexture);
      }
    }
    if (inspector)
      inspector.finishRender(passId, frame2.frameId);
    if (inspector)
      inspector.perf.end("render");
    this._renderCallDepth--;
    if (this._renderCallDepth > 0) {
      frame2.endRender(previousRenderId);
    } else if (inspector) {
      inspector.finish(frame2.frameId);
    }
  }
  /**
   * Inspector shader probe: re-render `ro` with a PATCHED fragment shader into a 1×1 FBO and read
   * back the pixel. Drives the Inspector's live-value probe on the WebGL backend — the GL analogue
   * of the WebGPU probe pipeline in inspector.ts. Reuses this renderer's own device caches (programs
   * are compiled fresh from the object's real vertex GLSL + the patched fragment; the object's VAO,
   * std140 UBOs and textures are reused via the shared webgl device functions), so the probe renders
   * the same mesh with the same inputs already valid this frame.
   *
   * Returns the RGBA bytes (0..255) of the single rendered pixel, or null if nothing was drawn or
   * the context isn't ready. Compile/link failures throw (the inspector logs + clears the probe).
   * @internal
   */
  renderProbe(ro, patchedFragment) {
    if (this._isDeviceLost || !this._initialized || !this.gl)
      return null;
    return renderProbe(this.gl, this._probe, {
      geometries: this._geometries,
      uniforms: this._uniforms,
      textures: this._textures,
      samplers: this._samplers,
      frame: this._nodes.nodeFrame
    }, ro, patchedFragment);
  }
  /** Release the shader-probe GL resources. @internal */
  clearProbe() {
    disposeProbeState(this.gl, this._probe);
  }
  /**
   * Run a transform-feedback kernel (the honest WebGL2 primitive — attribute-in / captured-varying-
   * out). Binds each `inputs[name]` GpuBuffer as vertex attribute `a_<name>`, each `outputs[name]`
   * GpuBuffer as the captured-varying target (`bindBufferBase(TRANSFORM_FEEDBACK_BUFFER, i, …)` in
   * the kernel's declaration order), then runs the kernel under `RASTERIZER_DISCARD` via
   * `drawArrays(POINTS, 0, count)` (or `drawArraysInstanced` when `instanceCount` is set).
   *
   * The caller ping-pongs input/output buffers explicitly across frames; there is one GL buffer per
   * GpuBuffer (no hidden dual-buffering). This method is WebGLRenderer-only — there is no transform
   * feedback on WebGPU (use a `compute()` kernel wrapping the shared body `Fn` there instead).
   *
   * @throws if an output buffer is also used as an input (ping-pong requires distinct buffers).
   */
  transformFeedback(node2, opts) {
    if (this._isDeviceLost)
      return;
    if (!this._initialized || !this.gl) {
      throw new Error("[WebGLRenderer] transformFeedback() called before init(). Await renderer.init() first.");
    }
    runTransformFeedback(this.gl, this._transformFeedback, node2, opts, this._opts.precision, this._nodes.nodeFrame, this._uniforms, this._textures, this._samplers);
  }
  /**
   * The plain GL buffer backing a GpuBuffer within the transform-feedback state, or null if the
   * buffer was never bound by a `transformFeedback()` call. Used by tests (and Phase 3
   * `readBufferAsync`) to read a TF output buffer back. @internal
   */
  getTransformFeedbackGlBuffer(buffer) {
    return getGlBufferFor(this._transformFeedback, buffer);
  }
  /**
   * Honest native CPU readback of a GpuBuffer (e.g. a transform-feedback output) into a typed array.
   *
   * Copies the buffer's current GL buffer into a `STREAM_READ` staging buffer, fences GPU-command
   * completion, polls the fence NON-BLOCKINGLY across event-loop ticks (a synchronous busy-loop
   * never signals on a single-threaded GL backend), then `getBufferSubData`s into a typed array whose
   * element type matches the buffer's schema (Float32Array for f32, Uint32Array for u32, Int32Array
   * for i32). One GpuBuffer = one GL buffer, so there is no dual-buffer coherence to reason about.
   *
   * This method is WebGLRenderer-only. The buffer must have been used by a prior `transformFeedback()`
   * call (that's what allocates its GL buffer); otherwise this throws.
   */
  readBufferAsync(buffer) {
    if (!this._initialized || !this.gl) {
      return Promise.reject(new Error("[WebGLRenderer] readBufferAsync() called before init(). Await renderer.init() first."));
    }
    return readBufferAsync(this.gl, this._transformFeedback, buffer);
  }
  /**
   * Read a `RenderTarget`'s color attachment back to a tightly-packed, top-to-bottom RGBA8
   * `Uint8Array` (length `width * height * 4`), matching the WebGPU `readPixels` output byte-for-byte
   * (GL reads bottom-to-top, so the rows are flipped). `attachmentIndex` selects an MRT color
   * attachment; `layer` selects a cube face (0..5).
   *
   * The target must have been rendered (`render()` into it) and use an `rgba8unorm` /
   * `rgba8unorm-srgb` color format. This method is WebGLRenderer-only; it enables headless/offline
   * readback (e.g. icon baking) with no canvas presentation.
   */
  readRenderTargetPixels(renderTarget, attachmentIndex = 0, layer = 0) {
    if (!this._initialized || !this.gl) {
      return Promise.reject(new Error("[WebGLRenderer] readRenderTargetPixels() called before init(). Await renderer.init() first."));
    }
    return Promise.resolve(readRenderTargetPixels(this.gl, this._renderTargets, this._textures, renderTarget, attachmentIndex, layer));
  }
  /**
   * Dispose the renderer: free all GL resources (textures, buffers, programs, FBOs) and detach the
   * context-loss listeners. After calling dispose(), this renderer instance cannot be used again.
   *
   * Deliberately does NOT force `WEBGL_lose_context.loseContext()`: the resources above are already
   * freed, and forcing loss poisons the CANVAS: a context is per-canvas, so a new renderer created
   * on the same canvas (React StrictMode / HMR re-mounts, or any deliberate reuse) would call
   * getContext() and get back the still-lost context. The live context is lightweight and is reclaimed
   * when the canvas is dropped/GC'd. Callers that truly want the context gone can loseContext() the gl.
   */
  dispose() {
    const canvas3 = this._canvasTarget?.canvas;
    if (canvas3) {
      if (this._onContextLost)
        canvas3.removeEventListener("webglcontextlost", this._onContextLost, false);
      if (this._onContextRestored)
        canvas3.removeEventListener("webglcontextrestored", this._onContextRestored, false);
    }
    this._onContextLost = null;
    this._onContextRestored = null;
    this._renderObjects.renderObjects.clear();
    this._renderObjects.passCaches.clear();
    this._renderContexts.contexts.clear();
    this._nodes.computeStates.clear();
    if (this.gl) {
      disposeProbeState(this.gl, this._probe);
      disposePrograms(this.gl, this._programs);
      disposeUniforms(this.gl, this._uniforms);
      disposeGlTextures(this.gl, this._textures);
      disposeGlSamplers(this.gl, this._samplers);
      disposeGlRenderTargets(this.gl, this._renderTargets);
      disposeTransformFeedback(this.gl, this._transformFeedback);
    }
    if (this._canvasTarget)
      this._canvasTarget.dispose();
    this._initialized = false;
    this._isDeviceLost = true;
  }
};
var RenderPipeline = class {
  /** reference to the renderer */
  renderer;
  /** the output node to render */
  outputNode;
  /** pass label for the fullscreen composite (inspector + GPU tooling). */
  label = "composite";
  /** set to `true` to rebuild the material, e.g. when the outputNode changes */
  needsUpdate = true;
  /** material used for rendering the fullscreen quad */
  _material;
  /** the QuadMesh used for fullscreen rendering */
  _quadMesh;
  /**
   * @param renderer the renderer.
   * @param outputNode output node. Defaults to solid blue.
   */
  constructor(renderer2, outputNode2) {
    this.renderer = renderer2;
    this.outputNode = outputNode2 ?? vec4f(f32(0), f32(0), f32(1), f32(1));
    this._material = this._createMaterial(this.outputNode);
    this._quadMesh = new QuadMesh(this._material);
    this._quadMesh.name = "RenderPipeline";
  }
  /**
   * Renders the output node to the renderer's current target.
   *
   * Each top-level `render()`/`compute()` call is a self-contained frame: it advances
   * the frame id and brackets inspector capture on its own. Example:
   * ```ts
   * renderer.compute([{ node: myCompute, dispatch: [n, 1, 1] }]);
   * renderPipeline.render();
   * ```
   */
  render() {
    this._update();
    this._quadMesh.render(this.renderer, this.label);
  }
  /**
   * Dispose of resources owned by this pipeline.
   */
  dispose() {
    this._material.dispose();
  }
  /**
   * Updates the material if outputNode has changed.
   * @internal
   */
  _update() {
    if (this.needsUpdate) {
      this._material.dispose();
      this._material = this._createMaterial(this.outputNode);
      this._quadMesh.material = this._material;
      this.needsUpdate = false;
    }
  }
  /**
   * Creates a fullscreen material for the given output node.
   * @internal
   */
  _createMaterial(outputNode2) {
    const posAttr = attribute("position", vec3f$1);
    const posNode = vec4f(posAttr, f32(1));
    return new Material({
      name: "RenderPipelineQuadMeshMaterial",
      vertex: posNode,
      fragment: outputNode2,
      depthWrite: false,
      depthTest: false
    });
  }
};
function yieldToMain() {
  if (typeof scheduler !== "undefined" && typeof scheduler.yield === "function") {
    return scheduler.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}
var GPUFeatureName = {
  CoreFeaturesAndLimits: "core-features-and-limits",
  DepthClipControl: "depth-clip-control",
  Depth32FloatStencil8: "depth32float-stencil8",
  TextureCompressionBC: "texture-compression-bc",
  TextureCompressionBCSliced3D: "texture-compression-bc-sliced-3d",
  TextureCompressionETC2: "texture-compression-etc2",
  TextureCompressionASTC: "texture-compression-astc",
  TextureCompressionASTCSliced3D: "texture-compression-astc-sliced-3d",
  TimestampQuery: "timestamp-query",
  IndirectFirstInstance: "indirect-first-instance",
  ShaderF16: "shader-f16",
  RG11B10UFloatRenderable: "rg11b10ufloat-renderable",
  BGRA8UnormStorage: "bgra8unorm-storage",
  Float32Filterable: "float32-filterable",
  Float32Blendable: "float32-blendable",
  ClipDistances: "clip-distances",
  DualSourceBlending: "dual-source-blending",
  Subgroups: "subgroups",
  TextureFormatsTier1: "texture-formats-tier1",
  TextureFormatsTier2: "texture-formats-tier2"
};
var FILTERABLE_STORAGE_FORMATS = /* @__PURE__ */ new Set(["rgba8unorm", "rgba8snorm", "bgra8unorm", "rgba16float"]);
function isFilterableStorageFormat(format) {
  return FILTERABLE_STORAGE_FORMATS.has(format);
}
function compileComputePipeline(device, pipelines, nodes, computeNode, computeContext, promises) {
  getForCompute(pipelines, device, nodes, computeNode, computeContext, promises);
}
function dispatchCompute(device, bindings, buffers, textures, pipelines, nodes, computeContext, entries, inspector) {
  const frame2 = nodes.nodeFrame;
  const encoder = device.createCommandEncoder();
  const mipDirty = /* @__PURE__ */ new Set();
  for (const entry of entries) {
    const { node: node2 } = entry;
    const pipelineEntry = getForCompute(pipelines, device, nodes, node2, computeContext);
    const { nodeBuilderState } = pipelineEntry;
    const entryBuffers = entry.buffers ?? null;
    for (const bg of nodeBuilderState.bindings) {
      for (const b of bg.bindings) {
        if (b.kind !== "storageTexture" || b.entry.access === "read")
          continue;
        const tex = b.entry.node.value;
        if (tex && tex.mipmapsAutoUpdate && tex.mipLevelCount > 1)
          mipDirty.add(tex);
      }
    }
    if (inspector) {
      inspector.perf.start(`compute: ${node2.id}`);
      inspector.perf.start("updateForCompute");
    }
    updateForCompute(nodes, node2);
    if (inspector)
      inspector.perf.end("updateForCompute");
    const gpuBindGroups = updateComputeBindings(bindings, nodeBuilderState, frame2, device, buffers, textures, entryBuffers);
    let timestampWrites;
    if (inspector) {
      inspector.beginCompute(node2, frame2.frameId);
      timestampWrites = inspector.getTimestampWrites(node2.name ?? node2.id);
    }
    const computePass = encoder.beginComputePass({ timestampWrites });
    computePass.setPipeline(pipelineEntry.pipeline);
    for (let i = 0; i < gpuBindGroups.length; i++) {
      computePass.setBindGroup(i, gpuBindGroups[i]);
    }
    if (entry.indirect) {
      const gpuBuf = ensureUploaded(buffers, device, entry.indirect);
      computeDispatchWorkgroupsIndirect(computePass, inspector, gpuBuf, entry.indirectOffset ?? 0);
    } else {
      const [dx, dy, dz] = entry.dispatch;
      computeDispatchWorkgroups(computePass, inspector, dx, dy, dz);
    }
    computePass.end();
    if (inspector) {
      inspector.finishCompute(node2.name ?? node2.id, frame2.frameId);
      inspector.perf.end(`compute: ${node2.id}`);
    }
  }
  device.queue.submit([encoder.finish()]);
  for (const tex of mipDirty) {
    if (isFilterableStorageFormat(tex.format)) {
      generateTextureMipmaps(textures, device, tex);
    } else {
      console.warn(`[WebGPURenderer] mipmapsAutoUpdate skipped: storage format '${tex.format}' is not filterable, so render-pass mip generation can't sample it. Set mipmapsAutoUpdate=false and generate mips manually, or use a filterable format (rgba8unorm/rgba16float).`);
    }
  }
}
function computeDispatchWorkgroups(pass2, inspector, x, y, z) {
  pass2.dispatchWorkgroups(x, y, z);
  if (inspector)
    inspector.dispatchWorkgroups(x, y, z);
}
function computeDispatchWorkgroupsIndirect(pass2, inspector, indirectBuffer, offset2) {
  pass2.dispatchWorkgroupsIndirect(indirectBuffer, offset2);
  if (inspector)
    inspector.dispatchWorkgroupsIndirect(indirectBuffer, offset2);
}
function createGeometriesState() {
  return {
    bufferCall: /* @__PURE__ */ new WeakMap(),
    currentCallId: 0,
    geometryData: /* @__PURE__ */ new WeakMap(),
    wireframes: /* @__PURE__ */ new WeakMap(),
    memory: {
      geometries: 0,
      buffers: 0,
      indexBuffers: 0,
      indirectBuffers: 0
    }
  };
}
function incrementCallId(state) {
  state.currentCallId++;
}
function updateBuffer(state, bufferCache, device, buffer, type) {
  const callId = state.currentCallId;
  const lastCallId = state.bufferCall.get(buffer);
  if (lastCallId === callId) {
    return;
  }
  state.bufferCall.set(buffer, callId);
  switch (type) {
    case "vertex":
    case "indirect":
      ensureUploaded(bufferCache, device, buffer);
      break;
  }
}
function updateIndex(state, bufferCache, device, index2) {
  const callId = state.currentCallId;
  const lastCallId = state.bufferCall.get(index2);
  if (lastCallId === callId) {
    return;
  }
  state.bufferCall.set(index2, callId);
  ensureUploaded(bufferCache, device, index2);
}
function deleteBuffer(state, buffer) {
  state.bufferCall.delete(buffer);
}
function initGeometry(state, bufferCache, device, geometry) {
  let data = state.geometryData.get(geometry);
  if (data && data.initialized) {
    return;
  }
  if (!data) {
    data = {
      initialized: false
    };
    state.geometryData.set(geometry, data);
    state.memory.geometries++;
  }
  for (const [_name, buffer] of geometry.buffers) {
    if (buffer.usage.has("vertex")) {
      updateBuffer(state, bufferCache, device, buffer, "vertex");
      state.memory.buffers++;
    }
  }
  if (geometry.index) {
    updateIndex(state, bufferCache, device, geometry.index);
    state.memory.indexBuffers++;
  }
  if (geometry.indirect) {
    updateBuffer(state, bufferCache, device, geometry.indirect, "indirect");
    state.memory.indirectBuffers++;
  }
  data.initialized = true;
  geometry._onDispose = () => {
    disposeGeometry(state, geometry);
  };
}
function updateForRender(state, bufferCache, device, renderObject) {
  const geometry = renderObject.geometry;
  const data = state.geometryData.get(geometry);
  if (!data || !data.initialized) {
    initGeometry(state, bufferCache, device, geometry);
    return;
  }
  for (const [_name, buffer] of geometry.buffers) {
    if (buffer.usage.has("vertex")) {
      updateBuffer(state, bufferCache, device, buffer, "vertex");
    }
  }
  if (geometry.index) {
    updateIndex(state, bufferCache, device, geometry.index);
  }
  if (geometry.indirect) {
    updateBuffer(state, bufferCache, device, geometry.indirect, "indirect");
  }
}
function disposeGeometry(state, geometry) {
  const data = state.geometryData.get(geometry);
  if (!data)
    return;
  for (const [_name, buffer] of geometry.buffers) {
    deleteBuffer(state, buffer);
  }
  if (geometry.index) {
    deleteBuffer(state, geometry.index);
  }
  const wireframeIndex = state.wireframes.get(geometry);
  if (wireframeIndex) {
    deleteBuffer(state, wireframeIndex);
    state.wireframes.delete(geometry);
  }
  state.geometryData.delete(geometry);
  state.memory.geometries--;
}
function initRenderObject(nodes, geometriesState, bindingsState, pipelinesState, device, bufferCache, renderObjectGpuCache, renderObject, compile2) {
  const material = renderObject.material;
  const geometry = renderObject.geometry;
  const renderContext = renderObject.renderContext;
  if (needsNodeUpdate(nodes, renderObject)) {
    const cacheKey = computeRenderObjectCacheKey(material, geometry, renderContext);
    compileNodeState(nodes, renderObject, cacheKey, compile2);
  }
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState) {
    console.warn("[RenderObjects] Failed to compile NodeBuilderState");
    return false;
  }
  initRenderBindings(bindingsState, renderObject, device);
  const bindGroupLayouts = getRenderBindGroupLayouts(bindingsState, renderObject);
  const gpu = getRenderObjectGpu(renderObjectGpuCache, renderObject);
  if (!gpu.pipeline) {
    const entry = getForRender(pipelinesState, device, renderObject, bindGroupLayouts, null);
    gpu.pipeline = entry.pipeline;
  }
  updateForRender(geometriesState, bufferCache, device, renderObject);
  return true;
}
function updateRenderObject(bindingsState, geometriesState, device, bufferCache, textureCache, renderObjectGpuCache, renderObject, frame2) {
  updateRenderBindings(bindingsState, renderObject, frame2, device, bufferCache, textureCache, renderObjectGpuCache);
  updateForRender(geometriesState, bufferCache, device, renderObject);
}
function initRenderObjectWithPromises(nodes, geometriesState, bindingsState, pipelinesState, device, bufferCache, renderObjectGpuCache, renderObject, promises, compile2) {
  const material = renderObject.material;
  const geometry = renderObject.geometry;
  const renderContext = renderObject.renderContext;
  if (needsNodeUpdate(nodes, renderObject)) {
    const cacheKey = computeRenderObjectCacheKey(material, geometry, renderContext);
    compileNodeState(nodes, renderObject, cacheKey, compile2);
  }
  const nodeState = renderObject.nodeBuilderState;
  if (!nodeState) {
    console.warn("[RenderObjects] Failed to compile NodeBuilderState");
    return false;
  }
  initRenderBindings(bindingsState, renderObject, device);
  const bindGroupLayouts = getRenderBindGroupLayouts(bindingsState, renderObject);
  const gpu = getRenderObjectGpu(renderObjectGpuCache, renderObject);
  if (!gpu.pipeline) {
    const entry = getForRender(pipelinesState, device, renderObject, bindGroupLayouts, promises);
    promises.push(Promise.resolve().then(() => {
      if (entry.pipeline) {
        gpu.pipeline = entry.pipeline;
      }
    }));
  }
  updateForRender(geometriesState, bufferCache, device, renderObject);
  return true;
}
function prepareRenderObject(device, geometries, bindings, pipelines, buffers, renderObjectGpu, nodes, renderObject) {
  const initialized = initRenderObject(nodes, geometries, bindings, pipelines, device, buffers, renderObjectGpu, renderObject, compile);
  const gpu = getRenderObjectGpu(renderObjectGpu, renderObject);
  if (!initialized || !gpu.pipeline) {
    console.warn("[gpucat] initRenderObject failed or pipeline missing", {
      initialized,
      pipeline: gpu.pipeline
    });
    return false;
  }
  if (!renderObject.nodeBuilderState) {
    console.warn("[gpucat] no nodeBuilderState");
    return false;
  }
  return true;
}
function compileRenderObject(device, geometries, bindings, pipelines, buffers, renderObjectGpu, nodes, renderObject, promises) {
  initRenderObjectWithPromises(nodes, geometries, bindings, pipelines, device, buffers, renderObjectGpu, renderObject, promises, compile);
}
function uploadRenderObjectResources(device, bindings, geometries, buffers, textures, renderObjectGpu, renderObject, geometry, frame2) {
  const nodeState = renderObject.nodeBuilderState;
  if (nodeState) {
    for (const s of nodeState.storage) {
      const buffer = resolveStorageBuffer(s.node, geometry, null);
      ensureUploaded(buffers, device, buffer);
    }
    for (const attrEntry of nodeState.attributes) {
      if (attrEntry.kind === "geometry") {
        const bufAttr = geometry.buffers.get(attrEntry.name);
        if (bufAttr) {
          ensureUploaded(buffers, device, bufAttr);
        }
      } else {
        const gpuBuffer = attrEntry.node.buffer;
        if (!gpuBuffer) {
          throw new Error(`[gpucat] AttributeNode has no buffer for ${attrEntry.shaderName}`);
        }
        const arr = gpuBuffer.array;
        if (arr) {
          uploadRaw(buffers, device, attrEntry.node, arr, GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST);
        }
      }
    }
    if (geometry.index) {
      ensureUploaded(buffers, device, geometry.index);
    }
  }
  updateRenderObject(bindings, geometries, device, buffers, textures, renderObjectGpu, renderObject, frame2);
}
function getContext(contexts, device, canvasTarget, format, alphaMode) {
  let ctx = contexts.get(canvasTarget);
  if (!ctx) {
    const acquired = canvasTarget.canvas.getContext("webgpu");
    if (!acquired) {
      throw new Error("[WebGPURenderer] Failed to get WebGPU context from canvas.");
    }
    acquired.configure({ device, format, alphaMode: alphaMode ?? canvasTarget.alphaMode });
    ctx = acquired;
    contexts.set(canvasTarget, ctx);
  }
  return ctx;
}
function reconfigureContext(contexts, device, canvasTarget, format, alphaMode) {
  const ctx = contexts.get(canvasTarget);
  if (!ctx)
    return;
  ctx.configure({ device, format, alphaMode: canvasTarget.alphaMode });
}
function releaseContext(contexts, canvasTarget) {
  const ctx = contexts.get(canvasTarget);
  if (ctx) {
    ctx.unconfigure();
    contexts.delete(canvasTarget);
  }
}
function createSwapchainState(samples, depthFormat) {
  return {
    canvasTarget: null,
    samples: samples <= 1 ? 0 : samples,
    depthFormat: depthFormat ?? DEPTH_FORMAT,
    depthTexture: null,
    depthTextureView: null,
    msaaTexture: null,
    msaaTextureView: null
  };
}
function recreateSwapchainTextures(device, sc, format, width, height) {
  const sampleCount = sc.samples > 1 ? sc.samples : 1;
  sc.depthTexture?.destroy();
  sc.depthTexture = createSwapchainDepthTexture(device, width, height, sampleCount, sc.depthFormat);
  sc.depthTextureView = sc.depthTexture.createView();
  if (sc.samples > 1) {
    sc.msaaTexture?.destroy();
    sc.msaaTexture = createSwapchainMsaaTexture(device, width, height, format, sc.samples);
    sc.msaaTextureView = sc.msaaTexture.createView();
  }
}
function stencilAttachmentOps(format, autoClearing, params) {
  if (!formatHasStencil(format))
    return void 0;
  return {
    stencilLoadOp: autoClearing && params.autoClearStencil ? "clear" : "load",
    stencilStoreOp: "store",
    stencilClearValue: params.clearStencilValue
  };
}
function resolveRenderTargetAttachments(device, textures, renderTarget, clearColor2, params) {
  ensureRenderTargetTexturesAllocated(textures, device, renderTarget);
  const loadOp = params.autoClear ? "clear" : "load";
  const colorAttachments = [];
  for (const tex of renderTarget.textures) {
    const textureData = getTextureData(textures, tex._gpuTexture);
    if (!textureData) {
      throw new Error("[WebGPURenderer] Render target texture not found in cache");
    }
    const msaaView = getRenderTargetMsaaView(textureData);
    colorAttachments.push(msaaView ? {
      view: msaaView,
      resolveTarget: getRenderTargetView(textureData),
      clearValue: clearColor2,
      loadOp: "clear",
      storeOp: "store"
    } : {
      view: getRenderTargetView(textureData),
      clearValue: clearColor2,
      loadOp,
      storeOp: "store"
    });
  }
  let depthAttachment;
  if (renderTarget._depthAttachment) {
    const depthTextureData = getTextureData(textures, renderTarget._depthAttachment._gpuTexture);
    if (depthTextureData) {
      depthAttachment = {
        view: getRenderTargetView(depthTextureData),
        depthClearValue: 1,
        depthLoadOp: loadOp,
        depthStoreOp: "store",
        ...stencilAttachmentOps(renderTarget._depthAttachment.format, params.autoClear, params)
      };
    }
  }
  return { colorAttachments, depthAttachment };
}
function resolveSwapchainAttachments(contexts, device, sc, format, clearColor2, params) {
  const ctx = getContext(contexts, device, sc.canvasTarget, format);
  const currentTexture = ctx.getCurrentTexture();
  if (!sc.depthTexture || sc.depthTexture.width !== currentTexture.width || sc.depthTexture.height !== currentTexture.height) {
    recreateSwapchainTextures(device, sc, format, currentTexture.width, currentTexture.height);
  }
  const swapchainView = currentTexture.createView();
  const loadOp = params.autoClear ? "clear" : "load";
  const colorAttachments = [];
  if (sc.samples > 1 && sc.msaaTextureView) {
    colorAttachments.push({
      view: sc.msaaTextureView,
      resolveTarget: swapchainView,
      clearValue: clearColor2,
      loadOp: "clear",
      storeOp: "discard"
    });
  } else {
    colorAttachments.push({
      view: swapchainView,
      clearValue: clearColor2,
      loadOp,
      storeOp: "store"
    });
  }
  return {
    colorAttachments,
    depthAttachment: {
      view: sc.depthTextureView,
      depthClearValue: 1,
      depthLoadOp: loadOp,
      depthStoreOp: "store",
      ...stencilAttachmentOps(sc.depthFormat, params.autoClear, params)
    }
  };
}
function resolveCubeAttachments(device, textures, renderTarget, clearColor2) {
  ensureRenderTargetTexturesAllocated(textures, device, renderTarget);
  const cubeData = getTextureData(textures, renderTarget.texture._gpuTexture);
  if (!cubeData) {
    throw new Error("[WebGPURenderer] Cube render target texture not found in cache");
  }
  const colorAttachments = [
    {
      view: cubeData.texture.createView({
        dimension: "2d",
        baseArrayLayer: renderTarget.activeFace,
        arrayLayerCount: 1,
        baseMipLevel: renderTarget.activeMipmapLevel,
        mipLevelCount: 1
      }),
      clearValue: clearColor2,
      loadOp: "clear",
      storeOp: "store"
    }
  ];
  let depthAttachment;
  if (renderTarget._depthAttachment) {
    const depthData = getTextureData(textures, renderTarget._depthAttachment._gpuTexture);
    if (depthData) {
      depthAttachment = {
        view: getRenderTargetView(depthData),
        depthClearValue: 1,
        depthLoadOp: "clear",
        depthStoreOp: "store",
        ...stencilAttachmentOps(renderTarget._depthAttachment.format, true, {
          autoClearStencil: true,
          clearStencilValue: 0
        })
      };
    }
  }
  return { colorAttachments, depthAttachment };
}
function resolveAttachments(contexts, device, textures, sc, format, params) {
  const { renderTarget, clearColor: clearColor2 } = params;
  if (renderTarget?.isCubeRenderTarget) {
    return resolveCubeAttachments(device, textures, renderTarget, clearColor2);
  }
  if (renderTarget)
    return resolveRenderTargetAttachments(device, textures, renderTarget, clearColor2, params);
  return resolveSwapchainAttachments(contexts, device, sc, format, clearColor2, params);
}
function clear(contexts, device, textures, sc, format, params, color2, depth, stencil) {
  const { colorAttachments, depthAttachment } = resolveAttachments(contexts, device, textures, sc, format, params);
  for (const a of colorAttachments)
    a.loadOp = color2 ? "clear" : "load";
  if (depthAttachment) {
    depthAttachment.depthLoadOp = depth ? "clear" : "load";
    if (depthAttachment.stencilLoadOp !== void 0)
      depthAttachment.stencilLoadOp = stencil ? "clear" : "load";
  }
  const encoder = device.createCommandEncoder();
  encoder.beginRenderPass({ label: "clear", colorAttachments, depthStencilAttachment: depthAttachment }).end();
  device.queue.submit([encoder.finish()]);
}
function executeRenderPass(contexts, device, bindings, geometries, buffers, textures, renderObjectGpu, sc, format, encoder, nodes, passCtx, prepared, params, inspector) {
  const { colorAttachments, depthAttachment } = resolveAttachments(contexts, device, textures, sc, format, params);
  draw(device, bindings, geometries, buffers, textures, renderObjectGpu, encoder, nodes, passCtx, prepared, colorAttachments, depthAttachment, params.passId, inspector);
}
function draw(device, bindings, geometries, buffers, textures, renderObjectGpu, encoder, nodes, passCtx, preparedObjects, colorAttachments, depthAttachment, passId, inspector) {
  const timestampWrites = inspector ? inspector.getTimestampWrites(passId) : void 0;
  const gpuPass = encoder.beginRenderPass({
    label: passId,
    colorAttachments,
    depthStencilAttachment: depthAttachment,
    timestampWrites
  });
  if (passCtx.viewport) {
    const v = passCtx.viewportValue;
    gpuPass.setViewport(v.x, v.y, v.width, v.height, v.minDepth, v.maxDepth);
  }
  if (passCtx.scissor) {
    const s = passCtx.scissorValue;
    gpuPass.setScissorRect(s.x, s.y, s.width, s.height);
  }
  const currentSets = {
    bindingGroups: [],
    attributes: [],
    index: null,
    pipeline: null,
    stencilRef: null
  };
  if (inspector)
    inspector.perf.start("drawCalls");
  for (const { renderObject, item } of preparedObjects) {
    const mesh = item.mesh;
    const material = item.material;
    const geometry = item.geometry;
    const nodeState = renderObject.nodeBuilderState;
    if (mesh.count === 0 && mesh.draws === void 0)
      continue;
    const frame2 = nodes.nodeFrame;
    frame2.object = mesh;
    frame2.material = material;
    frame2.camera = renderObject.camera;
    frame2.scene = renderObject.scene;
    updateForRender$1(nodes, renderObject);
    if (inspector)
      inspector.perf.start("updateForRender");
    updateRenderObject(bindings, geometries, device, buffers, textures, renderObjectGpu, renderObject, frame2);
    if (inspector)
      inspector.perf.end("updateForRender");
    const gpu = getRenderObjectGpu(renderObjectGpu, renderObject);
    if (gpu.pipeline !== currentSets.pipeline) {
      passSetPipeline(gpuPass, inspector, gpu.pipeline, mesh.name || material.constructor.name);
      currentSets.pipeline = gpu.pipeline;
    }
    if (passCtx.stencil && material.stencilTest && currentSets.stencilRef !== material.stencilRef) {
      gpuPass.setStencilReference(material.stencilRef);
      currentSets.stencilRef = material.stencilRef;
    }
    const bindGroups = gpu.bindGroups;
    const logicalBindGroups = renderObject._bindings;
    if (bindGroups && logicalBindGroups) {
      for (let i = 0; i < bindGroups.length; i++) {
        const bindGroupId = logicalBindGroups[i]?.id ?? -1;
        if (currentSets.bindingGroups[i] !== bindGroupId) {
          passSetBindGroup(gpuPass, inspector, i, bindGroups[i], mesh.name || "");
          currentSets.bindingGroups[i] = bindGroupId;
        }
      }
    }
    let slot = 0;
    for (const group of nodeState.vertexBufferGroups) {
      let gpuBuf;
      if (group.name !== null) {
        const bufAttr = geometry.buffers.get(group.name);
        if (!bufAttr) {
          slot++;
          continue;
        }
        gpuBuf = ensureUploaded(buffers, device, bufAttr);
      } else {
        const gpuBuffer = group.buffer;
        if (!gpuBuffer) {
          throw new Error(`[gpucat] VertexBufferGroup has no buffer`);
        }
        const arr = gpuBuffer.array;
        if (!arr) {
          throw new Error(`[gpucat] VertexBufferGroup buffer array is null`);
        }
        gpuBuf = uploadRaw(buffers, device, gpuBuffer, arr, GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST).buffer;
      }
      if (currentSets.attributes[slot] !== gpuBuf) {
        passSetVertexBuffer(gpuPass, inspector, slot, gpuBuf);
        currentSets.attributes[slot] = gpuBuf;
      }
      slot++;
    }
    if (geometry.index) {
      const idxBuf = ensureUploaded(buffers, device, geometry.index);
      if (currentSets.index !== idxBuf) {
        passSetIndexBuffer(gpuPass, inspector, idxBuf, getIndexFormat(geometry.index.array));
        currentSets.index = idxBuf;
      }
      if (mesh.draws !== void 0) {
        for (const d2 of mesh.draws) {
          if (d2.instanceCount <= 0)
            continue;
          passDrawIndexed(gpuPass, inspector, d2.indexCount, d2.instanceCount, d2.firstIndex, d2.firstInstance, d2.baseVertex ?? 0);
        }
      } else if (geometry.indirect) {
        const indirect = geometry.indirect;
        const indBuf = ensureUploaded(buffers, device, indirect);
        const byteStride = indirect.itemSize * 4;
        const baseOffset = geometry.indirectOffset;
        const drawCount = geometry.indirectDrawCount ?? indirect.count;
        for (let d2 = 0; d2 < drawCount; d2++) {
          passDrawIndexedIndirect(gpuPass, inspector, indBuf, baseOffset + d2 * byteStride);
        }
      } else {
        const indexCount = Math.min(geometry.drawRange.count, geometry.index.array.length);
        passDrawIndexed(gpuPass, inspector, indexCount, mesh.count, geometry.drawRange.start);
      }
    } else {
      if (mesh.draws !== void 0) {
        for (const d2 of mesh.draws) {
          if (d2.instanceCount <= 0)
            continue;
          passDraw(gpuPass, inspector, d2.vertexCount, d2.instanceCount, d2.firstVertex, d2.firstInstance);
        }
      } else if (geometry.indirect) {
        const indirect = geometry.indirect;
        const indBuf = ensureUploaded(buffers, device, indirect);
        const byteStride = indirect.itemSize * 4;
        const baseOffset = geometry.indirectOffset;
        const drawCount = geometry.indirectDrawCount ?? indirect.count;
        for (let d2 = 0; d2 < drawCount; d2++) {
          passDrawIndirect(gpuPass, inspector, indBuf, baseOffset + d2 * byteStride);
        }
      } else {
        passDraw(gpuPass, inspector, geometry.drawRange.count, mesh.count, geometry.drawRange.start);
      }
    }
    if (inspector)
      inspector.perf.start("updateAfter");
    updateAfter(nodes, renderObject);
    if (inspector)
      inspector.perf.end("updateAfter");
  }
  if (inspector)
    inspector.perf.end("drawCalls");
  gpuPass.end();
  if (inspector)
    inspector.finishRender(passId, nodes.nodeFrame.frameId);
}
function disposeDevice(contexts, device, deviceProvided, textures, pipelines, bindGroupLayoutCache, sc) {
  if (sc.canvasTarget)
    releaseContext(contexts, sc.canvasTarget);
  sc.depthTexture?.destroy();
  sc.msaaTexture?.destroy();
  sc.depthTexture = null;
  sc.depthTextureView = null;
  sc.msaaTexture = null;
  sc.msaaTextureView = null;
  for (const tex of textures.defaultTextures.values()) {
    tex.destroy();
  }
  textures.defaultTextures.clear();
  textures.samplerCache.clear();
  if (textures.mipmapState) {
    disposeMipmapState(textures.mipmapState);
    textures.mipmapState = null;
  }
  pipelines.renderPipelines.clear();
  pipelines.computePipelines.clear();
  bindGroupLayoutCache.cache.clear();
  if (!deviceProvided && device) {
    device.destroy();
  }
}
function passSetPipeline(pass2, inspector, pipeline, label) {
  pass2.setPipeline(pipeline);
  if (inspector)
    inspector.setPipeline(label);
}
function passSetBindGroup(pass2, inspector, index2, bindGroup, label) {
  pass2.setBindGroup(index2, bindGroup);
  if (inspector)
    inspector.setBindGroup(index2, label);
}
function passSetVertexBuffer(pass2, inspector, slot, buffer) {
  pass2.setVertexBuffer(slot, buffer);
  if (inspector)
    inspector.setVertexBuffer(slot);
}
function passSetIndexBuffer(pass2, inspector, buffer, format) {
  pass2.setIndexBuffer(buffer, format);
  if (inspector)
    inspector.setIndexBuffer();
}
function passDraw(pass2, inspector, vertexCount, instanceCount, firstVertex, firstInstance = 0) {
  pass2.draw(vertexCount, instanceCount, firstVertex, firstInstance);
  if (inspector)
    inspector.draw(vertexCount, instanceCount);
}
function passDrawIndexed(pass2, inspector, indexCount, instanceCount, firstIndex, firstInstance = 0, baseVertex = 0) {
  pass2.drawIndexed(indexCount, instanceCount, firstIndex, baseVertex, firstInstance);
  if (inspector)
    inspector.drawIndexed(indexCount, instanceCount);
}
function passDrawIndirect(pass2, inspector, indirectBuffer, indirectOffset) {
  pass2.drawIndirect(indirectBuffer, indirectOffset);
  if (inspector)
    inspector.drawIndirect();
}
function passDrawIndexedIndirect(pass2, inspector, indirectBuffer, indirectOffset) {
  pass2.drawIndexedIndirect(indirectBuffer, indirectOffset);
  if (inspector)
    inspector.drawIndexedIndirect();
}
var WebGPURenderer = class {
  /** Which graphics backend this renderer drives. Runtime discriminant for feature-detection. */
  backend = "webgpu";
  /** Whether the renderer has been initialized (adapter/device/context created) or not. @internal */
  _initialized = false;
  /** Indicates whether the device has been lost or not. When this is set to `true`, rendering isn't possible anymore. @internal */
  _isDeviceLost = false;
  /** @internal */
  _inspector = null;
  /**
   * Inspector. `null` means no inspector is attached, hot path pays zero cost.
   * Assigning (`renderer.inspector = new Inspector()`) attaches it, and so does
   * `setInspector(...)`; both are equivalent. Assigning `null` detaches and
   * disposes the old one. Ordering relative to `renderer.init()` does not matter.
   */
  get inspector() {
    return this._inspector;
  }
  set inspector(next2) {
    this.setInspector(next2);
  }
  /**
   * Install or remove the inspector. Equivalent to assigning `renderer.inspector`.
   * Safe to call at any time, including before `renderer.init()`. Passing `null`
   * triggers the old inspector's detach path (releases GPU resources, removes DOM,
   * drops listeners).
   */
  setInspector(next2) {
    if (this._inspector === next2)
      return;
    this._inspector?.setRenderer(null);
    this._inspector = next2;
    next2?.setRenderer(this);
  }
  /** The canvas for the current target — an `OffscreenCanvas` in worker/headless mode. */
  get canvas() {
    return canvas(this);
  }
  /**
   * The canvas as a DOM element, for insertion into the page
   * (`document.body.appendChild(renderer.domElement)`). Throws if the target is an `OffscreenCanvas`
   * (worker/headless) — use {@link canvas} there.
   */
  get domElement() {
    return domElement(this);
  }
  // WebGPU device state — owned directly as fields (previously the backend
  // factory's closure). Device handles are assigned in init(); caches are
  // created in the constructor and immutable thereafter.
  /** The WebGPU GPU device in use. Assigned in `init()`. @internal */
  device = null;
  /** The WebGPU adapter in use. Assigned in `init()`. @internal */
  adapter = null;
  /** The primary color/attachment format of the swapchain. Assigned in `init()`. @internal */
  format = null;
  /** @internal */
  buffers;
  /** @internal */
  textures;
  /** @internal */
  pipelines;
  /** @internal */
  bindings;
  /** Per-draw WebGPU device payload (pipeline, bind groups, buffers) side table. @internal */
  renderObjectGpu;
  /** @internal */
  geometries;
  /** Value-keyed bind group layout cache, shared by pipelines + bindings. @internal */
  bindGroupLayoutCache;
  /** WebGPU canvas contexts, one per canvas target. Acquired lazily and configured against the current device. @internal */
  canvasContexts = /* @__PURE__ */ new WeakMap();
  /** Swapchain attachment inputs (canvas target, samples, depth/msaa textures). @internal */
  swapchain;
  /** True when the device was handed in pre-created — dispose() must NOT destroy it. @internal */
  _deviceProvided;
  /**
   * Command encoder for the current top-level render frame. `render()` creates it at depth 1 and
   * nested renders (a PassNode rendering to a texture during updateBefore) reuse it, so one frame
   * lands in a single command buffer. Null between frames. @internal
   */
  _currentEncoder = null;
  /** WebGPU device/adapter/format/swapchain construction options, captured for init(). @internal */
  _opts;
  /** MSAA sample count (0 or 1 = no MSAA). */
  samples;
  /** Whether the swapchain depth buffer has a stencil aspect. Derived from the resolved `depthFormat`/`stencil`. */
  stencil;
  /**
   * A callback function that is executed when a device loss occurs.
   * @example
   * renderer.onDeviceLost = (info) => {
   *     console.error('GPU device lost:', info.message);
   *     // Optionally: show error UI, attempt recovery, etc.
   * };
   */
  onDeviceLost = null;
  /** @internal */
  _renderContexts;
  /** @internal */
  _computeContext;
  /** @internal */
  _nodes;
  /** @internal */
  _renderObjects;
  /** @internal */
  _renderLists;
  /** Render call depth for nested render support. 0 = top-level render. @internal */
  _renderCallDepth = 0;
  /** clear color for the final swapchain composite pass. defaults to opaque black. */
  clearColor = [0, 0, 0, 1];
  /** when false, render() preserves the attachment's existing contents (loadOp:'load') instead of
   *  clearing to clearColor. Set false (after an initial clear()) to composite several
   *  viewport/scissor views into ONE canvas — a grid of independent 3D views. */
  autoClear = true;
  /** When true (and autoClear is true), the stencil buffer is cleared to clearStencilValue each render. */
  autoClearStencil = true;
  /** Value the stencil buffer is cleared to (0-255). Default 0. */
  clearStencilValue = 0;
  // Swapchain viewport/scissor as Vec4 [x, y, width, height] in LOGICAL (CSS) pixels;
  // resolveViewportScissor converts them to physical pixels (× canvas pixelRatio) per render.
  // null = full frame. Persist until changed. The viewport depth range is kept separately.
  /** @internal */
  _viewport = null;
  /** @internal */
  _scissor = null;
  /** @internal */
  _scissorTest = false;
  /** @internal */
  _viewportMinDepth = 0;
  /** @internal */
  _viewportMaxDepth = 1;
  /** current MRT configuration. when set, materials using mrt() nodes write to multiple color attachments. */
  mrt = null;
  /** current render target. when set, render() renders to this target instead of the swapchain. */
  renderTarget = null;
  /** when set, all meshes in the scene render with this material instead of their own. */
  overrideMaterial = null;
  /** @internal current canvas target. the inspector viewer swaps this for preview renders. null in headless mode. */
  _canvasTarget = null;
  /** swap the active canvas target (used by inspector viewer for preview renders). */
  setCanvasTarget(canvasTarget) {
    this._canvasTarget = canvasTarget;
    this.swapchain.canvasTarget = canvasTarget;
    return this;
  }
  getCanvasTarget() {
    return this._canvasTarget;
  }
  constructor(opts = {}) {
    this._opts = opts;
    let samples = 0;
    if (opts.samples !== void 0) {
      samples = opts.samples <= 1 ? 0 : opts.samples;
    } else if (opts.antialias) {
      samples = 4;
    }
    this.samples = samples;
    const swapchainDepthFormat = opts.depthFormat ?? (opts.stencil ? DEPTH_STENCIL_FORMAT : DEPTH_FORMAT);
    this.stencil = formatHasStencil(swapchainDepthFormat);
    this.buffers = createBufferCache();
    this.textures = createTextureCache();
    this.bindGroupLayoutCache = createBindGroupLayoutCache();
    this.pipelines = createPipelinesState(this.bindGroupLayoutCache);
    this.bindings = createBindingsState(this.bindGroupLayoutCache);
    this.geometries = createGeometriesState();
    this.renderObjectGpu = createRenderObjectGpuCache();
    this.swapchain = createSwapchainState(samples, swapchainDepthFormat);
    this._deviceProvided = opts.device !== void 0;
    if (opts.headless) {
      if (!opts.device) {
        throw new Error("[WebGPURenderer] headless mode requires a pre-created `device`.");
      }
    } else {
      const canvas3 = opts.canvas ?? document.createElement("canvas");
      if (!opts.canvas) {
        canvas3.style.display = "block";
      }
      this._canvasTarget = new CanvasTarget(canvas3, { alphaMode: opts.alpha ? "premultiplied" : "opaque" });
      this._canvasTarget.isDefaultCanvasTarget = true;
      if (opts.pixelRatio !== void 0)
        this._canvasTarget.setPixelRatio(opts.pixelRatio);
    }
    this._renderContexts = createRenderContextsState();
    this._computeContext = createComputeContext();
    this._nodes = createNodeManagerState();
    this._renderLists = createRenderListsState();
    this._renderObjects = createRenderObjectsState();
  }
  /**
   * Get (or lazily create + configure) the WebGPU canvas context for a canvas target. Used by the
   * inspector's preview renders.
   */
  getContext(canvasTarget, format, alphaMode) {
    return getContext(this.canvasContexts, this.device, canvasTarget, format, alphaMode);
  }
  /**
   * Initialise the WebGPU adapter, device, and canvas context.
   * Must be called (and awaited) before the first call to pipeline.render().
   *
   * @throws if WebGPU is not available or no suitable adapter is found.
   */
  async init() {
    if (this._initialized)
      return this;
    const width = this._canvasTarget ? this.canvas.width || 1 : 1;
    const height = this._canvasTarget ? this.canvas.height || 1 : 1;
    await this._initDevice(this._canvasTarget, width, height);
    this._initialized = true;
    return this;
  }
  /**
   * Bring up the WebGPU device and swapchain. Uses the pre-created device when one was supplied,
   * otherwise requests an adapter/device (enabling every supported feature), wires the device-lost
   * handler, and resolves the preferred canvas format + configures the canvas context. Finally
   * publishes the swapchain formats to the pipelines layer and allocates the depth/msaa textures
   * (skipped in headless mode, where there is no canvas target).
   * @internal
   */
  async _initDevice(canvasTarget, width, height) {
    const opts = this._opts;
    if (opts.device) {
      this.device = opts.device;
      this.adapter = opts.adapter;
      this.format = opts.format ?? "bgra8unorm";
    } else {
      if (!navigator.gpu) {
        throw new Error("[WebGPURenderer] WebGPU is not supported in this environment.");
      }
      const adapterOptions = opts.powerPreference !== void 0 ? { ...opts.adapterOptions, powerPreference: opts.powerPreference } : opts.adapterOptions;
      const requestedAdapter = await navigator.gpu.requestAdapter(adapterOptions);
      if (!requestedAdapter) {
        throw new Error("[WebGPURenderer] No WebGPU adapter found. Is WebGPU enabled?");
      }
      this.adapter = requestedAdapter;
      const requiredFeatures = Object.values(GPUFeatureName).filter((f) => this.adapter.features.has(f));
      const callerFeatures = opts.deviceDescriptor?.requiredFeatures ?? [];
      const mergedFeatures = [.../* @__PURE__ */ new Set([...requiredFeatures, ...callerFeatures])];
      const deviceDescriptor = {
        ...opts.deviceDescriptor,
        requiredFeatures: mergedFeatures
      };
      this.device = await this.adapter.requestDevice(deviceDescriptor);
      this.device.lost.then((info) => {
        if (info.reason === "destroyed")
          return;
        handleDeviceLost(this, {
          api: "WebGPU",
          message: info.message || "Unknown reason",
          reason: info.reason || null,
          originalEvent: info
        });
      });
      this.format = opts.format ?? navigator.gpu.getPreferredCanvasFormat();
      if (canvasTarget)
        getContext(this.canvasContexts, this.device, canvasTarget, this.format);
    }
    this.pipelines.canvasFormat = this.format;
    this.pipelines.canvasDepthFormat = this.swapchain.depthFormat;
    this.swapchain.canvasTarget = canvasTarget;
    if (canvasTarget) {
      recreateSwapchainTextures(this.device, this.swapchain, this.format, width, height);
    }
  }
  /** Resize the swapchain to the given physical-pixel size, recreating depth/msaa if the size changed. @internal */
  _resize(width, height) {
    if (!this.swapchain.canvasTarget)
      return;
    const depth = this.swapchain.depthTexture;
    if (depth && depth.width === width && depth.height === height)
      return;
    recreateSwapchainTextures(this.device, this.swapchain, this.format, width, height);
    reconfigureContext(this.canvasContexts, this.device, this.swapchain.canvasTarget, this.format);
  }
  /** set the device pixel ratio. call before setSize(). Throws in headless mode. */
  setPixelRatio(value) {
    setPixelRatio(this, value);
  }
  /** resize the canvas to logical pixel dimensions (physical = logical * pixelRatio). Throws in headless mode. */
  setSize(width, height, updateStyle = true) {
    if (!this._canvasTarget) {
      throw new Error("[WebGPURenderer] setSize is not available in headless mode. Resize the RenderTarget instead.");
    }
    this._canvasTarget.setSize(width, height, updateStyle);
    if (!this._initialized)
      return;
    const { width: pw, height: ph } = this._canvasTarget.getDrawingBufferSize();
    this._resize(pw, ph);
  }
  setViewport(x, y = 0, width = 0, height = 0, minDepth = 0, maxDepth = 1) {
    setViewport(this, x, y, width, height, minDepth, maxDepth);
  }
  /** The current viewport as a `Vec4` [x, y, width, height] in logical px (full frame if none set). */
  getViewport() {
    return getViewport(this);
  }
  setScissor(x, y = 0, width = 0, height = 0) {
    setScissor(this, x, y, width, height);
  }
  /** The current scissor rect as a `Vec4` [x, y, width, height] in logical px (full frame if none set). */
  getScissor() {
    return getScissor(this);
  }
  /** Enable or disable the scissor test. When on, draw calls are clipped to the setScissor rect. */
  setScissorTest(enable) {
    setScissorTest(this, enable);
  }
  getScissorTest() {
    return this._scissorTest;
  }
  /**
   * Manually clear the current framebuffer (color and/or depth) to clearColor, ignoring
   * autoClear and viewport/scissor. Pair with autoClear=false to clear once, then render() a
   * series of viewport/scissor views on top. `stencil` only takes effect on a stencil-capable
   * attachment (see the renderer `stencil` option / a target's `stencilBuffer`).
   */
  clear(color2 = true, depth = true, stencil = false) {
    if (this._isDeviceLost || !this._initialized)
      return;
    if (!this.renderTarget) {
      if (!this._canvasTarget)
        return;
      if (this.canvas.width === 0 || this.canvas.height === 0)
        return;
    }
    const [cr, cg, cb, ca] = this.clearColor;
    clear(this.canvasContexts, this.device, this.textures, this.swapchain, this.format, {
      renderTarget: this.renderTarget,
      clearColor: { r: cr, g: cg, b: cb, a: ca },
      autoClear: true,
      autoClearStencil: this.autoClearStencil,
      clearStencilValue: this.clearStencilValue,
      swapchainStencil: this.stencil
    }, color2, depth, stencil);
  }
  /**
   * Check if a GPU feature is available on the current device.
   *
   * @example
   * ```ts
   * if (renderer.hasFeature('shader-f16')) {
   *     // Can use f16, vec2h, vec3h, vec4h, mat*h types
   * }
   * ```
   */
  hasFeature(feature) {
    return this.device?.features?.has(feature) ?? false;
  }
  /**
   * Pre-compile render pipelines and pre-upload GPU resources for a scene.
   * Optional, resources are created on-demand during the first render if not pre-warmed.
   */
  async compile(scene2, camera2, samples) {
    if (!this._initialized) {
      throw new Error("[WebGPURenderer] compile() called before init(). Await renderer.init() first.");
    }
    const resolvedSamples = samples ?? this.samples;
    const renderList = collectRenderList(this._renderLists, scene2, camera2);
    const allItems = [...renderList.opaque, ...renderList.transparent];
    if (allItems.length === 0)
      return;
    const compileContext = getRenderContext(this._renderContexts, null, null, 0);
    compileContext.sampleCount = resolvedSamples;
    compileContext.width = frameWidth(this);
    compileContext.height = frameHeight(this);
    const width = compileContext.width;
    const height = compileContext.height;
    const initPromises = [];
    for (const item of allItems) {
      if (!item.mesh || !item.material || !item.geometry)
        continue;
      const renderObject = getRenderObject(this._renderObjects, item.mesh, item.material, scene2, camera2, compileContext, "compile");
      const pipelinePromises = [];
      compileRenderObject(this.device, this.geometries, this.bindings, this.pipelines, this.buffers, this.renderObjectGpu, this._nodes, renderObject, pipelinePromises);
      initPromises.push(...pipelinePromises);
    }
    await Promise.all(initPromises);
    for (const item of allItems) {
      if (!item.mesh || !item.material || !item.geometry)
        continue;
      const mesh = item.mesh;
      const geometry = item.geometry;
      const renderObject = getRenderObject(this._renderObjects, mesh, item.material, scene2, camera2, compileContext, "compile");
      const preWarmFrame = this._nodes.nodeFrame;
      preWarmFrame.renderer = this;
      preWarmFrame.camera = camera2;
      preWarmFrame.object = renderObject.mesh;
      preWarmFrame.scene = renderObject.scene;
      preWarmFrame.material = renderObject.material;
      preWarmFrame.width = width;
      preWarmFrame.height = height;
      uploadRenderObjectResources(this.device, this.bindings, this.geometries, this.buffers, this.textures, this.renderObjectGpu, renderObject, geometry, preWarmFrame);
      await yieldToMain();
    }
  }
  /**
   * Pre-compile a compute pipeline before the render loop starts.
   * This is optional, pipelines are compiled on-demand during the first
   * dispatch if not pre-warmed.
   *
   * @param computeNode The ComputeNode to pre-compile.
   * @throws if the renderer has not been initialised yet.
   */
  async compileCompute(computeNode) {
    if (!this._initialized) {
      throw new Error("[WebGPURenderer] compileCompute() called before init(). Await renderer.init() first.");
    }
    const promises = [];
    compileComputePipeline(this.device, this.pipelines, this._nodes, computeNode, this._computeContext, promises);
    await Promise.all(promises);
  }
  /** save the current renderer state into a plain object and return it */
  saveRendererState() {
    return {
      renderTarget: this.renderTarget,
      mrt: this.mrt,
      clearColor: [...this.clearColor],
      overrideMaterial: this.overrideMaterial
    };
  }
  /** restore renderer state previously saved with `saveRendererState()` */
  restoreRendererState(state) {
    this.renderTarget = state.renderTarget;
    this.mrt = state.mrt;
    this.clearColor = state.clearColor;
    this.overrideMaterial = state.overrideMaterial;
  }
  /**
   * Encode and submit a batch of compute dispatches. Must be called **inside** a
   * `requestAnimationFrame` callback, before `renderPipeline.render()`, so the
   * compute work is submitted alongside the render pass.
   *
   * All entries share a single command encoder and a single `queue.submit()`,
   * minimizing CPU round-trip overhead. Each entry gets its own compute pass
   * so per-node inspector hooks (timestamps, perf) still work.
   *
   * Each entry supplies `dispatch: [x, y, z]` (CPU-side counts) or
   * `indirect: gpuBuffer` (GPU-side counts). Optional `buffers` overrides named
   * storage refs without recompiling the pipeline.
   *
   * ```ts
   * renderer.compute([
   *     { node: updateParticles, dispatch: [Math.ceil(N / 64), 1, 1] },
   * ]);
   *
   * renderer.compute([
   *     { node: cull,  dispatch: [n, 1, 1], buffers: { visible: bufA } },
   *     { node: build, indirect: indirectBuf },
   * ]);
   * ```
   *
   * @throws if the renderer has not been initialised.
   */
  compute(entries) {
    if (this._isDeviceLost)
      return;
    if (!this._initialized) {
      throw new Error("[WebGPURenderer] compute() called before init(). Await renderer.init() first.");
    }
    if (entries.length === 0)
      return;
    const frame2 = this._nodes.nodeFrame;
    const inspector = this.inspector;
    if (this._renderCallDepth === 0) {
      frame2.frameId++;
      if (inspector)
        inspector.begin(frame2.frameId);
    }
    this._renderCallDepth++;
    frame2.renderer = this;
    frame2.width = frameWidth(this);
    frame2.height = frameHeight(this);
    if (inspector)
      inspector.perf.start("compute");
    dispatchCompute(this.device, this.bindings, this.buffers, this.textures, this.pipelines, this._nodes, this._computeContext, entries, inspector);
    if (inspector)
      inspector.perf.end("compute");
    this._renderCallDepth--;
    if (this._renderCallDepth === 0 && inspector)
      inspector.finish(frame2.frameId);
  }
  /**
   * Render a scene from a camera's perspective.
   * Renders to `this.renderTarget` if set, otherwise to the swapchain.
   */
  render(scene2, camera2, passId = "render") {
    if (this._isDeviceLost)
      return;
    if (!this._initialized) {
      throw new Error("[WebGPURenderer] render() called before init(). Await renderer.init() first.");
    }
    if (!this.renderTarget) {
      if (!this._canvasTarget) {
        throw new Error("[WebGPURenderer] render() in headless mode requires renderer.renderTarget to be set.");
      }
      if (this.canvas.width === 0 || this.canvas.height === 0)
        return;
    }
    if (camera2.coordinateSystem !== CoordinateSystem.WEBGPU) {
      camera2.coordinateSystem = CoordinateSystem.WEBGPU;
      camera2.updateProjectionMatrix();
    }
    const frame2 = this._nodes.nodeFrame;
    const inspector = this.inspector;
    if (this._renderCallDepth === 0) {
      frame2.frameId++;
      if (inspector)
        inspector.begin(frame2.frameId);
    }
    this._renderCallDepth++;
    const previousRenderId = frame2.beginRender();
    if (inspector)
      inspector.perf.start("render");
    const renderTarget = this.renderTarget;
    const mrt = this.mrt;
    if (mrt && renderTarget) {
      mrt.resolveOutputs((name) => renderTarget.getTextureIndex(name));
    }
    const isTopLevel = this._renderCallDepth === 1;
    if (isTopLevel)
      this._currentEncoder = this.device.createCommandEncoder();
    const samples = renderTarget?.samples ?? this.samples;
    const primaryColorFormat = renderTarget?.textures[0]?.format ?? this.format;
    const width = renderTarget ? renderTarget.width : this.canvas.width || 1;
    const height = renderTarget ? renderTarget.height : this.canvas.height || 1;
    const [cr, cg, cb, ca] = this.clearColor;
    if (inspector) {
      inspector.beginRenderScene(passId, scene2, samples, primaryColorFormat, frame2.frameId);
      inspector.beginRender(passId, frame2.frameId);
    }
    frame2.renderer = this;
    frame2.camera = camera2;
    frame2.scene = scene2;
    frame2.width = width;
    frame2.height = height;
    incrementCallId(this.geometries);
    const passCtx = getRenderContext(this._renderContexts, renderTarget, mrt, 0);
    passCtx.sampleCount = samples;
    passCtx.width = width;
    passCtx.height = height;
    passCtx.camera = camera2;
    passCtx.clearColorValue = { r: cr, g: cg, b: cb, a: ca };
    if (!renderTarget)
      passCtx.stencil = this.stencil;
    resolveViewportScissor(this, passCtx);
    if (!renderTarget)
      this._resize(width, height);
    this.device.pushErrorScope("validation");
    const preparedObjects = prepareRenderObjects(this, scene2, camera2, passCtx, passId, this.overrideMaterial, (nodes, renderObject) => prepareRenderObject(this.device, this.geometries, this.bindings, this.pipelines, this.buffers, this.renderObjectGpu, nodes, renderObject));
    const passParams = {
      renderTarget,
      clearColor: { r: cr, g: cg, b: cb, a: ca },
      autoClear: this.autoClear,
      autoClearStencil: this.autoClearStencil,
      clearStencilValue: this.clearStencilValue,
      swapchainStencil: this.stencil,
      passId
    };
    executeRenderPass(this.canvasContexts, this.device, this.bindings, this.geometries, this.buffers, this.textures, this.renderObjectGpu, this.swapchain, this.format, this._currentEncoder, this._nodes, passCtx, preparedObjects, passParams, inspector);
    if (isTopLevel) {
      this.device.queue.submit([this._currentEncoder.finish()]);
      this._currentEncoder = null;
      if (renderTarget) {
        for (const tex of renderTarget.textures) {
          if (tex.generateMipmaps)
            generateTextureMipmaps(this.textures, this.device, tex._gpuTexture);
        }
      }
    }
    this.device.popErrorScope().then((err) => {
      const msg = err ? err.message : null;
      if (msg)
        console.error("[WebGPU render validation error]", msg);
    });
    if (inspector)
      inspector.perf.end("render");
    this._renderCallDepth--;
    if (this._renderCallDepth > 0) {
      frame2.endRender(previousRenderId);
    } else if (inspector) {
      inspector.finish(frame2.frameId);
    }
  }
  /**
   * Dispose the renderer and release all GPU resources.
   *
   * Destroys all cached GPU buffers, textures, pipelines, and the device
   * itself (unless a pre-created device was provided). After calling dispose(),
   * the renderer cannot be used again.
   */
  dispose() {
    this._renderObjects.renderObjects.clear();
    this._renderObjects.passCaches.clear();
    this._renderContexts.contexts.clear();
    this._nodes.computeStates.clear();
    disposeDevice(this.canvasContexts, this.device, this._deviceProvided, this.textures, this.pipelines, this.bindGroupLayoutCache, this.swapchain);
    if (this._canvasTarget)
      this._canvasTarget.dispose();
    this._initialized = false;
    this._isDeviceLost = true;
  }
};
var Scene = class extends Object3D {
  constructor() {
    super();
    this.name = "Scene";
  }
};

// src/core/scalar.ts
var EPSILON2 = 1e-6;
function round2(a) {
  return Math.sign(a) * Math.round(Math.abs(a));
}

// src/core/angle.ts
var TAU2 = Math.PI * 2;
var DEGREES_TO_RADIANS = Math.PI / 180;
var RADIANS_TO_DEGREES = 180 / Math.PI;
function wrapAngle2(a) {
  const wrapped = a - TAU2 * Math.floor((a + Math.PI) / TAU2);
  if (wrapped >= Math.PI || wrapped <= -Math.PI) return a >= -Math.PI && a < Math.PI ? a : -Math.PI;
  return wrapped;
}
function deltaAngle(current, target) {
  return 0 - wrapAngle2(current - target);
}

// src/core/vec3.ts
var vec3_exports2 = {};
__export(vec3_exports2, {
  add: () => add,
  addScalar: () => addScalar,
  angle: () => angle2,
  bezier: () => bezier2,
  ceil: () => ceil2,
  clone: () => clone,
  copy: () => copy,
  create: () => create2,
  cross: () => cross2,
  dist: () => dist2,
  distance: () => distance2,
  div: () => div2,
  divide: () => divide2,
  dot: () => dot2,
  equals: () => equals2,
  exactEquals: () => exactEquals2,
  finite: () => finite2,
  floor: () => floor2,
  fromBuffer: () => fromBuffer2,
  fromValues: () => fromValues2,
  hermite: () => hermite2,
  inverse: () => inverse2,
  isScaleInsideOut: () => isScaleInsideOut2,
  lagrange: () => lagrange,
  len: () => len2,
  length: () => length2,
  lerp: () => lerp2,
  max: () => max2,
  min: () => min2,
  mul: () => mul2,
  multiply: () => multiply,
  negate: () => negate2,
  normalize: () => normalize2,
  perpendicular: () => perpendicular2,
  rotateTowards: () => rotateTowards,
  rotateX: () => rotateX2,
  rotateY: () => rotateY2,
  rotateZ: () => rotateZ2,
  round: () => round3,
  scale: () => scale2,
  scaleAndAdd: () => scaleAndAdd2,
  set: () => set2,
  setScalar: () => setScalar,
  signedAngle: () => signedAngle,
  slerp: () => slerp2,
  sqrDist: () => sqrDist2,
  sqrLen: () => sqrLen2,
  squaredDistance: () => squaredDistance2,
  squaredLength: () => squaredLength2,
  str: () => str2,
  sub: () => sub,
  subtract: () => subtract2,
  subtractScalar: () => subtractScalar2,
  toBuffer: () => toBuffer2,
  transformMat3: () => transformMat32,
  transformMat4: () => transformMat42,
  transformQuat: () => transformQuat2,
  zero: () => zero2
});
function create2() {
  return [0, 0, 0];
}
function clone(a) {
  return [a[0], a[1], a[2]];
}
function fromValues2(x, y, z) {
  return [x, y, z];
}
function length2(a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  return Math.sqrt(x * x + y * y + z * z);
}
function copy(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  return out;
}
function set2(out, x, y, z) {
  out[0] = x;
  out[1] = y;
  out[2] = z;
  return out;
}
function setScalar(out, s) {
  out[0] = s;
  out[1] = s;
  out[2] = s;
  return out;
}
function fromBuffer2(out, buffer, startIndex) {
  out[0] = buffer[startIndex];
  out[1] = buffer[startIndex + 1];
  out[2] = buffer[startIndex + 2];
  return out;
}
function toBuffer2(outBuffer, vec, startIndex) {
  outBuffer[startIndex] = vec[0];
  outBuffer[startIndex + 1] = vec[1];
  outBuffer[startIndex + 2] = vec[2];
  return outBuffer;
}
function add(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  return out;
}
function addScalar(out, a, b) {
  out[0] = a[0] + b;
  out[1] = a[1] + b;
  out[2] = a[2] + b;
  return out;
}
function subtract2(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  return out;
}
function subtractScalar2(out, a, b) {
  out[0] = a[0] - b;
  out[1] = a[1] - b;
  out[2] = a[2] - b;
  return out;
}
function multiply(out, a, b) {
  out[0] = a[0] * b[0];
  out[1] = a[1] * b[1];
  out[2] = a[2] * b[2];
  return out;
}
function divide2(out, a, b) {
  out[0] = a[0] / b[0];
  out[1] = a[1] / b[1];
  out[2] = a[2] / b[2];
  return out;
}
function ceil2(out, a) {
  out[0] = Math.ceil(a[0]);
  out[1] = Math.ceil(a[1]);
  out[2] = Math.ceil(a[2]);
  return out;
}
function floor2(out, a) {
  out[0] = Math.floor(a[0]);
  out[1] = Math.floor(a[1]);
  out[2] = Math.floor(a[2]);
  return out;
}
function min2(out, a, b) {
  out[0] = Math.min(a[0], b[0]);
  out[1] = Math.min(a[1], b[1]);
  out[2] = Math.min(a[2], b[2]);
  return out;
}
function max2(out, a, b) {
  out[0] = Math.max(a[0], b[0]);
  out[1] = Math.max(a[1], b[1]);
  out[2] = Math.max(a[2], b[2]);
  return out;
}
function round3(out, a) {
  out[0] = round2(a[0]);
  out[1] = round2(a[1]);
  out[2] = round2(a[2]);
  return out;
}
function scale2(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  return out;
}
function scaleAndAdd2(out, a, b, scale5) {
  out[0] = a[0] + b[0] * scale5;
  out[1] = a[1] + b[1] * scale5;
  out[2] = a[2] + b[2] * scale5;
  return out;
}
function distance2(a, b) {
  const x = b[0] - a[0];
  const y = b[1] - a[1];
  const z = b[2] - a[2];
  return Math.sqrt(x * x + y * y + z * z);
}
function squaredDistance2(a, b) {
  const x = b[0] - a[0];
  const y = b[1] - a[1];
  const z = b[2] - a[2];
  return x * x + y * y + z * z;
}
function squaredLength2(a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  return x * x + y * y + z * z;
}
function negate2(out, a) {
  out[0] = -a[0];
  out[1] = -a[1];
  out[2] = -a[2];
  return out;
}
function inverse2(out, a) {
  out[0] = 1 / a[0];
  out[1] = 1 / a[1];
  out[2] = 1 / a[2];
  return out;
}
function normalize2(out, a) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  let len3 = x * x + y * y + z * z;
  if (len3 > 0) {
    len3 = 1 / Math.sqrt(len3);
  }
  out[0] = a[0] * len3;
  out[1] = a[1] * len3;
  out[2] = a[2] * len3;
  return out;
}
function dot2(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross2(out, a, b) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const bx = b[0];
  const by = b[1];
  const bz = b[2];
  out[0] = ay * bz - az * by;
  out[1] = az * bx - ax * bz;
  out[2] = ax * by - ay * bx;
  return out;
}
function perpendicular2(out, a) {
  if (Math.abs(a[0]) > Math.abs(a[1])) {
    const len3 = Math.sqrt(a[0] * a[0] + a[2] * a[2]);
    const invLen = 1 / len3;
    out[0] = a[2] * invLen;
    out[1] = 0;
    out[2] = -a[0] * invLen;
  } else {
    const len3 = Math.sqrt(a[1] * a[1] + a[2] * a[2]);
    if (len3 === 0) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      return out;
    }
    const invLen = 1 / len3;
    out[0] = 0;
    out[1] = a[2] * invLen;
    out[2] = -a[1] * invLen;
  }
  return out;
}
function lerp2(out, a, b, t) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  out[0] = ax + t * (b[0] - ax);
  out[1] = ay + t * (b[1] - ay);
  out[2] = az + t * (b[2] - az);
  return out;
}
function lagrange(out, a, b, c, t) {
  const c0 = 2 * (t - 1) * (t - 0.5);
  const c1 = -4 * (t - 1) * t;
  const c2 = 2 * (t - 0.5) * t;
  out[0] = c0 * a[0] + c1 * b[0] + c2 * c[0];
  out[1] = c0 * a[1] + c1 * b[1] + c2 * c[1];
  out[2] = c0 * a[2] + c1 * b[2] + c2 * c[2];
  return out;
}
function slerp2(out, a, b, t) {
  const cosTotal = Math.min(Math.max(dot2(a, b), -1), 1);
  let ratioA;
  let ratioB;
  if (1 - cosTotal > EPSILON2) {
    const angle3 = Math.acos(cosTotal);
    const sinTotal = Math.sin(angle3);
    ratioA = Math.sin((1 - t) * angle3) / sinTotal;
    ratioB = Math.sin(t * angle3) / sinTotal;
  } else {
    ratioA = 1 - t;
    ratioB = t;
  }
  out[0] = ratioA * a[0] + ratioB * b[0];
  out[1] = ratioA * a[1] + ratioB * b[1];
  out[2] = ratioA * a[2] + ratioB * b[2];
  return out;
}
function hermite2(out, a, b, c, d2, t) {
  const factorTimes2 = t * t;
  const factor1 = factorTimes2 * (2 * t - 3) + 1;
  const factor2 = factorTimes2 * (t - 2) + t;
  const factor3 = factorTimes2 * (t - 1);
  const factor4 = factorTimes2 * (3 - 2 * t);
  out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d2[0] * factor4;
  out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d2[1] * factor4;
  out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d2[2] * factor4;
  return out;
}
function bezier2(out, a, b, c, d2, t) {
  const inverseFactor = 1 - t;
  const inverseFactorTimesTwo = inverseFactor * inverseFactor;
  const factorTimes2 = t * t;
  const factor1 = inverseFactorTimesTwo * inverseFactor;
  const factor2 = 3 * t * inverseFactorTimesTwo;
  const factor3 = 3 * factorTimes2 * inverseFactor;
  const factor4 = factorTimes2 * t;
  out[0] = a[0] * factor1 + b[0] * factor2 + c[0] * factor3 + d2[0] * factor4;
  out[1] = a[1] * factor1 + b[1] * factor2 + c[1] * factor3 + d2[1] * factor4;
  out[2] = a[2] * factor1 + b[2] * factor2 + c[2] * factor3 + d2[2] * factor4;
  return out;
}
function transformMat42(out, a, m) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  let w = m[3] * x + m[7] * y + m[11] * z + m[15];
  w = w || 1;
  out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
  out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
  out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
  return out;
}
function transformMat32(out, a, m) {
  const x = a[0];
  const y = a[1];
  const z = a[2];
  out[0] = x * m[0] + y * m[3] + z * m[6];
  out[1] = x * m[1] + y * m[4] + z * m[7];
  out[2] = x * m[2] + y * m[5] + z * m[8];
  return out;
}
function transformQuat2(out, a, q) {
  const qx = q[0];
  const qy = q[1];
  const qz = q[2];
  const qw = q[3];
  const x = a[0];
  const y = a[1];
  const z = a[2];
  let uvx = qy * z - qz * y;
  let uvy = qz * x - qx * z;
  let uvz = qx * y - qy * x;
  let uuvx = qy * uvz - qz * uvy;
  let uuvy = qz * uvx - qx * uvz;
  let uuvz = qx * uvy - qy * uvx;
  const w2 = qw * 2;
  uvx *= w2;
  uvy *= w2;
  uvz *= w2;
  uuvx *= 2;
  uuvy *= 2;
  uuvz *= 2;
  out[0] = x + uvx + uuvx;
  out[1] = y + uvy + uuvy;
  out[2] = z + uvz + uuvz;
  return out;
}
function rotateX2(out, a, b, rad) {
  const p1 = a[1] - b[1];
  const p2 = a[2] - b[2];
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  out[0] = a[0];
  out[1] = p1 * c - p2 * s + b[1];
  out[2] = p1 * s + p2 * c + b[2];
  return out;
}
function rotateY2(out, a, b, rad) {
  const p0 = a[0] - b[0];
  const p2 = a[2] - b[2];
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  out[0] = p2 * s + p0 * c + b[0];
  out[1] = a[1];
  out[2] = p2 * c - p0 * s + b[2];
  return out;
}
function rotateZ2(out, a, b, rad) {
  const p0 = a[0] - b[0];
  const p1 = a[1] - b[1];
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  out[0] = p0 * c - p1 * s + b[0];
  out[1] = p0 * s + p1 * c + b[1];
  out[2] = a[2];
  return out;
}
function angle2(a, b) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const bx = b[0];
  const by = b[1];
  const bz = b[2];
  const mag = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz));
  const cosine = mag && dot2(a, b) / mag;
  return Math.acos(Math.min(Math.max(cosine, -1), 1));
}
function signedAngle(a, b, axis) {
  const nx = axis[0];
  const ny = axis[1];
  const nz = axis[2];
  const ad = a[0] * nx + a[1] * ny + a[2] * nz;
  const ax = a[0] - nx * ad;
  const ay = a[1] - ny * ad;
  const az = a[2] - nz * ad;
  const bd = b[0] * nx + b[1] * ny + b[2] * nz;
  const bx = b[0] - nx * bd;
  const by = b[1] - ny * bd;
  const bz = b[2] - nz * bd;
  const cx = ay * bz - az * by;
  const cy = az * bx - ax * bz;
  const cz = ax * by - ay * bx;
  return Math.atan2(cx * nx + cy * ny + cz * nz, ax * bx + ay * by + az * bz);
}
var _rotateTowards_axis = [0, 0, 0];
function rotateTowards(out, from, to, maxAngle) {
  const fx = from[0];
  const fy = from[1];
  const fz = from[2];
  const tx = to[0];
  const ty = to[1];
  const tz = to[2];
  const cosine = Math.min(Math.max(fx * tx + fy * ty + fz * tz, -1), 1);
  const limit = maxAngle > 0 ? maxAngle : 0;
  if (Math.acos(cosine) <= limit) {
    out[0] = tx;
    out[1] = ty;
    out[2] = tz;
    return out;
  }
  let axisX = fy * tz - fz * ty;
  let axisY = fz * tx - fx * tz;
  let axisZ = fx * ty - fy * tx;
  const axisLength = Math.sqrt(axisX * axisX + axisY * axisY + axisZ * axisZ);
  if (axisLength < 1e-8) {
    perpendicular2(_rotateTowards_axis, from);
    axisX = _rotateTowards_axis[0];
    axisY = _rotateTowards_axis[1];
    axisZ = _rotateTowards_axis[2];
  } else {
    const inverseLength = 1 / axisLength;
    axisX *= inverseLength;
    axisY *= inverseLength;
    axisZ *= inverseLength;
  }
  const c = Math.cos(limit);
  const s = Math.sin(limit);
  const d2 = (axisX * fx + axisY * fy + axisZ * fz) * (1 - c);
  out[0] = fx * c + (axisY * fz - axisZ * fy) * s + axisX * d2;
  out[1] = fy * c + (axisZ * fx - axisX * fz) * s + axisY * d2;
  out[2] = fz * c + (axisX * fy - axisY * fx) * s + axisZ * d2;
  return out;
}
function zero2(out) {
  out[0] = 0;
  out[1] = 0;
  out[2] = 0;
  return out;
}
function str2(a) {
  return `vec3(${a[0]}, ${a[1]}, ${a[2]})`;
}
function exactEquals2(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}
function equals2(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  return Math.abs(a0 - b0) <= EPSILON2 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON2 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON2 * Math.max(1, Math.abs(a2), Math.abs(b2));
}
function finite2(a) {
  return Number.isFinite(a[0]) && Number.isFinite(a[1]) && Number.isFinite(a[2]);
}
function isScaleInsideOut2(scale5) {
  const mask = (scale5[0] < 0 ? 1 : 0) | (scale5[1] < 0 ? 2 : 0) | (scale5[2] < 0 ? 4 : 0);
  let count = 0;
  let m = mask;
  while (m) {
    count += m & 1;
    m >>= 1;
  }
  return (count & 1) !== 0;
}
var sub = subtract2;
var mul2 = multiply;
var div2 = divide2;
var dist2 = distance2;
var sqrDist2 = squaredDistance2;
var len2 = length2;
var sqrLen2 = squaredLength2;

// src/core/mat4.ts
var mat4_exports2 = {};
__export(mat4_exports2, {
  add: () => add2,
  adjoint: () => adjoint2,
  clone: () => clone2,
  copy: () => copy2,
  create: () => create3,
  crossProductMatrix: () => crossProductMatrix2,
  decompose: () => decompose2,
  determinant: () => determinant2,
  equals: () => equals3,
  exactEquals: () => exactEquals3,
  frob: () => frob2,
  fromQuat: () => fromQuat,
  fromQuat2: () => fromQuat22,
  fromRotation: () => fromRotation2,
  fromRotationTranslation: () => fromRotationTranslation2,
  fromRotationTranslationScale: () => fromRotationTranslationScale2,
  fromRotationTranslationScaleOrigin: () => fromRotationTranslationScaleOrigin2,
  fromScaling: () => fromScaling2,
  fromTranslation: () => fromTranslation2,
  fromValues: () => fromValues3,
  fromXRotation: () => fromXRotation2,
  fromYRotation: () => fromYRotation2,
  fromZRotation: () => fromZRotation2,
  frustumNO: () => frustumNO2,
  frustumZO: () => frustumZO2,
  getRotation: () => getRotation2,
  getScaling: () => getScaling2,
  getTranslation: () => getTranslation2,
  identity: () => identity2,
  invert: () => invert2,
  invert3x3: () => invert3x32,
  lookAt: () => lookAt2,
  mul: () => mul3,
  multiply: () => multiply2,
  multiply3x3: () => multiply3x32,
  multiply3x3RightTransposed: () => multiply3x3RightTransposed2,
  multiply3x3TransposedVec: () => multiply3x3TransposedVec2,
  multiply3x3Vec: () => multiply3x3Vec2,
  multiplyScalar: () => multiplyScalar,
  multiplyScalarAndAdd: () => multiplyScalarAndAdd2,
  orthoNO: () => orthoNO2,
  orthoZO: () => orthoZO2,
  perspectiveFromFieldOfViewNO: () => perspectiveFromFieldOfViewNO2,
  perspectiveFromFieldOfViewZO: () => perspectiveFromFieldOfViewZO2,
  perspectiveNO: () => perspectiveNO2,
  perspectiveReverseZ: () => perspectiveReverseZ,
  perspectiveZO: () => perspectiveZO2,
  rotate: () => rotate2,
  rotateX: () => rotateX3,
  rotateY: () => rotateY3,
  rotateZ: () => rotateZ3,
  scale: () => scale3,
  set: () => set3,
  str: () => str3,
  sub: () => sub2,
  subtract: () => subtract3,
  targetTo: () => targetTo2,
  translate: () => translate2,
  transpose: () => transpose,
  zero: () => zero3
});
function create3() {
  return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
}
function clone2(a) {
  return [a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12], a[13], a[14], a[15]];
}
function copy2(out, a) {
  out[0] = a[0];
  out[1] = a[1];
  out[2] = a[2];
  out[3] = a[3];
  out[4] = a[4];
  out[5] = a[5];
  out[6] = a[6];
  out[7] = a[7];
  out[8] = a[8];
  out[9] = a[9];
  out[10] = a[10];
  out[11] = a[11];
  out[12] = a[12];
  out[13] = a[13];
  out[14] = a[14];
  out[15] = a[15];
  return out;
}
function fromValues3(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
  return [m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33];
}
function set3(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
  out[0] = m00;
  out[1] = m01;
  out[2] = m02;
  out[3] = m03;
  out[4] = m10;
  out[5] = m11;
  out[6] = m12;
  out[7] = m13;
  out[8] = m20;
  out[9] = m21;
  out[10] = m22;
  out[11] = m23;
  out[12] = m30;
  out[13] = m31;
  out[14] = m32;
  out[15] = m33;
  return out;
}
function identity2(out) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 1;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 1;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function zero3(out) {
  out[0] = 0;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 0;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 0;
  return out;
}
function transpose(out, a) {
  if (out === a) {
    const a01 = a[1];
    const a02 = a[2];
    const a03 = a[3];
    const a12 = a[6];
    const a13 = a[7];
    const a23 = a[11];
    out[1] = a[4];
    out[2] = a[8];
    out[3] = a[12];
    out[4] = a01;
    out[6] = a[9];
    out[7] = a[13];
    out[8] = a02;
    out[9] = a12;
    out[11] = a[14];
    out[12] = a03;
    out[13] = a13;
    out[14] = a23;
  } else {
    out[0] = a[0];
    out[1] = a[4];
    out[2] = a[8];
    out[3] = a[12];
    out[4] = a[1];
    out[5] = a[5];
    out[6] = a[9];
    out[7] = a[13];
    out[8] = a[2];
    out[9] = a[6];
    out[10] = a[10];
    out[11] = a[14];
    out[12] = a[3];
    out[13] = a[7];
    out[14] = a[11];
    out[15] = a[15];
  }
  return out;
}
function invert2(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  const b00 = a00 * a11 - a01 * a10;
  const b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11;
  const b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30;
  const b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31;
  const b11 = a22 * a33 - a23 * a32;
  let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  if (!det) {
    return null;
  }
  det = 1 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
  out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
  out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
  out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
  out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
  out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
  out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
  return out;
}
function invert3x32(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const b01 = a22 * a11 - a12 * a21;
  const b11 = -a22 * a10 + a12 * a20;
  const b21 = a21 * a10 - a11 * a20;
  let det = a00 * b01 + a01 * b11 + a02 * b21;
  if (!det) {
    return null;
  }
  det = 1 / det;
  out[0] = b01 * det;
  out[1] = (-a22 * a01 + a02 * a21) * det;
  out[2] = (a12 * a01 - a02 * a11) * det;
  out[3] = 0;
  out[4] = b11 * det;
  out[5] = (a22 * a00 - a02 * a20) * det;
  out[6] = (-a12 * a00 + a02 * a10) * det;
  out[7] = 0;
  out[8] = b21 * det;
  out[9] = (-a21 * a00 + a01 * a20) * det;
  out[10] = (a11 * a00 - a01 * a10) * det;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function adjoint2(out, a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  const b00 = a00 * a11 - a01 * a10;
  const b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11;
  const b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30;
  const b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31;
  const b11 = a22 * a33 - a23 * a32;
  out[0] = a11 * b11 - a12 * b10 + a13 * b09;
  out[1] = a02 * b10 - a01 * b11 - a03 * b09;
  out[2] = a31 * b05 - a32 * b04 + a33 * b03;
  out[3] = a22 * b04 - a21 * b05 - a23 * b03;
  out[4] = a12 * b08 - a10 * b11 - a13 * b07;
  out[5] = a00 * b11 - a02 * b08 + a03 * b07;
  out[6] = a32 * b02 - a30 * b05 - a33 * b01;
  out[7] = a20 * b05 - a22 * b02 + a23 * b01;
  out[8] = a10 * b10 - a11 * b08 + a13 * b06;
  out[9] = a01 * b08 - a00 * b10 - a03 * b06;
  out[10] = a30 * b04 - a31 * b02 + a33 * b00;
  out[11] = a21 * b02 - a20 * b04 - a23 * b00;
  out[12] = a11 * b07 - a10 * b09 - a12 * b06;
  out[13] = a00 * b09 - a01 * b07 + a02 * b06;
  out[14] = a31 * b01 - a30 * b03 - a32 * b00;
  out[15] = a20 * b03 - a21 * b01 + a22 * b00;
  return out;
}
function determinant2(a) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  const b0 = a00 * a11 - a01 * a10;
  const b1 = a00 * a12 - a02 * a10;
  const b2 = a01 * a12 - a02 * a11;
  const b3 = a20 * a31 - a21 * a30;
  const b4 = a20 * a32 - a22 * a30;
  const b5 = a21 * a32 - a22 * a31;
  const b6 = a00 * b5 - a01 * b4 + a02 * b3;
  const b7 = a10 * b5 - a11 * b4 + a12 * b3;
  const b8 = a20 * b2 - a21 * b1 + a22 * b0;
  const b9 = a30 * b2 - a31 * b1 + a32 * b0;
  return a13 * b6 - a03 * b7 + a33 * b8 - a23 * b9;
}
function multiply2(out, a, b) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const a30 = a[12];
  const a31 = a[13];
  const a32 = a[14];
  const a33 = a[15];
  let b0 = b[0];
  let b1 = b[1];
  let b2 = b[2];
  let b3 = b[3];
  out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[4];
  b1 = b[5];
  b2 = b[6];
  b3 = b[7];
  out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[8];
  b1 = b[9];
  b2 = b[10];
  b3 = b[11];
  out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  b0 = b[12];
  b1 = b[13];
  b2 = b[14];
  b3 = b[15];
  out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
  out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
  out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
  out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  return out;
}
function multiply3x32(out, a, b) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  let b0 = b[0];
  let b1 = b[1];
  let b2 = b[2];
  out[0] = b0 * a00 + b1 * a10 + b2 * a20;
  out[1] = b0 * a01 + b1 * a11 + b2 * a21;
  out[2] = b0 * a02 + b1 * a12 + b2 * a22;
  out[3] = 0;
  b0 = b[4];
  b1 = b[5];
  b2 = b[6];
  out[4] = b0 * a00 + b1 * a10 + b2 * a20;
  out[5] = b0 * a01 + b1 * a11 + b2 * a21;
  out[6] = b0 * a02 + b1 * a12 + b2 * a22;
  out[7] = 0;
  b0 = b[8];
  b1 = b[9];
  b2 = b[10];
  out[8] = b0 * a00 + b1 * a10 + b2 * a20;
  out[9] = b0 * a01 + b1 * a11 + b2 * a21;
  out[10] = b0 * a02 + b1 * a12 + b2 * a22;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function multiply3x3RightTransposed2(out, a, b) {
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  let bt0 = b[0];
  let bt1 = b[4];
  let bt2 = b[8];
  out[0] = bt0 * a00 + bt1 * a10 + bt2 * a20;
  out[1] = bt0 * a01 + bt1 * a11 + bt2 * a21;
  out[2] = bt0 * a02 + bt1 * a12 + bt2 * a22;
  out[3] = 0;
  bt0 = b[1];
  bt1 = b[5];
  bt2 = b[9];
  out[4] = bt0 * a00 + bt1 * a10 + bt2 * a20;
  out[5] = bt0 * a01 + bt1 * a11 + bt2 * a21;
  out[6] = bt0 * a02 + bt1 * a12 + bt2 * a22;
  out[7] = 0;
  bt0 = b[2];
  bt1 = b[6];
  bt2 = b[10];
  out[8] = bt0 * a00 + bt1 * a10 + bt2 * a20;
  out[9] = bt0 * a01 + bt1 * a11 + bt2 * a21;
  out[10] = bt0 * a02 + bt1 * a12 + bt2 * a22;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function multiply3x3TransposedVec2(out, mat, vec) {
  const x = vec[0];
  const y = vec[1];
  const z = vec[2];
  out[0] = mat[0] * x + mat[1] * y + mat[2] * z;
  out[1] = mat[4] * x + mat[5] * y + mat[6] * z;
  out[2] = mat[8] * x + mat[9] * y + mat[10] * z;
  return out;
}
function multiply3x3Vec2(out, mat, vec) {
  const x = vec[0];
  const y = vec[1];
  const z = vec[2];
  out[0] = mat[0] * x + mat[4] * y + mat[8] * z;
  out[1] = mat[1] * x + mat[5] * y + mat[9] * z;
  out[2] = mat[2] * x + mat[6] * y + mat[10] * z;
  return out;
}
function crossProductMatrix2(out, v) {
  const x = v[0];
  const y = v[1];
  const z = v[2];
  return set3(
    out,
    0,
    z,
    -y,
    0,
    // column 0
    -z,
    0,
    x,
    0,
    // column 1
    y,
    -x,
    0,
    0,
    // column 2
    0,
    0,
    0,
    1
    // column 3
  );
}
function translate2(out, a, v) {
  const x = v[0];
  const y = v[1];
  const z = v[2];
  let a00;
  let a01;
  let a02;
  let a03;
  let a10;
  let a11;
  let a12;
  let a13;
  let a20;
  let a21;
  let a22;
  let a23;
  if (a === out) {
    out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
    out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
    out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
    out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
  } else {
    a00 = a[0];
    a01 = a[1];
    a02 = a[2];
    a03 = a[3];
    a10 = a[4];
    a11 = a[5];
    a12 = a[6];
    a13 = a[7];
    a20 = a[8];
    a21 = a[9];
    a22 = a[10];
    a23 = a[11];
    out[0] = a00;
    out[1] = a01;
    out[2] = a02;
    out[3] = a03;
    out[4] = a10;
    out[5] = a11;
    out[6] = a12;
    out[7] = a13;
    out[8] = a20;
    out[9] = a21;
    out[10] = a22;
    out[11] = a23;
    out[12] = a00 * x + a10 * y + a20 * z + a[12];
    out[13] = a01 * x + a11 * y + a21 * z + a[13];
    out[14] = a02 * x + a12 * y + a22 * z + a[14];
    out[15] = a03 * x + a13 * y + a23 * z + a[15];
  }
  return out;
}
function scale3(out, a, v) {
  const x = v[0];
  const y = v[1];
  const z = v[2];
  out[0] = a[0] * x;
  out[1] = a[1] * x;
  out[2] = a[2] * x;
  out[3] = a[3] * x;
  out[4] = a[4] * y;
  out[5] = a[5] * y;
  out[6] = a[6] * y;
  out[7] = a[7] * y;
  out[8] = a[8] * z;
  out[9] = a[9] * z;
  out[10] = a[10] * z;
  out[11] = a[11] * z;
  out[12] = a[12];
  out[13] = a[13];
  out[14] = a[14];
  out[15] = a[15];
  return out;
}
function rotate2(out, a, rad, axis) {
  let x = axis[0];
  let y = axis[1];
  let z = axis[2];
  let len3 = Math.sqrt(x * x + y * y + z * z);
  if (len3 < EPSILON2) {
    return null;
  }
  len3 = 1 / len3;
  x *= len3;
  y *= len3;
  z *= len3;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const t = 1 - c;
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  const b00 = x * x * t + c;
  const b01 = y * x * t + z * s;
  const b02 = z * x * t - y * s;
  const b10 = x * y * t - z * s;
  const b11 = y * y * t + c;
  const b12 = z * y * t + x * s;
  const b20 = x * z * t + y * s;
  const b21 = y * z * t - x * s;
  const b22 = z * z * t + c;
  out[0] = a00 * b00 + a10 * b01 + a20 * b02;
  out[1] = a01 * b00 + a11 * b01 + a21 * b02;
  out[2] = a02 * b00 + a12 * b01 + a22 * b02;
  out[3] = a03 * b00 + a13 * b01 + a23 * b02;
  out[4] = a00 * b10 + a10 * b11 + a20 * b12;
  out[5] = a01 * b10 + a11 * b11 + a21 * b12;
  out[6] = a02 * b10 + a12 * b11 + a22 * b12;
  out[7] = a03 * b10 + a13 * b11 + a23 * b12;
  out[8] = a00 * b20 + a10 * b21 + a20 * b22;
  out[9] = a01 * b20 + a11 * b21 + a21 * b22;
  out[10] = a02 * b20 + a12 * b21 + a22 * b22;
  out[11] = a03 * b20 + a13 * b21 + a23 * b22;
  if (a !== out) {
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  return out;
}
function rotateX3(out, a, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  if (a !== out) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  out[4] = a10 * c + a20 * s;
  out[5] = a11 * c + a21 * s;
  out[6] = a12 * c + a22 * s;
  out[7] = a13 * c + a23 * s;
  out[8] = a20 * c - a10 * s;
  out[9] = a21 * c - a11 * s;
  out[10] = a22 * c - a12 * s;
  out[11] = a23 * c - a13 * s;
  return out;
}
function rotateY3(out, a, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a20 = a[8];
  const a21 = a[9];
  const a22 = a[10];
  const a23 = a[11];
  if (a !== out) {
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  out[0] = a00 * c - a20 * s;
  out[1] = a01 * c - a21 * s;
  out[2] = a02 * c - a22 * s;
  out[3] = a03 * c - a23 * s;
  out[8] = a00 * s + a20 * c;
  out[9] = a01 * s + a21 * c;
  out[10] = a02 * s + a22 * c;
  out[11] = a03 * s + a23 * c;
  return out;
}
function rotateZ3(out, a, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const a00 = a[0];
  const a01 = a[1];
  const a02 = a[2];
  const a03 = a[3];
  const a10 = a[4];
  const a11 = a[5];
  const a12 = a[6];
  const a13 = a[7];
  if (a !== out) {
    out[8] = a[8];
    out[9] = a[9];
    out[10] = a[10];
    out[11] = a[11];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
  }
  out[0] = a00 * c + a10 * s;
  out[1] = a01 * c + a11 * s;
  out[2] = a02 * c + a12 * s;
  out[3] = a03 * c + a13 * s;
  out[4] = a10 * c - a00 * s;
  out[5] = a11 * c - a01 * s;
  out[6] = a12 * c - a02 * s;
  out[7] = a13 * c - a03 * s;
  return out;
}
function fromTranslation2(out, v) {
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = 1;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 1;
  out[11] = 0;
  out[12] = v[0];
  out[13] = v[1];
  out[14] = v[2];
  out[15] = 1;
  return out;
}
function fromScaling2(out, v) {
  out[0] = v[0];
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = v[1];
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = v[2];
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromRotation2(out, rad, axis) {
  let x = axis[0];
  let y = axis[1];
  let z = axis[2];
  let len3 = Math.sqrt(x * x + y * y + z * z);
  if (len3 < EPSILON2) {
    return null;
  }
  len3 = 1 / len3;
  x *= len3;
  y *= len3;
  z *= len3;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const t = 1 - c;
  out[0] = x * x * t + c;
  out[1] = y * x * t + z * s;
  out[2] = z * x * t - y * s;
  out[3] = 0;
  out[4] = x * y * t - z * s;
  out[5] = y * y * t + c;
  out[6] = z * y * t + x * s;
  out[7] = 0;
  out[8] = x * z * t + y * s;
  out[9] = y * z * t - x * s;
  out[10] = z * z * t + c;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromXRotation2(out, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = c;
  out[6] = s;
  out[7] = 0;
  out[8] = 0;
  out[9] = -s;
  out[10] = c;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromYRotation2(out, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = c;
  out[1] = 0;
  out[2] = -s;
  out[3] = 0;
  out[4] = 0;
  out[5] = 1;
  out[6] = 0;
  out[7] = 0;
  out[8] = s;
  out[9] = 0;
  out[10] = c;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromZRotation2(out, rad) {
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  out[0] = c;
  out[1] = s;
  out[2] = 0;
  out[3] = 0;
  out[4] = -s;
  out[5] = c;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 1;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function fromRotationTranslation2(out, q, v) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const xy = x * y2;
  const xz = x * z2;
  const yy = y * y2;
  const yz = y * z2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  out[0] = 1 - (yy + zz);
  out[1] = xy + wz;
  out[2] = xz - wy;
  out[3] = 0;
  out[4] = xy - wz;
  out[5] = 1 - (xx + zz);
  out[6] = yz + wx;
  out[7] = 0;
  out[8] = xz + wy;
  out[9] = yz - wx;
  out[10] = 1 - (xx + yy);
  out[11] = 0;
  out[12] = v[0];
  out[13] = v[1];
  out[14] = v[2];
  out[15] = 1;
  return out;
}
var _fromQuat2_translation = [0, 0, 0];
function fromQuat22(out, a) {
  const bx = -a[0];
  const by = -a[1];
  const bz = -a[2];
  const bw = a[3];
  const ax = a[4];
  const ay = a[5];
  const az = a[6];
  const aw = a[7];
  const magnitude = bx * bx + by * by + bz * bz + bw * bw;
  if (magnitude > 0) {
    _fromQuat2_translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2 / magnitude;
    _fromQuat2_translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2 / magnitude;
    _fromQuat2_translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2 / magnitude;
  } else {
    _fromQuat2_translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
    _fromQuat2_translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
    _fromQuat2_translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
  }
  fromRotationTranslation2(out, a, _fromQuat2_translation);
  return out;
}
function getTranslation2(out, mat) {
  out[0] = mat[12];
  out[1] = mat[13];
  out[2] = mat[14];
  return out;
}
function getScaling2(out, mat) {
  const m11 = mat[0];
  const m12 = mat[1];
  const m13 = mat[2];
  const m21 = mat[4];
  const m22 = mat[5];
  const m23 = mat[6];
  const m31 = mat[8];
  const m32 = mat[9];
  const m33 = mat[10];
  out[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
  out[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
  out[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
  return out;
}
var _getRotation_scaling = [0, 0, 0];
function getRotation2(out, mat) {
  getScaling2(_getRotation_scaling, mat);
  const is1 = 1 / _getRotation_scaling[0];
  const is2 = 1 / _getRotation_scaling[1];
  const is3 = 1 / _getRotation_scaling[2];
  const sm11 = mat[0] * is1;
  const sm12 = mat[1] * is2;
  const sm13 = mat[2] * is3;
  const sm21 = mat[4] * is1;
  const sm22 = mat[5] * is2;
  const sm23 = mat[6] * is3;
  const sm31 = mat[8] * is1;
  const sm32 = mat[9] * is2;
  const sm33 = mat[10] * is3;
  const trace = sm11 + sm22 + sm33;
  let S = 0;
  if (trace > 0) {
    S = Math.sqrt(trace + 1) * 2;
    out[3] = 0.25 * S;
    out[0] = (sm23 - sm32) / S;
    out[1] = (sm31 - sm13) / S;
    out[2] = (sm12 - sm21) / S;
  } else if (sm11 > sm22 && sm11 > sm33) {
    S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
    out[3] = (sm23 - sm32) / S;
    out[0] = 0.25 * S;
    out[1] = (sm12 + sm21) / S;
    out[2] = (sm31 + sm13) / S;
  } else if (sm22 > sm33) {
    S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
    out[3] = (sm31 - sm13) / S;
    out[0] = (sm12 + sm21) / S;
    out[1] = 0.25 * S;
    out[2] = (sm23 + sm32) / S;
  } else {
    S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
    out[3] = (sm12 - sm21) / S;
    out[0] = (sm31 + sm13) / S;
    out[1] = (sm23 + sm32) / S;
    out[2] = 0.25 * S;
  }
  return out;
}
function decompose2(out_r, out_t, out_s, mat) {
  out_t[0] = mat[12];
  out_t[1] = mat[13];
  out_t[2] = mat[14];
  const m11 = mat[0];
  const m12 = mat[1];
  const m13 = mat[2];
  const m21 = mat[4];
  const m22 = mat[5];
  const m23 = mat[6];
  const m31 = mat[8];
  const m32 = mat[9];
  const m33 = mat[10];
  out_s[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
  out_s[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
  out_s[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
  const is1 = 1 / out_s[0];
  const is2 = 1 / out_s[1];
  const is3 = 1 / out_s[2];
  const sm11 = m11 * is1;
  const sm12 = m12 * is2;
  const sm13 = m13 * is3;
  const sm21 = m21 * is1;
  const sm22 = m22 * is2;
  const sm23 = m23 * is3;
  const sm31 = m31 * is1;
  const sm32 = m32 * is2;
  const sm33 = m33 * is3;
  const trace = sm11 + sm22 + sm33;
  let S = 0;
  if (trace > 0) {
    S = Math.sqrt(trace + 1) * 2;
    out_r[3] = 0.25 * S;
    out_r[0] = (sm23 - sm32) / S;
    out_r[1] = (sm31 - sm13) / S;
    out_r[2] = (sm12 - sm21) / S;
  } else if (sm11 > sm22 && sm11 > sm33) {
    S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
    out_r[3] = (sm23 - sm32) / S;
    out_r[0] = 0.25 * S;
    out_r[1] = (sm12 + sm21) / S;
    out_r[2] = (sm31 + sm13) / S;
  } else if (sm22 > sm33) {
    S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
    out_r[3] = (sm31 - sm13) / S;
    out_r[0] = (sm12 + sm21) / S;
    out_r[1] = 0.25 * S;
    out_r[2] = (sm23 + sm32) / S;
  } else {
    S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
    out_r[3] = (sm12 - sm21) / S;
    out_r[0] = (sm31 + sm13) / S;
    out_r[1] = (sm23 + sm32) / S;
    out_r[2] = 0.25 * S;
  }
  return out_r;
}
function fromRotationTranslationScale2(out, q, v, s) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const xy = x * y2;
  const xz = x * z2;
  const yy = y * y2;
  const yz = y * z2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  const sx = s[0];
  const sy = s[1];
  const sz = s[2];
  out[0] = (1 - (yy + zz)) * sx;
  out[1] = (xy + wz) * sx;
  out[2] = (xz - wy) * sx;
  out[3] = 0;
  out[4] = (xy - wz) * sy;
  out[5] = (1 - (xx + zz)) * sy;
  out[6] = (yz + wx) * sy;
  out[7] = 0;
  out[8] = (xz + wy) * sz;
  out[9] = (yz - wx) * sz;
  out[10] = (1 - (xx + yy)) * sz;
  out[11] = 0;
  out[12] = v[0];
  out[13] = v[1];
  out[14] = v[2];
  out[15] = 1;
  return out;
}
function fromRotationTranslationScaleOrigin2(out, q, v, s, o) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const xy = x * y2;
  const xz = x * z2;
  const yy = y * y2;
  const yz = y * z2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  const sx = s[0];
  const sy = s[1];
  const sz = s[2];
  const ox = o[0];
  const oy = o[1];
  const oz = o[2];
  const out0 = (1 - (yy + zz)) * sx;
  const out1 = (xy + wz) * sx;
  const out2 = (xz - wy) * sx;
  const out4 = (xy - wz) * sy;
  const out5 = (1 - (xx + zz)) * sy;
  const out6 = (yz + wx) * sy;
  const out8 = (xz + wy) * sz;
  const out9 = (yz - wx) * sz;
  const out10 = (1 - (xx + yy)) * sz;
  out[0] = out0;
  out[1] = out1;
  out[2] = out2;
  out[3] = 0;
  out[4] = out4;
  out[5] = out5;
  out[6] = out6;
  out[7] = 0;
  out[8] = out8;
  out[9] = out9;
  out[10] = out10;
  out[11] = 0;
  out[12] = v[0] + ox - (out0 * ox + out4 * oy + out8 * oz);
  out[13] = v[1] + oy - (out1 * ox + out5 * oy + out9 * oz);
  out[14] = v[2] + oz - (out2 * ox + out6 * oy + out10 * oz);
  out[15] = 1;
  return out;
}
function fromQuat(out, q) {
  const x = q[0];
  const y = q[1];
  const z = q[2];
  const w = q[3];
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const yx = y * x2;
  const yy = y * y2;
  const zx = z * x2;
  const zy = z * y2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;
  out[0] = 1 - yy - zz;
  out[1] = yx + wz;
  out[2] = zx - wy;
  out[3] = 0;
  out[4] = yx - wz;
  out[5] = 1 - xx - zz;
  out[6] = zy + wx;
  out[7] = 0;
  out[8] = zx + wy;
  out[9] = zy - wx;
  out[10] = 1 - xx - yy;
  out[11] = 0;
  out[12] = 0;
  out[13] = 0;
  out[14] = 0;
  out[15] = 1;
  return out;
}
function frustumNO2(out, left, right, bottom, top, near, far) {
  const rl = 1 / (right - left);
  const tb = 1 / (top - bottom);
  const nf = 1 / (near - far);
  out[0] = near * 2 * rl;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = near * 2 * tb;
  out[6] = 0;
  out[7] = 0;
  out[8] = (right + left) * rl;
  out[9] = (top + bottom) * tb;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = far * near * 2 * nf;
  out[15] = 0;
  return out;
}
function frustumZO2(out, left, right, bottom, top, near, far) {
  const rl = 1 / (right - left);
  const tb = 1 / (top - bottom);
  const nf = 1 / (near - far);
  out[0] = near * 2 * rl;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = near * 2 * tb;
  out[6] = 0;
  out[7] = 0;
  out[8] = (right + left) * rl;
  out[9] = (top + bottom) * tb;
  out[10] = far * nf;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = far * near * nf;
  out[15] = 0;
  return out;
}
function perspectiveNO2(out, fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[15] = 0;
  if (far != null && far !== Number.POSITIVE_INFINITY) {
    const nf = 1 / (near - far);
    out[10] = (far + near) * nf;
    out[14] = 2 * far * near * nf;
  } else {
    out[10] = -1;
    out[14] = -2 * near;
  }
  return out;
}
function perspectiveZO2(out, fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[15] = 0;
  if (far != null && far !== Number.POSITIVE_INFINITY) {
    const nf = 1 / (near - far);
    out[10] = far * nf;
    out[14] = far * near * nf;
  } else {
    out[10] = -1;
    out[14] = -near;
  }
  return out;
}
function perspectiveReverseZ(out, fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[15] = 0;
  if (far !== Number.POSITIVE_INFINITY) {
    const fn = 1 / (far - near);
    out[10] = near * fn;
    out[14] = far * near * fn;
  } else {
    out[10] = 0;
    out[14] = near;
  }
  return out;
}
function perspectiveFromFieldOfViewNO2(out, fov, near, far) {
  const upTan = Math.tan(fov.upDegrees * Math.PI / 180);
  const downTan = Math.tan(fov.downDegrees * Math.PI / 180);
  const leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
  const rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
  const xScale = 2 / (leftTan + rightTan);
  const yScale = 2 / (upTan + downTan);
  const nf = 1 / (near - far);
  out[0] = xScale;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = yScale;
  out[6] = 0;
  out[7] = 0;
  out[8] = -((leftTan - rightTan) * xScale * 0.5);
  out[9] = (upTan - downTan) * yScale * 0.5;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = 2 * far * near * nf;
  out[15] = 0;
  return out;
}
function perspectiveFromFieldOfViewZO2(out, fov, near, far) {
  const upTan = Math.tan(fov.upDegrees * Math.PI / 180);
  const downTan = Math.tan(fov.downDegrees * Math.PI / 180);
  const leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
  const rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
  const xScale = 2 / (leftTan + rightTan);
  const yScale = 2 / (upTan + downTan);
  out[0] = xScale;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = yScale;
  out[6] = 0;
  out[7] = 0;
  out[8] = -((leftTan - rightTan) * xScale * 0.5);
  out[9] = (upTan - downTan) * yScale * 0.5;
  out[10] = far / (near - far);
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = far * near / (near - far);
  out[15] = 0;
  return out;
}
function orthoNO2(out, left, right, bottom, top, near, far) {
  const lr = 1 / (left - right);
  const bt = 1 / (bottom - top);
  const nf = 1 / (near - far);
  out[0] = -2 * lr;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = -2 * bt;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = 2 * nf;
  out[11] = 0;
  out[12] = (left + right) * lr;
  out[13] = (top + bottom) * bt;
  out[14] = (far + near) * nf;
  out[15] = 1;
  return out;
}
function orthoZO2(out, left, right, bottom, top, near, far) {
  const lr = 1 / (left - right);
  const bt = 1 / (bottom - top);
  const nf = 1 / (near - far);
  out[0] = -2 * lr;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = -2 * bt;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = nf;
  out[11] = 0;
  out[12] = (left + right) * lr;
  out[13] = (top + bottom) * bt;
  out[14] = near * nf;
  out[15] = 1;
  return out;
}
function lookAt2(out, eye, center3, up) {
  let x0;
  let x1;
  let x2;
  let y0;
  let y1;
  let y2;
  let z0;
  let z1;
  let z2;
  let len3;
  const eyex = eye[0];
  const eyey = eye[1];
  const eyez = eye[2];
  const upx = up[0];
  const upy = up[1];
  const upz = up[2];
  const centerx = center3[0];
  const centery = center3[1];
  const centerz = center3[2];
  if (Math.abs(eyex - centerx) < EPSILON2 && Math.abs(eyey - centery) < EPSILON2 && Math.abs(eyez - centerz) < EPSILON2) {
    return identity2(out);
  }
  z0 = eyex - centerx;
  z1 = eyey - centery;
  z2 = eyez - centerz;
  len3 = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
  z0 *= len3;
  z1 *= len3;
  z2 *= len3;
  x0 = upy * z2 - upz * z1;
  x1 = upz * z0 - upx * z2;
  x2 = upx * z1 - upy * z0;
  len3 = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
  if (!len3) {
    x0 = 0;
    x1 = 0;
    x2 = 0;
  } else {
    len3 = 1 / len3;
    x0 *= len3;
    x1 *= len3;
    x2 *= len3;
  }
  y0 = z1 * x2 - z2 * x1;
  y1 = z2 * x0 - z0 * x2;
  y2 = z0 * x1 - z1 * x0;
  len3 = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
  if (!len3) {
    y0 = 0;
    y1 = 0;
    y2 = 0;
  } else {
    len3 = 1 / len3;
    y0 *= len3;
    y1 *= len3;
    y2 *= len3;
  }
  out[0] = x0;
  out[1] = y0;
  out[2] = z0;
  out[3] = 0;
  out[4] = x1;
  out[5] = y1;
  out[6] = z1;
  out[7] = 0;
  out[8] = x2;
  out[9] = y2;
  out[10] = z2;
  out[11] = 0;
  out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
  out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
  out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
  out[15] = 1;
  return out;
}
function targetTo2(out, eye, target, up) {
  const eyex = eye[0];
  const eyey = eye[1];
  const eyez = eye[2];
  const upx = up[0];
  const upy = up[1];
  const upz = up[2];
  let z0 = eyex - target[0];
  let z1 = eyey - target[1];
  let z2 = eyez - target[2];
  let len3 = z0 * z0 + z1 * z1 + z2 * z2;
  if (len3 > 0) {
    len3 = 1 / Math.sqrt(len3);
    z0 *= len3;
    z1 *= len3;
    z2 *= len3;
  }
  let x0 = upy * z2 - upz * z1;
  let x1 = upz * z0 - upx * z2;
  let x2 = upx * z1 - upy * z0;
  len3 = x0 * x0 + x1 * x1 + x2 * x2;
  if (len3 > 0) {
    len3 = 1 / Math.sqrt(len3);
    x0 *= len3;
    x1 *= len3;
    x2 *= len3;
  }
  out[0] = x0;
  out[1] = x1;
  out[2] = x2;
  out[3] = 0;
  out[4] = z1 * x2 - z2 * x1;
  out[5] = z2 * x0 - z0 * x2;
  out[6] = z0 * x1 - z1 * x0;
  out[7] = 0;
  out[8] = z0;
  out[9] = z1;
  out[10] = z2;
  out[11] = 0;
  out[12] = eyex;
  out[13] = eyey;
  out[14] = eyez;
  out[15] = 1;
  return out;
}
function str3(a) {
  return `mat4(${a[0]}, ${a[1]}, ${a[2]}, ${a[3]}, ${a[4]}, ${a[5]}, ${a[6]}, ${a[7]}, ${a[8]}, ${a[9]}, ${a[10]}, ${a[11]}, ${a[12]}, ${a[13]}, ${a[14]}, ${a[15]})`;
}
function frob2(a) {
  return Math.sqrt(
    a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8] + a[9] * a[9] + a[10] * a[10] + a[11] * a[11] + a[12] * a[12] + a[13] * a[13] + a[14] * a[14] + a[15] * a[15]
  );
}
function add2(out, a, b) {
  out[0] = a[0] + b[0];
  out[1] = a[1] + b[1];
  out[2] = a[2] + b[2];
  out[3] = a[3] + b[3];
  out[4] = a[4] + b[4];
  out[5] = a[5] + b[5];
  out[6] = a[6] + b[6];
  out[7] = a[7] + b[7];
  out[8] = a[8] + b[8];
  out[9] = a[9] + b[9];
  out[10] = a[10] + b[10];
  out[11] = a[11] + b[11];
  out[12] = a[12] + b[12];
  out[13] = a[13] + b[13];
  out[14] = a[14] + b[14];
  out[15] = a[15] + b[15];
  return out;
}
function subtract3(out, a, b) {
  out[0] = a[0] - b[0];
  out[1] = a[1] - b[1];
  out[2] = a[2] - b[2];
  out[3] = a[3] - b[3];
  out[4] = a[4] - b[4];
  out[5] = a[5] - b[5];
  out[6] = a[6] - b[6];
  out[7] = a[7] - b[7];
  out[8] = a[8] - b[8];
  out[9] = a[9] - b[9];
  out[10] = a[10] - b[10];
  out[11] = a[11] - b[11];
  out[12] = a[12] - b[12];
  out[13] = a[13] - b[13];
  out[14] = a[14] - b[14];
  out[15] = a[15] - b[15];
  return out;
}
function multiplyScalar(out, a, b) {
  out[0] = a[0] * b;
  out[1] = a[1] * b;
  out[2] = a[2] * b;
  out[3] = a[3] * b;
  out[4] = a[4] * b;
  out[5] = a[5] * b;
  out[6] = a[6] * b;
  out[7] = a[7] * b;
  out[8] = a[8] * b;
  out[9] = a[9] * b;
  out[10] = a[10] * b;
  out[11] = a[11] * b;
  out[12] = a[12] * b;
  out[13] = a[13] * b;
  out[14] = a[14] * b;
  out[15] = a[15] * b;
  return out;
}
function multiplyScalarAndAdd2(out, a, b, scale5) {
  out[0] = a[0] + b[0] * scale5;
  out[1] = a[1] + b[1] * scale5;
  out[2] = a[2] + b[2] * scale5;
  out[3] = a[3] + b[3] * scale5;
  out[4] = a[4] + b[4] * scale5;
  out[5] = a[5] + b[5] * scale5;
  out[6] = a[6] + b[6] * scale5;
  out[7] = a[7] + b[7] * scale5;
  out[8] = a[8] + b[8] * scale5;
  out[9] = a[9] + b[9] * scale5;
  out[10] = a[10] + b[10] * scale5;
  out[11] = a[11] + b[11] * scale5;
  out[12] = a[12] + b[12] * scale5;
  out[13] = a[13] + b[13] * scale5;
  out[14] = a[14] + b[14] * scale5;
  out[15] = a[15] + b[15] * scale5;
  return out;
}
function exactEquals3(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5] && a[6] === b[6] && a[7] === b[7] && a[8] === b[8] && a[9] === b[9] && a[10] === b[10] && a[11] === b[11] && a[12] === b[12] && a[13] === b[13] && a[14] === b[14] && a[15] === b[15];
}
function equals3(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const a3 = a[3];
  const a4 = a[4];
  const a5 = a[5];
  const a6 = a[6];
  const a7 = a[7];
  const a8 = a[8];
  const a9 = a[9];
  const a10 = a[10];
  const a11 = a[11];
  const a12 = a[12];
  const a13 = a[13];
  const a14 = a[14];
  const a15 = a[15];
  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  const b3 = b[3];
  const b4 = b[4];
  const b5 = b[5];
  const b6 = b[6];
  const b7 = b[7];
  const b8 = b[8];
  const b9 = b[9];
  const b10 = b[10];
  const b11 = b[11];
  const b12 = b[12];
  const b13 = b[13];
  const b14 = b[14];
  const b15 = b[15];
  return Math.abs(a0 - b0) <= EPSILON2 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON2 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON2 * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON2 * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= EPSILON2 * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= EPSILON2 * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= EPSILON2 * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= EPSILON2 * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= EPSILON2 * Math.max(1, Math.abs(a8), Math.abs(b8)) && Math.abs(a9 - b9) <= EPSILON2 * Math.max(1, Math.abs(a9), Math.abs(b9)) && Math.abs(a10 - b10) <= EPSILON2 * Math.max(1, Math.abs(a10), Math.abs(b10)) && Math.abs(a11 - b11) <= EPSILON2 * Math.max(1, Math.abs(a11), Math.abs(b11)) && Math.abs(a12 - b12) <= EPSILON2 * Math.max(1, Math.abs(a12), Math.abs(b12)) && Math.abs(a13 - b13) <= EPSILON2 * Math.max(1, Math.abs(a13), Math.abs(b13)) && Math.abs(a14 - b14) <= EPSILON2 * Math.max(1, Math.abs(a14), Math.abs(b14)) && Math.abs(a15 - b15) <= EPSILON2 * Math.max(1, Math.abs(a15), Math.abs(b15));
}
var mul3 = multiply2;
var sub2 = subtract3;

// src/random/mulberry32.ts
var mulberry32_exports = {};
__export(mulberry32_exports, {
  create: () => create4,
  next: () => next,
  sample: () => sample,
  seed: () => seed
});
function create4(seed2) {
  return { a: seed2 };
}
function next(state) {
  state.a = state.a + 1831565813 | 0;
  let t = state.a;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return (t ^ t >>> 14) >>> 0;
}
function sample(state) {
  return next(state) / 4294967296;
}
function seed() {
  return Math.random() * 2 ** 32 >>> 0;
}

// src/random/random.ts
var random_exports = {};
__export(random_exports, {
  bool: () => bool2,
  choice: () => choice,
  float: () => float,
  inCircle: () => inCircle,
  inSphere: () => inSphere,
  int: () => int,
  quat: () => quat,
  sign: () => sign2,
  vec2: () => vec22,
  vec3: () => vec32,
  vec4: () => vec42
});
function float(random, min4, max4) {
  return random() * (max4 - min4) + min4;
}
function int(random, min4, max4) {
  return Math.floor(random() * (max4 - min4 + 1)) + min4;
}
function bool2(random, chance = 0.5) {
  return random() < chance;
}
function sign2(random, plusChance = 0.5) {
  return random() < plusChance ? 1 : -1;
}
function choice(random, items) {
  if (items.length === 0) {
    throw new Error("cannot choose from an empty array");
  }
  return items[Math.floor(random() * items.length) % items.length];
}
function vec22(out, random) {
  const r = random() * 2 * Math.PI;
  out[0] = Math.cos(r);
  out[1] = Math.sin(r);
  return out;
}
function vec32(out, random) {
  const r = random() * 2 * Math.PI;
  const z = random() * 2 - 1;
  const zScale = Math.sqrt(1 - z * z);
  out[0] = Math.cos(r) * zScale;
  out[1] = Math.sin(r) * zScale;
  out[2] = z;
  return out;
}
function inCircle(out, random) {
  vec22(out, random);
  const s = Math.sqrt(random());
  out[0] *= s;
  out[1] *= s;
  return out;
}
function inSphere(out, random) {
  vec32(out, random);
  const s = Math.cbrt(random());
  out[0] *= s;
  out[1] *= s;
  out[2] *= s;
  return out;
}
function vec42(out, random) {
  let rand = random();
  const v1 = rand * 2 - 1;
  const v2 = (4 * random() - 2) * Math.sqrt(rand * -rand + rand);
  const s1 = v1 * v1 + v2 * v2;
  rand = random();
  const v3 = rand * 2 - 1;
  const v4 = (4 * random() - 2) * Math.sqrt(rand * -rand + rand);
  const s2 = v3 * v3 + v4 * v4;
  const d2 = Math.sqrt((1 - s1) / s2);
  out[0] = v1;
  out[1] = v2;
  out[2] = v3 * d2;
  out[3] = v4 * d2;
  return out;
}
function quat(out, random) {
  const u1 = random();
  const u2 = random();
  const u3 = random();
  const sqrt1MinusU1 = Math.sqrt(1 - u1);
  const sqrtU1 = Math.sqrt(u1);
  out[0] = sqrt1MinusU1 * Math.sin(2 * Math.PI * u2);
  out[1] = sqrt1MinusU1 * Math.cos(2 * Math.PI * u2);
  out[2] = sqrtU1 * Math.sin(2 * Math.PI * u3);
  out[3] = sqrtU1 * Math.cos(2 * Math.PI * u3);
  return out;
}

// src/shapes/box3.ts
var box3_exports2 = {};
__export(box3_exports2, {
  center: () => center2,
  clone: () => clone3,
  containsBox3: () => containsBox32,
  containsPoint: () => containsPoint,
  copy: () => copy3,
  create: () => create5,
  empty: () => empty2,
  equals: () => equals4,
  exactEquals: () => exactEquals4,
  expandByExtents: () => expandByExtents2,
  expandByMargin: () => expandByMargin2,
  expandByPoint: () => expandByPoint2,
  extents: () => extents2,
  intersectsBox3: () => intersectsBox32,
  intersectsPlane3: () => intersectsPlane32,
  intersectsSphere: () => intersectsSphere2,
  intersectsTriangle3: () => intersectsTriangle32,
  max: () => max3,
  min: () => min3,
  scale: () => scale4,
  set: () => set4,
  setFromCenterAndSize: () => setFromCenterAndSize2,
  setFromVectors: () => setFromVectors2,
  size: () => size2,
  surfaceArea: () => surfaceArea2,
  transformMat4: () => transformMat43,
  union: () => union2
});
function create5() {
  return [
    Number.POSITIVE_INFINITY,
    Number.POSITIVE_INFINITY,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    Number.NEGATIVE_INFINITY
  ];
}
function clone3(box) {
  return [box[0], box[1], box[2], box[3], box[4], box[5]];
}
function copy3(out, box) {
  out[0] = box[0];
  out[1] = box[1];
  out[2] = box[2];
  out[3] = box[3];
  out[4] = box[4];
  out[5] = box[5];
  return out;
}
function set4(out, minX, minY, minZ, maxX, maxY, maxZ) {
  out[0] = minX;
  out[1] = minY;
  out[2] = minZ;
  out[3] = maxX;
  out[4] = maxY;
  out[5] = maxZ;
  return out;
}
function setFromVectors2(out, min4, max4) {
  out[0] = min4[0];
  out[1] = min4[1];
  out[2] = min4[2];
  out[3] = max4[0];
  out[4] = max4[1];
  out[5] = max4[2];
  return out;
}
function min3(out, box) {
  out[0] = box[0];
  out[1] = box[1];
  out[2] = box[2];
  return out;
}
function max3(out, box) {
  out[0] = box[3];
  out[1] = box[4];
  out[2] = box[5];
  return out;
}
function empty2(out) {
  out[0] = Number.POSITIVE_INFINITY;
  out[1] = Number.POSITIVE_INFINITY;
  out[2] = Number.POSITIVE_INFINITY;
  out[3] = Number.NEGATIVE_INFINITY;
  out[4] = Number.NEGATIVE_INFINITY;
  out[5] = Number.NEGATIVE_INFINITY;
  return out;
}
function exactEquals4(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3] && a[4] === b[4] && a[5] === b[5];
}
function equals4(a, b) {
  const a0 = a[0];
  const a1 = a[1];
  const a2 = a[2];
  const a3 = a[3];
  const a4 = a[4];
  const a5 = a[5];
  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  const b3 = b[3];
  const b4 = b[4];
  const b5 = b[5];
  return Math.abs(a0 - b0) <= EPSILON2 * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= EPSILON2 * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b2) <= EPSILON2 * Math.max(1, Math.abs(a2), Math.abs(b2)) && Math.abs(a3 - b3) <= EPSILON2 * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= EPSILON2 * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= EPSILON2 * Math.max(1, Math.abs(a5), Math.abs(b5));
}
function setFromCenterAndSize2(out, center3, size3) {
  const hx = size3[0] * 0.5;
  const hy = size3[1] * 0.5;
  const hz = size3[2] * 0.5;
  out[0] = center3[0] - hx;
  out[1] = center3[1] - hy;
  out[2] = center3[2] - hz;
  out[3] = center3[0] + hx;
  out[4] = center3[1] + hy;
  out[5] = center3[2] + hz;
  return out;
}
function expandByPoint2(out, box, point) {
  out[0] = Math.min(box[0], point[0]);
  out[1] = Math.min(box[1], point[1]);
  out[2] = Math.min(box[2], point[2]);
  out[3] = Math.max(box[3], point[0]);
  out[4] = Math.max(box[4], point[1]);
  out[5] = Math.max(box[5], point[2]);
  return out;
}
function expandByExtents2(out, box, vector) {
  out[0] = box[0] - vector[0];
  out[1] = box[1] - vector[1];
  out[2] = box[2] - vector[2];
  out[3] = box[3] + vector[0];
  out[4] = box[4] + vector[1];
  out[5] = box[5] + vector[2];
  return out;
}
function expandByMargin2(out, box, margin) {
  out[0] = box[0] - margin;
  out[1] = box[1] - margin;
  out[2] = box[2] - margin;
  out[3] = box[3] + margin;
  out[4] = box[4] + margin;
  out[5] = box[5] + margin;
  return out;
}
function union2(out, boxA, boxB) {
  out[0] = Math.min(boxA[0], boxB[0]);
  out[1] = Math.min(boxA[1], boxB[1]);
  out[2] = Math.min(boxA[2], boxB[2]);
  out[3] = Math.max(boxA[3], boxB[3]);
  out[4] = Math.max(boxA[4], boxB[4]);
  out[5] = Math.max(boxA[5], boxB[5]);
  return out;
}
function center2(out, box) {
  out[0] = (box[0] + box[3]) * 0.5;
  out[1] = (box[1] + box[4]) * 0.5;
  out[2] = (box[2] + box[5]) * 0.5;
  return out;
}
function extents2(out, box) {
  out[0] = (box[3] - box[0]) * 0.5;
  out[1] = (box[4] - box[1]) * 0.5;
  out[2] = (box[5] - box[2]) * 0.5;
  return out;
}
function size2(out, box) {
  out[0] = box[3] - box[0];
  out[1] = box[4] - box[1];
  out[2] = box[5] - box[2];
  return out;
}
function surfaceArea2(box) {
  const width = box[3] - box[0];
  const height = box[4] - box[1];
  const depth = box[5] - box[2];
  return 2 * (width * height + width * depth + height * depth);
}
function scale4(out, box, scale5) {
  const minX = box[0] * scale5[0];
  const maxX = box[3] * scale5[0];
  const minY = box[1] * scale5[1];
  const maxY = box[4] * scale5[1];
  const minZ = box[2] * scale5[2];
  const maxZ = box[5] * scale5[2];
  out[0] = Math.min(minX, maxX);
  out[3] = Math.max(minX, maxX);
  out[1] = Math.min(minY, maxY);
  out[4] = Math.max(minY, maxY);
  out[2] = Math.min(minZ, maxZ);
  out[5] = Math.max(minZ, maxZ);
  return out;
}
function transformMat43(out, box, mat) {
  const bMinX = box[0];
  const bMinY = box[1];
  const bMinZ = box[2];
  const bMaxX = box[3];
  const bMaxY = box[4];
  const bMaxZ = box[5];
  if (bMinX > bMaxX || bMinY > bMaxY || bMinZ > bMaxZ) {
    out[0] = Number.POSITIVE_INFINITY;
    out[1] = Number.POSITIVE_INFINITY;
    out[2] = Number.POSITIVE_INFINITY;
    out[3] = Number.NEGATIVE_INFINITY;
    out[4] = Number.NEGATIVE_INFINITY;
    out[5] = Number.NEGATIVE_INFINITY;
    return out;
  }
  const cx = (bMinX + bMaxX) * 0.5;
  const cy = (bMinY + bMaxY) * 0.5;
  const cz = (bMinZ + bMaxZ) * 0.5;
  const ex = (bMaxX - bMinX) * 0.5;
  const ey = (bMaxY - bMinY) * 0.5;
  const ez = (bMaxZ - bMinZ) * 0.5;
  const m0 = mat[0], m1 = mat[1], m2 = mat[2];
  const m4 = mat[4], m5 = mat[5], m6 = mat[6];
  const m8 = mat[8], m9 = mat[9], m10 = mat[10];
  const tcx = m0 * cx + m4 * cy + m8 * cz + mat[12];
  const tcy = m1 * cx + m5 * cy + m9 * cz + mat[13];
  const tcz = m2 * cx + m6 * cy + m10 * cz + mat[14];
  const tex = Math.abs(m0) * ex + Math.abs(m4) * ey + Math.abs(m8) * ez;
  const tey = Math.abs(m1) * ex + Math.abs(m5) * ey + Math.abs(m9) * ez;
  const tez = Math.abs(m2) * ex + Math.abs(m6) * ey + Math.abs(m10) * ez;
  out[0] = tcx - tex;
  out[1] = tcy - tey;
  out[2] = tcz - tez;
  out[3] = tcx + tex;
  out[4] = tcy + tey;
  out[5] = tcz + tez;
  return out;
}
function containsPoint(box, point) {
  return point[0] >= box[0] && point[0] <= box[3] && point[1] >= box[1] && point[1] <= box[4] && point[2] >= box[2] && point[2] <= box[5];
}
function containsBox32(container, contained) {
  return contained[0] >= container[0] && contained[3] <= container[3] && contained[1] >= container[1] && contained[4] <= container[4] && contained[2] >= container[2] && contained[5] <= container[5];
}
function intersectsBox32(boxA, boxB) {
  return boxA[0] <= boxB[3] && boxA[3] >= boxB[0] && boxA[1] <= boxB[4] && boxA[4] >= boxB[1] && boxA[2] <= boxB[5] && boxA[5] >= boxB[2];
}
function intersectsTriangle32(box, a, b, c) {
  if (box[0] > box[3] || box[1] > box[4] || box[2] > box[5]) return false;
  const cx = (box[0] + box[3]) * 0.5;
  const cy = (box[1] + box[4]) * 0.5;
  const cz = (box[2] + box[5]) * 0.5;
  const ex = box[3] - cx;
  const ey = box[4] - cy;
  const ez = box[5] - cz;
  const v0x = a[0] - cx;
  const v0y = a[1] - cy;
  const v0z = a[2] - cz;
  const v1x = b[0] - cx;
  const v1y = b[1] - cy;
  const v1z = b[2] - cz;
  const v2x = c[0] - cx;
  const v2y = c[1] - cy;
  const v2z = c[2] - cz;
  if (Math.min(v0x, v1x, v2x) > ex || Math.max(v0x, v1x, v2x) < -ex) return false;
  if (Math.min(v0y, v1y, v2y) > ey || Math.max(v0y, v1y, v2y) < -ey) return false;
  if (Math.min(v0z, v1z, v2z) > ez || Math.max(v0z, v1z, v2z) < -ez) return false;
  const f0x = v1x - v0x;
  const f0y = v1y - v0y;
  const f0z = v1z - v0z;
  const f1x = v2x - v1x;
  const f1y = v2y - v1y;
  const f1z = v2z - v1z;
  const f2x = v0x - v2x;
  const f2y = v0y - v2y;
  const f2z = v0z - v2z;
  let pa;
  let pb;
  let r;
  const nx = f0y * f1z - f0z * f1y;
  const ny = f0z * f1x - f0x * f1z;
  const nz = f0x * f1y - f0y * f1x;
  const d2 = v0x * nx + v0y * ny + v0z * nz;
  r = ex * Math.abs(nx) + ey * Math.abs(ny) + ez * Math.abs(nz);
  if (d2 > r || d2 < -r) return false;
  pa = v0z * f0y - v0y * f0z;
  pb = v2z * f0y - v2y * f0z;
  r = ey * Math.abs(f0z) + ez * Math.abs(f0y);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0z * f1y - v0y * f1z;
  pb = v1z * f1y - v1y * f1z;
  r = ey * Math.abs(f1z) + ez * Math.abs(f1y);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0z * f2y - v0y * f2z;
  pb = v1z * f2y - v1y * f2z;
  r = ey * Math.abs(f2z) + ez * Math.abs(f2y);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0x * f0z - v0z * f0x;
  pb = v2x * f0z - v2z * f0x;
  r = ex * Math.abs(f0z) + ez * Math.abs(f0x);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0x * f1z - v0z * f1x;
  pb = v1x * f1z - v1z * f1x;
  r = ex * Math.abs(f1z) + ez * Math.abs(f1x);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0x * f2z - v0z * f2x;
  pb = v1x * f2z - v1z * f2x;
  r = ex * Math.abs(f2z) + ez * Math.abs(f2x);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0y * f0x - v0x * f0y;
  pb = v2y * f0x - v2x * f0y;
  r = ex * Math.abs(f0y) + ey * Math.abs(f0x);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0y * f1x - v0x * f1y;
  pb = v1y * f1x - v1x * f1y;
  r = ex * Math.abs(f1y) + ey * Math.abs(f1x);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  pa = v0y * f2x - v0x * f2y;
  pb = v1y * f2x - v1x * f2y;
  r = ex * Math.abs(f2y) + ey * Math.abs(f2x);
  if (Math.min(pa, pb) > r || Math.max(pa, pb) < -r) return false;
  return true;
}
function intersectsSphere2(box, sphere) {
  const { center: center3, radius } = sphere;
  const cx = center3[0];
  const cy = center3[1];
  const cz = center3[2];
  const dx = cx < box[0] ? box[0] - cx : cx > box[3] ? cx - box[3] : 0;
  const dy = cy < box[1] ? box[1] - cy : cy > box[4] ? cy - box[4] : 0;
  const dz = cz < box[2] ? box[2] - cz : cz > box[5] ? cz - box[5] : 0;
  return dx * dx + dy * dy + dz * dz <= radius * radius;
}
function intersectsPlane32(box, plane) {
  const { normal, constant } = plane;
  const nx = normal[0];
  const ny = normal[1];
  const nz = normal[2];
  const s = nx * (box[0] + box[3]) + ny * (box[1] + box[4]) + nz * (box[2] + box[5]) + 2 * constant;
  const r = Math.abs(nx) * (box[3] - box[0]) + Math.abs(ny) * (box[4] - box[1]) + Math.abs(nz) * (box[5] - box[2]);
  return s <= r && s >= -r;
}

// src/shapes/plane3.ts
function copy4(out, plane) {
  copy(out.normal, plane.normal);
  out.constant = plane.constant;
  return out;
}
function intersect2(out, p1, p2, p3) {
  const n1x = p1.normal[0];
  const n1y = p1.normal[1];
  const n1z = p1.normal[2];
  const n2x = p2.normal[0];
  const n2y = p2.normal[1];
  const n2z = p2.normal[2];
  const n3x = p3.normal[0];
  const n3y = p3.normal[1];
  const n3z = p3.normal[2];
  const c1x = n2y * n3z - n2z * n3y;
  const c1y = n2z * n3x - n2x * n3z;
  const c1z = n2x * n3y - n2y * n3x;
  const denom = n1x * c1x + n1y * c1y + n1z * c1z;
  if (Math.abs(denom) < 1e-6) {
    return false;
  }
  const c2x = n3y * n1z - n3z * n1y;
  const c2y = n3z * n1x - n3x * n1z;
  const c2z = n3x * n1y - n3y * n1x;
  const c3x = n1y * n2z - n1z * n2y;
  const c3y = n1z * n2x - n1x * n2z;
  const c3z = n1x * n2y - n1y * n2x;
  const d1 = p1.constant;
  const d2 = p2.constant;
  const d3 = p3.constant;
  const s = -1 / denom;
  out[0] = (d1 * c1x + d2 * c2x + d3 * c3x) * s;
  out[1] = (d1 * c1y + d2 * c2y + d3 * c3y) * s;
  out[2] = (d1 * c1z + d2 * c2z + d3 * c3z) * s;
  return true;
}

// src/shapes/frustum.ts
var frustum_exports = {};
__export(frustum_exports, {
  clone: () => clone4,
  containsPoint: () => containsPoint2,
  copy: () => copy5,
  corners: () => corners,
  create: () => create6,
  intersectsBox3: () => intersectsBox33,
  intersectsRay: () => intersectsRay,
  intersectsSphere: () => intersectsSphere3,
  setFromViewProjectionMatrixNO: () => setFromViewProjectionMatrixNO,
  setFromViewProjectionMatrixSides: () => setFromViewProjectionMatrixSides,
  setFromViewProjectionMatrixZO: () => setFromViewProjectionMatrixZO,
  sidesContainsPoint: () => sidesContainsPoint,
  sidesIntersectsBox3: () => sidesIntersectsBox3,
  sidesIntersectsRay: () => sidesIntersectsRay,
  sidesIntersectsSphere: () => sidesIntersectsSphere
});
function create6() {
  return [
    { normal: [0, 1, 0], constant: 0 },
    { normal: [0, 1, 0], constant: 0 },
    { normal: [0, 1, 0], constant: 0 },
    { normal: [0, 1, 0], constant: 0 },
    { normal: [0, 1, 0], constant: 0 },
    { normal: [0, 1, 0], constant: 0 }
  ];
}
function clone4(f) {
  const p0 = f[0];
  const p1 = f[1];
  const p2 = f[2];
  const p3 = f[3];
  const p4 = f[4];
  const p5 = f[5];
  return [
    { normal: [p0.normal[0], p0.normal[1], p0.normal[2]], constant: p0.constant },
    { normal: [p1.normal[0], p1.normal[1], p1.normal[2]], constant: p1.constant },
    { normal: [p2.normal[0], p2.normal[1], p2.normal[2]], constant: p2.constant },
    { normal: [p3.normal[0], p3.normal[1], p3.normal[2]], constant: p3.constant },
    { normal: [p4.normal[0], p4.normal[1], p4.normal[2]], constant: p4.constant },
    { normal: [p5.normal[0], p5.normal[1], p5.normal[2]], constant: p5.constant }
  ];
}
function copy5(out, f) {
  copy4(out[0], f[0]);
  copy4(out[1], f[1]);
  copy4(out[2], f[2]);
  copy4(out[3], f[3]);
  copy4(out[4], f[4]);
  copy4(out[5], f[5]);
  return out;
}
function setFromViewProjectionMatrixNO(out, proj, view2) {
  const p0 = proj[0];
  const p1 = proj[1];
  const p2 = proj[2];
  const p3 = proj[3];
  const p4 = proj[4];
  const p5 = proj[5];
  const p6 = proj[6];
  const p7 = proj[7];
  const p8 = proj[8];
  const p9 = proj[9];
  const p10 = proj[10];
  const p11 = proj[11];
  const p12 = proj[12];
  const p13 = proj[13];
  const p14 = proj[14];
  const p15 = proj[15];
  const v0 = view2[0];
  const v1 = view2[1];
  const v2 = view2[2];
  const v3 = view2[3];
  const v4 = view2[4];
  const v5 = view2[5];
  const v6 = view2[6];
  const v7 = view2[7];
  const v8 = view2[8];
  const v9 = view2[9];
  const v10 = view2[10];
  const v11 = view2[11];
  const v12 = view2[12];
  const v13 = view2[13];
  const v14 = view2[14];
  const v15 = view2[15];
  const r00 = p0 * v0 + p4 * v1 + p8 * v2 + p12 * v3;
  const r01 = p0 * v4 + p4 * v5 + p8 * v6 + p12 * v7;
  const r02 = p0 * v8 + p4 * v9 + p8 * v10 + p12 * v11;
  const r03 = p0 * v12 + p4 * v13 + p8 * v14 + p12 * v15;
  const r10 = p1 * v0 + p5 * v1 + p9 * v2 + p13 * v3;
  const r11 = p1 * v4 + p5 * v5 + p9 * v6 + p13 * v7;
  const r12 = p1 * v8 + p5 * v9 + p9 * v10 + p13 * v11;
  const r13 = p1 * v12 + p5 * v13 + p9 * v14 + p13 * v15;
  const r20 = p2 * v0 + p6 * v1 + p10 * v2 + p14 * v3;
  const r21 = p2 * v4 + p6 * v5 + p10 * v6 + p14 * v7;
  const r22 = p2 * v8 + p6 * v9 + p10 * v10 + p14 * v11;
  const r23 = p2 * v12 + p6 * v13 + p10 * v14 + p14 * v15;
  const r30 = p3 * v0 + p7 * v1 + p11 * v2 + p15 * v3;
  const r31 = p3 * v4 + p7 * v5 + p11 * v6 + p15 * v7;
  const r32 = p3 * v8 + p7 * v9 + p11 * v10 + p15 * v11;
  const r33 = p3 * v12 + p7 * v13 + p11 * v14 + p15 * v15;
  let nx = r30 + r00;
  let ny = r31 + r01;
  let nz = r32 + r02;
  let c = r33 + r03;
  let inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[0].normal[0] = nx * inv;
  out[0].normal[1] = ny * inv;
  out[0].normal[2] = nz * inv;
  out[0].constant = c * inv;
  nx = r30 - r00;
  ny = r31 - r01;
  nz = r32 - r02;
  c = r33 - r03;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[1].normal[0] = nx * inv;
  out[1].normal[1] = ny * inv;
  out[1].normal[2] = nz * inv;
  out[1].constant = c * inv;
  nx = r30 + r10;
  ny = r31 + r11;
  nz = r32 + r12;
  c = r33 + r13;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[2].normal[0] = nx * inv;
  out[2].normal[1] = ny * inv;
  out[2].normal[2] = nz * inv;
  out[2].constant = c * inv;
  nx = r30 - r10;
  ny = r31 - r11;
  nz = r32 - r12;
  c = r33 - r13;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[3].normal[0] = nx * inv;
  out[3].normal[1] = ny * inv;
  out[3].normal[2] = nz * inv;
  out[3].constant = c * inv;
  nx = r30 + r20;
  ny = r31 + r21;
  nz = r32 + r22;
  c = r33 + r23;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[4].normal[0] = nx * inv;
  out[4].normal[1] = ny * inv;
  out[4].normal[2] = nz * inv;
  out[4].constant = c * inv;
  nx = r30 - r20;
  ny = r31 - r21;
  nz = r32 - r22;
  c = r33 - r23;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[5].normal[0] = nx * inv;
  out[5].normal[1] = ny * inv;
  out[5].normal[2] = nz * inv;
  out[5].constant = c * inv;
  return out;
}
function setFromViewProjectionMatrixZO(out, proj, view2) {
  const p0 = proj[0];
  const p1 = proj[1];
  const p2 = proj[2];
  const p3 = proj[3];
  const p4 = proj[4];
  const p5 = proj[5];
  const p6 = proj[6];
  const p7 = proj[7];
  const p8 = proj[8];
  const p9 = proj[9];
  const p10 = proj[10];
  const p11 = proj[11];
  const p12 = proj[12];
  const p13 = proj[13];
  const p14 = proj[14];
  const p15 = proj[15];
  const v0 = view2[0];
  const v1 = view2[1];
  const v2 = view2[2];
  const v3 = view2[3];
  const v4 = view2[4];
  const v5 = view2[5];
  const v6 = view2[6];
  const v7 = view2[7];
  const v8 = view2[8];
  const v9 = view2[9];
  const v10 = view2[10];
  const v11 = view2[11];
  const v12 = view2[12];
  const v13 = view2[13];
  const v14 = view2[14];
  const v15 = view2[15];
  const r00 = p0 * v0 + p4 * v1 + p8 * v2 + p12 * v3;
  const r01 = p0 * v4 + p4 * v5 + p8 * v6 + p12 * v7;
  const r02 = p0 * v8 + p4 * v9 + p8 * v10 + p12 * v11;
  const r03 = p0 * v12 + p4 * v13 + p8 * v14 + p12 * v15;
  const r10 = p1 * v0 + p5 * v1 + p9 * v2 + p13 * v3;
  const r11 = p1 * v4 + p5 * v5 + p9 * v6 + p13 * v7;
  const r12 = p1 * v8 + p5 * v9 + p9 * v10 + p13 * v11;
  const r13 = p1 * v12 + p5 * v13 + p9 * v14 + p13 * v15;
  const r20 = p2 * v0 + p6 * v1 + p10 * v2 + p14 * v3;
  const r21 = p2 * v4 + p6 * v5 + p10 * v6 + p14 * v7;
  const r22 = p2 * v8 + p6 * v9 + p10 * v10 + p14 * v11;
  const r23 = p2 * v12 + p6 * v13 + p10 * v14 + p14 * v15;
  const r30 = p3 * v0 + p7 * v1 + p11 * v2 + p15 * v3;
  const r31 = p3 * v4 + p7 * v5 + p11 * v6 + p15 * v7;
  const r32 = p3 * v8 + p7 * v9 + p11 * v10 + p15 * v11;
  const r33 = p3 * v12 + p7 * v13 + p11 * v14 + p15 * v15;
  let nx = r30 + r00;
  let ny = r31 + r01;
  let nz = r32 + r02;
  let c = r33 + r03;
  let inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[0].normal[0] = nx * inv;
  out[0].normal[1] = ny * inv;
  out[0].normal[2] = nz * inv;
  out[0].constant = c * inv;
  nx = r30 - r00;
  ny = r31 - r01;
  nz = r32 - r02;
  c = r33 - r03;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[1].normal[0] = nx * inv;
  out[1].normal[1] = ny * inv;
  out[1].normal[2] = nz * inv;
  out[1].constant = c * inv;
  nx = r30 + r10;
  ny = r31 + r11;
  nz = r32 + r12;
  c = r33 + r13;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[2].normal[0] = nx * inv;
  out[2].normal[1] = ny * inv;
  out[2].normal[2] = nz * inv;
  out[2].constant = c * inv;
  nx = r30 - r10;
  ny = r31 - r11;
  nz = r32 - r12;
  c = r33 - r13;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[3].normal[0] = nx * inv;
  out[3].normal[1] = ny * inv;
  out[3].normal[2] = nz * inv;
  out[3].constant = c * inv;
  nx = r20;
  ny = r21;
  nz = r22;
  c = r23;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[4].normal[0] = nx * inv;
  out[4].normal[1] = ny * inv;
  out[4].normal[2] = nz * inv;
  out[4].constant = c * inv;
  nx = r30 - r20;
  ny = r31 - r21;
  nz = r32 - r22;
  c = r33 - r23;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[5].normal[0] = nx * inv;
  out[5].normal[1] = ny * inv;
  out[5].normal[2] = nz * inv;
  out[5].constant = c * inv;
  return out;
}
function setFromViewProjectionMatrixSides(out, proj, view2) {
  const p0 = proj[0];
  const p1 = proj[1];
  const p3 = proj[3];
  const p4 = proj[4];
  const p5 = proj[5];
  const p7 = proj[7];
  const p8 = proj[8];
  const p9 = proj[9];
  const p11 = proj[11];
  const p12 = proj[12];
  const p13 = proj[13];
  const p15 = proj[15];
  const v0 = view2[0];
  const v1 = view2[1];
  const v2 = view2[2];
  const v3 = view2[3];
  const v4 = view2[4];
  const v5 = view2[5];
  const v6 = view2[6];
  const v7 = view2[7];
  const v8 = view2[8];
  const v9 = view2[9];
  const v10 = view2[10];
  const v11 = view2[11];
  const v12 = view2[12];
  const v13 = view2[13];
  const v14 = view2[14];
  const v15 = view2[15];
  const r00 = p0 * v0 + p4 * v1 + p8 * v2 + p12 * v3;
  const r01 = p0 * v4 + p4 * v5 + p8 * v6 + p12 * v7;
  const r02 = p0 * v8 + p4 * v9 + p8 * v10 + p12 * v11;
  const r03 = p0 * v12 + p4 * v13 + p8 * v14 + p12 * v15;
  const r10 = p1 * v0 + p5 * v1 + p9 * v2 + p13 * v3;
  const r11 = p1 * v4 + p5 * v5 + p9 * v6 + p13 * v7;
  const r12 = p1 * v8 + p5 * v9 + p9 * v10 + p13 * v11;
  const r13 = p1 * v12 + p5 * v13 + p9 * v14 + p13 * v15;
  const r30 = p3 * v0 + p7 * v1 + p11 * v2 + p15 * v3;
  const r31 = p3 * v4 + p7 * v5 + p11 * v6 + p15 * v7;
  const r32 = p3 * v8 + p7 * v9 + p11 * v10 + p15 * v11;
  const r33 = p3 * v12 + p7 * v13 + p11 * v14 + p15 * v15;
  let nx = r30 + r00;
  let ny = r31 + r01;
  let nz = r32 + r02;
  let c = r33 + r03;
  let inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[0].normal[0] = nx * inv;
  out[0].normal[1] = ny * inv;
  out[0].normal[2] = nz * inv;
  out[0].constant = c * inv;
  nx = r30 - r00;
  ny = r31 - r01;
  nz = r32 - r02;
  c = r33 - r03;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[1].normal[0] = nx * inv;
  out[1].normal[1] = ny * inv;
  out[1].normal[2] = nz * inv;
  out[1].constant = c * inv;
  nx = r30 + r10;
  ny = r31 + r11;
  nz = r32 + r12;
  c = r33 + r13;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[2].normal[0] = nx * inv;
  out[2].normal[1] = ny * inv;
  out[2].normal[2] = nz * inv;
  out[2].constant = c * inv;
  nx = r30 - r10;
  ny = r31 - r11;
  nz = r32 - r12;
  c = r33 - r13;
  inv = nx * nx + ny * ny + nz * nz;
  if (inv > 0) inv = 1 / Math.sqrt(inv);
  out[3].normal[0] = nx * inv;
  out[3].normal[1] = ny * inv;
  out[3].normal[2] = nz * inv;
  out[3].constant = c * inv;
  return out;
}
function intersectsSphere3(f, s) {
  const cx = s.center[0];
  const cy = s.center[1];
  const cz = s.center[2];
  const r = s.radius;
  for (let i = 0; i < 6; i++) {
    const p = f[i];
    if (p.normal[0] * cx + p.normal[1] * cy + p.normal[2] * cz + p.constant < -r) return false;
  }
  return true;
}
function sidesIntersectsSphere(f, s) {
  const cx = s.center[0];
  const cy = s.center[1];
  const cz = s.center[2];
  const r = s.radius;
  for (let i = 0; i < 4; i++) {
    const p = f[i];
    if (p.normal[0] * cx + p.normal[1] * cy + p.normal[2] * cz + p.constant < -r) return false;
  }
  return true;
}
function intersectsBox33(f, box) {
  const minX = box[0];
  const minY = box[1];
  const minZ = box[2];
  const maxX = box[3];
  const maxY = box[4];
  const maxZ = box[5];
  for (let i = 0; i < 6; i++) {
    const nx = f[i].normal[0];
    const ny = f[i].normal[1];
    const nz = f[i].normal[2];
    const px = nx >= 0 ? maxX : minX;
    const py = ny >= 0 ? maxY : minY;
    const pz = nz >= 0 ? maxZ : minZ;
    if (nx * px + ny * py + nz * pz + f[i].constant < 0) return false;
  }
  return true;
}
function sidesIntersectsBox3(f, box) {
  const minX = box[0];
  const minY = box[1];
  const minZ = box[2];
  const maxX = box[3];
  const maxY = box[4];
  const maxZ = box[5];
  for (let i = 0; i < 4; i++) {
    const nx = f[i].normal[0];
    const ny = f[i].normal[1];
    const nz = f[i].normal[2];
    const px = nx >= 0 ? maxX : minX;
    const py = ny >= 0 ? maxY : minY;
    const pz = nz >= 0 ? maxZ : minZ;
    if (nx * px + ny * py + nz * pz + f[i].constant < 0) return false;
  }
  return true;
}
function containsPoint2(f, p) {
  const x = p[0];
  const y = p[1];
  const z = p[2];
  for (let i = 0; i < 6; i++) {
    const n = f[i].normal;
    if (n[0] * x + n[1] * y + n[2] * z + f[i].constant < 0) return false;
  }
  return true;
}
function sidesContainsPoint(f, p) {
  const x = p[0];
  const y = p[1];
  const z = p[2];
  for (let i = 0; i < 4; i++) {
    const n = f[i].normal;
    if (n[0] * x + n[1] * y + n[2] * z + f[i].constant < 0) return false;
  }
  return true;
}
function intersectsRay(f, origin, direction) {
  const ox = origin[0];
  const oy = origin[1];
  const oz = origin[2];
  const dx = direction[0];
  const dy = direction[1];
  const dz = direction[2];
  let tmin = 0;
  let tmax = Number.POSITIVE_INFINITY;
  for (let i = 0; i < 6; i++) {
    const nx = f[i].normal[0];
    const ny = f[i].normal[1];
    const nz = f[i].normal[2];
    const s0 = nx * ox + ny * oy + nz * oz + f[i].constant;
    const r = nx * dx + ny * dy + nz * dz;
    if (Math.abs(r) < 1e-10) {
      if (s0 < 0) return false;
    } else {
      const t = -s0 / r;
      if (r > 0) {
        if (t > tmin) tmin = t;
      } else {
        if (t < tmax) tmax = t;
      }
    }
    if (tmin > tmax) return false;
  }
  return true;
}
function sidesIntersectsRay(f, origin, direction) {
  const ox = origin[0];
  const oy = origin[1];
  const oz = origin[2];
  const dx = direction[0];
  const dy = direction[1];
  const dz = direction[2];
  let tmin = 0;
  let tmax = Number.POSITIVE_INFINITY;
  for (let i = 0; i < 4; i++) {
    const nx = f[i].normal[0];
    const ny = f[i].normal[1];
    const nz = f[i].normal[2];
    const s0 = nx * ox + ny * oy + nz * oz + f[i].constant;
    const r = nx * dx + ny * dy + nz * dz;
    if (Math.abs(r) < 1e-10) {
      if (s0 < 0) return false;
    } else {
      const t = -s0 / r;
      if (r > 0) {
        if (t > tmin) tmin = t;
      } else {
        if (t < tmax) tmax = t;
      }
    }
    if (tmin > tmax) return false;
  }
  return true;
}
function corners(out, f) {
  intersect2(out[0], f[4], f[0], f[2]);
  intersect2(out[1], f[4], f[0], f[3]);
  intersect2(out[2], f[4], f[1], f[3]);
  intersect2(out[3], f[4], f[1], f[2]);
  intersect2(out[4], f[5], f[0], f[2]);
  intersect2(out[5], f[5], f[0], f[3]);
  intersect2(out[6], f[5], f[1], f[3]);
  intersect2(out[7], f[5], f[1], f[2]);
  return out;
}

// ../../../preview/node_modules/.pnpm/dashcat@https+++codeload.github.com+isaac-mason+dashcat+tar.gz+303478bc4dd20cec56b0e4f2f58cfdc1a79e172d/node_modules/dashcat/dist/index.js
function el(tag, className, props, children) {
  const node2 = document.createElement(tag);
  if (className)
    node2.className = className;
  if (props)
    Object.assign(node2, props);
  if (children) {
    for (const child of children) {
      node2.append(child);
    }
  }
  return node2;
}
function on(target, type, handler, options) {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}
function clamp(n, min4, max4) {
  return n < min4 ? min4 : n > max4 ? max4 : n;
}
function snap(n, step2) {
  if (step2 <= 0)
    return n;
  return Math.round(n / step2) * step2;
}
function decimalsForStep(step2) {
  if (!Number.isFinite(step2) || step2 <= 0)
    return 3;
  const s = String(step2);
  const dot3 = s.indexOf(".");
  return dot3 === -1 ? 0 : s.length - dot3 - 1;
}
function base(ctx, prop, label = prop.name ?? "") {
  const changeHandlers = [];
  const finishHandlers = [];
  const editStartHandlers = [];
  const disposers = [];
  let editing = false;
  let render = () => {
  };
  let viewFn;
  let resetFn;
  let stopListen;
  let stopShow;
  let stopDisable;
  const labelEl = el("div", "dc-label", { textContent: label, title: label });
  const controlEl = el("div", "dc-control");
  const row = el("div", "dc-row", void 0, [labelEl, controlEl]);
  const fire = (value, finished) => {
    if (!editing) {
      editing = true;
      for (const fn of editStartHandlers)
        fn(value);
    }
    for (const fn of changeHandlers)
      fn(value);
    if (finished) {
      editing = false;
      for (const fn of finishHandlers)
        fn(value);
    }
  };
  const handle = {
    row,
    get: () => prop.get(),
    set(value, finished = true) {
      prop.set?.(value);
      render();
      fire(value, finished);
      return handle;
    },
    onChange(fn) {
      changeHandlers.push(fn);
      return handle;
    },
    onFinishChange(fn) {
      finishHandlers.push(fn);
      return handle;
    },
    onEditStart(fn) {
      editStartHandlers.push(fn);
      return handle;
    },
    name(text2) {
      labelEl.textContent = text2;
      labelEl.title = text2;
      return handle;
    },
    hint(text2) {
      row.title = text2;
      return handle;
    },
    listen(enable = true) {
      stopListen?.();
      stopListen = void 0;
      if (!enable)
        return handle;
      if (prop.subscribe) {
        stopListen = prop.subscribe(render);
      } else {
        let last2 = snapshot(prop.get());
        stopListen = ctx.ticker.add(() => {
          const current = prop.get();
          if (!same(current, last2)) {
            last2 = snapshot(current);
            render();
          }
        });
      }
      return handle;
    },
    show(visible) {
      stopShow?.();
      stopShow = void 0;
      if (typeof visible === "function") {
        const update = () => row.classList.toggle("dc-row--hidden", !visible());
        update();
        stopShow = ctx.ticker.add(update);
      } else {
        row.classList.toggle("dc-row--hidden", !visible);
      }
      return handle;
    },
    disable(disabled = true) {
      stopDisable?.();
      stopDisable = void 0;
      if (typeof disabled === "function") {
        const update = () => row.classList.toggle("dc-row--disabled", disabled());
        update();
        stopDisable = ctx.ticker.add(update);
      } else {
        row.classList.toggle("dc-row--disabled", disabled);
      }
      return handle;
    },
    view(which) {
      viewFn?.(which);
      return handle;
    },
    reset() {
      resetFn?.();
      render();
      return handle;
    },
    refresh() {
      render();
      return handle;
    },
    destroy() {
      stopListen?.();
      stopShow?.();
      stopDisable?.();
      for (const dispose of disposers)
        dispose();
      row.remove();
    }
  };
  return {
    row,
    labelEl,
    controlEl,
    handle,
    render(fn) {
      render = fn;
    },
    onDispose(fn) {
      disposers.push(fn);
    },
    fire,
    setView(fn) {
      viewFn = fn;
    },
    setReset(fn) {
      resetFn = fn;
    }
  };
}
function snapshot(value) {
  return Array.isArray(value) ? [...value] : value;
}
function same(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length)
      return false;
    for (let i = 0; i < a.length; i++)
      if (a[i] !== b[i])
        return false;
    return true;
  }
  return a === b;
}
function boolean(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    const box = el("button", "dc-check", { type: "button", role: "checkbox" });
    b.onDispose(on(box, "click", () => b.handle.set(!prop.get(), true)));
    b.controlEl.append(box);
    b.render(() => {
      const on_ = Boolean(prop.get());
      box.classList.toggle("dc-check--on", on_);
      box.setAttribute("aria-checked", String(on_));
      box.textContent = on_ ? "\u2713" : "";
    });
    b.handle.refresh();
    return b.handle;
  };
}
function button(label, action) {
  return (ctx, prop) => {
    const b = base(ctx, prop, "");
    b.labelEl.remove();
    const btn = el("button", "dc-button", { type: "button", textContent: label });
    b.onDispose(on(btn, "click", () => {
      action();
      b.fire(void 0, true);
    }));
    b.controlEl.append(btn);
    return b.handle;
  };
}
function buttonGroup(actions) {
  return (ctx, prop) => {
    const b = base(ctx, prop, "");
    b.labelEl.remove();
    for (const [label, action] of Object.entries(actions)) {
      const btn = el("button", "dc-button", { type: "button", textContent: label });
      b.onDispose(on(btn, "click", () => {
        action();
        b.fire(void 0, true);
      }));
      b.controlEl.append(btn);
    }
    return b.handle;
  };
}
function openPopover(anchor, content, opts) {
  const pop = el("div", "dc-popover", void 0, [content]);
  opts.layer.append(pop);
  const a = anchor.getBoundingClientRect();
  pop.style.left = `${a.left}px`;
  pop.style.top = `${a.bottom + 4}px`;
  const r = pop.getBoundingClientRect();
  if (r.right > window.innerWidth)
    pop.style.left = `${Math.max(4, window.innerWidth - r.width - 4)}px`;
  if (r.bottom > window.innerHeight)
    pop.style.top = `${Math.max(4, a.top - r.height - 4)}px`;
  let closed = false;
  const onDown = (e) => {
    const t = e.target;
    if (pop.contains(t) || anchor.contains(t))
      return;
    close();
  };
  const onKey = (e) => {
    if (e.key === "Escape")
      close();
  };
  const close = () => {
    if (closed)
      return;
    closed = true;
    window.removeEventListener("pointerdown", onDown, true);
    window.removeEventListener("keydown", onKey);
    pop.remove();
    opts.onClose?.();
  };
  setTimeout(() => {
    if (closed)
      return;
    window.addEventListener("pointerdown", onDown, true);
    window.addEventListener("keydown", onKey);
  }, 0);
  return close;
}
function tooltip(anchor, content, layer) {
  let tip = null;
  let timer = 0;
  const hide = () => {
    clearTimeout(timer);
    timer = 0;
    tip?.remove();
    tip = null;
  };
  const show = () => {
    if (tip)
      return;
    tip = el("div", "dc-popover dc-tip");
    tip.innerHTML = content;
    layer.append(tip);
    const a = anchor.getBoundingClientRect();
    const r = tip.getBoundingClientRect();
    const left = Math.max(4, Math.min(a.left + a.width / 2 - r.width / 2, window.innerWidth - r.width - 4));
    const above = a.top - r.height - 6;
    tip.style.left = `${left}px`;
    tip.style.top = `${above > 4 ? above : a.bottom + 6}px`;
  };
  const enter = () => {
    timer = window.setTimeout(show, 350);
  };
  anchor.addEventListener("pointerenter", enter);
  anchor.addEventListener("pointerleave", hide);
  anchor.addEventListener("pointerdown", hide);
  return () => {
    hide();
    anchor.removeEventListener("pointerenter", enter);
    anchor.removeEventListener("pointerleave", hide);
    anchor.removeEventListener("pointerdown", hide);
  };
}
var srgbToLinear = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
var linearToSrgb = (c) => c <= 31308e-7 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
var toHex = (srgb) => {
  const byte = (v) => clamp(Math.round(v * 255), 0, 255).toString(16).padStart(2, "0");
  return `#${byte(srgb[0])}${byte(srgb[1])}${byte(srgb[2])}`;
};
var parseHex = (input) => {
  let s = input.trim().replace(/^#/, "");
  if (s.length === 3)
    s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  if (!/^[0-9a-fA-F]{6}$/.test(s))
    return null;
  const n = Number.parseInt(s, 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
};
function rgbToHsv(r, g, b) {
  const max4 = Math.max(r, g, b);
  const min4 = Math.min(r, g, b);
  const d2 = max4 - min4;
  let h = 0;
  if (d2 !== 0) {
    if (max4 === r)
      h = (g - b) / d2 % 6;
    else if (max4 === g)
      h = (b - r) / d2 + 2;
    else
      h = (r - g) / d2 + 4;
    h *= 60;
    if (h < 0)
      h += 360;
  }
  return [h, max4 === 0 ? 0 : d2 / max4, max4];
}
function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(h / 60 % 2 - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60)
    [r, g] = [c, x];
  else if (h < 120)
    [r, g] = [x, c];
  else if (h < 180)
    [g, b] = [c, x];
  else if (h < 240)
    [g, b] = [x, c];
  else if (h < 300)
    [r, b] = [x, c];
  else
    [r, b] = [c, x];
  return [r + m, g + m, b + m];
}
function color(opts = {}) {
  return (ctx, prop) => {
    const linear = (opts.space ?? "linear") === "linear";
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    const readSrgb = () => {
      const a = prop.get();
      return [linear ? linearToSrgb(a[0]) : a[0], linear ? linearToSrgb(a[1]) : a[1], linear ? linearToSrgb(a[2]) : a[2]];
    };
    const writeSrgb = (srgb, finished) => {
      const a = prop.get();
      for (let i = 0; i < 3; i++)
        a[i] = linear ? srgbToLinear(clamp(srgb[i], 0, 1)) : clamp(srgb[i], 0, 1);
      b.handle.set(a, finished);
    };
    const swatch = el("button", "dc-swatch", { type: "button" });
    const hex = el("input", "dc-input dc-color-hex", { type: "text", spellcheck: false });
    b.controlEl.append(el("div", "dc-color", void 0, [swatch, hex]));
    on(hex, "change", () => {
      const v = parseHex(hex.value);
      if (v)
        writeSrgb(v, true);
      else
        b.handle.refresh();
    });
    let closePicker;
    const openPicker = () => {
      closePicker?.();
      const srgb = readSrgb();
      let [h, s, v] = rgbToHsv(srgb[0], srgb[1], srgb[2]);
      const cursor = el("div", "dc-cp-cursor");
      const sv = el("div", "dc-cp-sv", void 0, [cursor]);
      const hueCursor = el("div", "dc-cp-hue-cursor");
      const hueStrip = el("div", "dc-cp-hue", void 0, [hueCursor]);
      const content = el("div", "dc-cp", void 0, [sv, hueStrip]);
      const paint2 = (finished, write = true) => {
        sv.style.backgroundColor = `hsl(${h}, 100%, 50%)`;
        cursor.style.left = `${s * 100}%`;
        cursor.style.top = `${(1 - v) * 100}%`;
        hueCursor.style.left = `${h / 360 * 100}%`;
        if (write)
          writeSrgb(hsvToRgb(h, s, v), finished);
      };
      const dragSV = (e) => {
        const r = sv.getBoundingClientRect();
        s = clamp((e.clientX - r.left) / r.width, 0, 1);
        v = clamp(1 - (e.clientY - r.top) / r.height, 0, 1);
        paint2(false);
      };
      const dragHue = (e) => {
        const r = hueStrip.getBoundingClientRect();
        h = clamp((e.clientX - r.left) / r.width, 0, 1) * 360;
        paint2(false);
      };
      const drag = (elmt, fn) => on(elmt, "pointerdown", (e) => {
        e.preventDefault();
        fn(e);
        const mv = (ev) => fn(ev);
        const up = () => {
          paint2(true);
          window.removeEventListener("pointermove", mv);
          window.removeEventListener("pointerup", up);
        };
        window.addEventListener("pointermove", mv);
        window.addEventListener("pointerup", up);
      });
      drag(sv, dragSV);
      drag(hueStrip, dragHue);
      paint2(false, false);
      closePicker = openPopover(swatch, content, {
        layer: ctx.layer,
        onClose: () => {
          closePicker = void 0;
        }
      });
    };
    on(swatch, "click", openPicker);
    b.onDispose(() => closePicker?.());
    b.render(() => {
      const hx = toHex(readSrgb());
      swatch.style.background = hx;
      if (ctx.doc.activeElement !== hex)
        hex.value = hx;
    });
    b.handle.refresh();
    return b.handle;
  };
}
function html(markup) {
  return (ctx, prop) => {
    const b = base(ctx, prop, "");
    b.labelEl.remove();
    b.controlEl.innerHTML = markup;
    return b.handle;
  };
}
function element(node2) {
  return (ctx, prop) => {
    const b = base(ctx, prop, "");
    b.labelEl.remove();
    b.controlEl.append(node2);
    return b.handle;
  };
}
function scrub(input, opts) {
  const down = (e) => {
    if (e.button !== 0)
      return;
    if (document.activeElement === input)
      return;
    e.preventDefault();
    const step2 = opts.step && opts.step > 0 ? opts.step : 1;
    let raw = opts.get();
    let total = 0;
    let moved = false;
    const move = (ev) => {
      const dx = ev.movementX || 0;
      total += dx;
      if (!moved && Math.abs(total) < 3)
        return;
      moved = true;
      const speed = ev.shiftKey ? 5 : ev.altKey ? 0.2 : 1;
      raw += dx * step2 * speed;
      let v = snap(raw, step2);
      if (opts.min !== void 0)
        v = Math.max(opts.min, v);
      if (opts.max !== void 0)
        v = Math.min(opts.max, v);
      opts.set(v, false);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.body.style.cursor = "";
      if (moved)
        opts.set(opts.get(), true);
      else {
        input.focus();
        input.select();
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    document.body.style.cursor = "ew-resize";
  };
  input.addEventListener("pointerdown", down);
  input.classList.add("dc-scrub");
  return () => input.removeEventListener("pointerdown", down);
}
function interval(opts = {}) {
  return (ctx, prop) => {
    const min4 = opts.min ?? 0;
    const max4 = opts.max ?? 1;
    const step2 = opts.step ?? ((max4 - min4) / 100 || 0.01);
    const decimals = decimalsForStep(step2);
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    b.row.classList.add("dc-row--stacked");
    const posOf = (v) => max4 > min4 ? clamp((v - min4) / (max4 - min4), 0, 1) : 0;
    const setPair = (lo, hi, finished) => {
      lo = clamp(snap(lo, step2), min4, max4);
      hi = clamp(snap(hi, step2), min4, max4);
      if (lo > hi)
        [lo, hi] = [hi, lo];
      const a = prop.get();
      a[0] = lo;
      a[1] = hi;
      b.handle.set(a, finished);
    };
    const loInput = el("input", "dc-input dc-input--num", { type: "number", step: String(step2) });
    const hiInput = el("input", "dc-input dc-input--num", { type: "number", step: String(step2) });
    const fill = el("div", "dc-slider-fill");
    const loThumb = el("div", "dc-slider-thumb");
    const hiThumb = el("div", "dc-slider-thumb");
    const track = el("div", "dc-slider", void 0, [fill, loThumb, hiThumb]);
    b.controlEl.append(loInput, track, hiInput);
    const dragTo = (which, clientX, finished) => {
      const r = track.getBoundingClientRect();
      const t = r.width > 0 ? clamp((clientX - r.left) / r.width, 0, 1) : 0;
      const v = min4 + t * (max4 - min4);
      const a = prop.get();
      if (which === "lo")
        setPair(v, a[1], finished);
      else
        setPair(a[0], v, finished);
    };
    on(track, "pointerdown", (e) => {
      e.preventDefault();
      const r = track.getBoundingClientRect();
      const t = (e.clientX - r.left) / r.width;
      const a = prop.get();
      const which = Math.abs(t - posOf(a[0])) <= Math.abs(t - posOf(a[1])) ? "lo" : "hi";
      dragTo(which, e.clientX, false);
      const mv = (ev) => dragTo(which, ev.clientX, false);
      const up = (ev) => {
        dragTo(which, ev.clientX, true);
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", up);
    });
    on(loInput, "change", () => setPair(Number(loInput.value), prop.get()[1], true));
    on(hiInput, "change", () => setPair(prop.get()[0], Number(hiInput.value), true));
    b.onDispose(scrub(loInput, { get: () => prop.get()[0], set: (v, f) => setPair(v, prop.get()[1], f), step: step2, min: min4, max: max4 }));
    b.onDispose(scrub(hiInput, { get: () => prop.get()[1], set: (v, f) => setPair(prop.get()[0], v, f), step: step2, min: min4, max: max4 }));
    b.render(() => {
      const a = prop.get();
      if (!a)
        return;
      const lo = posOf(a[0]);
      const hi = posOf(a[1]);
      loThumb.style.left = `${lo * 100}%`;
      hiThumb.style.left = `${hi * 100}%`;
      fill.style.left = `${lo * 100}%`;
      fill.style.width = `${Math.max(0, hi - lo) * 100}%`;
      if (ctx.doc.activeElement !== loInput)
        loInput.value = a[0].toFixed(decimals);
      if (ctx.doc.activeElement !== hiInput)
        hiInput.value = a[1].toFixed(decimals);
    });
    b.handle.refresh();
    return b.handle;
  };
}
function build(ranged, opts) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    const { min: min4, max: max4 } = opts;
    const step2 = opts.step ?? 1;
    const decimals = opts.step !== void 0 ? decimalsForStep(step2) : 3;
    const format = opts.format ?? ((v) => Number.isFinite(v) ? v.toFixed(decimals) : String(v));
    const commit = (raw, finished) => {
      let n = raw;
      if (!Number.isFinite(n))
        n = min4 ?? 0;
      if (opts.step !== void 0)
        n = snap(n, step2);
      if (min4 !== void 0)
        n = Math.max(min4, n);
      if (max4 !== void 0)
        n = Math.min(max4, n);
      b.handle.set(n, finished);
    };
    const isSlider = ranged && min4 !== void 0 && max4 !== void 0;
    if (isSlider) {
      const input = el("input", "dc-input dc-slidernum", { type: "number" });
      input.step = String(opts.step ?? (max4 - min4) / 100);
      input.min = String(min4);
      input.max = String(max4);
      on(input, "input", () => commit(Number(input.value), false));
      on(input, "change", () => commit(Number(input.value), true));
      const setFromX = (clientX, finished) => {
        const r = input.getBoundingClientRect();
        commit(min4 + clamp((clientX - r.left) / r.width, 0, 1) * (max4 - min4), finished);
      };
      on(input, "pointerdown", (e) => {
        if (ctx.doc.activeElement === input)
          return;
        e.preventDefault();
        const startX = e.clientX;
        let moved = false;
        const move = (ev) => {
          if (!moved && Math.abs(ev.clientX - startX) < 3)
            return;
          moved = true;
          setFromX(ev.clientX, false);
        };
        const up = (ev) => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          if (moved)
            setFromX(ev.clientX, true);
          else {
            input.focus();
            input.select();
          }
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });
      b.controlEl.append(input);
      b.render(() => {
        const v = prop.get();
        if (ctx.doc.activeElement !== input)
          input.value = format(v);
        const t = clamp((v - min4) / (max4 - min4), 0, 1) * 100;
        input.style.background = `linear-gradient(to right, var(--dc-fill) ${t}%, var(--dc-surface-muted) ${t}%)`;
      });
    } else {
      const input = el("input", "dc-input dc-input--num", { type: "number" });
      if (opts.step !== void 0)
        input.step = String(step2);
      if (min4 !== void 0)
        input.min = String(min4);
      if (max4 !== void 0)
        input.max = String(max4);
      on(input, "input", () => commit(Number(input.value), false));
      on(input, "change", () => commit(Number(input.value), true));
      b.onDispose(scrub(input, { get: () => prop.get(), set: commit, step: step2, min: min4, max: max4 }));
      b.controlEl.append(input);
      b.render(() => {
        const v = prop.get();
        if (ctx.doc.activeElement !== input)
          input.value = format(v);
      });
    }
    b.handle.refresh();
    return b.handle;
  };
}
function number(opts = {}) {
  return build(false, opts);
}
function slider(opts = {}) {
  return build(true, opts);
}
var RAD2DEG = 180 / Math.PI;
var DEG2RAD = Math.PI / 180;
function quatToEuler(q) {
  const [x, y, z, w] = q;
  const m11 = 1 - 2 * (y * y + z * z);
  const m12 = 2 * (x * y - w * z);
  const m13 = 2 * (x * z + w * y);
  const m22 = 1 - 2 * (x * x + z * z);
  const m23 = 2 * (y * z - w * x);
  const m32 = 2 * (y * z + w * x);
  const m33 = 1 - 2 * (x * x + y * y);
  const ey = Math.asin(clamp(m13, -1, 1));
  if (Math.abs(m13) < 0.9999999)
    return [Math.atan2(-m23, m33), ey, Math.atan2(-m12, m11)];
  return [Math.atan2(m32, m22), ey, 0];
}
function eulerToQuat(ex, ey, ez, out) {
  const c1 = Math.cos(ex / 2);
  const s1 = Math.sin(ex / 2);
  const c2 = Math.cos(ey / 2);
  const s2 = Math.sin(ey / 2);
  const c3 = Math.cos(ez / 2);
  const s3 = Math.sin(ez / 2);
  out[0] = s1 * c2 * c3 + c1 * s2 * s3;
  out[1] = c1 * s2 * c3 - s1 * c2 * s3;
  out[2] = c1 * c2 * s3 + s1 * s2 * c3;
  out[3] = c1 * c2 * c3 - s1 * s2 * s3;
}
function rotation(asEuler, opts) {
  return (ctx, prop) => {
    const step2 = opts.step ?? (asEuler ? 1 : 0.01);
    const axes = asEuler ? ["x\xB0", "y\xB0", "z\xB0"] : ["x", "y", "z", "w"];
    const decimals = asEuler ? 1 : 3;
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    b.row.classList.add("dc-row--stacked");
    const inputs = [];
    const grid = el("div", "dc-vec");
    axes.forEach((axis) => {
      const input = el("input", "dc-input", { type: "number", step: String(step2) });
      b.onDispose(on(input, "input", () => commit(false)));
      b.onDispose(on(input, "change", () => commit(true)));
      b.onDispose(scrub(input, {
        get: () => Number(input.value) || 0,
        set: (v, finished) => {
          input.value = v.toFixed(decimals);
          commit(finished);
        },
        step: step2
      }));
      inputs.push(input);
      grid.append(el("div", "dc-vec-field", void 0, [el("span", "dc-vec-axis", { textContent: axis }), input]));
    });
    b.controlEl.append(grid);
    const commit = (finished) => {
      const q = prop.get();
      const raw = inputs.map((input) => Number.isFinite(Number(input.value)) ? Number(input.value) : 0);
      if (asEuler) {
        eulerToQuat(raw[0] * DEG2RAD, raw[1] * DEG2RAD, raw[2] * DEG2RAD, q);
      } else {
        for (let i = 0; i < 4; i++)
          q[i] = snap(raw[i], step2);
      }
      b.handle.set(q, finished);
    };
    b.render(() => {
      const q = prop.get();
      if (!q)
        return;
      const values = asEuler ? quatToEuler(q).map((r) => r * RAD2DEG) : q;
      for (let i = 0; i < inputs.length; i++) {
        if (ctx.doc.activeElement === inputs[i])
          continue;
        inputs[i].value = (values[i] ?? 0).toFixed(decimals);
      }
    });
    b.handle.refresh();
    return b.handle;
  };
}
function euler(opts = {}) {
  return rotation(true, opts);
}
function quaternion(opts = {}) {
  return rotation(false, opts);
}
function select(opts) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    const entries = Array.isArray(opts.options) ? opts.options.map((v) => [String(v), v]) : Object.entries(opts.options);
    const labelEl = el("span", "dc-select-label");
    const trigger = el("button", "dc-select", { type: "button" }, [labelEl, el("span", "dc-select-caret", { textContent: "\u25BE" })]);
    b.controlEl.append(trigger);
    let close;
    on(trigger, "click", () => {
      if (close) {
        close();
        return;
      }
      const list = el("div", "dc-select-list");
      for (const [label, value] of entries) {
        const item = el("div", `dc-select-option${value === prop.get() ? " dc-select-option--on" : ""}`, { textContent: label });
        on(item, "click", () => {
          b.handle.set(value, true);
          close?.();
        });
        list.append(item);
      }
      list.style.minWidth = `${trigger.offsetWidth}px`;
      close = openPopover(trigger, list, {
        layer: ctx.layer,
        onClose: () => {
          close = void 0;
        }
      });
    });
    b.onDispose(() => close?.());
    b.render(() => {
      const cur = prop.get();
      const found = entries.find(([, v]) => v === cur);
      labelEl.textContent = found ? found[0] : "";
    });
    b.handle.refresh();
    return b.handle;
  };
}
function switchControl(controls2, opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    const children = controls2.map((control) => control(ctx, prop));
    for (const child of children)
      child.name("");
    if (children.some((c) => c.row.classList.contains("dc-row--stacked"))) {
      b.row.classList.add("dc-row--stacked");
    }
    const views = opts.views ?? controls2.map((_, i) => String(i + 1));
    let active = 0;
    const toggle = el("button", "dc-switch-toggle", { type: "button" });
    const stack = el("div", "dc-switch");
    for (const child of children)
      stack.append(child.row);
    b.controlEl.append(toggle, stack);
    const setActive = (i) => {
      active = (i % children.length + children.length) % children.length;
      toggle.textContent = views[active];
      children.forEach((child, idx) => {
        child.row.classList.toggle("dc-row--hidden", idx !== active);
      });
    };
    b.onDispose(on(toggle, "click", () => setActive(active + 1)));
    b.setView((which) => {
      const i = typeof which === "number" ? which : views.indexOf(String(which));
      if (i >= 0)
        setActive(i);
    });
    setActive(0);
    b.render(() => children[active].refresh());
    return b.handle;
  };
}
function text(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    const input = el("input", "dc-input", { type: "text", placeholder: opts.placeholder ?? "" });
    b.onDispose(on(input, "input", () => b.handle.set(input.value, false)));
    b.onDispose(on(input, "change", () => b.handle.set(input.value, true)));
    b.controlEl.append(input);
    b.render(() => {
      const v = String(prop.get() ?? "");
      if (ctx.doc.activeElement !== input)
        input.value = v;
    });
    b.handle.refresh();
    return b.handle;
  };
}
var LINK_ICON = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
function vecControl(defaultAxes, enablePad) {
  return (opts = {}) => (ctx, prop) => {
    const axes = opts.axes ?? defaultAxes;
    const step2 = opts.step ?? 0.01;
    const decimals = decimalsForStep(step2);
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    b.row.classList.add("dc-row--stacked");
    let locked = false;
    const commit = (index2, raw, finished) => {
      let n = raw;
      if (!Number.isFinite(n))
        n = 0;
      n = snap(n, step2);
      if (opts.min !== void 0)
        n = Math.max(opts.min, n);
      if (opts.max !== void 0)
        n = Math.min(opts.max, n);
      const current = prop.get();
      if (locked) {
        const delta = n - current[index2];
        for (let j = 0; j < current.length; j++)
          current[j] += delta;
      } else {
        current[index2] = n;
      }
      b.handle.set(current, finished);
    };
    const inputs = [];
    const grid = el("div", "dc-vec");
    axes.forEach((axis, i) => {
      const input = el("input", "dc-input", { type: "number", step: String(step2) });
      if (opts.min !== void 0)
        input.min = String(opts.min);
      if (opts.max !== void 0)
        input.max = String(opts.max);
      b.onDispose(on(input, "input", () => commit(i, Number(input.value), false)));
      b.onDispose(on(input, "change", () => commit(i, Number(input.value), true)));
      b.onDispose(scrub(input, {
        get: () => prop.get()?.[i] ?? 0,
        set: (v, finished) => commit(i, v, finished),
        step: step2,
        min: opts.min,
        max: opts.max
      }));
      inputs.push(input);
      grid.append(el("div", "dc-vec-field", void 0, [el("span", "dc-vec-axis", { textContent: axis }), input]));
    });
    b.controlEl.append(grid);
    if (enablePad && axes.length === 2) {
      const padBtn = el("button", "dc-vec-tool", { type: "button", textContent: "\u2316" });
      b.onDispose(tooltip(padBtn, "<b>joystick</b> \u2014 drag the pad to set x and y together", ctx.layer));
      const bounded = opts.min !== void 0 && opts.max !== void 0;
      let closePad;
      on(padBtn, "click", () => {
        closePad?.();
        const cursor = el("div", "dc-pad-cursor");
        const pad2 = el("div", "dc-pad", void 0, [cursor]);
        const paint2 = () => {
          const a = prop.get();
          if (bounded) {
            const tx = (a[0] - opts.min) / (opts.max - opts.min);
            const ty = 1 - (a[1] - opts.min) / (opts.max - opts.min);
            cursor.style.left = `${Math.max(0, Math.min(1, tx)) * 100}%`;
            cursor.style.top = `${Math.max(0, Math.min(1, ty)) * 100}%`;
          } else {
            cursor.style.left = "50%";
            cursor.style.top = "50%";
          }
        };
        const setAbs = (e, finished) => {
          const r = pad2.getBoundingClientRect();
          const tx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          const ty = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
          const a = prop.get();
          a[0] = snap(opts.min + tx * (opts.max - opts.min), step2);
          a[1] = snap(opts.min + (1 - ty) * (opts.max - opts.min), step2);
          b.handle.set(a, finished);
          paint2();
        };
        const setRel = (e) => {
          const a = prop.get();
          a[0] = snap(a[0] + (e.movementX || 0) * step2, step2);
          a[1] = snap(a[1] - (e.movementY || 0) * step2, step2);
          b.handle.set(a, false);
        };
        on(pad2, "pointerdown", (e) => {
          e.preventDefault();
          if (bounded)
            setAbs(e, false);
          const mv = (ev) => bounded ? setAbs(ev, false) : setRel(ev);
          const up = () => {
            b.handle.set(prop.get(), true);
            window.removeEventListener("pointermove", mv);
            window.removeEventListener("pointerup", up);
          };
          window.addEventListener("pointermove", mv);
          window.addEventListener("pointerup", up);
        });
        paint2();
        closePad = openPopover(padBtn, pad2, {
          layer: ctx.layer,
          onClose: () => {
            closePad = void 0;
          }
        });
      });
      b.controlEl.append(padBtn);
      b.onDispose(() => closePad?.());
    }
    const lockBtn = el("button", "dc-vec-tool", { type: "button" });
    lockBtn.innerHTML = LINK_ICON;
    on(lockBtn, "click", () => {
      locked = !locked;
      lockBtn.classList.toggle("dc-vec-tool--on", locked);
    });
    b.onDispose(tooltip(lockBtn, "<b>link</b> \u2014 edit one component and the rest move with it (e.g. uniform scale)", ctx.layer));
    b.controlEl.append(lockBtn);
    b.render(() => {
      const arr = prop.get();
      if (!arr)
        return;
      for (let i = 0; i < inputs.length; i++) {
        if (ctx.doc.activeElement === inputs[i])
          continue;
        const v = arr[i];
        inputs[i].value = Number.isFinite(v) ? v.toFixed(decimals) : String(v ?? 0);
      }
    });
    b.handle.refresh();
    return b.handle;
  };
}
var vec23 = vecControl(["x", "y"], true);
var vec33 = vecControl(["x", "y", "z"], false);
var vec43 = vecControl(["x", "y", "z", "w"], false);
var spherical = vecControl(["r", "\u03B8", "\u03C6"], false);
function sig(n) {
  if (!Number.isFinite(n))
    return String(n);
  const a = Math.abs(n);
  return n.toFixed(a >= 100 ? 0 : a >= 1 ? 1 : 2);
}
var bytes = (v) => {
  const units = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = v;
  let i = 0;
  while (Math.abs(n) >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${i === 0 ? Math.round(n) : sig(n)} ${units[i]}`;
};
var duration = (ms) => {
  const a = Math.abs(ms);
  if (a === 0)
    return "0 ms";
  if (a < 1e-3)
    return `${sig(ms * 1e6)} ns`;
  if (a < 1)
    return `${sig(ms * 1e3)} \xB5s`;
  if (a < 1e3)
    return `${sig(ms)} ms`;
  return `${sig(ms / 1e3)} s`;
};
var si = (v) => {
  const units = ["", "K", "M", "B", "T"];
  let n = v;
  let i = 0;
  while (Math.abs(n) >= 1e3 && i < units.length - 1) {
    n /= 1e3;
    i++;
  }
  return `${sig(n)}${units[i]}`;
};
var percent = (v) => `${sig(v)}%`;
function suffix(unit) {
  return (v) => `${Number.isInteger(v) ? v : sig(v)} ${unit}`;
}
function resolveFormat(unit, format) {
  if (format)
    return format;
  if (!unit)
    return void 0;
  switch (unit) {
    case "bytes":
      return bytes;
    case "duration":
      return duration;
    case "si":
      return si;
    case "%":
    case "percent":
      return percent;
    default:
      return suffix(unit);
  }
}
function fitCanvas(canvas3) {
  const g = canvas3.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const w = canvas3.clientWidth || 1;
  const h = canvas3.clientHeight || 1;
  if (canvas3.width !== w * dpr || canvas3.height !== h * dpr) {
    canvas3.width = w * dpr;
    canvas3.height = h * dpr;
  }
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  return { g, w, h };
}
function canvasMonitor(ctx, b, canvas3, opts) {
  const g = canvas3.getContext("2d");
  let onscreen = true;
  let observer;
  let lastTime = 0;
  let lastRoot = 0;
  const interval2 = opts.interval ?? 0;
  let cssW = 1;
  let cssH = 1;
  let dpr = window.devicePixelRatio || 1;
  const resize = () => {
    cssW = canvas3.clientWidth || 1;
    cssH = canvas3.clientHeight || 1;
    dpr = window.devicePixelRatio || 1;
    canvas3.width = Math.round(cssW * dpr);
    canvas3.height = Math.round(cssH * dpr);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas3);
  b.onDispose(() => ro.disconnect());
  let hover = null;
  const paint2 = () => {
    if (!canvas3.isConnected || !onscreen)
      return;
    if (dpr !== (window.devicePixelRatio || 1) || canvas3.width === 0)
      resize();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cssW, cssH);
    opts.paint(g, cssW, cssH, hover);
  };
  if (opts.hover) {
    canvas3.style.cursor = "crosshair";
    b.onDispose(on(canvas3, "pointermove", (e) => {
      const p = e;
      hover = [p.offsetX, p.offsetY];
      paint2();
    }));
    b.onDispose(on(canvas3, "pointerleave", () => {
      hover = null;
      paint2();
    }));
  }
  const ensureObserver = () => {
    if (!canvas3.isConnected)
      return;
    const now = performance.now();
    if (observer && now - lastRoot < 500)
      return;
    lastRoot = now;
    const scroller = canvas3.closest(".dc-content");
    if (observer && observer.root === scroller)
      return;
    observer?.disconnect();
    onscreen = true;
    observer = new IntersectionObserver((entries) => {
      onscreen = entries[entries.length - 1].isIntersecting;
      if (onscreen)
        paint2();
    }, { root: scroller, rootMargin: "60px" });
    observer.observe(canvas3);
  };
  b.onDispose(ctx.ticker.add((now) => {
    if (interval2 > 0) {
      if (now - lastTime < interval2)
        return;
      lastTime = now;
    }
    ensureObserver();
    opts.tick?.();
    paint2();
  }));
  b.onDispose(() => observer?.disconnect());
  b.render(paint2);
}
function watch(ctx, b, target, opts) {
  let onscreen = true;
  let observer;
  let lastTime = 0;
  let lastRoot = 0;
  const interval2 = opts.interval ?? 0;
  const run = () => {
    if (!target.isConnected || !onscreen)
      return;
    opts.update();
  };
  const ensureObserver = () => {
    if (!target.isConnected)
      return;
    const now = performance.now();
    if (observer && now - lastRoot < 500)
      return;
    lastRoot = now;
    const scroller = target.closest(".dc-content");
    if (observer && observer.root === scroller)
      return;
    observer?.disconnect();
    onscreen = true;
    observer = new IntersectionObserver((entries) => {
      onscreen = entries[entries.length - 1].isIntersecting;
      if (onscreen)
        run();
    }, { root: scroller, rootMargin: "60px" });
    observer.observe(target);
  };
  b.onDispose(ctx.ticker.add((now) => {
    if (interval2 > 0) {
      if (now - lastTime < interval2)
        return;
      lastTime = now;
    }
    ensureObserver();
    run();
  }));
  b.onDispose(() => observer?.disconnect());
  b.render(run);
}
var TOKENS = {
  ok: "--dc-success",
  warn: "--dc-warn",
  danger: "--dc-danger",
  accent: "--dc-accent",
  muted: "--dc-fg-muted",
  border: "--dc-border",
  fg: "--dc-fg"
};
function resolveColor(el2, color2, fallback = "#2b5fd9") {
  const token = TOKENS[color2];
  if (!token)
    return color2;
  return getComputedStyle(el2).getPropertyValue(token).trim() || fallback;
}
function colorResolver(el2, ttl = 1e3) {
  const cache = /* @__PURE__ */ new Map();
  return (color2) => {
    if (!TOKENS[color2])
      return color2;
    const now = performance.now();
    const hit = cache.get(color2);
    if (hit && now - hit.at < ttl)
      return hit.v;
    const v = resolveColor(el2, color2);
    cache.set(color2, { v, at: now });
    return v;
  };
}
var PALETTE = ["#4c8bf5", "#4ade80", "#fbbf24", "#f87171", "#a78bfa", "#22d3ee", "#f472b6", "#94a3b8"];
var paletteColor = (i) => PALETTE[(i % PALETTE.length + PALETTE.length) % PALETTE.length];
function thresholdColor(value, thresholds) {
  if (!thresholds || thresholds.length === 0)
    return void 0;
  let best;
  let bestAt = -Infinity;
  for (const t of thresholds) {
    if (value >= t.at && t.at >= bestAt) {
      bestAt = t.at;
      best = t.color;
    }
  }
  return best;
}
function bars(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    b.row.classList.add("dc-row--stacked");
    if (opts.label ?? prop.name)
      b.labelEl.textContent = opts.label ?? prop.name ?? "";
    else
      b.labelEl.remove();
    const box = el("div", "dc-bars");
    b.controlEl.append(box);
    const fmt = resolveFormat(opts.unit, opts.format) ?? ((v) => Number.isInteger(v) ? String(v) : v.toFixed(1));
    const color2 = colorResolver(b.row);
    const bars2 = /* @__PURE__ */ new Map();
    const order = [];
    const limit = opts.limit;
    const makeBar = (label, colorName) => {
      const fill = el("span", "dc-bar-fill");
      const track = el("span", "dc-bar-track", void 0, [fill]);
      const valueEl = el("span", "dc-bar-val");
      const row = el("div", "dc-bar", void 0, [el("span", "dc-bar-label", { textContent: label, title: label }), track, valueEl]);
      box.append(row);
      return { row, fill, valueEl, color: colorName };
    };
    const ensureBar = (key) => {
      const found = bars2.get(key);
      if (found)
        return found;
      const bar = makeBar(key, opts.colors?.[key] ?? "accent");
      bars2.set(key, bar);
      order.push(key);
      return bar;
    };
    let other;
    const paintBar = (bar, v, max4, ord) => {
      bar.row.style.display = "";
      bar.row.style.order = String(ord);
      bar.fill.style.width = `${Math.max(0, Math.min(1, v / max4)) * 100}%`;
      bar.fill.style.background = color2(thresholdColor(v, opts.thresholds) ?? bar.color);
      bar.valueEl.textContent = fmt(v);
    };
    watch(ctx, b, b.row, {
      interval: opts.interval,
      update: () => {
        const rec = prop.get() ?? {};
        for (const key in rec)
          ensureBar(key);
        let visible = order;
        let otherSum = 0;
        if (limit && order.length > limit) {
          const ranked = [...order].sort((a, c) => (rec[c] ?? 0) - (rec[a] ?? 0));
          visible = ranked.slice(0, limit);
          for (const k of ranked.slice(limit))
            otherSum += rec[k] ?? 0;
        }
        const shown = new Set(visible);
        let max4 = opts.max ?? 1;
        if (opts.max === void 0) {
          for (const key of visible)
            max4 = Math.max(max4, rec[key] ?? 0);
          max4 = Math.max(max4, otherSum);
        }
        const rank = opts.sort || limit !== void 0 ? [...visible].sort((a, c) => (rec[c] ?? 0) - (rec[a] ?? 0)) : visible;
        const ordOf = new Map(rank.map((k, i) => [k, i]));
        for (const key of order) {
          const bar = bars2.get(key);
          if (limit && !shown.has(key)) {
            bar.row.style.display = "none";
            continue;
          }
          paintBar(bar, rec[key] ?? 0, max4, ordOf.get(key) ?? 0);
        }
        if (otherSum > 0) {
          if (!other)
            other = makeBar("other", "muted");
          paintBar(other, otherSum, max4, visible.length);
        } else if (other) {
          other.row.style.display = "none";
        }
      }
    });
    return b.handle;
  };
}
function sampler2(size3) {
  const buf = new Array(size3).fill(0);
  let head = 0;
  let count = 0;
  const at = (i) => buf[(head - count + i + size3 * 2) % size3];
  return {
    size: size3,
    get count() {
      return count;
    },
    push(v) {
      buf[head] = v;
      head = (head + 1) % size3;
      if (count < size3)
        count++;
    },
    at,
    last() {
      return count ? at(count - 1) : 0;
    },
    min() {
      let m = Infinity;
      for (let i = 0; i < count; i++)
        m = Math.min(m, at(i));
      return count ? m : 0;
    },
    max() {
      let m = -Infinity;
      for (let i = 0; i < count; i++)
        m = Math.max(m, at(i));
      return count ? m : 0;
    },
    avg() {
      let s = 0;
      for (let i = 0; i < count; i++)
        s += at(i);
      return count ? s / count : 0;
    },
    clear() {
      head = 0;
      count = 0;
    }
  };
}
function smoother(smooth = 0) {
  const k = Math.max(0, Math.min(0.98, smooth));
  if (k === 0)
    return (v) => v;
  let s;
  return (v) => {
    s = s === void 0 ? v : s * k + v * (1 - k);
    return s;
  };
}
function autorange(samplers, min4, max4) {
  let lo = min4 ?? Infinity;
  let hi = max4 ?? -Infinity;
  if (min4 === void 0 || max4 === void 0) {
    for (const s of samplers) {
      for (let i = 0; i < s.count; i++) {
        const v = s.at(i);
        if (min4 === void 0)
          lo = Math.min(lo, v);
        if (max4 === void 0)
          hi = Math.max(hi, v);
      }
    }
  }
  if (!Number.isFinite(lo))
    lo = 0;
  if (!Number.isFinite(hi))
    hi = lo + 1;
  if (!(hi > lo))
    hi = lo + 1;
  return [lo, hi];
}
var START = Math.PI * 0.75;
var SWEEP = Math.PI * 1.5;
var clamp01 = (t) => Math.max(0, Math.min(1, t));
function gauge(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    b.row.classList.add("dc-graph-row");
    b.labelEl.remove();
    b.controlEl.remove();
    const head = el("div", "dc-graph-head", void 0, [el("span", void 0, { textContent: opts.label ?? prop.name ?? "" })]);
    const canvas3 = el("canvas", "dc-gauge");
    if (opts.height)
      canvas3.style.height = `${opts.height}px`;
    const loEl = el("span");
    const hiEl = el("span");
    const scale5 = el("div", "dc-graph-stats", void 0, [loEl, hiEl]);
    b.row.append(head, canvas3, scale5);
    const statEls = (opts.stats ?? []).map((kind) => {
      const val = el("b");
      return { kind, val, span: el("span", void 0, void 0, [document.createTextNode(`${kind} `), val]) };
    });
    if (statEls.length)
      b.row.append(el("div", "dc-graph-stats", void 0, statEls.map((st) => st.span)));
    const fmt = resolveFormat(opts.unit, opts.format) ?? ((v) => Number.isInteger(v) ? String(v) : v.toFixed(1));
    const min4 = opts.min ?? 0;
    const max4 = opts.max ?? 100;
    const color2 = colorResolver(b.row);
    const baseColor = opts.color ?? "accent";
    const smooth = smoother(opts.smooth);
    const s = statEls.length ? sampler2(opts.history ?? 120) : void 0;
    s && b.setReset(() => s.clear());
    const font = `600 14px ${getComputedStyle(b.row).getPropertyValue("--dc-font").trim() || "ui-monospace, monospace"}`;
    const angleOf = (v) => START + SWEEP * clamp01((v - min4) / (max4 - min4 || 1));
    canvasMonitor(ctx, b, canvas3, {
      interval: opts.interval,
      tick: s ? () => s.push(smooth(prop.get())) : void 0,
      paint: (g, w, h) => {
        const v = s ? s.last() : smooth(prop.get());
        const cx = w / 2;
        const cy = h * 0.6;
        const r = Math.min(w / 2, cy) - 6;
        if (r <= 0)
          return;
        g.lineWidth = 6;
        g.lineCap = "round";
        g.strokeStyle = color2("border");
        g.beginPath();
        g.arc(cx, cy, r, START, START + SWEEP);
        g.stroke();
        if (opts.zones && opts.thresholds?.length) {
          const sorted = [...opts.thresholds].sort((a, c) => a.at - c.at);
          for (let i = 0; i < sorted.length; i++) {
            const from = Math.max(min4, sorted[i].at);
            const to = i + 1 < sorted.length ? sorted[i + 1].at : max4;
            if (to <= from)
              continue;
            g.strokeStyle = color2(sorted[i].color);
            g.globalAlpha = 0.35;
            g.beginPath();
            g.arc(cx, cy, r, angleOf(from), angleOf(to));
            g.stroke();
            g.globalAlpha = 1;
          }
        }
        g.strokeStyle = color2(thresholdColor(v, opts.thresholds) ?? baseColor);
        g.beginPath();
        g.arc(cx, cy, r, START, angleOf(v));
        g.stroke();
        g.fillStyle = color2("fg");
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.font = font;
        g.fillText(fmt(v), cx, cy);
        loEl.textContent = fmt(min4);
        hiEl.textContent = fmt(max4);
        if (s)
          for (const st of statEls)
            st.val.textContent = fmt(s[st.kind]());
      }
    });
    return b.handle;
  };
}
function graph(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    b.row.classList.add("dc-graph-row");
    b.labelEl.remove();
    b.controlEl.remove();
    const valueEl = el("span", "dc-graph-now");
    const head = el("div", "dc-graph-head", void 0, [el("span", void 0, { textContent: opts.label ?? prop.name ?? "" }), valueEl]);
    const canvas3 = el("canvas", "dc-graph");
    if (opts.height)
      canvas3.style.height = `${opts.height}px`;
    const mkStat = (label) => {
      const val = el("b");
      return { span: el("span", void 0, void 0, [document.createTextNode(`${label} `), val]), val };
    };
    const mn = mkStat("min");
    const av = mkStat("avg");
    const mx = mkStat("max");
    const stats = el("div", "dc-graph-stats", void 0, [mn.span, av.span, mx.span]);
    b.row.append(head, canvas3, stats);
    const fmt = resolveFormat(opts.unit, opts.format) ?? ((v) => Number.isInteger(v) ? String(v) : v.toFixed(1));
    const s = sampler2(opts.history ?? 120);
    const smooth = smoother(opts.smooth);
    const color2 = colorResolver(b.row);
    const baseColor = opts.color ?? "accent";
    b.setReset(() => s.clear());
    canvasMonitor(ctx, b, canvas3, {
      interval: opts.interval,
      hover: opts.hover,
      tick: () => s.push(smooth(prop.get())),
      paint: (g, w, h, hover) => {
        valueEl.textContent = fmt(s.last());
        mn.val.textContent = fmt(s.min());
        av.val.textContent = fmt(s.avg());
        mx.val.textContent = fmt(s.max());
        if (s.count < 2)
          return;
        const [lo, hi] = autorange([s], opts.min, opts.max);
        const y = (v) => h - (v - lo) / (hi - lo) * h;
        if (opts.baseline !== void 0) {
          const by = y(opts.baseline);
          g.strokeStyle = color2("muted");
          g.globalAlpha = 0.5;
          g.setLineDash([3, 3]);
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(0, by);
          g.lineTo(w, by);
          g.stroke();
          g.setLineDash([]);
          g.globalAlpha = 1;
        }
        const stroke = color2(thresholdColor(s.last(), opts.thresholds) ?? baseColor);
        g.strokeStyle = stroke;
        g.lineWidth = 1;
        g.beginPath();
        for (let i = 0; i < s.count; i++) {
          const x = i / (s.count - 1) * w;
          const yy = y(s.at(i));
          if (i === 0)
            g.moveTo(x, yy);
          else
            g.lineTo(x, yy);
        }
        g.stroke();
        if (hover) {
          const idx = Math.max(0, Math.min(s.count - 1, Math.round(hover[0] / w * (s.count - 1))));
          const x = idx / (s.count - 1) * w;
          const v = s.at(idx);
          g.strokeStyle = color2("muted");
          g.globalAlpha = 0.6;
          g.beginPath();
          g.moveTo(x, 0);
          g.lineTo(x, h);
          g.stroke();
          g.globalAlpha = 1;
          g.fillStyle = stroke;
          g.beginPath();
          g.arc(x, y(v), 2.5, 0, Math.PI * 2);
          g.fill();
          valueEl.textContent = fmt(v);
        }
      }
    });
    return b.handle;
  };
}
function histogram(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    b.row.classList.add("dc-graph-row");
    b.labelEl.remove();
    b.controlEl.remove();
    const nowEl = el("span", "dc-graph-now");
    const head = el("div", "dc-graph-head", void 0, [el("span", void 0, { textContent: opts.label ?? prop.name ?? "" }), nowEl]);
    const canvas3 = el("canvas", "dc-graph");
    if (opts.height)
      canvas3.style.height = `${opts.height}px`;
    const loEl = el("b");
    const midEl = el("span");
    const hiEl = el("b");
    const stats = el("div", "dc-graph-stats", void 0, [loEl, midEl, hiEl]);
    b.row.append(head, canvas3, stats);
    const fmt = resolveFormat(opts.unit, opts.format) ?? ((v) => Number.isInteger(v) ? String(v) : v.toFixed(1));
    const s = sampler2(opts.history ?? 240);
    const color2 = colorResolver(b.row);
    const baseColor = opts.color ?? "accent";
    const n = opts.buckets ?? 24;
    const font = `9px ${getComputedStyle(b.row).getPropertyValue("--dc-font").trim() || "ui-monospace, monospace"}`;
    let lo = opts.range ? opts.range[0] : Infinity;
    let hi = opts.range ? opts.range[1] : -Infinity;
    b.setReset(() => {
      s.clear();
      if (!opts.range) {
        lo = Infinity;
        hi = -Infinity;
      }
    });
    const percentile = (p, sorted) => sorted[Math.max(0, Math.min(sorted.length - 1, Math.round(p / 100 * (sorted.length - 1))))];
    canvasMonitor(ctx, b, canvas3, {
      interval: opts.interval,
      hover: opts.hover,
      tick: () => {
        const v = prop.get();
        s.push(v);
        if (!opts.range) {
          lo = Math.min(lo, v);
          hi = Math.max(hi, v);
        }
      },
      paint: (g, w, h, hover) => {
        nowEl.textContent = fmt(s.last());
        if (s.count < 1 || !Number.isFinite(lo) || !Number.isFinite(hi))
          return;
        const span = hi - lo || 1;
        const counts = new Array(n).fill(0);
        for (let i = 0; i < s.count; i++) {
          let bi = Math.floor((s.at(i) - lo) / span * n);
          if (bi < 0)
            bi = 0;
          if (bi >= n)
            bi = n - 1;
          counts[bi]++;
        }
        let maxC = 1;
        for (const c of counts)
          maxC = Math.max(maxC, c);
        const bw = w / n;
        const hoverBucket = hover === null ? -1 : Math.max(0, Math.min(n - 1, Math.floor(hover[0] / w * n)));
        const barColor = color2(baseColor);
        for (let i = 0; i < n; i++) {
          const bh = counts[i] / maxC * h;
          g.fillStyle = barColor;
          g.globalAlpha = i === hoverBucket ? 1 : 0.85;
          g.fillRect(i * bw, h - bh, Math.max(1, bw - 1), bh);
        }
        g.globalAlpha = 1;
        if (opts.percentiles?.length) {
          const sorted = Array.from({ length: s.count }, (_, i) => s.at(i)).sort((a, c) => a - c);
          g.font = font;
          g.textBaseline = "top";
          for (const p of opts.percentiles) {
            const pv = percentile(p, sorted);
            const x = (pv - lo) / span * w;
            g.strokeStyle = color2("fg");
            g.globalAlpha = 0.7;
            g.setLineDash([2, 2]);
            g.beginPath();
            g.moveTo(x, 0);
            g.lineTo(x, h);
            g.stroke();
            g.setLineDash([]);
            g.fillStyle = color2("fg");
            g.textAlign = x > w * 0.7 ? "right" : "left";
            g.fillText(`p${p}`, x + (x > w * 0.7 ? -2 : 2), 1);
            g.globalAlpha = 1;
          }
        }
        if (hoverBucket >= 0) {
          const bl = lo + hoverBucket / n * span;
          const bh = lo + (hoverBucket + 1) / n * span;
          nowEl.textContent = `${fmt(bl)}\u2013${fmt(bh)} \xB7 ${counts[hoverBucket]}`;
        }
        loEl.textContent = fmt(lo);
        midEl.textContent = `${s.count} samples`;
        hiEl.textContent = fmt(hi);
      }
    });
    return b.handle;
  };
}
function lines(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    b.row.classList.add("dc-graph-row");
    b.labelEl.remove();
    b.controlEl.remove();
    const head = el("div", "dc-graph-head", void 0, [el("span", void 0, { textContent: opts.label ?? prop.name ?? "" })]);
    const canvas3 = el("canvas", "dc-graph");
    if (opts.height)
      canvas3.style.height = `${opts.height}px`;
    const legend = el("div", "dc-legend");
    b.row.append(head, canvas3);
    if (opts.legend !== false)
      b.row.append(legend);
    const fmt = resolveFormat(opts.unit, opts.format) ?? ((v) => Number.isInteger(v) ? String(v) : v.toFixed(1));
    const size3 = opts.history ?? 120;
    const color2 = colorResolver(b.row);
    const series = /* @__PURE__ */ new Map();
    const order = [];
    b.setReset(() => {
      for (const s of series.values())
        s.sampler.clear();
    });
    let stacked = opts.stacked ?? false;
    const solo = /* @__PURE__ */ new Set();
    const visible = (key) => solo.size === 0 || solo.has(key);
    const toggleSolo = (key) => {
      if (solo.has(key))
        solo.delete(key);
      else {
        solo.add(key);
        if (solo.size === order.length)
          solo.clear();
      }
    };
    if (opts.stackToggle ?? opts.stacked) {
      const toggle = el("button", "dc-graph-toggle", { type: "button", textContent: stacked ? "stacked" : "lines" });
      b.onDispose(on(toggle, "click", () => {
        stacked = !stacked;
        toggle.textContent = stacked ? "stacked" : "lines";
      }));
      head.append(toggle);
    }
    const ensureSeries = (key) => {
      const found = series.get(key);
      if (found)
        return found;
      const col = opts.colors?.[key] ?? paletteColor(order.length);
      const swatchEl = el("span", "dc-legend-swatch");
      const valueEl = el("span", "dc-legend-val");
      const itemEl = el("div", "dc-legend-item", void 0, [swatchEl, el("span", "dc-legend-key", { textContent: key }), valueEl]);
      b.onDispose(on(itemEl, "click", () => toggleSolo(key)));
      legend.append(itemEl);
      const s = { sampler: sampler2(size3), smooth: smoother(opts.smooth), color: col, swatchEl, valueEl, itemEl };
      series.set(key, s);
      order.push(key);
      return s;
    };
    const indexAt = (hoverX, w, n) => hoverX === null ? n - 1 : Math.max(0, Math.min(n - 1, Math.round(hoverX / w * (n - 1))));
    canvasMonitor(ctx, b, canvas3, {
      interval: opts.interval,
      hover: opts.hover,
      tick: () => {
        const rec = prop.get() ?? {};
        for (const key in rec)
          ensureSeries(key);
        for (const key of order) {
          const s = series.get(key);
          s.sampler.push(s.smooth(rec[key] ?? 0));
        }
      },
      paint: (g, w, h, hover) => {
        const n = order.length ? series.get(order[0]).sampler.count : 0;
        const idx = indexAt(hover?.[0] ?? null, w, n);
        const shown = order.filter(visible);
        for (const key of order) {
          const s = series.get(key);
          s.swatchEl.style.background = color2(s.color);
          const val = n ? s.sampler.at(idx) : 0;
          s.valueEl.textContent = fmt(val);
          const tint = thresholdColor(val, opts.thresholds);
          s.valueEl.style.color = tint ? color2(tint) : "";
          s.itemEl.classList.toggle("dc-legend-item--hidden", !visible(key));
        }
        if (n < 2) {
          for (const key of order)
            series.get(key).itemEl.classList.remove("dc-legend-item--active");
          return;
        }
        const yFor = (v, lo, hi) => h - (v - lo) / (hi - lo) * h;
        let hovered;
        if (stacked) {
          let hi = opts.max ?? 0;
          if (opts.max === void 0) {
            for (let i = 0; i < n; i++) {
              let sum = 0;
              for (const key of shown)
                sum += series.get(key).sampler.at(i);
              hi = Math.max(hi, sum);
            }
          }
          const lo = opts.min ?? 0;
          if (!(hi > lo))
            hi = lo + 1;
          if (hover) {
            let c = 0;
            for (const key of shown) {
              const val = series.get(key).sampler.at(idx);
              if (hover[1] >= yFor(c + val, lo, hi) && hover[1] <= yFor(c, lo, hi)) {
                hovered = key;
                break;
              }
              c += val;
            }
          }
          if (opts.scale !== false)
            drawGrid(g, w, h, color2("border"));
          const cum = new Array(n).fill(0);
          for (const key of shown) {
            const s = series.get(key).sampler;
            g.beginPath();
            for (let i = 0; i < n; i++)
              g.lineTo(i / (n - 1) * w, yFor(cum[i] + s.at(i), lo, hi));
            for (let i = n - 1; i >= 0; i--)
              g.lineTo(i / (n - 1) * w, yFor(cum[i], lo, hi));
            g.closePath();
            g.fillStyle = color2(series.get(key).color);
            g.globalAlpha = !hovered ? 0.5 : key === hovered ? 0.8 : 0.25;
            g.fill();
            g.globalAlpha = 1;
            for (let i = 0; i < n; i++)
              cum[i] += s.at(i);
          }
          if (opts.scale !== false)
            drawScaleLabels(g, w, h, lo, hi, fmt, color2("muted"));
        } else {
          const [lo, hi] = autorange(shown.map((k) => series.get(k).sampler), opts.min, opts.max);
          if (opts.scale !== false)
            drawGrid(g, w, h, color2("border"));
          if (opts.baseline !== void 0)
            drawBaseline(g, w, h, yFor(opts.baseline, lo, hi), color2("muted"));
          if (hover) {
            let best = Infinity;
            for (const key of shown) {
              const d2 = Math.abs(yFor(series.get(key).sampler.at(idx), lo, hi) - hover[1]);
              if (d2 < best) {
                best = d2;
                hovered = key;
              }
            }
          }
          for (const key of shown) {
            const s = series.get(key).sampler;
            g.strokeStyle = color2(series.get(key).color);
            g.lineWidth = key === hovered ? 2 : 1;
            g.globalAlpha = !hovered || key === hovered ? 1 : 0.4;
            g.beginPath();
            for (let i = 0; i < n; i++) {
              const x = i / (n - 1) * w;
              const y = yFor(s.at(i), lo, hi);
              if (i === 0)
                g.moveTo(x, y);
              else
                g.lineTo(x, y);
            }
            g.stroke();
          }
          g.globalAlpha = 1;
          if (opts.scale !== false)
            drawScaleLabels(g, w, h, lo, hi, fmt, color2("muted"));
        }
        for (const key of order)
          series.get(key).itemEl.classList.toggle("dc-legend-item--active", key === hovered);
        if (hover) {
          const x = idx / (n - 1) * w;
          g.strokeStyle = color2("muted");
          g.globalAlpha = 0.6;
          g.beginPath();
          g.moveTo(x, 0);
          g.lineTo(x, h);
          g.stroke();
          g.globalAlpha = 1;
        }
      }
    });
    return b.handle;
  };
}
function drawGrid(g, w, h, stroke) {
  g.strokeStyle = stroke;
  g.globalAlpha = 0.4;
  g.lineWidth = 1;
  g.beginPath();
  for (const y of [0.5, h / 2, h - 0.5]) {
    g.moveTo(0, y);
    g.lineTo(w, y);
  }
  g.stroke();
  g.globalAlpha = 1;
}
function drawScaleLabels(g, _w, h, lo, hi, fmt, fill) {
  g.fillStyle = fill;
  g.globalAlpha = 1;
  g.font = "9px system-ui, sans-serif";
  g.textAlign = "left";
  g.textBaseline = "top";
  g.fillText(fmt(hi), 3, 1);
  g.textBaseline = "middle";
  g.fillText(fmt((lo + hi) / 2), 3, h / 2);
  g.textBaseline = "bottom";
  g.fillText(fmt(lo), 3, h - 1);
  g.textBaseline = "alphabetic";
}
function drawBaseline(g, w, _h, y, stroke) {
  g.strokeStyle = stroke;
  g.globalAlpha = 0.5;
  g.setLineDash([3, 3]);
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(0, y);
  g.lineTo(w, y);
  g.stroke();
  g.setLineDash([]);
  g.globalAlpha = 1;
}
var LINE_H = 18;
var pad = (n) => String(n).padStart(2, "0");
var fmtTime = (t) => {
  const d2 = new Date(t);
  return `${pad(d2.getHours())}:${pad(d2.getMinutes())}:${pad(d2.getSeconds())}`;
};
function log(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    b.row.classList.add("dc-row--stacked");
    const max4 = opts.max ?? 1e3;
    const box = el("div", "dc-log");
    if (opts.height)
      box.style.height = `${opts.height}px`;
    const sizer = el("div", "dc-log-sizer");
    box.append(sizer);
    b.controlEl.append(box);
    const pool = [];
    const makeRow = () => {
      const row = el("div", "dc-log-line", void 0, [el("span", "dc-log-time"), el("span", "dc-log-text")]);
      sizer.append(row);
      pool.push(row);
      return row;
    };
    const fillRow = (row, entry) => {
      const structured = typeof entry !== "string";
      const level = structured ? entry.level : void 0;
      row.className = `dc-log-line${level ? ` dc-log-line--${level}` : ""}`;
      const timeEl = row.children[0];
      const textEl = row.children[1];
      if (opts.timestamps && structured && entry.time != null) {
        timeEl.textContent = fmtTime(entry.time);
        timeEl.style.display = "";
      } else {
        timeEl.style.display = "none";
      }
      const text2 = structured ? entry.text : entry;
      textEl.textContent = text2;
      row.title = text2;
    };
    let following = true;
    let onscreen = true;
    let observer;
    let lastTime = 0;
    const interval2 = opts.interval ?? 0;
    const renderWindow = () => {
      if (!box.isConnected || !onscreen)
        return;
      const arr = prop.get();
      const count = arr ? Math.min(arr.length, max4) : 0;
      const offset2 = arr ? arr.length - count : 0;
      const first = Math.max(0, Math.floor(box.scrollTop / LINE_H) - 4);
      const visible = Math.ceil(box.clientHeight / LINE_H) + 8;
      const need = Math.min(count - first, visible);
      while (pool.length < Math.max(0, need))
        makeRow();
      for (let k = 0; k < pool.length; k++) {
        const row = pool[k];
        const idx = first + k;
        if (arr && k < need && idx < count) {
          fillRow(row, arr[offset2 + idx]);
          row.style.transform = `translateY(${idx * LINE_H}px)`;
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      }
    };
    const sync = () => {
      if (!box.isConnected || !onscreen)
        return;
      if (interval2 > 0) {
        const now = performance.now();
        if (now - lastTime < interval2)
          return;
        lastTime = now;
      }
      const arr = prop.get();
      const count = arr ? Math.min(arr.length, max4) : 0;
      sizer.style.height = `${count * LINE_H}px`;
      if (following)
        box.scrollTop = box.scrollHeight;
      renderWindow();
    };
    b.onDispose(on(box, "scroll", () => {
      following = box.scrollHeight - box.scrollTop - box.clientHeight < LINE_H;
      renderWindow();
    }));
    const ensureObserver = () => {
      if (!box.isConnected)
        return;
      const scroller = box.closest(".dc-content");
      if (observer && observer.root === scroller)
        return;
      observer?.disconnect();
      onscreen = true;
      observer = new IntersectionObserver((entries) => {
        onscreen = entries[entries.length - 1].isIntersecting;
        if (onscreen)
          sync();
      }, { root: scroller, rootMargin: "60px" });
      observer.observe(box);
    };
    b.onDispose(ctx.ticker.add(() => {
      ensureObserver();
      sync();
    }));
    b.onDispose(() => observer?.disconnect());
    b.render(sync);
    return b.handle;
  };
}
function defaultFormat(value) {
  if (typeof value === "number")
    return Number.isInteger(value) ? String(value) : value.toFixed(2);
  return String(value);
}
function monitor(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    if (opts.hint)
      b.handle.hint(opts.hint);
    const format = opts.format ?? resolveFormat(opts.unit) ?? defaultFormat;
    const valueEl = el("div", "dc-monitor-value");
    b.controlEl.append(valueEl);
    if (opts.copy) {
      valueEl.classList.add("dc-monitor-value--copy");
      valueEl.title = "click to copy";
      let flash;
      on(valueEl, "click", () => {
        navigator.clipboard?.writeText(last2);
        valueEl.classList.add("dc-monitor-value--copied");
        clearTimeout(flash);
        flash = setTimeout(() => valueEl.classList.remove("dc-monitor-value--copied"), 700);
      });
    }
    let last2 = "";
    let lastTime = 0;
    let onscreen = true;
    let observer;
    const interval2 = opts.interval ?? 0;
    const update = () => {
      ensureObserver();
      if (!valueEl.isConnected || !onscreen)
        return;
      const text2 = format(prop.get());
      if (text2 !== last2) {
        last2 = text2;
        valueEl.textContent = text2;
      }
    };
    const ensureObserver = () => {
      if (!b.row.isConnected)
        return;
      const scroller = b.row.closest(".dc-content");
      if (observer && observer.root === scroller)
        return;
      observer?.disconnect();
      onscreen = true;
      observer = new IntersectionObserver((entries) => {
        onscreen = entries[entries.length - 1].isIntersecting;
        if (onscreen)
          update();
      }, { root: scroller, rootMargin: "60px" });
      observer.observe(b.row);
    };
    update();
    b.onDispose(ctx.ticker.add((now) => {
      if (interval2 > 0) {
        if (now - lastTime < interval2)
          return;
        lastTime = now;
      }
      update();
    }));
    b.onDispose(() => observer?.disconnect());
    b.render(update);
    return b.handle;
  };
}
function stat(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    b.row.classList.add("dc-stat-row");
    b.labelEl.remove();
    b.controlEl.remove();
    const labelEl = el("div", "dc-stat-label", { textContent: opts.label ?? prop.name ?? "" });
    const valueEl = el("span", "dc-stat-value");
    const deltaEl = el("span", "dc-stat-delta");
    const main = el("div", "dc-stat-main", void 0, opts.delta ? [valueEl, deltaEl] : [valueEl]);
    b.row.append(labelEl, main);
    const statEls = (opts.stats ?? []).map((kind) => {
      const val = el("b");
      return { kind, val, span: el("span", void 0, void 0, [document.createTextNode(`${kind} `), val]) };
    });
    if (statEls.length)
      b.row.append(el("div", "dc-graph-stats", void 0, statEls.map((s2) => s2.span)));
    let canvas3;
    if (opts.spark) {
      canvas3 = el("canvas", "dc-stat-spark");
      b.row.append(canvas3);
    }
    const fmt = resolveFormat(opts.unit, opts.format) ?? ((v) => Number.isInteger(v) ? String(v) : v.toFixed(1));
    const size3 = opts.history ?? 60;
    const s = sampler2(size3);
    const smooth = smoother(opts.smooth);
    const color2 = colorResolver(b.row);
    b.setReset(() => s.clear());
    watch(ctx, b, b.row, {
      interval: opts.interval,
      update: () => {
        const v = smooth(prop.get());
        s.push(v);
        valueEl.textContent = fmt(v);
        const col = thresholdColor(v, opts.thresholds);
        valueEl.style.color = col ? color2(col) : "";
        for (const st of statEls)
          st.val.textContent = fmt(s[st.kind]());
        if (opts.delta) {
          const past = s.at(0);
          const d2 = v - past;
          const eps = Math.abs(v) * 1e-6;
          deltaEl.textContent = d2 > eps ? `\u25B2 ${fmt(Math.abs(d2))}` : d2 < -eps ? `\u25BC ${fmt(Math.abs(d2))}` : "\u2013";
          deltaEl.className = `dc-stat-delta${d2 > eps ? " dc-stat-delta--up" : d2 < -eps ? " dc-stat-delta--down" : ""}`;
        }
        if (canvas3 && s.count > 1) {
          const { g, w, h } = fitCanvas(canvas3);
          const lo = s.min();
          const hi = s.max();
          const span = hi - lo || 1;
          g.strokeStyle = color2("accent");
          g.lineWidth = 1;
          g.beginPath();
          for (let i = 0; i < s.count; i++) {
            const x = i / (s.count - 1) * w;
            const y = h - (s.at(i) - lo) / span * (h - 2) - 1;
            if (i === 0)
              g.moveTo(x, y);
            else
              g.lineTo(x, y);
          }
          g.stroke();
        }
      }
    });
    return b.handle;
  };
}
function states(opts = {}) {
  return (ctx, prop) => {
    const b = base(ctx, prop, opts.label);
    b.row.classList.add("dc-graph-row");
    b.labelEl.remove();
    b.controlEl.remove();
    const nowEl = el("span", "dc-graph-now");
    const head = el("div", "dc-graph-head", void 0, [el("span", void 0, { textContent: opts.label ?? prop.name ?? "" }), nowEl]);
    const canvas3 = el("canvas", "dc-states");
    if (opts.height)
      canvas3.style.height = `${opts.height}px`;
    const legend = el("div", "dc-legend");
    b.row.append(head, canvas3);
    if (opts.legend)
      b.row.append(legend);
    const size3 = opts.history ?? 120;
    const buf = new Array(size3);
    let hd = 0;
    let count = 0;
    const at = (i) => buf[(hd - count + i + size3 * 2) % size3];
    b.setReset(() => {
      hd = 0;
      count = 0;
    });
    const color2 = colorResolver(b.row);
    const named = /* @__PURE__ */ new Map();
    let nextColor = 0;
    const nameFor = (state) => {
      let c = named.get(state);
      if (!c) {
        c = opts.colors?.[state] ?? paletteColor(nextColor++);
        named.set(state, c);
      }
      return c;
    };
    const legendItems = /* @__PURE__ */ new Map();
    const ensureLegend = (state) => {
      let item = legendItems.get(state);
      if (item || !opts.legend)
        return item;
      const swatch = el("span", "dc-legend-swatch");
      const pct = el("span", "dc-legend-val");
      legend.append(el("div", "dc-legend-item", void 0, [swatch, el("span", "dc-legend-key", { textContent: state }), pct]));
      item = { swatch, pct };
      legendItems.set(state, item);
      return item;
    };
    canvasMonitor(ctx, b, canvas3, {
      interval: opts.interval,
      tick: () => {
        buf[hd] = String(prop.get());
        hd = (hd + 1) % size3;
        if (count < size3)
          count++;
      },
      paint: (g, w, h) => {
        if (count === 0)
          return;
        const cellW = w / count;
        const tally = opts.legend ? /* @__PURE__ */ new Map() : void 0;
        let runStart = 0;
        let runColor = color2(nameFor(at(0)));
        for (let i = 1; i <= count; i++) {
          if (tally && i <= count) {
            const st = at(i - 1);
            tally.set(st, (tally.get(st) ?? 0) + 1);
          }
          const c = i < count ? color2(nameFor(at(i))) : "";
          if (c !== runColor || i === count) {
            g.fillStyle = runColor;
            g.fillRect(runStart * cellW, 0, (i - runStart) * cellW + 0.5, h);
            runStart = i;
            runColor = c;
          }
        }
        const current = at(count - 1);
        nowEl.textContent = current;
        nowEl.style.color = color2(nameFor(current));
        if (tally) {
          for (const [state, num] of tally) {
            const item = ensureLegend(state);
            if (!item)
              continue;
            item.swatch.style.background = color2(nameFor(state));
            item.pct.textContent = `${Math.round(num / count * 100)}%`;
          }
        }
      }
    });
    return b.handle;
  };
}
var BUILTINS = {
  number,
  slider,
  text,
  toggle: boolean,
  select,
  vec2: vec23,
  vec3: vec33,
  vec4: vec43,
  spherical,
  euler,
  quaternion,
  color,
  interval
};
function resolveControl(value, options) {
  const c = options.control;
  if (typeof c === "function")
    return c;
  if (Array.isArray(c)) {
    return switchControl(c.map((entry) => typeof entry === "function" ? entry : BUILTINS[entry](options)));
  }
  if (typeof c === "string")
    return BUILTINS[c](options);
  if (options.options)
    return select(options);
  if (typeof value === "number")
    return options.min !== void 0 && options.max !== void 0 ? slider(options) : number(options);
  if (typeof value === "boolean")
    return boolean(options);
  if (typeof value === "string")
    return text(options);
  if (Array.isArray(value))
    return value.length <= 2 ? vec23(options) : value.length === 3 ? vec33(options) : vec43(options);
  return text(options);
}
var voidProp = { get: () => void 0 };
function createContainer(ctx, body) {
  const controls2 = [];
  const folders = [];
  const nested = [];
  const wire = (handle, options) => {
    if (options.onChange)
      handle.onChange(options.onChange);
    if (options.onFinishChange)
      handle.onFinishChange(options.onFinishChange);
    if (options.onEditStart)
      handle.onEditStart(options.onEditStart);
    if (options.onEditEnd)
      handle.onFinishChange(options.onEditEnd);
    if (options.show !== void 0)
      handle.show(options.show);
    if (options.disable !== void 0)
      handle.disable(options.disable);
    if (options.listen)
      handle.listen(true);
    if (options.order !== void 0)
      handle.row.style.order = String(options.order);
    if (options.span !== void 0)
      handle.row.style.gridColumn = `span ${options.span}`;
    body.append(handle.row);
    controls2.push(handle);
    return handle;
  };
  const add3 = (a, b, c) => {
    let prop;
    let value;
    let options;
    if (typeof b === "string") {
      const target = a;
      const key = b;
      options = c ?? {};
      value = target[key];
      prop = { get: () => target[key], set: (v) => target[key] = v, name: options.label ?? key };
    } else {
      const accessor = a;
      options = b ?? {};
      value = accessor.get();
      prop = { get: accessor.get, set: accessor.set, name: options.label ?? accessor.name };
    }
    let bindProp = prop;
    let mountOptional;
    if (options.optional) {
      const shadow = { v: prop.get() };
      let enabled = prop.get() != null;
      bindProp = {
        get: () => shadow.v,
        set: (v) => {
          shadow.v = v;
          if (enabled)
            prop.set?.(v);
        },
        name: prop.name
      };
      value = shadow.v;
      mountOptional = (row) => {
        const box = el("button", "dc-check dc-optional", { type: "button" });
        const controlEl = row.querySelector(".dc-control");
        const sync = () => {
          box.classList.toggle("dc-check--on", enabled);
          box.textContent = enabled ? "\u2713" : "";
          controlEl?.classList.toggle("dc-control--disabled", !enabled);
        };
        on(box, "click", () => {
          enabled = !enabled;
          prop.set?.(enabled ? shadow.v : null);
          sync();
        });
        row.prepend(box);
        sync();
      };
    }
    const control = resolveControl(value, options);
    const handle = control(ctx, bindProp);
    mountOptional?.(handle.row);
    return wire(handle, options);
  };
  return {
    el: body,
    add: add3,
    monitor(getter, options = {}) {
      const prop = { get: getter, name: options.label };
      return wire(monitor(options)(ctx, prop), options);
    },
    graph(getter, options = {}) {
      const prop = { get: getter, name: options.label };
      return wire(graph(options)(ctx, prop), options);
    },
    log(source, options = {}) {
      const prop = { get: source, name: options.label };
      return wire(log(options)(ctx, prop), options);
    },
    lines(source, options = {}) {
      const prop = { get: source, name: options.label };
      return wire(lines(options)(ctx, prop), options);
    },
    bars(source, options = {}) {
      const prop = { get: source, name: options.label };
      return wire(bars(options)(ctx, prop), options);
    },
    stat(getter, options = {}) {
      const prop = { get: getter, name: options.label };
      return wire(stat(options)(ctx, prop), options);
    },
    histogram(getter, options = {}) {
      const prop = { get: getter, name: options.label };
      return wire(histogram(options)(ctx, prop), options);
    },
    gauge(getter, options = {}) {
      const prop = { get: getter, name: options.label };
      return wire(gauge(options)(ctx, prop), options);
    },
    states(getter, options = {}) {
      const prop = { get: getter, name: options.label };
      return wire(states(options)(ctx, prop), options);
    },
    button(label, action) {
      return wire(button(label, action)(ctx, voidProp), {});
    },
    buttonGroup(actions) {
      return wire(buttonGroup(actions)(ctx, voidProp), {});
    },
    html(markup) {
      return wire(html(markup)(ctx, voidProp), {});
    },
    element(node2) {
      return wire(element(node2)(ctx, voidProp), {});
    },
    filter(placeholder = "filter\u2026") {
      const input = el("input", "dc-input dc-filter", { type: "text", placeholder });
      body.prepend(el("div", "dc-filter-row", void 0, [input]));
      const collect = (c, out) => {
        out.push(...c.controls);
        for (const f of c.folders)
          collect(f, out);
        return out;
      };
      on(input, "input", () => {
        const q = input.value.trim().toLowerCase();
        for (const c of collect({ controls: controls2, folders }, [])) {
          const label = (c.row.querySelector(".dc-label")?.textContent ?? "").toLowerCase();
          c.row.classList.toggle("dc-row--filtered", q !== "" && !label.includes(q));
        }
      });
      return input;
    },
    folder(title, options = {}) {
      const folder = createFolder(ctx, title, options);
      body.append(folder.root);
      folders.push(folder);
      return folder;
    },
    tiles(title, options = {}) {
      const folder = createFolder(ctx, title, { ...options, grid: options });
      body.append(folder.root);
      folders.push(folder);
      return folder;
    },
    tabs() {
      const tabsWrap = el("div", "dc-tabs");
      const strip = el("div", "dc-tabstrip", void 0, [tabsWrap]);
      const holder = el("div", "dc-tabs-content");
      const region = el("div", "dc-tabs-region", void 0, [strip, holder]);
      body.append(region);
      const items = [];
      const changeHandlers = [];
      const show = (i) => {
        if (i < 0 || i >= items.length)
          return;
        holder.replaceChildren(items[i].body);
        items.forEach((it, k) => {
          it.btn.classList.toggle("dc-tab--active", k === i);
        });
      };
      const group = {
        root: region,
        tab(title) {
          const tabBody = el("div", "dc-tab-panel");
          const container = createContainer(ctx, tabBody);
          const index2 = items.length;
          const btn = el("button", "dc-tab", { type: "button" }, [el("span", "dc-tab-title", { textContent: title })]);
          on(btn, "click", () => {
            show(index2);
            for (const fn of changeHandlers)
              fn(title, index2);
          });
          tabsWrap.append(btn);
          items.push({ name: title, container, body: tabBody, btn });
          if (items.length === 1)
            show(0);
          return container;
        },
        active(which) {
          show(typeof which === "number" ? which : items.findIndex((it) => it.name === which));
          return group;
        },
        onChange(fn) {
          changeHandlers.push(fn);
          return group;
        },
        refresh() {
          for (const it of items)
            it.container.refresh();
        },
        destroy() {
          for (const it of items)
            it.container.destroy();
          region.remove();
        }
      };
      nested.push(group);
      return group;
    },
    controls: controls2,
    folders,
    refresh() {
      for (const c of controls2)
        c.refresh();
      for (const f of folders)
        f.refresh();
      for (const n of nested)
        n.refresh();
    },
    destroy() {
      for (const c of controls2)
        c.destroy();
      for (const f of folders)
        f.destroy();
      for (const n of nested)
        n.destroy();
    }
  };
}
function createFolder(ctx, title, opts = {}) {
  const bodyEl = el("div", "dc-folder-body");
  if (opts.grid) {
    const g = opts.grid;
    bodyEl.classList.add("dc-folder-body--grid");
    bodyEl.style.gridTemplateColumns = g.columns ? `repeat(${g.columns}, minmax(0, 1fr))` : `repeat(auto-fit, minmax(${g.min ?? 90}px, 1fr))`;
    if (g.gap !== void 0)
      bodyEl.style.gap = `${g.gap}px`;
  }
  const chevron = el("span", "dc-folder-chevron", { textContent: "\u25BE" });
  const titleSpan = el("span", void 0, { textContent: title });
  const titleEl = el("div", "dc-folder-title", void 0, [chevron, titleSpan]);
  const root = el("div", "dc-folder", void 0, [titleEl, bodyEl]);
  if (opts.collapsed)
    root.classList.add("dc-folder--collapsed");
  on(titleEl, "click", () => root.classList.toggle("dc-folder--collapsed"));
  const container = createContainer(ctx, bodyEl);
  const inner = container.destroy;
  const folder = Object.assign(container, {
    root,
    title(text2) {
      titleSpan.textContent = text2;
      return folder;
    },
    open(open = true) {
      root.classList.toggle("dc-folder--collapsed", !open);
      return folder;
    },
    destroy() {
      inner();
      root.remove();
    }
  });
  return folder;
}
function createTicker(opts = {}) {
  const handlers = /* @__PURE__ */ new Set();
  const manual = opts.manual ?? false;
  let raf = 0;
  const tick = (now = performance.now()) => {
    for (const handler of handlers)
      handler(now);
  };
  const start = () => {
    if (manual || raf)
      return;
    const loop = (t) => {
      tick(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    if (!raf)
      return;
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const remove = (handler) => {
    handlers.delete(handler);
    if (handlers.size === 0)
      stop();
  };
  return {
    add(handler) {
      handlers.add(handler);
      start();
      return () => remove(handler);
    },
    remove,
    tick,
    destroy() {
      handlers.clear();
      stop();
    }
  };
}
var STYLE_ID = "dashcat-styles";
var css = (
  /* css */
  `
.dashcat {
    /* palette (makecat editor tokens) */
    --dc-desktop: #0e0f12;
    --dc-surface: #17191e;
    --dc-surface-muted: #202329;
    --dc-fg: #e7e8ea;
    --dc-fg-muted: #8b9096;
    --dc-border: #3a3f47;
    --dc-border-subtle: #2a2e35;
    --dc-accent: #2b5fd9;
    --dc-on-accent: #ffffff;
    --dc-fill: #2a4576;
    --dc-danger: #f87171;
    --dc-success: #4ade80;
    --dc-warn: #fbbf24;

    /* metrics */
    --dc-font: ui-monospace, 'Roboto Mono', monospace;
    --dc-size: 11px;
    --dc-size-sm: 10px;
    --dc-radius: 0;
    --dc-row-h: 22px;
    --dc-pad-x: 8px;
    --dc-pad-y: 2px;
    --dc-gap: 4px;

    font-family: var(--dc-font);
    font-size: var(--dc-size);
    color: var(--dc-fg);
    line-height: 1.4;
    box-sizing: border-box;
}
.dashcat *, .dashcat *::before, .dashcat *::after { box-sizing: border-box; }

/* defensive reset \u2014 everything is scoped under .dashcat, and our component
   rules (class selectors, specificity 0,1,0) already beat a host page's bare
   element selectors (0,0,1). this only pins the inherited + commonly-clobbered
   properties that would otherwise leak in from a page reset / css framework,
   without touching native rendering (checkbox / range / color stay themselves). */
.dashcat {
    font-weight: 400;
    font-style: normal;
    letter-spacing: normal;
    text-transform: none;
    text-align: left;
    text-shadow: none;
}
.dashcat button,
.dashcat input,
.dashcat select,
.dashcat textarea {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    text-transform: none;
    text-align: left;
    margin: 0;
    box-shadow: none;
    box-sizing: border-box;
}

/* ---- panel layer -------------------------------------------------- */
/* a full-cover layer that passes clicks through, except over its panels/popovers */
.dashcat.dc-layer { position: fixed; inset: 0; z-index: 1000; pointer-events: none; }
.dashcat.dc-layer--target { position: absolute; }
.dc-layer > * { pointer-events: auto; }

/* ---- floating panel ---------------------------------------------- */
.dc-panel {
    position: absolute;
    width: min(320px, calc(100vw - 24px));
    max-height: calc(100vh - 24px);
    display: flex;
    flex-direction: column;
    background: var(--dc-surface);
    border: 1px solid var(--dc-border);
    border-radius: var(--dc-radius);
    box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.4);
    user-select: none;
    overflow: hidden;
}
.dc-panel-title {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 0 0 auto;
    padding: 4px 6px 4px var(--dc-pad-x);
    background: var(--dc-desktop);
    border-bottom: 1px solid var(--dc-border);
    cursor: grab;
}
.dc-panel-title:active { cursor: grabbing; }
.dc-panel-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--dc-size-sm); color: var(--dc-fg); text-transform: lowercase; letter-spacing: 0.02em; }
.dc-panel-collapse, .dc-panel-close { flex: 0 0 auto; background: transparent; border: none; color: var(--dc-fg-muted); cursor: pointer; padding: 0 4px; font-size: 10px; }
.dc-panel-collapse:hover { color: var(--dc-fg); }
.dc-panel-close:hover { color: var(--dc-danger); }
.dc-panel--collapsed > .dc-content, .dc-panel--collapsed .dc-tabs-region { display: none; }
.dc-panel--collapsed > .dc-panel-resize { display: none; }
/* resize grip in the bottom-right corner */
.dc-panel-resize { position: absolute; right: 0; bottom: 0; width: 14px; height: 14px; cursor: nwse-resize; z-index: 2; }
.dc-panel-resize::after { content: ''; position: absolute; right: 3px; bottom: 3px; width: 6px; height: 6px; border-right: 2px solid var(--dc-border); border-bottom: 2px solid var(--dc-border); }

/* ---- tabs() region ------------------------------------------------ */
.dc-tabs-region { display: flex; flex-direction: column; }
.dc-tabs-content, .dc-tab-panel { display: flex; flex-direction: column; }
.dc-tabstrip {
    display: flex;
    flex: 0 0 auto;
    align-items: stretch;
    background: var(--dc-desktop);
    border-bottom: 1px solid var(--dc-border);
    overflow: hidden;
    /* stay visible when the tab's content scrolls the panel body */
    position: sticky;
    top: 0;
    z-index: 1;
}
/* the tabs scroll between the fixed grip (left) and collapse chevron (right) */
.dc-tabs {
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
    align-items: stretch;
    overflow-x: auto;
    scrollbar-width: none;
}
.dc-tabs::-webkit-scrollbar { display: none; }
.dc-tab {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    font-size: var(--dc-size-sm);
    text-transform: lowercase;
    letter-spacing: 0.02em;
    color: var(--dc-fg-muted);
    background: transparent;
    border: none;
    border-right: 1px solid var(--dc-border);
    cursor: pointer;
    white-space: nowrap;
    max-width: 180px;
}
.dc-tab:hover:not(.dc-tab--active) { color: var(--dc-fg); background: rgba(255, 255, 255, 0.04); }
/* active tab: flush, filled to the panel surface, top accent bar, and merges
   into the content below by covering the strip's bottom border */
.dc-tab--active {
    color: var(--dc-fg);
    background: var(--dc-surface);
    margin-bottom: -1px;
    border-bottom: 1px solid var(--dc-surface);
}
.dc-tab--active::before {
    content: '';
    position: absolute;
    left: 0; right: 0; top: 0;
    height: 2px;
    background: var(--dc-accent);
}
.dc-tab-title { overflow: hidden; text-overflow: ellipsis; }
.dc-tab-close {
    opacity: 0;
    color: var(--dc-fg-muted);
    padding: 0 2px;
    border-radius: var(--dc-radius);
    font-size: 9px;
}
.dc-tab:hover .dc-tab-close,
.dc-tab--active .dc-tab-close { opacity: 0.65; }
.dc-tab-close:hover { opacity: 1; color: var(--dc-danger); }
/* explanatory hover tooltip */
.dc-tip {
    max-width: 210px;
    padding: 5px 7px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--dc-fg-muted);
    pointer-events: none;
}
.dc-tip b { color: var(--dc-fg); font-weight: 500; }

/* popover (color picker, select dropdown, joystick) */
.dc-popover {
    position: fixed;
    z-index: 3000;
    background: var(--dc-surface);
    border: 1px solid var(--dc-border);
    box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.4);
    padding: 6px;
}

/* context menu */
.dc-menu {
    position: fixed;
    z-index: 3000;
    min-width: 150px;
    padding: 3px;
    background: var(--dc-surface);
    border: 1px solid var(--dc-border);
    box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.4);
    font-size: var(--dc-size-sm);
}
.dc-menu-item {
    padding: 4px 8px;
    color: var(--dc-fg);
    cursor: pointer;
    white-space: nowrap;
    text-transform: lowercase;
}
.dc-menu-item:hover { background: var(--dc-accent); color: var(--dc-on-accent); }
.dc-menu-item--disabled { color: var(--dc-fg-muted); cursor: default; }
.dc-menu-item--disabled:hover { background: transparent; color: var(--dc-fg-muted); }
.dc-menu-sep { height: 1px; margin: 3px 0; background: var(--dc-border-subtle); }

.dc-content { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden; }
.dc-content::-webkit-scrollbar { width: 8px; height: 8px; }
.dc-content::-webkit-scrollbar-thumb { background: var(--dc-border); border-radius: var(--dc-radius); }

/* ---- panel body --------------------------------------------------- */
.dc-panel { display: flex; flex-direction: column; }

/* label + control row */
.dc-row {
    display: flex;
    align-items: center;
    gap: var(--dc-gap);
    min-height: var(--dc-row-h);
    padding: var(--dc-pad-y) var(--dc-pad-x);
    border-bottom: 1px solid var(--dc-border-subtle);
}
.dc-row--disabled { opacity: 0.5; pointer-events: none; }
.dc-row--hidden { display: none; }
.dc-row--filtered { display: none; }
/* multi-field controls (vec / rotation / interval) put the label on its own
   line and give the fields the full row width \u2014 room for 3\u20134 digit numbers */
.dc-row--stacked { flex-direction: column; align-items: stretch; gap: 3px; }
.dc-row--stacked .dc-label { flex: none; max-width: none; width: 100%; }
.dc-row--stacked .dc-control { width: 100%; }
/* an optional control: leading toggle + greyed-out control when off */
.dc-control--disabled { opacity: 0.4; pointer-events: none; }
.dc-optional { flex: 0 0 auto; margin-right: 2px; }

/* panel filter/search field */
.dc-filter-row { padding: 4px var(--dc-pad-x); border-bottom: 1px solid var(--dc-border); background: var(--dc-surface); }
.dc-filter { width: 100%; }
.dc-label {
    flex: 0 0 32%;
    max-width: 32%;
    color: var(--dc-fg);
    font-size: var(--dc-size-sm);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dc-control { flex: 1 1 auto; display: flex; align-items: center; gap: var(--dc-gap); min-width: 0; }

/* ---- inputs ------------------------------------------------------- */
.dc-input {
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
    background: var(--dc-surface-muted);
    color: var(--dc-fg);
    font-family: var(--dc-font);
    font-size: var(--dc-size-sm);
    padding: var(--dc-pad-y) 6px;
    border: 1px solid var(--dc-border);
    border-radius: var(--dc-radius);
    outline: none;
}
.dc-input:focus { border-color: var(--dc-fg-muted); }
.dc-input--num { flex: 0 0 auto; width: 56px; text-align: right; font-variant-numeric: tabular-nums; }

/* custom slider: a thin squared track with an accent fill and a bar thumb */
.dc-slider {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    height: 14px;
    display: flex;
    align-items: center;
    cursor: pointer;
    touch-action: none;
}
.dc-slider::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    height: 4px;
    transform: translateY(-50%);
    background: var(--dc-surface-muted);
    border: 1px solid var(--dc-border);
}
.dc-slider-fill {
    position: absolute;
    left: 0;
    top: 50%;
    height: 4px;
    transform: translateY(-50%);
    background: var(--dc-accent);
    pointer-events: none;
}
.dc-slider-thumb {
    position: absolute;
    top: 50%;
    width: 2px;
    height: 12px;
    background: var(--dc-fg);
    transform: translate(-50%, -50%);
    pointer-events: none;
}

/* a number field wired for drag-to-scrub */
.dc-scrub { cursor: ew-resize; }
.dc-scrub:focus { cursor: text; }

/* fill-backed slider: the number field, with the value as a background fill */
.dc-slidernum {
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
    text-align: center;
    cursor: ew-resize;
    appearance: textfield;
    -moz-appearance: textfield;
}
.dc-slidernum:focus { cursor: text; }
.dc-slidernum::-webkit-inner-spin-button,
.dc-slidernum::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }

.dc-check {
    flex: 0 0 auto;
    width: 15px; height: 15px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--dc-surface-muted);
    border: 1px solid var(--dc-border);
    color: var(--dc-on-accent);
    font-size: 10px;
    line-height: 1;
    padding: 0;
    cursor: pointer;
}
.dc-check:hover { border-color: var(--dc-fg-muted); }
.dc-check--on { background: var(--dc-accent); border-color: var(--dc-accent); }

.dc-select {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    background: var(--dc-surface-muted);
    color: var(--dc-fg);
    font-family: var(--dc-font);
    font-size: var(--dc-size-sm);
    padding: var(--dc-pad-y) 6px;
    border: 1px solid var(--dc-border);
    cursor: pointer;
}
.dc-select:hover { border-color: var(--dc-fg-muted); }
.dc-select-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dc-select-caret { flex: 0 0 auto; color: var(--dc-fg-muted); font-size: 9px; }
.dc-select-list { display: flex; flex-direction: column; max-height: 240px; overflow-y: auto; margin: -6px; }
.dc-select-option { padding: 4px 8px; cursor: pointer; white-space: nowrap; color: var(--dc-fg); font-size: var(--dc-size-sm); }
.dc-select-option:hover { background: var(--dc-accent); color: var(--dc-on-accent); }
.dc-select-option--on { background: var(--dc-surface-muted); }

.dc-button {
    flex: 1 1 auto;
    background: var(--dc-surface-muted);
    color: var(--dc-fg);
    font-family: var(--dc-font);
    font-size: var(--dc-size-sm);
    text-transform: lowercase;
    padding: 3px var(--dc-pad-x);
    border: 1px solid var(--dc-border);
    border-radius: var(--dc-radius);
    cursor: pointer;
}
.dc-button:hover { background: var(--dc-accent); color: var(--dc-on-accent); border-color: var(--dc-accent); }
.dc-button:active { transform: translateY(1px); }

/* vector grid: N fields sharing a row. each field is one bordered unit \u2014
   an inset axis label + hairline divider + a borderless, tabular number. */
.dc-vec { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 3px; flex: 1 1 auto; min-width: 0; }
.dc-vec-field {
    display: flex;
    align-items: stretch;
    min-width: 0;
    background: var(--dc-surface-muted);
    border: 1px solid var(--dc-border);
}
.dc-vec-field:focus-within { border-color: var(--dc-fg-muted); }
.dc-vec-axis {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    padding: 0 4px;
    color: var(--dc-fg-muted);
    font-size: 9px;
    border-right: 1px solid var(--dc-border);
    user-select: none;
}
.dc-vec .dc-input {
    width: 100%;
    min-width: 0;
    text-align: right;
    padding: 2px 4px;
    background: transparent;
    border: none;
    font-variant-numeric: tabular-nums;
}

/* vector tools: joystick + link toggle */
.dc-vec-tool {
    flex: 0 0 auto;
    align-self: stretch;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--dc-surface-muted);
    border: 1px solid var(--dc-border);
    color: var(--dc-fg-muted);
    cursor: pointer;
    font-size: 11px;
    line-height: 1;
    padding: 0 6px;
}
.dc-vec-tool:hover { color: var(--dc-fg); }
.dc-vec-tool--on { color: var(--dc-on-accent); background: var(--dc-accent); border-color: var(--dc-accent); }

/* joystick pad */
.dc-pad {
    position: relative;
    width: 132px;
    height: 132px;
    background: var(--dc-surface-muted);
    border: 1px solid var(--dc-border);
    cursor: crosshair;
    touch-action: none;
}
.dc-pad::before, .dc-pad::after { content: ''; position: absolute; background: var(--dc-border-subtle); }
.dc-pad::before { left: 50%; top: 0; bottom: 0; width: 1px; }
.dc-pad::after { top: 50%; left: 0; right: 0; height: 1px; }
.dc-pad-cursor {
    position: absolute;
    width: 8px; height: 8px;
    background: var(--dc-accent);
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.5);
    transform: translate(-50%, -50%);
    pointer-events: none;
}

/* color */
.dc-color { display: flex; align-items: center; gap: var(--dc-gap); flex: 1 1 auto; min-width: 0; }
.dc-swatch {
    flex: 0 0 auto;
    width: 22px; height: 18px;
    border: 1px solid var(--dc-border);
    padding: 0;
    cursor: pointer;
}
.dc-color-hex { flex: 1 1 auto; min-width: 0; text-align: left; text-transform: uppercase; }

/* color picker popover */
.dc-cp { display: flex; flex-direction: column; gap: 6px; width: 168px; }
.dc-cp-sv {
    position: relative;
    width: 100%;
    height: 120px;
    cursor: crosshair;
    touch-action: none;
    background-image:
        linear-gradient(to top, #000, rgba(0, 0, 0, 0)),
        linear-gradient(to right, #fff, rgba(255, 255, 255, 0));
}
.dc-cp-cursor {
    position: absolute;
    width: 10px; height: 10px;
    border: 1px solid #fff;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
    transform: translate(-50%, -50%);
    pointer-events: none;
}
.dc-cp-hue {
    position: relative;
    width: 100%;
    height: 12px;
    cursor: pointer;
    touch-action: none;
    background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);
}
.dc-cp-hue-cursor {
    position: absolute;
    top: -1px; bottom: -1px;
    width: 3px;
    background: #fff;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
    transform: translateX(-50%);
    pointer-events: none;
}

/* ---- folder ------------------------------------------------------- */
.dc-folder { display: flex; flex-direction: column; border-bottom: 1px solid var(--dc-border); }
.dc-folder-title {
    display: flex;
    align-items: center;
    gap: var(--dc-gap);
    padding: 4px var(--dc-pad-x);
    font-size: var(--dc-size-sm);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--dc-fg-muted);
    background: var(--dc-surface-muted);
    cursor: pointer;
}
.dc-folder-title:hover { color: var(--dc-fg); }
.dc-folder-chevron { flex: 0 0 auto; transition: transform 0.12s ease; }
.dc-folder--collapsed .dc-folder-chevron { transform: rotate(-90deg); }
.dc-folder-body { display: flex; flex-direction: column; }
.dc-folder--collapsed .dc-folder-body { display: none; }
/* tiles: a responsive grid of compact widgets. grid-template-columns is set inline. */
.dc-folder-body--grid { display: grid; gap: 6px; align-items: start; }
.dc-folder-body--grid > * { min-width: 0; }

/* ---- monitors ----------------------------------------------------- */
.dc-monitor-value { color: var(--dc-fg); font-variant-numeric: tabular-nums; text-align: right; flex: 1 1 auto; }
.dc-monitor-value--copy { cursor: pointer; }
.dc-monitor-value--copy:hover { text-decoration: underline dotted; text-underline-offset: 2px; }
.dc-monitor-value--copied { color: var(--dc-success); }
.dc-graph { display: block; position: static; inset: auto; width: 100%; height: 46px; background: var(--dc-surface-muted); border: 1px solid var(--dc-border); border-radius: var(--dc-radius); }
.dc-graph-row { flex-direction: column; align-items: stretch; gap: 3px; }
.dc-graph-head { display: flex; justify-content: space-between; align-items: baseline; font-size: var(--dc-size-sm); color: var(--dc-fg); }
.dc-graph-now { font-variant-numeric: tabular-nums; color: var(--dc-fg); }
/* runtime stacked/lines switch, sits at the right of the head */
.dc-graph-toggle { flex: none; background: transparent; border: 1px solid var(--dc-border); border-radius: var(--dc-radius); color: var(--dc-fg-muted); cursor: pointer; padding: 0 5px; font-size: 9px; line-height: 14px; text-transform: lowercase; }
.dc-graph-toggle:hover { color: var(--dc-fg); border-color: var(--dc-fg-muted); }
/* fixed equal slots (not space-between) so a changing digit count never reflows siblings */
.dc-graph-stats { display: flex; gap: 8px; font-size: 9px; color: var(--dc-fg-muted); font-variant-numeric: tabular-nums; }
.dc-graph-stats > * { flex: 1 1 0; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dc-graph-stats > *:nth-child(2):not(:last-child) { text-align: center; }
.dc-graph-stats > *:last-child:not(:first-child) { text-align: right; }
.dc-graph-stats b { color: var(--dc-fg); font-weight: 500; }

/* ---- watch widgets ------------------------------------------------ */
/* legend, shared by lines (series) and states (dwell %). labels are static so they
   show at natural width; only the value changes, so it gets a fixed-width right-aligned
   slot \u2014 the item width stays constant as digits change, so nothing reflows. */
.dc-legend { display: flex; flex-wrap: wrap; gap: 2px 12px; margin-top: 1px; font-size: 9px; color: var(--dc-fg-muted); font-variant-numeric: tabular-nums; }
.dc-legend-item { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; user-select: none; }
/* a series clicked out of the isolated set: dimmed but still readable */
.dc-legend-item--hidden { opacity: 0.4; }
.dc-legend-swatch { width: 9px; height: 3px; flex: none; }
.dc-legend-key { color: var(--dc-fg-muted); white-space: nowrap; }
.dc-legend-val { color: var(--dc-fg); flex: none; width: 7ch; text-align: right; overflow: hidden; }
/* the series under the cursor while hovering a lines chart */
.dc-legend-item--active .dc-legend-key { color: var(--dc-fg); font-weight: 500; }
.dc-legend-item--active .dc-legend-swatch { height: 5px; }

/* stat: a headline number with optional delta + sparkline */
.dc-stat-row { flex-direction: column; align-items: stretch; gap: 1px; }
.dc-stat-label { font-size: var(--dc-size-sm); color: var(--dc-fg-muted); }
.dc-stat-main { display: flex; align-items: baseline; gap: 6px; }
.dc-stat-value { font-size: 20px; line-height: 1.15; color: var(--dc-fg); font-variant-numeric: tabular-nums; }
.dc-stat-delta { font-size: 9px; color: var(--dc-fg-muted); font-variant-numeric: tabular-nums; }
.dc-stat-delta--up { color: var(--dc-success); }
.dc-stat-delta--down { color: var(--dc-danger); }
.dc-stat-spark { display: block; width: 100%; height: 20px; margin-top: 2px; }

/* bars: one dom bar per category */
.dc-bars { display: flex; flex-direction: column; gap: 3px; width: 100%; }
.dc-bar { display: flex; align-items: center; gap: 6px; }
.dc-bar-label { flex: 0 0 auto; width: 66px; font-size: var(--dc-size-sm); color: var(--dc-fg-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dc-bar-track { flex: 1 1 auto; height: 10px; min-width: 0; background: var(--dc-surface-muted); border: 1px solid var(--dc-border); }
.dc-bar-fill { display: block; height: 100%; background: var(--dc-accent); transition: width 0.1s linear; }
.dc-bar-val { flex: 0 0 auto; width: 46px; text-align: right; font-size: var(--dc-size-sm); color: var(--dc-fg); font-variant-numeric: tabular-nums; }

/* gauge: an arc meter */
.dc-gauge { display: block; width: 100%; height: 72px; }

/* states: a colored timeline strip */
.dc-states { display: block; width: 100%; height: 16px; background: var(--dc-surface-muted); border: 1px solid var(--dc-border); }

/* log view */
.dc-log {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
    height: 140px;
    overflow-y: auto;
    overflow-x: hidden;
    background: var(--dc-surface-muted);
    border: 1px solid var(--dc-border);
    font-size: var(--dc-size-sm);
    font-variant-numeric: tabular-nums;
}
.dc-log::-webkit-scrollbar { width: 8px; }
.dc-log::-webkit-scrollbar-thumb { background: var(--dc-border); }
/* the spacer: its height is count * line-height, driving the scrollbar */
.dc-log-sizer { position: relative; width: 100%; }
/* virtualized rows \u2014 a pool of these is positioned by transform, one per visible line */
.dc-log-line {
    position: absolute;
    left: 6px;
    right: 6px;
    top: 0;
    height: 18px;
    line-height: 18px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--dc-fg-muted);
    will-change: transform;
}
.dc-log-line--info { color: var(--dc-fg); }
.dc-log-line--warn { color: var(--dc-warn); }
.dc-log-line--error { color: var(--dc-danger); }
.dc-log-time { margin-right: 6px; color: var(--dc-fg-muted); opacity: 0.7; }

/* ---- switch (flip between editors) -------------------------------- */
.dc-switch { display: flex; flex-direction: column; gap: 2px; flex: 1 1 auto; min-width: 0; }
.dc-switch .dc-row { padding: 0; border-bottom: 0; min-height: auto; }
.dc-switch .dc-label { display: none; }
.dc-switch-toggle {
    flex: 0 0 auto;
    align-self: flex-start;
    background: var(--dc-surface-muted);
    color: var(--dc-fg-muted);
    border: 1px solid var(--dc-border);
    border-radius: var(--dc-radius);
    font-family: var(--dc-font);
    font-size: 9px;
    padding: 0 5px;
    cursor: pointer;
}
.dc-switch-toggle:hover { color: var(--dc-fg); border-color: var(--dc-fg-muted); }
`
);
function injectStyles(doc = document) {
  let style = doc.getElementById(STYLE_ID);
  if (!style) {
    style = doc.createElement("style");
    style.id = STYLE_ID;
    doc.head.appendChild(style);
  }
  style.textContent = css;
}
function dashboard(opts = {}) {
  injectStyles();
  const layer = el("div", "dashcat dc-layer");
  if (opts.target)
    layer.classList.add("dc-layer--target");
  (opts.target ?? document.body).append(layer);
  const ctx = { ticker: createTicker({ manual: opts.clock === "manual" }), doc: document, layer };
  const panels = [];
  const hidden = [];
  const nameOf = /* @__PURE__ */ new Map();
  let cascade = 0;
  let zTop = 10;
  const clamp2 = (root) => {
    const r = root.getBoundingClientRect();
    if (!r.width)
      return;
    root.style.left = `${Math.max(4, Math.min(window.innerWidth - r.width - 4, r.left))}px`;
    root.style.top = `${Math.max(4, Math.min(window.innerHeight - r.height - 4, r.top))}px`;
  };
  const clampAll = () => {
    for (const p of panels)
      if (!hidden.includes(p))
        clamp2(p.root);
  };
  const stopResize = on(window, "resize", clampAll);
  let menuEl = null;
  let menuCleanup = null;
  const closeMenu = () => {
    menuCleanup?.();
    menuCleanup = null;
    menuEl?.remove();
    menuEl = null;
  };
  const openMenu = (x, y, items) => {
    closeMenu();
    const menu = el("div", "dc-menu");
    for (const item of items) {
      if ("separator" in item) {
        menu.append(el("div", "dc-menu-sep"));
        continue;
      }
      const row = el("div", "dc-menu-item", { textContent: item.label });
      on(row, "click", () => {
        closeMenu();
        item.action();
      });
      menu.append(row);
    }
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    layer.append(menu);
    const r = menu.getBoundingClientRect();
    if (r.right > window.innerWidth)
      menu.style.left = `${x - r.width}px`;
    if (r.bottom > window.innerHeight)
      menu.style.top = `${y - r.height}px`;
    menuEl = menu;
    const onDown = (e) => {
      if (!menu.contains(e.target))
        closeMenu();
    };
    const onKey = (e) => {
      if (e.key === "Escape")
        closeMenu();
    };
    window.addEventListener("pointerdown", onDown, true);
    window.addEventListener("keydown", onKey);
    menuCleanup = () => {
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("keydown", onKey);
    };
  };
  const startDrag = (handle, root) => {
    on(handle, "pointerdown", (e) => {
      const ev = e;
      if (ev.target.closest("button"))
        return;
      ev.preventDefault();
      const rect = root.getBoundingClientRect();
      const offX = ev.clientX - rect.left;
      const offY = ev.clientY - rect.top;
      const move = (m) => {
        const x = Math.max(0, Math.min(window.innerWidth - 40, m.clientX - offX));
        const y = Math.max(0, Math.min(window.innerHeight - 20, m.clientY - offY));
        root.style.left = `${x}px`;
        root.style.top = `${y}px`;
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });
  };
  const startResize = (handle, root) => {
    on(handle, "pointerdown", (e) => {
      const ev = e;
      ev.preventDefault();
      const rect = root.getBoundingClientRect();
      const startW = rect.width;
      const startH = rect.height;
      const sx = ev.clientX;
      const sy = ev.clientY;
      const move = (m) => {
        root.style.width = `${Math.max(160, Math.min(window.innerWidth - rect.left - 4, startW + m.clientX - sx))}px`;
        root.style.height = `${Math.max(80, Math.min(window.innerHeight - rect.top - 4, startH + m.clientY - sy))}px`;
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });
  };
  const openPanelMenu = (e, panel2) => {
    const items = [{ label: "hide", action: () => panel2.hide() }];
    if (hidden.length) {
      items.push({ separator: true });
      for (const h of hidden)
        items.push({ label: `reopen: ${nameOf.get(h)?.() ?? "panel"}`, action: () => h.show() });
    }
    openMenu(e.clientX, e.clientY, items);
  };
  const createPanel2 = (options) => {
    const nameEl = el("span", "dc-panel-name", { textContent: options.title ?? "panel" });
    const chevron = el("button", "dc-panel-collapse", { type: "button", textContent: "\u25BE", title: "collapse" });
    const titleChildren = [nameEl, chevron];
    let closeEl;
    if (options.closable !== false) {
      closeEl = el("button", "dc-panel-close", { type: "button", textContent: "\u2715", title: "hide" });
      titleChildren.push(closeEl);
    }
    const titleBar = el("div", "dc-panel-title", void 0, titleChildren);
    const content = el("div", "dc-content");
    const root = el("div", "dc-panel", void 0, [titleBar, content]);
    if (options.resizable)
      root.append(el("div", "dc-panel-resize", { title: "resize" }));
    const step2 = 26;
    const k = cascade++ % 8;
    root.style.left = `${options.position ? options.position[0] : 16 + k * step2}px`;
    root.style.top = `${options.position ? options.position[1] : 16 + k * step2}px`;
    root.style.zIndex = String(++zTop);
    if (options.collapsed)
      root.classList.add("dc-panel--collapsed");
    on(root, "pointerdown", () => {
      root.style.zIndex = String(++zTop);
    });
    startDrag(titleBar, root);
    if (options.resizable)
      startResize(root.lastElementChild, root);
    on(chevron, "click", () => {
      const collapsed = root.classList.toggle("dc-panel--collapsed");
      chevron.textContent = collapsed ? "\u25B8" : "\u25BE";
    });
    on(titleBar, "contextmenu", (e) => {
      e.preventDefault();
      openPanelMenu(e, panel2);
    });
    const container = createContainer(ctx, content);
    const panel2 = Object.assign(container, {
      root,
      title(text2) {
        nameEl.textContent = text2;
        return panel2;
      },
      collapse(collapsed = true) {
        root.classList.toggle("dc-panel--collapsed", collapsed);
        chevron.textContent = collapsed ? "\u25B8" : "\u25BE";
        return panel2;
      },
      hide() {
        root.remove();
        if (!hidden.includes(panel2))
          hidden.push(panel2);
        return panel2;
      },
      show() {
        const i = hidden.indexOf(panel2);
        if (i >= 0)
          hidden.splice(i, 1);
        layer.append(root);
        root.style.zIndex = String(++zTop);
        clamp2(root);
        return panel2;
      },
      close() {
        container.destroy();
        root.remove();
        nameOf.delete(panel2);
        for (const list of [panels, hidden]) {
          const i = list.indexOf(panel2);
          if (i >= 0)
            list.splice(i, 1);
        }
      }
    });
    nameOf.set(panel2, () => nameEl.textContent ?? "panel");
    if (closeEl)
      on(closeEl, "click", () => panel2.hide());
    return panel2;
  };
  return {
    root: layer,
    context: ctx,
    panels,
    hidden,
    panel(options = {}) {
      const p = createPanel2(options);
      layer.append(p.root);
      panels.push(p);
      clamp2(p.root);
      return p;
    },
    update(now) {
      ctx.ticker.tick(now);
    },
    destroy() {
      closeMenu();
      stopResize();
      for (const p of [...panels])
        p.close();
      ctx.ticker.destroy();
      layer.remove();
    }
  };
}

// examples/src/common/dash.ts
function pinTopRight(panel2, margin = 16) {
  const apply = () => {
    panel2.root.style.left = "auto";
    panel2.root.style.right = `${margin}px`;
    panel2.root.style.top = `${margin}px`;
  };
  apply();
  window.addEventListener("resize", apply);
}
function createPanel(title, accent) {
  const panel2 = dashboard().panel({ title, collapsed: true });
  panel2.root.style.setProperty("--dc-accent", accent);
  pinTopRight(panel2);
  return panel2;
}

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

// examples/src/common/ink.ts
var d = schema;
var light = vec3(...rgb(palette.light));
function ink(hex) {
  return vec3(...rgb(hex));
}
function depthInk(color2, position, radius) {
  const view2 = mul(cameraViewMatrix, vec4(position, f32(1)));
  const origin = mul(cameraViewMatrix, vec4(0, 0, 0, 1));
  const depth = varying(view2.z.sub(origin.z).div(f32(radius)), "v_ink_depth");
  const weight = smoothstep(f32(-1), f32(1), depth).mul(f32(0.7)).add(f32(0.22));
  return mix(ink(palette.base), color2, weight);
}
function lineInk(color2, radius) {
  const start = attribute("instanceStart", d.vec3f);
  const end = attribute("instanceEnd", d.vec3f);
  const along = attribute("uv", d.vec2f).x;
  const world = mul(modelWorldMatrix, vec4(mix(start, end, along), f32(1)));
  return depthInk(color2, world.xyz, radius);
}
function isoline(value, width = 1) {
  const distance3 = abs(fract(value.add(f32(0.5))).sub(f32(0.5)));
  const footprint = fwidth(value).max(f32(1e-5));
  const halfWidth = width * devicePixelRatio / 2;
  return f32(1).sub(smoothstep(f32(Math.max(0, halfWidth - 0.5)), f32(halfWidth + 0.5), distance3.div(footprint)));
}
function pixels(css2) {
  return css2 * 2 * devicePixelRatio;
}

// examples/src/common/renderer.ts
async function webgpuAvailable() {
  if (typeof navigator === "undefined" || !navigator.gpu) return false;
  try {
    const adapter = await navigator.gpu.requestAdapter();
    return adapter != null;
  } catch {
    return false;
  }
}
async function createRenderer(options = {}) {
  if (await webgpuAvailable()) {
    try {
      const renderer3 = new WebGPURenderer(options);
      await renderer3.init();
      return renderer3;
    } catch (err) {
      console.warn("[examples] WebGPU init failed, falling back to WebGL2:", err);
    }
  }
  const renderer2 = new WebGLRenderer(options);
  await renderer2.init();
  return renderer2;
}

// examples/src/example-frustum-culling.ts
var MAX_AGENTS = 16;
var ACCENT = spectrum[0];
var BLOCKS = 8;
var BLOCK = 1.1;
var FIELD = BLOCKS * BLOCK;
var ROAD = 0.32;
var PER_BLOCK = 1;
var ORBS = 16;
var EYE_HEIGHT = 0.75;
var TURN_RATE = 7;
function street(i) {
  return -FIELD / 2 + i * BLOCK;
}
var settings = { agents: 1, fov: 52, range: 4.4, speed: 0.8, cones: true };
var buildings = [];
var orbs = [];
var seenBy = [];
var rng = mulberry32_exports.create(11);
var nextRandom = () => mulberry32_exports.sample(rng);
var _build_center = vec3_exports2.create();
var _build_size = vec3_exports2.create();
for (let bz = 0; bz < BLOCKS; bz++) {
  for (let bx = 0; bx < BLOCKS; bx++) {
    const minX = street(bx) + ROAD / 2;
    const maxX = street(bx + 1) - ROAD / 2;
    const minZ = street(bz) + ROAD / 2;
    const maxZ = street(bz + 1) - ROAD / 2;
    for (let k = 0; k < PER_BLOCK; k++) {
      const width = random_exports.float(nextRandom, 0.35, 0.5);
      const height = random_exports.float(nextRandom, 0.4, 2.2);
      vec3_exports2.set(
        _build_center,
        random_exports.float(nextRandom, minX + width / 2, maxX - width / 2),
        height / 2,
        random_exports.float(nextRandom, minZ + width / 2, maxZ - width / 2)
      );
      vec3_exports2.set(_build_size, width, height, width);
      const box = box3_exports2.create();
      box3_exports2.setFromCenterAndSize(box, _build_center, _build_size);
      buildings.push(box);
      seenBy.push(-1);
    }
  }
}
for (let i = 0; i < ORBS; i++) {
  orbs.push({
    center: [
      street(random_exports.int(nextRandom, 0, BLOCKS)) + random_exports.float(nextRandom, -0.4, 0.4),
      random_exports.float(nextRandom, 0.4, 2.4),
      street(random_exports.int(nextRandom, 0, BLOCKS)) + random_exports.float(nextRandom, -0.4, 0.4)
    ],
    radius: random_exports.float(nextRandom, 0.12, 0.24)
  });
  seenBy.push(-1);
}
var DIRS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1]
];
function createAgent() {
  const dir = random_exports.int(nextRandom, 0, 3);
  return {
    frustum: frustum_exports.create(),
    corners: [
      vec3_exports2.create(),
      vec3_exports2.create(),
      vec3_exports2.create(),
      vec3_exports2.create(),
      vec3_exports2.create(),
      vec3_exports2.create(),
      vec3_exports2.create(),
      vec3_exports2.create()
    ],
    eye: vec3_exports2.create(),
    target: vec3_exports2.create(),
    cellX: random_exports.int(nextRandom, 0, BLOCKS),
    cellZ: random_exports.int(nextRandom, 0, BLOCKS),
    dir,
    along: 0,
    pace: random_exports.float(nextRandom, 0.8, 1.3),
    facing: Math.atan2(DIRS[dir][0], DIRS[dir][1])
  };
}
var agents = [];
for (let i = 0; i < MAX_AGENTS; i++) agents.push(createAgent());
agents[0].cellX = BLOCKS / 2;
agents[0].cellZ = BLOCKS / 2;
function turn(agent) {
  const back = (agent.dir + 2) % 4;
  const options = [];
  for (let d2 = 0; d2 < 4; d2++) {
    if (d2 === back) continue;
    const nx = agent.cellX + DIRS[d2][0];
    const nz = agent.cellZ + DIRS[d2][1];
    if (nx < 0 || nx > BLOCKS || nz < 0 || nz > BLOCKS) continue;
    options.push(d2);
  }
  if (options.length === 0) agent.dir = back;
  else if (options.includes(agent.dir) && random_exports.bool(nextRandom, 0.62)) return;
  else agent.dir = random_exports.choice(nextRandom, options);
}
function walk(agent, delta) {
  agent.along += delta * agent.pace * settings.speed / BLOCK;
  while (agent.along >= 1) {
    agent.cellX += DIRS[agent.dir][0];
    agent.cellZ += DIRS[agent.dir][1];
    agent.along -= 1;
    turn(agent);
  }
  const dx = DIRS[agent.dir][0];
  const dz = DIRS[agent.dir][1];
  vec3_exports2.set(
    agent.eye,
    street(agent.cellX) + dx * agent.along * BLOCK,
    EYE_HEIGHT,
    street(agent.cellZ) + dz * agent.along * BLOCK
  );
  agent.facing += deltaAngle(agent.facing, Math.atan2(dx, dz)) * Math.min(1, delta * TURN_RATE);
  vec3_exports2.set(
    agent.target,
    agent.eye[0] + Math.sin(agent.facing) * 4,
    EYE_HEIGHT * 0.75,
    agent.eye[2] + Math.cos(agent.facing) * 4
  );
}
var view = mat4_exports2.create();
var projection2 = mat4_exports2.create();
var UP = [0, 1, 0];
function look(delta) {
  for (let i = 0; i < seenBy.length; i++) seenBy[i] = -1;
  mat4_exports2.perspectiveZO(projection2, settings.fov * Math.PI / 180, 1.5, 0.25, settings.range);
  let seen2 = 0;
  for (let a = 0; a < settings.agents; a++) {
    const agent = agents[a];
    walk(agent, delta);
    mat4_exports2.lookAt(view, agent.eye, agent.target, UP);
    frustum_exports.setFromViewProjectionMatrixZO(agent.frustum, projection2, view);
    frustum_exports.corners(agent.corners, agent.frustum);
    for (let i = 0; i < buildings.length; i++) {
      if (seenBy[i] >= 0 || !frustum_exports.intersectsBox3(agent.frustum, buildings[i])) continue;
      seenBy[i] = a;
      seen2++;
    }
    for (let i = 0; i < orbs.length; i++) {
      const at = buildings.length + i;
      if (seenBy[at] >= 0 || !frustum_exports.intersectsSphere(agent.frustum, orbs[i])) continue;
      seenBy[at] = a;
      seen2++;
    }
  }
  return seen2;
}
var renderer = await createRenderer({ antialias: true });
var canvas2 = renderer.domElement;
document.body.appendChild(canvas2);
renderer.setPixelRatio(devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
canvas2.style.touchAction = "none";
var scene = new Scene();
var camera = new PerspectiveCamera(Math.PI / 5, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position[0] = 0;
camera.position[1] = 13;
camera.position[2] = 15;
scene.add(camera);
var controls = new OrbitControls(camera, canvas2);
controls.enableDamping = true;
controls.dampingFactor = 0.1;
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
function createField(geometry, count, box) {
  const placement = new Float32Array(count * 4);
  const extent = new Float32Array(count * 4);
  const lighting = new Float32Array(count * 4);
  const placementBuffer = new GpuBuffer(schema.array(schema.vec4f), { data: placement, usage: "storage" });
  const extentBuffer = new GpuBuffer(schema.array(schema.vec4f), { data: extent, usage: "storage" });
  const lightingBuffer = new GpuBuffer(schema.array(schema.vec4f), { data: lighting, usage: "storage" });
  const place = index(storage(placementBuffer), instanceIndex);
  const size3 = index(storage(extentBuffer), instanceIndex);
  const shading = index(storage(lightingBuffer), instanceIndex);
  const position = attribute("position", schema.vec3f);
  const normal = attribute("normal", schema.vec3f);
  const world = add$1(mul(position, size3.xyz), place.xyz);
  const clip = mul(cameraProjectionMatrix, mul(cameraViewMatrix, vec4(world, f32(1))));
  const vNormal = varying(mul(cameraViewMatrix, vec4(normal, f32(0))).xyz, "v_n");
  const vSeen = varying(shading.x, "v_seen").setInterpolation("flat");
  const vTint = varying(shading.yzw, "v_tint");
  const uv2 = varying(attribute("uv", schema.vec2f), "v_uv");
  const edge = box ? max$1(isoline(uv2.x, 2.4), isoline(uv2.y, 2.4)) : f32(1).sub(smoothstep(f32(0.35), f32(0.55), vNormal.z.abs()));
  const seenEdge = box ? max$1(isoline(uv2.x, 3.6), isoline(uv2.y, 3.6)) : edge;
  const unseenColor = mix(ink(palette.base), light, edge.mul(f32(0.6)));
  const seenColor = mix(ink(palette.base), vTint, f32(0.045).add(seenEdge.mul(f32(0.95))));
  const color2 = mix(unseenColor, seenColor, vSeen);
  const shaded = mix(color2, depthInk(color2, world, 6), f32(0.6));
  const mesh = new Mesh(geometry, new Material({ vertex: clip, fragment: vec4(shaded, f32(1)) }));
  mesh.count = count;
  scene.add(mesh);
  return { placement, extent, lighting, placementBuffer, extentBuffer, lightingBuffer };
}
var cityField = createField(createBoxGeometry(1, 1, 1), buildings.length, true);
var orbField = createField(createSphereGeometry(1, 10, 8), orbs.length, false);
var _center2 = vec3_exports2.create();
var _size = vec3_exports2.create();
for (let i = 0; i < buildings.length; i++) {
  box3_exports2.center(_center2, buildings[i]);
  box3_exports2.size(_size, buildings[i]);
  cityField.placement[i * 4] = _center2[0];
  cityField.placement[i * 4 + 1] = _center2[1];
  cityField.placement[i * 4 + 2] = _center2[2];
  cityField.extent[i * 4] = _size[0];
  cityField.extent[i * 4 + 1] = _size[1];
  cityField.extent[i * 4 + 2] = _size[2];
}
for (let i = 0; i < orbs.length; i++) {
  orbField.placement[i * 4] = orbs[i].center[0];
  orbField.placement[i * 4 + 1] = orbs[i].center[1];
  orbField.placement[i * 4 + 2] = orbs[i].center[2];
  orbField.extent[i * 4] = orbs[i].radius;
  orbField.extent[i * 4 + 1] = orbs[i].radius;
  orbField.extent[i * 4 + 2] = orbs[i].radius;
}
cityField.placementBuffer.needsUpdate = true;
cityField.extentBuffer.needsUpdate = true;
orbField.placementBuffer.needsUpdate = true;
orbField.extentBuffer.needsUpdate = true;
var EDGES = [0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7];
var coneMaterial = new LineMaterial({
  color: vec4(mix(light, lineInk(light, 6), f32(0.6)), f32(0.95)),
  lineWidth: pixels(2),
  transparent: true
});
coneMaterial.depthTest = false;
coneMaterial.depthWrite = false;
var cones = agents.map(() => {
  const points = new Float32Array(EDGES.length * 3);
  const geometry = new LineSegmentsGeometry(points, EDGES.length);
  const line = new LineSegments(geometry, coneMaterial);
  scene.add(line);
  return { points, geometry, line };
});
var lookMs = 0;
var seen = 0;
var panel = createPanel("frustum culling", ACCENT);
panel.add(settings, "agents", { min: 1, max: MAX_AGENTS, step: 1, label: "Agents" });
panel.add(settings, "fov", { min: 15, max: 110, step: 1, label: "Field of view" });
panel.add(settings, "range", { min: 1.5, max: 12, step: 0.1, label: "Sight range" });
panel.add(settings, "speed", { min: 0, max: 6, step: 0.05, label: "Patrol speed" });
panel.add(settings, "cones", { label: "Cones" });
panel.monitor(() => `${seen} / ${seenBy.length}`, { label: "seen" });
panel.monitor(() => settings.agents * seenBy.length, { label: "tests" });
panel.monitor(() => lookMs, { label: "culling", unit: "duration" });
scene.updateWorldMatrix();
camera.updateViewMatrix();
var scenePass = pass(scene, camera, { clearColor, samples: 4 });
var outputNode = fxaa(scenePass.getTextureNode());
var renderPipeline = new RenderPipeline(renderer, outputNode);
var seenTint = rgb(ACCENT);
var unseen = rgb(palette.light);
function paint(field2, offset2, count) {
  for (let i = 0; i < count; i++) {
    const agent = seenBy[offset2 + i];
    const tint = agent >= 0 ? seenTint : null;
    field2.lighting[i * 4] = tint ? 1 : 0;
    field2.lighting[i * 4 + 1] = tint ? tint[0] : unseen[0];
    field2.lighting[i * 4 + 2] = tint ? tint[1] : unseen[1];
    field2.lighting[i * 4 + 3] = tint ? tint[2] : unseen[2];
  }
  field2.lightingBuffer.needsUpdate = true;
}
var last = -1;
function frame(tms) {
  const t = tms / 1e3;
  if (last < 0) last = t;
  const delta = Math.min(t - last, 0.05);
  last = t;
  const started = performance.now();
  seen = look(delta);
  lookMs = performance.now() - started;
  paint(cityField, 0, buildings.length);
  paint(orbField, buildings.length, orbs.length);
  for (let a = 0; a < cones.length; a++) {
    const cone = cones[a];
    cone.line.visible = settings.cones && a < settings.agents;
    if (!cone.line.visible) continue;
    for (let e = 0; e < EDGES.length; e++) {
      const corner = agents[a].corners[EDGES[e]];
      cone.points[e * 3] = corner[0];
      cone.points[e * 3 + 1] = corner[1];
      cone.points[e * 3 + 2] = corner[2];
    }
    cone.geometry.update(cone.points);
  }
  controls.update();
  scene.updateWorldMatrix();
  camera.updateViewMatrix();
  renderPipeline.render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
