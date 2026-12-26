(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // raw/03_3d_webgl_webgpu/greggman__twgl.js/3rdparty/chroma.min.js
  var require_chroma_min = __commonJS({
    "raw/03_3d_webgl_webgpu/greggman__twgl.js/3rdparty/chroma.min.js"(exports, module) {
      !(function(r, e) {
        "object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : r.chroma = e();
      })(exports, function() {
        "use strict";
        for (var n = function(r2, e2, n2) {
          return void 0 === e2 && (e2 = 0), void 0 === n2 && (n2 = 1), r2 < e2 ? e2 : n2 < r2 ? n2 : r2;
        }, e = {}, r = 0, t = ["Boolean", "Number", "String", "Function", "Array", "Date", "RegExp", "Undefined", "Null"]; r < t.length; r += 1) {
          var a = t[r];
          e["[object " + a + "]"] = a.toLowerCase();
        }
        var Y = function(r2) {
          return e[Object.prototype.toString.call(r2)] || "object";
        }, f = Math.PI, o = { clip_rgb: function(r2) {
          r2._clipped = false, r2._unclipped = r2.slice(0);
          for (var e2 = 0; e2 <= 3; e2++) e2 < 3 ? ((r2[e2] < 0 || 255 < r2[e2]) && (r2._clipped = true), r2[e2] = n(r2[e2], 0, 255)) : 3 === e2 && (r2[e2] = n(r2[e2], 0, 1));
          return r2;
        }, limit: n, type: Y, unpack: function(e2, r2) {
          return void 0 === r2 && (r2 = null), 3 <= e2.length ? Array.prototype.slice.call(e2) : "object" == Y(e2[0]) && r2 ? r2.split("").filter(function(r3) {
            return void 0 !== e2[0][r3];
          }).map(function(r3) {
            return e2[0][r3];
          }) : e2[0];
        }, last: function(r2) {
          if (r2.length < 2) return null;
          var e2 = r2.length - 1;
          return "string" == Y(r2[e2]) ? r2[e2].toLowerCase() : null;
        }, PI: f, TWOPI: 2 * f, PITHIRD: f / 3, DEG2RAD: f / 180, RAD2DEG: 180 / f }, b = { format: {}, autodetect: [] }, c = o.last, i = o.clip_rgb, l = o.type, u = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if ("object" === l(r2[0]) && r2[0].constructor && r2[0].constructor === this.constructor) return r2[0];
          var n2 = c(r2), t2 = false;
          if (!n2) {
            t2 = true, b.sorted || (b.autodetect = b.autodetect.sort(function(r3, e3) {
              return e3.p - r3.p;
            }), b.sorted = true);
            for (var a2 = 0, f2 = b.autodetect; a2 < f2.length; a2 += 1) {
              var o2 = f2[a2];
              if (n2 = o2.test.apply(o2, r2)) break;
            }
          }
          if (!b.format[n2]) throw new Error("unknown format: " + r2);
          var u2 = b.format[n2].apply(null, t2 ? r2 : r2.slice(0, -1));
          this._rgb = i(u2), 3 === this._rgb.length && this._rgb.push(1);
        };
        u.prototype.toString = function() {
          return "function" == l(this.hex) ? this.hex() : "[" + this._rgb.join(",") + "]";
        };
        var A = u, h = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(h.Color, [null].concat(r2)))();
        };
        h.Color = A, h.version = "2.1.0";
        var _ = h, d = o.unpack, s = Math.max, p = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = d(r2, "rgb"), t2 = n2[0], a2 = n2[1], f2 = n2[2], o2 = 1 - s(t2 /= 255, s(a2 /= 255, f2 /= 255)), u2 = o2 < 1 ? 1 / (1 - o2) : 0;
          return [(1 - t2 - o2) * u2, (1 - a2 - o2) * u2, (1 - f2 - o2) * u2, o2];
        }, g = o.unpack, v = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = (r2 = g(r2, "cmyk"))[0], t2 = r2[1], a2 = r2[2], f2 = r2[3], o2 = 4 < r2.length ? r2[4] : 1;
          return 1 === f2 ? [0, 0, 0, o2] : [1 <= n2 ? 0 : 255 * (1 - n2) * (1 - f2), 1 <= t2 ? 0 : 255 * (1 - t2) * (1 - f2), 1 <= a2 ? 0 : 255 * (1 - a2) * (1 - f2), o2];
        }, m = o.unpack, y = o.type;
        A.prototype.cmyk = function() {
          return p(this._rgb);
        }, _.cmyk = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["cmyk"])))();
        }, b.format.cmyk = v, b.autodetect.push({ p: 2, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (r2 = m(r2, "cmyk"), "array" === y(r2) && 4 === r2.length) return "cmyk";
        } });
        var w = o.unpack, k = o.last, M = function(r2) {
          return Math.round(100 * r2) / 100;
        }, N = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = w(r2, "hsla"), t2 = k(r2) || "lsa";
          return n2[0] = M(n2[0] || 0), n2[1] = M(100 * n2[1]) + "%", n2[2] = M(100 * n2[2]) + "%", "hsla" === t2 || 3 < n2.length && n2[3] < 1 ? (n2[3] = 3 < n2.length ? n2[3] : 1, t2 = "hsla") : n2.length = 3, t2 + "(" + n2.join(",") + ")";
        }, x = o.unpack, E = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = (r2 = x(r2, "rgba"))[0], t2 = r2[1], a2 = r2[2];
          n2 /= 255, t2 /= 255, a2 /= 255;
          var f2, o2, u2 = Math.min(n2, t2, a2), c2 = Math.max(n2, t2, a2), i2 = (c2 + u2) / 2;
          return c2 === u2 ? (f2 = 0, o2 = Number.NaN) : f2 = i2 < 0.5 ? (c2 - u2) / (c2 + u2) : (c2 - u2) / (2 - c2 - u2), n2 == c2 ? o2 = (t2 - a2) / (c2 - u2) : t2 == c2 ? o2 = 2 + (a2 - n2) / (c2 - u2) : a2 == c2 && (o2 = 4 + (n2 - t2) / (c2 - u2)), (o2 *= 60) < 0 && (o2 += 360), 3 < r2.length && void 0 !== r2[3] ? [o2, f2, i2, r2[3]] : [o2, f2, i2];
        }, P = o.unpack, F = o.last, O = Math.round, j = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = P(r2, "rgba"), t2 = F(r2) || "rgb";
          return "hsl" == t2.substr(0, 3) ? N(E(n2), t2) : (n2[0] = O(n2[0]), n2[1] = O(n2[1]), n2[2] = O(n2[2]), ("rgba" === t2 || 3 < n2.length && n2[3] < 1) && (n2[3] = 3 < n2.length ? n2[3] : 1, t2 = "rgba"), t2 + "(" + n2.slice(0, "rgb" === t2 ? 3 : 4).join(",") + ")");
        }, G = o.unpack, q = Math.round, L = function() {
          for (var r2, e2 = [], n2 = arguments.length; n2--; ) e2[n2] = arguments[n2];
          var t2, a2, f2, o2 = (e2 = G(e2, "hsl"))[0], u2 = e2[1], c2 = e2[2];
          if (0 === u2) t2 = a2 = f2 = 255 * c2;
          else {
            var i2 = [0, 0, 0], l2 = [0, 0, 0], h2 = c2 < 0.5 ? c2 * (1 + u2) : c2 + u2 - c2 * u2, d2 = 2 * c2 - h2, s2 = o2 / 360;
            i2[0] = s2 + 1 / 3, i2[1] = s2, i2[2] = s2 - 1 / 3;
            for (var b2 = 0; b2 < 3; b2++) i2[b2] < 0 && (i2[b2] += 1), 1 < i2[b2] && (i2[b2] -= 1), 6 * i2[b2] < 1 ? l2[b2] = d2 + 6 * (h2 - d2) * i2[b2] : 2 * i2[b2] < 1 ? l2[b2] = h2 : 3 * i2[b2] < 2 ? l2[b2] = d2 + (h2 - d2) * (2 / 3 - i2[b2]) * 6 : l2[b2] = d2;
            t2 = (r2 = [q(255 * l2[0]), q(255 * l2[1]), q(255 * l2[2])])[0], a2 = r2[1], f2 = r2[2];
          }
          return 3 < e2.length ? [t2, a2, f2, e2[3]] : [t2, a2, f2, 1];
        }, R = /^rgb\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/, I = /^rgba\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*([01]|[01]?\.\d+)\)$/, B = /^rgb\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/, C = /^rgba\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/, D = /^hsl\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/, S = /^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/, $ = Math.round, z = function(r2) {
          var e2;
          if (r2 = r2.toLowerCase().trim(), b.format.named) try {
            return b.format.named(r2);
          } catch (r3) {
          }
          if (e2 = r2.match(R)) {
            for (var n2 = e2.slice(1, 4), t2 = 0; t2 < 3; t2++) n2[t2] = +n2[t2];
            return n2[3] = 1, n2;
          }
          if (e2 = r2.match(I)) {
            for (var a2 = e2.slice(1, 5), f2 = 0; f2 < 4; f2++) a2[f2] = +a2[f2];
            return a2;
          }
          if (e2 = r2.match(B)) {
            for (var o2 = e2.slice(1, 4), u2 = 0; u2 < 3; u2++) o2[u2] = $(2.55 * o2[u2]);
            return o2[3] = 1, o2;
          }
          if (e2 = r2.match(C)) {
            for (var c2 = e2.slice(1, 5), i2 = 0; i2 < 3; i2++) c2[i2] = $(2.55 * c2[i2]);
            return c2[3] = +c2[3], c2;
          }
          if (e2 = r2.match(D)) {
            var l2 = e2.slice(1, 4);
            l2[1] *= 0.01, l2[2] *= 0.01;
            var h2 = L(l2);
            return h2[3] = 1, h2;
          }
          if (e2 = r2.match(S)) {
            var d2 = e2.slice(1, 4);
            d2[1] *= 0.01, d2[2] *= 0.01;
            var s2 = L(d2);
            return s2[3] = +e2[4], s2;
          }
        };
        z.test = function(r2) {
          return R.test(r2) || I.test(r2) || B.test(r2) || C.test(r2) || D.test(r2) || S.test(r2);
        };
        var T = z, U = o.type;
        A.prototype.css = function(r2) {
          return j(this._rgb, r2);
        }, _.css = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["css"])))();
        }, b.format.css = T, b.autodetect.push({ p: 5, test: function(r2) {
          for (var e2 = [], n2 = arguments.length - 1; 0 < n2--; ) e2[n2] = arguments[n2 + 1];
          if (!e2.length && "string" === U(r2) && T.test(r2)) return "css";
        } });
        var V = o.unpack;
        b.format.gl = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = V(r2, "rgba");
          return n2[0] *= 255, n2[1] *= 255, n2[2] *= 255, n2;
        }, _.gl = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["gl"])))();
        }, A.prototype.gl = function() {
          var r2 = this._rgb;
          return [r2[0] / 255, r2[1] / 255, r2[2] / 255, r2[3]];
        };
        var W = o.unpack, X = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2, t2 = W(r2, "rgb"), a2 = t2[0], f2 = t2[1], o2 = t2[2], u2 = Math.min(a2, f2, o2), c2 = Math.max(a2, f2, o2), i2 = c2 - u2, l2 = 100 * i2 / 255, h2 = u2 / (255 - i2) * 100;
          return 0 === i2 ? n2 = Number.NaN : (a2 === c2 && (n2 = (f2 - o2) / i2), f2 === c2 && (n2 = 2 + (o2 - a2) / i2), o2 === c2 && (n2 = 4 + (a2 - f2) / i2), (n2 *= 60) < 0 && (n2 += 360)), [n2, l2, h2];
        }, H = o.unpack, J = Math.floor, K = function() {
          for (var r2, e2, n2, t2, a2, f2, o2 = [], u2 = arguments.length; u2--; ) o2[u2] = arguments[u2];
          var c2, i2, l2, h2 = (o2 = H(o2, "hcg"))[0], d2 = o2[1], s2 = o2[2];
          s2 *= 255;
          var b2 = 255 * d2;
          if (0 === d2) c2 = i2 = l2 = s2;
          else {
            360 === h2 && (h2 = 0), 360 < h2 && (h2 -= 360), h2 < 0 && (h2 += 360);
            var p2 = J(h2 /= 60), g2 = h2 - p2, v2 = s2 * (1 - d2), m2 = v2 + b2 * (1 - g2), y2 = v2 + b2 * g2, w2 = v2 + b2;
            switch (p2) {
              case 0:
                c2 = (r2 = [w2, y2, v2])[0], i2 = r2[1], l2 = r2[2];
                break;
              case 1:
                c2 = (e2 = [m2, w2, v2])[0], i2 = e2[1], l2 = e2[2];
                break;
              case 2:
                c2 = (n2 = [v2, w2, y2])[0], i2 = n2[1], l2 = n2[2];
                break;
              case 3:
                c2 = (t2 = [v2, m2, w2])[0], i2 = t2[1], l2 = t2[2];
                break;
              case 4:
                c2 = (a2 = [y2, v2, w2])[0], i2 = a2[1], l2 = a2[2];
                break;
              case 5:
                c2 = (f2 = [w2, v2, m2])[0], i2 = f2[1], l2 = f2[2];
            }
          }
          return [c2, i2, l2, 3 < o2.length ? o2[3] : 1];
        }, Q = o.unpack, Z = o.type;
        A.prototype.hcg = function() {
          return X(this._rgb);
        }, _.hcg = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["hcg"])))();
        }, b.format.hcg = K, b.autodetect.push({ p: 1, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (r2 = Q(r2, "hcg"), "array" === Z(r2) && 3 === r2.length) return "hcg";
        } });
        var rr = o.unpack, er = o.last, nr = Math.round, tr = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = rr(r2, "rgba"), t2 = n2[0], a2 = n2[1], f2 = n2[2], o2 = n2[3], u2 = er(r2) || "auto";
          void 0 === o2 && (o2 = 1), "auto" === u2 && (u2 = o2 < 1 ? "rgba" : "rgb");
          var c2 = "000000" + ((t2 = nr(t2)) << 16 | (a2 = nr(a2)) << 8 | (f2 = nr(f2))).toString(16);
          c2 = c2.substr(c2.length - 6);
          var i2 = "0" + nr(255 * o2).toString(16);
          switch (i2 = i2.substr(i2.length - 2), u2.toLowerCase()) {
            case "rgba":
              return "#" + c2 + i2;
            case "argb":
              return "#" + i2 + c2;
            default:
              return "#" + c2;
          }
        }, ar = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, fr = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/, or = function(r2) {
          if (r2.match(ar)) {
            4 !== r2.length && 7 !== r2.length || (r2 = r2.substr(1)), 3 === r2.length && (r2 = (r2 = r2.split(""))[0] + r2[0] + r2[1] + r2[1] + r2[2] + r2[2]);
            var e2 = parseInt(r2, 16);
            return [e2 >> 16, e2 >> 8 & 255, 255 & e2, 1];
          }
          if (r2.match(fr)) {
            5 !== r2.length && 9 !== r2.length || (r2 = r2.substr(1)), 4 === r2.length && (r2 = (r2 = r2.split(""))[0] + r2[0] + r2[1] + r2[1] + r2[2] + r2[2] + r2[3] + r2[3]);
            var n2 = parseInt(r2, 16);
            return [n2 >> 24 & 255, n2 >> 16 & 255, n2 >> 8 & 255, Math.round((255 & n2) / 255 * 100) / 100];
          }
          throw new Error("unknown hex color: " + r2);
        }, ur = o.type;
        A.prototype.hex = function(r2) {
          return tr(this._rgb, r2);
        }, _.hex = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["hex"])))();
        }, b.format.hex = or, b.autodetect.push({ p: 4, test: function(r2) {
          for (var e2 = [], n2 = arguments.length - 1; 0 < n2--; ) e2[n2] = arguments[n2 + 1];
          if (!e2.length && "string" === ur(r2) && 0 <= [3, 4, 5, 6, 7, 8, 9].indexOf(r2.length)) return "hex";
        } });
        var cr = o.unpack, ir = o.TWOPI, lr = Math.min, hr = Math.sqrt, dr = Math.acos, sr = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2, t2 = cr(r2, "rgb"), a2 = t2[0], f2 = t2[1], o2 = t2[2], u2 = lr(a2 /= 255, f2 /= 255, o2 /= 255), c2 = (a2 + f2 + o2) / 3, i2 = 0 < c2 ? 1 - u2 / c2 : 0;
          return 0 === i2 ? n2 = NaN : (n2 = (a2 - f2 + (a2 - o2)) / 2, n2 /= hr((a2 - f2) * (a2 - f2) + (a2 - o2) * (f2 - o2)), n2 = dr(n2), f2 < o2 && (n2 = ir - n2), n2 /= ir), [360 * n2, i2, c2];
        }, br = o.unpack, pr = o.limit, gr = o.TWOPI, vr = o.PITHIRD, mr = Math.cos, yr = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2, t2, a2, f2 = (r2 = br(r2, "hsi"))[0], o2 = r2[1], u2 = r2[2];
          return isNaN(f2) && (f2 = 0), isNaN(o2) && (o2 = 0), 360 < f2 && (f2 -= 360), f2 < 0 && (f2 += 360), (f2 /= 360) < 1 / 3 ? t2 = 1 - ((a2 = (1 - o2) / 3) + (n2 = (1 + o2 * mr(gr * f2) / mr(vr - gr * f2)) / 3)) : f2 < 2 / 3 ? a2 = 1 - ((n2 = (1 - o2) / 3) + (t2 = (1 + o2 * mr(gr * (f2 -= 1 / 3)) / mr(vr - gr * f2)) / 3)) : n2 = 1 - ((t2 = (1 - o2) / 3) + (a2 = (1 + o2 * mr(gr * (f2 -= 2 / 3)) / mr(vr - gr * f2)) / 3)), [255 * (n2 = pr(u2 * n2 * 3)), 255 * (t2 = pr(u2 * t2 * 3)), 255 * (a2 = pr(u2 * a2 * 3)), 3 < r2.length ? r2[3] : 1];
        }, wr = o.unpack, kr = o.type;
        A.prototype.hsi = function() {
          return sr(this._rgb);
        }, _.hsi = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["hsi"])))();
        }, b.format.hsi = yr, b.autodetect.push({ p: 2, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (r2 = wr(r2, "hsi"), "array" === kr(r2) && 3 === r2.length) return "hsi";
        } });
        var Mr = o.unpack, Nr = o.type;
        A.prototype.hsl = function() {
          return E(this._rgb);
        }, _.hsl = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["hsl"])))();
        }, b.format.hsl = L, b.autodetect.push({ p: 2, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (r2 = Mr(r2, "hsl"), "array" === Nr(r2) && 3 === r2.length) return "hsl";
        } });
        var _r = o.unpack, xr = Math.min, Ar = Math.max, Er = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2, t2, a2, f2 = (r2 = _r(r2, "rgb"))[0], o2 = r2[1], u2 = r2[2], c2 = xr(f2, o2, u2), i2 = Ar(f2, o2, u2), l2 = i2 - c2;
          return a2 = i2 / 255, 0 === i2 ? (n2 = Number.NaN, t2 = 0) : (t2 = l2 / i2, f2 === i2 && (n2 = (o2 - u2) / l2), o2 === i2 && (n2 = 2 + (u2 - f2) / l2), u2 === i2 && (n2 = 4 + (f2 - o2) / l2), (n2 *= 60) < 0 && (n2 += 360)), [n2, t2, a2];
        }, Pr = o.unpack, Fr = Math.floor, Or = function() {
          for (var r2, e2, n2, t2, a2, f2, o2 = [], u2 = arguments.length; u2--; ) o2[u2] = arguments[u2];
          var c2, i2, l2, h2 = (o2 = Pr(o2, "hsv"))[0], d2 = o2[1], s2 = o2[2];
          if (s2 *= 255, 0 === d2) c2 = i2 = l2 = s2;
          else {
            360 === h2 && (h2 = 0), 360 < h2 && (h2 -= 360), h2 < 0 && (h2 += 360);
            var b2 = Fr(h2 /= 60), p2 = h2 - b2, g2 = s2 * (1 - d2), v2 = s2 * (1 - d2 * p2), m2 = s2 * (1 - d2 * (1 - p2));
            switch (b2) {
              case 0:
                c2 = (r2 = [s2, m2, g2])[0], i2 = r2[1], l2 = r2[2];
                break;
              case 1:
                c2 = (e2 = [v2, s2, g2])[0], i2 = e2[1], l2 = e2[2];
                break;
              case 2:
                c2 = (n2 = [g2, s2, m2])[0], i2 = n2[1], l2 = n2[2];
                break;
              case 3:
                c2 = (t2 = [g2, v2, s2])[0], i2 = t2[1], l2 = t2[2];
                break;
              case 4:
                c2 = (a2 = [m2, g2, s2])[0], i2 = a2[1], l2 = a2[2];
                break;
              case 5:
                c2 = (f2 = [s2, g2, v2])[0], i2 = f2[1], l2 = f2[2];
            }
          }
          return [c2, i2, l2, 3 < o2.length ? o2[3] : 1];
        }, jr = o.unpack, Gr = o.type;
        A.prototype.hsv = function() {
          return Er(this._rgb);
        }, _.hsv = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["hsv"])))();
        }, b.format.hsv = Or, b.autodetect.push({ p: 2, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (r2 = jr(r2, "hsv"), "array" === Gr(r2) && 3 === r2.length) return "hsv";
        } });
        var qr = 18, Lr = 0.95047, Rr = 1, Ir = 1.08883, Br = 0.137931034, Cr = 0.206896552, Dr = 0.12841855, Sr = 8856452e-9, $r = o.unpack, Yr = Math.pow, zr = function(r2) {
          return (r2 /= 255) <= 0.04045 ? r2 / 12.92 : Yr((r2 + 0.055) / 1.055, 2.4);
        }, Tr = function(r2) {
          return Sr < r2 ? Yr(r2, 1 / 3) : r2 / Dr + Br;
        }, Ur = function(r2, e2, n2) {
          return r2 = zr(r2), e2 = zr(e2), n2 = zr(n2), [Tr((0.4124564 * r2 + 0.3575761 * e2 + 0.1804375 * n2) / Lr), Tr((0.2126729 * r2 + 0.7151522 * e2 + 0.072175 * n2) / Rr), Tr((0.0193339 * r2 + 0.119192 * e2 + 0.9503041 * n2) / Ir)];
        }, Vr = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = $r(r2, "rgb"), t2 = n2[0], a2 = n2[1], f2 = n2[2], o2 = Ur(t2, a2, f2), u2 = o2[0], c2 = o2[1], i2 = 116 * c2 - 16;
          return [i2 < 0 ? 0 : i2, 500 * (u2 - c2), 200 * (c2 - o2[2])];
        }, Wr = o.unpack, Xr = Math.pow, Hr = function(r2) {
          return 255 * (r2 <= 304e-5 ? 12.92 * r2 : 1.055 * Xr(r2, 1 / 2.4) - 0.055);
        }, Jr = function(r2) {
          return Cr < r2 ? r2 * r2 * r2 : Dr * (r2 - Br);
        }, Kr = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2, t2, a2, f2 = (r2 = Wr(r2, "lab"))[0], o2 = r2[1], u2 = r2[2];
          return t2 = (f2 + 16) / 116, n2 = isNaN(o2) ? t2 : t2 + o2 / 500, a2 = isNaN(u2) ? t2 : t2 - u2 / 200, t2 = Rr * Jr(t2), n2 = Lr * Jr(n2), a2 = Ir * Jr(a2), [Hr(3.2404542 * n2 - 1.5371385 * t2 - 0.4985314 * a2), Hr(-0.969266 * n2 + 1.8760108 * t2 + 0.041556 * a2), Hr(0.0556434 * n2 - 0.2040259 * t2 + 1.0572252 * a2), 3 < r2.length ? r2[3] : 1];
        }, Qr = o.unpack, Zr = o.type;
        A.prototype.lab = function() {
          return Vr(this._rgb);
        }, _.lab = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["lab"])))();
        }, b.format.lab = Kr, b.autodetect.push({ p: 2, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (r2 = Qr(r2, "lab"), "array" === Zr(r2) && 3 === r2.length) return "lab";
        } });
        var re = o.unpack, ee = o.RAD2DEG, ne = Math.sqrt, te = Math.atan2, ae = Math.round, fe = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = re(r2, "lab"), t2 = n2[0], a2 = n2[1], f2 = n2[2], o2 = ne(a2 * a2 + f2 * f2), u2 = (te(f2, a2) * ee + 360) % 360;
          return 0 === ae(1e4 * o2) && (u2 = Number.NaN), [t2, o2, u2];
        }, oe = o.unpack, ue = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = oe(r2, "rgb"), t2 = n2[0], a2 = n2[1], f2 = n2[2], o2 = Vr(t2, a2, f2), u2 = o2[0], c2 = o2[1], i2 = o2[2];
          return fe(u2, c2, i2);
        }, ce = o.unpack, ie = o.DEG2RAD, le = Math.sin, he = Math.cos, de = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = ce(r2, "lch"), t2 = n2[0], a2 = n2[1], f2 = n2[2];
          return isNaN(f2) && (f2 = 0), [t2, he(f2 *= ie) * a2, le(f2) * a2];
        }, se = o.unpack, be = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = (r2 = se(r2, "lch"))[0], t2 = r2[1], a2 = r2[2], f2 = de(n2, t2, a2), o2 = f2[0], u2 = f2[1], c2 = f2[2], i2 = Kr(o2, u2, c2);
          return [i2[0], i2[1], i2[2], 3 < r2.length ? r2[3] : 1];
        }, pe = o.unpack, ge = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = pe(r2, "hcl").reverse();
          return be.apply(void 0, n2);
        }, ve = o.unpack, me = o.type;
        A.prototype.lch = function() {
          return ue(this._rgb);
        }, A.prototype.hcl = function() {
          return ue(this._rgb).reverse();
        }, _.lch = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["lch"])))();
        }, _.hcl = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["hcl"])))();
        }, b.format.lch = be, b.format.hcl = ge, ["lch", "hcl"].forEach(function(n2) {
          return b.autodetect.push({ p: 2, test: function() {
            for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
            if (r2 = ve(r2, n2), "array" === me(r2) && 3 === r2.length) return n2;
          } });
        });
        var ye = { aliceblue: "#f0f8ff", antiquewhite: "#faebd7", aqua: "#00ffff", aquamarine: "#7fffd4", azure: "#f0ffff", beige: "#f5f5dc", bisque: "#ffe4c4", black: "#000000", blanchedalmond: "#ffebcd", blue: "#0000ff", blueviolet: "#8a2be2", brown: "#a52a2a", burlywood: "#deb887", cadetblue: "#5f9ea0", chartreuse: "#7fff00", chocolate: "#d2691e", coral: "#ff7f50", cornflower: "#6495ed", cornflowerblue: "#6495ed", cornsilk: "#fff8dc", crimson: "#dc143c", cyan: "#00ffff", darkblue: "#00008b", darkcyan: "#008b8b", darkgoldenrod: "#b8860b", darkgray: "#a9a9a9", darkgreen: "#006400", darkgrey: "#a9a9a9", darkkhaki: "#bdb76b", darkmagenta: "#8b008b", darkolivegreen: "#556b2f", darkorange: "#ff8c00", darkorchid: "#9932cc", darkred: "#8b0000", darksalmon: "#e9967a", darkseagreen: "#8fbc8f", darkslateblue: "#483d8b", darkslategray: "#2f4f4f", darkslategrey: "#2f4f4f", darkturquoise: "#00ced1", darkviolet: "#9400d3", deeppink: "#ff1493", deepskyblue: "#00bfff", dimgray: "#696969", dimgrey: "#696969", dodgerblue: "#1e90ff", firebrick: "#b22222", floralwhite: "#fffaf0", forestgreen: "#228b22", fuchsia: "#ff00ff", gainsboro: "#dcdcdc", ghostwhite: "#f8f8ff", gold: "#ffd700", goldenrod: "#daa520", gray: "#808080", green: "#008000", greenyellow: "#adff2f", grey: "#808080", honeydew: "#f0fff0", hotpink: "#ff69b4", indianred: "#cd5c5c", indigo: "#4b0082", ivory: "#fffff0", khaki: "#f0e68c", laserlemon: "#ffff54", lavender: "#e6e6fa", lavenderblush: "#fff0f5", lawngreen: "#7cfc00", lemonchiffon: "#fffacd", lightblue: "#add8e6", lightcoral: "#f08080", lightcyan: "#e0ffff", lightgoldenrod: "#fafad2", lightgoldenrodyellow: "#fafad2", lightgray: "#d3d3d3", lightgreen: "#90ee90", lightgrey: "#d3d3d3", lightpink: "#ffb6c1", lightsalmon: "#ffa07a", lightseagreen: "#20b2aa", lightskyblue: "#87cefa", lightslategray: "#778899", lightslategrey: "#778899", lightsteelblue: "#b0c4de", lightyellow: "#ffffe0", lime: "#00ff00", limegreen: "#32cd32", linen: "#faf0e6", magenta: "#ff00ff", maroon: "#800000", maroon2: "#7f0000", maroon3: "#b03060", mediumaquamarine: "#66cdaa", mediumblue: "#0000cd", mediumorchid: "#ba55d3", mediumpurple: "#9370db", mediumseagreen: "#3cb371", mediumslateblue: "#7b68ee", mediumspringgreen: "#00fa9a", mediumturquoise: "#48d1cc", mediumvioletred: "#c71585", midnightblue: "#191970", mintcream: "#f5fffa", mistyrose: "#ffe4e1", moccasin: "#ffe4b5", navajowhite: "#ffdead", navy: "#000080", oldlace: "#fdf5e6", olive: "#808000", olivedrab: "#6b8e23", orange: "#ffa500", orangered: "#ff4500", orchid: "#da70d6", palegoldenrod: "#eee8aa", palegreen: "#98fb98", paleturquoise: "#afeeee", palevioletred: "#db7093", papayawhip: "#ffefd5", peachpuff: "#ffdab9", peru: "#cd853f", pink: "#ffc0cb", plum: "#dda0dd", powderblue: "#b0e0e6", purple: "#800080", purple2: "#7f007f", purple3: "#a020f0", rebeccapurple: "#663399", red: "#ff0000", rosybrown: "#bc8f8f", royalblue: "#4169e1", saddlebrown: "#8b4513", salmon: "#fa8072", sandybrown: "#f4a460", seagreen: "#2e8b57", seashell: "#fff5ee", sienna: "#a0522d", silver: "#c0c0c0", skyblue: "#87ceeb", slateblue: "#6a5acd", slategray: "#708090", slategrey: "#708090", snow: "#fffafa", springgreen: "#00ff7f", steelblue: "#4682b4", tan: "#d2b48c", teal: "#008080", thistle: "#d8bfd8", tomato: "#ff6347", turquoise: "#40e0d0", violet: "#ee82ee", wheat: "#f5deb3", white: "#ffffff", whitesmoke: "#f5f5f5", yellow: "#ffff00", yellowgreen: "#9acd32" }, we = o.type;
        A.prototype.name = function() {
          for (var r2 = tr(this._rgb, "rgb"), e2 = 0, n2 = Object.keys(ye); e2 < n2.length; e2 += 1) {
            var t2 = n2[e2];
            if (ye[t2] === r2) return t2.toLowerCase();
          }
          return r2;
        }, b.format.named = function(r2) {
          if (r2 = r2.toLowerCase(), ye[r2]) return or(ye[r2]);
          throw new Error("unknown color name: " + r2);
        }, b.autodetect.push({ p: 5, test: function(r2) {
          for (var e2 = [], n2 = arguments.length - 1; 0 < n2--; ) e2[n2] = arguments[n2 + 1];
          if (!e2.length && "string" === we(r2) && ye[r2.toLowerCase()]) return "named";
        } });
        var ke = o.unpack, Me = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = ke(r2, "rgb");
          return (n2[0] << 16) + (n2[1] << 8) + n2[2];
        }, Ne = o.type, _e = function(r2) {
          if ("number" == Ne(r2) && 0 <= r2 && r2 <= 16777215) return [r2 >> 16, r2 >> 8 & 255, 255 & r2, 1];
          throw new Error("unknown num color: " + r2);
        }, xe = o.type;
        A.prototype.num = function() {
          return Me(this._rgb);
        }, _.num = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["num"])))();
        }, b.format.num = _e, b.autodetect.push({ p: 5, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (1 === r2.length && "number" === xe(r2[0]) && 0 <= r2[0] && r2[0] <= 16777215) return "num";
        } });
        var Ae = o.unpack, Ee = o.type, Pe = Math.round;
        A.prototype.rgb = function(r2) {
          return void 0 === r2 && (r2 = true), false === r2 ? this._rgb.slice(0, 3) : this._rgb.slice(0, 3).map(Pe);
        }, A.prototype.rgba = function(n2) {
          return void 0 === n2 && (n2 = true), this._rgb.slice(0, 4).map(function(r2, e2) {
            return e2 < 3 ? false === n2 ? r2 : Pe(r2) : r2;
          });
        }, _.rgb = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["rgb"])))();
        }, b.format.rgb = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          var n2 = Ae(r2, "rgba");
          return void 0 === n2[3] && (n2[3] = 1), n2;
        }, b.autodetect.push({ p: 3, test: function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          if (r2 = Ae(r2, "rgba"), "array" === Ee(r2) && (3 === r2.length || 4 === r2.length && "number" == Ee(r2[3]) && 0 <= r2[3] && r2[3] <= 1)) return "rgb";
        } });
        var Fe = Math.log, Oe = function(r2) {
          var e2, n2, t2, a2 = r2 / 100;
          return t2 = a2 < 66 ? (e2 = 255, n2 = -155.25485562709179 - 0.44596950469579133 * (n2 = a2 - 2) + 104.49216199393888 * Fe(n2), a2 < 20 ? 0 : 0.8274096064007395 * (t2 = a2 - 10) - 254.76935184120902 + 115.67994401066147 * Fe(t2)) : (e2 = 351.97690566805693 + 0.114206453784165 * (e2 = a2 - 55) - 40.25366309332127 * Fe(e2), n2 = 325.4494125711974 + 0.07943456536662342 * (n2 = a2 - 50) - 28.0852963507957 * Fe(n2), 255), [e2, n2, t2, 1];
        }, je = o.unpack, Ge = Math.round, qe = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          for (var n2, t2 = je(r2, "rgb"), a2 = t2[0], f2 = t2[2], o2 = 1e3, u2 = 4e4; 0.4 < u2 - o2; ) {
            var c2 = Oe(n2 = 0.5 * (u2 + o2));
            c2[2] / c2[0] >= f2 / a2 ? u2 = n2 : o2 = n2;
          }
          return Ge(n2);
        };
        A.prototype.temp = A.prototype.kelvin = A.prototype.temperature = function() {
          return qe(this._rgb);
        }, _.temp = _.kelvin = _.temperature = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          return new (Function.prototype.bind.apply(A, [null].concat(r2, ["temp"])))();
        }, b.format.temp = b.format.kelvin = b.format.temperature = Oe;
        var Le = o.type;
        A.prototype.alpha = function(r2, e2) {
          return void 0 === e2 && (e2 = false), void 0 !== r2 && "number" === Le(r2) ? e2 ? (this._rgb[3] = r2, this) : new A([this._rgb[0], this._rgb[1], this._rgb[2], r2], "rgb") : this._rgb[3];
        }, A.prototype.clipped = function() {
          return this._rgb._clipped || false;
        }, A.prototype.darken = function(r2) {
          void 0 === r2 && (r2 = 1);
          var e2 = this.lab();
          return e2[0] -= qr * r2, new A(e2, "lab").alpha(this.alpha(), true);
        }, A.prototype.brighten = function(r2) {
          return void 0 === r2 && (r2 = 1), this.darken(-r2);
        }, A.prototype.darker = A.prototype.darken, A.prototype.brighter = A.prototype.brighten, A.prototype.get = function(r2) {
          var e2 = r2.split("."), n2 = e2[0], t2 = e2[1], a2 = this[n2]();
          if (t2) {
            var f2 = n2.indexOf(t2);
            if (-1 < f2) return a2[f2];
            throw new Error("unknown channel " + t2 + " in mode " + n2);
          }
          return a2;
        };
        var Re = o.type, Ie = Math.pow;
        A.prototype.luminance = function(a2) {
          if (void 0 === a2 || "number" !== Re(a2)) return Be.apply(void 0, this._rgb.slice(0, 3));
          if (0 === a2) return new A([0, 0, 0, this._rgb[3]], "rgb");
          if (1 === a2) return new A([255, 255, 255, this._rgb[3]], "rgb");
          var r2 = this.luminance(), f2 = 20, o2 = function(r3, e3) {
            var n2 = r3.interpolate(e3, 0.5, "rgb"), t2 = n2.luminance();
            return Math.abs(a2 - t2) < 1e-7 || !f2-- ? n2 : a2 < t2 ? o2(r3, n2) : o2(n2, e3);
          }, e2 = (a2 < r2 ? o2(new A([0, 0, 0]), this) : o2(this, new A([255, 255, 255]))).rgb();
          return new A(e2.concat([this._rgb[3]]));
        };
        var Be = function(r2, e2, n2) {
          return 0.2126 * (r2 = Ce(r2)) + 0.7152 * (e2 = Ce(e2)) + 0.0722 * (n2 = Ce(n2));
        }, Ce = function(r2) {
          return (r2 /= 255) <= 0.03928 ? r2 / 12.92 : Ie((r2 + 0.055) / 1.055, 2.4);
        }, De = {}, Se = o.type, $e = function(r2, e2, n2) {
          void 0 === n2 && (n2 = 0.5);
          for (var t2 = [], a2 = arguments.length - 3; 0 < a2--; ) t2[a2] = arguments[a2 + 3];
          var f2 = t2[0] || "lrgb";
          if (De[f2] || t2.length || (f2 = Object.keys(De)[0]), !De[f2]) throw new Error("interpolation mode " + f2 + " is not defined");
          return "object" !== Se(r2) && (r2 = new A(r2)), "object" !== Se(e2) && (e2 = new A(e2)), De[f2](r2, e2, n2).alpha(r2.alpha() + n2 * (e2.alpha() - r2.alpha()));
        };
        A.prototype.mix = A.prototype.interpolate = function(r2, e2) {
          void 0 === e2 && (e2 = 0.5);
          for (var n2 = [], t2 = arguments.length - 2; 0 < t2--; ) n2[t2] = arguments[t2 + 2];
          return $e.apply(void 0, [this, r2, e2].concat(n2));
        }, A.prototype.premultiply = function(r2) {
          void 0 === r2 && (r2 = false);
          var e2 = this._rgb, n2 = e2[3];
          return r2 ? (this._rgb = [e2[0] * n2, e2[1] * n2, e2[2] * n2, n2], this) : new A([e2[0] * n2, e2[1] * n2, e2[2] * n2, n2], "rgb");
        }, A.prototype.saturate = function(r2) {
          void 0 === r2 && (r2 = 1);
          var e2 = this.lch();
          return e2[1] += qr * r2, e2[1] < 0 && (e2[1] = 0), new A(e2, "lch").alpha(this.alpha(), true);
        }, A.prototype.desaturate = function(r2) {
          return void 0 === r2 && (r2 = 1), this.saturate(-r2);
        };
        var Ye = o.type;
        A.prototype.set = function(r2, e2, n2) {
          void 0 === n2 && (n2 = false);
          var t2 = r2.split("."), a2 = t2[0], f2 = t2[1], o2 = this[a2]();
          if (f2) {
            var u2 = a2.indexOf(f2);
            if (-1 < u2) {
              if ("string" == Ye(e2)) switch (e2.charAt(0)) {
                case "+":
                case "-":
                  o2[u2] += +e2;
                  break;
                case "*":
                  o2[u2] *= +e2.substr(1);
                  break;
                case "/":
                  o2[u2] /= +e2.substr(1);
                  break;
                default:
                  o2[u2] = +e2;
              }
              else {
                if ("number" !== Ye(e2)) throw new Error("unsupported value for Color.set");
                o2[u2] = e2;
              }
              var c2 = new A(o2, a2);
              return n2 ? (this._rgb = c2._rgb, this) : c2;
            }
            throw new Error("unknown channel " + f2 + " in mode " + a2);
          }
          return o2;
        };
        De.rgb = function(r2, e2, n2) {
          var t2 = r2._rgb, a2 = e2._rgb;
          return new A(t2[0] + n2 * (a2[0] - t2[0]), t2[1] + n2 * (a2[1] - t2[1]), t2[2] + n2 * (a2[2] - t2[2]), "rgb");
        };
        var ze = Math.sqrt, Te = Math.pow;
        De.lrgb = function(r2, e2, n2) {
          var t2 = r2._rgb, a2 = t2[0], f2 = t2[1], o2 = t2[2], u2 = e2._rgb, c2 = u2[0], i2 = u2[1], l2 = u2[2];
          return new A(ze(Te(a2, 2) * (1 - n2) + Te(c2, 2) * n2), ze(Te(f2, 2) * (1 - n2) + Te(i2, 2) * n2), ze(Te(o2, 2) * (1 - n2) + Te(l2, 2) * n2), "rgb");
        };
        De.lab = function(r2, e2, n2) {
          var t2 = r2.lab(), a2 = e2.lab();
          return new A(t2[0] + n2 * (a2[0] - t2[0]), t2[1] + n2 * (a2[1] - t2[1]), t2[2] + n2 * (a2[2] - t2[2]), "lab");
        };
        var Ue = function(r2, e2, n2, t2) {
          var a2, f2, o2, u2, c2, i2, l2, h2, d2, s2, b2, p2;
          return "hsl" === t2 ? (o2 = r2.hsl(), u2 = e2.hsl()) : "hsv" === t2 ? (o2 = r2.hsv(), u2 = e2.hsv()) : "hcg" === t2 ? (o2 = r2.hcg(), u2 = e2.hcg()) : "hsi" === t2 ? (o2 = r2.hsi(), u2 = e2.hsi()) : "lch" !== t2 && "hcl" !== t2 || (t2 = "hcl", o2 = r2.hcl(), u2 = e2.hcl()), "h" === t2.substr(0, 1) && (c2 = (a2 = o2)[0], l2 = a2[1], d2 = a2[2], i2 = (f2 = u2)[0], h2 = f2[1], s2 = f2[2]), isNaN(c2) || isNaN(i2) ? isNaN(c2) ? isNaN(i2) ? p2 = Number.NaN : (p2 = i2, 1 != d2 && 0 != d2 || "hsv" == t2 || (b2 = h2)) : (p2 = c2, 1 != s2 && 0 != s2 || "hsv" == t2 || (b2 = l2)) : p2 = c2 + n2 * (c2 < i2 && 180 < i2 - c2 ? i2 - (c2 + 360) : i2 < c2 && 180 < c2 - i2 ? i2 + 360 - c2 : i2 - c2), void 0 === b2 && (b2 = l2 + n2 * (h2 - l2)), new A([p2, b2, d2 + n2 * (s2 - d2)], t2);
        }, Ve = function(r2, e2, n2) {
          return Ue(r2, e2, n2, "lch");
        };
        De.lch = Ve, De.hcl = Ve;
        De.num = function(r2, e2, n2) {
          var t2 = r2.num(), a2 = e2.num();
          return new A(t2 + n2 * (a2 - t2), "num");
        };
        De.hcg = function(r2, e2, n2) {
          return Ue(r2, e2, n2, "hcg");
        };
        De.hsi = function(r2, e2, n2) {
          return Ue(r2, e2, n2, "hsi");
        };
        De.hsl = function(r2, e2, n2) {
          return Ue(r2, e2, n2, "hsl");
        };
        De.hsv = function(r2, e2, n2) {
          return Ue(r2, e2, n2, "hsv");
        };
        var We = o.clip_rgb, Xe = Math.pow, He = Math.sqrt, Je = Math.PI, Ke = Math.cos, Qe = Math.sin, Ze = Math.atan2, rn = function(r2, e2) {
          for (var n2 = r2.length, t2 = [0, 0, 0, 0], a2 = 0; a2 < r2.length; a2++) {
            var f2 = r2[a2], o2 = e2[a2] / n2, u2 = f2._rgb;
            t2[0] += Xe(u2[0], 2) * o2, t2[1] += Xe(u2[1], 2) * o2, t2[2] += Xe(u2[2], 2) * o2, t2[3] += u2[3] * o2;
          }
          return t2[0] = He(t2[0]), t2[1] = He(t2[1]), t2[2] = He(t2[2]), 0.9999999 < t2[3] && (t2[3] = 1), new A(We(t2));
        }, en = o.type, nn = Math.pow, tn = function(i2) {
          var u2 = "rgb", c2 = _("#ccc"), e2 = 0, l2 = [0, 1], h2 = [], d2 = [0, 0], s2 = false, b2 = [], n2 = false, p2 = 0, g2 = 1, t2 = false, v2 = {}, m2 = true, y2 = 1, a2 = function(r2) {
            if ((r2 = r2 || ["#fff", "#000"]) && "string" === en(r2) && _.brewer && _.brewer[r2.toLowerCase()] && (r2 = _.brewer[r2.toLowerCase()]), "array" === en(r2)) {
              1 === r2.length && (r2 = [r2[0], r2[0]]), r2 = r2.slice(0);
              for (var e3 = 0; e3 < r2.length; e3++) r2[e3] = _(r2[e3]);
              for (var n3 = h2.length = 0; n3 < r2.length; n3++) h2.push(n3 / (r2.length - 1));
            }
            return f2(), b2 = r2;
          }, w2 = function(r2) {
            return r2;
          }, k2 = function(r2) {
            return r2;
          }, M2 = function(r2, e3) {
            var n3, t3;
            if (null == e3 && (e3 = false), isNaN(r2) || null === r2) return c2;
            e3 ? t3 = r2 : t3 = s2 && 2 < s2.length ? (function(r3) {
              if (null == s2) return 0;
              for (var e4 = s2.length - 1, n4 = 0; n4 < e4 && r3 >= s2[n4]; ) n4++;
              return n4 - 1;
            })(r2) / (s2.length - 2) : g2 !== p2 ? (r2 - p2) / (g2 - p2) : 1;
            t3 = k2(t3), e3 || (t3 = w2(t3)), 1 !== y2 && (t3 = nn(t3, y2)), t3 = d2[0] + t3 * (1 - d2[0] - d2[1]), t3 = Math.min(1, Math.max(0, t3));
            var a3 = Math.floor(1e4 * t3);
            if (m2 && v2[a3]) n3 = v2[a3];
            else {
              if ("array" === en(b2)) for (var f3 = 0; f3 < h2.length; f3++) {
                var o2 = h2[f3];
                if (t3 <= o2) {
                  n3 = b2[f3];
                  break;
                }
                if (o2 <= t3 && f3 === h2.length - 1) {
                  n3 = b2[f3];
                  break;
                }
                if (o2 < t3 && t3 < h2[f3 + 1]) {
                  t3 = (t3 - o2) / (h2[f3 + 1] - o2), n3 = _.interpolate(b2[f3], b2[f3 + 1], t3, u2);
                  break;
                }
              }
              else "function" === en(b2) && (n3 = b2(t3));
              m2 && (v2[a3] = n3);
            }
            return n3;
          }, f2 = function() {
            return v2 = {};
          };
          a2(i2);
          var N2 = function(r2) {
            var e3 = _(M2(r2));
            return n2 && e3[n2] ? e3[n2]() : e3;
          };
          return N2.classes = function(r2) {
            if (null == r2) return s2;
            if ("array" === en(r2)) l2 = [(s2 = r2)[0], r2[r2.length - 1]];
            else {
              var e3 = _.analyze(l2);
              s2 = 0 === r2 ? [e3.min, e3.max] : _.limits(e3, "e", r2);
            }
            return N2;
          }, N2.domain = function(n3) {
            if (!arguments.length) return l2;
            p2 = n3[0], g2 = n3[n3.length - 1], h2 = [];
            var r2 = b2.length;
            if (n3.length === r2 && p2 !== g2) for (var e3 = 0, t3 = Array.from(n3); e3 < t3.length; e3 += 1) {
              var a3 = t3[e3];
              h2.push((a3 - p2) / (g2 - p2));
            }
            else {
              for (var f3 = 0; f3 < r2; f3++) h2.push(f3 / (r2 - 1));
              if (2 < n3.length) {
                var o2 = n3.map(function(r3, e4) {
                  return e4 / (n3.length - 1);
                }), u3 = n3.map(function(r3) {
                  return (r3 - p2) / (g2 - p2);
                });
                u3.every(function(r3, e4) {
                  return o2[e4] === r3;
                }) || (k2 = function(r3) {
                  if (r3 <= 0 || 1 <= r3) return r3;
                  for (var e4 = 0; r3 >= u3[e4 + 1]; ) e4++;
                  var n4 = (r3 - u3[e4]) / (u3[e4 + 1] - u3[e4]);
                  return o2[e4] + n4 * (o2[e4 + 1] - o2[e4]);
                });
              }
            }
            return l2 = [p2, g2], N2;
          }, N2.mode = function(r2) {
            return arguments.length ? (u2 = r2, f2(), N2) : u2;
          }, N2.range = function(r2, e3) {
            return a2(r2), N2;
          }, N2.out = function(r2) {
            return n2 = r2, N2;
          }, N2.spread = function(r2) {
            return arguments.length ? (e2 = r2, N2) : e2;
          }, N2.correctLightness = function(r2) {
            return null == r2 && (r2 = true), t2 = r2, f2(), w2 = t2 ? function(r3) {
              for (var e3 = M2(0, true).lab()[0], n3 = M2(1, true).lab()[0], t3 = n3 < e3, a3 = M2(r3, true).lab()[0], f3 = e3 + (n3 - e3) * r3, o2 = a3 - f3, u3 = 0, c3 = 1, i3 = 20; 0.01 < Math.abs(o2) && 0 < i3--; ) t3 && (o2 *= -1), r3 += o2 < 0 ? 0.5 * (c3 - (u3 = r3)) : 0.5 * (u3 - (c3 = r3)), a3 = M2(r3, true).lab()[0], o2 = a3 - f3;
              return r3;
            } : function(r3) {
              return r3;
            }, N2;
          }, N2.padding = function(r2) {
            return null != r2 ? ("number" === en(r2) && (r2 = [r2, r2]), d2 = r2, N2) : d2;
          }, N2.colors = function(e3, n3) {
            arguments.length < 2 && (n3 = "hex");
            var r2 = [];
            if (0 === arguments.length) r2 = b2.slice(0);
            else if (1 === e3) r2 = [N2(0.5)];
            else if (1 < e3) {
              var t3 = l2[0], a3 = l2[1] - t3;
              r2 = (function(r3, e4, n4) {
                for (var t4 = [], a4 = r3 < e4, f4 = n4 ? a4 ? e4 + 1 : e4 - 1 : e4, o3 = r3; a4 ? o3 < f4 : f4 < o3; a4 ? o3++ : o3--) t4.push(o3);
                return t4;
              })(0, e3, false).map(function(r3) {
                return N2(t3 + r3 / (e3 - 1) * a3);
              });
            } else {
              i2 = [];
              var f3 = [];
              if (s2 && 2 < s2.length) for (var o2 = 1, u3 = s2.length, c3 = 1 <= u3; c3 ? o2 < u3 : u3 < o2; c3 ? o2++ : o2--) f3.push(0.5 * (s2[o2 - 1] + s2[o2]));
              else f3 = l2;
              r2 = f3.map(function(r3) {
                return N2(r3);
              });
            }
            return _[n3] && (r2 = r2.map(function(r3) {
              return r3[n3]();
            })), r2;
          }, N2.cache = function(r2) {
            return null != r2 ? (m2 = r2, N2) : m2;
          }, N2.gamma = function(r2) {
            return null != r2 ? (y2 = r2, N2) : y2;
          }, N2.nodata = function(r2) {
            return null != r2 ? (c2 = _(r2), N2) : c2;
          }, N2;
        };
        var an = function(r2) {
          var e2, n2, t2, a2, f2, o2, u2;
          if (2 === (r2 = r2.map(function(r3) {
            return new A(r3);
          })).length) e2 = r2.map(function(r3) {
            return r3.lab();
          }), f2 = e2[0], o2 = e2[1], a2 = function(e3) {
            var r3 = [0, 1, 2].map(function(r4) {
              return f2[r4] + e3 * (o2[r4] - f2[r4]);
            });
            return new A(r3, "lab");
          };
          else if (3 === r2.length) n2 = r2.map(function(r3) {
            return r3.lab();
          }), f2 = n2[0], o2 = n2[1], u2 = n2[2], a2 = function(e3) {
            var r3 = [0, 1, 2].map(function(r4) {
              return (1 - e3) * (1 - e3) * f2[r4] + 2 * (1 - e3) * e3 * o2[r4] + e3 * e3 * u2[r4];
            });
            return new A(r3, "lab");
          };
          else if (4 === r2.length) {
            var c2;
            t2 = r2.map(function(r3) {
              return r3.lab();
            }), f2 = t2[0], o2 = t2[1], u2 = t2[2], c2 = t2[3], a2 = function(e3) {
              var r3 = [0, 1, 2].map(function(r4) {
                return (1 - e3) * (1 - e3) * (1 - e3) * f2[r4] + 3 * (1 - e3) * (1 - e3) * e3 * o2[r4] + 3 * (1 - e3) * e3 * e3 * u2[r4] + e3 * e3 * e3 * c2[r4];
              });
              return new A(r3, "lab");
            };
          } else if (5 === r2.length) {
            var i2 = an(r2.slice(0, 3)), l2 = an(r2.slice(2, 5));
            a2 = function(r3) {
              return r3 < 0.5 ? i2(2 * r3) : l2(2 * (r3 - 0.5));
            };
          }
          return a2;
        }, fn = function(r2, e2, n2) {
          if (!fn[n2]) throw new Error("unknown blend mode " + n2);
          return fn[n2](r2, e2);
        }, on = function(a2) {
          return function(r2, e2) {
            var n2 = _(e2).rgb(), t2 = _(r2).rgb();
            return _.rgb(a2(n2, t2));
          };
        }, un = function(t2) {
          return function(r2, e2) {
            var n2 = [];
            return n2[0] = t2(r2[0], e2[0]), n2[1] = t2(r2[1], e2[1]), n2[2] = t2(r2[2], e2[2]), n2;
          };
        };
        fn.normal = on(un(function(r2) {
          return r2;
        })), fn.multiply = on(un(function(r2, e2) {
          return r2 * e2 / 255;
        })), fn.screen = on(un(function(r2, e2) {
          return 255 * (1 - (1 - r2 / 255) * (1 - e2 / 255));
        })), fn.overlay = on(un(function(r2, e2) {
          return e2 < 128 ? 2 * r2 * e2 / 255 : 255 * (1 - 2 * (1 - r2 / 255) * (1 - e2 / 255));
        })), fn.darken = on(un(function(r2, e2) {
          return e2 < r2 ? e2 : r2;
        })), fn.lighten = on(un(function(r2, e2) {
          return e2 < r2 ? r2 : e2;
        })), fn.dodge = on(un(function(r2, e2) {
          return 255 === r2 ? 255 : 255 < (r2 = e2 / 255 * 255 / (1 - r2 / 255)) ? 255 : r2;
        })), fn.burn = on(un(function(r2, e2) {
          return 255 * (1 - (1 - e2 / 255) / (r2 / 255));
        }));
        for (var cn = fn, ln = o.type, hn = o.clip_rgb, dn = o.TWOPI, sn = Math.pow, bn = Math.sin, pn = Math.cos, gn = Math.floor, vn = Math.random, mn = Math.log, yn = Math.pow, wn = Math.floor, kn = Math.abs, Mn = function(r2, e2) {
          void 0 === e2 && (e2 = null);
          var n2 = { min: Number.MAX_VALUE, max: -1 * Number.MAX_VALUE, sum: 0, values: [], count: 0 };
          return "object" === Y(r2) && (r2 = Object.values(r2)), r2.forEach(function(r3) {
            e2 && "object" === Y(r3) && (r3 = r3[e2]), null == r3 || isNaN(r3) || (n2.values.push(r3), n2.sum += r3, r3 < n2.min && (n2.min = r3), r3 > n2.max && (n2.max = r3), n2.count += 1);
          }), n2.domain = [n2.min, n2.max], n2.limits = function(r3, e3) {
            return Nn(n2, r3, e3);
          }, n2;
        }, Nn = function(r2, e2, n2) {
          void 0 === e2 && (e2 = "equal"), void 0 === n2 && (n2 = 7), "array" == Y(r2) && (r2 = Mn(r2));
          var t2 = r2.min, a2 = r2.max, f2 = r2.values.sort(function(r3, e3) {
            return r3 - e3;
          });
          if (1 === n2) return [t2, a2];
          var o2 = [];
          if ("c" === e2.substr(0, 1) && (o2.push(t2), o2.push(a2)), "e" === e2.substr(0, 1)) {
            o2.push(t2);
            for (var u2 = 1; u2 < n2; u2++) o2.push(t2 + u2 / n2 * (a2 - t2));
            o2.push(a2);
          } else if ("l" === e2.substr(0, 1)) {
            if (t2 <= 0) throw new Error("Logarithmic scales are only possible for values > 0");
            var c2 = Math.LOG10E * mn(t2), i2 = Math.LOG10E * mn(a2);
            o2.push(t2);
            for (var l2 = 1; l2 < n2; l2++) o2.push(yn(10, c2 + l2 / n2 * (i2 - c2)));
            o2.push(a2);
          } else if ("q" === e2.substr(0, 1)) {
            o2.push(t2);
            for (var h2 = 1; h2 < n2; h2++) {
              var d2 = (f2.length - 1) * h2 / n2, s2 = wn(d2);
              if (s2 === d2) o2.push(f2[s2]);
              else {
                var b2 = d2 - s2;
                o2.push(f2[s2] * (1 - b2) + f2[s2 + 1] * b2);
              }
            }
            o2.push(a2);
          } else if ("k" === e2.substr(0, 1)) {
            var p2, g2 = f2.length, v2 = new Array(g2), m2 = new Array(n2), y2 = true, w2 = 0, k2 = null;
            (k2 = []).push(t2);
            for (var M2 = 1; M2 < n2; M2++) k2.push(t2 + M2 / n2 * (a2 - t2));
            for (k2.push(a2); y2; ) {
              for (var N2 = 0; N2 < n2; N2++) m2[N2] = 0;
              for (var _2 = 0; _2 < g2; _2++) for (var x2 = f2[_2], A2 = Number.MAX_VALUE, E2 = void 0, P2 = 0; P2 < n2; P2++) {
                var F2 = kn(k2[P2] - x2);
                F2 < A2 && (A2 = F2, E2 = P2), m2[E2]++, v2[_2] = E2;
              }
              for (var O2 = new Array(n2), j2 = 0; j2 < n2; j2++) O2[j2] = null;
              for (var G2 = 0; G2 < g2; G2++) null === O2[p2 = v2[G2]] ? O2[p2] = f2[G2] : O2[p2] += f2[G2];
              for (var q2 = 0; q2 < n2; q2++) O2[q2] *= 1 / m2[q2];
              y2 = false;
              for (var L2 = 0; L2 < n2; L2++) if (O2[L2] !== k2[L2]) {
                y2 = true;
                break;
              }
              k2 = O2, 200 < ++w2 && (y2 = false);
            }
            for (var R2 = {}, I2 = 0; I2 < n2; I2++) R2[I2] = [];
            for (var B2 = 0; B2 < g2; B2++) R2[p2 = v2[B2]].push(f2[B2]);
            for (var C2 = [], D2 = 0; D2 < n2; D2++) C2.push(R2[D2][0]), C2.push(R2[D2][R2[D2].length - 1]);
            C2 = C2.sort(function(r3, e3) {
              return r3 - e3;
            }), o2.push(C2[0]);
            for (var S2 = 1; S2 < C2.length; S2 += 2) {
              var $2 = C2[S2];
              isNaN($2) || -1 !== o2.indexOf($2) || o2.push($2);
            }
          }
          return o2;
        }, _n = { analyze: Mn, limits: Nn }, xn = Math.sqrt, An = Math.atan2, En = Math.abs, Pn = Math.cos, Fn = Math.PI, On = { cool: function() {
          return tn([_.hsl(180, 1, 0.9), _.hsl(250, 0.7, 0.4)]);
        }, hot: function() {
          return tn(["#000", "#f00", "#ff0", "#fff"]).mode("rgb");
        } }, jn = { OrRd: ["#fff7ec", "#fee8c8", "#fdd49e", "#fdbb84", "#fc8d59", "#ef6548", "#d7301f", "#b30000", "#7f0000"], PuBu: ["#fff7fb", "#ece7f2", "#d0d1e6", "#a6bddb", "#74a9cf", "#3690c0", "#0570b0", "#045a8d", "#023858"], BuPu: ["#f7fcfd", "#e0ecf4", "#bfd3e6", "#9ebcda", "#8c96c6", "#8c6bb1", "#88419d", "#810f7c", "#4d004b"], Oranges: ["#fff5eb", "#fee6ce", "#fdd0a2", "#fdae6b", "#fd8d3c", "#f16913", "#d94801", "#a63603", "#7f2704"], BuGn: ["#f7fcfd", "#e5f5f9", "#ccece6", "#99d8c9", "#66c2a4", "#41ae76", "#238b45", "#006d2c", "#00441b"], YlOrBr: ["#ffffe5", "#fff7bc", "#fee391", "#fec44f", "#fe9929", "#ec7014", "#cc4c02", "#993404", "#662506"], YlGn: ["#ffffe5", "#f7fcb9", "#d9f0a3", "#addd8e", "#78c679", "#41ab5d", "#238443", "#006837", "#004529"], Reds: ["#fff5f0", "#fee0d2", "#fcbba1", "#fc9272", "#fb6a4a", "#ef3b2c", "#cb181d", "#a50f15", "#67000d"], RdPu: ["#fff7f3", "#fde0dd", "#fcc5c0", "#fa9fb5", "#f768a1", "#dd3497", "#ae017e", "#7a0177", "#49006a"], Greens: ["#f7fcf5", "#e5f5e0", "#c7e9c0", "#a1d99b", "#74c476", "#41ab5d", "#238b45", "#006d2c", "#00441b"], YlGnBu: ["#ffffd9", "#edf8b1", "#c7e9b4", "#7fcdbb", "#41b6c4", "#1d91c0", "#225ea8", "#253494", "#081d58"], Purples: ["#fcfbfd", "#efedf5", "#dadaeb", "#bcbddc", "#9e9ac8", "#807dba", "#6a51a3", "#54278f", "#3f007d"], GnBu: ["#f7fcf0", "#e0f3db", "#ccebc5", "#a8ddb5", "#7bccc4", "#4eb3d3", "#2b8cbe", "#0868ac", "#084081"], Greys: ["#ffffff", "#f0f0f0", "#d9d9d9", "#bdbdbd", "#969696", "#737373", "#525252", "#252525", "#000000"], YlOrRd: ["#ffffcc", "#ffeda0", "#fed976", "#feb24c", "#fd8d3c", "#fc4e2a", "#e31a1c", "#bd0026", "#800026"], PuRd: ["#f7f4f9", "#e7e1ef", "#d4b9da", "#c994c7", "#df65b0", "#e7298a", "#ce1256", "#980043", "#67001f"], Blues: ["#f7fbff", "#deebf7", "#c6dbef", "#9ecae1", "#6baed6", "#4292c6", "#2171b5", "#08519c", "#08306b"], PuBuGn: ["#fff7fb", "#ece2f0", "#d0d1e6", "#a6bddb", "#67a9cf", "#3690c0", "#02818a", "#016c59", "#014636"], Viridis: ["#440154", "#482777", "#3f4a8a", "#31678e", "#26838f", "#1f9d8a", "#6cce5a", "#b6de2b", "#fee825"], Spectral: ["#9e0142", "#d53e4f", "#f46d43", "#fdae61", "#fee08b", "#ffffbf", "#e6f598", "#abdda4", "#66c2a5", "#3288bd", "#5e4fa2"], RdYlGn: ["#a50026", "#d73027", "#f46d43", "#fdae61", "#fee08b", "#ffffbf", "#d9ef8b", "#a6d96a", "#66bd63", "#1a9850", "#006837"], RdBu: ["#67001f", "#b2182b", "#d6604d", "#f4a582", "#fddbc7", "#f7f7f7", "#d1e5f0", "#92c5de", "#4393c3", "#2166ac", "#053061"], PiYG: ["#8e0152", "#c51b7d", "#de77ae", "#f1b6da", "#fde0ef", "#f7f7f7", "#e6f5d0", "#b8e186", "#7fbc41", "#4d9221", "#276419"], PRGn: ["#40004b", "#762a83", "#9970ab", "#c2a5cf", "#e7d4e8", "#f7f7f7", "#d9f0d3", "#a6dba0", "#5aae61", "#1b7837", "#00441b"], RdYlBu: ["#a50026", "#d73027", "#f46d43", "#fdae61", "#fee090", "#ffffbf", "#e0f3f8", "#abd9e9", "#74add1", "#4575b4", "#313695"], BrBG: ["#543005", "#8c510a", "#bf812d", "#dfc27d", "#f6e8c3", "#f5f5f5", "#c7eae5", "#80cdc1", "#35978f", "#01665e", "#003c30"], RdGy: ["#67001f", "#b2182b", "#d6604d", "#f4a582", "#fddbc7", "#ffffff", "#e0e0e0", "#bababa", "#878787", "#4d4d4d", "#1a1a1a"], PuOr: ["#7f3b08", "#b35806", "#e08214", "#fdb863", "#fee0b6", "#f7f7f7", "#d8daeb", "#b2abd2", "#8073ac", "#542788", "#2d004b"], Set2: ["#66c2a5", "#fc8d62", "#8da0cb", "#e78ac3", "#a6d854", "#ffd92f", "#e5c494", "#b3b3b3"], Accent: ["#7fc97f", "#beaed4", "#fdc086", "#ffff99", "#386cb0", "#f0027f", "#bf5b17", "#666666"], Set1: ["#e41a1c", "#377eb8", "#4daf4a", "#984ea3", "#ff7f00", "#ffff33", "#a65628", "#f781bf", "#999999"], Set3: ["#8dd3c7", "#ffffb3", "#bebada", "#fb8072", "#80b1d3", "#fdb462", "#b3de69", "#fccde5", "#d9d9d9", "#bc80bd", "#ccebc5", "#ffed6f"], Dark2: ["#1b9e77", "#d95f02", "#7570b3", "#e7298a", "#66a61e", "#e6ab02", "#a6761d", "#666666"], Paired: ["#a6cee3", "#1f78b4", "#b2df8a", "#33a02c", "#fb9a99", "#e31a1c", "#fdbf6f", "#ff7f00", "#cab2d6", "#6a3d9a", "#ffff99", "#b15928"], Pastel2: ["#b3e2cd", "#fdcdac", "#cbd5e8", "#f4cae4", "#e6f5c9", "#fff2ae", "#f1e2cc", "#cccccc"], Pastel1: ["#fbb4ae", "#b3cde3", "#ccebc5", "#decbe4", "#fed9a6", "#ffffcc", "#e5d8bd", "#fddaec", "#f2f2f2"] }, Gn = 0, qn = Object.keys(jn); Gn < qn.length; Gn += 1) {
          var Ln = qn[Gn];
          jn[Ln.toLowerCase()] = jn[Ln];
        }
        var Rn = jn;
        return _.average = function(r2, f2, o2) {
          void 0 === f2 && (f2 = "lrgb"), void 0 === o2 && (o2 = null);
          var e2 = r2.length;
          o2 || (o2 = Array.from(new Array(e2)).map(function() {
            return 1;
          }));
          var n2 = e2 / o2.reduce(function(r3, e3) {
            return r3 + e3;
          });
          if (o2.forEach(function(r3, e3) {
            o2[e3] *= n2;
          }), r2 = r2.map(function(r3) {
            return new A(r3);
          }), "lrgb" === f2) return rn(r2, o2);
          for (var t2 = r2.shift(), u2 = t2.get(f2), c2 = [], i2 = 0, l2 = 0, a2 = 0; a2 < u2.length; a2++) if (u2[a2] = (u2[a2] || 0) * o2[0], c2.push(isNaN(u2[a2]) ? 0 : o2[0]), "h" === f2.charAt(a2) && !isNaN(u2[a2])) {
            var h2 = u2[a2] / 180 * Je;
            i2 += Ke(h2) * o2[0], l2 += Qe(h2) * o2[0];
          }
          var d2 = t2.alpha() * o2[0];
          r2.forEach(function(r3, e3) {
            var n3 = r3.get(f2);
            d2 += r3.alpha() * o2[e3 + 1];
            for (var t3 = 0; t3 < u2.length; t3++) if (!isNaN(n3[t3])) if (c2[t3] += o2[e3 + 1], "h" === f2.charAt(t3)) {
              var a3 = n3[t3] / 180 * Je;
              i2 += Ke(a3) * o2[e3 + 1], l2 += Qe(a3) * o2[e3 + 1];
            } else u2[t3] += n3[t3] * o2[e3 + 1];
          });
          for (var s2 = 0; s2 < u2.length; s2++) if ("h" === f2.charAt(s2)) {
            for (var b2 = Ze(l2 / c2[s2], i2 / c2[s2]) / Je * 180; b2 < 0; ) b2 += 360;
            for (; 360 <= b2; ) b2 -= 360;
            u2[s2] = b2;
          } else u2[s2] = u2[s2] / c2[s2];
          return d2 /= e2, new A(u2, f2).alpha(0.99999 < d2 ? 1 : d2, true);
        }, _.bezier = function(r2) {
          var e2 = an(r2);
          return e2.scale = function() {
            return tn(e2);
          }, e2;
        }, _.blend = cn, _.cubehelix = function(o2, u2, c2, i2, l2) {
          void 0 === o2 && (o2 = 300), void 0 === u2 && (u2 = -1.5), void 0 === c2 && (c2 = 1), void 0 === i2 && (i2 = 1), void 0 === l2 && (l2 = [0, 1]);
          var h2, d2 = 0;
          "array" === ln(l2) ? h2 = l2[1] - l2[0] : (h2 = 0, l2 = [l2, l2]);
          var e2 = function(r2) {
            var e3 = dn * ((o2 + 120) / 360 + u2 * r2), n2 = sn(l2[0] + h2 * r2, i2), t2 = (0 !== d2 ? c2[0] + r2 * d2 : c2) * n2 * (1 - n2) / 2, a2 = pn(e3), f2 = bn(e3);
            return _(hn([255 * (n2 + t2 * (-0.14861 * a2 + 1.78277 * f2)), 255 * (n2 + t2 * (-0.29227 * a2 - 0.90649 * f2)), 255 * (n2 + t2 * (1.97294 * a2)), 1]));
          };
          return e2.start = function(r2) {
            return null == r2 ? o2 : (o2 = r2, e2);
          }, e2.rotations = function(r2) {
            return null == r2 ? u2 : (u2 = r2, e2);
          }, e2.gamma = function(r2) {
            return null == r2 ? i2 : (i2 = r2, e2);
          }, e2.hue = function(r2) {
            return null == r2 ? c2 : ("array" === ln(c2 = r2) ? 0 == (d2 = c2[1] - c2[0]) && (c2 = c2[1]) : d2 = 0, e2);
          }, e2.lightness = function(r2) {
            return null == r2 ? l2 : (h2 = "array" === ln(r2) ? (l2 = r2)[1] - r2[0] : (l2 = [r2, r2], 0), e2);
          }, e2.scale = function() {
            return _.scale(e2);
          }, e2.hue(c2), e2;
        }, _.mix = _.interpolate = $e, _.random = function() {
          for (var r2 = "#", e2 = 0; e2 < 6; e2++) r2 += "0123456789abcdef".charAt(gn(16 * vn()));
          return new A(r2, "hex");
        }, _.scale = tn, _.analyze = _n.analyze, _.contrast = function(r2, e2) {
          r2 = new A(r2), e2 = new A(e2);
          var n2 = r2.luminance(), t2 = e2.luminance();
          return t2 < n2 ? (n2 + 0.05) / (t2 + 0.05) : (t2 + 0.05) / (n2 + 0.05);
        }, _.deltaE = function(r2, e2, n2, t2) {
          void 0 === n2 && (n2 = 1), void 0 === t2 && (t2 = 1), r2 = new A(r2), e2 = new A(e2);
          for (var a2 = Array.from(r2.lab()), f2 = a2[0], o2 = a2[1], u2 = a2[2], c2 = Array.from(e2.lab()), i2 = c2[0], l2 = c2[1], h2 = c2[2], d2 = xn(o2 * o2 + u2 * u2), s2 = xn(l2 * l2 + h2 * h2), b2 = f2 < 16 ? 0.511 : 0.040975 * f2 / (1 + 0.01765 * f2), p2 = 0.0638 * d2 / (1 + 0.0131 * d2) + 0.638, g2 = d2 < 1e-6 ? 0 : 180 * An(u2, o2) / Fn; g2 < 0; ) g2 += 360;
          for (; 360 <= g2; ) g2 -= 360;
          var v2 = 164 <= g2 && g2 <= 345 ? 0.56 + En(0.2 * Pn(Fn * (g2 + 168) / 180)) : 0.36 + En(0.4 * Pn(Fn * (g2 + 35) / 180)), m2 = d2 * d2 * d2 * d2, y2 = xn(m2 / (m2 + 1900)), w2 = p2 * (y2 * v2 + 1 - y2), k2 = d2 - s2, M2 = o2 - l2, N2 = u2 - h2, _2 = (f2 - i2) / (n2 * b2), x2 = k2 / (t2 * p2);
          return xn(_2 * _2 + x2 * x2 + (M2 * M2 + N2 * N2 - k2 * k2) / (w2 * w2));
        }, _.distance = function(r2, e2, n2) {
          void 0 === n2 && (n2 = "lab"), r2 = new A(r2), e2 = new A(e2);
          var t2 = r2.get(n2), a2 = e2.get(n2), f2 = 0;
          for (var o2 in t2) {
            var u2 = (t2[o2] || 0) - (a2[o2] || 0);
            f2 += u2 * u2;
          }
          return Math.sqrt(f2);
        }, _.limits = _n.limits, _.valid = function() {
          for (var r2 = [], e2 = arguments.length; e2--; ) r2[e2] = arguments[e2];
          try {
            return new (Function.prototype.bind.apply(A, [null].concat(r2)))(), true;
          } catch (r3) {
            return false;
          }
        }, _.scales = On, _.colors = ye, _.brewer = Rn, _;
      });
    }
  });

  // preview/node_modules/.pnpm/twgl.js@7.0.3/node_modules/twgl.js/dist/7.x/twgl-full.module.js
  var VecType = Float32Array;
  function create$1(x, y, z) {
    const dst = new VecType(3);
    if (x) {
      dst[0] = x;
    }
    if (y) {
      dst[1] = y;
    }
    if (z) {
      dst[2] = z;
    }
    return dst;
  }
  function add(a, b, dst) {
    dst = dst || new VecType(3);
    dst[0] = a[0] + b[0];
    dst[1] = a[1] + b[1];
    dst[2] = a[2] + b[2];
    return dst;
  }
  function subtract(a, b, dst) {
    dst = dst || new VecType(3);
    dst[0] = a[0] - b[0];
    dst[1] = a[1] - b[1];
    dst[2] = a[2] - b[2];
    return dst;
  }
  function cross(a, b, dst) {
    dst = dst || new VecType(3);
    const t1 = a[2] * b[0] - a[0] * b[2];
    const t2 = a[0] * b[1] - a[1] * b[0];
    dst[0] = a[1] * b[2] - a[2] * b[1];
    dst[1] = t1;
    dst[2] = t2;
    return dst;
  }
  function normalize(a, dst) {
    dst = dst || new VecType(3);
    const lenSq = a[0] * a[0] + a[1] * a[1] + a[2] * a[2];
    const len = Math.sqrt(lenSq);
    if (len > 1e-5) {
      dst[0] = a[0] / len;
      dst[1] = a[1] / len;
      dst[2] = a[2] / len;
    } else {
      dst[0] = 0;
      dst[1] = 0;
      dst[2] = 0;
    }
    return dst;
  }
  function multiply$1(a, b, dst) {
    dst = dst || new VecType(3);
    dst[0] = a[0] * b[0];
    dst[1] = a[1] * b[1];
    dst[2] = a[2] * b[2];
    return dst;
  }
  var MatType = Float32Array;
  function setDefaultType(ctor) {
    const oldType = MatType;
    MatType = ctor;
    return oldType;
  }
  function negate(m, dst) {
    dst = dst || new MatType(16);
    dst[0] = -m[0];
    dst[1] = -m[1];
    dst[2] = -m[2];
    dst[3] = -m[3];
    dst[4] = -m[4];
    dst[5] = -m[5];
    dst[6] = -m[6];
    dst[7] = -m[7];
    dst[8] = -m[8];
    dst[9] = -m[9];
    dst[10] = -m[10];
    dst[11] = -m[11];
    dst[12] = -m[12];
    dst[13] = -m[13];
    dst[14] = -m[14];
    dst[15] = -m[15];
    return dst;
  }
  function create() {
    return new MatType(16).fill(0);
  }
  function copy(m, dst) {
    dst = dst || new MatType(16);
    dst[0] = m[0];
    dst[1] = m[1];
    dst[2] = m[2];
    dst[3] = m[3];
    dst[4] = m[4];
    dst[5] = m[5];
    dst[6] = m[6];
    dst[7] = m[7];
    dst[8] = m[8];
    dst[9] = m[9];
    dst[10] = m[10];
    dst[11] = m[11];
    dst[12] = m[12];
    dst[13] = m[13];
    dst[14] = m[14];
    dst[15] = m[15];
    return dst;
  }
  function identity(dst) {
    dst = dst || new MatType(16);
    dst[0] = 1;
    dst[1] = 0;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = 1;
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = 0;
    dst[9] = 0;
    dst[10] = 1;
    dst[11] = 0;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = 0;
    dst[15] = 1;
    return dst;
  }
  function transpose(m, dst) {
    dst = dst || new MatType(16);
    if (dst === m) {
      let t;
      t = m[1];
      m[1] = m[4];
      m[4] = t;
      t = m[2];
      m[2] = m[8];
      m[8] = t;
      t = m[3];
      m[3] = m[12];
      m[12] = t;
      t = m[6];
      m[6] = m[9];
      m[9] = t;
      t = m[7];
      m[7] = m[13];
      m[13] = t;
      t = m[11];
      m[11] = m[14];
      m[14] = t;
      return dst;
    }
    const m00 = m[0 * 4 + 0];
    const m01 = m[0 * 4 + 1];
    const m02 = m[0 * 4 + 2];
    const m03 = m[0 * 4 + 3];
    const m10 = m[1 * 4 + 0];
    const m11 = m[1 * 4 + 1];
    const m12 = m[1 * 4 + 2];
    const m13 = m[1 * 4 + 3];
    const m20 = m[2 * 4 + 0];
    const m21 = m[2 * 4 + 1];
    const m22 = m[2 * 4 + 2];
    const m23 = m[2 * 4 + 3];
    const m30 = m[3 * 4 + 0];
    const m31 = m[3 * 4 + 1];
    const m32 = m[3 * 4 + 2];
    const m33 = m[3 * 4 + 3];
    dst[0] = m00;
    dst[1] = m10;
    dst[2] = m20;
    dst[3] = m30;
    dst[4] = m01;
    dst[5] = m11;
    dst[6] = m21;
    dst[7] = m31;
    dst[8] = m02;
    dst[9] = m12;
    dst[10] = m22;
    dst[11] = m32;
    dst[12] = m03;
    dst[13] = m13;
    dst[14] = m23;
    dst[15] = m33;
    return dst;
  }
  function inverse(m, dst) {
    dst = dst || new MatType(16);
    const m00 = m[0 * 4 + 0];
    const m01 = m[0 * 4 + 1];
    const m02 = m[0 * 4 + 2];
    const m03 = m[0 * 4 + 3];
    const m10 = m[1 * 4 + 0];
    const m11 = m[1 * 4 + 1];
    const m12 = m[1 * 4 + 2];
    const m13 = m[1 * 4 + 3];
    const m20 = m[2 * 4 + 0];
    const m21 = m[2 * 4 + 1];
    const m22 = m[2 * 4 + 2];
    const m23 = m[2 * 4 + 3];
    const m30 = m[3 * 4 + 0];
    const m31 = m[3 * 4 + 1];
    const m32 = m[3 * 4 + 2];
    const m33 = m[3 * 4 + 3];
    const tmp_0 = m22 * m33;
    const tmp_1 = m32 * m23;
    const tmp_2 = m12 * m33;
    const tmp_3 = m32 * m13;
    const tmp_4 = m12 * m23;
    const tmp_5 = m22 * m13;
    const tmp_6 = m02 * m33;
    const tmp_7 = m32 * m03;
    const tmp_8 = m02 * m23;
    const tmp_9 = m22 * m03;
    const tmp_10 = m02 * m13;
    const tmp_11 = m12 * m03;
    const tmp_12 = m20 * m31;
    const tmp_13 = m30 * m21;
    const tmp_14 = m10 * m31;
    const tmp_15 = m30 * m11;
    const tmp_16 = m10 * m21;
    const tmp_17 = m20 * m11;
    const tmp_18 = m00 * m31;
    const tmp_19 = m30 * m01;
    const tmp_20 = m00 * m21;
    const tmp_21 = m20 * m01;
    const tmp_22 = m00 * m11;
    const tmp_23 = m10 * m01;
    const t0 = tmp_0 * m11 + tmp_3 * m21 + tmp_4 * m31 - (tmp_1 * m11 + tmp_2 * m21 + tmp_5 * m31);
    const t1 = tmp_1 * m01 + tmp_6 * m21 + tmp_9 * m31 - (tmp_0 * m01 + tmp_7 * m21 + tmp_8 * m31);
    const t2 = tmp_2 * m01 + tmp_7 * m11 + tmp_10 * m31 - (tmp_3 * m01 + tmp_6 * m11 + tmp_11 * m31);
    const t3 = tmp_5 * m01 + tmp_8 * m11 + tmp_11 * m21 - (tmp_4 * m01 + tmp_9 * m11 + tmp_10 * m21);
    const d = 1 / (m00 * t0 + m10 * t1 + m20 * t2 + m30 * t3);
    dst[0] = d * t0;
    dst[1] = d * t1;
    dst[2] = d * t2;
    dst[3] = d * t3;
    dst[4] = d * (tmp_1 * m10 + tmp_2 * m20 + tmp_5 * m30 - (tmp_0 * m10 + tmp_3 * m20 + tmp_4 * m30));
    dst[5] = d * (tmp_0 * m00 + tmp_7 * m20 + tmp_8 * m30 - (tmp_1 * m00 + tmp_6 * m20 + tmp_9 * m30));
    dst[6] = d * (tmp_3 * m00 + tmp_6 * m10 + tmp_11 * m30 - (tmp_2 * m00 + tmp_7 * m10 + tmp_10 * m30));
    dst[7] = d * (tmp_4 * m00 + tmp_9 * m10 + tmp_10 * m20 - (tmp_5 * m00 + tmp_8 * m10 + tmp_11 * m20));
    dst[8] = d * (tmp_12 * m13 + tmp_15 * m23 + tmp_16 * m33 - (tmp_13 * m13 + tmp_14 * m23 + tmp_17 * m33));
    dst[9] = d * (tmp_13 * m03 + tmp_18 * m23 + tmp_21 * m33 - (tmp_12 * m03 + tmp_19 * m23 + tmp_20 * m33));
    dst[10] = d * (tmp_14 * m03 + tmp_19 * m13 + tmp_22 * m33 - (tmp_15 * m03 + tmp_18 * m13 + tmp_23 * m33));
    dst[11] = d * (tmp_17 * m03 + tmp_20 * m13 + tmp_23 * m23 - (tmp_16 * m03 + tmp_21 * m13 + tmp_22 * m23));
    dst[12] = d * (tmp_14 * m22 + tmp_17 * m32 + tmp_13 * m12 - (tmp_16 * m32 + tmp_12 * m12 + tmp_15 * m22));
    dst[13] = d * (tmp_20 * m32 + tmp_12 * m02 + tmp_19 * m22 - (tmp_18 * m22 + tmp_21 * m32 + tmp_13 * m02));
    dst[14] = d * (tmp_18 * m12 + tmp_23 * m32 + tmp_15 * m02 - (tmp_22 * m32 + tmp_14 * m02 + tmp_19 * m12));
    dst[15] = d * (tmp_22 * m22 + tmp_16 * m02 + tmp_21 * m12 - (tmp_20 * m12 + tmp_23 * m22 + tmp_17 * m02));
    return dst;
  }
  function multiply(a, b, dst) {
    dst = dst || new MatType(16);
    const a00 = a[0];
    const a01 = a[1];
    const a02 = a[2];
    const a03 = a[3];
    const a10 = a[4 + 0];
    const a11 = a[4 + 1];
    const a12 = a[4 + 2];
    const a13 = a[4 + 3];
    const a20 = a[8 + 0];
    const a21 = a[8 + 1];
    const a22 = a[8 + 2];
    const a23 = a[8 + 3];
    const a30 = a[12 + 0];
    const a31 = a[12 + 1];
    const a32 = a[12 + 2];
    const a33 = a[12 + 3];
    const b00 = b[0];
    const b01 = b[1];
    const b02 = b[2];
    const b03 = b[3];
    const b10 = b[4 + 0];
    const b11 = b[4 + 1];
    const b12 = b[4 + 2];
    const b13 = b[4 + 3];
    const b20 = b[8 + 0];
    const b21 = b[8 + 1];
    const b22 = b[8 + 2];
    const b23 = b[8 + 3];
    const b30 = b[12 + 0];
    const b31 = b[12 + 1];
    const b32 = b[12 + 2];
    const b33 = b[12 + 3];
    dst[0] = a00 * b00 + a10 * b01 + a20 * b02 + a30 * b03;
    dst[1] = a01 * b00 + a11 * b01 + a21 * b02 + a31 * b03;
    dst[2] = a02 * b00 + a12 * b01 + a22 * b02 + a32 * b03;
    dst[3] = a03 * b00 + a13 * b01 + a23 * b02 + a33 * b03;
    dst[4] = a00 * b10 + a10 * b11 + a20 * b12 + a30 * b13;
    dst[5] = a01 * b10 + a11 * b11 + a21 * b12 + a31 * b13;
    dst[6] = a02 * b10 + a12 * b11 + a22 * b12 + a32 * b13;
    dst[7] = a03 * b10 + a13 * b11 + a23 * b12 + a33 * b13;
    dst[8] = a00 * b20 + a10 * b21 + a20 * b22 + a30 * b23;
    dst[9] = a01 * b20 + a11 * b21 + a21 * b22 + a31 * b23;
    dst[10] = a02 * b20 + a12 * b21 + a22 * b22 + a32 * b23;
    dst[11] = a03 * b20 + a13 * b21 + a23 * b22 + a33 * b23;
    dst[12] = a00 * b30 + a10 * b31 + a20 * b32 + a30 * b33;
    dst[13] = a01 * b30 + a11 * b31 + a21 * b32 + a31 * b33;
    dst[14] = a02 * b30 + a12 * b31 + a22 * b32 + a32 * b33;
    dst[15] = a03 * b30 + a13 * b31 + a23 * b32 + a33 * b33;
    return dst;
  }
  function setTranslation(a, v, dst) {
    dst = dst || identity();
    if (a !== dst) {
      dst[0] = a[0];
      dst[1] = a[1];
      dst[2] = a[2];
      dst[3] = a[3];
      dst[4] = a[4];
      dst[5] = a[5];
      dst[6] = a[6];
      dst[7] = a[7];
      dst[8] = a[8];
      dst[9] = a[9];
      dst[10] = a[10];
      dst[11] = a[11];
    }
    dst[12] = v[0];
    dst[13] = v[1];
    dst[14] = v[2];
    dst[15] = 1;
    return dst;
  }
  function getTranslation(m, dst) {
    dst = dst || create$1();
    dst[0] = m[12];
    dst[1] = m[13];
    dst[2] = m[14];
    return dst;
  }
  function getAxis(m, axis, dst) {
    dst = dst || create$1();
    const off = axis * 4;
    dst[0] = m[off + 0];
    dst[1] = m[off + 1];
    dst[2] = m[off + 2];
    return dst;
  }
  function setAxis(a, v, axis, dst) {
    if (dst !== a) {
      dst = copy(a, dst);
    }
    const off = axis * 4;
    dst[off + 0] = v[0];
    dst[off + 1] = v[1];
    dst[off + 2] = v[2];
    return dst;
  }
  function perspective(fieldOfViewYInRadians, aspect, zNear, zFar, dst) {
    dst = dst || new MatType(16);
    const f = Math.tan(Math.PI * 0.5 - 0.5 * fieldOfViewYInRadians);
    const rangeInv = 1 / (zNear - zFar);
    dst[0] = f / aspect;
    dst[1] = 0;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = f;
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = 0;
    dst[9] = 0;
    dst[10] = (zNear + zFar) * rangeInv;
    dst[11] = -1;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = zNear * zFar * rangeInv * 2;
    dst[15] = 0;
    return dst;
  }
  function ortho(left, right, bottom, top, near, far, dst) {
    dst = dst || new MatType(16);
    dst[0] = 2 / (right - left);
    dst[1] = 0;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = 2 / (top - bottom);
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = 0;
    dst[9] = 0;
    dst[10] = 2 / (near - far);
    dst[11] = 0;
    dst[12] = (right + left) / (left - right);
    dst[13] = (top + bottom) / (bottom - top);
    dst[14] = (far + near) / (near - far);
    dst[15] = 1;
    return dst;
  }
  function frustum(left, right, bottom, top, near, far, dst) {
    dst = dst || new MatType(16);
    const dx = right - left;
    const dy = top - bottom;
    const dz = near - far;
    dst[0] = 2 * near / dx;
    dst[1] = 0;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = 2 * near / dy;
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = (left + right) / dx;
    dst[9] = (top + bottom) / dy;
    dst[10] = (near + far) / dz;
    dst[11] = -1;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = 2 * near * far / dz;
    dst[15] = 0;
    return dst;
  }
  var xAxis;
  var yAxis;
  var zAxis;
  function lookAt(eye, target, up, dst) {
    dst = dst || new MatType(16);
    xAxis = xAxis || create$1();
    yAxis = yAxis || create$1();
    zAxis = zAxis || create$1();
    normalize(
      subtract(eye, target, zAxis),
      zAxis
    );
    normalize(cross(up, zAxis, xAxis), xAxis);
    normalize(cross(zAxis, xAxis, yAxis), yAxis);
    dst[0] = xAxis[0];
    dst[1] = xAxis[1];
    dst[2] = xAxis[2];
    dst[3] = 0;
    dst[4] = yAxis[0];
    dst[5] = yAxis[1];
    dst[6] = yAxis[2];
    dst[7] = 0;
    dst[8] = zAxis[0];
    dst[9] = zAxis[1];
    dst[10] = zAxis[2];
    dst[11] = 0;
    dst[12] = eye[0];
    dst[13] = eye[1];
    dst[14] = eye[2];
    dst[15] = 1;
    return dst;
  }
  function translation(v, dst) {
    dst = dst || new MatType(16);
    dst[0] = 1;
    dst[1] = 0;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = 1;
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = 0;
    dst[9] = 0;
    dst[10] = 1;
    dst[11] = 0;
    dst[12] = v[0];
    dst[13] = v[1];
    dst[14] = v[2];
    dst[15] = 1;
    return dst;
  }
  function translate(m, v, dst) {
    dst = dst || new MatType(16);
    const v0 = v[0];
    const v1 = v[1];
    const v2 = v[2];
    const m00 = m[0];
    const m01 = m[1];
    const m02 = m[2];
    const m03 = m[3];
    const m10 = m[1 * 4 + 0];
    const m11 = m[1 * 4 + 1];
    const m12 = m[1 * 4 + 2];
    const m13 = m[1 * 4 + 3];
    const m20 = m[2 * 4 + 0];
    const m21 = m[2 * 4 + 1];
    const m22 = m[2 * 4 + 2];
    const m23 = m[2 * 4 + 3];
    const m30 = m[3 * 4 + 0];
    const m31 = m[3 * 4 + 1];
    const m32 = m[3 * 4 + 2];
    const m33 = m[3 * 4 + 3];
    if (m !== dst) {
      dst[0] = m00;
      dst[1] = m01;
      dst[2] = m02;
      dst[3] = m03;
      dst[4] = m10;
      dst[5] = m11;
      dst[6] = m12;
      dst[7] = m13;
      dst[8] = m20;
      dst[9] = m21;
      dst[10] = m22;
      dst[11] = m23;
    }
    dst[12] = m00 * v0 + m10 * v1 + m20 * v2 + m30;
    dst[13] = m01 * v0 + m11 * v1 + m21 * v2 + m31;
    dst[14] = m02 * v0 + m12 * v1 + m22 * v2 + m32;
    dst[15] = m03 * v0 + m13 * v1 + m23 * v2 + m33;
    return dst;
  }
  function rotationX(angleInRadians, dst) {
    dst = dst || new MatType(16);
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    dst[0] = 1;
    dst[1] = 0;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = c;
    dst[6] = s;
    dst[7] = 0;
    dst[8] = 0;
    dst[9] = -s;
    dst[10] = c;
    dst[11] = 0;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = 0;
    dst[15] = 1;
    return dst;
  }
  function rotateX(m, angleInRadians, dst) {
    dst = dst || new MatType(16);
    const m10 = m[4];
    const m11 = m[5];
    const m12 = m[6];
    const m13 = m[7];
    const m20 = m[8];
    const m21 = m[9];
    const m22 = m[10];
    const m23 = m[11];
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    dst[4] = c * m10 + s * m20;
    dst[5] = c * m11 + s * m21;
    dst[6] = c * m12 + s * m22;
    dst[7] = c * m13 + s * m23;
    dst[8] = c * m20 - s * m10;
    dst[9] = c * m21 - s * m11;
    dst[10] = c * m22 - s * m12;
    dst[11] = c * m23 - s * m13;
    if (m !== dst) {
      dst[0] = m[0];
      dst[1] = m[1];
      dst[2] = m[2];
      dst[3] = m[3];
      dst[12] = m[12];
      dst[13] = m[13];
      dst[14] = m[14];
      dst[15] = m[15];
    }
    return dst;
  }
  function rotationY(angleInRadians, dst) {
    dst = dst || new MatType(16);
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    dst[0] = c;
    dst[1] = 0;
    dst[2] = -s;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = 1;
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = s;
    dst[9] = 0;
    dst[10] = c;
    dst[11] = 0;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = 0;
    dst[15] = 1;
    return dst;
  }
  function rotateY(m, angleInRadians, dst) {
    dst = dst || new MatType(16);
    const m00 = m[0 * 4 + 0];
    const m01 = m[0 * 4 + 1];
    const m02 = m[0 * 4 + 2];
    const m03 = m[0 * 4 + 3];
    const m20 = m[2 * 4 + 0];
    const m21 = m[2 * 4 + 1];
    const m22 = m[2 * 4 + 2];
    const m23 = m[2 * 4 + 3];
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    dst[0] = c * m00 - s * m20;
    dst[1] = c * m01 - s * m21;
    dst[2] = c * m02 - s * m22;
    dst[3] = c * m03 - s * m23;
    dst[8] = c * m20 + s * m00;
    dst[9] = c * m21 + s * m01;
    dst[10] = c * m22 + s * m02;
    dst[11] = c * m23 + s * m03;
    if (m !== dst) {
      dst[4] = m[4];
      dst[5] = m[5];
      dst[6] = m[6];
      dst[7] = m[7];
      dst[12] = m[12];
      dst[13] = m[13];
      dst[14] = m[14];
      dst[15] = m[15];
    }
    return dst;
  }
  function rotationZ(angleInRadians, dst) {
    dst = dst || new MatType(16);
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    dst[0] = c;
    dst[1] = s;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = -s;
    dst[5] = c;
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = 0;
    dst[9] = 0;
    dst[10] = 1;
    dst[11] = 0;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = 0;
    dst[15] = 1;
    return dst;
  }
  function rotateZ(m, angleInRadians, dst) {
    dst = dst || new MatType(16);
    const m00 = m[0 * 4 + 0];
    const m01 = m[0 * 4 + 1];
    const m02 = m[0 * 4 + 2];
    const m03 = m[0 * 4 + 3];
    const m10 = m[1 * 4 + 0];
    const m11 = m[1 * 4 + 1];
    const m12 = m[1 * 4 + 2];
    const m13 = m[1 * 4 + 3];
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    dst[0] = c * m00 + s * m10;
    dst[1] = c * m01 + s * m11;
    dst[2] = c * m02 + s * m12;
    dst[3] = c * m03 + s * m13;
    dst[4] = c * m10 - s * m00;
    dst[5] = c * m11 - s * m01;
    dst[6] = c * m12 - s * m02;
    dst[7] = c * m13 - s * m03;
    if (m !== dst) {
      dst[8] = m[8];
      dst[9] = m[9];
      dst[10] = m[10];
      dst[11] = m[11];
      dst[12] = m[12];
      dst[13] = m[13];
      dst[14] = m[14];
      dst[15] = m[15];
    }
    return dst;
  }
  function axisRotation(axis, angleInRadians, dst) {
    dst = dst || new MatType(16);
    let x = axis[0];
    let y = axis[1];
    let z = axis[2];
    const n = Math.sqrt(x * x + y * y + z * z);
    x /= n;
    y /= n;
    z /= n;
    const xx = x * x;
    const yy = y * y;
    const zz = z * z;
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    const oneMinusCosine = 1 - c;
    dst[0] = xx + (1 - xx) * c;
    dst[1] = x * y * oneMinusCosine + z * s;
    dst[2] = x * z * oneMinusCosine - y * s;
    dst[3] = 0;
    dst[4] = x * y * oneMinusCosine - z * s;
    dst[5] = yy + (1 - yy) * c;
    dst[6] = y * z * oneMinusCosine + x * s;
    dst[7] = 0;
    dst[8] = x * z * oneMinusCosine + y * s;
    dst[9] = y * z * oneMinusCosine - x * s;
    dst[10] = zz + (1 - zz) * c;
    dst[11] = 0;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = 0;
    dst[15] = 1;
    return dst;
  }
  function axisRotate(m, axis, angleInRadians, dst) {
    dst = dst || new MatType(16);
    let x = axis[0];
    let y = axis[1];
    let z = axis[2];
    const n = Math.sqrt(x * x + y * y + z * z);
    x /= n;
    y /= n;
    z /= n;
    const xx = x * x;
    const yy = y * y;
    const zz = z * z;
    const c = Math.cos(angleInRadians);
    const s = Math.sin(angleInRadians);
    const oneMinusCosine = 1 - c;
    const r00 = xx + (1 - xx) * c;
    const r01 = x * y * oneMinusCosine + z * s;
    const r02 = x * z * oneMinusCosine - y * s;
    const r10 = x * y * oneMinusCosine - z * s;
    const r11 = yy + (1 - yy) * c;
    const r12 = y * z * oneMinusCosine + x * s;
    const r20 = x * z * oneMinusCosine + y * s;
    const r21 = y * z * oneMinusCosine - x * s;
    const r22 = zz + (1 - zz) * c;
    const m00 = m[0];
    const m01 = m[1];
    const m02 = m[2];
    const m03 = m[3];
    const m10 = m[4];
    const m11 = m[5];
    const m12 = m[6];
    const m13 = m[7];
    const m20 = m[8];
    const m21 = m[9];
    const m22 = m[10];
    const m23 = m[11];
    dst[0] = r00 * m00 + r01 * m10 + r02 * m20;
    dst[1] = r00 * m01 + r01 * m11 + r02 * m21;
    dst[2] = r00 * m02 + r01 * m12 + r02 * m22;
    dst[3] = r00 * m03 + r01 * m13 + r02 * m23;
    dst[4] = r10 * m00 + r11 * m10 + r12 * m20;
    dst[5] = r10 * m01 + r11 * m11 + r12 * m21;
    dst[6] = r10 * m02 + r11 * m12 + r12 * m22;
    dst[7] = r10 * m03 + r11 * m13 + r12 * m23;
    dst[8] = r20 * m00 + r21 * m10 + r22 * m20;
    dst[9] = r20 * m01 + r21 * m11 + r22 * m21;
    dst[10] = r20 * m02 + r21 * m12 + r22 * m22;
    dst[11] = r20 * m03 + r21 * m13 + r22 * m23;
    if (m !== dst) {
      dst[12] = m[12];
      dst[13] = m[13];
      dst[14] = m[14];
      dst[15] = m[15];
    }
    return dst;
  }
  function scaling(v, dst) {
    dst = dst || new MatType(16);
    dst[0] = v[0];
    dst[1] = 0;
    dst[2] = 0;
    dst[3] = 0;
    dst[4] = 0;
    dst[5] = v[1];
    dst[6] = 0;
    dst[7] = 0;
    dst[8] = 0;
    dst[9] = 0;
    dst[10] = v[2];
    dst[11] = 0;
    dst[12] = 0;
    dst[13] = 0;
    dst[14] = 0;
    dst[15] = 1;
    return dst;
  }
  function scale(m, v, dst) {
    dst = dst || new MatType(16);
    const v0 = v[0];
    const v1 = v[1];
    const v2 = v[2];
    dst[0] = v0 * m[0 * 4 + 0];
    dst[1] = v0 * m[0 * 4 + 1];
    dst[2] = v0 * m[0 * 4 + 2];
    dst[3] = v0 * m[0 * 4 + 3];
    dst[4] = v1 * m[1 * 4 + 0];
    dst[5] = v1 * m[1 * 4 + 1];
    dst[6] = v1 * m[1 * 4 + 2];
    dst[7] = v1 * m[1 * 4 + 3];
    dst[8] = v2 * m[2 * 4 + 0];
    dst[9] = v2 * m[2 * 4 + 1];
    dst[10] = v2 * m[2 * 4 + 2];
    dst[11] = v2 * m[2 * 4 + 3];
    if (m !== dst) {
      dst[12] = m[12];
      dst[13] = m[13];
      dst[14] = m[14];
      dst[15] = m[15];
    }
    return dst;
  }
  function transformPoint(m, v, dst) {
    dst = dst || create$1();
    const v0 = v[0];
    const v1 = v[1];
    const v2 = v[2];
    const d = v0 * m[0 * 4 + 3] + v1 * m[1 * 4 + 3] + v2 * m[2 * 4 + 3] + m[3 * 4 + 3];
    dst[0] = (v0 * m[0 * 4 + 0] + v1 * m[1 * 4 + 0] + v2 * m[2 * 4 + 0] + m[3 * 4 + 0]) / d;
    dst[1] = (v0 * m[0 * 4 + 1] + v1 * m[1 * 4 + 1] + v2 * m[2 * 4 + 1] + m[3 * 4 + 1]) / d;
    dst[2] = (v0 * m[0 * 4 + 2] + v1 * m[1 * 4 + 2] + v2 * m[2 * 4 + 2] + m[3 * 4 + 2]) / d;
    return dst;
  }
  function transformDirection(m, v, dst) {
    dst = dst || create$1();
    const v0 = v[0];
    const v1 = v[1];
    const v2 = v[2];
    dst[0] = v0 * m[0 * 4 + 0] + v1 * m[1 * 4 + 0] + v2 * m[2 * 4 + 0];
    dst[1] = v0 * m[0 * 4 + 1] + v1 * m[1 * 4 + 1] + v2 * m[2 * 4 + 1];
    dst[2] = v0 * m[0 * 4 + 2] + v1 * m[1 * 4 + 2] + v2 * m[2 * 4 + 2];
    return dst;
  }
  function transformNormal$1(m, v, dst) {
    dst = dst || create$1();
    const mi = inverse(m);
    const v0 = v[0];
    const v1 = v[1];
    const v2 = v[2];
    dst[0] = v0 * mi[0 * 4 + 0] + v1 * mi[0 * 4 + 1] + v2 * mi[0 * 4 + 2];
    dst[1] = v0 * mi[1 * 4 + 0] + v1 * mi[1 * 4 + 1] + v2 * mi[1 * 4 + 2];
    dst[2] = v0 * mi[2 * 4 + 0] + v1 * mi[2 * 4 + 1] + v2 * mi[2 * 4 + 2];
    return dst;
  }
  var m4 = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    axisRotate,
    axisRotation,
    copy,
    create,
    frustum,
    getAxis,
    getTranslation,
    identity,
    inverse,
    lookAt,
    multiply,
    negate,
    ortho,
    perspective,
    rotateX,
    rotateY,
    rotateZ,
    rotationX,
    rotationY,
    rotationZ,
    scale,
    scaling,
    setAxis,
    setDefaultType,
    setTranslation,
    transformDirection,
    transformNormal: transformNormal$1,
    transformPoint,
    translate,
    translation,
    transpose
  });
  var BYTE$2 = 5120;
  var UNSIGNED_BYTE$3 = 5121;
  var SHORT$2 = 5122;
  var UNSIGNED_SHORT$3 = 5123;
  var INT$3 = 5124;
  var UNSIGNED_INT$3 = 5125;
  var FLOAT$3 = 5126;
  var UNSIGNED_SHORT_4_4_4_4$1 = 32819;
  var UNSIGNED_SHORT_5_5_5_1$1 = 32820;
  var UNSIGNED_SHORT_5_6_5$1 = 33635;
  var HALF_FLOAT$1 = 5131;
  var UNSIGNED_INT_2_10_10_10_REV$1 = 33640;
  var UNSIGNED_INT_10F_11F_11F_REV$1 = 35899;
  var UNSIGNED_INT_5_9_9_9_REV$1 = 35902;
  var FLOAT_32_UNSIGNED_INT_24_8_REV$1 = 36269;
  var UNSIGNED_INT_24_8$1 = 34042;
  var glTypeToTypedArray = {};
  {
    const tt = glTypeToTypedArray;
    tt[BYTE$2] = Int8Array;
    tt[UNSIGNED_BYTE$3] = Uint8Array;
    tt[SHORT$2] = Int16Array;
    tt[UNSIGNED_SHORT$3] = Uint16Array;
    tt[INT$3] = Int32Array;
    tt[UNSIGNED_INT$3] = Uint32Array;
    tt[FLOAT$3] = Float32Array;
    tt[UNSIGNED_SHORT_4_4_4_4$1] = Uint16Array;
    tt[UNSIGNED_SHORT_5_5_5_1$1] = Uint16Array;
    tt[UNSIGNED_SHORT_5_6_5$1] = Uint16Array;
    tt[HALF_FLOAT$1] = Uint16Array;
    tt[UNSIGNED_INT_2_10_10_10_REV$1] = Uint32Array;
    tt[UNSIGNED_INT_10F_11F_11F_REV$1] = Uint32Array;
    tt[UNSIGNED_INT_5_9_9_9_REV$1] = Uint32Array;
    tt[FLOAT_32_UNSIGNED_INT_24_8_REV$1] = Uint32Array;
    tt[UNSIGNED_INT_24_8$1] = Uint32Array;
  }
  function getGLTypeForTypedArray(typedArray) {
    if (typedArray instanceof Int8Array) {
      return BYTE$2;
    }
    if (typedArray instanceof Uint8Array) {
      return UNSIGNED_BYTE$3;
    }
    if (typedArray instanceof Uint8ClampedArray) {
      return UNSIGNED_BYTE$3;
    }
    if (typedArray instanceof Int16Array) {
      return SHORT$2;
    }
    if (typedArray instanceof Uint16Array) {
      return UNSIGNED_SHORT$3;
    }
    if (typedArray instanceof Int32Array) {
      return INT$3;
    }
    if (typedArray instanceof Uint32Array) {
      return UNSIGNED_INT$3;
    }
    if (typedArray instanceof Float32Array) {
      return FLOAT$3;
    }
    throw new Error("unsupported typed array type");
  }
  function getGLTypeForTypedArrayType(typedArrayType) {
    if (typedArrayType === Int8Array) {
      return BYTE$2;
    }
    if (typedArrayType === Uint8Array) {
      return UNSIGNED_BYTE$3;
    }
    if (typedArrayType === Uint8ClampedArray) {
      return UNSIGNED_BYTE$3;
    }
    if (typedArrayType === Int16Array) {
      return SHORT$2;
    }
    if (typedArrayType === Uint16Array) {
      return UNSIGNED_SHORT$3;
    }
    if (typedArrayType === Int32Array) {
      return INT$3;
    }
    if (typedArrayType === Uint32Array) {
      return UNSIGNED_INT$3;
    }
    if (typedArrayType === Float32Array) {
      return FLOAT$3;
    }
    throw new Error("unsupported typed array type");
  }
  function getTypedArrayTypeForGLType(type) {
    const CTOR = glTypeToTypedArray[type];
    if (!CTOR) {
      throw new Error("unknown gl type");
    }
    return CTOR;
  }
  var isArrayBuffer$1 = typeof SharedArrayBuffer !== "undefined" ? function isArrayBufferOrSharedArrayBuffer(a) {
    return a && a.buffer && (a.buffer instanceof ArrayBuffer || a.buffer instanceof SharedArrayBuffer);
  } : function isArrayBuffer(a) {
    return a && a.buffer && a.buffer instanceof ArrayBuffer;
  };
  function copyNamedProperties(names, src, dst) {
    names.forEach(function(name) {
      const value = src[name];
      if (value !== void 0) {
        dst[name] = value;
      }
    });
  }
  function copyExistingProperties(src, dst) {
    Object.keys(dst).forEach(function(key) {
      if (dst.hasOwnProperty(key) && src.hasOwnProperty(key)) {
        dst[key] = src[key];
      }
    });
  }
  function error$1(...args) {
    console.error(...args);
  }
  var isTypeWeakMaps = /* @__PURE__ */ new Map();
  function isType(object, type) {
    if (!object || typeof object !== "object") {
      return false;
    }
    let weakMap = isTypeWeakMaps.get(type);
    if (!weakMap) {
      weakMap = /* @__PURE__ */ new WeakMap();
      isTypeWeakMaps.set(type, weakMap);
    }
    let isOfType = weakMap.get(object);
    if (isOfType === void 0) {
      const s = Object.prototype.toString.call(object);
      isOfType = s.substring(8, s.length - 1) === type;
      weakMap.set(object, isOfType);
    }
    return isOfType;
  }
  function isBuffer(gl3, t) {
    return typeof WebGLBuffer !== "undefined" && isType(t, "WebGLBuffer");
  }
  function isTexture(gl3, t) {
    return typeof WebGLTexture !== "undefined" && isType(t, "WebGLTexture");
  }
  function isSampler(gl3, t) {
    return typeof WebGLSampler !== "undefined" && isType(t, "WebGLSampler");
  }
  var STATIC_DRAW = 35044;
  var ARRAY_BUFFER$1 = 34962;
  var ELEMENT_ARRAY_BUFFER$2 = 34963;
  var BUFFER_SIZE = 34660;
  var BYTE$1 = 5120;
  var UNSIGNED_BYTE$2 = 5121;
  var SHORT$1 = 5122;
  var UNSIGNED_SHORT$2 = 5123;
  var INT$2 = 5124;
  var UNSIGNED_INT$2 = 5125;
  var FLOAT$2 = 5126;
  var defaults$2 = {
    attribPrefix: ""
  };
  function setDefaults$2(newDefaults) {
    copyExistingProperties(newDefaults, defaults$2);
  }
  function setBufferFromTypedArray(gl3, type, buffer, array, drawType) {
    gl3.bindBuffer(type, buffer);
    gl3.bufferData(type, array, drawType || STATIC_DRAW);
  }
  function createBufferFromTypedArray(gl3, typedArray, type, drawType) {
    if (isBuffer(gl3, typedArray)) {
      return typedArray;
    }
    type = type || ARRAY_BUFFER$1;
    const buffer = gl3.createBuffer();
    setBufferFromTypedArray(gl3, type, buffer, typedArray, drawType);
    return buffer;
  }
  function isIndices(name) {
    return name === "indices";
  }
  function getNormalizationForTypedArrayType(typedArrayType) {
    if (typedArrayType === Int8Array) {
      return true;
    }
    if (typedArrayType === Uint8Array) {
      return true;
    }
    return false;
  }
  function getArray$1(array) {
    return array.length ? array : array.data;
  }
  var texcoordRE = /coord|texture/i;
  var colorRE = /color|colour/i;
  function guessNumComponentsFromName(name, length2) {
    let numComponents;
    if (texcoordRE.test(name)) {
      numComponents = 2;
    } else if (colorRE.test(name)) {
      numComponents = 4;
    } else {
      numComponents = 3;
    }
    if (length2 % numComponents > 0) {
      throw new Error(`Can not guess numComponents for attribute '${name}'. Tried ${numComponents} but ${length2} values is not evenly divisible by ${numComponents}. You should specify it.`);
    }
    return numComponents;
  }
  function getNumComponents$1(array, arrayName, numValues) {
    return array.numComponents || array.size || guessNumComponentsFromName(arrayName, numValues || getArray$1(array).length);
  }
  function makeTypedArray(array, name) {
    if (isArrayBuffer$1(array)) {
      return array;
    }
    if (isArrayBuffer$1(array.data)) {
      return array.data;
    }
    if (Array.isArray(array)) {
      array = {
        data: array
      };
    }
    let Type = array.type ? typedArrayTypeFromGLTypeOrTypedArrayCtor(array.type) : void 0;
    if (!Type) {
      if (isIndices(name)) {
        Type = Uint16Array;
      } else {
        Type = Float32Array;
      }
    }
    return new Type(array.data);
  }
  function glTypeFromGLTypeOrTypedArrayType(glTypeOrTypedArrayCtor) {
    return typeof glTypeOrTypedArrayCtor === "number" ? glTypeOrTypedArrayCtor : glTypeOrTypedArrayCtor ? getGLTypeForTypedArrayType(glTypeOrTypedArrayCtor) : FLOAT$2;
  }
  function typedArrayTypeFromGLTypeOrTypedArrayCtor(glTypeOrTypedArrayCtor) {
    return typeof glTypeOrTypedArrayCtor === "number" ? getTypedArrayTypeForGLType(glTypeOrTypedArrayCtor) : glTypeOrTypedArrayCtor || Float32Array;
  }
  function attribBufferFromBuffer(gl3, array) {
    return {
      buffer: array.buffer,
      numValues: 2 * 3 * 4,
      // safely divided by 2, 3, 4
      type: glTypeFromGLTypeOrTypedArrayType(array.type),
      arrayType: typedArrayTypeFromGLTypeOrTypedArrayCtor(array.type)
    };
  }
  function attribBufferFromSize(gl3, array) {
    const numValues = array.data || array;
    const arrayType = typedArrayTypeFromGLTypeOrTypedArrayCtor(array.type);
    const numBytes = numValues * arrayType.BYTES_PER_ELEMENT;
    const buffer = gl3.createBuffer();
    gl3.bindBuffer(ARRAY_BUFFER$1, buffer);
    gl3.bufferData(ARRAY_BUFFER$1, numBytes, array.drawType || STATIC_DRAW);
    return {
      buffer,
      numValues,
      type: getGLTypeForTypedArrayType(arrayType),
      arrayType
    };
  }
  function attribBufferFromArrayLike(gl3, array, arrayName) {
    const typedArray = makeTypedArray(array, arrayName);
    return {
      arrayType: typedArray.constructor,
      buffer: createBufferFromTypedArray(gl3, typedArray, void 0, array.drawType),
      type: getGLTypeForTypedArray(typedArray),
      numValues: 0
    };
  }
  function createAttribsFromArrays(gl3, arrays) {
    const attribs = {};
    Object.keys(arrays).forEach(function(arrayName) {
      if (!isIndices(arrayName)) {
        const array = arrays[arrayName];
        const attribName = array.attrib || array.name || array.attribName || defaults$2.attribPrefix + arrayName;
        if (array.value) {
          if (!Array.isArray(array.value) && !isArrayBuffer$1(array.value)) {
            throw new Error("array.value is not array or typedarray");
          }
          attribs[attribName] = {
            value: array.value
          };
        } else {
          let fn;
          if (array.buffer && array.buffer instanceof WebGLBuffer) {
            fn = attribBufferFromBuffer;
          } else if (typeof array === "number" || typeof array.data === "number") {
            fn = attribBufferFromSize;
          } else {
            fn = attribBufferFromArrayLike;
          }
          const { buffer, type, numValues, arrayType } = fn(gl3, array, arrayName);
          const normalization = array.normalize !== void 0 ? array.normalize : getNormalizationForTypedArrayType(arrayType);
          const numComponents = getNumComponents$1(array, arrayName, numValues);
          attribs[attribName] = {
            buffer,
            numComponents,
            type,
            normalize: normalization,
            stride: array.stride || 0,
            offset: array.offset || 0,
            divisor: array.divisor === void 0 ? void 0 : array.divisor,
            drawType: array.drawType
          };
        }
      }
    });
    gl3.bindBuffer(ARRAY_BUFFER$1, null);
    return attribs;
  }
  function getBytesPerValueForGLType(gl3, type) {
    if (type === BYTE$1) return 1;
    if (type === UNSIGNED_BYTE$2) return 1;
    if (type === SHORT$1) return 2;
    if (type === UNSIGNED_SHORT$2) return 2;
    if (type === INT$2) return 4;
    if (type === UNSIGNED_INT$2) return 4;
    if (type === FLOAT$2) return 4;
    return 0;
  }
  var positionKeys = ["position", "positions", "a_position"];
  function getNumElementsFromNonIndexedArrays(arrays) {
    let key;
    let ii;
    for (ii = 0; ii < positionKeys.length; ++ii) {
      key = positionKeys[ii];
      if (key in arrays) {
        break;
      }
    }
    if (ii === positionKeys.length) {
      key = Object.keys(arrays)[0];
    }
    const array = arrays[key];
    const length2 = getArray$1(array).length;
    if (length2 === void 0) {
      return 1;
    }
    const numComponents = getNumComponents$1(array, key);
    const numElements = length2 / numComponents;
    if (length2 % numComponents > 0) {
      throw new Error(`numComponents ${numComponents} not correct for length ${length2}`);
    }
    return numElements;
  }
  function getNumElementsFromAttributes(gl3, attribs) {
    let key;
    let ii;
    for (ii = 0; ii < positionKeys.length; ++ii) {
      key = positionKeys[ii];
      if (key in attribs) {
        break;
      }
      key = defaults$2.attribPrefix + key;
      if (key in attribs) {
        break;
      }
    }
    if (ii === positionKeys.length) {
      key = Object.keys(attribs)[0];
    }
    const attrib = attribs[key];
    if (!attrib.buffer) {
      return 1;
    }
    gl3.bindBuffer(ARRAY_BUFFER$1, attrib.buffer);
    const numBytes = gl3.getBufferParameter(ARRAY_BUFFER$1, BUFFER_SIZE);
    gl3.bindBuffer(ARRAY_BUFFER$1, null);
    const bytesPerValue = getBytesPerValueForGLType(gl3, attrib.type);
    const totalElements = numBytes / bytesPerValue;
    const numComponents = attrib.numComponents || attrib.size;
    const numElements = totalElements / numComponents;
    if (numElements % 1 !== 0) {
      throw new Error(`numComponents ${numComponents} not correct for length ${length}`);
    }
    return numElements;
  }
  function createBufferInfoFromArrays(gl3, arrays, srcBufferInfo) {
    const newAttribs = createAttribsFromArrays(gl3, arrays);
    const bufferInfo = Object.assign({}, srcBufferInfo ? srcBufferInfo : {});
    bufferInfo.attribs = Object.assign({}, srcBufferInfo ? srcBufferInfo.attribs : {}, newAttribs);
    const indices = arrays.indices;
    if (indices) {
      const newIndices = makeTypedArray(indices, "indices");
      bufferInfo.indices = createBufferFromTypedArray(gl3, newIndices, ELEMENT_ARRAY_BUFFER$2);
      bufferInfo.numElements = newIndices.length;
      bufferInfo.elementType = getGLTypeForTypedArray(newIndices);
    } else if (!bufferInfo.numElements) {
      bufferInfo.numElements = getNumElementsFromAttributes(gl3, bufferInfo.attribs);
    }
    return bufferInfo;
  }
  function createBufferFromArray(gl3, array, arrayName) {
    const type = arrayName === "indices" ? ELEMENT_ARRAY_BUFFER$2 : ARRAY_BUFFER$1;
    const typedArray = makeTypedArray(array, arrayName);
    return createBufferFromTypedArray(gl3, typedArray, type);
  }
  function createBuffersFromArrays(gl3, arrays) {
    const buffers = {};
    Object.keys(arrays).forEach(function(key) {
      buffers[key] = createBufferFromArray(gl3, arrays[key], key);
    });
    if (arrays.indices) {
      buffers.numElements = arrays.indices.length;
      buffers.elementType = getGLTypeForTypedArray(makeTypedArray(arrays.indices));
    } else {
      buffers.numElements = getNumElementsFromNonIndexedArrays(arrays);
    }
    return buffers;
  }
  var getArray = getArray$1;
  var getNumComponents = getNumComponents$1;
  function augmentTypedArray(typedArray, numComponents) {
    let cursor = 0;
    typedArray.push = function() {
      for (let ii = 0; ii < arguments.length; ++ii) {
        const value = arguments[ii];
        if (value instanceof Array || isArrayBuffer$1(value)) {
          for (let jj = 0; jj < value.length; ++jj) {
            typedArray[cursor++] = value[jj];
          }
        } else {
          typedArray[cursor++] = value;
        }
      }
    };
    typedArray.reset = function(opt_index) {
      cursor = opt_index || 0;
    };
    typedArray.numComponents = numComponents;
    Object.defineProperty(typedArray, "numElements", {
      get: function() {
        return this.length / this.numComponents | 0;
      }
    });
    return typedArray;
  }
  function createAugmentedTypedArray(numComponents, numElements, opt_type) {
    const Type = opt_type || Float32Array;
    return augmentTypedArray(new Type(numComponents * numElements), numComponents);
  }
  function allButIndices(name) {
    return name !== "indices";
  }
  function deindexVertices(vertices) {
    const indices = vertices.indices;
    const newVertices = {};
    const numElements = indices.length;
    function expandToUnindexed(channel) {
      const srcBuffer = vertices[channel];
      const numComponents = srcBuffer.numComponents;
      const dstBuffer = createAugmentedTypedArray(numComponents, numElements, srcBuffer.constructor);
      for (let ii = 0; ii < numElements; ++ii) {
        const ndx = indices[ii];
        const offset = ndx * numComponents;
        for (let jj = 0; jj < numComponents; ++jj) {
          dstBuffer.push(srcBuffer[offset + jj]);
        }
      }
      newVertices[channel] = dstBuffer;
    }
    Object.keys(vertices).filter(allButIndices).forEach(expandToUnindexed);
    return newVertices;
  }
  function flattenNormals(vertices) {
    if (vertices.indices) {
      throw new Error("can not flatten normals of indexed vertices. deindex them first");
    }
    const normals = vertices.normal;
    const numNormals = normals.length;
    for (let ii = 0; ii < numNormals; ii += 9) {
      const nax = normals[ii + 0];
      const nay = normals[ii + 1];
      const naz = normals[ii + 2];
      const nbx = normals[ii + 3];
      const nby = normals[ii + 4];
      const nbz = normals[ii + 5];
      const ncx = normals[ii + 6];
      const ncy = normals[ii + 7];
      const ncz = normals[ii + 8];
      let nx = nax + nbx + ncx;
      let ny = nay + nby + ncy;
      let nz = naz + nbz + ncz;
      const length2 = Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx /= length2;
      ny /= length2;
      nz /= length2;
      normals[ii + 0] = nx;
      normals[ii + 1] = ny;
      normals[ii + 2] = nz;
      normals[ii + 3] = nx;
      normals[ii + 4] = ny;
      normals[ii + 5] = nz;
      normals[ii + 6] = nx;
      normals[ii + 7] = ny;
      normals[ii + 8] = nz;
    }
    return vertices;
  }
  function applyFuncToV3Array(array, matrix, fn) {
    const len = array.length;
    const tmp = new Float32Array(3);
    for (let ii = 0; ii < len; ii += 3) {
      fn(matrix, [array[ii], array[ii + 1], array[ii + 2]], tmp);
      array[ii] = tmp[0];
      array[ii + 1] = tmp[1];
      array[ii + 2] = tmp[2];
    }
  }
  function transformNormal(mi, v, dst) {
    dst = dst || create$1();
    const v0 = v[0];
    const v1 = v[1];
    const v2 = v[2];
    dst[0] = v0 * mi[0 * 4 + 0] + v1 * mi[0 * 4 + 1] + v2 * mi[0 * 4 + 2];
    dst[1] = v0 * mi[1 * 4 + 0] + v1 * mi[1 * 4 + 1] + v2 * mi[1 * 4 + 2];
    dst[2] = v0 * mi[2 * 4 + 0] + v1 * mi[2 * 4 + 1] + v2 * mi[2 * 4 + 2];
    return dst;
  }
  function reorientDirections(array, matrix) {
    applyFuncToV3Array(array, matrix, transformDirection);
    return array;
  }
  function reorientNormals(array, matrix) {
    applyFuncToV3Array(array, inverse(matrix), transformNormal);
    return array;
  }
  function reorientPositions(array, matrix) {
    applyFuncToV3Array(array, matrix, transformPoint);
    return array;
  }
  function reorientVertices(arrays, matrix) {
    Object.keys(arrays).forEach(function(name) {
      const array = arrays[name];
      if (name.indexOf("pos") >= 0) {
        reorientPositions(array, matrix);
      } else if (name.indexOf("tan") >= 0 || name.indexOf("binorm") >= 0) {
        reorientDirections(array, matrix);
      } else if (name.indexOf("norm") >= 0) {
        reorientNormals(array, matrix);
      }
    });
    return arrays;
  }
  function createXYQuadVertices(size2, xOffset, yOffset) {
    size2 = size2 || 2;
    xOffset = xOffset || 0;
    yOffset = yOffset || 0;
    size2 *= 0.5;
    return {
      position: {
        numComponents: 2,
        data: [
          xOffset + -1 * size2,
          yOffset + -1 * size2,
          xOffset + 1 * size2,
          yOffset + -1 * size2,
          xOffset + -1 * size2,
          yOffset + 1 * size2,
          xOffset + 1 * size2,
          yOffset + 1 * size2
        ]
      },
      normal: [
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        0,
        1
      ],
      texcoord: [
        0,
        0,
        1,
        0,
        0,
        1,
        1,
        1
      ],
      indices: [0, 1, 2, 2, 1, 3]
    };
  }
  function createPlaneVertices(width, depth, subdivisionsWidth, subdivisionsDepth, matrix) {
    width = width || 1;
    depth = depth || 1;
    subdivisionsWidth = subdivisionsWidth || 1;
    subdivisionsDepth = subdivisionsDepth || 1;
    matrix = matrix || identity();
    const numVertices = (subdivisionsWidth + 1) * (subdivisionsDepth + 1);
    const positions = createAugmentedTypedArray(3, numVertices);
    const normals = createAugmentedTypedArray(3, numVertices);
    const texcoords = createAugmentedTypedArray(2, numVertices);
    for (let z = 0; z <= subdivisionsDepth; z++) {
      for (let x = 0; x <= subdivisionsWidth; x++) {
        const u = x / subdivisionsWidth;
        const v = z / subdivisionsDepth;
        positions.push(
          width * u - width * 0.5,
          0,
          depth * v - depth * 0.5
        );
        normals.push(0, 1, 0);
        texcoords.push(u, v);
      }
    }
    const numVertsAcross = subdivisionsWidth + 1;
    const indices = createAugmentedTypedArray(
      3,
      subdivisionsWidth * subdivisionsDepth * 2,
      Uint16Array
    );
    for (let z = 0; z < subdivisionsDepth; z++) {
      for (let x = 0; x < subdivisionsWidth; x++) {
        indices.push(
          (z + 0) * numVertsAcross + x,
          (z + 1) * numVertsAcross + x,
          (z + 0) * numVertsAcross + x + 1
        );
        indices.push(
          (z + 1) * numVertsAcross + x,
          (z + 1) * numVertsAcross + x + 1,
          (z + 0) * numVertsAcross + x + 1
        );
      }
    }
    const arrays = reorientVertices({
      position: positions,
      normal: normals,
      texcoord: texcoords,
      indices
    }, matrix);
    return arrays;
  }
  function createSphereVertices(radius, subdivisionsAxis, subdivisionsHeight, opt_startLatitudeInRadians, opt_endLatitudeInRadians, opt_startLongitudeInRadians, opt_endLongitudeInRadians) {
    if (subdivisionsAxis <= 0 || subdivisionsHeight <= 0) {
      throw new Error("subdivisionAxis and subdivisionHeight must be > 0");
    }
    opt_startLatitudeInRadians = opt_startLatitudeInRadians || 0;
    opt_endLatitudeInRadians = opt_endLatitudeInRadians || Math.PI;
    opt_startLongitudeInRadians = opt_startLongitudeInRadians || 0;
    opt_endLongitudeInRadians = opt_endLongitudeInRadians || Math.PI * 2;
    const latRange = opt_endLatitudeInRadians - opt_startLatitudeInRadians;
    const longRange = opt_endLongitudeInRadians - opt_startLongitudeInRadians;
    const numVertices = (subdivisionsAxis + 1) * (subdivisionsHeight + 1);
    const positions = createAugmentedTypedArray(3, numVertices);
    const normals = createAugmentedTypedArray(3, numVertices);
    const texcoords = createAugmentedTypedArray(2, numVertices);
    for (let y = 0; y <= subdivisionsHeight; y++) {
      for (let x = 0; x <= subdivisionsAxis; x++) {
        const u = x / subdivisionsAxis;
        const v = y / subdivisionsHeight;
        const theta = longRange * u + opt_startLongitudeInRadians;
        const phi = latRange * v + opt_startLatitudeInRadians;
        const sinTheta = Math.sin(theta);
        const cosTheta = Math.cos(theta);
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);
        const ux = cosTheta * sinPhi;
        const uy = cosPhi;
        const uz = sinTheta * sinPhi;
        positions.push(radius * ux, radius * uy, radius * uz);
        normals.push(ux, uy, uz);
        texcoords.push(1 - u, v);
      }
    }
    const numVertsAround = subdivisionsAxis + 1;
    const indices = createAugmentedTypedArray(3, subdivisionsAxis * subdivisionsHeight * 2, Uint16Array);
    for (let x = 0; x < subdivisionsAxis; x++) {
      for (let y = 0; y < subdivisionsHeight; y++) {
        indices.push(
          (y + 0) * numVertsAround + x,
          (y + 0) * numVertsAround + x + 1,
          (y + 1) * numVertsAround + x
        );
        indices.push(
          (y + 1) * numVertsAround + x,
          (y + 0) * numVertsAround + x + 1,
          (y + 1) * numVertsAround + x + 1
        );
      }
    }
    return {
      position: positions,
      normal: normals,
      texcoord: texcoords,
      indices
    };
  }
  var CUBE_FACE_INDICES = [
    [3, 7, 5, 1],
    // right
    [6, 2, 0, 4],
    // left
    [6, 7, 3, 2],
    // ??
    [0, 1, 5, 4],
    // ??
    [7, 6, 4, 5],
    // front
    [2, 3, 1, 0]
    // back
  ];
  function createCubeVertices(size2) {
    size2 = size2 || 1;
    const k = size2 / 2;
    const cornerVertices = [
      [-k, -k, -k],
      [+k, -k, -k],
      [-k, +k, -k],
      [+k, +k, -k],
      [-k, -k, +k],
      [+k, -k, +k],
      [-k, +k, +k],
      [+k, +k, +k]
    ];
    const faceNormals = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    const uvCoords = [
      [1, 0],
      [0, 0],
      [0, 1],
      [1, 1]
    ];
    const numVertices = 6 * 4;
    const positions = createAugmentedTypedArray(3, numVertices);
    const normals = createAugmentedTypedArray(3, numVertices);
    const texcoords = createAugmentedTypedArray(2, numVertices);
    const indices = createAugmentedTypedArray(3, 6 * 2, Uint16Array);
    for (let f = 0; f < 6; ++f) {
      const faceIndices = CUBE_FACE_INDICES[f];
      for (let v = 0; v < 4; ++v) {
        const position = cornerVertices[faceIndices[v]];
        const normal = faceNormals[f];
        const uv = uvCoords[v];
        positions.push(position);
        normals.push(normal);
        texcoords.push(uv);
      }
      const offset = 4 * f;
      indices.push(offset + 0, offset + 1, offset + 2);
      indices.push(offset + 0, offset + 2, offset + 3);
    }
    return {
      position: positions,
      normal: normals,
      texcoord: texcoords,
      indices
    };
  }
  function createTruncatedConeVertices(bottomRadius, topRadius, height, radialSubdivisions, verticalSubdivisions, opt_topCap, opt_bottomCap) {
    if (radialSubdivisions < 3) {
      throw new Error("radialSubdivisions must be 3 or greater");
    }
    if (verticalSubdivisions < 1) {
      throw new Error("verticalSubdivisions must be 1 or greater");
    }
    const topCap = opt_topCap === void 0 ? true : opt_topCap;
    const bottomCap = opt_bottomCap === void 0 ? true : opt_bottomCap;
    const extra = (topCap ? 2 : 0) + (bottomCap ? 2 : 0);
    const numVertices = (radialSubdivisions + 1) * (verticalSubdivisions + 1 + extra);
    const positions = createAugmentedTypedArray(3, numVertices);
    const normals = createAugmentedTypedArray(3, numVertices);
    const texcoords = createAugmentedTypedArray(2, numVertices);
    const indices = createAugmentedTypedArray(3, radialSubdivisions * (verticalSubdivisions + extra / 2) * 2, Uint16Array);
    const vertsAroundEdge = radialSubdivisions + 1;
    const slant = Math.atan2(bottomRadius - topRadius, height);
    const cosSlant = Math.cos(slant);
    const sinSlant = Math.sin(slant);
    const start = topCap ? -2 : 0;
    const end = verticalSubdivisions + (bottomCap ? 2 : 0);
    for (let yy = start; yy <= end; ++yy) {
      let v = yy / verticalSubdivisions;
      let y = height * v;
      let ringRadius;
      if (yy < 0) {
        y = 0;
        v = 1;
        ringRadius = bottomRadius;
      } else if (yy > verticalSubdivisions) {
        y = height;
        v = 1;
        ringRadius = topRadius;
      } else {
        ringRadius = bottomRadius + (topRadius - bottomRadius) * (yy / verticalSubdivisions);
      }
      if (yy === -2 || yy === verticalSubdivisions + 2) {
        ringRadius = 0;
        v = 0;
      }
      y -= height / 2;
      for (let ii = 0; ii < vertsAroundEdge; ++ii) {
        const sin = Math.sin(ii * Math.PI * 2 / radialSubdivisions);
        const cos = Math.cos(ii * Math.PI * 2 / radialSubdivisions);
        positions.push(sin * ringRadius, y, cos * ringRadius);
        if (yy < 0) {
          normals.push(0, -1, 0);
        } else if (yy > verticalSubdivisions) {
          normals.push(0, 1, 0);
        } else if (ringRadius === 0) {
          normals.push(0, 0, 0);
        } else {
          normals.push(sin * cosSlant, sinSlant, cos * cosSlant);
        }
        texcoords.push(ii / radialSubdivisions, 1 - v);
      }
    }
    for (let yy = 0; yy < verticalSubdivisions + extra; ++yy) {
      if (yy === 1 && topCap || yy === verticalSubdivisions + extra - 2 && bottomCap) {
        continue;
      }
      for (let ii = 0; ii < radialSubdivisions; ++ii) {
        indices.push(
          vertsAroundEdge * (yy + 0) + 0 + ii,
          vertsAroundEdge * (yy + 0) + 1 + ii,
          vertsAroundEdge * (yy + 1) + 1 + ii
        );
        indices.push(
          vertsAroundEdge * (yy + 0) + 0 + ii,
          vertsAroundEdge * (yy + 1) + 1 + ii,
          vertsAroundEdge * (yy + 1) + 0 + ii
        );
      }
    }
    return {
      position: positions,
      normal: normals,
      texcoord: texcoords,
      indices
    };
  }
  function expandRLEData(rleData, padding) {
    padding = padding || [];
    const data = [];
    for (let ii = 0; ii < rleData.length; ii += 4) {
      const runLength = rleData[ii];
      const element = rleData.slice(ii + 1, ii + 4);
      element.push.apply(element, padding);
      for (let jj = 0; jj < runLength; ++jj) {
        data.push.apply(data, element);
      }
    }
    return data;
  }
  function create3DFVertices() {
    const positions = [
      // left column front
      0,
      0,
      0,
      0,
      150,
      0,
      30,
      0,
      0,
      0,
      150,
      0,
      30,
      150,
      0,
      30,
      0,
      0,
      // top rung front
      30,
      0,
      0,
      30,
      30,
      0,
      100,
      0,
      0,
      30,
      30,
      0,
      100,
      30,
      0,
      100,
      0,
      0,
      // middle rung front
      30,
      60,
      0,
      30,
      90,
      0,
      67,
      60,
      0,
      30,
      90,
      0,
      67,
      90,
      0,
      67,
      60,
      0,
      // left column back
      0,
      0,
      30,
      30,
      0,
      30,
      0,
      150,
      30,
      0,
      150,
      30,
      30,
      0,
      30,
      30,
      150,
      30,
      // top rung back
      30,
      0,
      30,
      100,
      0,
      30,
      30,
      30,
      30,
      30,
      30,
      30,
      100,
      0,
      30,
      100,
      30,
      30,
      // middle rung back
      30,
      60,
      30,
      67,
      60,
      30,
      30,
      90,
      30,
      30,
      90,
      30,
      67,
      60,
      30,
      67,
      90,
      30,
      // top
      0,
      0,
      0,
      100,
      0,
      0,
      100,
      0,
      30,
      0,
      0,
      0,
      100,
      0,
      30,
      0,
      0,
      30,
      // top rung front
      100,
      0,
      0,
      100,
      30,
      0,
      100,
      30,
      30,
      100,
      0,
      0,
      100,
      30,
      30,
      100,
      0,
      30,
      // under top rung
      30,
      30,
      0,
      30,
      30,
      30,
      100,
      30,
      30,
      30,
      30,
      0,
      100,
      30,
      30,
      100,
      30,
      0,
      // between top rung and middle
      30,
      30,
      0,
      30,
      60,
      30,
      30,
      30,
      30,
      30,
      30,
      0,
      30,
      60,
      0,
      30,
      60,
      30,
      // top of middle rung
      30,
      60,
      0,
      67,
      60,
      30,
      30,
      60,
      30,
      30,
      60,
      0,
      67,
      60,
      0,
      67,
      60,
      30,
      // front of middle rung
      67,
      60,
      0,
      67,
      90,
      30,
      67,
      60,
      30,
      67,
      60,
      0,
      67,
      90,
      0,
      67,
      90,
      30,
      // bottom of middle rung.
      30,
      90,
      0,
      30,
      90,
      30,
      67,
      90,
      30,
      30,
      90,
      0,
      67,
      90,
      30,
      67,
      90,
      0,
      // front of bottom
      30,
      90,
      0,
      30,
      150,
      30,
      30,
      90,
      30,
      30,
      90,
      0,
      30,
      150,
      0,
      30,
      150,
      30,
      // bottom
      0,
      150,
      0,
      0,
      150,
      30,
      30,
      150,
      30,
      0,
      150,
      0,
      30,
      150,
      30,
      30,
      150,
      0,
      // left side
      0,
      0,
      0,
      0,
      0,
      30,
      0,
      150,
      30,
      0,
      0,
      0,
      0,
      150,
      30,
      0,
      150,
      0
    ];
    const texcoords = [
      // left column front
      0.22,
      0.19,
      0.22,
      0.79,
      0.34,
      0.19,
      0.22,
      0.79,
      0.34,
      0.79,
      0.34,
      0.19,
      // top rung front
      0.34,
      0.19,
      0.34,
      0.31,
      0.62,
      0.19,
      0.34,
      0.31,
      0.62,
      0.31,
      0.62,
      0.19,
      // middle rung front
      0.34,
      0.43,
      0.34,
      0.55,
      0.49,
      0.43,
      0.34,
      0.55,
      0.49,
      0.55,
      0.49,
      0.43,
      // left column back
      0,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      // top rung back
      0,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      // middle rung back
      0,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      // top
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      // top rung front
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      // under top rung
      0,
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0,
      // between top rung and middle
      0,
      0,
      1,
      1,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      // top of middle rung
      0,
      0,
      1,
      1,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      // front of middle rung
      0,
      0,
      1,
      1,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      // bottom of middle rung.
      0,
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0,
      // front of bottom
      0,
      0,
      1,
      1,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      // bottom
      0,
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0,
      // left side
      0,
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      1,
      0
    ];
    const normals = expandRLEData([
      // left column front
      // top rung front
      // middle rung front
      18,
      0,
      0,
      -1,
      // left column back
      // top rung back
      // middle rung back
      18,
      0,
      0,
      1,
      // top
      6,
      0,
      -1,
      0,
      // top rung front
      6,
      1,
      0,
      0,
      // under top rung
      6,
      0,
      1,
      0,
      // between top rung and middle
      6,
      1,
      0,
      0,
      // top of middle rung
      6,
      0,
      -1,
      0,
      // front of middle rung
      6,
      1,
      0,
      0,
      // bottom of middle rung.
      6,
      0,
      1,
      0,
      // front of bottom
      6,
      1,
      0,
      0,
      // bottom
      6,
      0,
      1,
      0,
      // left side
      6,
      -1,
      0,
      0
    ]);
    const colors = expandRLEData([
      // left column front
      // top rung front
      // middle rung front
      18,
      200,
      70,
      120,
      // left column back
      // top rung back
      // middle rung back
      18,
      80,
      70,
      200,
      // top
      6,
      70,
      200,
      210,
      // top rung front
      6,
      200,
      200,
      70,
      // under top rung
      6,
      210,
      100,
      70,
      // between top rung and middle
      6,
      210,
      160,
      70,
      // top of middle rung
      6,
      70,
      180,
      210,
      // front of middle rung
      6,
      100,
      70,
      210,
      // bottom of middle rung.
      6,
      76,
      210,
      100,
      // front of bottom
      6,
      140,
      210,
      80,
      // bottom
      6,
      90,
      130,
      110,
      // left side
      6,
      160,
      160,
      220
    ], [255]);
    const numVerts = positions.length / 3;
    const arrays = {
      position: createAugmentedTypedArray(3, numVerts),
      texcoord: createAugmentedTypedArray(2, numVerts),
      normal: createAugmentedTypedArray(3, numVerts),
      color: createAugmentedTypedArray(4, numVerts, Uint8Array),
      indices: createAugmentedTypedArray(3, numVerts / 3, Uint16Array)
    };
    arrays.position.push(positions);
    arrays.texcoord.push(texcoords);
    arrays.normal.push(normals);
    arrays.color.push(colors);
    for (let ii = 0; ii < numVerts; ++ii) {
      arrays.indices.push(ii);
    }
    return arrays;
  }
  function createCrescentVertices(verticalRadius, outerRadius, innerRadius, thickness, subdivisionsDown, startOffset, endOffset) {
    if (subdivisionsDown <= 0) {
      throw new Error("subdivisionDown must be > 0");
    }
    startOffset = startOffset || 0;
    endOffset = endOffset || 1;
    const subdivisionsThick = 2;
    const offsetRange = endOffset - startOffset;
    const numVertices = (subdivisionsDown + 1) * 2 * (2 + subdivisionsThick);
    const positions = createAugmentedTypedArray(3, numVertices);
    const normals = createAugmentedTypedArray(3, numVertices);
    const texcoords = createAugmentedTypedArray(2, numVertices);
    function lerp(a, b, s) {
      return a + (b - a) * s;
    }
    function createArc(arcRadius, x, normalMult, normalAdd, uMult, uAdd) {
      for (let z = 0; z <= subdivisionsDown; z++) {
        const uBack = x / (subdivisionsThick - 1);
        const v = z / subdivisionsDown;
        const xBack = (uBack - 0.5) * 2;
        const angle = (startOffset + v * offsetRange) * Math.PI;
        const s = Math.sin(angle);
        const c = Math.cos(angle);
        const radius = lerp(verticalRadius, arcRadius, s);
        const px = xBack * thickness;
        const py = c * verticalRadius;
        const pz = s * radius;
        positions.push(px, py, pz);
        const n = add(multiply$1([0, s, c], normalMult), normalAdd);
        normals.push(n);
        texcoords.push(uBack * uMult + uAdd, v);
      }
    }
    for (let x = 0; x < subdivisionsThick; x++) {
      const uBack = (x / (subdivisionsThick - 1) - 0.5) * 2;
      createArc(outerRadius, x, [1, 1, 1], [0, 0, 0], 1, 0);
      createArc(outerRadius, x, [0, 0, 0], [uBack, 0, 0], 0, 0);
      createArc(innerRadius, x, [1, 1, 1], [0, 0, 0], 1, 0);
      createArc(innerRadius, x, [0, 0, 0], [uBack, 0, 0], 0, 1);
    }
    const indices = createAugmentedTypedArray(3, subdivisionsDown * 2 * (2 + subdivisionsThick), Uint16Array);
    function createSurface(leftArcOffset, rightArcOffset) {
      for (let z = 0; z < subdivisionsDown; ++z) {
        indices.push(
          leftArcOffset + z + 0,
          leftArcOffset + z + 1,
          rightArcOffset + z + 0
        );
        indices.push(
          leftArcOffset + z + 1,
          rightArcOffset + z + 1,
          rightArcOffset + z + 0
        );
      }
    }
    const numVerticesDown = subdivisionsDown + 1;
    createSurface(numVerticesDown * 0, numVerticesDown * 4);
    createSurface(numVerticesDown * 5, numVerticesDown * 7);
    createSurface(numVerticesDown * 6, numVerticesDown * 2);
    createSurface(numVerticesDown * 3, numVerticesDown * 1);
    return {
      position: positions,
      normal: normals,
      texcoord: texcoords,
      indices
    };
  }
  function createCylinderVertices(radius, height, radialSubdivisions, verticalSubdivisions, topCap, bottomCap) {
    return createTruncatedConeVertices(
      radius,
      radius,
      height,
      radialSubdivisions,
      verticalSubdivisions,
      topCap,
      bottomCap
    );
  }
  function createTorusVertices(radius, thickness, radialSubdivisions, bodySubdivisions, startAngle, endAngle) {
    if (radialSubdivisions < 3) {
      throw new Error("radialSubdivisions must be 3 or greater");
    }
    if (bodySubdivisions < 3) {
      throw new Error("verticalSubdivisions must be 3 or greater");
    }
    startAngle = startAngle || 0;
    endAngle = endAngle || Math.PI * 2;
    const range = endAngle - startAngle;
    const radialParts = radialSubdivisions + 1;
    const bodyParts = bodySubdivisions + 1;
    const numVertices = radialParts * bodyParts;
    const positions = createAugmentedTypedArray(3, numVertices);
    const normals = createAugmentedTypedArray(3, numVertices);
    const texcoords = createAugmentedTypedArray(2, numVertices);
    const indices = createAugmentedTypedArray(3, radialSubdivisions * bodySubdivisions * 2, Uint16Array);
    for (let slice = 0; slice < bodyParts; ++slice) {
      const v = slice / bodySubdivisions;
      const sliceAngle = v * Math.PI * 2;
      const sliceSin = Math.sin(sliceAngle);
      const ringRadius = radius + sliceSin * thickness;
      const ny = Math.cos(sliceAngle);
      const y = ny * thickness;
      for (let ring = 0; ring < radialParts; ++ring) {
        const u = ring / radialSubdivisions;
        const ringAngle = startAngle + u * range;
        const xSin = Math.sin(ringAngle);
        const zCos = Math.cos(ringAngle);
        const x = xSin * ringRadius;
        const z = zCos * ringRadius;
        const nx = xSin * sliceSin;
        const nz = zCos * sliceSin;
        positions.push(x, y, z);
        normals.push(nx, ny, nz);
        texcoords.push(u, 1 - v);
      }
    }
    for (let slice = 0; slice < bodySubdivisions; ++slice) {
      for (let ring = 0; ring < radialSubdivisions; ++ring) {
        const nextRingIndex = 1 + ring;
        const nextSliceIndex = 1 + slice;
        indices.push(
          radialParts * slice + ring,
          radialParts * nextSliceIndex + ring,
          radialParts * slice + nextRingIndex
        );
        indices.push(
          radialParts * nextSliceIndex + ring,
          radialParts * nextSliceIndex + nextRingIndex,
          radialParts * slice + nextRingIndex
        );
      }
    }
    return {
      position: positions,
      normal: normals,
      texcoord: texcoords,
      indices
    };
  }
  function createDiscVertices(radius, divisions, stacks, innerRadius, stackPower) {
    if (divisions < 3) {
      throw new Error("divisions must be at least 3");
    }
    stacks = stacks ? stacks : 1;
    stackPower = stackPower ? stackPower : 1;
    innerRadius = innerRadius ? innerRadius : 0;
    const numVertices = (divisions + 1) * (stacks + 1);
    const positions = createAugmentedTypedArray(3, numVertices);
    const normals = createAugmentedTypedArray(3, numVertices);
    const texcoords = createAugmentedTypedArray(2, numVertices);
    const indices = createAugmentedTypedArray(3, stacks * divisions * 2, Uint16Array);
    let firstIndex = 0;
    const radiusSpan = radius - innerRadius;
    const pointsPerStack = divisions + 1;
    for (let stack = 0; stack <= stacks; ++stack) {
      const stackRadius = innerRadius + radiusSpan * Math.pow(stack / stacks, stackPower);
      for (let i = 0; i <= divisions; ++i) {
        const theta = 2 * Math.PI * i / divisions;
        const x = stackRadius * Math.cos(theta);
        const z = stackRadius * Math.sin(theta);
        positions.push(x, 0, z);
        normals.push(0, 1, 0);
        texcoords.push(1 - i / divisions, stack / stacks);
        if (stack > 0 && i !== divisions) {
          const a = firstIndex + (i + 1);
          const b = firstIndex + i;
          const c = firstIndex + i - pointsPerStack;
          const d = firstIndex + (i + 1) - pointsPerStack;
          indices.push(a, b, c);
          indices.push(a, c, d);
        }
      }
      firstIndex += divisions + 1;
    }
    return {
      position: positions,
      normal: normals,
      texcoord: texcoords,
      indices
    };
  }
  function randInt(range) {
    return Math.random() * range | 0;
  }
  function makeRandomVertexColors(vertices, options) {
    options = options || {};
    const numElements = vertices.position.numElements;
    const vColors = createAugmentedTypedArray(4, numElements, Uint8Array);
    const rand2 = options.rand || function(ndx, channel) {
      return channel < 3 ? randInt(256) : 255;
    };
    vertices.color = vColors;
    if (vertices.indices) {
      for (let ii = 0; ii < numElements; ++ii) {
        vColors.push(rand2(ii, 0), rand2(ii, 1), rand2(ii, 2), rand2(ii, 3));
      }
    } else {
      const numVertsPerColor = options.vertsPerColor || 3;
      const numSets = numElements / numVertsPerColor;
      for (let ii = 0; ii < numSets; ++ii) {
        const color = [rand2(ii, 0), rand2(ii, 1), rand2(ii, 2), rand2(ii, 3)];
        for (let jj = 0; jj < numVertsPerColor; ++jj) {
          vColors.push(color);
        }
      }
    }
    return vertices;
  }
  function createBufferFunc(fn) {
    return function(gl3) {
      const arrays = fn.apply(this, Array.prototype.slice.call(arguments, 1));
      return createBuffersFromArrays(gl3, arrays);
    };
  }
  function createBufferInfoFunc(fn) {
    return function(gl3) {
      const arrays = fn.apply(null, Array.prototype.slice.call(arguments, 1));
      return createBufferInfoFromArrays(gl3, arrays);
    };
  }
  var arraySpecPropertyNames = [
    "numComponents",
    "size",
    "type",
    "normalize",
    "stride",
    "offset",
    "attrib",
    "name",
    "attribName"
  ];
  function copyElements(src, dst, dstNdx, offset) {
    offset = offset || 0;
    const length2 = src.length;
    for (let ii = 0; ii < length2; ++ii) {
      dst[dstNdx + ii] = src[ii] + offset;
    }
  }
  function createArrayOfSameType(srcArray, length2) {
    const arraySrc = getArray(srcArray);
    const newArray = new arraySrc.constructor(length2);
    let newArraySpec = newArray;
    if (arraySrc.numComponents && arraySrc.numElements) {
      augmentTypedArray(newArray, arraySrc.numComponents);
    }
    if (srcArray.data) {
      newArraySpec = {
        data: newArray
      };
      copyNamedProperties(arraySpecPropertyNames, srcArray, newArraySpec);
    }
    return newArraySpec;
  }
  function concatVertices(arrayOfArrays) {
    const names = {};
    let baseName;
    for (let ii = 0; ii < arrayOfArrays.length; ++ii) {
      const arrays = arrayOfArrays[ii];
      Object.keys(arrays).forEach(function(name) {
        if (!names[name]) {
          names[name] = [];
        }
        if (!baseName && name !== "indices") {
          baseName = name;
        }
        const arrayInfo = arrays[name];
        const numComponents = getNumComponents(arrayInfo, name);
        const array = getArray(arrayInfo);
        const numElements = array.length / numComponents;
        names[name].push(numElements);
      });
    }
    function getLengthOfCombinedArrays(name) {
      let length2 = 0;
      let arraySpec;
      for (let ii = 0; ii < arrayOfArrays.length; ++ii) {
        const arrays = arrayOfArrays[ii];
        const arrayInfo = arrays[name];
        const array = getArray(arrayInfo);
        length2 += array.length;
        if (!arraySpec || arrayInfo.data) {
          arraySpec = arrayInfo;
        }
      }
      return {
        length: length2,
        spec: arraySpec
      };
    }
    function copyArraysToNewArray(name, base2, newArray) {
      let baseIndex = 0;
      let offset = 0;
      for (let ii = 0; ii < arrayOfArrays.length; ++ii) {
        const arrays = arrayOfArrays[ii];
        const arrayInfo = arrays[name];
        const array = getArray(arrayInfo);
        if (name === "indices") {
          copyElements(array, newArray, offset, baseIndex);
          baseIndex += base2[ii];
        } else {
          copyElements(array, newArray, offset);
        }
        offset += array.length;
      }
    }
    const base = names[baseName];
    const newArrays = {};
    Object.keys(names).forEach(function(name) {
      const info = getLengthOfCombinedArrays(name);
      const newArraySpec = createArrayOfSameType(info.spec, info.length);
      copyArraysToNewArray(name, base, getArray(newArraySpec));
      newArrays[name] = newArraySpec;
    });
    return newArrays;
  }
  function duplicateVertices(arrays) {
    const newArrays = {};
    Object.keys(arrays).forEach(function(name) {
      const arraySpec = arrays[name];
      const srcArray = getArray(arraySpec);
      const newArraySpec = createArrayOfSameType(arraySpec, srcArray.length);
      copyElements(srcArray, getArray(newArraySpec), 0);
      newArrays[name] = newArraySpec;
    });
    return newArrays;
  }
  var create3DFBufferInfo = createBufferInfoFunc(create3DFVertices);
  var create3DFBuffers = createBufferFunc(create3DFVertices);
  var createCubeBufferInfo = createBufferInfoFunc(createCubeVertices);
  var createCubeBuffers = createBufferFunc(createCubeVertices);
  var createPlaneBufferInfo = createBufferInfoFunc(createPlaneVertices);
  var createPlaneBuffers = createBufferFunc(createPlaneVertices);
  var createSphereBufferInfo = createBufferInfoFunc(createSphereVertices);
  var createSphereBuffers = createBufferFunc(createSphereVertices);
  var createTruncatedConeBufferInfo = createBufferInfoFunc(createTruncatedConeVertices);
  var createTruncatedConeBuffers = createBufferFunc(createTruncatedConeVertices);
  var createXYQuadBufferInfo = createBufferInfoFunc(createXYQuadVertices);
  var createXYQuadBuffers = createBufferFunc(createXYQuadVertices);
  var createCrescentBufferInfo = createBufferInfoFunc(createCrescentVertices);
  var createCrescentBuffers = createBufferFunc(createCrescentVertices);
  var createCylinderBufferInfo = createBufferInfoFunc(createCylinderVertices);
  var createCylinderBuffers = createBufferFunc(createCylinderVertices);
  var createTorusBufferInfo = createBufferInfoFunc(createTorusVertices);
  var createTorusBuffers = createBufferFunc(createTorusVertices);
  var createDiscBufferInfo = createBufferInfoFunc(createDiscVertices);
  var createDiscBuffers = createBufferFunc(createDiscVertices);
  var createCresentBufferInfo = createCrescentBufferInfo;
  var createCresentBuffers = createCrescentBuffers;
  var createCresentVertices = createCrescentVertices;
  var primitives = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    create3DFBufferInfo,
    create3DFBuffers,
    create3DFVertices,
    createAugmentedTypedArray,
    createCubeBufferInfo,
    createCubeBuffers,
    createCubeVertices,
    createPlaneBufferInfo,
    createPlaneBuffers,
    createPlaneVertices,
    createSphereBufferInfo,
    createSphereBuffers,
    createSphereVertices,
    createTruncatedConeBufferInfo,
    createTruncatedConeBuffers,
    createTruncatedConeVertices,
    createXYQuadBufferInfo,
    createXYQuadBuffers,
    createXYQuadVertices,
    createCresentBufferInfo,
    createCresentBuffers,
    createCresentVertices,
    createCrescentBufferInfo,
    createCrescentBuffers,
    createCrescentVertices,
    createCylinderBufferInfo,
    createCylinderBuffers,
    createCylinderVertices,
    createTorusBufferInfo,
    createTorusBuffers,
    createTorusVertices,
    createDiscBufferInfo,
    createDiscBuffers,
    createDiscVertices,
    deindexVertices,
    flattenNormals,
    makeRandomVertexColors,
    reorientDirections,
    reorientNormals,
    reorientPositions,
    reorientVertices,
    concatVertices,
    duplicateVertices
  });
  function isWebGL2(gl3) {
    return !!gl3.texStorage2D;
  }
  var glEnumToString = /* @__PURE__ */ (function() {
    const haveEnumsForType = {};
    const enums = {};
    function addEnums(gl3) {
      const type = gl3.constructor.name;
      if (!haveEnumsForType[type]) {
        for (const key in gl3) {
          if (typeof gl3[key] === "number") {
            const existing = enums[gl3[key]];
            enums[gl3[key]] = existing ? `${existing} | ${key}` : key;
          }
        }
        haveEnumsForType[type] = true;
      }
    }
    return function glEnumToString2(gl3, value) {
      addEnums(gl3);
      return enums[value] || (typeof value === "number" ? `0x${value.toString(16)}` : value);
    };
  })();
  var gl = void 0;
  var defaults$1 = {
    textureColor: new Uint8Array([128, 192, 255, 255]),
    textureOptions: {},
    crossOrigin: void 0
  };
  var isArrayBuffer2 = isArrayBuffer$1;
  var getShared2DContext = /* @__PURE__ */ (function() {
    let s_ctx;
    return function getShared2DContext2() {
      s_ctx = s_ctx || (typeof document !== "undefined" && document.createElement ? document.createElement("canvas").getContext("2d") : null);
      return s_ctx;
    };
  })();
  var ALPHA = 6406;
  var RGB = 6407;
  var RGBA$1 = 6408;
  var LUMINANCE = 6409;
  var LUMINANCE_ALPHA = 6410;
  var DEPTH_COMPONENT$1 = 6402;
  var DEPTH_STENCIL$1 = 34041;
  var CLAMP_TO_EDGE$1 = 33071;
  var NEAREST = 9728;
  var LINEAR$1 = 9729;
  var NEAREST_MIPMAP_LINEAR = 9986;
  var TEXTURE_2D$2 = 3553;
  var TEXTURE_CUBE_MAP$1 = 34067;
  var TEXTURE_3D$1 = 32879;
  var TEXTURE_2D_ARRAY$1 = 35866;
  var TEXTURE_CUBE_MAP_POSITIVE_X = 34069;
  var TEXTURE_CUBE_MAP_NEGATIVE_X = 34070;
  var TEXTURE_CUBE_MAP_POSITIVE_Y = 34071;
  var TEXTURE_CUBE_MAP_NEGATIVE_Y = 34072;
  var TEXTURE_CUBE_MAP_POSITIVE_Z = 34073;
  var TEXTURE_CUBE_MAP_NEGATIVE_Z = 34074;
  var TEXTURE_MIN_FILTER = 10241;
  var TEXTURE_MAG_FILTER = 10240;
  var TEXTURE_WRAP_S = 10242;
  var TEXTURE_WRAP_T = 10243;
  var TEXTURE_WRAP_R = 32882;
  var TEXTURE_MIN_LOD = 33082;
  var TEXTURE_MAX_LOD = 33083;
  var TEXTURE_BASE_LEVEL = 33084;
  var TEXTURE_MAX_LEVEL = 33085;
  var TEXTURE_COMPARE_MODE = 34892;
  var TEXTURE_COMPARE_FUNC = 34893;
  var UNPACK_ALIGNMENT = 3317;
  var UNPACK_ROW_LENGTH = 3314;
  var UNPACK_IMAGE_HEIGHT = 32878;
  var UNPACK_SKIP_PIXELS = 3316;
  var UNPACK_SKIP_ROWS = 3315;
  var UNPACK_SKIP_IMAGES = 32877;
  var UNPACK_COLORSPACE_CONVERSION_WEBGL = 37443;
  var UNPACK_PREMULTIPLY_ALPHA_WEBGL = 37441;
  var UNPACK_FLIP_Y_WEBGL = 37440;
  var R8 = 33321;
  var R8_SNORM = 36756;
  var R16F = 33325;
  var R32F = 33326;
  var R8UI = 33330;
  var R8I = 33329;
  var RG16UI = 33338;
  var RG16I = 33337;
  var RG32UI = 33340;
  var RG32I = 33339;
  var RG8 = 33323;
  var RG8_SNORM = 36757;
  var RG16F = 33327;
  var RG32F = 33328;
  var RG8UI = 33336;
  var RG8I = 33335;
  var R16UI = 33332;
  var R16I = 33331;
  var R32UI = 33334;
  var R32I = 33333;
  var RGB8 = 32849;
  var SRGB8 = 35905;
  var RGB565$1 = 36194;
  var RGB8_SNORM = 36758;
  var R11F_G11F_B10F = 35898;
  var RGB9_E5 = 35901;
  var RGB16F = 34843;
  var RGB32F = 34837;
  var RGB8UI = 36221;
  var RGB8I = 36239;
  var RGB16UI = 36215;
  var RGB16I = 36233;
  var RGB32UI = 36209;
  var RGB32I = 36227;
  var RGBA8 = 32856;
  var SRGB8_ALPHA8 = 35907;
  var RGBA8_SNORM = 36759;
  var RGB5_A1$1 = 32855;
  var RGBA4$1 = 32854;
  var RGB10_A2 = 32857;
  var RGBA16F = 34842;
  var RGBA32F = 34836;
  var RGBA8UI = 36220;
  var RGBA8I = 36238;
  var RGB10_A2UI = 36975;
  var RGBA16UI = 36214;
  var RGBA16I = 36232;
  var RGBA32I = 36226;
  var RGBA32UI = 36208;
  var DEPTH_COMPONENT16$1 = 33189;
  var DEPTH_COMPONENT24$1 = 33190;
  var DEPTH_COMPONENT32F$1 = 36012;
  var DEPTH32F_STENCIL8$1 = 36013;
  var DEPTH24_STENCIL8$1 = 35056;
  var BYTE = 5120;
  var UNSIGNED_BYTE$1 = 5121;
  var SHORT = 5122;
  var UNSIGNED_SHORT$1 = 5123;
  var INT$1 = 5124;
  var UNSIGNED_INT$1 = 5125;
  var FLOAT$1 = 5126;
  var UNSIGNED_SHORT_4_4_4_4 = 32819;
  var UNSIGNED_SHORT_5_5_5_1 = 32820;
  var UNSIGNED_SHORT_5_6_5 = 33635;
  var HALF_FLOAT = 5131;
  var HALF_FLOAT_OES = 36193;
  var UNSIGNED_INT_2_10_10_10_REV = 33640;
  var UNSIGNED_INT_10F_11F_11F_REV = 35899;
  var UNSIGNED_INT_5_9_9_9_REV = 35902;
  var FLOAT_32_UNSIGNED_INT_24_8_REV = 36269;
  var UNSIGNED_INT_24_8 = 34042;
  var RG = 33319;
  var RG_INTEGER = 33320;
  var RED = 6403;
  var RED_INTEGER = 36244;
  var RGB_INTEGER = 36248;
  var RGBA_INTEGER = 36249;
  var COMPRESSED_RGB_S3TC_DXT1_EXT = 33776;
  var COMPRESSED_RGBA_S3TC_DXT1_EXT = 33777;
  var COMPRESSED_RGBA_S3TC_DXT3_EXT = 33778;
  var COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779;
  var COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916;
  var COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917;
  var COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918;
  var COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919;
  var COMPRESSED_RGB_ETC1_WEBGL = 36196;
  var COMPRESSED_R11_EAC = 37488;
  var COMPRESSED_SIGNED_R11_EAC = 37489;
  var COMPRESSED_RG11_EAC = 37490;
  var COMPRESSED_SIGNED_RG11_EAC = 37491;
  var COMPRESSED_RGB8_ETC2 = 37492;
  var COMPRESSED_SRGB8_ETC2 = 37493;
  var COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494;
  var COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495;
  var COMPRESSED_RGBA8_ETC2_EAC = 37496;
  var COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497;
  var COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840;
  var COMPRESSED_RGB_PVRTC_2BPPV1_IMG = 35841;
  var COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842;
  var COMPRESSED_RGBA_PVRTC_2BPPV1_IMG = 35843;
  var COMPRESSED_RGBA_ASTC_4x4_KHR = 37808;
  var COMPRESSED_RGBA_ASTC_5x4_KHR = 37809;
  var COMPRESSED_RGBA_ASTC_5x5_KHR = 37810;
  var COMPRESSED_RGBA_ASTC_6x5_KHR = 37811;
  var COMPRESSED_RGBA_ASTC_6x6_KHR = 37812;
  var COMPRESSED_RGBA_ASTC_8x5_KHR = 37813;
  var COMPRESSED_RGBA_ASTC_8x6_KHR = 37814;
  var COMPRESSED_RGBA_ASTC_8x8_KHR = 37815;
  var COMPRESSED_RGBA_ASTC_10x5_KHR = 37816;
  var COMPRESSED_RGBA_ASTC_10x6_KHR = 37817;
  var COMPRESSED_RGBA_ASTC_10x8_KHR = 37818;
  var COMPRESSED_RGBA_ASTC_10x10_KHR = 37819;
  var COMPRESSED_RGBA_ASTC_12x10_KHR = 37820;
  var COMPRESSED_RGBA_ASTC_12x12_KHR = 37821;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852;
  var COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853;
  var COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492;
  var COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = 36493;
  var COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT = 36494;
  var COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT = 36495;
  var COMPRESSED_RED_RGTC1_EXT = 36283;
  var COMPRESSED_SIGNED_RED_RGTC1_EXT = 36284;
  var COMPRESSED_RED_GREEN_RGTC2_EXT = 36285;
  var COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT = 36286;
  var formatInfo = {};
  {
    const f = formatInfo;
    f[ALPHA] = { numColorComponents: 1 };
    f[LUMINANCE] = { numColorComponents: 1 };
    f[LUMINANCE_ALPHA] = { numColorComponents: 2 };
    f[RGB] = { numColorComponents: 3 };
    f[RGBA$1] = { numColorComponents: 4 };
    f[RED] = { numColorComponents: 1 };
    f[RED_INTEGER] = { numColorComponents: 1 };
    f[RG] = { numColorComponents: 2 };
    f[RG_INTEGER] = { numColorComponents: 2 };
    f[RGB] = { numColorComponents: 3 };
    f[RGB_INTEGER] = { numColorComponents: 3 };
    f[RGBA$1] = { numColorComponents: 4 };
    f[RGBA_INTEGER] = { numColorComponents: 4 };
    f[DEPTH_COMPONENT$1] = { numColorComponents: 1 };
    f[DEPTH_STENCIL$1] = { numColorComponents: 2 };
  }
  var s_textureInternalFormatInfo;
  function getTextureInternalFormatInfo(internalFormat) {
    if (!s_textureInternalFormatInfo) {
      const t = {};
      t[ALPHA] = { textureFormat: ALPHA, colorRenderable: true, textureFilterable: true, bytesPerElement: [1, 2, 2, 4], type: [UNSIGNED_BYTE$1, HALF_FLOAT, HALF_FLOAT_OES, FLOAT$1] };
      t[LUMINANCE] = { textureFormat: LUMINANCE, colorRenderable: true, textureFilterable: true, bytesPerElement: [1, 2, 2, 4], type: [UNSIGNED_BYTE$1, HALF_FLOAT, HALF_FLOAT_OES, FLOAT$1] };
      t[LUMINANCE_ALPHA] = { textureFormat: LUMINANCE_ALPHA, colorRenderable: true, textureFilterable: true, bytesPerElement: [2, 4, 4, 8], type: [UNSIGNED_BYTE$1, HALF_FLOAT, HALF_FLOAT_OES, FLOAT$1] };
      t[RGB] = { textureFormat: RGB, colorRenderable: true, textureFilterable: true, bytesPerElement: [3, 6, 6, 12, 2], type: [UNSIGNED_BYTE$1, HALF_FLOAT, HALF_FLOAT_OES, FLOAT$1, UNSIGNED_SHORT_5_6_5] };
      t[RGBA$1] = { textureFormat: RGBA$1, colorRenderable: true, textureFilterable: true, bytesPerElement: [4, 8, 8, 16, 2, 2], type: [UNSIGNED_BYTE$1, HALF_FLOAT, HALF_FLOAT_OES, FLOAT$1, UNSIGNED_SHORT_4_4_4_4, UNSIGNED_SHORT_5_5_5_1] };
      t[DEPTH_COMPONENT$1] = { textureFormat: DEPTH_COMPONENT$1, colorRenderable: true, textureFilterable: false, bytesPerElement: [2, 4], type: [UNSIGNED_INT$1, UNSIGNED_SHORT$1] };
      t[R8] = { textureFormat: RED, colorRenderable: true, textureFilterable: true, bytesPerElement: [1], type: [UNSIGNED_BYTE$1] };
      t[R8_SNORM] = { textureFormat: RED, colorRenderable: false, textureFilterable: true, bytesPerElement: [1], type: [BYTE] };
      t[R16F] = { textureFormat: RED, colorRenderable: false, textureFilterable: true, bytesPerElement: [4, 2], type: [FLOAT$1, HALF_FLOAT] };
      t[R32F] = { textureFormat: RED, colorRenderable: false, textureFilterable: false, bytesPerElement: [4], type: [FLOAT$1] };
      t[R8UI] = { textureFormat: RED_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [1], type: [UNSIGNED_BYTE$1] };
      t[R8I] = { textureFormat: RED_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [1], type: [BYTE] };
      t[R16UI] = { textureFormat: RED_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [2], type: [UNSIGNED_SHORT$1] };
      t[R16I] = { textureFormat: RED_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [2], type: [SHORT] };
      t[R32UI] = { textureFormat: RED_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [UNSIGNED_INT$1] };
      t[R32I] = { textureFormat: RED_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [INT$1] };
      t[RG8] = { textureFormat: RG, colorRenderable: true, textureFilterable: true, bytesPerElement: [2], type: [UNSIGNED_BYTE$1] };
      t[RG8_SNORM] = { textureFormat: RG, colorRenderable: false, textureFilterable: true, bytesPerElement: [2], type: [BYTE] };
      t[RG16F] = { textureFormat: RG, colorRenderable: false, textureFilterable: true, bytesPerElement: [8, 4], type: [FLOAT$1, HALF_FLOAT] };
      t[RG32F] = { textureFormat: RG, colorRenderable: false, textureFilterable: false, bytesPerElement: [8], type: [FLOAT$1] };
      t[RG8UI] = { textureFormat: RG_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [2], type: [UNSIGNED_BYTE$1] };
      t[RG8I] = { textureFormat: RG_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [2], type: [BYTE] };
      t[RG16UI] = { textureFormat: RG_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [UNSIGNED_SHORT$1] };
      t[RG16I] = { textureFormat: RG_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [SHORT] };
      t[RG32UI] = { textureFormat: RG_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [8], type: [UNSIGNED_INT$1] };
      t[RG32I] = { textureFormat: RG_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [8], type: [INT$1] };
      t[RGB8] = { textureFormat: RGB, colorRenderable: true, textureFilterable: true, bytesPerElement: [3], type: [UNSIGNED_BYTE$1] };
      t[SRGB8] = { textureFormat: RGB, colorRenderable: false, textureFilterable: true, bytesPerElement: [3], type: [UNSIGNED_BYTE$1] };
      t[RGB565$1] = { textureFormat: RGB, colorRenderable: true, textureFilterable: true, bytesPerElement: [3, 2], type: [UNSIGNED_BYTE$1, UNSIGNED_SHORT_5_6_5] };
      t[RGB8_SNORM] = { textureFormat: RGB, colorRenderable: false, textureFilterable: true, bytesPerElement: [3], type: [BYTE] };
      t[R11F_G11F_B10F] = { textureFormat: RGB, colorRenderable: false, textureFilterable: true, bytesPerElement: [12, 6, 4], type: [FLOAT$1, HALF_FLOAT, UNSIGNED_INT_10F_11F_11F_REV] };
      t[RGB9_E5] = { textureFormat: RGB, colorRenderable: false, textureFilterable: true, bytesPerElement: [12, 6, 4], type: [FLOAT$1, HALF_FLOAT, UNSIGNED_INT_5_9_9_9_REV] };
      t[RGB16F] = { textureFormat: RGB, colorRenderable: false, textureFilterable: true, bytesPerElement: [12, 6], type: [FLOAT$1, HALF_FLOAT] };
      t[RGB32F] = { textureFormat: RGB, colorRenderable: false, textureFilterable: false, bytesPerElement: [12], type: [FLOAT$1] };
      t[RGB8UI] = { textureFormat: RGB_INTEGER, colorRenderable: false, textureFilterable: false, bytesPerElement: [3], type: [UNSIGNED_BYTE$1] };
      t[RGB8I] = { textureFormat: RGB_INTEGER, colorRenderable: false, textureFilterable: false, bytesPerElement: [3], type: [BYTE] };
      t[RGB16UI] = { textureFormat: RGB_INTEGER, colorRenderable: false, textureFilterable: false, bytesPerElement: [6], type: [UNSIGNED_SHORT$1] };
      t[RGB16I] = { textureFormat: RGB_INTEGER, colorRenderable: false, textureFilterable: false, bytesPerElement: [6], type: [SHORT] };
      t[RGB32UI] = { textureFormat: RGB_INTEGER, colorRenderable: false, textureFilterable: false, bytesPerElement: [12], type: [UNSIGNED_INT$1] };
      t[RGB32I] = { textureFormat: RGB_INTEGER, colorRenderable: false, textureFilterable: false, bytesPerElement: [12], type: [INT$1] };
      t[RGBA8] = { textureFormat: RGBA$1, colorRenderable: true, textureFilterable: true, bytesPerElement: [4], type: [UNSIGNED_BYTE$1] };
      t[SRGB8_ALPHA8] = { textureFormat: RGBA$1, colorRenderable: true, textureFilterable: true, bytesPerElement: [4], type: [UNSIGNED_BYTE$1] };
      t[RGBA8_SNORM] = { textureFormat: RGBA$1, colorRenderable: false, textureFilterable: true, bytesPerElement: [4], type: [BYTE] };
      t[RGB5_A1$1] = { textureFormat: RGBA$1, colorRenderable: true, textureFilterable: true, bytesPerElement: [4, 2, 4], type: [UNSIGNED_BYTE$1, UNSIGNED_SHORT_5_5_5_1, UNSIGNED_INT_2_10_10_10_REV] };
      t[RGBA4$1] = { textureFormat: RGBA$1, colorRenderable: true, textureFilterable: true, bytesPerElement: [4, 2], type: [UNSIGNED_BYTE$1, UNSIGNED_SHORT_4_4_4_4] };
      t[RGB10_A2] = { textureFormat: RGBA$1, colorRenderable: true, textureFilterable: true, bytesPerElement: [4], type: [UNSIGNED_INT_2_10_10_10_REV] };
      t[RGBA16F] = { textureFormat: RGBA$1, colorRenderable: false, textureFilterable: true, bytesPerElement: [16, 8], type: [FLOAT$1, HALF_FLOAT] };
      t[RGBA32F] = { textureFormat: RGBA$1, colorRenderable: false, textureFilterable: false, bytesPerElement: [16], type: [FLOAT$1] };
      t[RGBA8UI] = { textureFormat: RGBA_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [UNSIGNED_BYTE$1] };
      t[RGBA8I] = { textureFormat: RGBA_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [BYTE] };
      t[RGB10_A2UI] = { textureFormat: RGBA_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [UNSIGNED_INT_2_10_10_10_REV] };
      t[RGBA16UI] = { textureFormat: RGBA_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [8], type: [UNSIGNED_SHORT$1] };
      t[RGBA16I] = { textureFormat: RGBA_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [8], type: [SHORT] };
      t[RGBA32I] = { textureFormat: RGBA_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [16], type: [INT$1] };
      t[RGBA32UI] = { textureFormat: RGBA_INTEGER, colorRenderable: true, textureFilterable: false, bytesPerElement: [16], type: [UNSIGNED_INT$1] };
      t[DEPTH_COMPONENT16$1] = { textureFormat: DEPTH_COMPONENT$1, colorRenderable: true, textureFilterable: false, bytesPerElement: [2, 4], type: [UNSIGNED_SHORT$1, UNSIGNED_INT$1] };
      t[DEPTH_COMPONENT24$1] = { textureFormat: DEPTH_COMPONENT$1, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [UNSIGNED_INT$1] };
      t[DEPTH_COMPONENT32F$1] = { textureFormat: DEPTH_COMPONENT$1, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [FLOAT$1] };
      t[DEPTH24_STENCIL8$1] = { textureFormat: DEPTH_STENCIL$1, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [UNSIGNED_INT_24_8] };
      t[DEPTH32F_STENCIL8$1] = { textureFormat: DEPTH_STENCIL$1, colorRenderable: true, textureFilterable: false, bytesPerElement: [4], type: [FLOAT_32_UNSIGNED_INT_24_8_REV] };
      Object.keys(t).forEach(function(internalFormat2) {
        const info2 = t[internalFormat2];
        info2.bytesPerElementMap = {};
        info2.bytesPerElement.forEach(function(bytesPerElement, ndx) {
          const type = info2.type[ndx];
          info2.bytesPerElementMap[type] = bytesPerElement;
        });
      });
      const block8_4_4 = { bytes: 8, width: 4, height: 4 };
      const block16_4_4 = { bytes: 16, width: 4, height: 4 };
      t[COMPRESSED_RGB_S3TC_DXT1_EXT] = { textureFormat: COMPRESSED_RGB_S3TC_DXT1_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_RGBA_S3TC_DXT1_EXT] = { textureFormat: COMPRESSED_RGBA_S3TC_DXT1_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_RGBA_S3TC_DXT3_EXT] = { textureFormat: COMPRESSED_RGBA_S3TC_DXT3_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_RGBA_S3TC_DXT5_EXT] = { textureFormat: COMPRESSED_RGBA_S3TC_DXT5_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_SRGB_S3TC_DXT1_EXT] = { textureFormat: COMPRESSED_SRGB_S3TC_DXT1_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT] = { textureFormat: COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT] = { textureFormat: COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT] = { textureFormat: COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_RGB_ETC1_WEBGL] = { textureFormat: COMPRESSED_RGB_ETC1_WEBGL, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_R11_EAC] = { textureFormat: COMPRESSED_R11_EAC, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_SIGNED_R11_EAC] = { textureFormat: COMPRESSED_SIGNED_R11_EAC, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_RG11_EAC] = { textureFormat: COMPRESSED_RG11_EAC, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_SIGNED_RG11_EAC] = { textureFormat: COMPRESSED_SIGNED_RG11_EAC, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_RGB8_ETC2] = { textureFormat: COMPRESSED_RGB8_ETC2, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_SRGB8_ETC2] = { textureFormat: COMPRESSED_SRGB8_ETC2, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2] = { textureFormat: COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2] = { textureFormat: COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_RGBA8_ETC2_EAC] = { textureFormat: COMPRESSED_RGBA8_ETC2_EAC, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_SRGB8_ALPHA8_ETC2_EAC] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ETC2_EAC, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_RGB_PVRTC_4BPPV1_IMG] = { textureFormat: COMPRESSED_RGB_PVRTC_4BPPV1_IMG, colorRenderable: false, textureFilterable: true, block: { bytes: 32, width: 8, height: 8 } };
      t[COMPRESSED_RGB_PVRTC_2BPPV1_IMG] = { textureFormat: COMPRESSED_RGB_PVRTC_2BPPV1_IMG, colorRenderable: false, textureFilterable: true, block: { bytes: 32, width: 16, height: 8 } };
      t[COMPRESSED_RGBA_PVRTC_4BPPV1_IMG] = { textureFormat: COMPRESSED_RGBA_PVRTC_4BPPV1_IMG, colorRenderable: false, textureFilterable: true, block: { bytes: 32, width: 8, height: 8 } };
      t[COMPRESSED_RGBA_PVRTC_2BPPV1_IMG] = { textureFormat: COMPRESSED_RGBA_PVRTC_2BPPV1_IMG, colorRenderable: false, textureFilterable: true, block: { bytes: 32, width: 16, height: 8 } };
      t[COMPRESSED_RGBA_ASTC_4x4_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_4x4_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 4, height: 4 } };
      t[COMPRESSED_RGBA_ASTC_5x4_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_5x4_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 5, height: 4 } };
      t[COMPRESSED_RGBA_ASTC_5x5_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_5x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 5, height: 5 } };
      t[COMPRESSED_RGBA_ASTC_6x5_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_6x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 6, height: 5 } };
      t[COMPRESSED_RGBA_ASTC_6x6_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_6x6_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 6, height: 6 } };
      t[COMPRESSED_RGBA_ASTC_8x5_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_8x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 8, height: 5 } };
      t[COMPRESSED_RGBA_ASTC_8x6_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_8x6_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 8, height: 6 } };
      t[COMPRESSED_RGBA_ASTC_8x8_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_8x8_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 8, height: 8 } };
      t[COMPRESSED_RGBA_ASTC_10x5_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_10x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 5 } };
      t[COMPRESSED_RGBA_ASTC_10x6_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_10x6_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 6 } };
      t[COMPRESSED_RGBA_ASTC_10x8_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_10x8_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 8 } };
      t[COMPRESSED_RGBA_ASTC_10x10_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_10x10_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 10 } };
      t[COMPRESSED_RGBA_ASTC_12x10_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_12x10_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 12, height: 10 } };
      t[COMPRESSED_RGBA_ASTC_12x12_KHR] = { textureFormat: COMPRESSED_RGBA_ASTC_12x12_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 12, height: 12 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 4, height: 4 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 5, height: 4 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 5, height: 5 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 6, height: 5 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 6, height: 6 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 8, height: 5 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 8, height: 6 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 8, height: 8 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 5 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 6 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 8 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 10, height: 10 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 12, height: 10 } };
      t[COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR] = { textureFormat: COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR, colorRenderable: false, textureFilterable: true, block: { bytes: 16, width: 12, height: 12 } };
      t[COMPRESSED_RGBA_BPTC_UNORM_EXT] = { textureFormat: COMPRESSED_RGBA_BPTC_UNORM_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT] = { textureFormat: COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT] = { textureFormat: COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT] = { textureFormat: COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT, colorRenderable: false, textureFilterable: true, block: block16_4_4 };
      t[COMPRESSED_RED_RGTC1_EXT] = { textureFormat: COMPRESSED_RED_RGTC1_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_SIGNED_RED_RGTC1_EXT] = { textureFormat: COMPRESSED_SIGNED_RED_RGTC1_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_RED_GREEN_RGTC2_EXT] = { textureFormat: COMPRESSED_RED_GREEN_RGTC2_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      t[COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT] = { textureFormat: COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT, colorRenderable: false, textureFilterable: true, block: block8_4_4 };
      s_textureInternalFormatInfo = t;
    }
    const info = s_textureInternalFormatInfo[internalFormat];
    if (!info) {
      throw new Error("unknown internal format");
    }
    return info;
  }
  function getBytesPerElementForInternalFormat(internalFormat, type) {
    const info = getTextureInternalFormatInfo(internalFormat);
    const bytesPerElement = info.bytesPerElementMap[type];
    if (bytesPerElement === void 0) {
      throw new Error("type not supported for internal format");
    }
    return bytesPerElement;
  }
  function getFormatAndTypeForInternalFormat(internalFormat) {
    const info = getTextureInternalFormatInfo(internalFormat);
    if (!info) {
      throw new Error("unknown internal format");
    }
    return {
      format: info.textureFormat,
      type: info.type?.[0] ?? UNSIGNED_BYTE$1
    };
  }
  function isCompressedInternalFormat(internalFormat) {
    const info = getTextureInternalFormatInfo(internalFormat);
    return !!info.block;
  }
  function getBlockInfoForInternalFormat(internalFormat, type) {
    const info = getTextureInternalFormatInfo(internalFormat);
    if (info.block) {
      return { blockWidth: info.block.width, blockHeight: info.block.height, bytesPerBlock: info.block.bytes };
    }
    const bytesPerBlock = getBytesPerElementForInternalFormat(internalFormat, type);
    return { blockWidth: 1, blockHeight: 1, bytesPerBlock };
  }
  function isPowerOf2(value) {
    return (value & value - 1) === 0;
  }
  function canGenerateMipmap(gl3, width, height, internalFormat) {
    if (!isWebGL2(gl3)) {
      return isPowerOf2(width) && isPowerOf2(height);
    }
    const info = getTextureInternalFormatInfo(internalFormat);
    return info.colorRenderable && info.textureFilterable;
  }
  function canFilter(internalFormat) {
    const info = getTextureInternalFormatInfo(internalFormat);
    return info.textureFilterable;
  }
  function getTextureTypeForArrayType(gl3, src, defaultType) {
    if (isArrayBuffer2(src)) {
      return getGLTypeForTypedArray(src);
    }
    return defaultType || UNSIGNED_BYTE$1;
  }
  function guessDimensions(gl3, target, width, height, numElements) {
    if (numElements % 1 !== 0) {
      throw new Error("can't guess dimensions");
    }
    if (!width && !height) {
      const size2 = Math.sqrt(numElements / (target === TEXTURE_CUBE_MAP$1 ? 6 : 1));
      if (size2 % 1 === 0) {
        width = size2;
        height = size2;
      } else {
        width = numElements;
        height = 1;
      }
    } else if (!height) {
      height = numElements / width;
      if (height % 1) {
        throw new Error("can't guess dimensions");
      }
    } else if (!width) {
      width = numElements / height;
      if (width % 1) {
        throw new Error("can't guess dimensions");
      }
    }
    return {
      width,
      height
    };
  }
  function setDefaultTextureColor(color) {
    defaults$1.textureColor = new Uint8Array([color[0] * 255, color[1] * 255, color[2] * 255, color[3] * 255]);
  }
  function setDefaults$1(newDefaults) {
    copyExistingProperties(newDefaults, defaults$1);
    if (newDefaults.textureColor) {
      setDefaultTextureColor(newDefaults.textureColor);
    }
  }
  function scopedSetPackState(gl3, options, fn) {
    let colorspaceConversion;
    let premultiplyAlpha;
    let flipY;
    if (options.colorspaceConversion !== void 0) {
      colorspaceConversion = gl3.getParameter(UNPACK_COLORSPACE_CONVERSION_WEBGL);
      gl3.pixelStorei(UNPACK_COLORSPACE_CONVERSION_WEBGL, options.colorspaceConversion);
    }
    if (options.premultiplyAlpha !== void 0) {
      premultiplyAlpha = gl3.getParameter(UNPACK_PREMULTIPLY_ALPHA_WEBGL);
      gl3.pixelStorei(UNPACK_PREMULTIPLY_ALPHA_WEBGL, options.premultiplyAlpha);
    }
    if (options.flipY !== void 0) {
      flipY = gl3.getParameter(UNPACK_FLIP_Y_WEBGL);
      gl3.pixelStorei(UNPACK_FLIP_Y_WEBGL, options.flipY);
    }
    fn();
    if (colorspaceConversion !== void 0) {
      gl3.pixelStorei(UNPACK_COLORSPACE_CONVERSION_WEBGL, colorspaceConversion);
    }
    if (premultiplyAlpha !== void 0) {
      gl3.pixelStorei(UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiplyAlpha);
    }
    if (flipY !== void 0) {
      gl3.pixelStorei(UNPACK_FLIP_Y_WEBGL, flipY);
    }
  }
  function getPackStateOption(gl3, options, property, pname) {
    const v = options[property];
    return {
      [property]: v === void 0 ? gl3.getParameter(pname) : v
    };
  }
  function copyOptionsAndApplyPackState(gl3, options) {
    return {
      ...options,
      ...getPackStateOption(gl3, options, "flipY", UNPACK_FLIP_Y_WEBGL),
      ...getPackStateOption(gl3, options, "premultiplyAlpha", UNPACK_PREMULTIPLY_ALPHA_WEBGL),
      ...getPackStateOption(gl3, options, "colorspaceConversion", UNPACK_COLORSPACE_CONVERSION_WEBGL)
    };
  }
  function setSkipStateToDefault(gl3) {
    gl3.pixelStorei(UNPACK_ALIGNMENT, 4);
    if (isWebGL2(gl3)) {
      gl3.pixelStorei(UNPACK_ROW_LENGTH, 0);
      gl3.pixelStorei(UNPACK_IMAGE_HEIGHT, 0);
      gl3.pixelStorei(UNPACK_SKIP_PIXELS, 0);
      gl3.pixelStorei(UNPACK_SKIP_ROWS, 0);
      gl3.pixelStorei(UNPACK_SKIP_IMAGES, 0);
    }
  }
  function setTextureSamplerParameters(gl3, target, parameteriFn, options) {
    if (options.minMag) {
      parameteriFn.call(gl3, target, TEXTURE_MIN_FILTER, options.minMag);
      parameteriFn.call(gl3, target, TEXTURE_MAG_FILTER, options.minMag);
    }
    if (options.min) {
      parameteriFn.call(gl3, target, TEXTURE_MIN_FILTER, options.min);
    }
    if (options.mag) {
      parameteriFn.call(gl3, target, TEXTURE_MAG_FILTER, options.mag);
    }
    if (options.wrap) {
      parameteriFn.call(gl3, target, TEXTURE_WRAP_S, options.wrap);
      parameteriFn.call(gl3, target, TEXTURE_WRAP_T, options.wrap);
      if (target === TEXTURE_3D$1 || isSampler(gl3, target)) {
        parameteriFn.call(gl3, target, TEXTURE_WRAP_R, options.wrap);
      }
    }
    if (options.wrapR) {
      parameteriFn.call(gl3, target, TEXTURE_WRAP_R, options.wrapR);
    }
    if (options.wrapS) {
      parameteriFn.call(gl3, target, TEXTURE_WRAP_S, options.wrapS);
    }
    if (options.wrapT) {
      parameteriFn.call(gl3, target, TEXTURE_WRAP_T, options.wrapT);
    }
    if (options.minLod !== void 0) {
      parameteriFn.call(gl3, target, TEXTURE_MIN_LOD, options.minLod);
    }
    if (options.maxLod !== void 0) {
      parameteriFn.call(gl3, target, TEXTURE_MAX_LOD, options.maxLod);
    }
    if (options.baseLevel !== void 0) {
      parameteriFn.call(gl3, target, TEXTURE_BASE_LEVEL, options.baseLevel);
    }
    if (options.maxLevel !== void 0) {
      parameteriFn.call(gl3, target, TEXTURE_MAX_LEVEL, options.maxLevel);
    }
    if (options.compareFunc !== void 0) {
      parameteriFn.call(gl3, target, TEXTURE_COMPARE_FUNC, options.compareFunc);
    }
    if (options.compareMode !== void 0) {
      parameteriFn.call(gl3, target, TEXTURE_COMPARE_MODE, options.compareMode);
    }
  }
  function setTextureParameters(gl3, tex, options) {
    const target = options.target || TEXTURE_2D$2;
    gl3.bindTexture(target, tex);
    setTextureSamplerParameters(gl3, target, gl3.texParameteri, options);
  }
  function make1Pixel(color) {
    color = color || defaults$1.textureColor;
    if (isArrayBuffer2(color)) {
      return color;
    }
    return new Uint8Array([color[0] * 255, color[1] * 255, color[2] * 255, color[3] * 255]);
  }
  function setTextureFilteringForSizeInternal(gl3, tex, { options, width, height, internalFormat, lastMipLevelUploaded }) {
    options = options || defaults$1.textureOptions;
    internalFormat = internalFormat || RGBA$1;
    const target = options.target || TEXTURE_2D$2;
    width = width || options.width;
    height = height || options.height;
    gl3.bindTexture(target, tex);
    if (lastMipLevelUploaded > 1) {
      const lastLevelWidth = Math.max(1, width >> lastMipLevelUploaded);
      const lastLevelHeight = Math.max(1, height >> lastMipLevelUploaded);
      const canUseMips = lastLevelWidth === 1 && lastLevelHeight === 1;
      const magFiltering = canFilter(internalFormat) ? LINEAR$1 : NEAREST;
      const minFiltering = canFilter(internalFormat) ? canUseMips ? NEAREST_MIPMAP_LINEAR : LINEAR$1 : NEAREST;
      gl3.texParameteri(target, TEXTURE_MAG_FILTER, magFiltering);
      gl3.texParameteri(target, TEXTURE_MIN_FILTER, minFiltering);
    } else if (canGenerateMipmap(gl3, width, height, internalFormat)) {
      gl3.generateMipmap(target);
    } else {
      const filtering = canFilter(internalFormat) ? LINEAR$1 : NEAREST;
      gl3.texParameteri(target, TEXTURE_MIN_FILTER, filtering);
      gl3.texParameteri(target, TEXTURE_MAG_FILTER, filtering);
      gl3.texParameteri(target, TEXTURE_WRAP_S, CLAMP_TO_EDGE$1);
      gl3.texParameteri(target, TEXTURE_WRAP_T, CLAMP_TO_EDGE$1);
    }
  }
  function setTextureFilteringForSize(gl3, tex, options, width, height, internalFormat) {
    setTextureFilteringForSizeInternal(gl3, tex, { options, width, height, internalFormat });
  }
  function shouldAutomaticallySetTextureFilteringForSize(options) {
    return options.auto === true || options.auto === void 0 && options.level === void 0;
  }
  function getCubeFaceOrder(gl3, options) {
    options = options || {};
    return options.cubeFaceOrder || [
      TEXTURE_CUBE_MAP_POSITIVE_X,
      TEXTURE_CUBE_MAP_NEGATIVE_X,
      TEXTURE_CUBE_MAP_POSITIVE_Y,
      TEXTURE_CUBE_MAP_NEGATIVE_Y,
      TEXTURE_CUBE_MAP_POSITIVE_Z,
      TEXTURE_CUBE_MAP_NEGATIVE_Z
    ];
  }
  function getCubeFacesWithNdx(gl3, options) {
    const faces = getCubeFaceOrder(gl3, options);
    const facesWithNdx = faces.map(function(face, ndx) {
      return { face, ndx };
    });
    facesWithNdx.sort(function(a, b) {
      return a.face - b.face;
    });
    return facesWithNdx;
  }
  function setTextureFromElement(gl3, tex, element, options) {
    options = options || defaults$1.textureOptions;
    const target = options.target || TEXTURE_2D$2;
    const level = options.level || 0;
    let width = element.width;
    let height = element.height;
    const internalFormat = options.internalFormat || options.format || RGBA$1;
    const formatType = getFormatAndTypeForInternalFormat(internalFormat);
    const format = options.format || formatType.format;
    const type = options.type || formatType.type;
    gl3.bindTexture(target, tex);
    if (target === TEXTURE_CUBE_MAP$1) {
      const imgWidth = element.width;
      const imgHeight = element.height;
      let size2;
      let slices;
      if (imgWidth / 6 === imgHeight) {
        size2 = imgHeight;
        slices = [0, 0, 1, 0, 2, 0, 3, 0, 4, 0, 5, 0];
      } else if (imgHeight / 6 === imgWidth) {
        size2 = imgWidth;
        slices = [0, 0, 0, 1, 0, 2, 0, 3, 0, 4, 0, 5];
      } else if (imgWidth / 3 === imgHeight / 2) {
        size2 = imgWidth / 3;
        slices = [0, 0, 1, 0, 2, 0, 0, 1, 1, 1, 2, 1];
      } else if (imgWidth / 2 === imgHeight / 3) {
        size2 = imgWidth / 2;
        slices = [0, 0, 1, 0, 0, 1, 1, 1, 0, 2, 1, 2];
      } else {
        throw new Error(`can't figure out cube map from element: ${element.src ? element.src : element.nodeName}`);
      }
      const ctx2 = getShared2DContext();
      if (ctx2) {
        ctx2.canvas.width = size2;
        ctx2.canvas.height = size2;
        width = size2;
        height = size2;
        scopedSetPackState(gl3, options, () => {
          getCubeFacesWithNdx(gl3, options).forEach(function(f) {
            const xOffset = slices[f.ndx * 2 + 0] * size2;
            const yOffset = slices[f.ndx * 2 + 1] * size2;
            ctx2.drawImage(element, xOffset, yOffset, size2, size2, 0, 0, size2, size2);
            gl3.texImage2D(f.face, level, internalFormat, format, type, ctx2.canvas);
          });
          ctx2.canvas.width = 1;
          ctx2.canvas.height = 1;
        });
      } else if (typeof createImageBitmap !== "undefined") {
        width = size2;
        height = size2;
        getCubeFacesWithNdx(gl3, options).forEach(function(f) {
          const xOffset = slices[f.ndx * 2 + 0] * size2;
          const yOffset = slices[f.ndx * 2 + 1] * size2;
          gl3.texImage2D(f.face, level, internalFormat, size2, size2, 0, format, type, null);
          createImageBitmap(element, xOffset, yOffset, size2, size2, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then(function(imageBitmap) {
            scopedSetPackState(gl3, options, () => {
              gl3.bindTexture(target, tex);
              gl3.texImage2D(f.face, level, internalFormat, format, type, imageBitmap);
              if (shouldAutomaticallySetTextureFilteringForSize(options)) {
                setTextureFilteringForSize(gl3, tex, options, width, height, internalFormat);
              }
            });
          });
        });
      }
    } else if (target === TEXTURE_3D$1 || target === TEXTURE_2D_ARRAY$1) {
      scopedSetPackState(gl3, options, () => {
        const smallest = Math.min(element.width, element.height);
        const largest = Math.max(element.width, element.height);
        const depth = largest / smallest;
        if (depth % 1 !== 0) {
          throw new Error("can not compute 3D dimensions of element");
        }
        const xMult = element.width === largest ? 1 : 0;
        const yMult = element.height === largest ? 1 : 0;
        gl3.pixelStorei(UNPACK_ALIGNMENT, 1);
        gl3.pixelStorei(UNPACK_ROW_LENGTH, element.width);
        gl3.pixelStorei(UNPACK_IMAGE_HEIGHT, 0);
        gl3.pixelStorei(UNPACK_SKIP_IMAGES, 0);
        gl3.texImage3D(target, level, internalFormat, smallest, smallest, smallest, 0, format, type, null);
        for (let d = 0; d < depth; ++d) {
          const srcX = d * smallest * xMult;
          const srcY = d * smallest * yMult;
          gl3.pixelStorei(UNPACK_SKIP_PIXELS, srcX);
          gl3.pixelStorei(UNPACK_SKIP_ROWS, srcY);
          gl3.texSubImage3D(target, level, 0, 0, d, smallest, smallest, 1, format, type, element);
        }
        setSkipStateToDefault(gl3);
      });
    } else {
      scopedSetPackState(gl3, options, () => {
        gl3.texImage2D(target, level, internalFormat, format, type, element);
      });
    }
    if (shouldAutomaticallySetTextureFilteringForSize(options)) {
      setTextureFilteringForSize(gl3, tex, options, width, height, internalFormat);
    }
    setTextureParameters(gl3, tex, options);
  }
  function noop() {
  }
  function urlIsSameOrigin(url) {
    if (typeof document !== "undefined") {
      const a = document.createElement("a");
      a.href = url;
      return a.hostname === location.hostname && a.port === location.port && a.protocol === location.protocol;
    } else {
      const localOrigin = new URL(location.href).origin;
      const urlOrigin = new URL(url, location.href).origin;
      return urlOrigin === localOrigin;
    }
  }
  function setToAnonymousIfUndefinedAndURLIsNotSameOrigin(url, crossOrigin) {
    return crossOrigin === void 0 && !urlIsSameOrigin(url) ? "anonymous" : crossOrigin;
  }
  function loadImage(url, crossOrigin, callback) {
    callback = callback || noop;
    let img;
    crossOrigin = crossOrigin !== void 0 ? crossOrigin : defaults$1.crossOrigin;
    crossOrigin = setToAnonymousIfUndefinedAndURLIsNotSameOrigin(url, crossOrigin);
    if (typeof Image !== "undefined") {
      img = new Image();
      if (crossOrigin !== void 0) {
        img.crossOrigin = crossOrigin;
      }
      const clearEventHandlers = function clearEventHandlers2() {
        img.removeEventListener("error", onError);
        img.removeEventListener("load", onLoad);
        img = null;
      };
      const onError = function onError2() {
        const msg = "couldn't load image: " + url;
        error$1(msg);
        callback(msg, img);
        clearEventHandlers();
      };
      const onLoad = function onLoad2() {
        callback(null, img);
        clearEventHandlers();
      };
      img.addEventListener("error", onError);
      img.addEventListener("load", onLoad);
      img.src = url;
      return img;
    } else if (typeof ImageBitmap !== "undefined") {
      let err;
      let bm;
      const cb = function cb2() {
        callback(err, bm);
      };
      const options = {};
      if (crossOrigin) {
        options.mode = "cors";
      }
      fetch(url, options).then(function(response) {
        if (!response.ok) {
          throw response;
        }
        return response.blob();
      }).then(function(blob) {
        return createImageBitmap(blob, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none"
        });
      }).then(function(bitmap) {
        bm = bitmap;
        setTimeout(cb);
      }).catch(function(e) {
        err = e;
        setTimeout(cb);
      });
      img = null;
    }
    return img;
  }
  function isTexImageSource(obj) {
    return typeof ImageBitmap !== "undefined" && obj instanceof ImageBitmap || typeof ImageData !== "undefined" && obj instanceof ImageData || typeof HTMLElement !== "undefined" && obj instanceof HTMLElement;
  }
  function loadAndUseImage(obj, crossOrigin, callback) {
    if (isTexImageSource(obj)) {
      setTimeout(function() {
        callback(null, obj);
      });
      return obj;
    }
    return loadImage(obj, crossOrigin, callback);
  }
  function setTextureTo1PixelColor(gl3, tex, options) {
    options = options || defaults$1.textureOptions;
    const target = options.target || TEXTURE_2D$2;
    gl3.bindTexture(target, tex);
    if (options.color === false) {
      return;
    }
    const color = make1Pixel(options.color);
    if (target === TEXTURE_CUBE_MAP$1) {
      for (let ii = 0; ii < 6; ++ii) {
        gl3.texImage2D(TEXTURE_CUBE_MAP_POSITIVE_X + ii, 0, RGBA$1, 1, 1, 0, RGBA$1, UNSIGNED_BYTE$1, color);
      }
    } else if (target === TEXTURE_3D$1 || target === TEXTURE_2D_ARRAY$1) {
      gl3.texImage3D(target, 0, RGBA$1, 1, 1, 1, 0, RGBA$1, UNSIGNED_BYTE$1, color);
    } else {
      gl3.texImage2D(target, 0, RGBA$1, 1, 1, 0, RGBA$1, UNSIGNED_BYTE$1, color);
    }
  }
  function loadTextureFromUrl(gl3, tex, options, callback) {
    callback = callback || noop;
    options = options || defaults$1.textureOptions;
    setTextureTo1PixelColor(gl3, tex, options);
    options = copyOptionsAndApplyPackState(gl3, options);
    const img = loadAndUseImage(options.src, options.crossOrigin, function(err, img2) {
      if (err) {
        callback(err, tex, img2);
      } else {
        setTextureFromElement(gl3, tex, img2, options);
        callback(null, tex, img2);
      }
    });
    return img;
  }
  function loadCubemapFromUrls(gl3, tex, options, callback) {
    callback = callback || noop;
    const urls = options.src;
    if (urls.length !== 6) {
      throw new Error("there must be 6 urls for a cubemap");
    }
    const level = options.level || 0;
    const internalFormat = options.internalFormat || options.format || RGBA$1;
    const formatType = getFormatAndTypeForInternalFormat(internalFormat);
    const format = options.format || formatType.format;
    const type = options.type || UNSIGNED_BYTE$1;
    const target = options.target || TEXTURE_2D$2;
    if (target !== TEXTURE_CUBE_MAP$1) {
      throw new Error("target must be TEXTURE_CUBE_MAP");
    }
    setTextureTo1PixelColor(gl3, tex, options);
    options = copyOptionsAndApplyPackState(gl3, options);
    let numToLoad = 6;
    const errors = [];
    const faces = getCubeFaceOrder(gl3, options);
    let imgs;
    function uploadImg(faceTarget) {
      return function(err, img) {
        --numToLoad;
        if (err) {
          errors.push(err);
        } else {
          if (img.width !== img.height) {
            errors.push("cubemap face img is not a square: " + img.src);
          } else {
            scopedSetPackState(gl3, options, () => {
              gl3.bindTexture(target, tex);
              if (numToLoad === 5) {
                getCubeFaceOrder().forEach(function(otherTarget) {
                  gl3.texImage2D(otherTarget, level, internalFormat, format, type, img);
                });
              } else {
                gl3.texImage2D(faceTarget, level, internalFormat, format, type, img);
              }
              if (shouldAutomaticallySetTextureFilteringForSize(options)) {
                gl3.generateMipmap(target);
              }
            });
          }
        }
        if (numToLoad === 0) {
          callback(errors.length ? errors : void 0, tex, imgs);
        }
      };
    }
    imgs = urls.map(function(url, ndx) {
      return loadAndUseImage(url, options.crossOrigin, uploadImg(faces[ndx]));
    });
  }
  function loadSlicesFromUrls(gl3, tex, options, callback) {
    callback = callback || noop;
    const urls = options.src;
    const internalFormat = options.internalFormat || options.format || RGBA$1;
    const formatType = getFormatAndTypeForInternalFormat(internalFormat);
    const format = options.format || formatType.format;
    const type = options.type || UNSIGNED_BYTE$1;
    const target = options.target || TEXTURE_2D_ARRAY$1;
    if (target !== TEXTURE_3D$1 && target !== TEXTURE_2D_ARRAY$1) {
      throw new Error("target must be TEXTURE_3D or TEXTURE_2D_ARRAY");
    }
    setTextureTo1PixelColor(gl3, tex, options);
    options = copyOptionsAndApplyPackState(gl3, options);
    let numToLoad = urls.length;
    const errors = [];
    let imgs;
    const level = options.level || 0;
    let width = options.width;
    let height = options.height;
    const depth = urls.length;
    let firstImage = true;
    function uploadImg(slice) {
      return function(err, img) {
        --numToLoad;
        if (err) {
          errors.push(err);
        } else {
          scopedSetPackState(gl3, options, () => {
            gl3.bindTexture(target, tex);
            if (firstImage) {
              firstImage = false;
              width = options.width || img.width;
              height = options.height || img.height;
              gl3.texImage3D(target, level, internalFormat, width, height, depth, 0, format, type, null);
              for (let s = 0; s < depth; ++s) {
                gl3.texSubImage3D(target, level, 0, 0, s, width, height, 1, format, type, img);
              }
            } else {
              let src = img;
              let ctx2;
              if (img.width !== width || img.height !== height) {
                ctx2 = getShared2DContext();
                src = ctx2.canvas;
                ctx2.canvas.width = width;
                ctx2.canvas.height = height;
                ctx2.drawImage(img, 0, 0, width, height);
              }
              gl3.texSubImage3D(target, level, 0, 0, slice, width, height, 1, format, type, src);
              if (ctx2 && src === ctx2.canvas) {
                ctx2.canvas.width = 0;
                ctx2.canvas.height = 0;
              }
            }
            if (shouldAutomaticallySetTextureFilteringForSize(options)) {
              gl3.generateMipmap(target);
            }
          });
        }
        if (numToLoad === 0) {
          callback(errors.length ? errors : void 0, tex, imgs);
        }
      };
    }
    imgs = urls.map(function(url, ndx) {
      return loadAndUseImage(url, options.crossOrigin, uploadImg(ndx));
    });
  }
  function setTextureFromArray(gl3, tex, src, options) {
    options = options || defaults$1.textureOptions;
    const target = options.target || TEXTURE_2D$2;
    gl3.bindTexture(target, tex);
    const level = options.level || 0;
    const internalFormat = options.internalFormat || options.format || RGBA$1;
    const formatType = getFormatAndTypeForInternalFormat(internalFormat);
    const format = options.format || formatType.format;
    const type = options.type || getTextureTypeForArrayType(gl3, src, formatType.type);
    if (!isArrayBuffer2(src)) {
      const Type = getTypedArrayTypeForGLType(type);
      src = new Type(src);
    } else if (src instanceof Uint8ClampedArray) {
      src = new Uint8Array(src.buffer);
    }
    const { width, height, depth } = getTextureSize(target, src, options, internalFormat, format, type);
    const compressed = isCompressedInternalFormat(internalFormat);
    setSkipStateToDefault(gl3);
    gl3.pixelStorei(UNPACK_ALIGNMENT, options.unpackAlignment || 1);
    let mipLevelOffset = 0;
    scopedSetPackState(gl3, options, () => {
      let mipLevelByteOffset = 0;
      const { blockWidth, blockHeight, bytesPerBlock } = getBlockInfoForInternalFormat(internalFormat, type);
      while (mipLevelByteOffset < src.byteLength) {
        const mipWidth = Math.max(1, width >> mipLevelOffset);
        const mipHeight = Math.max(1, height >> mipLevelOffset);
        const mipDepth = target === TEXTURE_2D$2 ? Math.max(1, depth >> mipLevelOffset) : depth;
        const blocksAcross = Math.ceil(mipWidth / blockWidth);
        const blocksDown = Math.ceil(mipHeight / blockHeight);
        const numFaces = target === TEXTURE_CUBE_MAP$1 ? 6 : 1;
        const bytesPerMipLevel = blocksAcross * blocksDown * bytesPerBlock * mipDepth * numFaces;
        if (mipLevelByteOffset + bytesPerMipLevel > src.byteLength) {
          throw new Error("src size does not match number of mip levels");
        }
        const mipSource = src.subarray(mipLevelByteOffset / src.BYTES_PER_ELEMENT, (mipLevelByteOffset + bytesPerMipLevel) / src.BYTES_PER_ELEMENT);
        const mipLevel = level + mipLevelOffset;
        if (target === TEXTURE_CUBE_MAP$1) {
          const faceSize = mipSource.length / 6;
          getCubeFacesWithNdx(gl3, options).forEach((f) => {
            const offset = faceSize * f.ndx;
            const data = mipSource.subarray(offset, offset + faceSize);
            if (compressed) {
              gl3.compressedTexImage2D(f.face, mipLevel, internalFormat, mipWidth, mipHeight, 0, data);
            } else {
              gl3.texImage2D(f.face, mipLevel, internalFormat, mipWidth, mipHeight, 0, format, type, data);
            }
          });
        } else if (target === TEXTURE_3D$1 || target === TEXTURE_2D_ARRAY$1) {
          gl3.texImage3D(target, mipLevel, internalFormat, mipWidth, mipHeight, mipDepth, 0, format, type, mipSource);
        } else {
          if (compressed) {
            gl3.compressedTexImage2D(target, mipLevel, internalFormat, mipWidth, mipHeight, 0, mipSource);
          } else {
            gl3.texImage2D(target, mipLevel, internalFormat, mipWidth, mipHeight, 0, format, type, mipSource);
          }
        }
        ++mipLevelOffset;
        mipLevelByteOffset += bytesPerMipLevel;
        if (mipWidth === 1 && mipHeight === 1 && mipDepth === 1 && mipLevelByteOffset !== src.byteLength) {
          throw new Error("src size has more data than can fit in mip levels");
        }
      }
    });
    return { width, height, depth, type, lastMipLevelUploaded: level + mipLevelOffset - 1 };
  }
  function getTextureSize(target, src, options, internalFormat, format, type) {
    let width = options.width;
    let height = options.height;
    let depth = options.depth;
    const compressed = isCompressedInternalFormat(internalFormat);
    if (compressed) {
      if (!width || !height) {
        throw new Error("compressed texture needs to set width and height!");
      }
      depth = depth || 1;
    } else {
      const bytesPerElement = getBytesPerElementForInternalFormat(internalFormat, type);
      const numElements = src.byteLength / bytesPerElement;
      if (numElements % 1) {
        throw new Error(`length wrong size for format: ${glEnumToString(gl, format)}`);
      }
      if (compressed && (!width || !height)) {
        throw new Error("compressed texture needs to set width and height!");
      }
      let dimensions;
      if (target === TEXTURE_3D$1 || target === TEXTURE_2D_ARRAY$1) {
        if (!width && !height && !depth) {
          const size2 = Math.cbrt(numElements);
          if (size2 % 1 !== 0) {
            throw new Error(`can't guess cube size of array of numElements: ${numElements}`);
          }
          width = size2;
          height = size2;
          depth = size2;
        } else if (width && (!height || !depth)) {
          dimensions = guessDimensions(gl, target, height, depth, numElements / width);
          height = dimensions.width;
          depth = dimensions.height;
        } else if (height && (!width || !depth)) {
          dimensions = guessDimensions(gl, target, width, depth, numElements / height);
          width = dimensions.width;
          depth = dimensions.height;
        } else {
          dimensions = guessDimensions(gl, target, width, height, numElements / depth);
          width = dimensions.width;
          height = dimensions.height;
        }
      } else {
        dimensions = guessDimensions(gl, target, width, height, numElements);
        width = dimensions.width;
        height = dimensions.height;
      }
    }
    return {
      width,
      height,
      depth
    };
  }
  function setEmptyTexture(gl3, tex, options) {
    const target = options.target || TEXTURE_2D$2;
    gl3.bindTexture(target, tex);
    const level = options.level || 0;
    const internalFormat = options.internalFormat || options.format || RGBA$1;
    const formatType = getFormatAndTypeForInternalFormat(internalFormat);
    const format = options.format || formatType.format;
    const type = options.type || formatType.type;
    scopedSetPackState(gl3, options, () => {
      if (target === TEXTURE_CUBE_MAP$1) {
        for (let ii = 0; ii < 6; ++ii) {
          gl3.texImage2D(TEXTURE_CUBE_MAP_POSITIVE_X + ii, level, internalFormat, options.width, options.height, 0, format, type, null);
        }
      } else if (target === TEXTURE_3D$1 || target === TEXTURE_2D_ARRAY$1) {
        gl3.texImage3D(target, level, internalFormat, options.width, options.height, options.depth, 0, format, type, null);
      } else {
        gl3.texImage2D(target, level, internalFormat, options.width, options.height, 0, format, type, null);
      }
    });
  }
  function createTexture(gl3, options, callback) {
    callback = callback || noop;
    options = options || defaults$1.textureOptions;
    const tex = gl3.createTexture();
    const target = options.target || TEXTURE_2D$2;
    let width = options.width || 1;
    let height = options.height || 1;
    let lastMipLevelUploaded = 0;
    const internalFormat = options.internalFormat || RGBA$1;
    gl3.bindTexture(target, tex);
    if (target === TEXTURE_CUBE_MAP$1) {
      gl3.texParameteri(target, TEXTURE_WRAP_S, CLAMP_TO_EDGE$1);
      gl3.texParameteri(target, TEXTURE_WRAP_T, CLAMP_TO_EDGE$1);
    }
    let src = options.src;
    if (src) {
      if (typeof src === "function") {
        src = src(gl3, options);
      }
      if (typeof src === "string") {
        loadTextureFromUrl(gl3, tex, options, callback);
      } else if (isArrayBuffer2(src) || Array.isArray(src) && (typeof src[0] === "number" || Array.isArray(src[0]) || isArrayBuffer2(src[0]))) {
        const dimensions = setTextureFromArray(gl3, tex, src, options);
        width = dimensions.width;
        height = dimensions.height;
        lastMipLevelUploaded = dimensions.lastMipLevelUploaded;
      } else if (Array.isArray(src) && (typeof src[0] === "string" || isTexImageSource(src[0]))) {
        if (target === TEXTURE_CUBE_MAP$1) {
          loadCubemapFromUrls(gl3, tex, options, callback);
        } else {
          loadSlicesFromUrls(gl3, tex, options, callback);
        }
      } else {
        setTextureFromElement(gl3, tex, src, options);
        width = src.width;
        height = src.height;
      }
    } else {
      setEmptyTexture(gl3, tex, options);
    }
    if (shouldAutomaticallySetTextureFilteringForSize(options)) {
      setTextureFilteringForSizeInternal(gl3, tex, { options, width, height, internalFormat, lastMipLevelUploaded });
    }
    setTextureParameters(gl3, tex, options);
    return tex;
  }
  function isAsyncSrc(src) {
    return typeof src === "string" || Array.isArray(src) && typeof src[0] === "string";
  }
  function createTextures(gl3, textureOptions, callback) {
    callback = callback || noop;
    let numDownloading = 0;
    const errors = [];
    const textures2 = {};
    const images = {};
    function callCallbackIfReady() {
      if (numDownloading === 0) {
        setTimeout(function() {
          callback(errors.length ? errors : void 0, textures2, images);
        }, 0);
      }
    }
    Object.keys(textureOptions).forEach(function(name) {
      const options = textureOptions[name];
      let onLoadFn;
      if (isAsyncSrc(options.src)) {
        onLoadFn = function(err, tex, img) {
          images[name] = img;
          --numDownloading;
          if (err) {
            errors.push(err);
          }
          callCallbackIfReady();
        };
        ++numDownloading;
      }
      textures2[name] = createTexture(gl3, options, onLoadFn);
    });
    callCallbackIfReady();
    return textures2;
  }
  var error = error$1;
  function getElementById(id) {
    return typeof document !== "undefined" && document.getElementById ? document.getElementById(id) : null;
  }
  var TEXTURE0 = 33984;
  var ARRAY_BUFFER = 34962;
  var ELEMENT_ARRAY_BUFFER$1 = 34963;
  var COMPILE_STATUS = 35713;
  var LINK_STATUS = 35714;
  var FRAGMENT_SHADER = 35632;
  var VERTEX_SHADER = 35633;
  var SEPARATE_ATTRIBS = 35981;
  var ACTIVE_UNIFORMS = 35718;
  var ACTIVE_ATTRIBUTES = 35721;
  var TRANSFORM_FEEDBACK_VARYINGS = 35971;
  var ACTIVE_UNIFORM_BLOCKS = 35382;
  var UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER = 35396;
  var UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER = 35398;
  var UNIFORM_BLOCK_DATA_SIZE = 35392;
  var UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES = 35395;
  var FLOAT = 5126;
  var FLOAT_VEC2 = 35664;
  var FLOAT_VEC3 = 35665;
  var FLOAT_VEC4 = 35666;
  var INT = 5124;
  var INT_VEC2 = 35667;
  var INT_VEC3 = 35668;
  var INT_VEC4 = 35669;
  var BOOL = 35670;
  var BOOL_VEC2 = 35671;
  var BOOL_VEC3 = 35672;
  var BOOL_VEC4 = 35673;
  var FLOAT_MAT2 = 35674;
  var FLOAT_MAT3 = 35675;
  var FLOAT_MAT4 = 35676;
  var SAMPLER_2D = 35678;
  var SAMPLER_CUBE = 35680;
  var SAMPLER_3D = 35679;
  var SAMPLER_2D_SHADOW = 35682;
  var FLOAT_MAT2x3 = 35685;
  var FLOAT_MAT2x4 = 35686;
  var FLOAT_MAT3x2 = 35687;
  var FLOAT_MAT3x4 = 35688;
  var FLOAT_MAT4x2 = 35689;
  var FLOAT_MAT4x3 = 35690;
  var SAMPLER_2D_ARRAY = 36289;
  var SAMPLER_2D_ARRAY_SHADOW = 36292;
  var SAMPLER_CUBE_SHADOW = 36293;
  var UNSIGNED_INT = 5125;
  var UNSIGNED_INT_VEC2 = 36294;
  var UNSIGNED_INT_VEC3 = 36295;
  var UNSIGNED_INT_VEC4 = 36296;
  var INT_SAMPLER_2D = 36298;
  var INT_SAMPLER_3D = 36299;
  var INT_SAMPLER_CUBE = 36300;
  var INT_SAMPLER_2D_ARRAY = 36303;
  var UNSIGNED_INT_SAMPLER_2D = 36306;
  var UNSIGNED_INT_SAMPLER_3D = 36307;
  var UNSIGNED_INT_SAMPLER_CUBE = 36308;
  var UNSIGNED_INT_SAMPLER_2D_ARRAY = 36311;
  var TEXTURE_2D$1 = 3553;
  var TEXTURE_CUBE_MAP = 34067;
  var TEXTURE_3D = 32879;
  var TEXTURE_2D_ARRAY = 35866;
  var typeMap = {};
  function getBindPointForSamplerType(gl3, type) {
    return typeMap[type].bindPoint;
  }
  function floatSetter(gl3, location2) {
    return function(v) {
      gl3.uniform1f(location2, v);
    };
  }
  function floatArraySetter(gl3, location2) {
    return function(v) {
      gl3.uniform1fv(location2, v);
    };
  }
  function floatVec2Setter(gl3, location2) {
    return function(v) {
      gl3.uniform2fv(location2, v);
    };
  }
  function floatVec3Setter(gl3, location2) {
    return function(v) {
      gl3.uniform3fv(location2, v);
    };
  }
  function floatVec4Setter(gl3, location2) {
    return function(v) {
      gl3.uniform4fv(location2, v);
    };
  }
  function intSetter(gl3, location2) {
    return function(v) {
      gl3.uniform1i(location2, v);
    };
  }
  function intArraySetter(gl3, location2) {
    return function(v) {
      gl3.uniform1iv(location2, v);
    };
  }
  function intVec2Setter(gl3, location2) {
    return function(v) {
      gl3.uniform2iv(location2, v);
    };
  }
  function intVec3Setter(gl3, location2) {
    return function(v) {
      gl3.uniform3iv(location2, v);
    };
  }
  function intVec4Setter(gl3, location2) {
    return function(v) {
      gl3.uniform4iv(location2, v);
    };
  }
  function uintSetter(gl3, location2) {
    return function(v) {
      gl3.uniform1ui(location2, v);
    };
  }
  function uintArraySetter(gl3, location2) {
    return function(v) {
      gl3.uniform1uiv(location2, v);
    };
  }
  function uintVec2Setter(gl3, location2) {
    return function(v) {
      gl3.uniform2uiv(location2, v);
    };
  }
  function uintVec3Setter(gl3, location2) {
    return function(v) {
      gl3.uniform3uiv(location2, v);
    };
  }
  function uintVec4Setter(gl3, location2) {
    return function(v) {
      gl3.uniform4uiv(location2, v);
    };
  }
  function floatMat2Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix2fv(location2, false, v);
    };
  }
  function floatMat3Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix3fv(location2, false, v);
    };
  }
  function floatMat4Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix4fv(location2, false, v);
    };
  }
  function floatMat23Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix2x3fv(location2, false, v);
    };
  }
  function floatMat32Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix3x2fv(location2, false, v);
    };
  }
  function floatMat24Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix2x4fv(location2, false, v);
    };
  }
  function floatMat42Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix4x2fv(location2, false, v);
    };
  }
  function floatMat34Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix3x4fv(location2, false, v);
    };
  }
  function floatMat43Setter(gl3, location2) {
    return function(v) {
      gl3.uniformMatrix4x3fv(location2, false, v);
    };
  }
  function samplerSetter(gl3, type, unit, location2) {
    const bindPoint = getBindPointForSamplerType(gl3, type);
    return isWebGL2(gl3) ? function(textureOrPair) {
      let texture;
      let sampler;
      if (!textureOrPair || isTexture(gl3, textureOrPair)) {
        texture = textureOrPair;
        sampler = null;
      } else {
        texture = textureOrPair.texture;
        sampler = textureOrPair.sampler;
      }
      gl3.uniform1i(location2, unit);
      gl3.activeTexture(TEXTURE0 + unit);
      gl3.bindTexture(bindPoint, texture);
      gl3.bindSampler(unit, sampler);
    } : function(texture) {
      gl3.uniform1i(location2, unit);
      gl3.activeTexture(TEXTURE0 + unit);
      gl3.bindTexture(bindPoint, texture);
    };
  }
  function samplerArraySetter(gl3, type, unit, location2, size2) {
    const bindPoint = getBindPointForSamplerType(gl3, type);
    const units = new Int32Array(size2);
    for (let ii = 0; ii < size2; ++ii) {
      units[ii] = unit + ii;
    }
    return isWebGL2(gl3) ? function(textures2) {
      gl3.uniform1iv(location2, units);
      textures2.forEach(function(textureOrPair, index) {
        gl3.activeTexture(TEXTURE0 + units[index]);
        let texture;
        let sampler;
        if (!textureOrPair || isTexture(gl3, textureOrPair)) {
          texture = textureOrPair;
          sampler = null;
        } else {
          texture = textureOrPair.texture;
          sampler = textureOrPair.sampler;
        }
        gl3.bindSampler(unit, sampler);
        gl3.bindTexture(bindPoint, texture);
      });
    } : function(textures2) {
      gl3.uniform1iv(location2, units);
      textures2.forEach(function(texture, index) {
        gl3.activeTexture(TEXTURE0 + units[index]);
        gl3.bindTexture(bindPoint, texture);
      });
    };
  }
  typeMap[FLOAT] = { Type: Float32Array, size: 4, setter: floatSetter, arraySetter: floatArraySetter };
  typeMap[FLOAT_VEC2] = { Type: Float32Array, size: 8, setter: floatVec2Setter, cols: 2 };
  typeMap[FLOAT_VEC3] = { Type: Float32Array, size: 12, setter: floatVec3Setter, cols: 3 };
  typeMap[FLOAT_VEC4] = { Type: Float32Array, size: 16, setter: floatVec4Setter, cols: 4 };
  typeMap[INT] = { Type: Int32Array, size: 4, setter: intSetter, arraySetter: intArraySetter };
  typeMap[INT_VEC2] = { Type: Int32Array, size: 8, setter: intVec2Setter, cols: 2 };
  typeMap[INT_VEC3] = { Type: Int32Array, size: 12, setter: intVec3Setter, cols: 3 };
  typeMap[INT_VEC4] = { Type: Int32Array, size: 16, setter: intVec4Setter, cols: 4 };
  typeMap[UNSIGNED_INT] = { Type: Uint32Array, size: 4, setter: uintSetter, arraySetter: uintArraySetter };
  typeMap[UNSIGNED_INT_VEC2] = { Type: Uint32Array, size: 8, setter: uintVec2Setter, cols: 2 };
  typeMap[UNSIGNED_INT_VEC3] = { Type: Uint32Array, size: 12, setter: uintVec3Setter, cols: 3 };
  typeMap[UNSIGNED_INT_VEC4] = { Type: Uint32Array, size: 16, setter: uintVec4Setter, cols: 4 };
  typeMap[BOOL] = { Type: Uint32Array, size: 4, setter: intSetter, arraySetter: intArraySetter };
  typeMap[BOOL_VEC2] = { Type: Uint32Array, size: 8, setter: intVec2Setter, cols: 2 };
  typeMap[BOOL_VEC3] = { Type: Uint32Array, size: 12, setter: intVec3Setter, cols: 3 };
  typeMap[BOOL_VEC4] = { Type: Uint32Array, size: 16, setter: intVec4Setter, cols: 4 };
  typeMap[FLOAT_MAT2] = { Type: Float32Array, size: 32, setter: floatMat2Setter, rows: 2, cols: 2 };
  typeMap[FLOAT_MAT3] = { Type: Float32Array, size: 48, setter: floatMat3Setter, rows: 3, cols: 3 };
  typeMap[FLOAT_MAT4] = { Type: Float32Array, size: 64, setter: floatMat4Setter, rows: 4, cols: 4 };
  typeMap[FLOAT_MAT2x3] = { Type: Float32Array, size: 32, setter: floatMat23Setter, rows: 2, cols: 3 };
  typeMap[FLOAT_MAT2x4] = { Type: Float32Array, size: 32, setter: floatMat24Setter, rows: 2, cols: 4 };
  typeMap[FLOAT_MAT3x2] = { Type: Float32Array, size: 48, setter: floatMat32Setter, rows: 3, cols: 2 };
  typeMap[FLOAT_MAT3x4] = { Type: Float32Array, size: 48, setter: floatMat34Setter, rows: 3, cols: 4 };
  typeMap[FLOAT_MAT4x2] = { Type: Float32Array, size: 64, setter: floatMat42Setter, rows: 4, cols: 2 };
  typeMap[FLOAT_MAT4x3] = { Type: Float32Array, size: 64, setter: floatMat43Setter, rows: 4, cols: 3 };
  typeMap[SAMPLER_2D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
  typeMap[SAMPLER_CUBE] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
  typeMap[SAMPLER_3D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_3D };
  typeMap[SAMPLER_2D_SHADOW] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
  typeMap[SAMPLER_2D_ARRAY] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
  typeMap[SAMPLER_2D_ARRAY_SHADOW] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
  typeMap[SAMPLER_CUBE_SHADOW] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
  typeMap[INT_SAMPLER_2D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
  typeMap[INT_SAMPLER_3D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_3D };
  typeMap[INT_SAMPLER_CUBE] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
  typeMap[INT_SAMPLER_2D_ARRAY] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
  typeMap[UNSIGNED_INT_SAMPLER_2D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
  typeMap[UNSIGNED_INT_SAMPLER_3D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_3D };
  typeMap[UNSIGNED_INT_SAMPLER_CUBE] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
  typeMap[UNSIGNED_INT_SAMPLER_2D_ARRAY] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
  function floatAttribSetter(gl3, index) {
    return function(b) {
      if (b.value) {
        gl3.disableVertexAttribArray(index);
        switch (b.value.length) {
          case 4:
            gl3.vertexAttrib4fv(index, b.value);
            break;
          case 3:
            gl3.vertexAttrib3fv(index, b.value);
            break;
          case 2:
            gl3.vertexAttrib2fv(index, b.value);
            break;
          case 1:
            gl3.vertexAttrib1fv(index, b.value);
            break;
          default:
            throw new Error("the length of a float constant value must be between 1 and 4!");
        }
      } else {
        gl3.bindBuffer(ARRAY_BUFFER, b.buffer);
        gl3.enableVertexAttribArray(index);
        gl3.vertexAttribPointer(
          index,
          b.numComponents || b.size,
          b.type || FLOAT,
          b.normalize || false,
          b.stride || 0,
          b.offset || 0
        );
        if (gl3.vertexAttribDivisor) {
          gl3.vertexAttribDivisor(index, b.divisor || 0);
        }
      }
    };
  }
  function intAttribSetter(gl3, index) {
    return function(b) {
      if (b.value) {
        gl3.disableVertexAttribArray(index);
        if (b.value.length === 4) {
          gl3.vertexAttrib4iv(index, b.value);
        } else {
          throw new Error("The length of an integer constant value must be 4!");
        }
      } else {
        gl3.bindBuffer(ARRAY_BUFFER, b.buffer);
        gl3.enableVertexAttribArray(index);
        gl3.vertexAttribIPointer(
          index,
          b.numComponents || b.size,
          b.type || INT,
          b.stride || 0,
          b.offset || 0
        );
        if (gl3.vertexAttribDivisor) {
          gl3.vertexAttribDivisor(index, b.divisor || 0);
        }
      }
    };
  }
  function uintAttribSetter(gl3, index) {
    return function(b) {
      if (b.value) {
        gl3.disableVertexAttribArray(index);
        if (b.value.length === 4) {
          gl3.vertexAttrib4uiv(index, b.value);
        } else {
          throw new Error("The length of an unsigned integer constant value must be 4!");
        }
      } else {
        gl3.bindBuffer(ARRAY_BUFFER, b.buffer);
        gl3.enableVertexAttribArray(index);
        gl3.vertexAttribIPointer(
          index,
          b.numComponents || b.size,
          b.type || UNSIGNED_INT,
          b.stride || 0,
          b.offset || 0
        );
        if (gl3.vertexAttribDivisor) {
          gl3.vertexAttribDivisor(index, b.divisor || 0);
        }
      }
    };
  }
  function matAttribSetter(gl3, index, typeInfo) {
    const defaultSize = typeInfo.size;
    const count = typeInfo.count;
    return function(b) {
      gl3.bindBuffer(ARRAY_BUFFER, b.buffer);
      const numComponents = b.size || b.numComponents || defaultSize;
      const size2 = numComponents / count;
      const type = b.type || FLOAT;
      const typeInfo2 = typeMap[type];
      const stride = typeInfo2.size * numComponents;
      const normalize2 = b.normalize || false;
      const offset = b.offset || 0;
      const rowOffset = stride / count;
      for (let i = 0; i < count; ++i) {
        gl3.enableVertexAttribArray(index + i);
        gl3.vertexAttribPointer(
          index + i,
          size2,
          type,
          normalize2,
          stride,
          offset + rowOffset * i
        );
        if (gl3.vertexAttribDivisor) {
          gl3.vertexAttribDivisor(index + i, b.divisor || 0);
        }
      }
    };
  }
  var attrTypeMap = {};
  attrTypeMap[FLOAT] = { size: 4, setter: floatAttribSetter };
  attrTypeMap[FLOAT_VEC2] = { size: 8, setter: floatAttribSetter };
  attrTypeMap[FLOAT_VEC3] = { size: 12, setter: floatAttribSetter };
  attrTypeMap[FLOAT_VEC4] = { size: 16, setter: floatAttribSetter };
  attrTypeMap[INT] = { size: 4, setter: intAttribSetter };
  attrTypeMap[INT_VEC2] = { size: 8, setter: intAttribSetter };
  attrTypeMap[INT_VEC3] = { size: 12, setter: intAttribSetter };
  attrTypeMap[INT_VEC4] = { size: 16, setter: intAttribSetter };
  attrTypeMap[UNSIGNED_INT] = { size: 4, setter: uintAttribSetter };
  attrTypeMap[UNSIGNED_INT_VEC2] = { size: 8, setter: uintAttribSetter };
  attrTypeMap[UNSIGNED_INT_VEC3] = { size: 12, setter: uintAttribSetter };
  attrTypeMap[UNSIGNED_INT_VEC4] = { size: 16, setter: uintAttribSetter };
  attrTypeMap[BOOL] = { size: 4, setter: intAttribSetter };
  attrTypeMap[BOOL_VEC2] = { size: 8, setter: intAttribSetter };
  attrTypeMap[BOOL_VEC3] = { size: 12, setter: intAttribSetter };
  attrTypeMap[BOOL_VEC4] = { size: 16, setter: intAttribSetter };
  attrTypeMap[FLOAT_MAT2] = { size: 4, setter: matAttribSetter, count: 2 };
  attrTypeMap[FLOAT_MAT3] = { size: 9, setter: matAttribSetter, count: 3 };
  attrTypeMap[FLOAT_MAT4] = { size: 16, setter: matAttribSetter, count: 4 };
  var errorRE = /ERROR:\s*\d+:(\d+)/gi;
  function addLineNumbersWithError(src, log = "", lineOffset = 0) {
    const matches = [...log.matchAll(errorRE)];
    const lineNoToErrorMap = new Map(matches.map((m, ndx) => {
      const lineNo = parseInt(m[1]);
      const next = matches[ndx + 1];
      const end = next ? next.index : log.length;
      const msg = log.substring(m.index, end);
      return [lineNo - 1, msg];
    }));
    return src.split("\n").map((line, lineNo) => {
      const err = lineNoToErrorMap.get(lineNo);
      return `${lineNo + 1 + lineOffset}: ${line}${err ? `

^^^ ${err}` : ""}`;
    }).join("\n");
  }
  var spaceRE = /^[ \t]*\n/;
  function prepShaderSource(shaderSource) {
    let lineOffset = 0;
    if (spaceRE.test(shaderSource)) {
      lineOffset = 1;
      shaderSource = shaderSource.replace(spaceRE, "");
    }
    return { lineOffset, shaderSource };
  }
  function reportError(progOptions, msg) {
    progOptions.errorCallback(msg);
    if (progOptions.callback) {
      setTimeout(() => {
        progOptions.callback(`${msg}
${progOptions.errors.join("\n")}`);
      });
    }
    return null;
  }
  function checkShaderStatus(gl3, shaderType, shader, errFn) {
    errFn = errFn || error;
    const compiled = gl3.getShaderParameter(shader, COMPILE_STATUS);
    if (!compiled) {
      const lastError = gl3.getShaderInfoLog(shader);
      const { lineOffset, shaderSource } = prepShaderSource(gl3.getShaderSource(shader));
      const error2 = `${addLineNumbersWithError(shaderSource, lastError, lineOffset)}
Error compiling ${glEnumToString(gl3, shaderType)}: ${lastError}`;
      errFn(error2);
      return error2;
    }
    return "";
  }
  function getProgramOptions(opt_attribs, opt_locations, opt_errorCallback) {
    let transformFeedbackVaryings;
    let transformFeedbackMode;
    let callback;
    if (typeof opt_locations === "function") {
      opt_errorCallback = opt_locations;
      opt_locations = void 0;
    }
    if (typeof opt_attribs === "function") {
      opt_errorCallback = opt_attribs;
      opt_attribs = void 0;
    } else if (opt_attribs && !Array.isArray(opt_attribs)) {
      const opt = opt_attribs;
      opt_errorCallback = opt.errorCallback;
      opt_attribs = opt.attribLocations;
      transformFeedbackVaryings = opt.transformFeedbackVaryings;
      transformFeedbackMode = opt.transformFeedbackMode;
      callback = opt.callback;
    }
    const errorCallback = opt_errorCallback || error;
    const errors = [];
    const options = {
      errorCallback(msg, ...args) {
        errors.push(msg);
        errorCallback(msg, ...args);
      },
      transformFeedbackVaryings,
      transformFeedbackMode,
      callback,
      errors
    };
    {
      let attribLocations = {};
      if (Array.isArray(opt_attribs)) {
        opt_attribs.forEach(function(attrib, ndx) {
          attribLocations[attrib] = opt_locations ? opt_locations[ndx] : ndx;
        });
      } else {
        attribLocations = opt_attribs || {};
      }
      options.attribLocations = attribLocations;
    }
    return options;
  }
  var defaultShaderType = [
    "VERTEX_SHADER",
    "FRAGMENT_SHADER"
  ];
  function getShaderTypeFromScriptType(gl3, scriptType) {
    if (scriptType.indexOf("frag") >= 0) {
      return FRAGMENT_SHADER;
    } else if (scriptType.indexOf("vert") >= 0) {
      return VERTEX_SHADER;
    }
    return void 0;
  }
  function deleteProgramAndShaders(gl3, program, notThese) {
    const shaders = gl3.getAttachedShaders(program);
    for (const shader of shaders) {
      if (!notThese.has(shader)) {
        gl3.deleteShader(shader);
      }
    }
    gl3.deleteProgram(program);
  }
  var wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));
  function createProgramNoCheck(gl3, shaders, programOptions) {
    const program = gl3.createProgram();
    const {
      attribLocations,
      transformFeedbackVaryings,
      transformFeedbackMode
    } = getProgramOptions(programOptions);
    for (let ndx = 0; ndx < shaders.length; ++ndx) {
      let shader = shaders[ndx];
      if (typeof shader === "string") {
        const elem = getElementById(shader);
        const src = elem ? elem.text : shader;
        let type = gl3[defaultShaderType[ndx]];
        if (elem && elem.type) {
          type = getShaderTypeFromScriptType(gl3, elem.type) || type;
        }
        shader = gl3.createShader(type);
        gl3.shaderSource(shader, prepShaderSource(src).shaderSource);
        gl3.compileShader(shader);
      }
      gl3.attachShader(program, shader);
    }
    Object.entries(attribLocations).forEach(([attrib, loc]) => gl3.bindAttribLocation(program, loc, attrib));
    {
      let varyings = transformFeedbackVaryings;
      if (varyings) {
        if (varyings.attribs) {
          varyings = varyings.attribs;
        }
        if (!Array.isArray(varyings)) {
          varyings = Object.keys(varyings);
        }
        gl3.transformFeedbackVaryings(program, varyings, transformFeedbackMode || SEPARATE_ATTRIBS);
      }
    }
    gl3.linkProgram(program);
    return program;
  }
  function createProgram(gl3, shaders, opt_attribs, opt_locations, opt_errorCallback) {
    const progOptions = getProgramOptions(opt_attribs, opt_locations, opt_errorCallback);
    const shaderSet = new Set(shaders);
    const program = createProgramNoCheck(gl3, shaders, progOptions);
    function hasErrors(gl4, program2) {
      const errors = getProgramErrors(gl4, program2, progOptions.errorCallback);
      if (errors) {
        deleteProgramAndShaders(gl4, program2, shaderSet);
      }
      return errors;
    }
    if (progOptions.callback) {
      waitForProgramLinkCompletionAsync(gl3, program).then(() => {
        const errors = hasErrors(gl3, program);
        progOptions.callback(errors, errors ? void 0 : program);
      });
      return void 0;
    }
    return hasErrors(gl3, program) ? void 0 : program;
  }
  function wrapCallbackFnToAsyncFn(fn) {
    return function(gl3, arg1, ...args) {
      return new Promise((resolve, reject) => {
        const programOptions = getProgramOptions(...args);
        programOptions.callback = (err, program) => {
          if (err) {
            reject(err);
          } else {
            resolve(program);
          }
        };
        fn(gl3, arg1, programOptions);
      });
    };
  }
  var createProgramAsync = wrapCallbackFnToAsyncFn(createProgram);
  var createProgramInfoAsync = wrapCallbackFnToAsyncFn(createProgramInfo);
  async function waitForProgramLinkCompletionAsync(gl3, program) {
    const ext = gl3.getExtension("KHR_parallel_shader_compile");
    const checkFn = ext ? (gl4, program2) => gl4.getProgramParameter(program2, ext.COMPLETION_STATUS_KHR) : () => true;
    let waitTime = 0;
    do {
      await wait(waitTime);
      waitTime = 1e3 / 60;
    } while (!checkFn(gl3, program));
  }
  async function waitForAllProgramsLinkCompletionAsync(gl3, programs) {
    for (const program of Object.values(programs)) {
      await waitForProgramLinkCompletionAsync(gl3, program);
    }
  }
  function getProgramErrors(gl3, program, errFn) {
    errFn = errFn || error;
    const linked = gl3.getProgramParameter(program, LINK_STATUS);
    if (!linked) {
      const lastError = gl3.getProgramInfoLog(program);
      errFn(`Error in program linking: ${lastError}`);
      const shaders = gl3.getAttachedShaders(program);
      const errors = shaders.map((shader) => checkShaderStatus(gl3, gl3.getShaderParameter(shader, gl3.SHADER_TYPE), shader, errFn));
      return `${lastError}
${errors.filter((_) => _).join("\n")}`;
    }
    return void 0;
  }
  function createProgramFromSources(gl3, shaderSources, opt_attribs, opt_locations, opt_errorCallback) {
    return createProgram(gl3, shaderSources, opt_attribs, opt_locations, opt_errorCallback);
  }
  function isBuiltIn(info) {
    const name = info.name;
    return name.startsWith("gl_") || name.startsWith("webgl_");
  }
  var tokenRE = /(\.|\[|]|\w+)/g;
  var isDigit = (s) => s >= "0" && s <= "9";
  function addSetterToUniformTree(fullPath, setter, node, uniformSetters) {
    const tokens = fullPath.split(tokenRE).filter((s) => s !== "");
    let tokenNdx = 0;
    let path = "";
    for (; ; ) {
      const token = tokens[tokenNdx++];
      path += token;
      const isArrayIndex = isDigit(token[0]);
      const accessor = isArrayIndex ? parseInt(token) : token;
      if (isArrayIndex) {
        path += tokens[tokenNdx++];
      }
      const isLastToken = tokenNdx === tokens.length;
      if (isLastToken) {
        node[accessor] = setter;
        break;
      } else {
        const token2 = tokens[tokenNdx++];
        const isArray = token2 === "[";
        const child = node[accessor] || (isArray ? [] : {});
        node[accessor] = child;
        node = child;
        uniformSetters[path] = uniformSetters[path] || /* @__PURE__ */ (function(node2) {
          return function(value) {
            setUniformTree(node2, value);
          };
        })(child);
        path += token2;
      }
    }
  }
  function createUniformSetters(gl3, program) {
    let textureUnit = 0;
    function createUniformSetter(program2, uniformInfo, location2) {
      const isArray = uniformInfo.name.endsWith("[0]");
      const type = uniformInfo.type;
      const typeInfo = typeMap[type];
      if (!typeInfo) {
        throw new Error(`unknown type: 0x${type.toString(16)}`);
      }
      let setter;
      if (typeInfo.bindPoint) {
        const unit = textureUnit;
        textureUnit += uniformInfo.size;
        if (isArray) {
          setter = typeInfo.arraySetter(gl3, type, unit, location2, uniformInfo.size);
        } else {
          setter = typeInfo.setter(gl3, type, unit, location2, uniformInfo.size);
        }
      } else {
        if (typeInfo.arraySetter && isArray) {
          setter = typeInfo.arraySetter(gl3, location2);
        } else {
          setter = typeInfo.setter(gl3, location2);
        }
      }
      setter.location = location2;
      return setter;
    }
    const uniformSetters = {};
    const uniformTree = {};
    const numUniforms = gl3.getProgramParameter(program, ACTIVE_UNIFORMS);
    for (let ii = 0; ii < numUniforms; ++ii) {
      const uniformInfo = gl3.getActiveUniform(program, ii);
      if (isBuiltIn(uniformInfo)) {
        continue;
      }
      let name = uniformInfo.name;
      if (name.endsWith("[0]")) {
        name = name.substr(0, name.length - 3);
      }
      const location2 = gl3.getUniformLocation(program, uniformInfo.name);
      if (location2) {
        const setter = createUniformSetter(program, uniformInfo, location2);
        uniformSetters[name] = setter;
        addSetterToUniformTree(name, setter, uniformTree, uniformSetters);
      }
    }
    return uniformSetters;
  }
  function createTransformFeedbackInfo(gl3, program) {
    const info = {};
    const numVaryings = gl3.getProgramParameter(program, TRANSFORM_FEEDBACK_VARYINGS);
    for (let ii = 0; ii < numVaryings; ++ii) {
      const varying = gl3.getTransformFeedbackVarying(program, ii);
      info[varying.name] = {
        index: ii,
        type: varying.type,
        size: varying.size
      };
    }
    return info;
  }
  function createUniformBlockSpecFromProgram(gl3, program) {
    const numUniforms = gl3.getProgramParameter(program, ACTIVE_UNIFORMS);
    const uniformData = [];
    const uniformIndices = [];
    for (let ii = 0; ii < numUniforms; ++ii) {
      uniformIndices.push(ii);
      uniformData.push({});
      const uniformInfo = gl3.getActiveUniform(program, ii);
      uniformData[ii].name = uniformInfo.name;
    }
    [
      ["UNIFORM_TYPE", "type"],
      ["UNIFORM_SIZE", "size"],
      // num elements
      ["UNIFORM_BLOCK_INDEX", "blockNdx"],
      ["UNIFORM_OFFSET", "offset"]
    ].forEach(function(pair) {
      const pname = pair[0];
      const key = pair[1];
      gl3.getActiveUniforms(program, uniformIndices, gl3[pname]).forEach(function(value, ndx) {
        uniformData[ndx][key] = value;
      });
    });
    const blockSpecs = {};
    const numUniformBlocks = gl3.getProgramParameter(program, ACTIVE_UNIFORM_BLOCKS);
    for (let ii = 0; ii < numUniformBlocks; ++ii) {
      const name = gl3.getActiveUniformBlockName(program, ii);
      const blockSpec = {
        index: gl3.getUniformBlockIndex(program, name),
        usedByVertexShader: gl3.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER),
        usedByFragmentShader: gl3.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER),
        size: gl3.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_DATA_SIZE),
        uniformIndices: gl3.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES)
      };
      blockSpec.used = blockSpec.usedByVertexShader || blockSpec.usedByFragmentShader;
      blockSpecs[name] = blockSpec;
    }
    return {
      blockSpecs,
      uniformData
    };
  }
  function setUniformTree(tree, values) {
    for (const name in values) {
      const prop = tree[name];
      if (typeof prop === "function") {
        prop(values[name]);
      } else {
        setUniformTree(tree[name], values[name]);
      }
    }
  }
  function setUniforms(setters, ...args) {
    const actualSetters = setters.uniformSetters || setters;
    const numArgs = args.length;
    for (let aNdx = 0; aNdx < numArgs; ++aNdx) {
      const values = args[aNdx];
      if (Array.isArray(values)) {
        const numValues = values.length;
        for (let ii = 0; ii < numValues; ++ii) {
          setUniforms(actualSetters, values[ii]);
        }
      } else {
        for (const name in values) {
          const setter = actualSetters[name];
          if (setter) {
            setter(values[name]);
          }
        }
      }
    }
  }
  function createAttributeSetters(gl3, program) {
    const attribSetters = {};
    const numAttribs = gl3.getProgramParameter(program, ACTIVE_ATTRIBUTES);
    for (let ii = 0; ii < numAttribs; ++ii) {
      const attribInfo = gl3.getActiveAttrib(program, ii);
      if (isBuiltIn(attribInfo)) {
        continue;
      }
      const index = gl3.getAttribLocation(program, attribInfo.name);
      const typeInfo = attrTypeMap[attribInfo.type];
      const setter = typeInfo.setter(gl3, index, typeInfo);
      setter.location = index;
      attribSetters[attribInfo.name] = setter;
    }
    return attribSetters;
  }
  function setAttributes(setters, buffers) {
    for (const name in buffers) {
      const setter = setters[name];
      if (setter) {
        setter(buffers[name]);
      }
    }
  }
  function setBuffersAndAttributes(gl3, programInfo, buffers) {
    if (buffers.vertexArrayObject) {
      gl3.bindVertexArray(buffers.vertexArrayObject);
    } else {
      setAttributes(programInfo.attribSetters || programInfo, buffers.attribs);
      if (buffers.indices) {
        gl3.bindBuffer(ELEMENT_ARRAY_BUFFER$1, buffers.indices);
      }
    }
  }
  function createProgramInfoFromProgram(gl3, program) {
    const uniformSetters = createUniformSetters(gl3, program);
    const attribSetters = createAttributeSetters(gl3, program);
    const programInfo = {
      program,
      uniformSetters,
      attribSetters,
      uniformLocations: Object.fromEntries(Object.entries(uniformSetters).map(([k, v]) => [k, v.location])),
      attribLocations: Object.fromEntries(Object.entries(attribSetters).map(([k, v]) => [k, v.location]))
    };
    if (isWebGL2(gl3)) {
      programInfo.uniformBlockSpec = createUniformBlockSpecFromProgram(gl3, program);
      programInfo.transformFeedbackInfo = createTransformFeedbackInfo(gl3, program);
    }
    return programInfo;
  }
  var notIdRE = /\s|{|}|;/;
  function createProgramInfo(gl3, shaderSources, opt_attribs, opt_locations, opt_errorCallback) {
    const progOptions = getProgramOptions(opt_attribs, opt_locations, opt_errorCallback);
    const errors = [];
    shaderSources = shaderSources.map(function(source) {
      if (!notIdRE.test(source)) {
        const script = getElementById(source);
        if (!script) {
          const err = `no element with id: ${source}`;
          progOptions.errorCallback(err);
          errors.push(err);
        } else {
          source = script.text;
        }
      }
      return source;
    });
    if (errors.length) {
      return reportError(progOptions, "");
    }
    const origCallback = progOptions.callback;
    if (origCallback) {
      progOptions.callback = (err, program2) => {
        origCallback(err, err ? void 0 : createProgramInfoFromProgram(gl3, program2));
      };
    }
    const program = createProgramFromSources(gl3, shaderSources, progOptions);
    if (!program) {
      return null;
    }
    return createProgramInfoFromProgram(gl3, program);
  }
  function checkAllPrograms(gl3, programs, programSpecs, noDeleteShadersSet, programOptions) {
    for (const [name, program] of Object.entries(programs)) {
      const options = { ...programOptions };
      const spec = programSpecs[name];
      if (!Array.isArray(spec)) {
        Object.assign(options, spec);
      }
      const errors = getProgramErrors(gl3, program, options.errorCallback);
      if (errors) {
        for (const program2 of Object.values(programs)) {
          const shaders = gl3.getAttachedShaders(program2);
          gl3.deleteProgram(program2);
          for (const shader of shaders) {
            if (!noDeleteShadersSet.has(shader)) {
              gl3.deleteShader(shader);
            }
          }
        }
        return errors;
      }
    }
    return void 0;
  }
  function createPrograms(gl3, programSpecs, programOptions = {}) {
    const noDeleteShadersSet = /* @__PURE__ */ new Set();
    const programs = Object.fromEntries(Object.entries(programSpecs).map(([name, spec]) => {
      const options = { ...programOptions };
      const shaders = Array.isArray(spec) ? spec : spec.shaders;
      if (!Array.isArray(spec)) {
        Object.assign(options, spec);
      }
      shaders.forEach(noDeleteShadersSet.add, noDeleteShadersSet);
      return [name, createProgramNoCheck(gl3, shaders, options)];
    }));
    if (programOptions.callback) {
      waitForAllProgramsLinkCompletionAsync(gl3, programs).then(() => {
        const errors2 = checkAllPrograms(gl3, programs, programSpecs, noDeleteShadersSet, programOptions);
        programOptions.callback(errors2, errors2 ? void 0 : programs);
      });
      return void 0;
    }
    const errors = checkAllPrograms(gl3, programs, programSpecs, noDeleteShadersSet, programOptions);
    return errors ? void 0 : programs;
  }
  function createProgramInfos(gl3, programSpecs, programOptions) {
    programOptions = getProgramOptions(programOptions);
    function createProgramInfosForPrograms(gl4, programs2) {
      return Object.fromEntries(Object.entries(programs2).map(
        ([name, program]) => [name, createProgramInfoFromProgram(gl4, program)]
      ));
    }
    const origCallback = programOptions.callback;
    if (origCallback) {
      programOptions.callback = (err, programs2) => {
        origCallback(err, err ? void 0 : createProgramInfosForPrograms(gl3, programs2));
      };
    }
    const programs = createPrograms(gl3, programSpecs, programOptions);
    if (origCallback || !programs) {
      return void 0;
    }
    return createProgramInfosForPrograms(gl3, programs);
  }
  var createProgramsAsync = wrapCallbackFnToAsyncFn(createPrograms);
  var createProgramInfosAsync = wrapCallbackFnToAsyncFn(createProgramInfos);
  var TRIANGLES = 4;
  var UNSIGNED_SHORT = 5123;
  function drawBufferInfo(gl3, bufferInfo, type, count, offset, instanceCount) {
    type = type === void 0 ? TRIANGLES : type;
    const indices = bufferInfo.indices;
    const elementType = bufferInfo.elementType;
    const numElements = count === void 0 ? bufferInfo.numElements : count;
    offset = offset === void 0 ? 0 : offset;
    if (elementType || indices) {
      if (instanceCount !== void 0) {
        gl3.drawElementsInstanced(type, numElements, elementType === void 0 ? UNSIGNED_SHORT : bufferInfo.elementType, offset, instanceCount);
      } else {
        gl3.drawElements(type, numElements, elementType === void 0 ? UNSIGNED_SHORT : bufferInfo.elementType, offset);
      }
    } else {
      if (instanceCount !== void 0) {
        gl3.drawArraysInstanced(type, offset, numElements, instanceCount);
      } else {
        gl3.drawArrays(type, offset, numElements);
      }
    }
  }
  function drawObjectList(gl3, objectsToDraw) {
    let lastUsedProgramInfo = null;
    let lastUsedBufferInfo = null;
    objectsToDraw.forEach(function(object) {
      if (object.active === false) {
        return;
      }
      const programInfo = object.programInfo;
      const bufferInfo = object.vertexArrayInfo || object.bufferInfo;
      let bindBuffers = false;
      const type = object.type === void 0 ? TRIANGLES : object.type;
      if (programInfo !== lastUsedProgramInfo) {
        lastUsedProgramInfo = programInfo;
        gl3.useProgram(programInfo.program);
        bindBuffers = true;
      }
      if (bindBuffers || bufferInfo !== lastUsedBufferInfo) {
        if (lastUsedBufferInfo && lastUsedBufferInfo.vertexArrayObject && !bufferInfo.vertexArrayObject) {
          gl3.bindVertexArray(null);
        }
        lastUsedBufferInfo = bufferInfo;
        setBuffersAndAttributes(gl3, programInfo, bufferInfo);
      }
      setUniforms(programInfo, object.uniforms);
      drawBufferInfo(gl3, bufferInfo, type, object.count, object.offset, object.instanceCount);
    });
    if (lastUsedBufferInfo && lastUsedBufferInfo.vertexArrayObject) {
      gl3.bindVertexArray(null);
    }
  }
  var DEPTH_COMPONENT = 6402;
  var DEPTH_COMPONENT24 = 33190;
  var DEPTH_COMPONENT32F = 36012;
  var DEPTH24_STENCIL8 = 35056;
  var DEPTH32F_STENCIL8 = 36013;
  var RGBA4 = 32854;
  var RGB5_A1 = 32855;
  var RGB565 = 36194;
  var DEPTH_COMPONENT16 = 33189;
  var STENCIL_INDEX = 6401;
  var STENCIL_INDEX8 = 36168;
  var DEPTH_STENCIL = 34041;
  var DEPTH_ATTACHMENT = 36096;
  var STENCIL_ATTACHMENT = 36128;
  var DEPTH_STENCIL_ATTACHMENT = 33306;
  var attachmentsByFormat = {};
  attachmentsByFormat[DEPTH_STENCIL] = DEPTH_STENCIL_ATTACHMENT;
  attachmentsByFormat[STENCIL_INDEX] = STENCIL_ATTACHMENT;
  attachmentsByFormat[STENCIL_INDEX8] = STENCIL_ATTACHMENT;
  attachmentsByFormat[DEPTH_COMPONENT] = DEPTH_ATTACHMENT;
  attachmentsByFormat[DEPTH_COMPONENT16] = DEPTH_ATTACHMENT;
  attachmentsByFormat[DEPTH_COMPONENT24] = DEPTH_ATTACHMENT;
  attachmentsByFormat[DEPTH_COMPONENT32F] = DEPTH_ATTACHMENT;
  attachmentsByFormat[DEPTH24_STENCIL8] = DEPTH_STENCIL_ATTACHMENT;
  attachmentsByFormat[DEPTH32F_STENCIL8] = DEPTH_STENCIL_ATTACHMENT;
  var renderbufferFormats = {};
  renderbufferFormats[RGBA4] = true;
  renderbufferFormats[RGB5_A1] = true;
  renderbufferFormats[RGB565] = true;
  renderbufferFormats[DEPTH_STENCIL] = true;
  renderbufferFormats[DEPTH_COMPONENT16] = true;
  renderbufferFormats[DEPTH_COMPONENT24] = true;
  renderbufferFormats[DEPTH_COMPONENT32F] = true;
  renderbufferFormats[STENCIL_INDEX] = true;
  renderbufferFormats[STENCIL_INDEX8] = true;
  var defaults = {
    addExtensionsToContext: true
  };
  function setDefaults(newDefaults) {
    copyExistingProperties(newDefaults, defaults);
    setDefaults$2(newDefaults);
    setDefaults$1(newDefaults);
  }
  function resizeCanvasToDisplaySize(canvas, multiplier) {
    multiplier = multiplier || 1;
    multiplier = Math.max(0, multiplier);
    const width = canvas.clientWidth * multiplier | 0;
    const height = canvas.clientHeight * multiplier | 0;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      return true;
    }
    return false;
  }

  // <stdin>
  var chroma = __toESM(require_chroma_min());
  var onePointVS = `
uniform mat4 u_worldViewProjection;

attribute vec4 a_position;
attribute vec2 a_texcoord;

varying vec4 v_position;
varying vec2 v_texCoord;

void main() {
  v_texCoord = a_texcoord;
  gl_Position = u_worldViewProjection * a_position;
}
`;
  var onePointFS = `
precision mediump float;

varying vec4 v_position;
varying vec2 v_texCoord;

uniform vec4 u_diffuseMult;
uniform sampler2D u_diffuse;

void main() {
  vec4 diffuseColor = texture2D(u_diffuse, v_texCoord) * u_diffuseMult;
  if (diffuseColor.a < 0.1) {
    discard;
  }
  gl_FragColor = diffuseColor;
}
`;
  var envMapVS = `
uniform mat4 u_viewInverse;
uniform mat4 u_world;
uniform mat4 u_worldViewProjection;
uniform mat4 u_worldInverseTranspose;

attribute vec4 a_position;
attribute vec3 a_normal;

varying vec3 v_normal;
varying vec3 v_surfaceToView;

void main() {
  v_normal = (u_worldInverseTranspose * vec4(a_normal, 0)).xyz;
  v_surfaceToView = (u_viewInverse[3] - (u_world * a_position)).xyz;
  gl_Position = u_worldViewProjection * a_position;
}
`;
  var envMapFS = `
precision mediump float;

uniform samplerCube u_texture;

varying vec3 v_surfaceToView;
varying vec3 v_normal;

void main() {
  vec3 normal = normalize(v_normal);
  vec3 surfaceToView = normalize(v_surfaceToView);
  vec4 color = textureCube(u_texture, -reflect(surfaceToView, normal));
  gl_FragColor = color;
}
`;
  setDefaults({ attribPrefix: "a_" });
  var m42 = m4;
  var gl2 = document.querySelector("#c").getContext("webgl");
  var onePointProgramInfo = createProgramInfo(gl2, [onePointVS, onePointFS]);
  var envMapProgramInfo = createProgramInfo(gl2, [envMapVS, envMapFS]);
  var shapes = [
    primitives.createCubeBufferInfo(gl2, 2),
    primitives.createSphereBufferInfo(gl2, 1, 24, 12),
    primitives.createPlaneBufferInfo(gl2, 2, 2),
    primitives.createTruncatedConeBufferInfo(gl2, 1, 0, 2, 24, 1)
  ];
  function rand(min, max) {
    if (max === void 0) {
      max = min;
      min = 0;
    }
    return min + Math.random() * (max - min);
  }
  var baseHue = rand(360);
  var camera = m42.identity();
  var view = m42.identity();
  var viewProjection = m42.identity();
  var ctx = document.createElement("canvas").getContext("2d");
  ctx.canvas.width = 64;
  ctx.canvas.height = 64;
  function updateCanvas(time) {
    ctx.fillStyle = "#00f";
    ctx.strokeStyle = "#ff0";
    ctx.lineWidth = 10;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.beginPath();
    ctx.arc(ctx.canvas.width / 2, ctx.canvas.height / 2, ctx.canvas.width / 2.2 * Math.abs(Math.cos(time)), 0, Math.PI * 2);
    ctx.stroke();
  }
  updateCanvas(0);
  var cubemapCtx = document.createElement("canvas").getContext("2d");
  var size = 40;
  cubemapCtx.canvas.width = size * 6;
  cubemapCtx.canvas.height = size;
  cubemapCtx.fillStyle = "#888";
  for (let ff = 0; ff < 6; ++ff) {
    const color = chroma.hsv((baseHue + ff * 10) % 360, 1 - ff / 6, 1);
    cubemapCtx.fillStyle = color.darken().hex();
    cubemapCtx.fillRect(size * ff, 0, size, size);
    cubemapCtx.save();
    cubemapCtx.translate(size * (ff + 0.5), size * 0.5);
    cubemapCtx.beginPath();
    cubemapCtx.arc(0, 0, size * 0.3, 0, Math.PI * 2);
    cubemapCtx.fillStyle = color.hex();
    cubemapCtx.fill();
    cubemapCtx.restore();
  }
  var cubeFaceCanvases = [];
  for (let ff = 0; ff < 6; ++ff) {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx2 = canvas.getContext("2d");
    const color = chroma.hsv((baseHue + ff * 10) % 360, 1 - ff / 6, 1);
    ctx2.fillStyle = color.darken().hex();
    ctx2.fillRect(0, 0, 128, 128);
    ctx2.translate(64, 64);
    ctx2.rotate(Math.PI * 0.25);
    ctx2.fillStyle = color.hex();
    ctx2.fillRect(-40, -40, 80, 80);
    cubeFaceCanvases.push(canvas);
  }
  var textures = createTextures(gl2, {
    // a power of 2 image
    hftIcon: { src: "images/hft-icon-16.png", mag: gl2.NEAREST },
    // a non-power of 2 image
    clover: { src: "images/clover.jpg" },
    // From a canvas
    fromCanvas: { src: ctx.canvas },
    // A cubemap from 6 images
    yokohama: {
      target: gl2.TEXTURE_CUBE_MAP,
      src: [
        "images/yokohama/posx.jpg",
        "images/yokohama/negx.jpg",
        "images/yokohama/posy.jpg",
        "images/yokohama/negy.jpg",
        "images/yokohama/posz.jpg",
        "images/yokohama/negz.jpg"
      ]
    },
    // A cubemap from 1 image (can be 1x6, 2x3, 3x2, 6x1)
    goldengate: {
      target: gl2.TEXTURE_CUBE_MAP,
      src: "images/goldengate.jpg"
    },
    // A 2x2 pixel texture from a JavaScript array
    checker: {
      mag: gl2.NEAREST,
      min: gl2.LINEAR,
      src: [
        255,
        255,
        255,
        255,
        192,
        192,
        192,
        255,
        192,
        192,
        192,
        255,
        255,
        255,
        255,
        255
      ]
    },
    // a 1x8 pixel texture from a typed array.
    stripe: {
      mag: gl2.NEAREST,
      min: gl2.LINEAR,
      format: gl2.LUMINANCE,
      src: new Uint8Array([
        255,
        128,
        255,
        128,
        255,
        128,
        255,
        128
      ]),
      width: 1
    },
    // a cubemap from array
    cubemapFromArray: {
      target: gl2.TEXTURE_CUBE_MAP,
      format: gl2.RGBA,
      src: [
        240,
        128,
        128,
        255,
        128,
        224,
        128,
        255,
        128,
        128,
        208,
        255,
        192,
        128,
        128,
        255,
        128,
        176,
        128,
        255,
        128,
        128,
        0,
        255
      ]
    },
    cubemapFromCanvas: { target: gl2.TEXTURE_CUBE_MAP, src: cubemapCtx.canvas },
    cubemapFrom6Canvases: { target: gl2.TEXTURE_CUBE_MAP, src: cubeFaceCanvases }
  });
  var twoDTextures = [
    textures.checker,
    textures.stripe,
    textures.hftIcon,
    textures.clover,
    textures.fromCanvas
  ];
  var cubeTextures = [
    textures.yokohama,
    textures.goldengate,
    textures.cubemapFromCanvas,
    textures.cubemapFrom6Canvases,
    textures.cubemapFromArray
  ];
  var objects = [];
  var drawObjects = [];
  var numObjects = 100;
  for (let ii = 0; ii < numObjects; ++ii) {
    let uniforms;
    let programInfo;
    let shape;
    const renderType = rand(0, 2) | 0;
    switch (renderType) {
      case 0:
        shape = shapes[ii % shapes.length];
        programInfo = onePointProgramInfo;
        uniforms = {
          u_diffuseMult: chroma.hsv((baseHue + rand(0, 60)) % 360, 0.4, 0.8).gl(),
          u_diffuse: twoDTextures[rand(0, twoDTextures.length) | 0],
          u_viewInverse: camera,
          u_world: m42.identity(),
          u_worldInverseTranspose: m42.identity(),
          u_worldViewProjection: m42.identity()
        };
        break;
      case 1:
        shape = rand(0, 2) < 1 ? shapes[1] : shapes[3];
        programInfo = envMapProgramInfo;
        uniforms = {
          u_texture: cubeTextures[rand(0, cubeTextures.length) | 0],
          u_viewInverse: camera,
          u_world: m42.identity(),
          u_worldInverseTranspose: m42.identity(),
          u_worldViewProjection: m42.identity()
        };
        break;
      default:
        throw "wAT!";
    }
    drawObjects.push({
      programInfo,
      bufferInfo: shape,
      uniforms
    });
    objects.push({
      translation: [rand(-10, 10), rand(-10, 10), rand(-10, 10)],
      ySpeed: rand(0.1, 0.3),
      zSpeed: rand(0.1, 0.3),
      uniforms
    });
  }
  function render(time) {
    time *= 1e-3;
    resizeCanvasToDisplaySize(gl2.canvas);
    gl2.viewport(0, 0, gl2.canvas.width, gl2.canvas.height);
    gl2.enable(gl2.DEPTH_TEST);
    gl2.enable(gl2.BLEND);
    gl2.blendFunc(gl2.SRC_ALPHA, gl2.ONE_MINUS_SRC_ALPHA);
    gl2.clear(gl2.COLOR_BUFFER_BIT | gl2.DEPTH_BUFFER_BIT);
    const radius = 20;
    const orbitSpeed = time * 0.1;
    const projection = m42.perspective(30 * Math.PI / 180, gl2.canvas.clientWidth / gl2.canvas.clientHeight, 0.5, 100);
    const eye = [Math.cos(orbitSpeed) * radius, 4, Math.sin(orbitSpeed) * radius];
    const target = [0, 0, 0];
    const up = [0, 1, 0];
    m42.lookAt(eye, target, up, camera);
    m42.inverse(camera, view);
    m42.multiply(projection, view, viewProjection);
    updateCanvas(time);
    setTextureFromElement(gl2, textures.fromCanvas, ctx.canvas);
    objects.forEach(function(obj) {
      const uni = obj.uniforms;
      const world = uni.u_world;
      m42.identity(world);
      m42.rotateY(world, time * obj.ySpeed, world);
      m42.rotateZ(world, time * obj.zSpeed, world);
      m42.translate(world, obj.translation, world);
      m42.rotateX(world, time, world);
      m42.transpose(m42.inverse(world, uni.u_worldInverseTranspose), uni.u_worldInverseTranspose);
      m42.multiply(viewProjection, uni.u_world, uni.u_worldViewProjection);
    });
    drawObjectList(gl2, drawObjects);
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();
/**
 * chroma.js - JavaScript library for color conversions
 *
 * Copyright (c) 2011-2019, Gregor Aisch
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 * list of conditions and the following disclaimer.
 *
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 * this list of conditions and the following disclaimer in the documentation
 * and/or other materials provided with the distribution.
 *
 * 3. The name Gregor Aisch may not be used to endorse or promote products
 * derived from this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL GREGOR AISCH OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT,
 * INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
 * BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
 * OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
 * NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
 * EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * -------------------------------------------------------
 *
 * chroma.js includes colors from colorbrewer2.org, which are released under
 * the following license:
 *
 * Copyright (c) 2002 Cynthia Brewer, Mark Harrower,
 * and The Pennsylvania State University.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND,
 * either express or implied. See the License for the specific
 * language governing permissions and limitations under the License.
 *
 * ------------------------------------------------------
 *
 * Named colors are taken from X11 Color Names.
 * http://www.w3.org/TR/css3-color/#svg-color
 *
 * @preserve
 */
/*! Bundled license information:

twgl.js/dist/7.x/twgl-full.module.js:
  (* @license twgl.js 7.0.3 Copyright (c) 2015, Gregg Tavares All Rights Reserved.
  Available via the MIT license.
  see: http://github.com/greggman/twgl.js for details *)
*/
