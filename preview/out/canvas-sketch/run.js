var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// node_modules/.pnpm/canvas-sketch@0.7.8/node_modules/canvas-sketch/dist/canvas-sketch.umd.js
var require_canvas_sketch_umd = __commonJS({
  "node_modules/.pnpm/canvas-sketch@0.7.8/node_modules/canvas-sketch/dist/canvas-sketch.umd.js"(exports, module) {
    (function(global2, factory) {
      typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global2 = global2 || self, global2.canvasSketch = factory());
    })(exports, (function() {
      function _defineProperties(e, r) {
        for (var t = 0; t < r.length; t++) {
          var o = r[t];
          o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
        }
      }
      function _createClass(e, r, t) {
        return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
          writable: false
        }), e;
      }
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function(n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      function _toPrimitive(t, r) {
        if ("object" != typeof t || !t) return t;
        var e = t[Symbol.toPrimitive];
        if (void 0 !== e) {
          var i = e.call(t, r || "default");
          if ("object" != typeof i) return i;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return ("string" === r ? String : Number)(t);
      }
      function _toPropertyKey(t) {
        var i = _toPrimitive(t, "string");
        return "symbol" == typeof i ? i : i + "";
      }
      var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
      function createCommonjsModule(fn2) {
        var module2 = { exports: {} };
        return fn2(module2, module2.exports), module2.exports;
      }
      var browser = commonjsGlobal.performance && commonjsGlobal.performance.now ? function now() {
        return performance.now();
      } : Date.now || function now() {
        return +/* @__PURE__ */ new Date();
      };
      var isPromise_1 = isPromise;
      var _default = isPromise;
      function isPromise(obj) {
        return !!obj && (typeof obj === "object" || typeof obj === "function") && typeof obj.then === "function";
      }
      isPromise_1.default = _default;
      var isObject = function isObject2(x) {
        return typeof x === "object" && x !== null;
      };
      var isWindow = function(obj) {
        if (obj == null) {
          return false;
        }
        var o = Object(obj);
        return o === o.window;
      };
      function isNode(val) {
        if (!isObject(val) || !isWindow(window) || typeof window.Node !== "function") {
          return false;
        }
        return typeof val.nodeType === "number" && typeof val.nodeName === "string";
      }
      var isDom = isNode;
      function getClientAPI() {
        return typeof window !== "undefined" && window["canvas-sketch-cli"];
      }
      function defined$1() {
        for (var i = 0; i < arguments.length; i++) {
          if (arguments[i] != null) {
            return arguments[i];
          }
        }
        return void 0;
      }
      function isBrowser() {
        return typeof document !== "undefined";
      }
      function isWebGLContext(ctx) {
        return ctx && typeof ctx.clear === "function" && typeof ctx.clearColor === "function" && typeof ctx.bufferData === "function";
      }
      function is2DContext(ctx) {
        return ctx && typeof ctx.save === "function" && typeof ctx.scale === "function" && typeof ctx.restore === "function";
      }
      function isCanvas(element) {
        return isDom(element) && /canvas/i.test(element.nodeName) && typeof element.getContext === "function";
      }
      var toStr$4 = Object.prototype.toString;
      var isArguments$2 = function isArguments2(value) {
        var str = toStr$4.call(value);
        var isArgs2 = str === "[object Arguments]";
        if (!isArgs2) {
          isArgs2 = str !== "[object Array]" && value !== null && typeof value === "object" && typeof value.length === "number" && value.length >= 0 && toStr$4.call(value.callee) === "[object Function]";
        }
        return isArgs2;
      };
      var keysShim$1;
      if (!Object.keys) {
        var has = Object.prototype.hasOwnProperty;
        var toStr$3 = Object.prototype.toString;
        var isArgs = isArguments$2;
        var isEnumerable = Object.prototype.propertyIsEnumerable;
        var hasDontEnumBug = !isEnumerable.call({ toString: null }, "toString");
        var hasProtoEnumBug = isEnumerable.call(function() {
        }, "prototype");
        var dontEnums = [
          "toString",
          "toLocaleString",
          "valueOf",
          "hasOwnProperty",
          "isPrototypeOf",
          "propertyIsEnumerable",
          "constructor"
        ];
        var equalsConstructorPrototype = function(o) {
          var ctor = o.constructor;
          return ctor && ctor.prototype === o;
        };
        var excludedKeys = {
          $applicationCache: true,
          $console: true,
          $external: true,
          $frame: true,
          $frameElement: true,
          $frames: true,
          $innerHeight: true,
          $innerWidth: true,
          $onmozfullscreenchange: true,
          $onmozfullscreenerror: true,
          $outerHeight: true,
          $outerWidth: true,
          $pageXOffset: true,
          $pageYOffset: true,
          $parent: true,
          $scrollLeft: true,
          $scrollTop: true,
          $scrollX: true,
          $scrollY: true,
          $self: true,
          $webkitIndexedDB: true,
          $webkitStorageInfo: true,
          $window: true
        };
        var hasAutomationEqualityBug = (function() {
          if (typeof window === "undefined") {
            return false;
          }
          for (var k in window) {
            try {
              if (!excludedKeys["$" + k] && has.call(window, k) && window[k] !== null && typeof window[k] === "object") {
                try {
                  equalsConstructorPrototype(window[k]);
                } catch (e) {
                  return true;
                }
              }
            } catch (e) {
              return true;
            }
          }
          return false;
        })();
        var equalsConstructorPrototypeIfNotBuggy = function(o) {
          if (typeof window === "undefined" || !hasAutomationEqualityBug) {
            return equalsConstructorPrototype(o);
          }
          try {
            return equalsConstructorPrototype(o);
          } catch (e) {
            return false;
          }
        };
        keysShim$1 = function keys(object) {
          var isObject2 = object !== null && typeof object === "object";
          var isFunction2 = toStr$3.call(object) === "[object Function]";
          var isArguments2 = isArgs(object);
          var isString = isObject2 && toStr$3.call(object) === "[object String]";
          var theKeys = [];
          if (!isObject2 && !isFunction2 && !isArguments2) {
            throw new TypeError("Object.keys called on a non-object");
          }
          var skipProto = hasProtoEnumBug && isFunction2;
          if (isString && object.length > 0 && !has.call(object, 0)) {
            for (var i = 0; i < object.length; ++i) {
              theKeys.push(String(i));
            }
          }
          if (isArguments2 && object.length > 0) {
            for (var j = 0; j < object.length; ++j) {
              theKeys.push(String(j));
            }
          } else {
            for (var name in object) {
              if (!(skipProto && name === "prototype") && has.call(object, name)) {
                theKeys.push(String(name));
              }
            }
          }
          if (hasDontEnumBug) {
            var skipConstructor = equalsConstructorPrototypeIfNotBuggy(object);
            for (var k = 0; k < dontEnums.length; ++k) {
              if (!(skipConstructor && dontEnums[k] === "constructor") && has.call(object, dontEnums[k])) {
                theKeys.push(dontEnums[k]);
              }
            }
          }
          return theKeys;
        };
      }
      var implementation$3 = keysShim$1;
      var slice = Array.prototype.slice;
      var origKeys = Object.keys;
      var keysShim = origKeys ? function keys(o) {
        return origKeys(o);
      } : implementation$3;
      var originalKeys = Object.keys;
      keysShim.shim = function shimObjectKeys() {
        if (Object.keys) {
          var keysWorksWithArguments = (function() {
            var args = Object.keys(arguments);
            return args && args.length === arguments.length;
          })(1, 2);
          if (!keysWorksWithArguments) {
            Object.keys = function keys(object) {
              if (isArguments$2(object)) {
                return originalKeys(slice.call(object));
              }
              return originalKeys(object);
            };
          }
        } else {
          Object.keys = keysShim;
        }
        return Object.keys || keysShim;
      };
      var objectKeys = keysShim;
      var shams$1 = function hasSymbols2() {
        if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
          return false;
        }
        if (typeof Symbol.iterator === "symbol") {
          return true;
        }
        var obj = {};
        var sym = /* @__PURE__ */ Symbol("test");
        var symObj = Object(sym);
        if (typeof sym === "string") {
          return false;
        }
        if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
          return false;
        }
        if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
          return false;
        }
        var symVal = 42;
        obj[sym] = symVal;
        for (var _ in obj) {
          return false;
        }
        if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
          return false;
        }
        if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
          return false;
        }
        var syms = Object.getOwnPropertySymbols(obj);
        if (syms.length !== 1 || syms[0] !== sym) {
          return false;
        }
        if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
          return false;
        }
        if (typeof Object.getOwnPropertyDescriptor === "function") {
          var descriptor = (
            /** @type {PropertyDescriptor} */
            Object.getOwnPropertyDescriptor(obj, sym)
          );
          if (descriptor.value !== symVal || descriptor.enumerable !== true) {
            return false;
          }
        }
        return true;
      };
      var shams = function hasToStringTagShams() {
        return shams$1() && !!Symbol.toStringTag;
      };
      var esObjectAtoms = Object;
      var esErrors = Error;
      var _eval = EvalError;
      var range = RangeError;
      var ref = ReferenceError;
      var syntax = SyntaxError;
      var type = TypeError;
      var uri = URIError;
      var abs$1 = Math.abs;
      var floor$1 = Math.floor;
      var max$2 = Math.max;
      var min$1 = Math.min;
      var pow$1 = Math.pow;
      var round$2 = Math.round;
      var _isNaN = Number.isNaN || function isNaN2(a) {
        return a !== a;
      };
      var $isNaN = _isNaN;
      var sign$1 = function sign2(number) {
        if ($isNaN(number) || number === 0) {
          return number;
        }
        return number < 0 ? -1 : 1;
      };
      var gOPD$2 = Object.getOwnPropertyDescriptor;
      var require$$0$1 = gOPD$2;
      var $gOPD$1 = require$$0$1;
      if ($gOPD$1) {
        try {
          $gOPD$1([], "length");
        } catch (e) {
          $gOPD$1 = null;
        }
      }
      var gopd = $gOPD$1;
      var $defineProperty$1 = Object.defineProperty || false;
      if ($defineProperty$1) {
        try {
          $defineProperty$1({}, "a", { value: 1 });
        } catch (e) {
          $defineProperty$1 = false;
        }
      }
      var esDefineProperty = $defineProperty$1;
      var origSymbol = typeof Symbol !== "undefined" && Symbol;
      var hasSymbols$2 = function hasNativeSymbols() {
        if (typeof origSymbol !== "function") {
          return false;
        }
        if (typeof Symbol !== "function") {
          return false;
        }
        if (typeof origSymbol("foo") !== "symbol") {
          return false;
        }
        if (typeof /* @__PURE__ */ Symbol("bar") !== "symbol") {
          return false;
        }
        return shams$1();
      };
      var Reflect_getPrototypeOf = typeof Reflect !== "undefined" && Reflect.getPrototypeOf || null;
      var $Object$2 = esObjectAtoms;
      var Object_getPrototypeOf = $Object$2.getPrototypeOf || null;
      var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
      var toStr$2 = Object.prototype.toString;
      var max$1 = Math.max;
      var funcType = "[object Function]";
      var concatty = function concatty2(a, b) {
        var arr = [];
        for (var i = 0; i < a.length; i += 1) {
          arr[i] = a[i];
        }
        for (var j = 0; j < b.length; j += 1) {
          arr[j + a.length] = b[j];
        }
        return arr;
      };
      var slicy = function slicy2(arrLike, offset) {
        var arr = [];
        for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
          arr[j] = arrLike[i];
        }
        return arr;
      };
      var joiny = function(arr, joiner) {
        var str = "";
        for (var i = 0; i < arr.length; i += 1) {
          str += arr[i];
          if (i + 1 < arr.length) {
            str += joiner;
          }
        }
        return str;
      };
      var implementation$2 = function bind(that) {
        var target = this;
        if (typeof target !== "function" || toStr$2.apply(target) !== funcType) {
          throw new TypeError(ERROR_MESSAGE + target);
        }
        var args = slicy(arguments, 1);
        var bound;
        var binder = function() {
          if (this instanceof bound) {
            var result = target.apply(
              this,
              concatty(args, arguments)
            );
            if (Object(result) === result) {
              return result;
            }
            return this;
          }
          return target.apply(
            that,
            concatty(args, arguments)
          );
        };
        var boundLength = max$1(0, target.length - args.length);
        var boundArgs = [];
        for (var i = 0; i < boundLength; i++) {
          boundArgs[i] = "$" + i;
        }
        bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
        if (target.prototype) {
          var Empty = function Empty2() {
          };
          Empty.prototype = target.prototype;
          bound.prototype = new Empty();
          Empty.prototype = null;
        }
        return bound;
      };
      var functionBind = Function.prototype.bind || implementation$2;
      var functionCall = Function.prototype.call;
      var functionApply = Function.prototype.apply;
      var reflectApply = typeof Reflect !== "undefined" && Reflect && Reflect.apply;
      var actualApply = reflectApply || functionBind.call(functionCall, functionApply);
      var $TypeError$1 = type;
      var callBindApplyHelpers = function callBindBasic(args) {
        if (args.length < 1 || typeof args[0] !== "function") {
          throw new $TypeError$1("a function is required");
        }
        return actualApply(functionBind, functionCall, args);
      };
      var gOPD$1 = gopd;
      var hasProtoAccessor;
      try {
        hasProtoAccessor = /** @type {{ __proto__?: typeof Array.prototype }} */
        [].__proto__ === Array.prototype;
      } catch (e) {
        if (!e || typeof e !== "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") {
          throw e;
        }
      }
      var desc = !!hasProtoAccessor && gOPD$1 && gOPD$1(
        Object.prototype,
        /** @type {keyof typeof Object.prototype} */
        "__proto__"
      );
      var $Object$1 = Object;
      var $getPrototypeOf = $Object$1.getPrototypeOf;
      var get = desc && typeof desc.get === "function" ? callBindApplyHelpers([desc.get]) : typeof $getPrototypeOf === "function" ? (
        /** @type {import('./get')} */
        function getDunder(value) {
          return $getPrototypeOf(value == null ? value : $Object$1(value));
        }
      ) : false;
      var getDunderProto = get;
      var getProto = Reflect_getPrototypeOf ? function getProto2(O) {
        return Reflect_getPrototypeOf(O);
      } : Object_getPrototypeOf ? function getProto2(O) {
        if (!O || typeof O !== "object" && typeof O !== "function") {
          throw new TypeError("getProto: not an object");
        }
        return Object_getPrototypeOf(O);
      } : getDunderProto ? function getProto2(O) {
        return getDunderProto(O);
      } : null;
      var call = Function.prototype.call;
      var $hasOwn = Object.prototype.hasOwnProperty;
      var hasown = functionBind.call(call, $hasOwn);
      var $TypeError = esErrors;
      var $EvalError = _eval;
      var $RangeError = range;
      var $ReferenceError = ref;
      var $SyntaxError = syntax;
      var $URIError = uri;
      var abs = abs$1;
      var floor = floor$1;
      var max = max$2;
      var min = min$1;
      var pow = pow$1;
      var round$1 = round$2;
      var sign = sign$1;
      var $defineProperty = esDefineProperty;
      var hasOwn = hasown;
      var undefined$1;
      var $Function = Function;
      var getEvalledConstructor = function(expressionSyntax) {
        try {
          return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
        } catch (e) {
        }
      };
      var throwTypeError = function() {
        throw new $TypeError$1();
      };
      var ThrowTypeError = gOPD$1 ? (function() {
        try {
          arguments.callee;
          return throwTypeError;
        } catch (calleeThrows) {
          try {
            return gOPD$1(arguments, "callee").get;
          } catch (gOPDthrows) {
            return throwTypeError;
          }
        }
      })() : throwTypeError;
      var hasSymbols$1 = hasSymbols$2();
      var needsEval = {};
      var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined$1 : getProto(Uint8Array);
      var INTRINSICS = {
        __proto__: null,
        "%AggregateError%": typeof AggregateError === "undefined" ? undefined$1 : AggregateError,
        "%Array%": Array,
        "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined$1 : ArrayBuffer,
        "%ArrayIteratorPrototype%": hasSymbols$1 && getProto ? getProto([][Symbol.iterator]()) : undefined$1,
        "%AsyncFromSyncIteratorPrototype%": undefined$1,
        "%AsyncFunction%": needsEval,
        "%AsyncGenerator%": needsEval,
        "%AsyncGeneratorFunction%": needsEval,
        "%AsyncIteratorPrototype%": needsEval,
        "%Atomics%": typeof Atomics === "undefined" ? undefined$1 : Atomics,
        "%BigInt%": typeof BigInt === "undefined" ? undefined$1 : BigInt,
        "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined$1 : BigInt64Array,
        "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined$1 : BigUint64Array,
        "%Boolean%": Boolean,
        "%DataView%": typeof DataView === "undefined" ? undefined$1 : DataView,
        "%Date%": Date,
        "%decodeURI%": decodeURI,
        "%decodeURIComponent%": decodeURIComponent,
        "%encodeURI%": encodeURI,
        "%encodeURIComponent%": encodeURIComponent,
        "%Error%": $TypeError,
        "%eval%": eval,
        // eslint-disable-line no-eval
        "%EvalError%": $EvalError,
        "%Float16Array%": typeof Float16Array === "undefined" ? undefined$1 : Float16Array,
        "%Float32Array%": typeof Float32Array === "undefined" ? undefined$1 : Float32Array,
        "%Float64Array%": typeof Float64Array === "undefined" ? undefined$1 : Float64Array,
        "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined$1 : FinalizationRegistry,
        "%Function%": $Function,
        "%GeneratorFunction%": needsEval,
        "%Int8Array%": typeof Int8Array === "undefined" ? undefined$1 : Int8Array,
        "%Int16Array%": typeof Int16Array === "undefined" ? undefined$1 : Int16Array,
        "%Int32Array%": typeof Int32Array === "undefined" ? undefined$1 : Int32Array,
        "%isFinite%": isFinite,
        "%isNaN%": isNaN,
        "%IteratorPrototype%": hasSymbols$1 && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined$1,
        "%JSON%": typeof JSON === "object" ? JSON : undefined$1,
        "%Map%": typeof Map === "undefined" ? undefined$1 : Map,
        "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols$1 || !getProto ? undefined$1 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
        "%Math%": Math,
        "%Number%": Number,
        "%Object%": $Object$2,
        "%Object.getOwnPropertyDescriptor%": gOPD$1,
        "%parseFloat%": parseFloat,
        "%parseInt%": parseInt,
        "%Promise%": typeof Promise === "undefined" ? undefined$1 : Promise,
        "%Proxy%": typeof Proxy === "undefined" ? undefined$1 : Proxy,
        "%RangeError%": $RangeError,
        "%ReferenceError%": $ReferenceError,
        "%Reflect%": typeof Reflect === "undefined" ? undefined$1 : Reflect,
        "%RegExp%": RegExp,
        "%Set%": typeof Set === "undefined" ? undefined$1 : Set,
        "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols$1 || !getProto ? undefined$1 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
        "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined$1 : SharedArrayBuffer,
        "%String%": String,
        "%StringIteratorPrototype%": hasSymbols$1 && getProto ? getProto(""[Symbol.iterator]()) : undefined$1,
        "%Symbol%": hasSymbols$1 ? Symbol : undefined$1,
        "%SyntaxError%": $SyntaxError,
        "%ThrowTypeError%": ThrowTypeError,
        "%TypedArray%": TypedArray,
        "%TypeError%": $TypeError$1,
        "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined$1 : Uint8Array,
        "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined$1 : Uint8ClampedArray,
        "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined$1 : Uint16Array,
        "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined$1 : Uint32Array,
        "%URIError%": $URIError,
        "%WeakMap%": typeof WeakMap === "undefined" ? undefined$1 : WeakMap,
        "%WeakRef%": typeof WeakRef === "undefined" ? undefined$1 : WeakRef,
        "%WeakSet%": typeof WeakSet === "undefined" ? undefined$1 : WeakSet,
        "%Function.prototype.call%": functionCall,
        "%Function.prototype.apply%": functionApply,
        "%Object.defineProperty%": $defineProperty,
        "%Object.getPrototypeOf%": Object_getPrototypeOf,
        "%Math.abs%": abs,
        "%Math.floor%": floor,
        "%Math.max%": max,
        "%Math.min%": min,
        "%Math.pow%": pow,
        "%Math.round%": round$1,
        "%Math.sign%": sign,
        "%Reflect.getPrototypeOf%": Reflect_getPrototypeOf
      };
      if (getProto) {
        try {
          null.error;
        } catch (e) {
          var errorProto = getProto(getProto(e));
          INTRINSICS["%Error.prototype%"] = errorProto;
        }
      }
      var doEval = function doEval2(name) {
        var value;
        if (name === "%AsyncFunction%") {
          value = getEvalledConstructor("async function () {}");
        } else if (name === "%GeneratorFunction%") {
          value = getEvalledConstructor("function* () {}");
        } else if (name === "%AsyncGeneratorFunction%") {
          value = getEvalledConstructor("async function* () {}");
        } else if (name === "%AsyncGenerator%") {
          var fn2 = doEval2("%AsyncGeneratorFunction%");
          if (fn2) {
            value = fn2.prototype;
          }
        } else if (name === "%AsyncIteratorPrototype%") {
          var gen = doEval2("%AsyncGenerator%");
          if (gen && getProto) {
            value = getProto(gen.prototype);
          }
        }
        INTRINSICS[name] = value;
        return value;
      };
      var LEGACY_ALIASES = {
        __proto__: null,
        "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
        "%ArrayPrototype%": ["Array", "prototype"],
        "%ArrayProto_entries%": ["Array", "prototype", "entries"],
        "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
        "%ArrayProto_keys%": ["Array", "prototype", "keys"],
        "%ArrayProto_values%": ["Array", "prototype", "values"],
        "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
        "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
        "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
        "%BooleanPrototype%": ["Boolean", "prototype"],
        "%DataViewPrototype%": ["DataView", "prototype"],
        "%DatePrototype%": ["Date", "prototype"],
        "%ErrorPrototype%": ["Error", "prototype"],
        "%EvalErrorPrototype%": ["EvalError", "prototype"],
        "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
        "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
        "%FunctionPrototype%": ["Function", "prototype"],
        "%Generator%": ["GeneratorFunction", "prototype"],
        "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
        "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
        "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
        "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
        "%JSONParse%": ["JSON", "parse"],
        "%JSONStringify%": ["JSON", "stringify"],
        "%MapPrototype%": ["Map", "prototype"],
        "%NumberPrototype%": ["Number", "prototype"],
        "%ObjectPrototype%": ["Object", "prototype"],
        "%ObjProto_toString%": ["Object", "prototype", "toString"],
        "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
        "%PromisePrototype%": ["Promise", "prototype"],
        "%PromiseProto_then%": ["Promise", "prototype", "then"],
        "%Promise_all%": ["Promise", "all"],
        "%Promise_reject%": ["Promise", "reject"],
        "%Promise_resolve%": ["Promise", "resolve"],
        "%RangeErrorPrototype%": ["RangeError", "prototype"],
        "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
        "%RegExpPrototype%": ["RegExp", "prototype"],
        "%SetPrototype%": ["Set", "prototype"],
        "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
        "%StringPrototype%": ["String", "prototype"],
        "%SymbolPrototype%": ["Symbol", "prototype"],
        "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
        "%TypedArrayPrototype%": ["TypedArray", "prototype"],
        "%TypeErrorPrototype%": ["TypeError", "prototype"],
        "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
        "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
        "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
        "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
        "%URIErrorPrototype%": ["URIError", "prototype"],
        "%WeakMapPrototype%": ["WeakMap", "prototype"],
        "%WeakSetPrototype%": ["WeakSet", "prototype"]
      };
      var $concat = functionBind.call(functionCall, Array.prototype.concat);
      var $spliceApply = functionBind.call(functionApply, Array.prototype.splice);
      var $replace = functionBind.call(functionCall, String.prototype.replace);
      var $strSlice = functionBind.call(functionCall, String.prototype.slice);
      var $exec$1 = functionBind.call(functionCall, RegExp.prototype.exec);
      var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
      var reEscapeChar = /\\(\\)?/g;
      var stringToPath = function stringToPath2(string) {
        var first = $strSlice(string, 0, 1);
        var last = $strSlice(string, -1);
        if (first === "%" && last !== "%") {
          throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
        } else if (last === "%" && first !== "%") {
          throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
        }
        var result = [];
        $replace(string, rePropName, function(match, number, quote, subString) {
          result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
        });
        return result;
      };
      var getBaseIntrinsic = function getBaseIntrinsic2(name, allowMissing) {
        var intrinsicName = name;
        var alias;
        if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
          alias = LEGACY_ALIASES[intrinsicName];
          intrinsicName = "%" + alias[0] + "%";
        }
        if (hasOwn(INTRINSICS, intrinsicName)) {
          var value = INTRINSICS[intrinsicName];
          if (value === needsEval) {
            value = doEval(intrinsicName);
          }
          if (typeof value === "undefined" && !allowMissing) {
            throw new $TypeError$1("intrinsic " + name + " exists, but is not available. Please file an issue!");
          }
          return {
            alias,
            name: intrinsicName,
            value
          };
        }
        throw new $SyntaxError("intrinsic " + name + " does not exist!");
      };
      var getIntrinsic = function GetIntrinsic2(name, allowMissing) {
        if (typeof name !== "string" || name.length === 0) {
          throw new $TypeError$1("intrinsic name must be a non-empty string");
        }
        if (arguments.length > 1 && typeof allowMissing !== "boolean") {
          throw new $TypeError$1('"allowMissing" argument must be a boolean');
        }
        if ($exec$1(/^%?[^%]*%?$/, name) === null) {
          throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
        }
        var parts = stringToPath(name);
        var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
        var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
        var intrinsicRealName = intrinsic.name;
        var value = intrinsic.value;
        var skipFurtherCaching = false;
        var alias = intrinsic.alias;
        if (alias) {
          intrinsicBaseName = alias[0];
          $spliceApply(parts, $concat([0, 1], alias));
        }
        for (var i = 1, isOwn = true; i < parts.length; i += 1) {
          var part = parts[i];
          var first = $strSlice(part, 0, 1);
          var last = $strSlice(part, -1);
          if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
            throw new $SyntaxError("property names with quotes must have matching quotes");
          }
          if (part === "constructor" || !isOwn) {
            skipFurtherCaching = true;
          }
          intrinsicBaseName += "." + part;
          intrinsicRealName = "%" + intrinsicBaseName + "%";
          if (hasOwn(INTRINSICS, intrinsicRealName)) {
            value = INTRINSICS[intrinsicRealName];
          } else if (value != null) {
            if (!(part in value)) {
              if (!allowMissing) {
                throw new $TypeError$1("base intrinsic for " + name + " exists, but the property is not available.");
              }
              return void undefined$1;
            }
            if (gOPD$1 && i + 1 >= parts.length) {
              var desc2 = gOPD$1(value, part);
              isOwn = !!desc2;
              if (isOwn && "get" in desc2 && !("originalValue" in desc2.get)) {
                value = desc2.get;
              } else {
                value = value[part];
              }
            } else {
              isOwn = hasOwn(value, part);
              value = value[part];
            }
            if (isOwn && !skipFurtherCaching) {
              INTRINSICS[intrinsicRealName] = value;
            }
          }
        }
        return value;
      };
      var GetIntrinsic = getIntrinsic;
      var $indexOf = callBindApplyHelpers([GetIntrinsic("%String.prototype.indexOf%")]);
      var callBound$1 = function callBoundIntrinsic(name, allowMissing) {
        var intrinsic = (
          /** @type {(this: unknown, ...args: unknown[]) => unknown} */
          GetIntrinsic(name, !!allowMissing)
        );
        if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
          return callBindApplyHelpers(
            /** @type {const} */
            [intrinsic]
          );
        }
        return intrinsic;
      };
      var callBound = callBound$1;
      var hasToStringTag$2 = shams();
      var $toString$1 = callBound("Object.prototype.toString");
      var isStandardArguments = function isArguments2(value) {
        if (hasToStringTag$2 && value && typeof value === "object" && Symbol.toStringTag in value) {
          return false;
        }
        return $toString$1(value) === "[object Arguments]";
      };
      var isLegacyArguments = function isArguments2(value) {
        if (isStandardArguments(value)) {
          return true;
        }
        return value !== null && typeof value === "object" && "length" in value && typeof value.length === "number" && value.length >= 0 && $toString$1(value) !== "[object Array]" && "callee" in value && $toString$1(value.callee) === "[object Function]";
      };
      var supportsStandardArguments = (function() {
        return isStandardArguments(arguments);
      })();
      isStandardArguments.isLegacyArguments = isLegacyArguments;
      var isArguments$1 = supportsStandardArguments ? isStandardArguments : isLegacyArguments;
      var defineDataProperty = function defineDataProperty2(obj, property, value) {
        if (!obj || typeof obj !== "object" && typeof obj !== "function") {
          throw new $TypeError$1("`obj` must be an object or a function`");
        }
        if (typeof property !== "string" && typeof property !== "symbol") {
          throw new $TypeError$1("`property` must be a string or a symbol`");
        }
        if (arguments.length > 3 && typeof arguments[3] !== "boolean" && arguments[3] !== null) {
          throw new $TypeError$1("`nonEnumerable`, if provided, must be a boolean or null");
        }
        if (arguments.length > 4 && typeof arguments[4] !== "boolean" && arguments[4] !== null) {
          throw new $TypeError$1("`nonWritable`, if provided, must be a boolean or null");
        }
        if (arguments.length > 5 && typeof arguments[5] !== "boolean" && arguments[5] !== null) {
          throw new $TypeError$1("`nonConfigurable`, if provided, must be a boolean or null");
        }
        if (arguments.length > 6 && typeof arguments[6] !== "boolean") {
          throw new $TypeError$1("`loose`, if provided, must be a boolean");
        }
        var nonEnumerable = arguments.length > 3 ? arguments[3] : null;
        var nonWritable = arguments.length > 4 ? arguments[4] : null;
        var nonConfigurable = arguments.length > 5 ? arguments[5] : null;
        var loose = arguments.length > 6 ? arguments[6] : false;
        var desc2 = !!gOPD$1 && gOPD$1(obj, property);
        if ($defineProperty) {
          $defineProperty(obj, property, {
            configurable: nonConfigurable === null && desc2 ? desc2.configurable : !nonConfigurable,
            enumerable: nonEnumerable === null && desc2 ? desc2.enumerable : !nonEnumerable,
            value,
            writable: nonWritable === null && desc2 ? desc2.writable : !nonWritable
          });
        } else if (loose || !nonEnumerable && !nonWritable && !nonConfigurable) {
          obj[property] = value;
        } else {
          throw new $SyntaxError("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
        }
      };
      var hasPropertyDescriptors = function hasPropertyDescriptors2() {
        return !!$defineProperty;
      };
      hasPropertyDescriptors.hasArrayLengthDefineBug = function hasArrayLengthDefineBug() {
        if (!$defineProperty) {
          return null;
        }
        try {
          return $defineProperty([], "length", { value: 1 }).length !== 1;
        } catch (e) {
          return true;
        }
      };
      var hasPropertyDescriptors_1 = hasPropertyDescriptors;
      var define2 = defineDataProperty;
      var require$$0 = hasPropertyDescriptors_1;
      var hasSymbols = typeof Symbol === "function" && typeof /* @__PURE__ */ Symbol("foo") === "symbol";
      var toStr$1 = Object.prototype.toString;
      var concat = Array.prototype.concat;
      var isFunction = function(fn2) {
        return typeof fn2 === "function" && toStr$1.call(fn2) === "[object Function]";
      };
      var supportsDescriptors$2 = require$$0();
      var defineProperty$1 = function(object, name, value, predicate) {
        if (name in object) {
          if (predicate === true) {
            if (object[name] === value) {
              return;
            }
          } else if (!isFunction(predicate) || !predicate()) {
            return;
          }
        }
        if (supportsDescriptors$2) {
          define2(object, name, value, true);
        } else {
          define2(object, name, value);
        }
      };
      var defineProperties = function(object, map) {
        var predicates = arguments.length > 2 ? arguments[2] : {};
        var props = objectKeys(map);
        if (hasSymbols) {
          props = concat.call(props, Object.getOwnPropertySymbols(map));
        }
        for (var i = 0; i < props.length; i += 1) {
          defineProperty$1(object, props[i], map[props[i]], predicates[props[i]]);
        }
      };
      defineProperties.supportsDescriptors = !!supportsDescriptors$2;
      var defineProperties_1 = defineProperties;
      var hasDescriptors$1 = require$$0();
      var $floor = GetIntrinsic("%Math.floor%");
      var setFunctionLength$1 = function setFunctionLength2(fn2, length) {
        if (typeof fn2 !== "function") {
          throw new $TypeError$1("`fn` is not a function");
        }
        if (typeof length !== "number" || length < 0 || length > 4294967295 || $floor(length) !== length) {
          throw new $TypeError$1("`length` must be a positive 32-bit integer");
        }
        var loose = arguments.length > 2 && !!arguments[2];
        var functionLengthIsConfigurable = true;
        var functionLengthIsWritable = true;
        if ("length" in fn2 && gOPD$1) {
          var desc2 = gOPD$1(fn2, "length");
          if (desc2 && !desc2.configurable) {
            functionLengthIsConfigurable = false;
          }
          if (desc2 && !desc2.writable) {
            functionLengthIsWritable = false;
          }
        }
        if (functionLengthIsConfigurable || functionLengthIsWritable || !loose) {
          if (hasDescriptors$1) {
            define2(
              /** @type {Parameters<define>[0]} */
              fn2,
              "length",
              length,
              true,
              true
            );
          } else {
            define2(
              /** @type {Parameters<define>[0]} */
              fn2,
              "length",
              length
            );
          }
        }
        return fn2;
      };
      var applyBind = function applyBind2() {
        return actualApply(functionBind, functionApply, arguments);
      };
      var setFunctionLength = setFunctionLength$1;
      var callBind = createCommonjsModule(function(module2) {
        module2.exports = function callBind2(originalFunction) {
          var func = callBindApplyHelpers(arguments);
          var adjustedLength = 1 + originalFunction.length - (arguments.length - 1);
          return setFunctionLength(
            func,
            adjustedLength > 0 ? adjustedLength : 0,
            true
          );
        };
        if ($defineProperty) {
          $defineProperty(module2.exports, "apply", { value: applyBind });
        } else {
          module2.exports.apply = applyBind;
        }
      });
      var numberIsNaN = function(value) {
        return value !== value;
      };
      var implementation$1 = function is(a, b) {
        if (a === 0 && b === 0) {
          return 1 / a === 1 / b;
        }
        if (a === b) {
          return true;
        }
        if (numberIsNaN(a) && numberIsNaN(b)) {
          return true;
        }
        return false;
      };
      var polyfill$2 = function getPolyfill() {
        return typeof Object.is === "function" ? Object.is : implementation$1;
      };
      var shim$1 = function shimObjectIs() {
        var polyfill2 = polyfill$2();
        defineProperties_1(Object, { is: polyfill2 }, {
          is: function testObjectIs() {
            return Object.is !== polyfill2;
          }
        });
        return polyfill2;
      };
      var polyfill$1 = callBind(polyfill$2(), Object);
      defineProperties_1(polyfill$1, {
        getPolyfill: polyfill$2,
        implementation: implementation$1,
        shim: shim$1
      });
      var objectIs = polyfill$1;
      var hasToStringTag$1 = shams();
      var fn;
      if (hasToStringTag$1) {
        var $exec = callBound("RegExp.prototype.exec");
        var isRegexMarker = {};
        var throwRegexMarker = function() {
          throw isRegexMarker;
        };
        var badStringifier = {
          toString: throwRegexMarker,
          valueOf: throwRegexMarker
        };
        if (typeof Symbol.toPrimitive === "symbol") {
          badStringifier[Symbol.toPrimitive] = throwRegexMarker;
        }
        fn = function isRegex2(value) {
          if (!value || typeof value !== "object") {
            return false;
          }
          var descriptor = (
            /** @type {NonNullable<typeof gOPD>} */
            gOPD$1(
              /** @type {{ lastIndex?: unknown }} */
              value,
              "lastIndex"
            )
          );
          var hasLastIndexDataProperty = descriptor && hasOwn(descriptor, "value");
          if (!hasLastIndexDataProperty) {
            return false;
          }
          try {
            $exec(
              value,
              /** @type {string} */
              /** @type {unknown} */
              badStringifier
            );
          } catch (e) {
            return e === isRegexMarker;
          }
        };
      } else {
        var $toString = callBound("Object.prototype.toString");
        var regexClass = "[object RegExp]";
        fn = function isRegex2(value) {
          if (!value || typeof value !== "object" && typeof value !== "function") {
            return false;
          }
          return $toString(value) === regexClass;
        };
      }
      var isRegex = fn;
      var functionsHaveNames = function functionsHaveNames2() {
        return typeof function f() {
        }.name === "string";
      };
      var gOPD = Object.getOwnPropertyDescriptor;
      if (gOPD) {
        try {
          gOPD([], "length");
        } catch (e) {
          gOPD = null;
        }
      }
      functionsHaveNames.functionsHaveConfigurableNames = function functionsHaveConfigurableNames2() {
        if (!functionsHaveNames() || !gOPD) {
          return false;
        }
        var desc2 = gOPD(function() {
        }, "name");
        return !!desc2 && !!desc2.configurable;
      };
      var $bind = Function.prototype.bind;
      functionsHaveNames.boundFunctionsHaveNames = function boundFunctionsHaveNames() {
        return functionsHaveNames() && typeof $bind === "function" && function f() {
        }.bind().name !== "";
      };
      var functionsHaveNames_1 = functionsHaveNames;
      var hasDescriptors = require$$0();
      var functionsHaveConfigurableNames = functionsHaveNames_1.functionsHaveConfigurableNames();
      var setFunctionName = function setFunctionName2(fn2, name) {
        if (typeof fn2 !== "function") {
          throw new $TypeError$1("`fn` is not a function");
        }
        var loose = arguments.length > 2 && !!arguments[2];
        if (!loose || functionsHaveConfigurableNames) {
          if (hasDescriptors) {
            define2(
              /** @type {Parameters<define>[0]} */
              fn2,
              "name",
              name,
              true,
              true
            );
          } else {
            define2(
              /** @type {Parameters<define>[0]} */
              fn2,
              "name",
              name
            );
          }
        }
        return fn2;
      };
      var $Object = Object;
      var implementation = setFunctionName(function flags() {
        if (this == null || this !== $Object(this)) {
          throw new $TypeError$1("RegExp.prototype.flags getter called on non-object");
        }
        var result = "";
        if (this.hasIndices) {
          result += "d";
        }
        if (this.global) {
          result += "g";
        }
        if (this.ignoreCase) {
          result += "i";
        }
        if (this.multiline) {
          result += "m";
        }
        if (this.dotAll) {
          result += "s";
        }
        if (this.unicode) {
          result += "u";
        }
        if (this.unicodeSets) {
          result += "v";
        }
        if (this.sticky) {
          result += "y";
        }
        return result;
      }, "get flags", true);
      var supportsDescriptors$1 = defineProperties_1.supportsDescriptors;
      var $gOPD = Object.getOwnPropertyDescriptor;
      var polyfill = function getPolyfill() {
        if (supportsDescriptors$1 && /a/mig.flags === "gim") {
          var descriptor = $gOPD(RegExp.prototype, "flags");
          if (descriptor && typeof descriptor.get === "function" && "dotAll" in RegExp.prototype && "hasIndices" in RegExp.prototype) {
            var calls = "";
            var o = {};
            Object.defineProperty(o, "hasIndices", {
              get: function() {
                calls += "d";
              }
            });
            Object.defineProperty(o, "sticky", {
              get: function() {
                calls += "y";
              }
            });
            descriptor.get.call(o);
            if (calls === "dy") {
              return descriptor.get;
            }
          }
        }
        return implementation;
      };
      var supportsDescriptors = defineProperties_1.supportsDescriptors;
      var defineProperty = Object.defineProperty;
      var regex = /a/;
      var shim = function shimFlags() {
        if (!supportsDescriptors || !getProto) {
          throw new $TypeError("RegExp.prototype.flags requires a true ES5 environment that supports property descriptors");
        }
        var polyfill$12 = polyfill();
        var proto = getProto(regex);
        var descriptor = gOPD$1(proto, "flags");
        if (!descriptor || descriptor.get !== polyfill$12) {
          defineProperty(proto, "flags", {
            configurable: true,
            enumerable: false,
            get: polyfill$12
          });
        }
        return polyfill$12;
      };
      var flagsBound = callBind(polyfill());
      defineProperties_1(flagsBound, {
        getPolyfill: polyfill,
        implementation,
        shim
      });
      var regexp_prototype_flags = flagsBound;
      var getDay = callBound("Date.prototype.getDay");
      var tryDateObject = function tryDateGetDayCall(value) {
        try {
          getDay(value);
          return true;
        } catch (e) {
          return false;
        }
      };
      var toStr = callBound("Object.prototype.toString");
      var dateClass = "[object Date]";
      var hasToStringTag = shams();
      var isDateObject = function isDateObject2(value) {
        if (typeof value !== "object" || value === null) {
          return false;
        }
        return hasToStringTag ? tryDateObject(value) : toStr(value) === dateClass;
      };
      var isArguments = isArguments$1;
      var isDate = isDateObject;
      var getTime = Date.prototype.getTime;
      function deepEqual(actual, expected, options) {
        var opts = options || {};
        if (opts.strict ? objectIs(actual, expected) : actual === expected) {
          return true;
        }
        if (!actual || !expected || typeof actual !== "object" && typeof expected !== "object") {
          return opts.strict ? objectIs(actual, expected) : actual == expected;
        }
        return objEquiv(actual, expected, opts);
      }
      function isUndefinedOrNull(value) {
        return value === null || value === void 0;
      }
      function isBuffer(x) {
        if (!x || typeof x !== "object" || typeof x.length !== "number") {
          return false;
        }
        if (typeof x.copy !== "function" || typeof x.slice !== "function") {
          return false;
        }
        if (x.length > 0 && typeof x[0] !== "number") {
          return false;
        }
        return true;
      }
      function objEquiv(a, b, opts) {
        var i, key;
        if (typeof a !== typeof b) {
          return false;
        }
        if (isUndefinedOrNull(a) || isUndefinedOrNull(b)) {
          return false;
        }
        if (a.prototype !== b.prototype) {
          return false;
        }
        if (isArguments(a) !== isArguments(b)) {
          return false;
        }
        var aIsRegex = isRegex(a);
        var bIsRegex = isRegex(b);
        if (aIsRegex !== bIsRegex) {
          return false;
        }
        if (aIsRegex || bIsRegex) {
          return a.source === b.source && regexp_prototype_flags(a) === regexp_prototype_flags(b);
        }
        if (isDate(a) && isDate(b)) {
          return getTime.call(a) === getTime.call(b);
        }
        var aIsBuffer = isBuffer(a);
        var bIsBuffer = isBuffer(b);
        if (aIsBuffer !== bIsBuffer) {
          return false;
        }
        if (aIsBuffer || bIsBuffer) {
          if (a.length !== b.length) {
            return false;
          }
          for (i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) {
              return false;
            }
          }
          return true;
        }
        if (typeof a !== typeof b) {
          return false;
        }
        try {
          var ka = objectKeys(a);
          var kb = objectKeys(b);
        } catch (e) {
          return false;
        }
        if (ka.length !== kb.length) {
          return false;
        }
        ka.sort();
        kb.sort();
        for (i = ka.length - 1; i >= 0; i--) {
          if (ka[i] != kb[i]) {
            return false;
          }
        }
        for (i = ka.length - 1; i >= 0; i--) {
          key = ka[i];
          if (!deepEqual(a[key], b[key], opts)) {
            return false;
          }
        }
        return true;
      }
      var deepEqual_1 = deepEqual;
      var dateformat = createCommonjsModule(function(module2, exports2) {
        (function(global2) {
          var dateFormat = /* @__PURE__ */ (function() {
            var token = /d{1,4}|m{1,4}|yy(?:yy)?|([HhMsTt])\1?|[LloSZWN]|"[^"]*"|'[^']*'/g;
            var timezone = /\b(?:[PMCEA][SDP]T|(?:Pacific|Mountain|Central|Eastern|Atlantic) (?:Standard|Daylight|Prevailing) Time|(?:GMT|UTC)(?:[-+]\d{4})?)\b/g;
            var timezoneClip = /[^-+\dA-Z]/g;
            return function(date, mask, utc, gmt) {
              if (arguments.length === 1 && kindOf(date) === "string" && !/\d/.test(date)) {
                mask = date;
                date = void 0;
              }
              date = date || /* @__PURE__ */ new Date();
              if (!(date instanceof Date)) {
                date = new Date(date);
              }
              if (isNaN(date)) {
                throw TypeError("Invalid date");
              }
              mask = String(dateFormat.masks[mask] || mask || dateFormat.masks["default"]);
              var maskSlice = mask.slice(0, 4);
              if (maskSlice === "UTC:" || maskSlice === "GMT:") {
                mask = mask.slice(4);
                utc = true;
                if (maskSlice === "GMT:") {
                  gmt = true;
                }
              }
              var _ = utc ? "getUTC" : "get";
              var d = date[_ + "Date"]();
              var D = date[_ + "Day"]();
              var m = date[_ + "Month"]();
              var y = date[_ + "FullYear"]();
              var H = date[_ + "Hours"]();
              var M = date[_ + "Minutes"]();
              var s = date[_ + "Seconds"]();
              var L = date[_ + "Milliseconds"]();
              var o = utc ? 0 : date.getTimezoneOffset();
              var W = getWeek(date);
              var N = getDayOfWeek(date);
              var flags = {
                d,
                dd: pad(d),
                ddd: dateFormat.i18n.dayNames[D],
                dddd: dateFormat.i18n.dayNames[D + 7],
                m: m + 1,
                mm: pad(m + 1),
                mmm: dateFormat.i18n.monthNames[m],
                mmmm: dateFormat.i18n.monthNames[m + 12],
                yy: String(y).slice(2),
                yyyy: y,
                h: H % 12 || 12,
                hh: pad(H % 12 || 12),
                H,
                HH: pad(H),
                M,
                MM: pad(M),
                s,
                ss: pad(s),
                l: pad(L, 3),
                L: pad(Math.round(L / 10)),
                t: H < 12 ? dateFormat.i18n.timeNames[0] : dateFormat.i18n.timeNames[1],
                tt: H < 12 ? dateFormat.i18n.timeNames[2] : dateFormat.i18n.timeNames[3],
                T: H < 12 ? dateFormat.i18n.timeNames[4] : dateFormat.i18n.timeNames[5],
                TT: H < 12 ? dateFormat.i18n.timeNames[6] : dateFormat.i18n.timeNames[7],
                Z: gmt ? "GMT" : utc ? "UTC" : (String(date).match(timezone) || [""]).pop().replace(timezoneClip, ""),
                o: (o > 0 ? "-" : "+") + pad(Math.floor(Math.abs(o) / 60) * 100 + Math.abs(o) % 60, 4),
                S: ["th", "st", "nd", "rd"][d % 10 > 3 ? 0 : (d % 100 - d % 10 != 10) * d % 10],
                W,
                N
              };
              return mask.replace(token, function(match) {
                if (match in flags) {
                  return flags[match];
                }
                return match.slice(1, match.length - 1);
              });
            };
          })();
          dateFormat.masks = {
            "default": "ddd mmm dd yyyy HH:MM:ss",
            "shortDate": "m/d/yy",
            "mediumDate": "mmm d, yyyy",
            "longDate": "mmmm d, yyyy",
            "fullDate": "dddd, mmmm d, yyyy",
            "shortTime": "h:MM TT",
            "mediumTime": "h:MM:ss TT",
            "longTime": "h:MM:ss TT Z",
            "isoDate": "yyyy-mm-dd",
            "isoTime": "HH:MM:ss",
            "isoDateTime": "yyyy-mm-dd'T'HH:MM:sso",
            "isoUtcDateTime": "UTC:yyyy-mm-dd'T'HH:MM:ss'Z'",
            "expiresHeaderFormat": "ddd, dd mmm yyyy HH:MM:ss Z"
          };
          dateFormat.i18n = {
            dayNames: [
              "Sun",
              "Mon",
              "Tue",
              "Wed",
              "Thu",
              "Fri",
              "Sat",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday"
            ],
            monthNames: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December"
            ],
            timeNames: [
              "a",
              "p",
              "am",
              "pm",
              "A",
              "P",
              "AM",
              "PM"
            ]
          };
          function pad(val, len) {
            val = String(val);
            len = len || 2;
            while (val.length < len) {
              val = "0" + val;
            }
            return val;
          }
          function getWeek(date) {
            var targetThursday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
            targetThursday.setDate(targetThursday.getDate() - (targetThursday.getDay() + 6) % 7 + 3);
            var firstThursday = new Date(targetThursday.getFullYear(), 0, 4);
            firstThursday.setDate(firstThursday.getDate() - (firstThursday.getDay() + 6) % 7 + 3);
            var ds = targetThursday.getTimezoneOffset() - firstThursday.getTimezoneOffset();
            targetThursday.setHours(targetThursday.getHours() - ds);
            var weekDiff = (targetThursday - firstThursday) / (864e5 * 7);
            return 1 + Math.floor(weekDiff);
          }
          function getDayOfWeek(date) {
            var dow = date.getDay();
            if (dow === 0) {
              dow = 7;
            }
            return dow;
          }
          function kindOf(val) {
            if (val === null) {
              return "null";
            }
            if (val === void 0) {
              return "undefined";
            }
            if (typeof val !== "object") {
              return typeof val;
            }
            if (Array.isArray(val)) {
              return "array";
            }
            return {}.toString.call(val).slice(8, -1).toLowerCase();
          }
          {
            module2.exports = dateFormat;
          }
        })();
      });
      var noop = function noop2() {
      };
      var link;
      var defaultExts = {
        extension: "",
        prefix: "",
        suffix: ""
      };
      var supportedEncodings = ["image/png", "image/jpeg", "image/webp"];
      function stream(isStart, opts) {
        if (opts === void 0) {
          opts = {};
        }
        return new Promise(function(resolve, reject) {
          opts = Object.assign({}, defaultExts, opts);
          var filename = resolveFilename(Object.assign({}, opts, {
            extension: "",
            frame: void 0
          }));
          var func = isStart ? "streamStart" : "streamEnd";
          var client = getClientAPI();
          if (client && client.output && typeof client[func] === "function") {
            return client[func](Object.assign({}, opts, {
              filename
            })).then(function(ev) {
              return resolve(ev);
            });
          } else {
            return resolve({
              filename,
              client: false
            });
          }
        });
      }
      function streamStart(opts) {
        if (opts === void 0) {
          opts = {};
        }
        return stream(true, opts);
      }
      function streamEnd(opts) {
        if (opts === void 0) {
          opts = {};
        }
        return stream(false, opts);
      }
      function exportCanvas(canvas, opt) {
        if (opt === void 0) {
          opt = {};
        }
        var encoding = opt.encoding || "image/png";
        if (!supportedEncodings.includes(encoding)) throw new Error("Invalid canvas encoding " + encoding);
        var extension = (encoding.split("/")[1] || "").replace(/jpeg/i, "jpg");
        if (extension) extension = ("." + extension).toLowerCase();
        return {
          extension,
          type: encoding,
          dataURL: canvas.toDataURL(encoding, opt.encodingQuality)
        };
      }
      function createBlobFromDataURL(dataURL) {
        return new Promise(function(resolve) {
          var splitIndex = dataURL.indexOf(",");
          if (splitIndex === -1) {
            resolve(new window.Blob());
            return;
          }
          var base64 = dataURL.slice(splitIndex + 1);
          var byteString = window.atob(base64);
          var type2 = dataURL.slice(0, splitIndex);
          var mimeMatch = /data:([^;]+)/.exec(type2);
          var mime = (mimeMatch ? mimeMatch[1] : "") || void 0;
          var ab = new ArrayBuffer(byteString.length);
          var ia = new Uint8Array(ab);
          for (var i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
          }
          resolve(new window.Blob([ab], {
            type: mime
          }));
        });
      }
      function saveDataURL(dataURL, opts) {
        if (opts === void 0) {
          opts = {};
        }
        return createBlobFromDataURL(dataURL).then(function(blob) {
          return saveBlob(blob, opts);
        });
      }
      function saveBlob(blob, opts) {
        if (opts === void 0) {
          opts = {};
        }
        return new Promise(function(resolve) {
          opts = Object.assign({}, defaultExts, opts);
          var filename = opts.filename;
          var client = getClientAPI();
          if (client && typeof client.saveBlob === "function" && client.output) {
            return client.saveBlob(blob, Object.assign({}, opts, {
              filename
            })).then(function(ev) {
              return resolve(ev);
            });
          } else {
            if (!link) {
              link = document.createElement("a");
              link.style.visibility = "hidden";
              link.target = "_blank";
            }
            link.download = filename;
            link.href = window.URL.createObjectURL(blob);
            document.body.appendChild(link);
            link.onclick = function() {
              link.onclick = noop;
              setTimeout(function() {
                window.URL.revokeObjectURL(blob);
                if (link.parentElement) link.parentElement.removeChild(link);
                link.removeAttribute("href");
                resolve({
                  filename,
                  client: false
                });
              });
            };
            link.click();
          }
        });
      }
      function saveFile(data2, opts) {
        if (opts === void 0) {
          opts = {};
        }
        var parts = Array.isArray(data2) ? data2 : [data2];
        var blob = new window.Blob(parts, {
          type: opts.type || ""
        });
        return saveBlob(blob, opts);
      }
      function getTimeStamp() {
        var dateFormatStr = "yyyy.mm.dd-HH.MM.ss";
        return dateformat(/* @__PURE__ */ new Date(), dateFormatStr);
      }
      function resolveFilename(opt) {
        if (opt === void 0) {
          opt = {};
        }
        opt = Object.assign({}, opt);
        if (typeof opt.file === "function") {
          return opt.file(opt);
        } else if (opt.file) {
          return opt.file;
        }
        var frame = null;
        var extension = "";
        if (typeof opt.extension === "string") extension = opt.extension;
        if (typeof opt.frame === "number") {
          var totalFrames;
          if (typeof opt.totalFrames === "number") {
            totalFrames = opt.totalFrames;
          } else {
            totalFrames = Math.max(1e4, opt.frame);
          }
          frame = String(opt.frame).padStart(String(totalFrames).length, "0");
        }
        var layerStr = isFinite(opt.totalLayers) && isFinite(opt.layer) && opt.totalLayers > 1 ? "" + opt.layer : "";
        if (frame != null) {
          return [layerStr, frame].filter(Boolean).join("-") + extension;
        } else {
          var defaultFileName = opt.timeStamp;
          return [opt.prefix, opt.name || defaultFileName, layerStr, opt.hash, opt.suffix].filter(Boolean).join("-") + extension;
        }
      }
      var commonTypos = {
        dimension: "dimensions",
        animated: "animate",
        animating: "animate",
        unit: "units",
        P5: "p5",
        pixellated: "pixelated",
        looping: "loop",
        pixelPerInch: "pixels"
      };
      var allKeys = ["dimensions", "units", "pixelsPerInch", "orientation", "scaleToFit", "scaleToView", "bleed", "pixelRatio", "exportPixelRatio", "maxPixelRatio", "scaleContext", "resizeCanvas", "styleCanvas", "canvas", "context", "attributes", "parent", "file", "name", "prefix", "suffix", "animate", "playing", "loop", "duration", "totalFrames", "fps", "playbackRate", "timeScale", "frame", "time", "flush", "pixelated", "hotkeys", "p5", "id", "scaleToFitPadding", "data", "params", "encoding", "encodingQuality"];
      var checkSettings = function checkSettings2(settings2) {
        var keys = Object.keys(settings2);
        keys.forEach(function(key) {
          if (key in commonTypos) {
            var actual = commonTypos[key];
            console.warn('[canvas-sketch] Could not recognize the setting "' + key + '", did you mean "' + actual + '"?');
          } else if (!allKeys.includes(key)) {
            console.warn('[canvas-sketch] Could not recognize the setting "' + key + '"');
          }
        });
      };
      function keyboardShortcuts(opt) {
        if (opt === void 0) {
          opt = {};
        }
        var handler = function handler2(ev) {
          if (!opt.enabled()) return;
          var client = getClientAPI();
          if (ev.keyCode === 83 && !ev.altKey && (ev.metaKey || ev.ctrlKey)) {
            ev.preventDefault();
            opt.save(ev);
          } else if (ev.keyCode === 32) {
            opt.togglePlay(ev);
          } else if (client && !ev.altKey && ev.keyCode === 75 && (ev.metaKey || ev.ctrlKey)) {
            ev.preventDefault();
            opt.commit(ev);
          }
        };
        var attach = function attach2() {
          window.addEventListener("keydown", handler);
        };
        var detach = function detach2() {
          window.removeEventListener("keydown", handler);
        };
        return {
          attach,
          detach
        };
      }
      var defaultUnits = "mm";
      var data = [
        // Common Paper Sizes
        // (Mostly North-American based)
        ["postcard", 101.6, 152.4],
        ["poster-small", 280, 430],
        ["poster", 460, 610],
        ["poster-large", 610, 910],
        ["business-card", 50.8, 88.9],
        // Photographic Print Paper Sizes
        ["2r", 64, 89],
        ["3r", 89, 127],
        ["4r", 102, 152],
        ["5r", 127, 178],
        // 5″x7″
        ["6r", 152, 203],
        // 6″x8″
        ["8r", 203, 254],
        // 8″x10″
        ["10r", 254, 305],
        // 10″x12″
        ["11r", 279, 356],
        // 11″x14″
        ["12r", 305, 381],
        // Standard Paper Sizes
        ["a0", 841, 1189],
        ["a1", 594, 841],
        ["a2", 420, 594],
        ["a3", 297, 420],
        ["a4", 210, 297],
        ["a5", 148, 210],
        ["a6", 105, 148],
        ["a7", 74, 105],
        ["a8", 52, 74],
        ["a9", 37, 52],
        ["a10", 26, 37],
        ["2a0", 1189, 1682],
        ["4a0", 1682, 2378],
        ["b0", 1e3, 1414],
        ["b1", 707, 1e3],
        ["b1+", 720, 1020],
        ["b2", 500, 707],
        ["b2+", 520, 720],
        ["b3", 353, 500],
        ["b4", 250, 353],
        ["b5", 176, 250],
        ["b6", 125, 176],
        ["b7", 88, 125],
        ["b8", 62, 88],
        ["b9", 44, 62],
        ["b10", 31, 44],
        ["b11", 22, 32],
        ["b12", 16, 22],
        ["c0", 917, 1297],
        ["c1", 648, 917],
        ["c2", 458, 648],
        ["c3", 324, 458],
        ["c4", 229, 324],
        ["c5", 162, 229],
        ["c6", 114, 162],
        ["c7", 81, 114],
        ["c8", 57, 81],
        ["c9", 40, 57],
        ["c10", 28, 40],
        ["c11", 22, 32],
        ["c12", 16, 22],
        // Use inches for North American sizes,
        // as it produces less float precision errors
        ["half-letter", 5.5, 8.5, "in"],
        ["letter", 8.5, 11, "in"],
        ["legal", 8.5, 14, "in"],
        ["junior-legal", 5, 8, "in"],
        ["ledger", 11, 17, "in"],
        ["tabloid", 11, 17, "in"],
        ["ansi-a", 8.5, 11, "in"],
        ["ansi-b", 11, 17, "in"],
        ["ansi-c", 17, 22, "in"],
        ["ansi-d", 22, 34, "in"],
        ["ansi-e", 34, 44, "in"],
        ["arch-a", 9, 12, "in"],
        ["arch-b", 12, 18, "in"],
        ["arch-c", 18, 24, "in"],
        ["arch-d", 24, 36, "in"],
        ["arch-e", 36, 48, "in"],
        ["arch-e1", 30, 42, "in"],
        ["arch-e2", 26, 38, "in"],
        ["arch-e3", 27, 39, "in"]
      ];
      var PaperSizes = data.reduce(function(dict, preset) {
        var item = {
          units: preset[3] || defaultUnits,
          dimensions: [preset[1], preset[2]]
        };
        dict[preset[0]] = item;
        dict[preset[0].replace(/-/g, " ")] = item;
        return dict;
      }, {});
      var defined = function defined2() {
        for (var i = 0; i < arguments.length; i++) {
          if (typeof arguments[i] !== "undefined") {
            return arguments[i];
          }
        }
      };
      var units = ["mm", "cm", "m", "pc", "pt", "in", "ft", "px"];
      var conversions = {
        // metric
        m: {
          system: "metric",
          factor: 1
        },
        cm: {
          system: "metric",
          factor: 1 / 100
        },
        mm: {
          system: "metric",
          factor: 1 / 1e3
        },
        // imperial
        pt: {
          system: "imperial",
          factor: 1 / 72
        },
        pc: {
          system: "imperial",
          factor: 1 / 6
        },
        in: {
          system: "imperial",
          factor: 1
        },
        ft: {
          system: "imperial",
          factor: 12
        }
      };
      const anchors = {
        metric: {
          unit: "m",
          ratio: 1 / 0.0254
        },
        imperial: {
          unit: "in",
          ratio: 0.0254
        }
      };
      function round(value, decimals) {
        return Number(Math.round(value + "e" + decimals) + "e-" + decimals);
      }
      function convertDistance$1(value, fromUnit, toUnit, opts) {
        if (typeof value !== "number" || !isFinite(value)) throw new Error("Value must be a finite number");
        if (!fromUnit || !toUnit) throw new Error("Must specify from and to units");
        opts = opts || {};
        var pixelsPerInch = defined(opts.pixelsPerInch, 96);
        var precision = opts.precision;
        var roundPixel = opts.roundPixel !== false;
        fromUnit = fromUnit.toLowerCase();
        toUnit = toUnit.toLowerCase();
        if (units.indexOf(fromUnit) === -1) throw new Error('Invalid from unit "' + fromUnit + '", must be one of: ' + units.join(", "));
        if (units.indexOf(toUnit) === -1) throw new Error('Invalid from unit "' + toUnit + '", must be one of: ' + units.join(", "));
        if (fromUnit === toUnit) {
          return value;
        }
        var toFactor = 1;
        var fromFactor = 1;
        var isToPixel = false;
        if (fromUnit === "px") {
          fromFactor = 1 / pixelsPerInch;
          fromUnit = "in";
        }
        if (toUnit === "px") {
          isToPixel = true;
          toFactor = pixelsPerInch;
          toUnit = "in";
        }
        var fromUnitData = conversions[fromUnit];
        var toUnitData = conversions[toUnit];
        var anchor = value * fromUnitData.factor * fromFactor;
        if (fromUnitData.system !== toUnitData.system) {
          anchor *= anchors[fromUnitData.system].ratio;
        }
        var result = anchor / toUnitData.factor * toFactor;
        if (isToPixel && roundPixel) {
          result = Math.round(result);
        } else if (typeof precision === "number" && isFinite(precision)) {
          result = round(result, precision);
        }
        return result;
      }
      var convertLength = convertDistance$1;
      var units_1 = units;
      convertLength.units = units_1;
      function getDimensionsFromPreset(dimensions, unitsTo, pixelsPerInch) {
        if (unitsTo === void 0) {
          unitsTo = "px";
        }
        if (pixelsPerInch === void 0) {
          pixelsPerInch = 72;
        }
        if (typeof dimensions === "string") {
          var key = dimensions.toLowerCase();
          if (!(key in PaperSizes)) {
            throw new Error('The dimension preset "' + dimensions + '" is not supported or could not be found; try using a4, a3, postcard, letter, etc.');
          }
          var preset = PaperSizes[key];
          return preset.dimensions.map(function(d) {
            return convertDistance(d, preset.units, unitsTo, pixelsPerInch);
          });
        } else {
          return dimensions;
        }
      }
      function convertDistance(dimension, unitsFrom, unitsTo, pixelsPerInch) {
        if (unitsFrom === void 0) {
          unitsFrom = "px";
        }
        if (unitsTo === void 0) {
          unitsTo = "px";
        }
        if (pixelsPerInch === void 0) {
          pixelsPerInch = 72;
        }
        return convertLength(dimension, unitsFrom, unitsTo, {
          pixelsPerInch,
          precision: 4,
          roundPixel: true
        });
      }
      function checkIfHasDimensions(settings2) {
        if (!settings2.dimensions) return false;
        if (typeof settings2.dimensions === "string") return true;
        if (Array.isArray(settings2.dimensions) && settings2.dimensions.length >= 2) return true;
        return false;
      }
      function getParentSize(props, settings2) {
        if (!isBrowser()) {
          return [300, 150];
        }
        var element = settings2.parent || window;
        if (element === window || element === document || element === document.body) {
          return [window.innerWidth, window.innerHeight];
        } else {
          var _element$getBoundingC = element.getBoundingClientRect(), width = _element$getBoundingC.width, height = _element$getBoundingC.height;
          return [width, height];
        }
      }
      function resizeCanvas(props, settings2) {
        var width, height;
        var styleWidth, styleHeight;
        var canvasWidth, canvasHeight;
        var browser2 = isBrowser();
        var dimensions = settings2.dimensions;
        var hasDimensions = checkIfHasDimensions(settings2);
        var exporting = props.exporting;
        var scaleToFit = hasDimensions ? settings2.scaleToFit !== false : false;
        var scaleToView = !exporting && hasDimensions ? settings2.scaleToView : true;
        if (!browser2) scaleToFit = scaleToView = false;
        var units2 = settings2.units;
        var pixelsPerInch = typeof settings2.pixelsPerInch === "number" && isFinite(settings2.pixelsPerInch) ? settings2.pixelsPerInch : 72;
        var bleed = defined$1(settings2.bleed, 0);
        var devicePixelRatio = browser2 ? window.devicePixelRatio : 1;
        var basePixelRatio = scaleToView ? devicePixelRatio : 1;
        var pixelRatio, exportPixelRatio;
        if (typeof settings2.pixelRatio === "number" && isFinite(settings2.pixelRatio)) {
          pixelRatio = settings2.pixelRatio;
          exportPixelRatio = defined$1(settings2.exportPixelRatio, pixelRatio);
        } else {
          if (hasDimensions) {
            pixelRatio = basePixelRatio;
            exportPixelRatio = defined$1(settings2.exportPixelRatio, 1);
          } else {
            pixelRatio = devicePixelRatio;
            exportPixelRatio = defined$1(settings2.exportPixelRatio, pixelRatio);
          }
        }
        if (typeof settings2.maxPixelRatio === "number" && isFinite(settings2.maxPixelRatio)) {
          pixelRatio = Math.min(settings2.maxPixelRatio, pixelRatio);
        }
        if (exporting) {
          pixelRatio = exportPixelRatio;
        }
        var _getParentSize = getParentSize(props, settings2), parentWidth = _getParentSize[0], parentHeight = _getParentSize[1];
        var trimWidth, trimHeight;
        if (hasDimensions) {
          var result = getDimensionsFromPreset(dimensions, units2, pixelsPerInch);
          var highest = Math.max(result[0], result[1]);
          var lowest = Math.min(result[0], result[1]);
          if (settings2.orientation) {
            var landscape = settings2.orientation === "landscape";
            width = landscape ? highest : lowest;
            height = landscape ? lowest : highest;
          } else {
            width = result[0];
            height = result[1];
          }
          trimWidth = width;
          trimHeight = height;
          width += bleed * 2;
          height += bleed * 2;
        } else {
          width = parentWidth;
          height = parentHeight;
          trimWidth = width;
          trimHeight = height;
        }
        var realWidth = width;
        var realHeight = height;
        if (hasDimensions && units2) {
          realWidth = convertDistance(width, units2, "px", pixelsPerInch);
          realHeight = convertDistance(height, units2, "px", pixelsPerInch);
        }
        styleWidth = Math.round(realWidth);
        styleHeight = Math.round(realHeight);
        if (scaleToFit && !exporting && hasDimensions) {
          var aspect = width / height;
          var windowAspect = parentWidth / parentHeight;
          var scaleToFitPadding = defined$1(settings2.scaleToFitPadding, 40);
          var maxWidth = Math.round(parentWidth - scaleToFitPadding * 2);
          var maxHeight = Math.round(parentHeight - scaleToFitPadding * 2);
          if (styleWidth > maxWidth || styleHeight > maxHeight) {
            if (windowAspect > aspect) {
              styleHeight = maxHeight;
              styleWidth = Math.round(styleHeight * aspect);
            } else {
              styleWidth = maxWidth;
              styleHeight = Math.round(styleWidth / aspect);
            }
          }
        }
        canvasWidth = scaleToView ? Math.round(pixelRatio * styleWidth) : Math.round(pixelRatio * realWidth);
        canvasHeight = scaleToView ? Math.round(pixelRatio * styleHeight) : Math.round(pixelRatio * realHeight);
        var viewportWidth = scaleToView ? Math.round(styleWidth) : Math.round(realWidth);
        var viewportHeight = scaleToView ? Math.round(styleHeight) : Math.round(realHeight);
        var scaleX = canvasWidth / width;
        var scaleY = canvasHeight / height;
        return {
          bleed,
          pixelRatio,
          width,
          height,
          dimensions: [width, height],
          units: units2 || "px",
          scaleX,
          scaleY,
          pixelsPerInch,
          viewportWidth,
          viewportHeight,
          canvasWidth,
          canvasHeight,
          trimWidth,
          trimHeight,
          styleWidth,
          styleHeight
        };
      }
      var getCanvasContext_1 = getCanvasContext;
      function getCanvasContext(type2, opts) {
        if (typeof type2 !== "string") {
          throw new TypeError("must specify type string");
        }
        opts = opts || {};
        if (typeof document === "undefined" && !opts.canvas) {
          return null;
        }
        var canvas = opts.canvas || document.createElement("canvas");
        if (typeof opts.width === "number") {
          canvas.width = opts.width;
        }
        if (typeof opts.height === "number") {
          canvas.height = opts.height;
        }
        var attribs = opts;
        var gl;
        try {
          var names = [type2];
          if (type2.indexOf("webgl") === 0) {
            names.push("experimental-" + type2);
          }
          for (var i = 0; i < names.length; i++) {
            gl = canvas.getContext(names[i], attribs);
            if (gl) return gl;
          }
        } catch (e) {
          gl = null;
        }
        return gl || null;
      }
      function createCanvasElement() {
        if (!isBrowser()) {
          throw new Error("It appears you are runing from Node.js or a non-browser environment. Try passing in an existing { canvas } interface instead.");
        }
        return document.createElement("canvas");
      }
      function createCanvas(settings2) {
        if (settings2 === void 0) {
          settings2 = {};
        }
        var context, canvas;
        var ownsCanvas = false;
        if (settings2.canvas !== false) {
          context = settings2.context;
          var ownedCanvas;
          if (!context || typeof context === "string") {
            var newCanvas = settings2.canvas;
            if (!newCanvas) {
              newCanvas = createCanvasElement();
              ownedCanvas = newCanvas;
              ownsCanvas = true;
            }
            var type2 = context || "2d";
            if (typeof newCanvas.getContext !== "function") {
              throw new Error("The specified { canvas } element does not have a getContext() function, maybe it is not a <canvas> tag?");
            }
            context = getCanvasContext_1(type2, Object.assign({}, settings2.attributes, {
              canvas: newCanvas
            }));
            if (!context) {
              throw new Error("Failed at canvas.getContext('" + type2 + "') - the browser may not support this context, or a different context may already be in use with this canvas.");
            }
          }
          canvas = context.canvas;
          if (canvas == null) {
            if (settings2.canvas) canvas = settings2.canvas;
            else if (ownedCanvas) canvas = curCanvas;
          }
          if (settings2.canvas && canvas !== settings2.canvas) {
            throw new Error("The { canvas } and { context } settings must point to the same underlying canvas element");
          }
          if (settings2.pixelated) {
            context.imageSmoothingEnabled = false;
            context.mozImageSmoothingEnabled = false;
            context.oImageSmoothingEnabled = false;
            context.webkitImageSmoothingEnabled = false;
            context.msImageSmoothingEnabled = false;
            canvas.style["image-rendering"] = "pixelated";
          }
        }
        return {
          canvas,
          context,
          ownsCanvas
        };
      }
      var SketchManager = /* @__PURE__ */ (function() {
        function SketchManager2() {
          var _this = this;
          this._settings = {};
          this._props = {};
          this._sketch = void 0;
          this._raf = null;
          this._recordTimeout = null;
          this._lastRedrawResult = void 0;
          this._isP5Resizing = false;
          this._keyboardShortcuts = keyboardShortcuts({
            enabled: function enabled() {
              return _this.settings.hotkeys !== false;
            },
            save: function save(ev) {
              if (ev.shiftKey) {
                if (_this.props.recording) {
                  _this.endRecord();
                  _this.run();
                } else _this.record();
              } else if (!_this.props.recording) {
                _this.exportFrame();
              }
            },
            togglePlay: function togglePlay() {
              if (_this.props.playing) _this.pause();
              else _this.play();
            },
            commit: function commit(ev) {
              _this.exportFrame({
                commit: true
              });
            }
          });
          this._animateHandler = function() {
            return _this.animate();
          };
          this._resizeHandler = function() {
            var changed = _this.resize();
            if (changed) {
              _this.render();
            }
          };
        }
        var _proto = SketchManager2.prototype;
        _proto._computePlayhead = function _computePlayhead(currentTime, duration) {
          var hasDuration = typeof duration === "number" && isFinite(duration);
          return hasDuration ? currentTime / duration : 0;
        };
        _proto._computeFrame = function _computeFrame(playhead, time, totalFrames, fps) {
          return isFinite(totalFrames) && totalFrames > 1 ? Math.floor(playhead * (totalFrames - 1)) : Math.floor(fps * time);
        };
        _proto._computeCurrentFrame = function _computeCurrentFrame() {
          return this._computeFrame(this.props.playhead, this.props.time, this.props.totalFrames, this.props.fps);
        };
        _proto._getSizeProps = function _getSizeProps() {
          var props = this.props;
          return {
            width: props.width,
            height: props.height,
            pixelRatio: props.pixelRatio,
            canvasWidth: props.canvasWidth,
            canvasHeight: props.canvasHeight,
            viewportWidth: props.viewportWidth,
            viewportHeight: props.viewportHeight
          };
        };
        _proto.run = function run() {
          if (!this.sketch) throw new Error("should wait until sketch is loaded before trying to play()");
          if (this.settings.playing !== false) {
            this.play();
          }
          if (typeof this.sketch.dispose === "function") {
            console.warn("In canvas-sketch@0.0.23 the dispose() event has been renamed to unload()");
          }
          if (!this.props.started) {
            this._signalBegin();
            this.props.started = true;
          }
          this.tick();
          this.render();
          return this;
        };
        _proto._cancelTimeouts = function _cancelTimeouts() {
          if (this._raf != null && typeof window !== "undefined" && typeof window.cancelAnimationFrame === "function") {
            window.cancelAnimationFrame(this._raf);
            this._raf = null;
          }
          if (this._recordTimeout != null) {
            clearTimeout(this._recordTimeout);
            this._recordTimeout = null;
          }
        };
        _proto.play = function play() {
          var animate = this.settings.animate;
          if ("animation" in this.settings) {
            animate = true;
            console.warn("[canvas-sketch] { animation } has been renamed to { animate }");
          }
          if (!animate) return;
          if (!isBrowser()) {
            console.error("[canvas-sketch] WARN: Using { animate } in Node.js is not yet supported");
            return;
          }
          if (this.props.playing) return;
          if (!this.props.started) {
            this._signalBegin();
            this.props.started = true;
          }
          this.props.playing = true;
          this._cancelTimeouts();
          this._lastTime = browser();
          this._raf = window.requestAnimationFrame(this._animateHandler);
        };
        _proto.pause = function pause() {
          if (this.props.recording) this.endRecord();
          this.props.playing = false;
          this._cancelTimeouts();
        };
        _proto.togglePlay = function togglePlay() {
          if (this.props.playing) this.pause();
          else this.play();
        };
        _proto.stop = function stop() {
          this.pause();
          this.props.frame = 0;
          this.props.playhead = 0;
          this.props.time = 0;
          this.props.deltaTime = 0;
          this.props.started = false;
          this.render();
        };
        _proto.record = function record() {
          var _this2 = this;
          if (this.props.recording) return;
          if (!isBrowser()) {
            console.error("[canvas-sketch] WARN: Recording from Node.js is not yet supported");
            return;
          }
          this.stop();
          this.props.playing = true;
          this.props.recording = true;
          var exportOpts = this._createExportOptions({
            sequence: true
          });
          var frameInterval = 1 / this.props.fps;
          this._cancelTimeouts();
          var _tick = function tick() {
            if (!_this2.props.recording) return Promise.resolve();
            _this2.props.deltaTime = frameInterval;
            _this2.tick();
            return _this2.exportFrame(exportOpts).then(function() {
              if (!_this2.props.recording) return;
              _this2.props.deltaTime = 0;
              _this2.props.frame++;
              if (_this2.props.frame < _this2.props.totalFrames) {
                _this2.props.time += frameInterval;
                _this2.props.playhead = _this2._computePlayhead(_this2.props.time, _this2.props.duration);
                _this2._recordTimeout = setTimeout(_tick, 0);
              } else {
                console.log("Finished recording");
                _this2._signalEnd();
                _this2.endRecord();
                _this2.stop();
                _this2.run();
              }
            });
          };
          if (!this.props.started) {
            this._signalBegin();
            this.props.started = true;
          }
          if (this.sketch && typeof this.sketch.beginRecord === "function") {
            this._wrapContextScale(function(props) {
              return _this2.sketch.beginRecord(props);
            });
          }
          streamStart(exportOpts)["catch"](function(err) {
            console.error(err);
          }).then(function(response) {
            _this2._raf = window.requestAnimationFrame(_tick);
          });
        };
        _proto._signalBegin = function _signalBegin() {
          var _this3 = this;
          if (this.sketch && typeof this.sketch.begin === "function") {
            this._wrapContextScale(function(props) {
              return _this3.sketch.begin(props);
            });
          }
        };
        _proto._signalEnd = function _signalEnd() {
          var _this4 = this;
          if (this.sketch && typeof this.sketch.end === "function") {
            this._wrapContextScale(function(props) {
              return _this4.sketch.end(props);
            });
          }
        };
        _proto.endRecord = function endRecord() {
          var _this5 = this;
          var wasRecording = this.props.recording;
          this._cancelTimeouts();
          this.props.recording = false;
          this.props.deltaTime = 0;
          this.props.playing = false;
          return streamEnd()["catch"](function(err) {
            console.error(err);
          }).then(function() {
            if (wasRecording && _this5.sketch && typeof _this5.sketch.endRecord === "function") {
              _this5._wrapContextScale(function(props) {
                return _this5.sketch.endRecord(props);
              });
            }
          });
        };
        _proto._createExportOptions = function _createExportOptions(opt) {
          if (opt === void 0) {
            opt = {};
          }
          return {
            sequence: opt.sequence,
            save: opt.save,
            fps: this.props.fps,
            frame: opt.sequence ? this.props.frame : void 0,
            file: this.settings.file,
            name: this.settings.name,
            prefix: this.settings.prefix,
            suffix: this.settings.suffix,
            encoding: this.settings.encoding,
            encodingQuality: this.settings.encodingQuality,
            timeStamp: opt.timeStamp || getTimeStamp(),
            totalFrames: isFinite(this.props.totalFrames) ? Math.max(0, this.props.totalFrames) : 1e3
          };
        };
        _proto.exportFrame = function exportFrame(opt) {
          var _this6 = this;
          if (opt === void 0) {
            opt = {};
          }
          if (!this.sketch) return Promise.all([]);
          if (typeof this.sketch.preExport === "function") {
            this.sketch.preExport();
          }
          var exportOpts = this._createExportOptions(opt);
          var client = getClientAPI();
          var p = Promise.resolve();
          if (client && opt.commit && typeof client.commit === "function") {
            var commitOpts = Object.assign({}, exportOpts);
            var hash = client.commit(commitOpts);
            if (isPromise_1(hash)) p = hash;
            else p = Promise.resolve(hash);
          }
          return p.then(function(hash2) {
            return _this6._doExportFrame(Object.assign({}, exportOpts, {
              hash: hash2 || ""
            }));
          }).then(function(result) {
            if (result.length === 1) return result[0];
            else return result;
          });
        };
        _proto._doExportFrame = function _doExportFrame(exportOpts) {
          var _this7 = this;
          if (exportOpts === void 0) {
            exportOpts = {};
          }
          this._props.exporting = true;
          this.resize();
          var drawResult = this.render();
          var canvas = this.props.canvas;
          if (typeof drawResult === "undefined") {
            drawResult = [canvas];
          }
          drawResult = [].concat(drawResult).filter(Boolean);
          drawResult = drawResult.map(function(result) {
            var hasDataObject = typeof result === "object" && result && ("data" in result || "dataURL" in result);
            var data2 = hasDataObject ? result.data : result;
            var opts = hasDataObject ? Object.assign({}, result, {
              data: data2
            }) : {
              data: data2
            };
            if (isCanvas(data2)) {
              var encoding = opts.encoding || exportOpts.encoding;
              var encodingQuality = defined$1(opts.encodingQuality, exportOpts.encodingQuality, 0.95);
              var _exportCanvas = exportCanvas(data2, {
                encoding,
                encodingQuality
              }), dataURL = _exportCanvas.dataURL, extension = _exportCanvas.extension, type2 = _exportCanvas.type;
              return Object.assign(opts, {
                dataURL,
                extension,
                type: type2
              });
            } else {
              return opts;
            }
          });
          this._props.exporting = false;
          this.resize();
          this.render();
          return Promise.all(drawResult.map(function(result, i, layerList) {
            var curOpt = Object.assign({
              extension: "",
              prefix: "",
              suffix: ""
            }, exportOpts, result, {
              layer: i,
              totalLayers: layerList.length
            });
            var saveParam = exportOpts.save === false ? false : result.save;
            curOpt.save = saveParam !== false;
            curOpt.filename = resolveFilename(curOpt);
            delete curOpt.encoding;
            delete curOpt.encodingQuality;
            for (var k in curOpt) {
              if (typeof curOpt[k] === "undefined") delete curOpt[k];
            }
            var savePromise = Promise.resolve({});
            if (curOpt.save) {
              var data2 = curOpt.data;
              if (curOpt.dataURL) {
                var dataURL = curOpt.dataURL;
                savePromise = saveDataURL(dataURL, curOpt);
              } else {
                savePromise = saveFile(data2, curOpt);
              }
            }
            return savePromise.then(function(saveResult) {
              return Object.assign({}, curOpt, saveResult);
            });
          })).then(function(ev) {
            var savedEvents = ev.filter(function(e) {
              return e.save;
            });
            if (savedEvents.length > 0) {
              var eventWithOutput = savedEvents.find(function(e) {
                return e.outputName;
              });
              var isClient = savedEvents.some(function(e) {
                return e.client;
              });
              var isStreaming = savedEvents.some(function(e) {
                return e.stream;
              });
              var item;
              if (savedEvents.length > 1) item = savedEvents.length;
              else if (eventWithOutput) item = eventWithOutput.outputName + "/" + savedEvents[0].filename;
              else item = "" + savedEvents[0].filename;
              var ofSeq = "";
              if (exportOpts.sequence) {
                var hasTotalFrames = isFinite(_this7.props.totalFrames);
                ofSeq = hasTotalFrames ? " (frame " + (exportOpts.frame + 1) + " / " + _this7.props.totalFrames + ")" : " (frame " + exportOpts.frame + ")";
              } else if (savedEvents.length > 1) {
                ofSeq = " files";
              }
              var client = isClient ? "canvas-sketch-cli" : "canvas-sketch";
              var action = isStreaming ? "Streaming into" : "Exported";
              console.log("%c[" + client + "]%c " + action + " %c" + item + "%c" + ofSeq, "color: #8e8e8e;", "color: initial;", "font-weight: bold;", "font-weight: initial;");
            }
            if (typeof _this7.sketch.postExport === "function") {
              _this7.sketch.postExport();
            }
            return ev;
          });
        };
        _proto._wrapContextScale = function _wrapContextScale(cb) {
          this._preRender();
          cb(this.props);
          this._postRender();
        };
        _proto._preRender = function _preRender() {
          var props = this.props;
          if (is2DContext(props.context) && !props.p5) {
            props.context.save();
            if (this.settings.scaleContext !== false) {
              props.context.scale(props.scaleX, props.scaleY);
            }
          } else if (props.p5) {
            props.p5.scale(props.scaleX / props.pixelRatio, props.scaleY / props.pixelRatio);
          }
        };
        _proto._postRender = function _postRender() {
          var props = this.props;
          if (is2DContext(props.context) && !props.p5) {
            props.context.restore();
          }
          if (props.gl && this.settings.flush !== false && !props.p5) {
            props.gl.flush();
          }
        };
        _proto.tick = function tick() {
          if (this.sketch && typeof this.sketch.tick === "function") {
            this._preRender();
            this.sketch.tick(this.props);
            this._postRender();
          }
        };
        _proto.render = function render() {
          if (this.props.p5) {
            this._lastRedrawResult = void 0;
            this.props.p5.redraw();
            return this._lastRedrawResult;
          } else {
            return this.submitDrawCall();
          }
        };
        _proto.submitDrawCall = function submitDrawCall() {
          if (!this.sketch) return;
          var props = this.props;
          this._preRender();
          var drawResult;
          if (typeof this.sketch === "function") {
            drawResult = this.sketch(props);
          } else if (typeof this.sketch.render === "function") {
            drawResult = this.sketch.render(props);
          }
          this._postRender();
          return drawResult;
        };
        _proto.update = function update(opt) {
          var _this8 = this;
          if (opt === void 0) {
            opt = {};
          }
          var notYetSupported = ["animate"];
          Object.keys(opt).forEach(function(key2) {
            if (notYetSupported.indexOf(key2) >= 0) {
              throw new Error("Sorry, the { " + key2 + " } option is not yet supported with update().");
            }
          });
          var oldCanvas = this._settings.canvas;
          var oldContext = this._settings.context;
          for (var key in opt) {
            var value = opt[key];
            if (typeof value !== "undefined") {
              this._settings[key] = value;
            }
          }
          var timeOpts = Object.assign({}, this._settings, opt);
          if ("time" in opt && "frame" in opt) throw new Error("You should specify { time } or { frame } but not both");
          else if ("time" in opt) delete timeOpts.frame;
          else if ("frame" in opt) delete timeOpts.time;
          if ("duration" in opt && "totalFrames" in opt) throw new Error("You should specify { duration } or { totalFrames } but not both");
          else if ("duration" in opt) delete timeOpts.totalFrames;
          else if ("totalFrames" in opt) delete timeOpts.duration;
          if ("data" in opt) this._props.data = opt.data;
          var timeProps = this.getTimeProps(timeOpts);
          Object.assign(this._props, timeProps);
          if (oldCanvas !== this._settings.canvas || oldContext !== this._settings.context) {
            var _createCanvas = createCanvas(this._settings), canvas = _createCanvas.canvas, context = _createCanvas.context;
            this.props.canvas = canvas;
            this.props.context = context;
            this._setupGLKey();
            this._appendCanvasIfNeeded();
          }
          if (opt.p5 && typeof opt.p5 !== "function") {
            this.props.p5 = opt.p5;
            this.props.p5.draw = function() {
              if (_this8._isP5Resizing) return;
              _this8._lastRedrawResult = _this8.submitDrawCall();
            };
          }
          if ("playing" in opt) {
            if (opt.playing) this.play();
            else this.pause();
          }
          checkSettings(this._settings);
          this.resize();
          this.render();
          return this.props;
        };
        _proto.resize = function resize() {
          var oldSizes = this._getSizeProps();
          var settings2 = this.settings;
          var props = this.props;
          var newProps = resizeCanvas(props, settings2);
          Object.assign(this._props, newProps);
          var _this$props = this.props, pixelRatio = _this$props.pixelRatio, canvasWidth = _this$props.canvasWidth, canvasHeight = _this$props.canvasHeight, styleWidth = _this$props.styleWidth, styleHeight = _this$props.styleHeight;
          var canvas = this.props.canvas;
          if (canvas && settings2.resizeCanvas !== false) {
            if (props.p5) {
              if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
                this._isP5Resizing = true;
                props.p5.pixelDensity(pixelRatio);
                props.p5.resizeCanvas(canvasWidth / pixelRatio, canvasHeight / pixelRatio, false);
                this._isP5Resizing = false;
              }
            } else {
              if (canvas.width !== canvasWidth) canvas.width = canvasWidth;
              if (canvas.height !== canvasHeight) canvas.height = canvasHeight;
            }
            if (isBrowser() && settings2.styleCanvas !== false) {
              canvas.style.width = styleWidth + "px";
              canvas.style.height = styleHeight + "px";
            }
          }
          var newSizes = this._getSizeProps();
          var changed = !deepEqual_1(oldSizes, newSizes);
          if (changed) {
            this._sizeChanged();
          }
          return changed;
        };
        _proto._sizeChanged = function _sizeChanged() {
          if (this.sketch && typeof this.sketch.resize === "function") {
            this.sketch.resize(this.props);
          }
        };
        _proto.animate = function animate() {
          if (!this.props.playing) return;
          if (!isBrowser()) {
            console.error("[canvas-sketch] WARN: Animation in Node.js is not yet supported");
            return;
          }
          this._raf = window.requestAnimationFrame(this._animateHandler);
          var now = browser();
          var fps = this.props.fps;
          var frameIntervalMS = 1e3 / fps;
          var deltaTimeMS = now - this._lastTime;
          var duration = this.props.duration;
          var hasDuration = typeof duration === "number" && isFinite(duration);
          var isNewFrame = true;
          var playbackRate = this.settings.playbackRate;
          if (playbackRate === "fixed") {
            deltaTimeMS = frameIntervalMS;
          } else if (playbackRate === "throttle") {
            if (deltaTimeMS > frameIntervalMS) {
              now = now - deltaTimeMS % frameIntervalMS;
              this._lastTime = now;
            } else {
              isNewFrame = false;
            }
          } else {
            this._lastTime = now;
          }
          var deltaTime = deltaTimeMS / 1e3;
          var newTime = this.props.time + deltaTime * this.props.timeScale;
          if (newTime < 0 && hasDuration) {
            newTime = duration + newTime;
          }
          var isFinished = false;
          var isLoopStart = false;
          var looping = this.settings.loop !== false;
          if (hasDuration && newTime >= duration) {
            if (looping) {
              isNewFrame = true;
              newTime = newTime % duration;
              isLoopStart = true;
            } else {
              isNewFrame = false;
              newTime = duration;
              isFinished = true;
            }
            this._signalEnd();
          }
          if (isNewFrame) {
            this.props.deltaTime = deltaTime;
            this.props.time = newTime;
            this.props.playhead = this._computePlayhead(newTime, duration);
            var lastFrame = this.props.frame;
            this.props.frame = this._computeCurrentFrame();
            if (isLoopStart) this._signalBegin();
            if (lastFrame !== this.props.frame) this.tick();
            this.render();
            this.props.deltaTime = 0;
          }
          if (isFinished) {
            this.pause();
          }
        };
        _proto.dispatch = function dispatch(cb) {
          if (typeof cb !== "function") throw new Error("must pass function into dispatch()");
          cb(this.props);
          this.render();
        };
        _proto.mount = function mount() {
          this._appendCanvasIfNeeded();
        };
        _proto.unmount = function unmount() {
          if (isBrowser()) {
            window.removeEventListener("resize", this._resizeHandler);
            this._keyboardShortcuts.detach();
          }
          if (this.props.canvas.parentElement) {
            this.props.canvas.parentElement.removeChild(this.props.canvas);
          }
        };
        _proto._appendCanvasIfNeeded = function _appendCanvasIfNeeded() {
          if (!isBrowser()) return;
          if (this.settings.parent !== false && this.props.canvas && !this.props.canvas.parentElement) {
            var defaultParent = this.settings.parent || document.body;
            defaultParent.appendChild(this.props.canvas);
          }
        };
        _proto._setupGLKey = function _setupGLKey() {
          if (this.props.context) {
            if (isWebGLContext(this.props.context)) {
              this._props.gl = this.props.context;
            } else {
              delete this._props.gl;
            }
          }
        };
        _proto.getTimeProps = function getTimeProps(settings2) {
          if (settings2 === void 0) {
            settings2 = {};
          }
          var duration = settings2.duration;
          var totalFrames = settings2.totalFrames;
          var timeScale = defined$1(settings2.timeScale, 1);
          var fps = defined$1(settings2.fps, 24);
          var hasDuration = typeof duration === "number" && isFinite(duration);
          var hasTotalFrames = typeof totalFrames === "number" && isFinite(totalFrames);
          var totalFramesFromDuration = hasDuration ? Math.floor(fps * duration) : void 0;
          var durationFromTotalFrames = hasTotalFrames ? totalFrames / fps : void 0;
          if (hasDuration && hasTotalFrames && totalFramesFromDuration !== totalFrames) {
            throw new Error("You should specify either duration or totalFrames, but not both. Or, they must match exactly.");
          }
          if (typeof settings2.dimensions === "undefined" && typeof settings2.units !== "undefined") {
            console.warn("You've specified a { units } setting but no { dimension }, so the units will be ignored.");
          }
          totalFrames = defined$1(totalFrames, totalFramesFromDuration, Infinity);
          duration = defined$1(duration, durationFromTotalFrames, Infinity);
          var startTime = settings2.time;
          var startFrame = settings2.frame;
          var hasStartTime = typeof startTime === "number" && isFinite(startTime);
          var hasStartFrame = typeof startFrame === "number" && isFinite(startFrame);
          var time = 0;
          var frame = 0;
          var playhead = 0;
          if (hasStartTime && hasStartFrame) {
            throw new Error("You should specify either start frame or time, but not both.");
          } else if (hasStartTime) {
            time = startTime;
            playhead = this._computePlayhead(time, duration);
            frame = this._computeFrame(playhead, time, totalFrames, fps);
          } else if (hasStartFrame) {
            frame = startFrame;
            time = frame / fps;
            playhead = this._computePlayhead(time, duration);
          }
          return {
            playhead,
            time,
            frame,
            duration,
            totalFrames,
            fps,
            timeScale
          };
        };
        _proto.setup = function setup(settings2) {
          var _this9 = this;
          if (settings2 === void 0) {
            settings2 = {};
          }
          if (this.sketch) throw new Error("Multiple setup() calls not yet supported.");
          this._settings = Object.assign({}, settings2, this._settings);
          checkSettings(this._settings);
          var _createCanvas2 = createCanvas(this._settings), context = _createCanvas2.context, canvas = _createCanvas2.canvas;
          var timeProps = this.getTimeProps(this._settings);
          this._props = _extends({}, timeProps, {
            canvas,
            context,
            deltaTime: 0,
            started: false,
            exporting: false,
            playing: false,
            recording: false,
            settings: this.settings,
            data: this.settings.data,
            // Export some specific actions to the sketch
            render: function render() {
              return _this9.render();
            },
            togglePlay: function togglePlay() {
              return _this9.togglePlay();
            },
            dispatch: function dispatch(cb) {
              return _this9.dispatch(cb);
            },
            tick: function tick() {
              return _this9.tick();
            },
            resize: function resize() {
              return _this9.resize();
            },
            update: function update(opt) {
              return _this9.update(opt);
            },
            exportFrame: function exportFrame(opt) {
              return _this9.exportFrame(opt);
            },
            record: function record() {
              return _this9.record();
            },
            play: function play() {
              return _this9.play();
            },
            pause: function pause() {
              return _this9.pause();
            },
            stop: function stop() {
              return _this9.stop();
            }
          });
          this._setupGLKey();
          this.resize();
        };
        _proto.loadAndRun = function loadAndRun(canvasSketch3, newSettings) {
          var _this0 = this;
          return this.load(canvasSketch3, newSettings).then(function() {
            _this0.run();
            return _this0;
          });
        };
        _proto.unload = function unload() {
          var _this1 = this;
          this.pause();
          if (!this.sketch) return;
          if (typeof this.sketch.unload === "function") {
            this._wrapContextScale(function(props) {
              return _this1.sketch.unload(props);
            });
          }
          this._sketch = null;
        };
        _proto.destroy = function destroy() {
          this.unload();
          this.unmount();
        };
        _proto.load = function load(createSketch, newSettings) {
          var _this10 = this;
          if (typeof createSketch !== "function") {
            throw new Error("The function must take in a function as the first parameter. Example:\n  canvasSketcher(() => { ... }, settings)");
          }
          if (this.sketch) {
            this.unload();
          }
          if (typeof newSettings !== "undefined") {
            this.update(newSettings);
          }
          this._preRender();
          var preload = Promise.resolve();
          if (this.settings.p5) {
            if (!isBrowser()) {
              throw new Error("[canvas-sketch] ERROR: Using p5.js in Node.js is not supported");
            }
            preload = new Promise(function(resolve) {
              var P5Constructor = _this10.settings.p5;
              var preload2;
              if (P5Constructor.p5) {
                preload2 = P5Constructor.preload;
                P5Constructor = P5Constructor.p5;
              }
              var p5Sketch = function p5Sketch2(p5) {
                if (preload2) p5.preload = function() {
                  return preload2(p5);
                };
                p5.setup = function() {
                  var props = _this10.props;
                  var isGL = _this10.settings.context === "webgl";
                  var renderer = isGL ? p5.WEBGL : p5.P2D;
                  p5.noLoop();
                  p5.pixelDensity(props.pixelRatio);
                  p5.createCanvas(props.viewportWidth, props.viewportHeight, renderer);
                  if (isGL && _this10.settings.attributes) {
                    p5.setAttributes(_this10.settings.attributes);
                  }
                  _this10.update({
                    p5,
                    canvas: p5.canvas,
                    context: p5._renderer.drawingContext
                  });
                  resolve();
                };
              };
              if (typeof P5Constructor === "function") {
                new P5Constructor(p5Sketch);
              } else {
                if (typeof window.createCanvas !== "function") {
                  throw new Error("{ p5 } setting is passed but can't find p5.js in global (window) scope. Maybe you did not create it globally?\nnew p5(); // <-- attaches to global scope");
                }
                p5Sketch(window);
              }
            });
          }
          return preload.then(function() {
            var loader = createSketch(_this10.props);
            if (!isPromise_1(loader)) {
              loader = Promise.resolve(loader);
            }
            return loader;
          }).then(function(sketch) {
            if (!sketch) sketch = {};
            _this10._sketch = sketch;
            if (isBrowser()) {
              _this10._keyboardShortcuts.attach();
              window.addEventListener("resize", _this10._resizeHandler);
            }
            _this10._postRender();
            _this10._sizeChanged();
            return _this10;
          })["catch"](function(err) {
            console.warn("Could not start sketch, the async loading function rejected with an error:\n    Error: " + err.message);
            throw err;
          });
        };
        return _createClass(SketchManager2, [{
          key: "sketch",
          get: function get2() {
            return this._sketch;
          }
        }, {
          key: "settings",
          get: function get2() {
            return this._settings;
          }
        }, {
          key: "props",
          get: function get2() {
            return this._props;
          }
        }]);
      })();
      var CACHE = "hot-id-cache";
      var runtimeCollisions = [];
      function isHotReload() {
        var client = getClientAPI();
        return client && client.hot;
      }
      function cacheGet(id) {
        var client = getClientAPI();
        if (!client) return void 0;
        client[CACHE] = client[CACHE] || {};
        return client[CACHE][id];
      }
      function cachePut(id, data2) {
        var client = getClientAPI();
        if (!client) return void 0;
        client[CACHE] = client[CACHE] || {};
        client[CACHE][id] = data2;
      }
      function getTimeProp(oldManager, newSettings) {
        return newSettings.animate ? {
          time: oldManager.props.time
        } : void 0;
      }
      function canvasSketch2(sketch, settings2) {
        if (settings2 === void 0) {
          settings2 = {};
        }
        if (settings2.p5) {
          if (settings2.canvas || settings2.context && typeof settings2.context !== "string") {
            throw new Error(`In { p5 } mode, you can't pass your own canvas or context, unless the context is a "webgl" or "2d" string`);
          }
          var context = typeof settings2.context === "string" ? settings2.context : false;
          settings2 = Object.assign({}, settings2, {
            canvas: false,
            context
          });
        }
        var isHot = isHotReload();
        var hotID;
        if (isHot) {
          hotID = defined$1(settings2.id, "$__DEFAULT_CANVAS_SKETCH_ID__$");
        }
        var isInjecting = isHot && typeof hotID === "string";
        if (isInjecting && runtimeCollisions.includes(hotID)) {
          console.warn("Warning: You have multiple calls to canvasSketch() in --hot mode. You must pass unique { id } strings in settings to enable hot reload across multiple sketches. ", hotID);
          isInjecting = false;
        }
        var preload = Promise.resolve();
        if (isInjecting) {
          runtimeCollisions.push(hotID);
          var previousData = cacheGet(hotID);
          if (previousData) {
            var next = function next2() {
              var newProps = getTimeProp(previousData.manager, settings2);
              previousData.manager.destroy();
              return newProps;
            };
            preload = previousData.load.then(next)["catch"](next);
          }
        }
        return preload.then(function(newProps) {
          var manager = new SketchManager();
          var result;
          if (sketch) {
            settings2 = Object.assign({}, settings2, newProps);
            manager.setup(settings2);
            manager.mount();
            result = manager.loadAndRun(sketch);
          } else {
            result = Promise.resolve(manager);
          }
          if (isInjecting) {
            cachePut(hotID, {
              load: result,
              manager
            });
          }
          return result;
        });
      }
      canvasSketch2.canvasSketch = canvasSketch2;
      canvasSketch2.PaperSizes = PaperSizes;
      return canvasSketch2;
    }));
  }
});

// node_modules/.pnpm/defined@1.0.1/node_modules/defined/index.js
var require_defined = __commonJS({
  "node_modules/.pnpm/defined@1.0.1/node_modules/defined/index.js"(exports, module) {
    "use strict";
    module.exports = function defined() {
      for (var i = 0; i < arguments.length; i++) {
        if (typeof arguments[i] !== "undefined") {
          return arguments[i];
        }
      }
    };
  }
});

// node_modules/.pnpm/canvas-sketch-util@1.10.0/node_modules/canvas-sketch-util/lib/wrap.js
var require_wrap = __commonJS({
  "node_modules/.pnpm/canvas-sketch-util@1.10.0/node_modules/canvas-sketch-util/lib/wrap.js"(exports, module) {
    module.exports = wrap;
    function wrap(value, from, to) {
      if (typeof from !== "number" || typeof to !== "number") {
        throw new TypeError('Must specify "to" and "from" arguments as numbers');
      }
      if (from > to) {
        var t = from;
        from = to;
        to = t;
      }
      var cycle = to - from;
      if (cycle === 0) {
        return to;
      }
      return value - cycle * Math.floor((value - from) / cycle);
    }
  }
});

// node_modules/.pnpm/canvas-sketch-util@1.10.0/node_modules/canvas-sketch-util/math.js
var require_math = __commonJS({
  "node_modules/.pnpm/canvas-sketch-util@1.10.0/node_modules/canvas-sketch-util/math.js"(exports, module) {
    var defined = require_defined();
    var wrap = require_wrap();
    var EPSILON = Number.EPSILON;
    function clamp(value, min, max) {
      return min < max ? value < min ? min : value > max ? max : value : value < max ? max : value > min ? min : value;
    }
    function clamp01(v) {
      return clamp(v, 0, 1);
    }
    function lerp2(min, max, t) {
      return min * (1 - t) + max * t;
    }
    function inverseLerp(min, max, t) {
      if (Math.abs(min - max) < EPSILON) return 0;
      else return (t - min) / (max - min);
    }
    function smoothstep(min, max, t) {
      var x = clamp(inverseLerp(min, max, t), 0, 1);
      return x * x * (3 - 2 * x);
    }
    function toFinite(n, defaultValue) {
      defaultValue = defined(defaultValue, 0);
      return typeof n === "number" && isFinite(n) ? n : defaultValue;
    }
    function expandVector(dims) {
      if (typeof dims !== "number") throw new TypeError("Expected dims argument");
      return function(p, defaultValue) {
        defaultValue = defined(defaultValue, 0);
        var scalar;
        if (p == null) {
          scalar = defaultValue;
        } else if (typeof p === "number" && isFinite(p)) {
          scalar = p;
        }
        var out = [];
        var i;
        if (scalar == null) {
          for (i = 0; i < dims; i++) {
            out[i] = toFinite(p[i], defaultValue);
          }
        } else {
          for (i = 0; i < dims; i++) {
            out[i] = scalar;
          }
        }
        return out;
      };
    }
    function lerpArray(min, max, t, out) {
      out = out || [];
      if (min.length !== max.length) {
        throw new TypeError("min and max array are expected to have the same length");
      }
      for (var i = 0; i < min.length; i++) {
        out[i] = lerp2(min[i], max[i], t);
      }
      return out;
    }
    function newArray(n, initialValue) {
      n = defined(n, 0);
      if (typeof n !== "number") throw new TypeError("Expected n argument to be a number");
      var out = [];
      for (var i = 0; i < n; i++) out.push(initialValue);
      return out;
    }
    function linspace(n, opts) {
      n = defined(n, 0);
      if (typeof n !== "number") throw new TypeError("Expected n argument to be a number");
      opts = opts || {};
      if (typeof opts === "boolean") {
        opts = { endpoint: true };
      }
      var offset = defined(opts.offset, 0);
      if (opts.endpoint) {
        return newArray(n).map(function(_, i) {
          return n <= 1 ? 0 : (i + offset) / (n - 1);
        });
      } else {
        return newArray(n).map(function(_, i) {
          return (i + offset) / n;
        });
      }
    }
    function lerpFrames(values, t, out) {
      t = clamp(t, 0, 1);
      var len = values.length - 1;
      var whole = t * len;
      var frame = Math.floor(whole);
      var fract2 = whole - frame;
      var nextFrame = Math.min(frame + 1, len);
      var a = values[frame % values.length];
      var b = values[nextFrame % values.length];
      if (typeof a === "number" && typeof b === "number") {
        return lerp2(a, b, fract2);
      } else if (Array.isArray(a) && Array.isArray(b)) {
        return lerpArray(a, b, fract2, out);
      } else {
        throw new TypeError("Mismatch in value type of two array elements: " + frame + " and " + nextFrame);
      }
    }
    function mod(a, b) {
      return (a % b + b) % b;
    }
    function degToRad(n) {
      return n * Math.PI / 180;
    }
    function radToDeg(n) {
      return n * 180 / Math.PI;
    }
    function fract(n) {
      return n - Math.floor(n);
    }
    function sign(n) {
      if (n > 0) return 1;
      else if (n < 0) return -1;
      else return 0;
    }
    function pingPong(t, length) {
      t = mod(t, length * 2);
      return length - Math.abs(t - length);
    }
    function damp(a, b, lambda, dt) {
      return lerp2(a, b, 1 - Math.exp(-lambda * dt));
    }
    function dampArray(a, b, lambda, dt, out) {
      out = out || [];
      for (var i = 0; i < a.length; i++) {
        out[i] = damp(a[i], b[i], lambda, dt);
      }
      return out;
    }
    function mapRange(value, inputMin, inputMax, outputMin, outputMax, clamp2) {
      if (Math.abs(inputMin - inputMax) < EPSILON) {
        return outputMin;
      } else {
        var outVal = (value - inputMin) / (inputMax - inputMin) * (outputMax - outputMin) + outputMin;
        if (clamp2) {
          if (outputMax < outputMin) {
            if (outVal < outputMax) outVal = outputMax;
            else if (outVal > outputMin) outVal = outputMin;
          } else {
            if (outVal > outputMax) outVal = outputMax;
            else if (outVal < outputMin) outVal = outputMin;
          }
        }
        return outVal;
      }
    }
    module.exports = {
      mod,
      fract,
      sign,
      degToRad,
      radToDeg,
      wrap,
      pingPong,
      linspace,
      lerp: lerp2,
      lerpArray,
      inverseLerp,
      lerpFrames,
      clamp,
      clamp01,
      smoothstep,
      damp,
      dampArray,
      mapRange,
      expand2D: expandVector(2),
      expand3D: expandVector(3),
      expand4D: expandVector(4)
    };
  }
});

// ../raw/06_2d_canvas_creative/mattdesl__canvas-sketch/examples/animated-grid.js
var canvasSketch = require_canvas_sketch_umd();
var { lerp } = require_math();
var settings = {
  duration: 3,
  dimensions: [640, 640],
  scaleToView: true,
  playbackRate: "throttle",
  animate: true,
  fps: 24
};
canvasSketch(({ update }) => {
  return ({ context, frame, width, height, playhead }) => {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);
    const gridSize = 7;
    const padding = width * 0.2;
    const tileSize = (width - padding * 2) / gridSize;
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        const u = gridSize <= 1 ? 0.5 : x / (gridSize - 1);
        const v = gridSize <= 1 ? 0.5 : y / (gridSize - 1);
        const tx = lerp(padding, width - padding, u);
        const ty = lerp(padding, height - padding, v);
        const offset = u * 0.2 + v * 0.1;
        const t = (playhead + offset) % 1;
        let mod = Math.sin(t * Math.PI);
        mod = Math.pow(mod, 3);
        const length = tileSize * 0.65;
        const thickness = tileSize * 0.1;
        const initialRotation = Math.PI / 2;
        const rotation = initialRotation + mod * Math.PI;
        draw(context, tx, ty, length, thickness, rotation);
      }
    }
  };
  function draw(context, x, y, length, thickness, rotation) {
    context.save();
    context.fillStyle = "black";
    context.translate(x, y);
    context.rotate(rotation);
    context.translate(-x, -y);
    context.fillRect(x - length / 2, y - thickness / 2, length, thickness);
    context.restore();
  }
}, settings);
