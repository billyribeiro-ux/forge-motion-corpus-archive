var jv=Object.create;var qf=Object.defineProperty;var Uv=Object.getOwnPropertyDescriptor;var Hv=Object.getOwnPropertyNames;var Wv=Object.getPrototypeOf,Qv=Object.prototype.hasOwnProperty;var Kv=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(r){throw n=[r],r}};var Pn=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var Gv=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Hv(t))!Qv.call(e,o)&&o!==n&&qf(e,o,{get:()=>t[o],enumerable:!(r=Uv(t,o))||r.enumerable});return e};var D=(e,t,n)=>(n=e!=null?jv(Wv(e)):{},Gv(t||!e||!e.__esModule?qf(n,"default",{value:e,enumerable:!0}):n,e));var _,g=Kv(()=>{_={}});var ap=Pn(W=>{"use strict";g();var Ko=Symbol.for("react.element"),qv=Symbol.for("react.portal"),Xv=Symbol.for("react.fragment"),Zv=Symbol.for("react.strict_mode"),Jv=Symbol.for("react.profiler"),e1=Symbol.for("react.provider"),t1=Symbol.for("react.context"),n1=Symbol.for("react.forward_ref"),r1=Symbol.for("react.suspense"),o1=Symbol.for("react.memo"),i1=Symbol.for("react.lazy"),Xf=Symbol.iterator;function s1(e){return e===null||typeof e!="object"?null:(e=Xf&&e[Xf]||e["@@iterator"],typeof e=="function"?e:null)}var ep={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tp=Object.assign,np={};function Yr(e,t,n){this.props=e,this.context=t,this.refs=np,this.updater=n||ep}Yr.prototype.isReactComponent={};Yr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Yr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function rp(){}rp.prototype=Yr.prototype;function su(e,t,n){this.props=e,this.context=t,this.refs=np,this.updater=n||ep}var lu=su.prototype=new rp;lu.constructor=su;tp(lu,Yr.prototype);lu.isPureReactComponent=!0;var Zf=Array.isArray,op=Object.prototype.hasOwnProperty,au={current:null},ip={key:!0,ref:!0,__self:!0,__source:!0};function sp(e,t,n){var r,o={},i=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(i=""+t.key),t)op.call(t,r)&&!ip.hasOwnProperty(r)&&(o[r]=t[r]);var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){for(var a=Array(l),u=0;u<l;u++)a[u]=arguments[u+2];o.children=a}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)o[r]===void 0&&(o[r]=l[r]);return{$$typeof:Ko,type:e,key:i,ref:s,props:o,_owner:au.current}}function l1(e,t){return{$$typeof:Ko,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function uu(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ko}function a1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Jf=/\/+/g;function iu(e,t){return typeof e=="object"&&e!==null&&e.key!=null?a1(""+e.key):t.toString(36)}function Rs(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Ko:case qv:s=!0}}if(s)return s=e,o=o(s),e=r===""?"."+iu(s,0):r,Zf(o)?(n="",e!=null&&(n=e.replace(Jf,"$&/")+"/"),Rs(o,t,n,"",function(u){return u})):o!=null&&(uu(o)&&(o=l1(o,n+(!o.key||s&&s.key===o.key?"":(""+o.key).replace(Jf,"$&/")+"/")+e)),t.push(o)),1;if(s=0,r=r===""?".":r+":",Zf(e))for(var l=0;l<e.length;l++){i=e[l];var a=r+iu(i,l);s+=Rs(i,t,n,a,o)}else if(a=s1(e),typeof a=="function")for(e=a.call(e),l=0;!(i=e.next()).done;)i=i.value,a=r+iu(i,l++),s+=Rs(i,t,n,a,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Is(e,t,n){if(e==null)return e;var r=[],o=0;return Rs(e,r,"","",function(i){return t.call(n,i,o++)}),r}function u1(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var tt={current:null},Ps={transition:null},c1={ReactCurrentDispatcher:tt,ReactCurrentBatchConfig:Ps,ReactCurrentOwner:au};function lp(){throw Error("act(...) is not supported in production builds of React.")}W.Children={map:Is,forEach:function(e,t,n){Is(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Is(e,function(){t++}),t},toArray:function(e){return Is(e,function(t){return t})||[]},only:function(e){if(!uu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};W.Component=Yr;W.Fragment=Xv;W.Profiler=Jv;W.PureComponent=su;W.StrictMode=Zv;W.Suspense=r1;W.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=c1;W.act=lp;W.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=tp({},e.props),o=e.key,i=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,s=au.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(a in t)op.call(t,a)&&!ip.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&l!==void 0?l[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){l=Array(a);for(var u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}return{$$typeof:Ko,type:e.type,key:o,ref:i,props:r,_owner:s}};W.createContext=function(e){return e={$$typeof:t1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:e1,_context:e},e.Consumer=e};W.createElement=sp;W.createFactory=function(e){var t=sp.bind(null,e);return t.type=e,t};W.createRef=function(){return{current:null}};W.forwardRef=function(e){return{$$typeof:n1,render:e}};W.isValidElement=uu;W.lazy=function(e){return{$$typeof:i1,_payload:{_status:-1,_result:e},_init:u1}};W.memo=function(e,t){return{$$typeof:o1,type:e,compare:t===void 0?null:t}};W.startTransition=function(e){var t=Ps.transition;Ps.transition={};try{e()}finally{Ps.transition=t}};W.unstable_act=lp;W.useCallback=function(e,t){return tt.current.useCallback(e,t)};W.useContext=function(e){return tt.current.useContext(e)};W.useDebugValue=function(){};W.useDeferredValue=function(e){return tt.current.useDeferredValue(e)};W.useEffect=function(e,t){return tt.current.useEffect(e,t)};W.useId=function(){return tt.current.useId()};W.useImperativeHandle=function(e,t,n){return tt.current.useImperativeHandle(e,t,n)};W.useInsertionEffect=function(e,t){return tt.current.useInsertionEffect(e,t)};W.useLayoutEffect=function(e,t){return tt.current.useLayoutEffect(e,t)};W.useMemo=function(e,t){return tt.current.useMemo(e,t)};W.useReducer=function(e,t,n){return tt.current.useReducer(e,t,n)};W.useRef=function(e){return tt.current.useRef(e)};W.useState=function(e){return tt.current.useState(e)};W.useSyncExternalStore=function(e,t,n){return tt.current.useSyncExternalStore(e,t,n)};W.useTransition=function(){return tt.current.useTransition()};W.version="18.3.1"});var L=Pn((OE,up)=>{"use strict";g();up.exports=ap()});var xp=Pn(se=>{"use strict";g();function pu(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<Ns(o,t))e[r]=t,e[n]=o,n=r;else break e}}function Ft(e){return e.length===0?null:e[0]}function Ds(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,i=o>>>1;r<i;){var s=2*(r+1)-1,l=e[s],a=s+1,u=e[a];if(0>Ns(l,n))a<o&&0>Ns(u,l)?(e[r]=u,e[a]=n,r=a):(e[r]=l,e[s]=n,r=s);else if(a<o&&0>Ns(u,n))e[r]=u,e[a]=n,r=a;else break e}}return t}function Ns(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(cp=performance,se.unstable_now=function(){return cp.now()}):(cu=Date,dp=cu.now(),se.unstable_now=function(){return cu.now()-dp});var cp,cu,dp,Xt=[],Nn=[],d1=1,At=null,Ge=3,Ls=!1,xr=!1,Yo=!1,mp=typeof setTimeout=="function"?setTimeout:null,hp=typeof clearTimeout=="function"?clearTimeout:null,fp=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function mu(e){for(var t=Ft(Nn);t!==null;){if(t.callback===null)Ds(Nn);else if(t.startTime<=e)Ds(Nn),t.sortIndex=t.expirationTime,pu(Xt,t);else break;t=Ft(Nn)}}function hu(e){if(Yo=!1,mu(e),!xr)if(Ft(Xt)!==null)xr=!0,yu(gu);else{var t=Ft(Nn);t!==null&&vu(hu,t.startTime-e)}}function gu(e,t){xr=!1,Yo&&(Yo=!1,hp(qo),qo=-1),Ls=!0;var n=Ge;try{for(mu(t),At=Ft(Xt);At!==null&&(!(At.expirationTime>t)||e&&!vp());){var r=At.callback;if(typeof r=="function"){At.callback=null,Ge=At.priorityLevel;var o=r(At.expirationTime<=t);t=se.unstable_now(),typeof o=="function"?At.callback=o:At===Ft(Xt)&&Ds(Xt),mu(t)}else Ds(Xt);At=Ft(Xt)}if(At!==null)var i=!0;else{var s=Ft(Nn);s!==null&&vu(hu,s.startTime-t),i=!1}return i}finally{At=null,Ge=n,Ls=!1}}var zs=!1,Os=null,qo=-1,gp=5,yp=-1;function vp(){return!(se.unstable_now()-yp<gp)}function du(){if(Os!==null){var e=se.unstable_now();yp=e;var t=!0;try{t=Os(!0,e)}finally{t?Go():(zs=!1,Os=null)}}else zs=!1}var Go;typeof fp=="function"?Go=function(){fp(du)}:typeof MessageChannel<"u"?(fu=new MessageChannel,pp=fu.port2,fu.port1.onmessage=du,Go=function(){pp.postMessage(null)}):Go=function(){mp(du,0)};var fu,pp;function yu(e){Os=e,zs||(zs=!0,Go())}function vu(e,t){qo=mp(function(){e(se.unstable_now())},t)}se.unstable_IdlePriority=5;se.unstable_ImmediatePriority=1;se.unstable_LowPriority=4;se.unstable_NormalPriority=3;se.unstable_Profiling=null;se.unstable_UserBlockingPriority=2;se.unstable_cancelCallback=function(e){e.callback=null};se.unstable_continueExecution=function(){xr||Ls||(xr=!0,yu(gu))};se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):gp=0<e?Math.floor(1e3/e):5};se.unstable_getCurrentPriorityLevel=function(){return Ge};se.unstable_getFirstCallbackNode=function(){return Ft(Xt)};se.unstable_next=function(e){switch(Ge){case 1:case 2:case 3:var t=3;break;default:t=Ge}var n=Ge;Ge=t;try{return e()}finally{Ge=n}};se.unstable_pauseExecution=function(){};se.unstable_requestPaint=function(){};se.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Ge;Ge=e;try{return t()}finally{Ge=n}};se.unstable_scheduleCallback=function(e,t,n){var r=se.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:d1++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,pu(Nn,e),Ft(Xt)===null&&e===Ft(Nn)&&(Yo?(hp(qo),qo=-1):Yo=!0,vu(hu,n-r))):(e.sortIndex=o,pu(Xt,e),xr||Ls||(xr=!0,yu(gu))),e};se.unstable_shouldYield=vp;se.unstable_wrapCallback=function(e){var t=Ge;return function(){var n=Ge;Ge=t;try{return e.apply(this,arguments)}finally{Ge=n}}}});var Sp=Pn((ME,wp)=>{"use strict";g();wp.exports=xp()});var A0=Pn(St=>{"use strict";g();var f1=L(),xt=Sp();function T(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var $m=new Set,vi={};function Pr(e,t){yo(e,t),yo(e+"Capture",t)}function yo(e,t){for(vi[e]=t,e=0;e<t.length;e++)$m.add(t[e])}var hn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vu=Object.prototype.hasOwnProperty,p1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,kp={},bp={};function m1(e){return Vu.call(bp,e)?!0:Vu.call(kp,e)?!1:p1.test(e)?bp[e]=!0:(kp[e]=!0,!1)}function h1(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function g1(e,t,n,r){if(t===null||typeof t>"u"||h1(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ot(e,t,n,r,o,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var Ue={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ue[e]=new ot(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ue[t]=new ot(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ue[e]=new ot(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ue[e]=new ot(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ue[e]=new ot(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ue[e]=new ot(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ue[e]=new ot(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ue[e]=new ot(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ue[e]=new ot(e,5,!1,e.toLowerCase(),null,!1,!1)});var Nc=/[\-:]([a-z])/g;function Oc(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Nc,Oc);Ue[t]=new ot(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Nc,Oc);Ue[t]=new ot(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Nc,Oc);Ue[t]=new ot(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ue[e]=new ot(e,1,!1,e.toLowerCase(),null,!1,!1)});Ue.xlinkHref=new ot("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ue[e]=new ot(e,1,!1,e.toLowerCase(),null,!0,!0)});function Dc(e,t,n,r){var o=Ue.hasOwnProperty(t)?Ue[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(g1(t,n,o,r)&&(n=null),r||o===null?m1(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var xn=f1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ms=Symbol.for("react.element"),Zr=Symbol.for("react.portal"),Jr=Symbol.for("react.fragment"),Lc=Symbol.for("react.strict_mode"),ju=Symbol.for("react.profiler"),Tm=Symbol.for("react.provider"),Im=Symbol.for("react.context"),zc=Symbol.for("react.forward_ref"),Uu=Symbol.for("react.suspense"),Hu=Symbol.for("react.suspense_list"),Mc=Symbol.for("react.memo"),Dn=Symbol.for("react.lazy"),Rm=Symbol.for("react.offscreen"),Ep=Symbol.iterator;function Xo(e){return e===null||typeof e!="object"?null:(e=Ep&&e[Ep]||e["@@iterator"],typeof e=="function"?e:null)}var ye=Object.assign,xu;function ii(e){if(xu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);xu=t&&t[1]||""}return`
`+xu+e}var wu=!1;function Su(e,t){if(!e||wu)return"";wu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var o=u.stack.split(`
`),i=r.stack.split(`
`),s=o.length-1,l=i.length-1;1<=s&&0<=l&&o[s]!==i[l];)l--;for(;1<=s&&0<=l;s--,l--)if(o[s]!==i[l]){if(s!==1||l!==1)do if(s--,l--,0>l||o[s]!==i[l]){var a=`
`+o[s].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=s&&0<=l);break}}}finally{wu=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ii(e):""}function y1(e){switch(e.tag){case 5:return ii(e.type);case 16:return ii("Lazy");case 13:return ii("Suspense");case 19:return ii("SuspenseList");case 0:case 2:case 15:return e=Su(e.type,!1),e;case 11:return e=Su(e.type.render,!1),e;case 1:return e=Su(e.type,!0),e;default:return""}}function Wu(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Jr:return"Fragment";case Zr:return"Portal";case ju:return"Profiler";case Lc:return"StrictMode";case Uu:return"Suspense";case Hu:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Im:return(e.displayName||"Context")+".Consumer";case Tm:return(e._context.displayName||"Context")+".Provider";case zc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Mc:return t=e.displayName||null,t!==null?t:Wu(e.type)||"Memo";case Dn:t=e._payload,e=e._init;try{return Wu(e(t))}catch{}}return null}function v1(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Wu(t);case 8:return t===Lc?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Yn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Pm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function x1(e){var t=Pm(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){r=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Fs(e){e._valueTracker||(e._valueTracker=x1(e))}function Nm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Pm(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function pl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Qu(e,t){var n=t.checked;return ye({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ap(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Yn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Om(e,t){t=t.checked,t!=null&&Dc(e,"checked",t,!1)}function Ku(e,t){Om(e,t);var n=Yn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Gu(e,t.type,n):t.hasOwnProperty("defaultValue")&&Gu(e,t.type,Yn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Cp(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Gu(e,t,n){(t!=="number"||pl(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var si=Array.isArray;function co(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Yn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Yu(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(T(91));return ye({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function _p(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(T(92));if(si(n)){if(1<n.length)throw Error(T(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Yn(n)}}function Dm(e,t){var n=Yn(t.value),r=Yn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function $p(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Lm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qu(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Lm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Bs,zm=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Bs=Bs||document.createElement("div"),Bs.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Bs.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function xi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ui={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},w1=["Webkit","ms","Moz","O"];Object.keys(ui).forEach(function(e){w1.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ui[t]=ui[e]})});function Mm(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ui.hasOwnProperty(e)&&ui[e]?(""+t).trim():t+"px"}function Fm(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Mm(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var S1=ye({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Xu(e,t){if(t){if(S1[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(T(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(T(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(T(61))}if(t.style!=null&&typeof t.style!="object")throw Error(T(62))}}function Zu(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ju=null;function Fc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ec=null,fo=null,po=null;function Tp(e){if(e=zi(e)){if(typeof ec!="function")throw Error(T(280));var t=e.stateNode;t&&(t=Vl(t),ec(e.stateNode,e.type,t))}}function Bm(e){fo?po?po.push(e):po=[e]:fo=e}function Vm(){if(fo){var e=fo,t=po;if(po=fo=null,Tp(e),t)for(e=0;e<t.length;e++)Tp(t[e])}}function jm(e,t){return e(t)}function Um(){}var ku=!1;function Hm(e,t,n){if(ku)return e(t,n);ku=!0;try{return jm(e,t,n)}finally{ku=!1,(fo!==null||po!==null)&&(Um(),Vm())}}function wi(e,t){var n=e.stateNode;if(n===null)return null;var r=Vl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(T(231,t,typeof n));return n}var tc=!1;if(hn)try{qr={},Object.defineProperty(qr,"passive",{get:function(){tc=!0}}),window.addEventListener("test",qr,qr),window.removeEventListener("test",qr,qr)}catch{tc=!1}var qr;function k1(e,t,n,r,o,i,s,l,a){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(m){this.onError(m)}}var ci=!1,ml=null,hl=!1,nc=null,b1={onError:function(e){ci=!0,ml=e}};function E1(e,t,n,r,o,i,s,l,a){ci=!1,ml=null,k1.apply(b1,arguments)}function A1(e,t,n,r,o,i,s,l,a){if(E1.apply(this,arguments),ci){if(ci){var u=ml;ci=!1,ml=null}else throw Error(T(198));hl||(hl=!0,nc=u)}}function Nr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Wm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ip(e){if(Nr(e)!==e)throw Error(T(188))}function C1(e){var t=e.alternate;if(!t){if(t=Nr(e),t===null)throw Error(T(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return Ip(o),e;if(i===r)return Ip(o),t;i=i.sibling}throw Error(T(188))}if(n.return!==r.return)n=o,r=i;else{for(var s=!1,l=o.child;l;){if(l===n){s=!0,n=o,r=i;break}if(l===r){s=!0,r=o,n=i;break}l=l.sibling}if(!s){for(l=i.child;l;){if(l===n){s=!0,n=i,r=o;break}if(l===r){s=!0,r=i,n=o;break}l=l.sibling}if(!s)throw Error(T(189))}}if(n.alternate!==r)throw Error(T(190))}if(n.tag!==3)throw Error(T(188));return n.stateNode.current===n?e:t}function Qm(e){return e=C1(e),e!==null?Km(e):null}function Km(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Km(e);if(t!==null)return t;e=e.sibling}return null}var Gm=xt.unstable_scheduleCallback,Rp=xt.unstable_cancelCallback,_1=xt.unstable_shouldYield,$1=xt.unstable_requestPaint,be=xt.unstable_now,T1=xt.unstable_getCurrentPriorityLevel,Bc=xt.unstable_ImmediatePriority,Ym=xt.unstable_UserBlockingPriority,gl=xt.unstable_NormalPriority,I1=xt.unstable_LowPriority,qm=xt.unstable_IdlePriority,zl=null,tn=null;function R1(e){if(tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(zl,e,void 0,(e.current.flags&128)===128)}catch{}}var Ht=Math.clz32?Math.clz32:O1,P1=Math.log,N1=Math.LN2;function O1(e){return e>>>=0,e===0?32:31-(P1(e)/N1|0)|0}var Vs=64,js=4194304;function li(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function yl(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,s=n&268435455;if(s!==0){var l=s&~o;l!==0?r=li(l):(i&=s,i!==0&&(r=li(i)))}else s=n&~o,s!==0?r=li(s):i!==0&&(r=li(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ht(t),o=1<<n,r|=e[n],t&=~o;return r}function D1(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function L1(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-Ht(i),l=1<<s,a=o[s];a===-1?((l&n)===0||(l&r)!==0)&&(o[s]=D1(l,t)):a<=t&&(e.expiredLanes|=l),i&=~l}}function rc(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Xm(){var e=Vs;return Vs<<=1,(Vs&4194240)===0&&(Vs=64),e}function bu(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Di(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ht(t),e[t]=n}function z1(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ht(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function Vc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ht(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var oe=0;function Zm(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Jm,jc,eh,th,nh,oc=!1,Us=[],Vn=null,jn=null,Un=null,Si=new Map,ki=new Map,zn=[],M1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Pp(e,t){switch(e){case"focusin":case"focusout":Vn=null;break;case"dragenter":case"dragleave":jn=null;break;case"mouseover":case"mouseout":Un=null;break;case"pointerover":case"pointerout":Si.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ki.delete(t.pointerId)}}function Zo(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=zi(t),t!==null&&jc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function F1(e,t,n,r,o){switch(t){case"focusin":return Vn=Zo(Vn,e,t,n,r,o),!0;case"dragenter":return jn=Zo(jn,e,t,n,r,o),!0;case"mouseover":return Un=Zo(Un,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return Si.set(i,Zo(Si.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,ki.set(i,Zo(ki.get(i)||null,e,t,n,r,o)),!0}return!1}function rh(e){var t=kr(e.target);if(t!==null){var n=Nr(t);if(n!==null){if(t=n.tag,t===13){if(t=Wm(n),t!==null){e.blockedOn=t,nh(e.priority,function(){eh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function rl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ic(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ju=r,n.target.dispatchEvent(r),Ju=null}else return t=zi(n),t!==null&&jc(t),e.blockedOn=n,!1;t.shift()}return!0}function Np(e,t,n){rl(e)&&n.delete(t)}function B1(){oc=!1,Vn!==null&&rl(Vn)&&(Vn=null),jn!==null&&rl(jn)&&(jn=null),Un!==null&&rl(Un)&&(Un=null),Si.forEach(Np),ki.forEach(Np)}function Jo(e,t){e.blockedOn===t&&(e.blockedOn=null,oc||(oc=!0,xt.unstable_scheduleCallback(xt.unstable_NormalPriority,B1)))}function bi(e){function t(o){return Jo(o,e)}if(0<Us.length){Jo(Us[0],e);for(var n=1;n<Us.length;n++){var r=Us[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Vn!==null&&Jo(Vn,e),jn!==null&&Jo(jn,e),Un!==null&&Jo(Un,e),Si.forEach(t),ki.forEach(t),n=0;n<zn.length;n++)r=zn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<zn.length&&(n=zn[0],n.blockedOn===null);)rh(n),n.blockedOn===null&&zn.shift()}var mo=xn.ReactCurrentBatchConfig,vl=!0;function V1(e,t,n,r){var o=oe,i=mo.transition;mo.transition=null;try{oe=1,Uc(e,t,n,r)}finally{oe=o,mo.transition=i}}function j1(e,t,n,r){var o=oe,i=mo.transition;mo.transition=null;try{oe=4,Uc(e,t,n,r)}finally{oe=o,mo.transition=i}}function Uc(e,t,n,r){if(vl){var o=ic(e,t,n,r);if(o===null)Iu(e,t,r,xl,n),Pp(e,r);else if(F1(o,e,t,n,r))r.stopPropagation();else if(Pp(e,r),t&4&&-1<M1.indexOf(e)){for(;o!==null;){var i=zi(o);if(i!==null&&Jm(i),i=ic(e,t,n,r),i===null&&Iu(e,t,r,xl,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else Iu(e,t,r,null,n)}}var xl=null;function ic(e,t,n,r){if(xl=null,e=Fc(r),e=kr(e),e!==null)if(t=Nr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Wm(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return xl=e,null}function oh(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(T1()){case Bc:return 1;case Ym:return 4;case gl:case I1:return 16;case qm:return 536870912;default:return 16}default:return 16}}var Fn=null,Hc=null,ol=null;function ih(){if(ol)return ol;var e,t=Hc,n=t.length,r,o="value"in Fn?Fn.value:Fn.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===o[i-r];r++);return ol=o.slice(e,1<r?1-r:void 0)}function il(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hs(){return!0}function Op(){return!1}function wt(e){function t(n,r,o,i,s){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Hs:Op,this.isPropagationStopped=Op,this}return ye(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Hs)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Hs)},persist:function(){},isPersistent:Hs}),t}var Eo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wc=wt(Eo),Li=ye({},Eo,{view:0,detail:0}),U1=wt(Li),Eu,Au,ei,Ml=ye({},Li,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ei&&(ei&&e.type==="mousemove"?(Eu=e.screenX-ei.screenX,Au=e.screenY-ei.screenY):Au=Eu=0,ei=e),Eu)},movementY:function(e){return"movementY"in e?e.movementY:Au}}),Dp=wt(Ml),H1=ye({},Ml,{dataTransfer:0}),W1=wt(H1),Q1=ye({},Li,{relatedTarget:0}),Cu=wt(Q1),K1=ye({},Eo,{animationName:0,elapsedTime:0,pseudoElement:0}),G1=wt(K1),Y1=ye({},Eo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),q1=wt(Y1),X1=ye({},Eo,{data:0}),Lp=wt(X1),Z1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},J1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ex={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function tx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ex[e])?!!t[e]:!1}function Qc(){return tx}var nx=ye({},Li,{key:function(e){if(e.key){var t=Z1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=il(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?J1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qc,charCode:function(e){return e.type==="keypress"?il(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?il(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),rx=wt(nx),ox=ye({},Ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zp=wt(ox),ix=ye({},Li,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qc}),sx=wt(ix),lx=ye({},Eo,{propertyName:0,elapsedTime:0,pseudoElement:0}),ax=wt(lx),ux=ye({},Ml,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),cx=wt(ux),dx=[9,13,27,32],Kc=hn&&"CompositionEvent"in window,di=null;hn&&"documentMode"in document&&(di=document.documentMode);var fx=hn&&"TextEvent"in window&&!di,sh=hn&&(!Kc||di&&8<di&&11>=di),Mp=" ",Fp=!1;function lh(e,t){switch(e){case"keyup":return dx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ah(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var eo=!1;function px(e,t){switch(e){case"compositionend":return ah(t);case"keypress":return t.which!==32?null:(Fp=!0,Mp);case"textInput":return e=t.data,e===Mp&&Fp?null:e;default:return null}}function mx(e,t){if(eo)return e==="compositionend"||!Kc&&lh(e,t)?(e=ih(),ol=Hc=Fn=null,eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return sh&&t.locale!=="ko"?null:t.data;default:return null}}var hx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!hx[e.type]:t==="textarea"}function uh(e,t,n,r){Bm(r),t=wl(t,"onChange"),0<t.length&&(n=new Wc("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var fi=null,Ei=null;function gx(e){wh(e,0)}function Fl(e){var t=ro(e);if(Nm(t))return e}function yx(e,t){if(e==="change")return t}var ch=!1;hn&&(hn?(Qs="oninput"in document,Qs||(_u=document.createElement("div"),_u.setAttribute("oninput","return;"),Qs=typeof _u.oninput=="function"),Ws=Qs):Ws=!1,ch=Ws&&(!document.documentMode||9<document.documentMode));var Ws,Qs,_u;function Vp(){fi&&(fi.detachEvent("onpropertychange",dh),Ei=fi=null)}function dh(e){if(e.propertyName==="value"&&Fl(Ei)){var t=[];uh(t,Ei,e,Fc(e)),Hm(gx,t)}}function vx(e,t,n){e==="focusin"?(Vp(),fi=t,Ei=n,fi.attachEvent("onpropertychange",dh)):e==="focusout"&&Vp()}function xx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fl(Ei)}function wx(e,t){if(e==="click")return Fl(t)}function Sx(e,t){if(e==="input"||e==="change")return Fl(t)}function kx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Qt=typeof Object.is=="function"?Object.is:kx;function Ai(e,t){if(Qt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!Vu.call(t,o)||!Qt(e[o],t[o]))return!1}return!0}function jp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Up(e,t){var n=jp(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=jp(n)}}function fh(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?fh(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ph(){for(var e=window,t=pl();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=pl(e.document)}return t}function Gc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function bx(e){var t=ph(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&fh(n.ownerDocument.documentElement,n)){if(r!==null&&Gc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=Up(n,i);var s=Up(n,r);o&&s&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ex=hn&&"documentMode"in document&&11>=document.documentMode,to=null,sc=null,pi=null,lc=!1;function Hp(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;lc||to==null||to!==pl(r)||(r=to,"selectionStart"in r&&Gc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),pi&&Ai(pi,r)||(pi=r,r=wl(sc,"onSelect"),0<r.length&&(t=new Wc("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=to)))}function Ks(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var no={animationend:Ks("Animation","AnimationEnd"),animationiteration:Ks("Animation","AnimationIteration"),animationstart:Ks("Animation","AnimationStart"),transitionend:Ks("Transition","TransitionEnd")},$u={},mh={};hn&&(mh=document.createElement("div").style,"AnimationEvent"in window||(delete no.animationend.animation,delete no.animationiteration.animation,delete no.animationstart.animation),"TransitionEvent"in window||delete no.transitionend.transition);function Bl(e){if($u[e])return $u[e];if(!no[e])return e;var t=no[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mh)return $u[e]=t[n];return e}var hh=Bl("animationend"),gh=Bl("animationiteration"),yh=Bl("animationstart"),vh=Bl("transitionend"),xh=new Map,Wp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xn(e,t){xh.set(e,t),Pr(t,[e])}for(Gs=0;Gs<Wp.length;Gs++)Ys=Wp[Gs],Qp=Ys.toLowerCase(),Kp=Ys[0].toUpperCase()+Ys.slice(1),Xn(Qp,"on"+Kp);var Ys,Qp,Kp,Gs;Xn(hh,"onAnimationEnd");Xn(gh,"onAnimationIteration");Xn(yh,"onAnimationStart");Xn("dblclick","onDoubleClick");Xn("focusin","onFocus");Xn("focusout","onBlur");Xn(vh,"onTransitionEnd");yo("onMouseEnter",["mouseout","mouseover"]);yo("onMouseLeave",["mouseout","mouseover"]);yo("onPointerEnter",["pointerout","pointerover"]);yo("onPointerLeave",["pointerout","pointerover"]);Pr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Pr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Pr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Pr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Pr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Pr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ai="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ax=new Set("cancel close invalid load scroll toggle".split(" ").concat(ai));function Gp(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,A1(r,t,void 0,e),e.currentTarget=null}function wh(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var s=r.length-1;0<=s;s--){var l=r[s],a=l.instance,u=l.currentTarget;if(l=l.listener,a!==i&&o.isPropagationStopped())break e;Gp(o,l,u),i=a}else for(s=0;s<r.length;s++){if(l=r[s],a=l.instance,u=l.currentTarget,l=l.listener,a!==i&&o.isPropagationStopped())break e;Gp(o,l,u),i=a}}}if(hl)throw e=nc,hl=!1,nc=null,e}function ae(e,t){var n=t[fc];n===void 0&&(n=t[fc]=new Set);var r=e+"__bubble";n.has(r)||(Sh(t,e,2,!1),n.add(r))}function Tu(e,t,n){var r=0;t&&(r|=4),Sh(n,e,r,t)}var qs="_reactListening"+Math.random().toString(36).slice(2);function Ci(e){if(!e[qs]){e[qs]=!0,$m.forEach(function(n){n!=="selectionchange"&&(Ax.has(n)||Tu(n,!1,e),Tu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qs]||(t[qs]=!0,Tu("selectionchange",!1,t))}}function Sh(e,t,n,r){switch(oh(t)){case 1:var o=V1;break;case 4:o=j1;break;default:o=Uc}n=o.bind(null,t,n,e),o=void 0,!tc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Iu(e,t,n,r,o){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var l=r.stateNode.containerInfo;if(l===o||l.nodeType===8&&l.parentNode===o)break;if(s===4)for(s=r.return;s!==null;){var a=s.tag;if((a===3||a===4)&&(a=s.stateNode.containerInfo,a===o||a.nodeType===8&&a.parentNode===o))return;s=s.return}for(;l!==null;){if(s=kr(l),s===null)return;if(a=s.tag,a===5||a===6){r=i=s;continue e}l=l.parentNode}}r=r.return}Hm(function(){var u=i,m=Fc(n),f=[];e:{var h=xh.get(e);if(h!==void 0){var y=Wc,x=e;switch(e){case"keypress":if(il(n)===0)break e;case"keydown":case"keyup":y=rx;break;case"focusin":x="focus",y=Cu;break;case"focusout":x="blur",y=Cu;break;case"beforeblur":case"afterblur":y=Cu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Dp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=W1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=sx;break;case hh:case gh:case yh:y=G1;break;case vh:y=ax;break;case"scroll":y=U1;break;case"wheel":y=cx;break;case"copy":case"cut":case"paste":y=q1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=zp}var w=(t&4)!==0,A=!w&&e==="scroll",d=w?h!==null?h+"Capture":null:h;w=[];for(var c=u,p;c!==null;){p=c;var v=p.stateNode;if(p.tag===5&&v!==null&&(p=v,d!==null&&(v=wi(c,d),v!=null&&w.push(_i(c,v,p)))),A)break;c=c.return}0<w.length&&(h=new y(h,x,null,n,m),f.push({event:h,listeners:w}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",h&&n!==Ju&&(x=n.relatedTarget||n.fromElement)&&(kr(x)||x[gn]))break e;if((y||h)&&(h=m.window===m?m:(h=m.ownerDocument)?h.defaultView||h.parentWindow:window,y?(x=n.relatedTarget||n.toElement,y=u,x=x?kr(x):null,x!==null&&(A=Nr(x),x!==A||x.tag!==5&&x.tag!==6)&&(x=null)):(y=null,x=u),y!==x)){if(w=Dp,v="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=zp,v="onPointerLeave",d="onPointerEnter",c="pointer"),A=y==null?h:ro(y),p=x==null?h:ro(x),h=new w(v,c+"leave",y,n,m),h.target=A,h.relatedTarget=p,v=null,kr(m)===u&&(w=new w(d,c+"enter",x,n,m),w.target=p,w.relatedTarget=A,v=w),A=v,y&&x)t:{for(w=y,d=x,c=0,p=w;p;p=Xr(p))c++;for(p=0,v=d;v;v=Xr(v))p++;for(;0<c-p;)w=Xr(w),c--;for(;0<p-c;)d=Xr(d),p--;for(;c--;){if(w===d||d!==null&&w===d.alternate)break t;w=Xr(w),d=Xr(d)}w=null}else w=null;y!==null&&Yp(f,h,y,w,!1),x!==null&&A!==null&&Yp(f,A,x,w,!0)}}e:{if(h=u?ro(u):window,y=h.nodeName&&h.nodeName.toLowerCase(),y==="select"||y==="input"&&h.type==="file")var S=yx;else if(Bp(h))if(ch)S=Sx;else{S=xx;var E=vx}else(y=h.nodeName)&&y.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(S=wx);if(S&&(S=S(e,u))){uh(f,S,n,m);break e}E&&E(e,h,u),e==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Gu(h,"number",h.value)}switch(E=u?ro(u):window,e){case"focusin":(Bp(E)||E.contentEditable==="true")&&(to=E,sc=u,pi=null);break;case"focusout":pi=sc=to=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,Hp(f,n,m);break;case"selectionchange":if(Ex)break;case"keydown":case"keyup":Hp(f,n,m)}var b;if(Kc)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else eo?lh(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(sh&&n.locale!=="ko"&&(eo||C!=="onCompositionStart"?C==="onCompositionEnd"&&eo&&(b=ih()):(Fn=m,Hc="value"in Fn?Fn.value:Fn.textContent,eo=!0)),E=wl(u,C),0<E.length&&(C=new Lp(C,e,null,n,m),f.push({event:C,listeners:E}),b?C.data=b:(b=ah(n),b!==null&&(C.data=b)))),(b=fx?px(e,n):mx(e,n))&&(u=wl(u,"onBeforeInput"),0<u.length&&(m=new Lp("onBeforeInput","beforeinput",null,n,m),f.push({event:m,listeners:u}),m.data=b))}wh(f,t)})}function _i(e,t,n){return{instance:e,listener:t,currentTarget:n}}function wl(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=wi(e,n),i!=null&&r.unshift(_i(e,i,o)),i=wi(e,t),i!=null&&r.push(_i(e,i,o))),e=e.return}return r}function Xr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Yp(e,t,n,r,o){for(var i=t._reactName,s=[];n!==null&&n!==r;){var l=n,a=l.alternate,u=l.stateNode;if(a!==null&&a===r)break;l.tag===5&&u!==null&&(l=u,o?(a=wi(n,i),a!=null&&s.unshift(_i(n,a,l))):o||(a=wi(n,i),a!=null&&s.push(_i(n,a,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Cx=/\r\n?/g,_x=/\u0000|\uFFFD/g;function qp(e){return(typeof e=="string"?e:""+e).replace(Cx,`
`).replace(_x,"")}function Xs(e,t,n){if(t=qp(t),qp(e)!==t&&n)throw Error(T(425))}function Sl(){}var ac=null,uc=null;function cc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var dc=typeof setTimeout=="function"?setTimeout:void 0,$x=typeof clearTimeout=="function"?clearTimeout:void 0,Xp=typeof Promise=="function"?Promise:void 0,Tx=typeof queueMicrotask=="function"?queueMicrotask:typeof Xp<"u"?function(e){return Xp.resolve(null).then(e).catch(Ix)}:dc;function Ix(e){setTimeout(function(){throw e})}function Ru(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),bi(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);bi(t)}function Hn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Zp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Ao=Math.random().toString(36).slice(2),en="__reactFiber$"+Ao,$i="__reactProps$"+Ao,gn="__reactContainer$"+Ao,fc="__reactEvents$"+Ao,Rx="__reactListeners$"+Ao,Px="__reactHandles$"+Ao;function kr(e){var t=e[en];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gn]||n[en]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Zp(e);e!==null;){if(n=e[en])return n;e=Zp(e)}return t}e=n,n=e.parentNode}return null}function zi(e){return e=e[en]||e[gn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ro(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(T(33))}function Vl(e){return e[$i]||null}var pc=[],oo=-1;function Zn(e){return{current:e}}function ue(e){0>oo||(e.current=pc[oo],pc[oo]=null,oo--)}function le(e,t){oo++,pc[oo]=e.current,e.current=t}var qn={},Ze=Zn(qn),dt=Zn(!1),_r=qn;function vo(e,t){var n=e.type.contextTypes;if(!n)return qn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function ft(e){return e=e.childContextTypes,e!=null}function kl(){ue(dt),ue(Ze)}function Jp(e,t,n){if(Ze.current!==qn)throw Error(T(168));le(Ze,t),le(dt,n)}function kh(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(T(108,v1(e)||"Unknown",o));return ye({},n,r)}function bl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||qn,_r=Ze.current,le(Ze,e),le(dt,dt.current),!0}function em(e,t,n){var r=e.stateNode;if(!r)throw Error(T(169));n?(e=kh(e,t,_r),r.__reactInternalMemoizedMergedChildContext=e,ue(dt),ue(Ze),le(Ze,e)):ue(dt),le(dt,n)}var dn=null,jl=!1,Pu=!1;function bh(e){dn===null?dn=[e]:dn.push(e)}function Nx(e){jl=!0,bh(e)}function Jn(){if(!Pu&&dn!==null){Pu=!0;var e=0,t=oe;try{var n=dn;for(oe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}dn=null,jl=!1}catch(o){throw dn!==null&&(dn=dn.slice(e+1)),Gm(Bc,Jn),o}finally{oe=t,Pu=!1}}return null}var io=[],so=0,El=null,Al=0,Ct=[],_t=0,$r=null,fn=1,pn="";function wr(e,t){io[so++]=Al,io[so++]=El,El=e,Al=t}function Eh(e,t,n){Ct[_t++]=fn,Ct[_t++]=pn,Ct[_t++]=$r,$r=e;var r=fn;e=pn;var o=32-Ht(r)-1;r&=~(1<<o),n+=1;var i=32-Ht(t)+o;if(30<i){var s=o-o%5;i=(r&(1<<s)-1).toString(32),r>>=s,o-=s,fn=1<<32-Ht(t)+o|n<<o|r,pn=i+e}else fn=1<<i|n<<o|r,pn=e}function Yc(e){e.return!==null&&(wr(e,1),Eh(e,1,0))}function qc(e){for(;e===El;)El=io[--so],io[so]=null,Al=io[--so],io[so]=null;for(;e===$r;)$r=Ct[--_t],Ct[_t]=null,pn=Ct[--_t],Ct[_t]=null,fn=Ct[--_t],Ct[_t]=null}var vt=null,yt=null,fe=!1,Ut=null;function Ah(e,t){var n=$t(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function tm(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,vt=e,yt=Hn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,vt=e,yt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=$r!==null?{id:fn,overflow:pn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=$t(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,vt=e,yt=null,!0):!1;default:return!1}}function mc(e){return(e.mode&1)!==0&&(e.flags&128)===0}function hc(e){if(fe){var t=yt;if(t){var n=t;if(!tm(e,t)){if(mc(e))throw Error(T(418));t=Hn(n.nextSibling);var r=vt;t&&tm(e,t)?Ah(r,n):(e.flags=e.flags&-4097|2,fe=!1,vt=e)}}else{if(mc(e))throw Error(T(418));e.flags=e.flags&-4097|2,fe=!1,vt=e}}}function nm(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;vt=e}function Zs(e){if(e!==vt)return!1;if(!fe)return nm(e),fe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!cc(e.type,e.memoizedProps)),t&&(t=yt)){if(mc(e))throw Ch(),Error(T(418));for(;t;)Ah(e,t),t=Hn(t.nextSibling)}if(nm(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){yt=Hn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}yt=null}}else yt=vt?Hn(e.stateNode.nextSibling):null;return!0}function Ch(){for(var e=yt;e;)e=Hn(e.nextSibling)}function xo(){yt=vt=null,fe=!1}function Xc(e){Ut===null?Ut=[e]:Ut.push(e)}var Ox=xn.ReactCurrentBatchConfig;function ti(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(T(309));var r=n.stateNode}if(!r)throw Error(T(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var l=o.refs;s===null?delete l[i]:l[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(T(284));if(!n._owner)throw Error(T(290,e))}return e}function Js(e,t){throw e=Object.prototype.toString.call(t),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function rm(e){var t=e._init;return t(e._payload)}function _h(e){function t(d,c){if(e){var p=d.deletions;p===null?(d.deletions=[c],d.flags|=16):p.push(c)}}function n(d,c){if(!e)return null;for(;c!==null;)t(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function o(d,c){return d=Gn(d,c),d.index=0,d.sibling=null,d}function i(d,c,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<c?(d.flags|=2,c):p):(d.flags|=2,c)):(d.flags|=1048576,c)}function s(d){return e&&d.alternate===null&&(d.flags|=2),d}function l(d,c,p,v){return c===null||c.tag!==6?(c=Fu(p,d.mode,v),c.return=d,c):(c=o(c,p),c.return=d,c)}function a(d,c,p,v){var S=p.type;return S===Jr?m(d,c,p.props.children,v,p.key):c!==null&&(c.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Dn&&rm(S)===c.type)?(v=o(c,p.props),v.ref=ti(d,c,p),v.return=d,v):(v=fl(p.type,p.key,p.props,null,d.mode,v),v.ref=ti(d,c,p),v.return=d,v)}function u(d,c,p,v){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=Bu(p,d.mode,v),c.return=d,c):(c=o(c,p.children||[]),c.return=d,c)}function m(d,c,p,v,S){return c===null||c.tag!==7?(c=Cr(p,d.mode,v,S),c.return=d,c):(c=o(c,p),c.return=d,c)}function f(d,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Fu(""+c,d.mode,p),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Ms:return p=fl(c.type,c.key,c.props,null,d.mode,p),p.ref=ti(d,null,c),p.return=d,p;case Zr:return c=Bu(c,d.mode,p),c.return=d,c;case Dn:var v=c._init;return f(d,v(c._payload),p)}if(si(c)||Xo(c))return c=Cr(c,d.mode,p,null),c.return=d,c;Js(d,c)}return null}function h(d,c,p,v){var S=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return S!==null?null:l(d,c,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ms:return p.key===S?a(d,c,p,v):null;case Zr:return p.key===S?u(d,c,p,v):null;case Dn:return S=p._init,h(d,c,S(p._payload),v)}if(si(p)||Xo(p))return S!==null?null:m(d,c,p,v,null);Js(d,p)}return null}function y(d,c,p,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return d=d.get(p)||null,l(c,d,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ms:return d=d.get(v.key===null?p:v.key)||null,a(c,d,v,S);case Zr:return d=d.get(v.key===null?p:v.key)||null,u(c,d,v,S);case Dn:var E=v._init;return y(d,c,p,E(v._payload),S)}if(si(v)||Xo(v))return d=d.get(p)||null,m(c,d,v,S,null);Js(c,v)}return null}function x(d,c,p,v){for(var S=null,E=null,b=c,C=c=0,N=null;b!==null&&C<p.length;C++){b.index>C?(N=b,b=null):N=b.sibling;var O=h(d,b,p[C],v);if(O===null){b===null&&(b=N);break}e&&b&&O.alternate===null&&t(d,b),c=i(O,c,C),E===null?S=O:E.sibling=O,E=O,b=N}if(C===p.length)return n(d,b),fe&&wr(d,C),S;if(b===null){for(;C<p.length;C++)b=f(d,p[C],v),b!==null&&(c=i(b,c,C),E===null?S=b:E.sibling=b,E=b);return fe&&wr(d,C),S}for(b=r(d,b);C<p.length;C++)N=y(b,d,C,p[C],v),N!==null&&(e&&N.alternate!==null&&b.delete(N.key===null?C:N.key),c=i(N,c,C),E===null?S=N:E.sibling=N,E=N);return e&&b.forEach(function(B){return t(d,B)}),fe&&wr(d,C),S}function w(d,c,p,v){var S=Xo(p);if(typeof S!="function")throw Error(T(150));if(p=S.call(p),p==null)throw Error(T(151));for(var E=S=null,b=c,C=c=0,N=null,O=p.next();b!==null&&!O.done;C++,O=p.next()){b.index>C?(N=b,b=null):N=b.sibling;var B=h(d,b,O.value,v);if(B===null){b===null&&(b=N);break}e&&b&&B.alternate===null&&t(d,b),c=i(B,c,C),E===null?S=B:E.sibling=B,E=B,b=N}if(O.done)return n(d,b),fe&&wr(d,C),S;if(b===null){for(;!O.done;C++,O=p.next())O=f(d,O.value,v),O!==null&&(c=i(O,c,C),E===null?S=O:E.sibling=O,E=O);return fe&&wr(d,C),S}for(b=r(d,b);!O.done;C++,O=p.next())O=y(b,d,C,O.value,v),O!==null&&(e&&O.alternate!==null&&b.delete(O.key===null?C:O.key),c=i(O,c,C),E===null?S=O:E.sibling=O,E=O);return e&&b.forEach(function(Q){return t(d,Q)}),fe&&wr(d,C),S}function A(d,c,p,v){if(typeof p=="object"&&p!==null&&p.type===Jr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Ms:e:{for(var S=p.key,E=c;E!==null;){if(E.key===S){if(S=p.type,S===Jr){if(E.tag===7){n(d,E.sibling),c=o(E,p.props.children),c.return=d,d=c;break e}}else if(E.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Dn&&rm(S)===E.type){n(d,E.sibling),c=o(E,p.props),c.ref=ti(d,E,p),c.return=d,d=c;break e}n(d,E);break}else t(d,E);E=E.sibling}p.type===Jr?(c=Cr(p.props.children,d.mode,v,p.key),c.return=d,d=c):(v=fl(p.type,p.key,p.props,null,d.mode,v),v.ref=ti(d,c,p),v.return=d,d=v)}return s(d);case Zr:e:{for(E=p.key;c!==null;){if(c.key===E)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(d,c.sibling),c=o(c,p.children||[]),c.return=d,d=c;break e}else{n(d,c);break}else t(d,c);c=c.sibling}c=Bu(p,d.mode,v),c.return=d,d=c}return s(d);case Dn:return E=p._init,A(d,c,E(p._payload),v)}if(si(p))return x(d,c,p,v);if(Xo(p))return w(d,c,p,v);Js(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(d,c.sibling),c=o(c,p),c.return=d,d=c):(n(d,c),c=Fu(p,d.mode,v),c.return=d,d=c),s(d)):n(d,c)}return A}var wo=_h(!0),$h=_h(!1),Cl=Zn(null),_l=null,lo=null,Zc=null;function Jc(){Zc=lo=_l=null}function ed(e){var t=Cl.current;ue(Cl),e._currentValue=t}function gc(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function ho(e,t){_l=e,Zc=lo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(ct=!0),e.firstContext=null)}function It(e){var t=e._currentValue;if(Zc!==e)if(e={context:e,memoizedValue:t,next:null},lo===null){if(_l===null)throw Error(T(308));lo=e,_l.dependencies={lanes:0,firstContext:e}}else lo=lo.next=e;return t}var br=null;function td(e){br===null?br=[e]:br.push(e)}function Th(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,td(t)):(n.next=o.next,o.next=n),t.interleaved=n,yn(e,r)}function yn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ln=!1;function nd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ih(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function mn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Wn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(X&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,yn(e,n)}return o=r.interleaved,o===null?(t.next=t,td(r)):(t.next=o.next,o.next=t),r.interleaved=t,yn(e,n)}function sl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Vc(e,n)}}function om(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=s:i=i.next=s,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function $l(e,t,n,r){var o=e.updateQueue;Ln=!1;var i=o.firstBaseUpdate,s=o.lastBaseUpdate,l=o.shared.pending;if(l!==null){o.shared.pending=null;var a=l,u=a.next;a.next=null,s===null?i=u:s.next=u,s=a;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==s&&(l===null?m.firstBaseUpdate=u:l.next=u,m.lastBaseUpdate=a))}if(i!==null){var f=o.baseState;s=0,m=u=a=null,l=i;do{var h=l.lane,y=l.eventTime;if((r&h)===h){m!==null&&(m=m.next={eventTime:y,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var x=e,w=l;switch(h=t,y=n,w.tag){case 1:if(x=w.payload,typeof x=="function"){f=x.call(y,f,h);break e}f=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,h=typeof x=="function"?x.call(y,f,h):x,h==null)break e;f=ye({},f,h);break e;case 2:Ln=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,h=o.effects,h===null?o.effects=[l]:h.push(l))}else y={eventTime:y,lane:h,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(u=m=y,a=f):m=m.next=y,s|=h;if(l=l.next,l===null){if(l=o.shared.pending,l===null)break;h=l,l=h.next,h.next=null,o.lastBaseUpdate=h,o.shared.pending=null}}while(!0);if(m===null&&(a=f),o.baseState=a,o.firstBaseUpdate=u,o.lastBaseUpdate=m,t=o.shared.interleaved,t!==null){o=t;do s|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);Ir|=s,e.lanes=s,e.memoizedState=f}}function im(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(T(191,o));o.call(r)}}}var Mi={},nn=Zn(Mi),Ti=Zn(Mi),Ii=Zn(Mi);function Er(e){if(e===Mi)throw Error(T(174));return e}function rd(e,t){switch(le(Ii,t),le(Ti,e),le(nn,Mi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:qu(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=qu(t,e)}ue(nn),le(nn,t)}function So(){ue(nn),ue(Ti),ue(Ii)}function Rh(e){Er(Ii.current);var t=Er(nn.current),n=qu(t,e.type);t!==n&&(le(Ti,e),le(nn,n))}function od(e){Ti.current===e&&(ue(nn),ue(Ti))}var he=Zn(0);function Tl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Nu=[];function id(){for(var e=0;e<Nu.length;e++)Nu[e]._workInProgressVersionPrimary=null;Nu.length=0}var ll=xn.ReactCurrentDispatcher,Ou=xn.ReactCurrentBatchConfig,Tr=0,ge=null,Te=null,ze=null,Il=!1,mi=!1,Ri=0,Dx=0;function Ye(){throw Error(T(321))}function sd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Qt(e[n],t[n]))return!1;return!0}function ld(e,t,n,r,o,i){if(Tr=i,ge=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ll.current=e===null||e.memoizedState===null?Fx:Bx,e=n(r,o),mi){i=0;do{if(mi=!1,Ri=0,25<=i)throw Error(T(301));i+=1,ze=Te=null,t.updateQueue=null,ll.current=Vx,e=n(r,o)}while(mi)}if(ll.current=Rl,t=Te!==null&&Te.next!==null,Tr=0,ze=Te=ge=null,Il=!1,t)throw Error(T(300));return e}function ad(){var e=Ri!==0;return Ri=0,e}function Jt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?ge.memoizedState=ze=e:ze=ze.next=e,ze}function Rt(){if(Te===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=ze===null?ge.memoizedState:ze.next;if(t!==null)ze=t,Te=e;else{if(e===null)throw Error(T(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},ze===null?ge.memoizedState=ze=e:ze=ze.next=e}return ze}function Pi(e,t){return typeof t=="function"?t(e):t}function Du(e){var t=Rt(),n=t.queue;if(n===null)throw Error(T(311));n.lastRenderedReducer=e;var r=Te,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var s=o.next;o.next=i.next,i.next=s}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var l=s=null,a=null,u=i;do{var m=u.lane;if((Tr&m)===m)a!==null&&(a=a.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:m,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};a===null?(l=a=f,s=r):a=a.next=f,ge.lanes|=m,Ir|=m}u=u.next}while(u!==null&&u!==i);a===null?s=r:a.next=l,Qt(r,t.memoizedState)||(ct=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,ge.lanes|=i,Ir|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Lu(e){var t=Rt(),n=t.queue;if(n===null)throw Error(T(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var s=o=o.next;do i=e(i,s.action),s=s.next;while(s!==o);Qt(i,t.memoizedState)||(ct=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Ph(){}function Nh(e,t){var n=ge,r=Rt(),o=t(),i=!Qt(r.memoizedState,o);if(i&&(r.memoizedState=o,ct=!0),r=r.queue,ud(Lh.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||ze!==null&&ze.memoizedState.tag&1){if(n.flags|=2048,Ni(9,Dh.bind(null,n,r,o,t),void 0,null),Me===null)throw Error(T(349));(Tr&30)!==0||Oh(n,t,o)}return o}function Oh(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Dh(e,t,n,r){t.value=n,t.getSnapshot=r,zh(t)&&Mh(e)}function Lh(e,t,n){return n(function(){zh(t)&&Mh(e)})}function zh(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Qt(e,n)}catch{return!0}}function Mh(e){var t=yn(e,1);t!==null&&Wt(t,e,1,-1)}function sm(e){var t=Jt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pi,lastRenderedState:e},t.queue=e,e=e.dispatch=Mx.bind(null,ge,e),[t.memoizedState,e]}function Ni(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Fh(){return Rt().memoizedState}function al(e,t,n,r){var o=Jt();ge.flags|=e,o.memoizedState=Ni(1|t,n,void 0,r===void 0?null:r)}function Ul(e,t,n,r){var o=Rt();r=r===void 0?null:r;var i=void 0;if(Te!==null){var s=Te.memoizedState;if(i=s.destroy,r!==null&&sd(r,s.deps)){o.memoizedState=Ni(t,n,i,r);return}}ge.flags|=e,o.memoizedState=Ni(1|t,n,i,r)}function lm(e,t){return al(8390656,8,e,t)}function ud(e,t){return Ul(2048,8,e,t)}function Bh(e,t){return Ul(4,2,e,t)}function Vh(e,t){return Ul(4,4,e,t)}function jh(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Uh(e,t,n){return n=n!=null?n.concat([e]):null,Ul(4,4,jh.bind(null,t,e),n)}function cd(){}function Hh(e,t){var n=Rt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&sd(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Wh(e,t){var n=Rt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&sd(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Qh(e,t,n){return(Tr&21)===0?(e.baseState&&(e.baseState=!1,ct=!0),e.memoizedState=n):(Qt(n,t)||(n=Xm(),ge.lanes|=n,Ir|=n,e.baseState=!0),t)}function Lx(e,t){var n=oe;oe=n!==0&&4>n?n:4,e(!0);var r=Ou.transition;Ou.transition={};try{e(!1),t()}finally{oe=n,Ou.transition=r}}function Kh(){return Rt().memoizedState}function zx(e,t,n){var r=Kn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Gh(e))Yh(t,n);else if(n=Th(e,t,n,r),n!==null){var o=rt();Wt(n,e,r,o),qh(n,t,r)}}function Mx(e,t,n){var r=Kn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gh(e))Yh(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,l=i(s,n);if(o.hasEagerState=!0,o.eagerState=l,Qt(l,s)){var a=t.interleaved;a===null?(o.next=o,td(t)):(o.next=a.next,a.next=o),t.interleaved=o;return}}catch{}n=Th(e,t,o,r),n!==null&&(o=rt(),Wt(n,e,r,o),qh(n,t,r))}}function Gh(e){var t=e.alternate;return e===ge||t!==null&&t===ge}function Yh(e,t){mi=Il=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function qh(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Vc(e,n)}}var Rl={readContext:It,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useInsertionEffect:Ye,useLayoutEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useMutableSource:Ye,useSyncExternalStore:Ye,useId:Ye,unstable_isNewReconciler:!1},Fx={readContext:It,useCallback:function(e,t){return Jt().memoizedState=[e,t===void 0?null:t],e},useContext:It,useEffect:lm,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,al(4194308,4,jh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return al(4194308,4,e,t)},useInsertionEffect:function(e,t){return al(4,2,e,t)},useMemo:function(e,t){var n=Jt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Jt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=zx.bind(null,ge,e),[r.memoizedState,e]},useRef:function(e){var t=Jt();return e={current:e},t.memoizedState=e},useState:sm,useDebugValue:cd,useDeferredValue:function(e){return Jt().memoizedState=e},useTransition:function(){var e=sm(!1),t=e[0];return e=Lx.bind(null,e[1]),Jt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ge,o=Jt();if(fe){if(n===void 0)throw Error(T(407));n=n()}else{if(n=t(),Me===null)throw Error(T(349));(Tr&30)!==0||Oh(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,lm(Lh.bind(null,r,i,e),[e]),r.flags|=2048,Ni(9,Dh.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Jt(),t=Me.identifierPrefix;if(fe){var n=pn,r=fn;n=(r&~(1<<32-Ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ri++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Dx++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Bx={readContext:It,useCallback:Hh,useContext:It,useEffect:ud,useImperativeHandle:Uh,useInsertionEffect:Bh,useLayoutEffect:Vh,useMemo:Wh,useReducer:Du,useRef:Fh,useState:function(){return Du(Pi)},useDebugValue:cd,useDeferredValue:function(e){var t=Rt();return Qh(t,Te.memoizedState,e)},useTransition:function(){var e=Du(Pi)[0],t=Rt().memoizedState;return[e,t]},useMutableSource:Ph,useSyncExternalStore:Nh,useId:Kh,unstable_isNewReconciler:!1},Vx={readContext:It,useCallback:Hh,useContext:It,useEffect:ud,useImperativeHandle:Uh,useInsertionEffect:Bh,useLayoutEffect:Vh,useMemo:Wh,useReducer:Lu,useRef:Fh,useState:function(){return Lu(Pi)},useDebugValue:cd,useDeferredValue:function(e){var t=Rt();return Te===null?t.memoizedState=e:Qh(t,Te.memoizedState,e)},useTransition:function(){var e=Lu(Pi)[0],t=Rt().memoizedState;return[e,t]},useMutableSource:Ph,useSyncExternalStore:Nh,useId:Kh,unstable_isNewReconciler:!1};function Vt(e,t){if(e&&e.defaultProps){t=ye({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function yc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ye({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hl={isMounted:function(e){return(e=e._reactInternals)?Nr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=rt(),o=Kn(e),i=mn(r,o);i.payload=t,n!=null&&(i.callback=n),t=Wn(e,i,o),t!==null&&(Wt(t,e,o,r),sl(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=rt(),o=Kn(e),i=mn(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Wn(e,i,o),t!==null&&(Wt(t,e,o,r),sl(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=rt(),r=Kn(e),o=mn(n,r);o.tag=2,t!=null&&(o.callback=t),t=Wn(e,o,r),t!==null&&(Wt(t,e,r,n),sl(t,e,r))}};function am(e,t,n,r,o,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,s):t.prototype&&t.prototype.isPureReactComponent?!Ai(n,r)||!Ai(o,i):!0}function Xh(e,t,n){var r=!1,o=qn,i=t.contextType;return typeof i=="object"&&i!==null?i=It(i):(o=ft(t)?_r:Ze.current,r=t.contextTypes,i=(r=r!=null)?vo(e,o):qn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Hl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function um(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Hl.enqueueReplaceState(t,t.state,null)}function vc(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},nd(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=It(i):(i=ft(t)?_r:Ze.current,o.context=vo(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(yc(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Hl.enqueueReplaceState(o,o.state,null),$l(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function ko(e,t){try{var n="",r=t;do n+=y1(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function zu(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function xc(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var jx=typeof WeakMap=="function"?WeakMap:Map;function Zh(e,t,n){n=mn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Nl||(Nl=!0,Tc=r),xc(e,t)},n}function Jh(e,t,n){n=mn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){xc(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){xc(e,t),typeof r!="function"&&(Qn===null?Qn=new Set([this]):Qn.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function cm(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new jx;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=nw.bind(null,e,t,n),t.then(e,e))}function dm(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function fm(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=mn(-1,1),t.tag=2,Wn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Ux=xn.ReactCurrentOwner,ct=!1;function nt(e,t,n,r){t.child=e===null?$h(t,null,n,r):wo(t,e.child,n,r)}function pm(e,t,n,r,o){n=n.render;var i=t.ref;return ho(t,o),r=ld(e,t,n,r,i,o),n=ad(),e!==null&&!ct?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(fe&&n&&Yc(t),t.flags|=1,nt(e,t,r,o),t.child)}function mm(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!vd(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,e0(e,t,i,r,o)):(e=fl(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&o)===0){var s=i.memoizedProps;if(n=n.compare,n=n!==null?n:Ai,n(s,r)&&e.ref===t.ref)return vn(e,t,o)}return t.flags|=1,e=Gn(i,r),e.ref=t.ref,e.return=t,t.child=e}function e0(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(Ai(i,r)&&e.ref===t.ref)if(ct=!1,t.pendingProps=r=i,(e.lanes&o)!==0)(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,vn(e,t,o)}return wc(e,t,n,r,o)}function t0(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},le(uo,gt),gt|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,le(uo,gt),gt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,le(uo,gt),gt|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,le(uo,gt),gt|=r;return nt(e,t,o,n),t.child}function n0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function wc(e,t,n,r,o){var i=ft(n)?_r:Ze.current;return i=vo(t,i),ho(t,o),n=ld(e,t,n,r,i,o),r=ad(),e!==null&&!ct?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(fe&&r&&Yc(t),t.flags|=1,nt(e,t,n,o),t.child)}function hm(e,t,n,r,o){if(ft(n)){var i=!0;bl(t)}else i=!1;if(ho(t,o),t.stateNode===null)ul(e,t),Xh(t,n,r),vc(t,n,r,o),r=!0;else if(e===null){var s=t.stateNode,l=t.memoizedProps;s.props=l;var a=s.context,u=n.contextType;typeof u=="object"&&u!==null?u=It(u):(u=ft(n)?_r:Ze.current,u=vo(t,u));var m=n.getDerivedStateFromProps,f=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function";f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==r||a!==u)&&um(t,s,r,u),Ln=!1;var h=t.memoizedState;s.state=h,$l(t,r,s,o),a=t.memoizedState,l!==r||h!==a||dt.current||Ln?(typeof m=="function"&&(yc(t,n,m,r),a=t.memoizedState),(l=Ln||am(t,n,l,r,h,a,u))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),s.props=r,s.state=a,s.context=u,r=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,Ih(e,t),l=t.memoizedProps,u=t.type===t.elementType?l:Vt(t.type,l),s.props=u,f=t.pendingProps,h=s.context,a=n.contextType,typeof a=="object"&&a!==null?a=It(a):(a=ft(n)?_r:Ze.current,a=vo(t,a));var y=n.getDerivedStateFromProps;(m=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==f||h!==a)&&um(t,s,r,a),Ln=!1,h=t.memoizedState,s.state=h,$l(t,r,s,o);var x=t.memoizedState;l!==f||h!==x||dt.current||Ln?(typeof y=="function"&&(yc(t,n,y,r),x=t.memoizedState),(u=Ln||am(t,n,u,r,h,x,a)||!1)?(m||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,x,a),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,x,a)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),s.props=r,s.state=x,s.context=a,r=u):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return Sc(e,t,n,r,i,o)}function Sc(e,t,n,r,o,i){n0(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return o&&em(t,n,!1),vn(e,t,i);r=t.stateNode,Ux.current=t;var l=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=wo(t,e.child,null,i),t.child=wo(t,null,l,i)):nt(e,t,l,i),t.memoizedState=r.state,o&&em(t,n,!0),t.child}function r0(e){var t=e.stateNode;t.pendingContext?Jp(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Jp(e,t.context,!1),rd(e,t.containerInfo)}function gm(e,t,n,r,o){return xo(),Xc(o),t.flags|=256,nt(e,t,n,r),t.child}var kc={dehydrated:null,treeContext:null,retryLane:0};function bc(e){return{baseLanes:e,cachePool:null,transitions:null}}function o0(e,t,n){var r=t.pendingProps,o=he.current,i=!1,s=(t.flags&128)!==0,l;if((l=s)||(l=e!==null&&e.memoizedState===null?!1:(o&2)!==0),l?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),le(he,o&1),e===null)return hc(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=r.children,e=r.fallback,i?(r=t.mode,i=t.child,s={mode:"hidden",children:s},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=s):i=Kl(s,r,0,null),e=Cr(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=bc(n),t.memoizedState=kc,e):dd(t,s));if(o=e.memoizedState,o!==null&&(l=o.dehydrated,l!==null))return Hx(e,t,s,r,l,o,n);if(i){i=r.fallback,s=t.mode,o=e.child,l=o.sibling;var a={mode:"hidden",children:r.children};return(s&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=Gn(o,a),r.subtreeFlags=o.subtreeFlags&14680064),l!==null?i=Gn(l,i):(i=Cr(i,s,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,s=e.child.memoizedState,s=s===null?bc(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~n,t.memoizedState=kc,r}return i=e.child,e=i.sibling,r=Gn(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function dd(e,t){return t=Kl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function el(e,t,n,r){return r!==null&&Xc(r),wo(t,e.child,null,n),e=dd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Hx(e,t,n,r,o,i,s){if(n)return t.flags&256?(t.flags&=-257,r=zu(Error(T(422))),el(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=Kl({mode:"visible",children:r.children},o,0,null),i=Cr(i,o,s,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&wo(t,e.child,null,s),t.child.memoizedState=bc(s),t.memoizedState=kc,i);if((t.mode&1)===0)return el(e,t,s,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,i=Error(T(419)),r=zu(i,r,void 0),el(e,t,s,r)}if(l=(s&e.childLanes)!==0,ct||l){if(r=Me,r!==null){switch(s&-s){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|s))!==0?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,yn(e,o),Wt(r,e,o,-1))}return yd(),r=zu(Error(T(421))),el(e,t,s,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=rw.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,yt=Hn(o.nextSibling),vt=t,fe=!0,Ut=null,e!==null&&(Ct[_t++]=fn,Ct[_t++]=pn,Ct[_t++]=$r,fn=e.id,pn=e.overflow,$r=t),t=dd(t,r.children),t.flags|=4096,t)}function ym(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),gc(e.return,t,n)}function Mu(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function i0(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(nt(e,t,r.children,n),r=he.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ym(e,n,t);else if(e.tag===19)ym(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(le(he,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Tl(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Mu(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Tl(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}Mu(t,!0,n,null,i);break;case"together":Mu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ul(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function vn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ir|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(T(153));if(t.child!==null){for(e=t.child,n=Gn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Wx(e,t,n){switch(t.tag){case 3:r0(t),xo();break;case 5:Rh(t);break;case 1:ft(t.type)&&bl(t);break;case 4:rd(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;le(Cl,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(le(he,he.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?o0(e,t,n):(le(he,he.current&1),e=vn(e,t,n),e!==null?e.sibling:null);le(he,he.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return i0(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),le(he,he.current),r)break;return null;case 22:case 23:return t.lanes=0,t0(e,t,n)}return vn(e,t,n)}var s0,Ec,l0,a0;s0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ec=function(){};l0=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Er(nn.current);var i=null;switch(n){case"input":o=Qu(e,o),r=Qu(e,r),i=[];break;case"select":o=ye({},o,{value:void 0}),r=ye({},r,{value:void 0}),i=[];break;case"textarea":o=Yu(e,o),r=Yu(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Sl)}Xu(n,r);var s;n=null;for(u in o)if(!r.hasOwnProperty(u)&&o.hasOwnProperty(u)&&o[u]!=null)if(u==="style"){var l=o[u];for(s in l)l.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(vi.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var a=r[u];if(l=o?.[u],r.hasOwnProperty(u)&&a!==l&&(a!=null||l!=null))if(u==="style")if(l){for(s in l)!l.hasOwnProperty(s)||a&&a.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in a)a.hasOwnProperty(s)&&l[s]!==a[s]&&(n||(n={}),n[s]=a[s])}else n||(i||(i=[]),i.push(u,n)),n=a;else u==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,l=l?l.__html:void 0,a!=null&&l!==a&&(i=i||[]).push(u,a)):u==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(u,""+a):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(vi.hasOwnProperty(u)?(a!=null&&u==="onScroll"&&ae("scroll",e),i||l===a||(i=[])):(i=i||[]).push(u,a))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};a0=function(e,t,n,r){n!==r&&(t.flags|=4)};function ni(e,t){if(!fe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Qx(e,t,n){var r=t.pendingProps;switch(qc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(t),null;case 1:return ft(t.type)&&kl(),qe(t),null;case 3:return r=t.stateNode,So(),ue(dt),ue(Ze),id(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Zs(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ut!==null&&(Pc(Ut),Ut=null))),Ec(e,t),qe(t),null;case 5:od(t);var o=Er(Ii.current);if(n=t.type,e!==null&&t.stateNode!=null)l0(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(T(166));return qe(t),null}if(e=Er(nn.current),Zs(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[en]=t,r[$i]=i,e=(t.mode&1)!==0,n){case"dialog":ae("cancel",r),ae("close",r);break;case"iframe":case"object":case"embed":ae("load",r);break;case"video":case"audio":for(o=0;o<ai.length;o++)ae(ai[o],r);break;case"source":ae("error",r);break;case"img":case"image":case"link":ae("error",r),ae("load",r);break;case"details":ae("toggle",r);break;case"input":Ap(r,i),ae("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},ae("invalid",r);break;case"textarea":_p(r,i),ae("invalid",r)}Xu(n,i),o=null;for(var s in i)if(i.hasOwnProperty(s)){var l=i[s];s==="children"?typeof l=="string"?r.textContent!==l&&(i.suppressHydrationWarning!==!0&&Xs(r.textContent,l,e),o=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&Xs(r.textContent,l,e),o=["children",""+l]):vi.hasOwnProperty(s)&&l!=null&&s==="onScroll"&&ae("scroll",r)}switch(n){case"input":Fs(r),Cp(r,i,!0);break;case"textarea":Fs(r),$p(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Sl)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Lm(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[en]=t,e[$i]=r,s0(e,t,!1,!1),t.stateNode=e;e:{switch(s=Zu(n,r),n){case"dialog":ae("cancel",e),ae("close",e),o=r;break;case"iframe":case"object":case"embed":ae("load",e),o=r;break;case"video":case"audio":for(o=0;o<ai.length;o++)ae(ai[o],e);o=r;break;case"source":ae("error",e),o=r;break;case"img":case"image":case"link":ae("error",e),ae("load",e),o=r;break;case"details":ae("toggle",e),o=r;break;case"input":Ap(e,r),o=Qu(e,r),ae("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=ye({},r,{value:void 0}),ae("invalid",e);break;case"textarea":_p(e,r),o=Yu(e,r),ae("invalid",e);break;default:o=r}Xu(n,o),l=o;for(i in l)if(l.hasOwnProperty(i)){var a=l[i];i==="style"?Fm(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&zm(e,a)):i==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&xi(e,a):typeof a=="number"&&xi(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(vi.hasOwnProperty(i)?a!=null&&i==="onScroll"&&ae("scroll",e):a!=null&&Dc(e,i,a,s))}switch(n){case"input":Fs(e),Cp(e,r,!1);break;case"textarea":Fs(e),$p(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Yn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?co(e,!!r.multiple,i,!1):r.defaultValue!=null&&co(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Sl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return qe(t),null;case 6:if(e&&t.stateNode!=null)a0(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(T(166));if(n=Er(Ii.current),Er(nn.current),Zs(t)){if(r=t.stateNode,n=t.memoizedProps,r[en]=t,(i=r.nodeValue!==n)&&(e=vt,e!==null))switch(e.tag){case 3:Xs(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Xs(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[en]=t,t.stateNode=r}return qe(t),null;case 13:if(ue(he),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(fe&&yt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ch(),xo(),t.flags|=98560,i=!1;else if(i=Zs(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(T(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(T(317));i[en]=t}else xo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),i=!1}else Ut!==null&&(Pc(Ut),Ut=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(he.current&1)!==0?Ie===0&&(Ie=3):yd())),t.updateQueue!==null&&(t.flags|=4),qe(t),null);case 4:return So(),Ec(e,t),e===null&&Ci(t.stateNode.containerInfo),qe(t),null;case 10:return ed(t.type._context),qe(t),null;case 17:return ft(t.type)&&kl(),qe(t),null;case 19:if(ue(he),i=t.memoizedState,i===null)return qe(t),null;if(r=(t.flags&128)!==0,s=i.rendering,s===null)if(r)ni(i,!1);else{if(Ie!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Tl(e),s!==null){for(t.flags|=128,ni(i,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return le(he,he.current&1|2),t.child}e=e.sibling}i.tail!==null&&be()>bo&&(t.flags|=128,r=!0,ni(i,!1),t.lanes=4194304)}else{if(!r)if(e=Tl(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),ni(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!fe)return qe(t),null}else 2*be()-i.renderingStartTime>bo&&n!==1073741824&&(t.flags|=128,r=!0,ni(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(n=i.last,n!==null?n.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=be(),t.sibling=null,n=he.current,le(he,r?n&1|2:n&1),t):(qe(t),null);case 22:case 23:return gd(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(gt&1073741824)!==0&&(qe(t),t.subtreeFlags&6&&(t.flags|=8192)):qe(t),null;case 24:return null;case 25:return null}throw Error(T(156,t.tag))}function Kx(e,t){switch(qc(t),t.tag){case 1:return ft(t.type)&&kl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return So(),ue(dt),ue(Ze),id(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return od(t),null;case 13:if(ue(he),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(T(340));xo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ue(he),null;case 4:return So(),null;case 10:return ed(t.type._context),null;case 22:case 23:return gd(),null;case 24:return null;default:return null}}var tl=!1,Xe=!1,Gx=typeof WeakSet=="function"?WeakSet:Set,P=null;function ao(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Se(e,t,r)}else n.current=null}function Ac(e,t,n){try{n()}catch(r){Se(e,t,r)}}var vm=!1;function Yx(e,t){if(ac=vl,e=ph(),Gc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var s=0,l=-1,a=-1,u=0,m=0,f=e,h=null;t:for(;;){for(var y;f!==n||o!==0&&f.nodeType!==3||(l=s+o),f!==i||r!==0&&f.nodeType!==3||(a=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(y=f.firstChild)!==null;)h=f,f=y;for(;;){if(f===e)break t;if(h===n&&++u===o&&(l=s),h===i&&++m===r&&(a=s),(y=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=y}n=l===-1||a===-1?null:{start:l,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(uc={focusedElem:e,selectionRange:n},vl=!1,P=t;P!==null;)if(t=P,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,P=e;else for(;P!==null;){t=P;try{var x=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var w=x.memoizedProps,A=x.memoizedState,d=t.stateNode,c=d.getSnapshotBeforeUpdate(t.elementType===t.type?w:Vt(t.type,w),A);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(T(163))}}catch(v){Se(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,P=e;break}P=t.return}return x=vm,vm=!1,x}function hi(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&Ac(t,n,i)}o=o.next}while(o!==r)}}function Wl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Cc(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function u0(e){var t=e.alternate;t!==null&&(e.alternate=null,u0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[en],delete t[$i],delete t[fc],delete t[Rx],delete t[Px])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function c0(e){return e.tag===5||e.tag===3||e.tag===4}function xm(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||c0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sl));else if(r!==4&&(e=e.child,e!==null))for(_c(e,t,n),e=e.sibling;e!==null;)_c(e,t,n),e=e.sibling}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}var Ve=null,jt=!1;function On(e,t,n){for(n=n.child;n!==null;)d0(e,t,n),n=n.sibling}function d0(e,t,n){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(zl,n)}catch{}switch(n.tag){case 5:Xe||ao(n,t);case 6:var r=Ve,o=jt;Ve=null,On(e,t,n),Ve=r,jt=o,Ve!==null&&(jt?(e=Ve,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ve.removeChild(n.stateNode));break;case 18:Ve!==null&&(jt?(e=Ve,n=n.stateNode,e.nodeType===8?Ru(e.parentNode,n):e.nodeType===1&&Ru(e,n),bi(e)):Ru(Ve,n.stateNode));break;case 4:r=Ve,o=jt,Ve=n.stateNode.containerInfo,jt=!0,On(e,t,n),Ve=r,jt=o;break;case 0:case 11:case 14:case 15:if(!Xe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,s=i.destroy;i=i.tag,s!==void 0&&((i&2)!==0||(i&4)!==0)&&Ac(n,t,s),o=o.next}while(o!==r)}On(e,t,n);break;case 1:if(!Xe&&(ao(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){Se(n,t,l)}On(e,t,n);break;case 21:On(e,t,n);break;case 22:n.mode&1?(Xe=(r=Xe)||n.memoizedState!==null,On(e,t,n),Xe=r):On(e,t,n);break;default:On(e,t,n)}}function wm(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Gx),t.forEach(function(r){var o=ow.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Bt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,s=t,l=s;e:for(;l!==null;){switch(l.tag){case 5:Ve=l.stateNode,jt=!1;break e;case 3:Ve=l.stateNode.containerInfo,jt=!0;break e;case 4:Ve=l.stateNode.containerInfo,jt=!0;break e}l=l.return}if(Ve===null)throw Error(T(160));d0(i,s,o),Ve=null,jt=!1;var a=o.alternate;a!==null&&(a.return=null),o.return=null}catch(u){Se(o,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)f0(t,e),t=t.sibling}function f0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Bt(t,e),Zt(e),r&4){try{hi(3,e,e.return),Wl(3,e)}catch(w){Se(e,e.return,w)}try{hi(5,e,e.return)}catch(w){Se(e,e.return,w)}}break;case 1:Bt(t,e),Zt(e),r&512&&n!==null&&ao(n,n.return);break;case 5:if(Bt(t,e),Zt(e),r&512&&n!==null&&ao(n,n.return),e.flags&32){var o=e.stateNode;try{xi(o,"")}catch(w){Se(e,e.return,w)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,s=n!==null?n.memoizedProps:i,l=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&Om(o,i),Zu(l,s);var u=Zu(l,i);for(s=0;s<a.length;s+=2){var m=a[s],f=a[s+1];m==="style"?Fm(o,f):m==="dangerouslySetInnerHTML"?zm(o,f):m==="children"?xi(o,f):Dc(o,m,f,u)}switch(l){case"input":Ku(o,i);break;case"textarea":Dm(o,i);break;case"select":var h=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?co(o,!!i.multiple,y,!1):h!==!!i.multiple&&(i.defaultValue!=null?co(o,!!i.multiple,i.defaultValue,!0):co(o,!!i.multiple,i.multiple?[]:"",!1))}o[$i]=i}catch(w){Se(e,e.return,w)}}break;case 6:if(Bt(t,e),Zt(e),r&4){if(e.stateNode===null)throw Error(T(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(w){Se(e,e.return,w)}}break;case 3:if(Bt(t,e),Zt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{bi(t.containerInfo)}catch(w){Se(e,e.return,w)}break;case 4:Bt(t,e),Zt(e);break;case 13:Bt(t,e),Zt(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(md=be())),r&4&&wm(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(Xe=(u=Xe)||m,Bt(t,e),Xe=u):Bt(t,e),Zt(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!m&&(e.mode&1)!==0)for(P=e,m=e.child;m!==null;){for(f=P=m;P!==null;){switch(h=P,y=h.child,h.tag){case 0:case 11:case 14:case 15:hi(4,h,h.return);break;case 1:ao(h,h.return);var x=h.stateNode;if(typeof x.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(w){Se(r,n,w)}}break;case 5:ao(h,h.return);break;case 22:if(h.memoizedState!==null){km(f);continue}}y!==null?(y.return=h,P=y):km(f)}m=m.sibling}e:for(m=null,f=e;;){if(f.tag===5){if(m===null){m=f;try{o=f.stateNode,u?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=f.stateNode,a=f.memoizedProps.style,s=a!=null&&a.hasOwnProperty("display")?a.display:null,l.style.display=Mm("display",s))}catch(w){Se(e,e.return,w)}}}else if(f.tag===6){if(m===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(w){Se(e,e.return,w)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;m===f&&(m=null),f=f.return}m===f&&(m=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Bt(t,e),Zt(e),r&4&&wm(e);break;case 21:break;default:Bt(t,e),Zt(e)}}function Zt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(c0(n)){var r=n;break e}n=n.return}throw Error(T(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(xi(o,""),r.flags&=-33);var i=xm(e);$c(e,i,o);break;case 3:case 4:var s=r.stateNode.containerInfo,l=xm(e);_c(e,l,s);break;default:throw Error(T(161))}}catch(a){Se(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function qx(e,t,n){P=e,p0(e,t,n)}function p0(e,t,n){for(var r=(e.mode&1)!==0;P!==null;){var o=P,i=o.child;if(o.tag===22&&r){var s=o.memoizedState!==null||tl;if(!s){var l=o.alternate,a=l!==null&&l.memoizedState!==null||Xe;l=tl;var u=Xe;if(tl=s,(Xe=a)&&!u)for(P=o;P!==null;)s=P,a=s.child,s.tag===22&&s.memoizedState!==null?bm(o):a!==null?(a.return=s,P=a):bm(o);for(;i!==null;)P=i,p0(i,t,n),i=i.sibling;P=o,tl=l,Xe=u}Sm(e,t,n)}else(o.subtreeFlags&8772)!==0&&i!==null?(i.return=o,P=i):Sm(e,t,n)}}function Sm(e){for(;P!==null;){var t=P;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Xe||Wl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Xe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Vt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&im(t,i,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}im(t,s,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var m=u.memoizedState;if(m!==null){var f=m.dehydrated;f!==null&&bi(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(T(163))}Xe||t.flags&512&&Cc(t)}catch(h){Se(t,t.return,h)}}if(t===e){P=null;break}if(n=t.sibling,n!==null){n.return=t.return,P=n;break}P=t.return}}function km(e){for(;P!==null;){var t=P;if(t===e){P=null;break}var n=t.sibling;if(n!==null){n.return=t.return,P=n;break}P=t.return}}function bm(e){for(;P!==null;){var t=P;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Wl(4,t)}catch(a){Se(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(a){Se(t,o,a)}}var i=t.return;try{Cc(t)}catch(a){Se(t,i,a)}break;case 5:var s=t.return;try{Cc(t)}catch(a){Se(t,s,a)}}}catch(a){Se(t,t.return,a)}if(t===e){P=null;break}var l=t.sibling;if(l!==null){l.return=t.return,P=l;break}P=t.return}}var Xx=Math.ceil,Pl=xn.ReactCurrentDispatcher,fd=xn.ReactCurrentOwner,Tt=xn.ReactCurrentBatchConfig,X=0,Me=null,Ae=null,je=0,gt=0,uo=Zn(0),Ie=0,Oi=null,Ir=0,Ql=0,pd=0,gi=null,ut=null,md=0,bo=1/0,cn=null,Nl=!1,Tc=null,Qn=null,nl=!1,Bn=null,Ol=0,yi=0,Ic=null,cl=-1,dl=0;function rt(){return(X&6)!==0?be():cl!==-1?cl:cl=be()}function Kn(e){return(e.mode&1)===0?1:(X&2)!==0&&je!==0?je&-je:Ox.transition!==null?(dl===0&&(dl=Xm()),dl):(e=oe,e!==0||(e=window.event,e=e===void 0?16:oh(e.type)),e)}function Wt(e,t,n,r){if(50<yi)throw yi=0,Ic=null,Error(T(185));Di(e,n,r),((X&2)===0||e!==Me)&&(e===Me&&((X&2)===0&&(Ql|=n),Ie===4&&Mn(e,je)),pt(e,r),n===1&&X===0&&(t.mode&1)===0&&(bo=be()+500,jl&&Jn()))}function pt(e,t){var n=e.callbackNode;L1(e,t);var r=yl(e,e===Me?je:0);if(r===0)n!==null&&Rp(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Rp(n),t===1)e.tag===0?Nx(Em.bind(null,e)):bh(Em.bind(null,e)),Tx(function(){(X&6)===0&&Jn()}),n=null;else{switch(Zm(r)){case 1:n=Bc;break;case 4:n=Ym;break;case 16:n=gl;break;case 536870912:n=qm;break;default:n=gl}n=S0(n,m0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function m0(e,t){if(cl=-1,dl=0,(X&6)!==0)throw Error(T(327));var n=e.callbackNode;if(go()&&e.callbackNode!==n)return null;var r=yl(e,e===Me?je:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Dl(e,r);else{t=r;var o=X;X|=2;var i=g0();(Me!==e||je!==t)&&(cn=null,bo=be()+500,Ar(e,t));do try{ew();break}catch(l){h0(e,l)}while(!0);Jc(),Pl.current=i,X=o,Ae!==null?t=0:(Me=null,je=0,t=Ie)}if(t!==0){if(t===2&&(o=rc(e),o!==0&&(r=o,t=Rc(e,o))),t===1)throw n=Oi,Ar(e,0),Mn(e,r),pt(e,be()),n;if(t===6)Mn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Zx(o)&&(t=Dl(e,r),t===2&&(i=rc(e),i!==0&&(r=i,t=Rc(e,i))),t===1))throw n=Oi,Ar(e,0),Mn(e,r),pt(e,be()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(T(345));case 2:Sr(e,ut,cn);break;case 3:if(Mn(e,r),(r&130023424)===r&&(t=md+500-be(),10<t)){if(yl(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){rt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=dc(Sr.bind(null,e,ut,cn),t);break}Sr(e,ut,cn);break;case 4:if(Mn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var s=31-Ht(r);i=1<<s,s=t[s],s>o&&(o=s),r&=~i}if(r=o,r=be()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Xx(r/1960))-r,10<r){e.timeoutHandle=dc(Sr.bind(null,e,ut,cn),r);break}Sr(e,ut,cn);break;case 5:Sr(e,ut,cn);break;default:throw Error(T(329))}}}return pt(e,be()),e.callbackNode===n?m0.bind(null,e):null}function Rc(e,t){var n=gi;return e.current.memoizedState.isDehydrated&&(Ar(e,t).flags|=256),e=Dl(e,t),e!==2&&(t=ut,ut=n,t!==null&&Pc(t)),e}function Pc(e){ut===null?ut=e:ut.push.apply(ut,e)}function Zx(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!Qt(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Mn(e,t){for(t&=~pd,t&=~Ql,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ht(t),r=1<<n;e[n]=-1,t&=~r}}function Em(e){if((X&6)!==0)throw Error(T(327));go();var t=yl(e,0);if((t&1)===0)return pt(e,be()),null;var n=Dl(e,t);if(e.tag!==0&&n===2){var r=rc(e);r!==0&&(t=r,n=Rc(e,r))}if(n===1)throw n=Oi,Ar(e,0),Mn(e,t),pt(e,be()),n;if(n===6)throw Error(T(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Sr(e,ut,cn),pt(e,be()),null}function hd(e,t){var n=X;X|=1;try{return e(t)}finally{X=n,X===0&&(bo=be()+500,jl&&Jn())}}function Rr(e){Bn!==null&&Bn.tag===0&&(X&6)===0&&go();var t=X;X|=1;var n=Tt.transition,r=oe;try{if(Tt.transition=null,oe=1,e)return e()}finally{oe=r,Tt.transition=n,X=t,(X&6)===0&&Jn()}}function gd(){gt=uo.current,ue(uo)}function Ar(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,$x(n)),Ae!==null)for(n=Ae.return;n!==null;){var r=n;switch(qc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&kl();break;case 3:So(),ue(dt),ue(Ze),id();break;case 5:od(r);break;case 4:So();break;case 13:ue(he);break;case 19:ue(he);break;case 10:ed(r.type._context);break;case 22:case 23:gd()}n=n.return}if(Me=e,Ae=e=Gn(e.current,null),je=gt=t,Ie=0,Oi=null,pd=Ql=Ir=0,ut=gi=null,br!==null){for(t=0;t<br.length;t++)if(n=br[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var s=i.next;i.next=o,r.next=s}n.pending=r}br=null}return e}function h0(e,t){do{var n=Ae;try{if(Jc(),ll.current=Rl,Il){for(var r=ge.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Il=!1}if(Tr=0,ze=Te=ge=null,mi=!1,Ri=0,fd.current=null,n===null||n.return===null){Ie=1,Oi=t,Ae=null;break}e:{var i=e,s=n.return,l=n,a=t;if(t=je,l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var u=a,m=l,f=m.tag;if((m.mode&1)===0&&(f===0||f===11||f===15)){var h=m.alternate;h?(m.updateQueue=h.updateQueue,m.memoizedState=h.memoizedState,m.lanes=h.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=dm(s);if(y!==null){y.flags&=-257,fm(y,s,l,i,t),y.mode&1&&cm(i,u,t),t=y,a=u;var x=t.updateQueue;if(x===null){var w=new Set;w.add(a),t.updateQueue=w}else x.add(a);break e}else{if((t&1)===0){cm(i,u,t),yd();break e}a=Error(T(426))}}else if(fe&&l.mode&1){var A=dm(s);if(A!==null){(A.flags&65536)===0&&(A.flags|=256),fm(A,s,l,i,t),Xc(ko(a,l));break e}}i=a=ko(a,l),Ie!==4&&(Ie=2),gi===null?gi=[i]:gi.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var d=Zh(i,a,t);om(i,d);break e;case 1:l=a;var c=i.type,p=i.stateNode;if((i.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Qn===null||!Qn.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var v=Jh(i,l,t);om(i,v);break e}}i=i.return}while(i!==null)}v0(n)}catch(S){t=S,Ae===n&&n!==null&&(Ae=n=n.return);continue}break}while(!0)}function g0(){var e=Pl.current;return Pl.current=Rl,e===null?Rl:e}function yd(){(Ie===0||Ie===3||Ie===2)&&(Ie=4),Me===null||(Ir&268435455)===0&&(Ql&268435455)===0||Mn(Me,je)}function Dl(e,t){var n=X;X|=2;var r=g0();(Me!==e||je!==t)&&(cn=null,Ar(e,t));do try{Jx();break}catch(o){h0(e,o)}while(!0);if(Jc(),X=n,Pl.current=r,Ae!==null)throw Error(T(261));return Me=null,je=0,Ie}function Jx(){for(;Ae!==null;)y0(Ae)}function ew(){for(;Ae!==null&&!_1();)y0(Ae)}function y0(e){var t=w0(e.alternate,e,gt);e.memoizedProps=e.pendingProps,t===null?v0(e):Ae=t,fd.current=null}function v0(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Qx(n,t,gt),n!==null){Ae=n;return}}else{if(n=Kx(n,t),n!==null){n.flags&=32767,Ae=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ie=6,Ae=null;return}}if(t=t.sibling,t!==null){Ae=t;return}Ae=t=e}while(t!==null);Ie===0&&(Ie=5)}function Sr(e,t,n){var r=oe,o=Tt.transition;try{Tt.transition=null,oe=1,tw(e,t,n,r)}finally{Tt.transition=o,oe=r}return null}function tw(e,t,n,r){do go();while(Bn!==null);if((X&6)!==0)throw Error(T(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(T(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(z1(e,i),e===Me&&(Ae=Me=null,je=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||nl||(nl=!0,S0(gl,function(){return go(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=Tt.transition,Tt.transition=null;var s=oe;oe=1;var l=X;X|=4,fd.current=null,Yx(e,n),f0(n,e),bx(uc),vl=!!ac,uc=ac=null,e.current=n,qx(n,e,o),$1(),X=l,oe=s,Tt.transition=i}else e.current=n;if(nl&&(nl=!1,Bn=e,Ol=o),i=e.pendingLanes,i===0&&(Qn=null),R1(n.stateNode,r),pt(e,be()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Nl)throw Nl=!1,e=Tc,Tc=null,e;return(Ol&1)!==0&&e.tag!==0&&go(),i=e.pendingLanes,(i&1)!==0?e===Ic?yi++:(yi=0,Ic=e):yi=0,Jn(),null}function go(){if(Bn!==null){var e=Zm(Ol),t=Tt.transition,n=oe;try{if(Tt.transition=null,oe=16>e?16:e,Bn===null)var r=!1;else{if(e=Bn,Bn=null,Ol=0,(X&6)!==0)throw Error(T(331));var o=X;for(X|=4,P=e.current;P!==null;){var i=P,s=i.child;if((P.flags&16)!==0){var l=i.deletions;if(l!==null){for(var a=0;a<l.length;a++){var u=l[a];for(P=u;P!==null;){var m=P;switch(m.tag){case 0:case 11:case 15:hi(8,m,i)}var f=m.child;if(f!==null)f.return=m,P=f;else for(;P!==null;){m=P;var h=m.sibling,y=m.return;if(u0(m),m===u){P=null;break}if(h!==null){h.return=y,P=h;break}P=y}}}var x=i.alternate;if(x!==null){var w=x.child;if(w!==null){x.child=null;do{var A=w.sibling;w.sibling=null,w=A}while(w!==null)}}P=i}}if((i.subtreeFlags&2064)!==0&&s!==null)s.return=i,P=s;else e:for(;P!==null;){if(i=P,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:hi(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,P=d;break e}P=i.return}}var c=e.current;for(P=c;P!==null;){s=P;var p=s.child;if((s.subtreeFlags&2064)!==0&&p!==null)p.return=s,P=p;else e:for(s=c;P!==null;){if(l=P,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:Wl(9,l)}}catch(S){Se(l,l.return,S)}if(l===s){P=null;break e}var v=l.sibling;if(v!==null){v.return=l.return,P=v;break e}P=l.return}}if(X=o,Jn(),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(zl,e)}catch{}r=!0}return r}finally{oe=n,Tt.transition=t}}return!1}function Am(e,t,n){t=ko(n,t),t=Zh(e,t,1),e=Wn(e,t,1),t=rt(),e!==null&&(Di(e,1,t),pt(e,t))}function Se(e,t,n){if(e.tag===3)Am(e,e,n);else for(;t!==null;){if(t.tag===3){Am(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Qn===null||!Qn.has(r))){e=ko(n,e),e=Jh(t,e,1),t=Wn(t,e,1),e=rt(),t!==null&&(Di(t,1,e),pt(t,e));break}}t=t.return}}function nw(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=rt(),e.pingedLanes|=e.suspendedLanes&n,Me===e&&(je&n)===n&&(Ie===4||Ie===3&&(je&130023424)===je&&500>be()-md?Ar(e,0):pd|=n),pt(e,t)}function x0(e,t){t===0&&((e.mode&1)===0?t=1:(t=js,js<<=1,(js&130023424)===0&&(js=4194304)));var n=rt();e=yn(e,t),e!==null&&(Di(e,t,n),pt(e,n))}function rw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),x0(e,n)}function ow(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(T(314))}r!==null&&r.delete(t),x0(e,n)}var w0;w0=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||dt.current)ct=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return ct=!1,Wx(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,fe&&(t.flags&1048576)!==0&&Eh(t,Al,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ul(e,t),e=t.pendingProps;var o=vo(t,Ze.current);ho(t,n),o=ld(null,t,r,e,o,n);var i=ad();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ft(r)?(i=!0,bl(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,nd(t),o.updater=Hl,t.stateNode=o,o._reactInternals=t,vc(t,r,e,n),t=Sc(null,t,r,!0,i,n)):(t.tag=0,fe&&i&&Yc(t),nt(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ul(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=sw(r),e=Vt(r,e),o){case 0:t=wc(null,t,r,e,n);break e;case 1:t=hm(null,t,r,e,n);break e;case 11:t=pm(null,t,r,e,n);break e;case 14:t=mm(null,t,r,Vt(r.type,e),n);break e}throw Error(T(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),wc(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),hm(e,t,r,o,n);case 3:e:{if(r0(t),e===null)throw Error(T(387));r=t.pendingProps,i=t.memoizedState,o=i.element,Ih(e,t),$l(t,r,null,n);var s=t.memoizedState;if(r=s.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=ko(Error(T(423)),t),t=gm(e,t,r,n,o);break e}else if(r!==o){o=ko(Error(T(424)),t),t=gm(e,t,r,n,o);break e}else for(yt=Hn(t.stateNode.containerInfo.firstChild),vt=t,fe=!0,Ut=null,n=$h(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(xo(),r===o){t=vn(e,t,n);break e}nt(e,t,r,n)}t=t.child}return t;case 5:return Rh(t),e===null&&hc(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,s=o.children,cc(r,o)?s=null:i!==null&&cc(r,i)&&(t.flags|=32),n0(e,t),nt(e,t,s,n),t.child;case 6:return e===null&&hc(t),null;case 13:return o0(e,t,n);case 4:return rd(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=wo(t,null,r,n):nt(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),pm(e,t,r,o,n);case 7:return nt(e,t,t.pendingProps,n),t.child;case 8:return nt(e,t,t.pendingProps.children,n),t.child;case 12:return nt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,s=o.value,le(Cl,r._currentValue),r._currentValue=s,i!==null)if(Qt(i.value,s)){if(i.children===o.children&&!dt.current){t=vn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var l=i.dependencies;if(l!==null){s=i.child;for(var a=l.firstContext;a!==null;){if(a.context===r){if(i.tag===1){a=mn(-1,n&-n),a.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var m=u.pending;m===null?a.next=a:(a.next=m.next,m.next=a),u.pending=a}}i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),gc(i.return,n,t),l.lanes|=n;break}a=a.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(T(341));s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),gc(s,n,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}nt(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,ho(t,n),o=It(o),r=r(o),t.flags|=1,nt(e,t,r,n),t.child;case 14:return r=t.type,o=Vt(r,t.pendingProps),o=Vt(r.type,o),mm(e,t,r,o,n);case 15:return e0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Vt(r,o),ul(e,t),t.tag=1,ft(r)?(e=!0,bl(t)):e=!1,ho(t,n),Xh(t,r,o),vc(t,r,o,n),Sc(null,t,r,!0,e,n);case 19:return i0(e,t,n);case 22:return t0(e,t,n)}throw Error(T(156,t.tag))};function S0(e,t){return Gm(e,t)}function iw(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $t(e,t,n,r){return new iw(e,t,n,r)}function vd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sw(e){if(typeof e=="function")return vd(e)?1:0;if(e!=null){if(e=e.$$typeof,e===zc)return 11;if(e===Mc)return 14}return 2}function Gn(e,t){var n=e.alternate;return n===null?(n=$t(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function fl(e,t,n,r,o,i){var s=2;if(r=e,typeof e=="function")vd(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Jr:return Cr(n.children,o,i,t);case Lc:s=8,o|=8;break;case ju:return e=$t(12,n,t,o|2),e.elementType=ju,e.lanes=i,e;case Uu:return e=$t(13,n,t,o),e.elementType=Uu,e.lanes=i,e;case Hu:return e=$t(19,n,t,o),e.elementType=Hu,e.lanes=i,e;case Rm:return Kl(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Tm:s=10;break e;case Im:s=9;break e;case zc:s=11;break e;case Mc:s=14;break e;case Dn:s=16,r=null;break e}throw Error(T(130,e==null?e:typeof e,""))}return t=$t(s,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function Cr(e,t,n,r){return e=$t(7,e,r,t),e.lanes=n,e}function Kl(e,t,n,r){return e=$t(22,e,r,t),e.elementType=Rm,e.lanes=n,e.stateNode={isHidden:!1},e}function Fu(e,t,n){return e=$t(6,e,null,t),e.lanes=n,e}function Bu(e,t,n){return t=$t(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function lw(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bu(0),this.expirationTimes=bu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bu(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function xd(e,t,n,r,o,i,s,l,a){return e=new lw(e,t,n,l,a),t===1?(t=1,i===!0&&(t|=8)):t=0,i=$t(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},nd(i),e}function aw(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function k0(e){if(!e)return qn;e=e._reactInternals;e:{if(Nr(e)!==e||e.tag!==1)throw Error(T(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ft(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(T(171))}if(e.tag===1){var n=e.type;if(ft(n))return kh(e,n,t)}return t}function b0(e,t,n,r,o,i,s,l,a){return e=xd(n,r,!0,e,o,i,s,l,a),e.context=k0(null),n=e.current,r=rt(),o=Kn(n),i=mn(r,o),i.callback=t??null,Wn(n,i,o),e.current.lanes=o,Di(e,o,r),pt(e,r),e}function Gl(e,t,n,r){var o=t.current,i=rt(),s=Kn(o);return n=k0(n),t.context===null?t.context=n:t.pendingContext=n,t=mn(i,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Wn(o,t,s),e!==null&&(Wt(e,o,s,i),sl(e,o,s)),s}function Ll(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Cm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function wd(e,t){Cm(e,t),(e=e.alternate)&&Cm(e,t)}function uw(){return null}var E0=typeof reportError=="function"?reportError:function(e){console.error(e)};function Sd(e){this._internalRoot=e}Yl.prototype.render=Sd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(T(409));Gl(e,t,null,null)};Yl.prototype.unmount=Sd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rr(function(){Gl(null,e,null,null)}),t[gn]=null}};function Yl(e){this._internalRoot=e}Yl.prototype.unstable_scheduleHydration=function(e){if(e){var t=th();e={blockedOn:null,target:e,priority:t};for(var n=0;n<zn.length&&t!==0&&t<zn[n].priority;n++);zn.splice(n,0,e),n===0&&rh(e)}};function kd(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ql(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function _m(){}function cw(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var u=Ll(s);i.call(u)}}var s=b0(t,r,e,0,null,!1,!1,"",_m);return e._reactRootContainer=s,e[gn]=s.current,Ci(e.nodeType===8?e.parentNode:e),Rr(),s}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var l=r;r=function(){var u=Ll(a);l.call(u)}}var a=xd(e,0,!1,null,null,!1,!1,"",_m);return e._reactRootContainer=a,e[gn]=a.current,Ci(e.nodeType===8?e.parentNode:e),Rr(function(){Gl(t,a,n,r)}),a}function Xl(e,t,n,r,o){var i=n._reactRootContainer;if(i){var s=i;if(typeof o=="function"){var l=o;o=function(){var a=Ll(s);l.call(a)}}Gl(t,s,e,o)}else s=cw(n,t,e,o,r);return Ll(s)}Jm=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=li(t.pendingLanes);n!==0&&(Vc(t,n|1),pt(t,be()),(X&6)===0&&(bo=be()+500,Jn()))}break;case 13:Rr(function(){var r=yn(e,1);if(r!==null){var o=rt();Wt(r,e,1,o)}}),wd(e,1)}};jc=function(e){if(e.tag===13){var t=yn(e,134217728);if(t!==null){var n=rt();Wt(t,e,134217728,n)}wd(e,134217728)}};eh=function(e){if(e.tag===13){var t=Kn(e),n=yn(e,t);if(n!==null){var r=rt();Wt(n,e,t,r)}wd(e,t)}};th=function(){return oe};nh=function(e,t){var n=oe;try{return oe=e,t()}finally{oe=n}};ec=function(e,t,n){switch(t){case"input":if(Ku(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Vl(r);if(!o)throw Error(T(90));Nm(r),Ku(r,o)}}}break;case"textarea":Dm(e,n);break;case"select":t=n.value,t!=null&&co(e,!!n.multiple,t,!1)}};jm=hd;Um=Rr;var dw={usingClientEntryPoint:!1,Events:[zi,ro,Vl,Bm,Vm,hd]},ri={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fw={bundleType:ri.bundleType,version:ri.version,rendererPackageName:ri.rendererPackageName,rendererConfig:ri.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Qm(e),e===null?null:e.stateNode},findFiberByHostInstance:ri.findFiberByHostInstance||uw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(oi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!oi.isDisabled&&oi.supportsFiber))try{zl=oi.inject(fw),tn=oi}catch{}var oi;St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dw;St.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kd(t))throw Error(T(200));return aw(e,t,null,n)};St.createRoot=function(e,t){if(!kd(e))throw Error(T(299));var n=!1,r="",o=E0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=xd(e,1,!1,null,null,n,!1,r,o),e[gn]=t.current,Ci(e.nodeType===8?e.parentNode:e),new Sd(t)};St.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=Qm(t),e=e===null?null:e.stateNode,e};St.flushSync=function(e){return Rr(e)};St.hydrate=function(e,t,n){if(!ql(t))throw Error(T(200));return Xl(null,e,t,!0,n)};St.hydrateRoot=function(e,t,n){if(!kd(e))throw Error(T(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",s=E0;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=b0(t,null,e,1,n??null,o,!1,i,s),e[gn]=t.current,Ci(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Yl(t)};St.render=function(e,t,n){if(!ql(t))throw Error(T(200));return Xl(null,e,t,!1,n)};St.unmountComponentAtNode=function(e){if(!ql(e))throw Error(T(40));return e._reactRootContainer?(Rr(function(){Xl(null,null,e,!1,function(){e._reactRootContainer=null,e[gn]=null})}),!0):!1};St.unstable_batchedUpdates=hd;St.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ql(n))throw Error(T(200));if(e==null||e._reactInternals===void 0)throw Error(T(38));return Xl(e,t,n,!1,r)};St.version="18.3.1-next-f1338f8080-20240426"});var Zl=Pn((jE,_0)=>{"use strict";g();function C0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(C0)}catch(e){console.error(e)}}C0(),_0.exports=A0()});var T0=Pn(bd=>{"use strict";g();var $0=Zl();bd.createRoot=$0.createRoot,bd.hydrateRoot=$0.hydrateRoot;var HE});var Ay=Pn((E3,Ey)=>{"use strict";g();var rb={name:"original",anchor:"#1034a6",anchorVisited:"#440381",borderDark:"#848584",borderDarkest:"#0a0a0a",borderLight:"#dfdfdf",borderLightest:"#fefefe",canvas:"#ffffff",canvasText:"#0a0a0a",canvasTextDisabled:"#848584",canvasTextDisabledShadow:"#fefefe",canvasTextInvert:"#fefefe",checkmark:"#0a0a0a",checkmarkDisabled:"#848584",desktopBackground:"#008080",flatDark:"#9e9e9e",flatLight:"#d8d8d8",focusSecondary:"#fefe03",headerBackground:"#060084",headerNotActiveBackground:"#7f787f",headerNotActiveText:"#c6c6c6",headerText:"#fefefe",hoverBackground:"#060084",material:"#c6c6c6",materialDark:"#9a9e9c",materialText:"#0a0a0a",materialTextDisabled:"#848584",materialTextDisabledShadow:"#fefefe",materialTextInvert:"#fefefe",progress:"#060084",tooltip:"#fefbcc"};Ey.exports=rb});g();var Ts=D(L()),Vv=D(T0());g();var yr=D(L());g();g();var Ed=`
  html,
body,
div,
span,
applet,
object,
iframe,
h1,
h2,
h3,
h4,
h5,
h6,
p,
blockquote,
pre,
a,
abbr,
acronym,
address,
big,
cite,
code,
del,
dfn,
em,
img,
ins,
kbd,
q,
s,
samp,
small,
strike,
strong,
sub,
sup,
tt,
var,
b,
u,
i,
center,
dl,
dt,
dd,
ol,
ul,
li,
fieldset,
form,
label,
legend,
table,
caption,
tbody,
tfoot,
thead,
tr,
th,
td,
article,
aside,
canvas,
details,
embed,
figure,
figcaption,
footer,
header,
hgroup,
menu,
nav,
output,
ruby,
section,
summary,
time,
mark,
audio,
video {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}
/* HTML5 display-role reset for older browsers */
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
menu,
nav,
section {
  display: block;
}
body {
  line-height: 1.5;
}
ol,
ul {
  list-style: none;
}
blockquote,
q {
  quotes: none;
}
blockquote:before,
blockquote:after,
q:before,
q:after {
  content: "";
  content: none;
}
table {
  border-collapse: collapse;
  border-spacing: 0;
}
a {
  color: inherit;
  text-decoration: none;
}
ul,
li {
  list-style-type: none;
}
button {
  outline: none;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
}
body {
  margin: 0;
  padding: 0;
  font-family: sans-serif;
  color: black;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, "Courier New",
    monospace;
}

input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

`;g();g();g();g();var He=D(L());g();var ie="-ms-",Or="-moz-",Z="-webkit-",Jl="comm",er="rule",Co="decl";var I0="@import";var R0="@namespace",ea="@keyframes";var P0="@layer";g();var Ad=Math.abs,Fi=String.fromCharCode,Bi=Object.assign;function N0(e,t){return ve(e,0)^45?(((t<<2^ve(e,0))<<2^ve(e,1))<<2^ve(e,2))<<2^ve(e,3):0}function ta(e){return e.trim()}function Kt(e,t){return(e=t.exec(e))?e[0]:e}function V(e,t,n){return e.replace(t,n)}function _o(e,t,n){return e.indexOf(t,n)}function ve(e,t){return e.charCodeAt(t)|0}function Gt(e,t,n){return e.slice(t,n)}function Je(e){return e.length}function na(e){return e.length}function Dr(e,t){return t.push(e),e}function O0(e,t){return e.map(t).join("")}function Cd(e,t){return e.filter(function(n){return!Kt(n,t)})}g();g();var ra=1,$o=1,D0=0,Pt=0,Ce=0,Io="";function Vi(e,t,n,r,o,i,s,l){return{value:e,root:t,parent:n,type:r,props:o,children:i,line:ra,column:$o,length:s,return:"",siblings:l}}function wn(e,t){return Bi(Vi("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function Lr(e){for(;e.root;)e=wn(e.root,{children:[e]});Dr(e,e.siblings)}function L0(){return Ce}function z0(){return Ce=Pt>0?ve(Io,--Pt):0,$o--,Ce===10&&($o=1,ra--),Ce}function Nt(){return Ce=Pt<D0?ve(Io,Pt++):0,$o++,Ce===10&&($o=1,ra++),Ce}function Sn(){return ve(Io,Pt)}function ji(){return Pt}function oa(e,t){return Gt(Io,e,t)}function To(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function M0(e){return ra=$o=1,D0=Je(Io=e),Pt=0,[]}function F0(e){return Io="",e}function ia(e){return ta(oa(Pt-1,_d(e===91?e+2:e===40?e+1:e)))}function B0(e){for(;(Ce=Sn())&&Ce<33;)Nt();return To(e)>2||To(Ce)>3?"":" "}function V0(e,t){for(;--t&&Nt()&&!(Ce<48||Ce>102||Ce>57&&Ce<65||Ce>70&&Ce<97););return oa(e,ji()+(t<6&&Sn()==32&&Nt()==32))}function _d(e){for(;Nt();)switch(Ce){case e:return Pt;case 34:case 39:e!==34&&e!==39&&_d(Ce);break;case 40:e===41&&_d(e);break;case 92:Nt();break}return Pt}function j0(e,t){for(;Nt()&&e+Ce!==57;)if(e+Ce===84&&Sn()===47)break;return"/*"+oa(t,Pt-1)+"*"+Fi(e===47?e:Nt())}function U0(e){for(;!To(Sn());)Nt();return oa(e,Pt)}function Q0(e){return F0(sa("",null,null,null,[""],e=M0(e),0,[0],e))}function sa(e,t,n,r,o,i,s,l,a){for(var u=0,m=0,f=s,h=0,y=0,x=0,w=1,A=1,d=1,c=0,p="",v=o,S=i,E=r,b=p;A;)switch(x=c,c=Nt()){case 40:if(x!=108&&ve(b,f-1)==58){_o(b+=V(ia(c),"&","&\f"),"&\f",Ad(u?l[u-1]:0))!=-1&&(d=-1);break}case 34:case 39:case 91:b+=ia(c);break;case 9:case 10:case 13:case 32:b+=B0(x);break;case 92:b+=V0(ji()-1,7);continue;case 47:switch(Sn()){case 42:case 47:Dr(pw(j0(Nt(),ji()),t,n,a),a),(To(x||1)==5||To(Sn()||1)==5)&&Je(b)&&Gt(b,-1,void 0)!==" "&&(b+=" ");break;default:b+="/"}break;case 123*w:l[u++]=Je(b)*d;case 125*w:case 59:case 0:switch(c){case 0:case 125:A=0;case 59+m:d==-1&&(b=V(b,/\f/g,"")),y>0&&(Je(b)-f||w===0&&x===47)&&Dr(y>32?W0(b+";",r,n,f-1,a):W0(V(b," ","")+";",r,n,f-2,a),a);break;case 59:b+=";";default:if(Dr(E=H0(b,t,n,u,m,o,l,p,v=[],S=[],f,i),i),c===123)if(m===0)sa(b,t,E,E,v,i,f,l,S);else{switch(h){case 99:if(ve(b,3)===110)break;case 108:if(ve(b,2)===97)break;default:m=0;case 100:case 109:case 115:}m?sa(e,E,E,r&&Dr(H0(e,E,E,0,0,o,l,p,o,v=[],f,S),S),o,S,f,l,r?v:S):sa(b,E,E,E,[""],S,0,l,S)}}u=m=y=0,w=d=1,p=b="",f=s;break;case 58:f=1+Je(b),y=x;default:if(w<1){if(c==123)--w;else if(c==125&&w++==0&&z0()==125)continue}switch(b+=Fi(c),c*w){case 38:d=m>0?1:(b+="\f",-1);break;case 44:l[u++]=(Je(b)-1)*d,d=1;break;case 64:Sn()===45&&(b+=ia(Nt())),h=Sn(),m=f=Je(p=b+=U0(ji())),c++;break;case 45:x===45&&Je(b)==2&&(w=0)}}return i}function H0(e,t,n,r,o,i,s,l,a,u,m,f){for(var h=o-1,y=o===0?i:[""],x=na(y),w=0,A=0,d=0;w<r;++w)for(var c=0,p=Gt(e,h+1,h=Ad(A=s[w])),v=e;c<x;++c)(v=ta(A>0?y[c]+" "+p:V(p,/&\f/g,y[c])))&&(a[d++]=v);return Vi(e,t,n,o===0?er:l,a,u,m,f)}function pw(e,t,n,r){return Vi(e,t,n,Jl,Fi(L0()),Gt(e,2,-2),0,r)}function W0(e,t,n,r,o){return Vi(e,t,n,Co,Gt(e,0,r),Gt(e,r+1,-1),r,o)}g();function $d(e,t,n){switch(N0(e,t)){case 5103:return Z+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Z+e+e;case 4855:return Z+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Or+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Z+e+Or+e+ie+e+e;case 5936:switch(ve(e,t+11)){case 114:return Z+e+ie+V(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Z+e+ie+V(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Z+e+ie+V(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Z+e+ie+e+e;case 6165:return Z+e+ie+"flex-"+e+e;case 5187:return Z+e+V(e,/(\w+).+(:[^]+)/,Z+"box-$1$2"+ie+"flex-$1$2")+e;case 5443:return Z+e+ie+"flex-item-"+V(e,/flex-|-self/g,"")+(Kt(e,/flex-|baseline/)?"":ie+"grid-row-"+V(e,/flex-|-self/g,""))+e;case 4675:return Z+e+ie+"flex-line-pack"+V(e,/align-content|flex-|-self/g,"")+e;case 5548:return Z+e+ie+V(e,"shrink","negative")+e;case 5292:return Z+e+ie+V(e,"basis","preferred-size")+e;case 6060:return Z+"box-"+V(e,"-grow","")+Z+e+ie+V(e,"grow","positive")+e;case 4554:return Z+V(e,/([^-])(transform)/g,"$1"+Z+"$2")+e;case 6187:return V(V(V(e,/(zoom-|grab)/,Z+"$1"),/(image-set)/,Z+"$1"),e,"")+e;case 5495:case 3959:return V(e,/(image-set\([^]*)/,Z+"$1$`$1");case 4968:return V(V(e,/(.+:)(flex-)?(.*)/,Z+"box-pack:$3"+ie+"flex-pack:$3"),/space-between/,"justify")+Z+e+e;case 4200:if(!Kt(e,/flex-|baseline/))return ie+"grid-column-align"+Gt(e,t)+e;break;case 2592:case 3360:return ie+V(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,o){return t=o,Kt(r.props,/grid-\w+-end/)})?~_o(e+(n=n[t].value),"span",0)?e:ie+V(e,"-start","")+e+ie+"grid-row-span:"+(~_o(n,"span",0)?Kt(n,/\d+/):+Kt(n,/\d+/)-+Kt(e,/\d+/))+";":ie+V(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return Kt(r.props,/grid-\w+-start/)})?e:ie+V(V(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return V(e,/(.+)-inline(.+)/,Z+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Je(e)-1-t>6)switch(ve(e,t+1)){case 109:if(ve(e,t+4)!==45)break;case 102:return V(e,/(.+:)(.+)-([^]+)/,"$1"+Z+"$2-$3$1"+Or+(ve(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~_o(e,"stretch",0)?$d(V(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return V(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,o,i,s,l,a,u){return ie+o+":"+i+u+(s?ie+o+"-span:"+(l?a:+a-+i)+u:"")+e});case 4949:if(ve(e,t+6)===121)return V(e,":",":"+Z)+e;break;case 6444:switch(ve(e,ve(e,14)===45?18:11)){case 120:return V(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Z+(ve(e,14)===45?"inline-":"")+"box$3$1"+Z+"$2$3$1"+ie+"$2box$3")+e;case 100:return V(e,":",":"+ie)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return V(e,"scroll-","scroll-snap-")+e}return e}g();function Ro(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function K0(e,t,n,r){switch(e.type){case P0:if(e.children.length)break;case I0:case R0:case Co:return e.return=e.return||e.value;case Jl:return"";case ea:return e.return=e.value+"{"+Ro(e.children,r)+"}";case er:if(!Je(e.value=e.props.join(",")))return""}return Je(n=Ro(e.children,r))?e.return=e.value+"{"+n+"}":""}g();function G0(e){var t=na(e);return function(n,r,o,i){for(var s="",l=0;l<t;l++)s+=e[l](n,r,o,i)||"";return s}}function Y0(e){return function(t){t.root||(t=t.return)&&e(t)}}function q0(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Co:e.return=$d(e.value,e.length,n);return;case ea:return Ro([wn(e,{value:V(e.value,"@","@"+Z)})],r);case er:if(e.length)return O0(n=e.props,function(o){switch(Kt(o,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Lr(wn(e,{props:[V(o,/:(read-\w+)/,":"+Or+"$1")]})),Lr(wn(e,{props:[o]})),Bi(e,{props:Cd(n,r)});break;case"::placeholder":Lr(wn(e,{props:[V(o,/:(plac\w+)/,":"+Z+"input-$1")]})),Lr(wn(e,{props:[V(o,/:(plac\w+)/,":"+Or+"$1")]})),Lr(wn(e,{props:[V(o,/:(plac\w+)/,ie+"input-$1")]})),Lr(wn(e,{props:[o]})),Bi(e,{props:Cd(n,r)});break}return""})}}function nr(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}var Td,Id,kn=typeof process<"u"&&_!==void 0&&(_.REACT_APP_SC_ATTR||_.SC_ATTR)||"data-styled",sg="active",lg="data-styled-version",da="6.7.0",Ud=`/*!sc*/
`,Qi=typeof window<"u"&&typeof document<"u";if(!He.default.createContext)throw nr(19);function X0(e){if(typeof process<"u"&&_!==void 0){let t=_[e];if(t!==void 0&&t!=="")return t!=="false"}}var mw=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Id=(Td=X0("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Td!==void 0?Td:X0("SC_DISABLE_SPEEDY"))!==null&&Id!==void 0?Id:typeof process<"u"&&_!==void 0&&!1),hw="sc-keyframes-",gw={},P2=1<<30,aa=new Map,ca=new Map,ua=1,la=e=>{if(aa.has(e))return aa.get(e);for(;ca.has(ua);)ua++;let t=ua++;return aa.set(e,t),ca.set(t,e),t},yw=e=>ca.get(e),vw=(e,t)=>{ua=t+1,aa.set(e,t),ca.set(t,e)};var Hd=Object.freeze([]),Po=Object.freeze({});function ag(e,t,n=Po){return e.theme!==n.theme&&e.theme||t||n.theme}var xw=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,ww=/(^-|-$)/g;function ug(e){return e.replace(xw,"-").replace(ww,"")}var Sw=/(a)(d)/gi,Z0=e=>String.fromCharCode(e+(e>25?39:97));function cg(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=Z0(t%52)+n;return(Z0(t%52)+n).replace(Sw,"$1-$2")}var Od=5381,Mr=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},dg=e=>Mr(Od,e);function fg(e){return cg(dg(e)>>>0)}function kw(e){return e.displayName||e.name||"Component"}function Dd(e){return typeof e=="string"&&!0}function bw(e){return Dd(e)?`styled.${e}`:`Styled(${kw(e)})`}var pg=Symbol.for("react.memo"),Ew=Symbol.for("react.forward_ref"),Aw={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Cw={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},mg={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},_w={[Ew]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[pg]:mg};function J0(e){return("type"in(t=e)&&t.type.$$typeof)===pg?mg:"$$typeof"in e?_w[e.$$typeof]:Aw;var t}var $w=Object.defineProperty,Tw=Object.getOwnPropertyNames,Iw=Object.getOwnPropertySymbols,Rw=Object.getOwnPropertyDescriptor,Pw=Object.getPrototypeOf,Nw=Object.prototype;function hg(e,t,n){if(typeof t!="string"){let r=Pw(t);r&&r!==Nw&&hg(e,r,n);let o=Tw(t).concat(Iw(t)),i=J0(e),s=J0(t);for(let l=0;l<o.length;++l){let a=o[l];if(!(a in Cw||n&&n[a]||s&&a in s||i&&a in i)){let u=Rw(t,a);try{$w(e,a,u)}catch{}}}}return e}function No(e){return typeof e=="function"}var Ow=Symbol.for("react.forward_ref");function Dw(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===Ow&&(Ld(e)||e.styledComponentId===!0)}function Ld(e){let t=e.styledComponentId;return typeof t=="string"&&t.length>0}function Wi(e,t){return e&&t?e+" "+t:e||t||""}function zd(e,t){return e.join(t||"")}function Ki(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Md(e,t,n=!1){if(!n&&!Ki(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=Md(e[r],t[r]);else if(Ki(t))for(let r in t)e[r]=Md(e[r],t[r]);return e}function gg(e,t){Object.defineProperty(e,"toString",{value:t})}var Lw=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let o=this.groupSizes,i=o.length,s=i;for(;e>=s;)if(s<<=1,s<0)throw nr(16,`${e}`);this.groupSizes=new Uint32Array(s),this.groupSizes.set(o),this.length=s;for(let l=i;l<s;l++)this.groupSizes[l]=0}let n=this.indexOfGroup(e+1),r=0;for(let o=0,i=t.length;o<i;o++)this.tag.insertRule(n,t[o])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let o=n;o<r;o++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),o=r+n;for(let i=r;i<o;i++)t+=this.tag.getRule(i)+Ud;return t}},zw=`style[${kn}][${lg}="${da}"]`,Mw=new RegExp(`^${kn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`);var eg=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Fd=e=>{if(!e)return document;if(eg(e))return e;if("getRootNode"in e){let t=e.getRootNode();if(eg(t))return t}return document},Fw=(e,t,n)=>{let r=n.split(","),o;for(let i=0,s=r.length;i<s;i++)(o=r[i])&&e.registerName(t,o)},Bw=(e,t)=>{var n;let r=((n=t.textContent)!==null&&n!==void 0?n:"").split(Ud),o=[];for(let i=0,s=r.length;i<s;i++){let l=r[i].trim();if(!l)continue;let a=l.match(Mw);if(a){let u=0|parseInt(a[1],10),m=a[2];u!==0&&(vw(m,u),Fw(e,m,a[3]),e.getTag().insertRules(u,o)),o.length=0}else o.push(l)}},Rd=e=>{let t=Fd(e.options.target),n=t.querySelectorAll(zw);for(let r=0,o=n.length;r<o;r++){let i=n[r];i&&i.getAttribute(kn)!==sg&&(Bw(e,i),i.parentNode&&i.parentNode.removeChild(i))}},Ui=!1;function Vw(){if(Ui!==!1)return Ui;if(typeof document<"u"){let e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Ui=e.nonce||e.getAttribute("content")||void 0;let t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return Ui=t.getAttribute("content")||void 0}return Ui=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}var yg=(e,t)=>{if(typeof document>"u")throw nr(20);let n=document.head,r=e||n,o=document.createElement("style"),i=(a=>{let u=Array.from(a.querySelectorAll(`style[${kn}]`));return u[u.length-1]})(r),s=i!==void 0?i.nextSibling:null;o.setAttribute(kn,sg),o.setAttribute(lg,da);let l=t||Vw();return l&&o.setAttribute("nonce",l),r.insertBefore(o,s),o},jw=class{constructor(e,t){this.element=yg(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(n=>{var r;if(n.sheet)return n.sheet;let o=(r=n.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let i=0,s=o.length;i<s;i++){let l=o[i];if(l.ownerNode===n)return l}throw nr(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},Uw=class{constructor(e,t){this.element=yg(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}},tg=Qi,Hw={isServer:!Qi,useCSSOMInjection:!mw},Gi=class e{static registerId(t){return la(t)}constructor(t=Po,n={},r){this.options=Object.assign(Object.assign({},Hw),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Qi&&tg&&(tg=!1,Rd(this)),gg(this,()=>(o=>{let i=o.getTag(),{length:s}=i,l="";for(let a=0;a<s;a++){let u=yw(a);if(u===void 0)continue;let m=o.names.get(u);if(m===void 0||!m.size)continue;let f=i.getGroup(a);if(f.length===0)continue;let h=kn+".g"+a+'[id="'+u+'"]',y="";for(let x of m)x.length>0&&(y+=x+",");l+=f+h+'{content:"'+y+'"}'+Ud}return l})(this))}rehydrate(){!this.server&&Qi&&Rd(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Qi&&t.target!==this.options.target&&Fd(this.options.target)!==Fd(t.target)&&Rd(r),r}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:r,nonce:o})=>n?new jw(r,o):new Uw(r,o))(this.options),new Lw(t)));var t}hasNameForId(t,n){var r,o;return(o=(r=this.names.get(t))===null||r===void 0?void 0:r.has(n))!==null&&o!==void 0&&o}registerName(t,n){la(t),t.startsWith(hw)&&this.keyframeIds.add(t);let r=this.names.get(t);r?r.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,r){this.registerName(t,n),this.getTag().insertRules(la(t),r)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(la(t)),this.clearNames(t)}clearTag(){this.tag=void 0}},vg=new WeakSet,Ww=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function Qw(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||Ww.has(e)||e.startsWith("--")?String(t).trim():t+"px"}var zr=47;function ng(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[n]}return t.startsWith("ms-")?"-"+t:t}var xg=Symbol.for("sc-keyframes");function Kw(e){return typeof e=="object"&&e!==null&&xg in e}function wg(e){return No(e)&&!(e.prototype&&e.prototype.isReactComponent)}var Sg=e=>e==null||e===!1||e==="",Gw=Symbol.for("react.client.reference");function rg(e){return e.$$typeof===Gw}function kg(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!Sg(r)&&(Array.isArray(r)&&vg.has(r)||No(r)?t.push(ng(n)+":",r,";"):Ki(r)?(t.push(n+" {"),kg(r,t),t.push("}")):t.push(ng(n)+": "+Qw(n,r)+";"))}}function tr(e,t,n,r,o=[]){if(Sg(e))return o;if(typeof e=="string")return o.push(e),o;if(typeof e=="function"){if(rg(e))return o;if(Ld(e))return o.push(`.${e.styledComponentId}`),o;if(wg(e)&&t){let i=e(t);return tr(i,t,n,r,o)}return o.push(e),o}if(Array.isArray(e)){for(let i=0;i<e.length;i++)tr(e[i],t,n,r,o);return o}if(typeof e=="object"){if(rg(e))return o;if(Ld(e))return o.push(`.${e.styledComponentId}`),o;if(Kw(e))return n?(e.inject(n,r),o.push(e.getName(r))):o.push(e),o;if(Ki(e))return e.toString!==Object.prototype.toString?(o.push(e.toString()),o):(kg(e,o),o)}return o.push(e.toString()),o}var Yw=dg(da),Bd=class{constructor(t,n,r){this.rules=t,this.componentId=n,this.baseHash=Mr(Yw,n),this.baseStyle=r,Gi.registerId(n)}generateAndInjectStyles(t,n,r){let o=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r):"";{let i="";for(let s=0;s<this.rules.length;s++){let l=this.rules[s];if(typeof l=="string")i+=l;else if(l)if(wg(l)){let a=l(t);typeof a=="string"?i+=a:a!=null&&a!==!1&&(i+=zd(tr(a,t,n,r)))}else i+=zd(tr(l,t,n,r))}if(i){this.dynamicNameCache||(this.dynamicNameCache=new Map);let s=r.hash?r.hash+i:i,l=this.dynamicNameCache.get(s);if(!l){if(l=cg(Mr(Mr(this.baseHash,r.hash),i)>>>0),this.dynamicNameCache.size>=200){let a=this.dynamicNameCache.keys().next().value;a!==void 0&&this.dynamicNameCache.delete(a)}this.dynamicNameCache.set(s,l)}if(!n.hasNameForId(this.componentId,l)){let a=r(i,"."+l,void 0,this.componentId);n.insertRules(this.componentId,l,a)}o=Wi(o,l)}}return o}},qw=/&/g;function bg(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Pd(e){let t=e.length,n="",r=0,o=0,i=0,s=!1,l=!1;for(let a=0;a<t;a++){let u=e.charCodeAt(a);if(i!==0||s||u!==zr||e.charCodeAt(a+1)!==42)if(s)u===42&&e.charCodeAt(a+1)===zr&&(s=!1,a++);else if(u!==34&&u!==39||bg(e,a)){if(i===0)if(u===123)o++;else if(u===125){if(o--,o<0){l=!0;let m=a+1;for(;m<t;){let f=e.charCodeAt(m);if(f===59||f===10)break;m++}m<t&&e.charCodeAt(m)===59&&m++,o=0,a=m-1,r=m;continue}o===0&&(n+=e.substring(r,a+1),r=a+1)}else u===59&&o===0&&(n+=e.substring(r,a+1),r=a+1)}else i===0?i=u:i===u&&(i=0);else s=!0,a++}return l||o!==0||i!==0?(r<t&&o===0&&i===0&&(n+=e.substring(r)),n):e}function Eg(e,t){let n=t+" ",r=","+n;for(let o=0;o<e.length;o++){let i=e[o];if(i.type==="rule"){i.value=(n+i.value).replaceAll(",",r);let s=i.props,l=[];for(let a=0;a<s.length;a++)l[a]=n+s[a];i.props=l}Array.isArray(i.children)&&i.type!=="@keyframes"&&Eg(i.children,t)}return e}function Xw({options:e=Po,plugins:t=Hd}=Po){let n,r,o,i=(h,y,x)=>x.startsWith(r)&&x.endsWith(r)&&x.replaceAll(r,"").length>0?`.${n}`:h,s=t.slice();s.push(h=>{h.type===er&&h.value.includes("&")&&(o||(o=new RegExp(`\\${r}\\b`,"g")),h.props[0]=h.props[0].replace(qw,r).replace(o,i))}),e.prefix&&s.push(q0),s.push(K0);let l=[],a=G0(s.concat(Y0(h=>l.push(h)))),u=(h,y="",x="",w="&")=>{n=w,r=y,o=void 0;let A=(function(c){let p=c.indexOf("//")!==-1,v=c.indexOf("}")!==-1;if(!p&&!v)return c;if(!p)return Pd(c);let S=c.length,E="",b=0,C=0,N=0,O=0,B=0,Q=!1;for(;C<S;){let ne=c.charCodeAt(C);if(ne!==34&&ne!==39||bg(c,C))if(N===0)if(ne===zr&&C+1<S&&c.charCodeAt(C+1)===42){for(C+=2;C+1<S&&(c.charCodeAt(C)!==42||c.charCodeAt(C+1)!==zr);)C++;C+=2}else if(ne!==40)if(ne!==41)if(O>0)C++;else if(ne===42&&C+1<S&&c.charCodeAt(C+1)===zr)E+=c.substring(b,C),C+=2,b=C,Q=!0;else if(ne===zr&&C+1<S&&c.charCodeAt(C+1)===zr){for(E+=c.substring(b,C);C<S&&c.charCodeAt(C)!==10;)C++;b=C,Q=!0}else ne===123?B++:ne===125&&B--,C++;else O>0&&O--,C++;else O++,C++;else C++;else N===0?N=ne:N===ne&&(N=0),C++}return Q?(b<S&&(E+=c.substring(b)),B===0?E:Pd(E)):B===0?c:Pd(c)})(h),d=Q0(x||y?x+" "+y+" { "+A+" }":A);return e.namespace&&(d=Eg(d,e.namespace)),l=[],Ro(d,a),l},m=e,f=Od;for(let h=0;h<t.length;h++){if(!t[h].name)throw nr(15);f=Mr(f,t[h].name)}return m?.namespace&&(f=Mr(f,m.namespace)),m?.prefix&&(f=Mr(f,"p")),u.hash=f!==Od?f.toString():"",u}var Zw=new Gi,Jw=Xw();var Ag=He.default.createContext({shouldForwardProp:void 0,styleSheet:Zw,stylis:Jw,stylisPlugins:void 0}),N2=Ag.Consumer;function Cg(){return He.default.useContext(Ag)}var Yi=He.default.createContext(void 0),O2=Yi.Consumer;function _g(e){let t=He.default.useContext(Yi),n=He.default.useMemo(()=>(function(r,o){if(!r)throw nr(14);if(No(r))return r(o);if(Array.isArray(r)||typeof r!="object")throw nr(8);return o?Object.assign(Object.assign({},o),r):r})(e.theme,t),[e.theme,t]);return e.children?He.default.createElement(Yi.Provider,{value:n},e.children):null}var Nd={};function eS(e,t){let n=typeof e!="string"?"sc":ug(e);Nd[n]=(Nd[n]||0)+1;let r=n+"-"+fg(da+n+Nd[n]);return t?t+"-"+r:r}function tS(e,t,n){let r=Dw(e),o=e,i=!Dd(e),{attrs:s=Hd,componentId:l=eS(t.displayName,t.parentComponentId),displayName:a=bw(e)}=t,u=t.displayName&&t.componentId?ug(t.displayName)+"-"+t.componentId:t.componentId||l,m=r&&o.attrs?o.attrs.concat(s).filter(Boolean):s,{shouldForwardProp:f}=t;if(r&&o.shouldForwardProp){let w=o.shouldForwardProp;if(t.shouldForwardProp){let A=t.shouldForwardProp;f=(d,c)=>w(d,c)&&A(d,c)}else f=w}let h=new Bd(n,u,r?o.componentStyle:void 0);function y(w,A){return(function(d,c,p){let{attrs:v,componentStyle:S,defaultProps:E,foldedComponentIds:b,styledComponentId:C,target:N}=d,O=He.default.useContext(Yi),B=Cg(),Q=d.shouldForwardProp||B.shouldForwardProp,ne=ag(c,O,E)||Po,[pe,ke]=(function(Le,_e,j){let z=Object.assign(Object.assign({},_e),{className:void 0,theme:j}),J=null,G=Le.length>1;for(let U=0;U<Le.length;U++){let re=Le[U],R=No(re)?re(G?Object.assign({},z):z):re;for(let F in R)F==="className"?z.className=Wi(z.className,R[F]):F==="style"?z.style=Object.assign(Object.assign({},z.style),R[F]):R[F]===void 0?F in z&&(z[F]!==void 0&&(J||(J=[])).push(F),z[F]=void 0):z[F]=R[F]}return"className"in _e&&typeof _e.className=="string"&&(z.className=Wi(z.className,_e.className)),[z,J]})(v,c,ne),Qe=S.generateAndInjectStyles(pe,B.styleSheet,B.stylis),Ke=pe.as||N,K=Dd(Ke),we=(function(Le,_e,j,z,J,G){let U={};for(let re in Le)re[0]==="$"||re==="as"||re==="theme"&&Le.theme===j||(re==="forwardedAs"?Le.forwardedAs!==void 0&&(U.as=Le.forwardedAs):Le[re]===void 0?re==="className"||J||G!==null&&G.indexOf(re)!==-1||z&&!z(re,_e)||(U[re]=void 0):z&&!z(re,_e)||(U[re]=Le[re]));return U})(pe,Ke,ne,Q,K,ke),Fe=Wi(b,C);return Qe&&(Fe+=" "+Qe),pe.className&&(Fe+=" "+pe.className),we[K&&Ke.includes("-")?"class":"className"]=Fe,p&&(we.ref=p),(0,He.createElement)(Ke,we)})(x,w,A)}y.displayName=a;let x=He.default.forwardRef(y);return x.attrs=m,x.componentStyle=h,x.displayName=a,x.shouldForwardProp=f,x.foldedComponentIds=r?Wi(o.foldedComponentIds,o.styledComponentId):"",x.styledComponentId=u,x.target=r?o.target:e,Object.defineProperty(x,"defaultProps",{get(){return this._foldedDefaultProps},set(w){this._foldedDefaultProps=r?(function(A,...d){for(let c of d)Md(A,c,!0);return A})({},o.defaultProps,w):w}}),gg(x,()=>`.${x.styledComponentId}`),i&&hg(x,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),x}var nS=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function og(e,t){let n=[e[0]];for(let r=0,o=t.length;r<o;r+=1)n.push(t[r],e[r+1]);return n}var ig=e=>(vg.add(e),e);function I(e,...t){if(No(e)||Ki(e))return ig(tr(og(Hd,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?tr(n):ig(tr(og(n,t)))}function Vd(e,t,n=Po){if(!t)throw nr(1,t);let r=(o,...i)=>e(t,n,I(o,...i));return r.attrs=o=>Vd(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,o).filter(Boolean)})),r.withConfig=o=>Vd(e,t,Object.assign(Object.assign({},n),o)),r}var $g=e=>Vd(tS,e),k=$g;nS.forEach(e=>{k[e]=$g(e)});var Hi=new WeakMap,jd=class{constructor(t,n){this.rules=t,this.componentId=n,this.isStatic=(function(r){for(let o=0;o<r.length;o+=1)if(No(r[o]))return!1;return!0})(t),Gi.registerId(this.componentId)}removeStyles(t,n){var r;(function(o,i,s){let l=Hi.get(o),a=l?.get(i);l!==void 0&&a!==void 0&&(a.delete(s),a.size===0&&l.delete(i))})(n,this.componentId,t),this.rebuildGroup(n,(r=Hi.get(n))===null||r===void 0?void 0:r.get(this.componentId))}renderStyles(t,n,r,o){let i=this.componentId;if(this.isStatic){if(r.hasNameForId(i,i+t))(function(u,m,f){var h,y;return(y=(h=Hi.get(u))===null||h===void 0?void 0:h.get(m))===null||y===void 0?void 0:y.get(f)})(r,i,t)===void 0&&this.computeRules(t,n,r,o);else{let u=this.computeRules(t,n,r,o);r.insertRules(i,u.name,u.rules)}return}let s=this.buildEntry(t,n,r,o),l=this.entriesFor(r),a=l.get(t);if(l.set(t,s),r.server&&!a)r.insertRules(i,s.name,s.rules);else{if(!r.server&&a){let u=a.rules,m=s.rules;if(u.length===m.length){let f=!0;for(let h=0;h<u.length;h++)if(u[h]!==m[h]){f=!1;break}if(f)return}}this.rebuildGroup(r,l)}}buildEntry(t,n,r,o){let i=zd(tr(this.rules,n,r,o));return{name:this.componentId+t,rules:o(i,"")}}computeRules(t,n,r,o){let i=this.buildEntry(t,n,r,o);return this.entriesFor(r).set(t,i),i}entriesFor(t){let n=Hi.get(t);n===void 0&&(n=new Map,Hi.set(t,n));let r=n.get(this.componentId);return r===void 0&&(r=new Map,n.set(this.componentId,r)),r}rebuildGroup(t,n){if(t.clearRules(this.componentId),n!==void 0)for(let r of n.values())t.insertRules(this.componentId,r.name,r.rules)}};function Tg(e,...t){let n=I(e,...t),r=`sc-global-${fg(JSON.stringify(n))}`,o=new jd(n,r),i=l=>{let a=Cg(),u=He.default.useContext(Yi),m;{let f=He.default.useRef(null);f.current!==null&&f.current.sheet===a.styleSheet||(f.current={instance:a.styleSheet.allocateGSInstance(r),sheet:a.styleSheet}),m=f.current.instance}return a.styleSheet.server&&s(m,l,a.styleSheet,u,a.stylis),He.default.useLayoutEffect(()=>{a.styleSheet.server||s(m,l,a.styleSheet,u,a.stylis)},o.isStatic?[m,a.styleSheet,o]:[m,l,a.styleSheet,u,a.stylis,o]),He.default.useLayoutEffect(()=>()=>{a.styleSheet.server||o.removeStyles(m,a.styleSheet)},[m,a.styleSheet,o]),null};function s(l,a,u,m,f){if(o.isStatic)o.renderStyles(l,gw,u,f);else{let h=Object.assign(Object.assign({},a),{theme:ag(a,m,i.defaultProps)});o.renderStyles(l,h,u,f)}}return He.default.memo(i)}var rS;rS=xg;var D2=`__sc-${kn}__`;var L2=`:not(style[${kn}])`,z2=`style[${kn}]`;var qi="4px 4px 10px 0 rgba(0, 0, 0, 0.35)",Xi="inset 2px 2px 3px rgba(0,0,0,0.2)",Pe=()=>I`
  -webkit-text-fill-color: ${({theme:e})=>e.materialTextDisabled};
  color: ${({theme:e})=>e.materialTextDisabled};
  text-shadow: 1px 1px ${({theme:e})=>e.materialTextDisabledShadow};
  /* filter: grayscale(100%); */
`,Re=({background:e="material",color:t="materialText"}={})=>I`
  box-sizing: border-box;
  display: inline-block;
  background: ${({theme:n})=>n[e]};
  color: ${({theme:n})=>n[t]};
`,bn=({mainColor:e="black",secondaryColor:t="transparent",pixelSize:n=2})=>I`
  background-image: ${[`linear-gradient(
      45deg,
      ${e} 25%,
      transparent 25%,
      transparent 75%,
      ${e} 75%
    )`,`linear-gradient(
      45deg,
      ${e} 25%,
      transparent 25%,
      transparent 75%,
      ${e} 75%
    )`].join(",")};
  background-color: ${t};
  background-size: ${`${n*2}px ${n*2}px`};
  background-position: 0 0, ${`${n}px ${n}px`};
`,Ot=()=>I`
  position: relative;
  box-sizing: border-box;
  display: inline-block;
  color: ${({theme:e})=>e.materialText};
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
  border: 2px solid ${({theme:e})=>e.canvas};
  outline: 2px solid ${({theme:e})=>e.flatDark};
  outline-offset: -4px;
`,Oo={button:{topLeftOuter:"borderLightest",topLeftInner:"borderLight",bottomRightInner:"borderDark",bottomRightOuter:"borderDarkest"},buttonPressed:{topLeftOuter:"borderDarkest",topLeftInner:"borderDark",bottomRightInner:"borderLight",bottomRightOuter:"borderLightest"},buttonThin:{topLeftOuter:"borderLightest",topLeftInner:null,bottomRightInner:null,bottomRightOuter:"borderDark"},buttonThinPressed:{topLeftOuter:"borderDark",topLeftInner:null,bottomRightInner:null,bottomRightOuter:"borderLightest"},field:{topLeftOuter:"borderDark",topLeftInner:"borderDarkest",bottomRightInner:"borderLight",bottomRightOuter:"borderLightest"},grouping:{topLeftOuter:"borderDark",topLeftInner:"borderLightest",bottomRightInner:"borderDark",bottomRightOuter:"borderLightest"},status:{topLeftOuter:"borderDark",topLeftInner:null,bottomRightInner:null,bottomRightOuter:"borderLightest"},window:{topLeftOuter:"borderLight",topLeftInner:"borderLightest",bottomRightInner:"borderDark",bottomRightOuter:"borderDarkest"}},oS=({theme:e,topLeftInner:t,bottomRightInner:n,hasShadow:r=!1,hasInsetShadow:o=!1})=>[r?qi:!1,o?Xi:!1,t!==null?`inset 1px 1px 0px 1px ${e[t]}`:!1,n!==null?`inset -1px -1px 0 1px ${e[n]}`:!1].filter(Boolean).join(", "),te=({invert:e=!1,style:t="button"}={})=>{let n={topLeftOuter:e?"bottomRightOuter":"topLeftOuter",topLeftInner:e?"bottomRightInner":"topLeftInner",bottomRightInner:e?"topLeftInner":"bottomRightInner",bottomRightOuter:e?"topLeftOuter":"bottomRightOuter"};return I`
    border-style: solid;
    border-width: 2px;
    border-left-color: ${({theme:r})=>r[Oo[t][n.topLeftOuter]]};
    border-top-color: ${({theme:r})=>r[Oo[t][n.topLeftOuter]]};
    border-right-color: ${({theme:r})=>r[Oo[t][n.bottomRightOuter]]};
    border-bottom-color: ${({theme:r})=>r[Oo[t][n.bottomRightOuter]]};
    box-shadow: ${({theme:r,shadow:o})=>oS({theme:r,topLeftInner:Oo[t][n.topLeftInner],bottomRightInner:Oo[t][n.bottomRightInner],hasShadow:o})};
  `},rn=()=>I`
  outline: 2px dotted ${({theme:e})=>e.materialText};
`,iS=e=>Buffer.from(e).toString("base64"),sS=typeof btoa<"u"?btoa:iS,fa=(e,t=0)=>{let n=`<svg height="26" width="26" viewBox="0 0 26 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g transform="rotate(${t} 13 13)">
      <polygon fill="${e}" points="6,10 20,10 13,17"/>
    </g>
  </svg>`;return`url(data:image/svg+xml;base64,${sS(n)})`},Fr=(e="default")=>I`
  ::-webkit-scrollbar {
    width: 26px;
    height: 26px;
  }
  ::-webkit-scrollbar-track {
    ${({theme:t})=>bn({mainColor:e==="flat"?t.flatLight:t.material,secondaryColor:e==="flat"?t.canvas:t.borderLightest})}
  }
  ::-webkit-scrollbar-thumb {
    ${Re()}
    ${e==="flat"?Ot():te({style:"window"})}
      outline-offset: -2px;
  }

  ::-webkit-scrollbar-corner {
    background-color: ${({theme:t})=>t.material};
  }
  ::-webkit-scrollbar-button {
    ${Re()}
    ${e==="flat"?Ot():te({style:"window"})}
      display: block;
    outline-offset: -2px;
    height: 26px;
    width: 26px;
    background-repeat: no-repeat;
    background-size: 100%;
    background-position: 0 0;
  }
  ::-webkit-scrollbar-button:active,
  ::-webkit-scrollbar-button:active {
    background-position: 0 1px;
    ${e==="default"?te({style:"window",invert:!0}):""}
  }

  ::-webkit-scrollbar-button:horizontal:increment:start,
  ::-webkit-scrollbar-button:horizontal:decrement:end,
  ::-webkit-scrollbar-button:vertical:increment:start,
  ::-webkit-scrollbar-button:vertical:decrement:end {
    display: none;
  }

  ::-webkit-scrollbar-button:horizontal:decrement {
    background-image: ${({theme:t})=>fa(t.materialText,90)};
  }

  ::-webkit-scrollbar-button:horizontal:increment {
    background-image: ${({theme:t})=>fa(t.materialText,270)};
  }

  ::-webkit-scrollbar-button:vertical:decrement {
    background-image: ${({theme:t})=>fa(t.materialText,180)};
  }

  ::-webkit-scrollbar-button:vertical:increment {
    background-image: ${({theme:t})=>fa(t.materialText,0)};
  }
`;g();var pa=D(L(),1);var lS=k.a`
  color: ${({theme:e})=>e.anchor};
  font-size: inherit;
  text-decoration: ${({underline:e})=>e?"underline":"none"};
  &:visited {
    color: ${({theme:e})=>e.anchorVisited};
  }
`,Ig=(0,pa.forwardRef)(({children:e,underline:t=!0,...n},r)=>pa.default.createElement(lS,{ref:r,underline:t,...n},e));Ig.displayName="Anchor";g();var ma=D(L(),1);var aS=k.header`
  ${te()};
  ${Re()};

  position: ${e=>{var t;return(t=e.position)!==null&&t!==void 0?t:e.fixed?"fixed":"absolute"}};
  top: 0;
  right: 0;
  left: auto;
  display: flex;
  flex-direction: column;
  width: 100%;
`,Rg=(0,ma.forwardRef)(({children:e,fixed:t=!0,position:n="fixed",...r},o)=>ma.default.createElement(aS,{fixed:t,position:t!==!1?n:void 0,ref:o,...r},e));Rg.displayName="AppBar";g();var Zi=D(L(),1);g();var mt=()=>{};function on(e,t,n){return n!==null&&e>n?n:t!==null&&e<t?t:e}function uS(e){if(Math.abs(e)<1){let n=e.toExponential().split("e-"),r=n[0].split(".")[1];return(r?r.length:0)+parseInt(n[1],10)}let t=e.toString().split(".")[1];return t?t.length:0}function Wd(e,t,n){let r=Math.round((e-n)/t)*t+n;return Number(r.toFixed(uS(t)))}function ht(e){return typeof e=="number"?`${e}px`:e}var cS=k.div`
  display: inline-block;
  box-sizing: border-box;
  object-fit: contain;
  ${({size:e})=>`
    height: ${e};
    width: ${e};
    `}
  border-radius: ${({square:e})=>e?0:"50%"};
  overflow: hidden;
  ${({noBorder:e,theme:t})=>!e&&`
    border-top: 2px solid ${t.borderDark};
    border-left: 2px solid ${t.borderDark};
    border-bottom: 2px solid ${t.borderLightest};
    border-right: 2px solid ${t.borderLightest};
    background: ${t.material};
  `}
  ${({src:e})=>!e&&`
    display: flex;
    align-items: center;
    justify-content: space-around;
    font-weight: bold;
    font-size: 1rem;
  `}
`,dS=k.img`
  display: block;
  object-fit: contain;
  width: 100%;
  height: 100%;
`,Pg=(0,Zi.forwardRef)(({alt:e="",children:t,noBorder:n=!1,size:r=35,square:o=!1,src:i,...s},l)=>Zi.default.createElement(cS,{noBorder:n,ref:l,size:ht(r),square:o,src:i,...s},i?Zi.default.createElement(dS,{src:i,alt:e}):t));Pg.displayName="Avatar";g();var ha=D(L(),1);g();var ce={sm:"28px",md:"36px",lg:"44px"};var fS=I`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: ${({size:e="md"})=>ce[e]};
  width: ${({fullWidth:e,size:t="md",square:n})=>e?"100%":n?ce[t]:"auto"};
  padding: ${({square:e})=>e?0:"0 10px"};
  font-size: 1rem;
  user-select: none;
  &:active {
    padding-top: ${({disabled:e})=>!e&&"2px"};
  }
  padding-top: ${({active:e,disabled:t})=>e&&!t&&"2px"};
  &:after {
    content: '';
    position: absolute;
    display: block;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
  }
  &:not(:disabled) {
    cursor: pointer;
  }
  font-family: inherit;
`,rr=k.button`
  ${({active:e,disabled:t,primary:n,theme:r,variant:o})=>o==="flat"?I`
          ${Ot()}
          ${n?`
          border: 2px solid ${r.checkmark};
            outline: 2px solid ${r.flatDark};
            outline-offset: -4px;
          `:`
          border: 2px solid ${r.flatDark};
            outline: 2px solid transparent;
            outline-offset: -4px;
          `}
          &:focus:after, &:active:after {
            ${!e&&!t&&rn}
            outline-offset: -4px;
          }
        `:o==="menu"||o==="thin"?I`
          ${Re()};
          border: 2px solid transparent;
          &:hover,
          &:focus {
            ${!t&&!e&&te({style:"buttonThin"})}
          }
          &:active {
            ${!t&&te({style:"buttonThinPressed"})}
          }
          ${e&&te({style:"buttonThinPressed"})}
          ${t&&Pe()}
        `:I`
          ${Re()};
          border: none;
          ${t&&Pe()}
          ${e?bn({mainColor:r.material,secondaryColor:r.borderLightest}):""}
          &:before {
            box-sizing: border-box;
            content: '';
            position: absolute;
            ${n?I`
                  left: 2px;
                  top: 2px;
                  width: calc(100% - 4px);
                  height: calc(100% - 4px);
                  outline: 2px solid ${r.borderDarkest};
                `:I`
                  left: 0;
                  top: 0;
                  width: 100%;
                  height: 100%;
                `}

            ${e?te({style:o==="raised"?"window":"button",invert:!0}):te({style:o==="raised"?"window":"button",invert:!1})}
          }
          &:active:before {
            ${!t&&te({style:o==="raised"?"window":"button",invert:!0})}
          }
          &:focus:after,
          &:active:after {
            ${!e&&!t&&rn}
            outline-offset: -8px;
          }
          &:active:focus:after,
          &:active:after {
            top: ${e?"0":"1px"};
          }
        `}
  ${fS}
`,Br=(0,ha.forwardRef)(({onClick:e,disabled:t=!1,children:n,type:r="button",fullWidth:o=!1,size:i="md",square:s=!1,active:l=!1,onTouchStart:a=mt,primary:u=!1,variant:m="default",...f},h)=>ha.default.createElement(rr,{active:l,disabled:t,$disabled:t,fullWidth:o,onClick:t?void 0:e,onTouchStart:a,primary:u,ref:h,size:i,square:s,type:r,variant:m,...f},n));Br.displayName="Button";g();var sn=D(L(),1);g();var ga=D(L(),1);function it({defaultValue:e,onChange:t,onChangePropName:n="onChange",readOnly:r,value:o,valuePropName:i="value"}){let s=o!==void 0,[l,a]=(0,ga.useState)(e),u=(0,ga.useCallback)(m=>{s||a(m)},[s]);if(s&&typeof t!="function"&&!r){let m=`Warning: You provided a \`${i}\` prop to a component without an \`${n}\` handler.${i==="value"?`This will render a read-only field. If the field should be mutable use \`defaultValue\`. Otherwise, set either \`${n}\` or \`readOnly\`.`:`This breaks the component state. You must provide an \`${n}\` function that updates \`${i}\`.`}`;console.warn(m)}return[s?o:l,u]}g();g();g();var ya=D(L(),1);var Vr=k.li`
  box-sizing: border-box;

  display: flex;
  align-items: center;
  position: relative;
  height: ${e=>ce[e.size]};
  width: ${e=>e.square?ce[e.size]:"auto"};
  padding: 0 8px;
  font-size: 1rem;
  white-space: nowrap;
  justify-content: ${e=>e.square?"space-around":"space-between"};
  text-align: center;
  line-height: ${e=>ce[e.size]};
  color: ${({theme:e})=>e.materialText};
  pointer-events: ${({$disabled:e})=>e?"none":"auto"};
  font-weight: ${({primary:e})=>e?"bold":"normal"};
  &:hover {
    ${({theme:e,$disabled:t})=>!t&&`
        color: ${e.materialTextInvert};
        background: ${e.hoverBackground};
      `}

    cursor: default;
  }
  ${e=>e.$disabled&&Pe()}
`,va=(0,ya.forwardRef)(({size:e="lg",disabled:t,square:n,children:r,onClick:o,primary:i,...s},l)=>ya.default.createElement(Vr,{$disabled:t,size:e,square:n,onClick:t?void 0:o,primary:i,role:"menuitem",ref:l,"aria-disabled":t,...s},r));va.displayName="MenuListItem";var Qd=k.ul.attrs(()=>({role:"menu"}))`
  box-sizing: border-box;
  width: ${e=>e.fullWidth?"100%":"auto"};
  padding: 4px;
  ${te({style:"window"})}
  ${Re()}
  ${e=>e.inline&&`
    display: inline-flex;
    align-items: center;
  `}
  list-style: none;
  position: relative;
`;Qd.displayName="MenuList";var Dt=20,Do=k.input`
  position: absolute;
  left: 0;
  margin: 0;
  width: ${Dt}px;
  height: ${Dt}px;
  opacity: 0;
  z-index: -1;
`,Lo=k.label`
  display: inline-flex;
  align-items: center;
  position: relative;
  margin: 8px 0;
  cursor: ${({$disabled:e})=>e?"auto":"pointer"};
  user-select: none;
  font-size: 1rem;
  color: ${({theme:e})=>e.materialText};
  ${e=>e.$disabled&&Pe()}

  ${Vr} & {
    margin: 0;
    height: 100%;
  }
  ${Vr}:hover & {
    ${({$disabled:e,theme:t})=>!e&&I`
        color: ${t.materialTextInvert};
      `};
  }
`,zo=k.span`
  display: inline-block;
  line-height: 1;
  padding: 2px;
  ${Do}:focus ~ & {
    ${rn}
  }
  ${Do}:not(:disabled) ~ &:active {
    ${rn}
  }
`;g();var Ji=D(L(),1);var Ne=k.div`
  position: relative;
  box-sizing: border-box;
  padding: 2px;
  font-size: 1rem;
  border-style: solid;
  border-width: 2px;
  border-left-color: ${({theme:e})=>e.borderDark};
  border-top-color: ${({theme:e})=>e.borderDark};
  border-right-color: ${({theme:e})=>e.borderLightest};
  border-bottom-color: ${({theme:e})=>e.borderLightest};
  line-height: 1.5;
  &:before {
    position: absolute;
    left: 0;
    top: 0;
    content: '';
    width: calc(100% - 4px);
    height: calc(100% - 4px);

    border-style: solid;
    border-width: 2px;
    border-left-color: ${({theme:e})=>e.borderDarkest};
    border-top-color: ${({theme:e})=>e.borderDarkest};
    border-right-color: ${({theme:e})=>e.borderLight};
    border-bottom-color: ${({theme:e})=>e.borderLight};

    pointer-events: none;
    ${e=>e.shadow&&`box-shadow:${Xi};`}
  }
`,pS=k.div`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 4px;
  overflow: auto;
  ${Fr()}
`,es=(0,Ji.forwardRef)(({children:e,shadow:t=!0,...n},r)=>Ji.default.createElement(Ne,{ref:r,shadow:t,...n},Ji.default.createElement(pS,null,e)));es.displayName="ScrollView";var Ng=I`
  width: ${Dt}px;
  height: ${Dt}px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-right: 0.5rem;
`,mS=k(Ne)`
  ${Ng}
  width: ${Dt}px;
  height: ${Dt}px;
  background: ${({$disabled:e,theme:t})=>e?t.material:t.canvas};
  &:before {
    box-shadow: none;
  }
`,hS=k.div`
  position: relative;
  box-sizing: border-box;
  display: inline-block;
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
  ${Ng}
  width: ${Dt-4}px;
  height: ${Dt-4}px;
  outline: none;
  border: 2px solid ${({theme:e})=>e.flatDark};
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
`,gS=k.span.attrs(()=>({"data-testid":"checkmarkIcon"}))`
  display: inline-block;
  position: relative;
  width: 100%;
  height: 100%;
  &:after {
    content: '';
    display: block;
    position: absolute;
    left: 50%;
    top: calc(50% - 1px);
    width: 3px;
    height: 7px;

    border: solid
      ${({$disabled:e,theme:t})=>e?t.checkmarkDisabled:t.checkmark};
    border-width: 0 3px 3px 0;
    transform: translate(-50%, -50%) rotate(45deg);

    border-color: ${e=>e.$disabled?e.theme.checkmarkDisabled:e.theme.checkmark};
  }
`,yS=k.span.attrs(()=>({"data-testid":"indeterminateIcon"}))`
  display: inline-block;
  position: relative;

  width: 100%;
  height: 100%;

  &:after {
    content: '';
    display: block;

    width: 100%;
    height: 100%;

    ${({$disabled:e,theme:t})=>bn({mainColor:e?t.checkmarkDisabled:t.checkmark})}
    background-position: 0px 0px, 2px 2px;
  }
`,vS={flat:hS,default:mS},Og=(0,sn.forwardRef)(({checked:e,className:t="",defaultChecked:n=!1,disabled:r=!1,indeterminate:o=!1,label:i="",onChange:s=mt,style:l={},value:a,variant:u="default",...m},f)=>{var h;let[y,x]=it({defaultValue:n,onChange:s,readOnly:(h=m.readOnly)!==null&&h!==void 0?h:r,value:e}),w=(0,sn.useCallback)(c=>{let p=c.target.checked;x(p),s(c)},[s,x]),A=vS[u],d=null;return o?d=yS:y&&(d=gS),sn.default.createElement(Lo,{$disabled:r,className:t,style:l},sn.default.createElement(Do,{disabled:r,onChange:r?void 0:w,readOnly:r,type:"checkbox",value:a,checked:y,"data-indeterminate":o,ref:f,...m}),sn.default.createElement(A,{$disabled:r,role:"presentation"},d&&sn.default.createElement(d,{$disabled:r,variant:u})),i&&sn.default.createElement(zo,null,i))});Og.displayName="Checkbox";g();var or=D(L(),1);g();var ts=k.div`
  ${({orientation:e,theme:t,size:n="100%"})=>e==="vertical"?`
    height: ${ht(n)};
    border-left: 2px solid ${t.borderDark};
    border-right: 2px solid ${t.borderLightest};
    margin: 0;
    `:`
    width: ${ht(n)};
    border-bottom: 2px solid ${t.borderLightest};
    border-top: 2px solid ${t.borderDark};
    margin: 0;
    `}
`;ts.displayName="Separator";var xS=k(rr)`
  padding-left: 8px;
`,wS=k(ts)`
  height: 21px;
  position: relative;
  top: 0;
`,Kd=k.input`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
  opacity: 0;
  z-index: 1;
  cursor: pointer;
  &:disabled {
    cursor: default;
  }
`,SS=k.div`
  box-sizing: border-box;
  height: 19px;
  display: inline-block;
  width: 35px;
  margin-right: 5px;

  background: ${({color:e})=>e};

  ${({$disabled:e})=>e?I`
          border: 2px solid ${({theme:t})=>t.materialTextDisabled};
          filter: drop-shadow(
            1px 1px 0px ${({theme:t})=>t.materialTextDisabledShadow}
          );
        `:I`
          border: 2px solid ${({theme:t})=>t.materialText};
        `}
  ${Kd}:focus:not(:active) + &:after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    ${rn}
    outline-offset: -8px;
  }
`,kS=k.span`
  width: 0px;
  height: 0px;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  display: inline-block;
  margin-left: 6px;

  ${({$disabled:e})=>e?I`
          border-top: 6px solid ${({theme:t})=>t.materialTextDisabled};
          filter: drop-shadow(
            1px 1px 0px ${({theme:t})=>t.materialTextDisabledShadow}
          );
        `:I`
          border-top: 6px solid ${({theme:t})=>t.materialText};
        `}
  &:after {
    content: '';
    box-sizing: border-box;
    position: absolute;
    top: ${({variant:e})=>e==="flat"?"6px":"8px"};
    right: 8px;
    width: 16px;
    height: 19px;
  }
`,Dg=(0,or.forwardRef)(({value:e,defaultValue:t,onChange:n=mt,disabled:r=!1,variant:o="default",...i},s)=>{var l;let[a,u]=it({defaultValue:t,onChange:n,readOnly:(l=i.readOnly)!==null&&l!==void 0?l:r,value:e}),m=f=>{let h=f.target.value;u(h),n(f)};return or.default.createElement(xS,{disabled:r,as:"div",variant:o,size:"md"},or.default.createElement(Kd,{onChange:m,readOnly:r,disabled:r,value:a??"#008080",type:"color",ref:s,...i}),or.default.createElement(SS,{$disabled:r,color:a??"#008080",role:"presentation"}),o==="default"&&or.default.createElement(wS,{orientation:"vertical"}),or.default.createElement(kS,{$disabled:r,variant:o}))});Dg.displayName="ColorInput";g();var jr=D(L(),1);g();var Gd=D(L(),1);var bS=k.div`
  position: relative;
  --react95-digit-primary-color: #ff0102;
  --react95-digit-secondary-color: #740201;
  --react95-digit-bg-color: #000000;

  ${({pixelSize:e})=>I`
    width: ${11*e}px;
    height: ${21*e}px;
    margin: ${e}px;

    span,
    span:before,
    span:after {
      box-sizing: border-box;
      display: inline-block;
      position: absolute;
    }
    span.active,
    span.active:before,
    span.active:after {
      background: var(--react95-digit-primary-color);
    }
    span:not(.active),
    span:not(.active):before,
    span:not(.active):after {
      ${bn({mainColor:"var(--react95-digit-bg-color)",secondaryColor:"var(--react95-digit-secondary-color)",pixelSize:e})}
    }

    span.horizontal,
    span.horizontal:before,
    span.horizontal:after {
      height: ${e}px;
      border-left: ${e}px solid var(--react95-digit-bg-color);
      border-right: ${e}px solid var(--react95-digit-bg-color);
    }
    span.horizontal.active,
    span.horizontal.active:before,
    span.horizontal.active:after {
      height: ${e}px;
      border-left: ${e}px solid var(--react95-digit-primary-color);
      border-right: ${e}px solid var(--react95-digit-primary-color);
    }
    span.horizontal {
      left: ${e}px;
      width: ${9*e}px;
    }
    span.horizontal:before {
      content: '';
      width: 100%;
      top: ${e}px;
      left: ${0}px;
    }
    span.horizontal:after {
      content: '';
      width: calc(100% - ${e*2}px);
      top: ${2*e}px;
      left: ${e}px;
    }
    span.horizontal.top {
      top: 0;
    }
    span.horizontal.bottom {
      bottom: 0;
      transform: rotateX(180deg);
    }

    span.center,
    span.center:before,
    span.center:after {
      height: ${e}px;
      border-left: ${e}px solid var(--react95-digit-bg-color);
      border-right: ${e}px solid var(--react95-digit-bg-color);
    }
    span.center.active,
    span.center.active:before,
    span.center.active:after {
      border-left: ${e}px solid var(--react95-digit-primary-color);
      border-right: ${e}px solid var(--react95-digit-primary-color);
    }
    span.center {
      top: 50%;
      transform: translateY(-50%);
      left: ${e}px;
      width: ${9*e}px;
    }
    span.center:before,
    span.center:after {
      content: '';
      width: 100%;
    }
    span.center:before {
      top: ${e}px;
    }
    span.center:after {
      bottom: ${e}px;
    }

    span.vertical,
    span.vertical:before,
    span.vertical:after {
      width: ${e}px;
      border-top: ${e}px solid var(--react95-digit-bg-color);
      border-bottom: ${e}px solid var(--react95-digit-bg-color);
    }
    span.vertical {
      height: ${11*e}px;
    }
    span.vertical.left {
      left: 0;
    }
    span.vertical.right {
      right: 0;
      transform: rotateY(180deg);
    }
    span.vertical.top {
      top: 0px;
    }
    span.vertical.bottom {
      bottom: 0px;
    }
    span.vertical:before {
      content: '';
      height: 100%;
      top: ${0}px;
      left: ${e}px;
    }
    span.vertical:after {
      content: '';
      height: calc(100% - ${e*2}px);
      top: ${e}px;
      left: ${e*2}px;
    }
  `}
`,Lg=["horizontal top","center","horizontal bottom","vertical top left","vertical top right","vertical bottom left","vertical bottom right"],ES=[[1,0,1,1,1,1,1],[0,0,0,0,1,0,1],[1,1,1,0,1,1,0],[1,1,1,0,1,0,1],[0,1,0,1,1,0,1],[1,1,1,1,0,0,1],[1,1,1,1,0,1,1],[1,0,0,0,1,0,1],[1,1,1,1,1,1,1],[1,1,1,1,1,0,1]];function zg({digit:e=0,pixelSize:t=2,...n}){let r=ES[Number(e)].map((o,i)=>o?`${Lg[i]} active`:Lg[i]);return Gd.default.createElement(bS,{pixelSize:t,...n},r.map((o,i)=>Gd.default.createElement("span",{className:o,key:i})))}var AS=k.div`
  ${te({style:"status"})}
  display: inline-flex;
  background: #000000;
`,CS={sm:1,md:2,lg:3,xl:4},Mg=(0,jr.forwardRef)(({value:e=0,minLength:t=3,size:n="md",...r},o)=>{let i=(0,jr.useMemo)(()=>e.toString().padStart(t,"0").split(""),[t,e]);return jr.default.createElement(AS,{ref:o,...r},i.map((s,l)=>jr.default.createElement(zg,{digit:s,pixelSize:CS[n],key:l})))});Mg.displayName="Counter";g();var q=D(L(),1);g();var et=D(L(),1);g();var ir=D(L(),1);var Fg=I`
  display: flex;
  align-items: center;
  width: ${({fullWidth:e})=>e?"100%":"auto"};
  min-height: ${ce.md};
`,_S=k(Ne).attrs({"data-testid":"variant-default"})`
  ${Fg}
  background: ${({$disabled:e,theme:t})=>e?t.material:t.canvas};
`,$S=k.div.attrs({"data-testid":"variant-flat"})`
  ${Ot()}
  ${Fg}
  position: relative;
`,Bg=I`
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  outline: none;
  border: none;
  background: none;
  font-size: 1rem;
  min-height: 27px;
  font-family: inherit;
  color: ${({theme:e})=>e.canvasText};
  ${({disabled:e,variant:t})=>t!=="flat"&&e&&Pe()}
`,TS=k.input`
  ${Bg}
  padding: 0 8px;
`,IS=k.textarea`
  ${Bg}
  padding: 8px;
  resize: none;
  ${({variant:e})=>Fr(e)}
`,ns=(0,ir.forwardRef)(({className:e,disabled:t=!1,fullWidth:n,onChange:r=mt,shadow:o=!0,style:i,variant:s="default",...l},a)=>{let u=s==="flat"?$S:_S,m=(0,ir.useMemo)(()=>{var f;return l.multiline?ir.default.createElement(IS,{disabled:t,onChange:t?void 0:r,readOnly:t,ref:a,variant:s,...l}):ir.default.createElement(TS,{disabled:t,onChange:t?void 0:r,readOnly:t,ref:a,type:(f=l.type)!==null&&f!==void 0?f:"text",variant:s,...l})},[t,r,l,a,s]);return ir.default.createElement(u,{className:e,fullWidth:n,$disabled:t,shadow:o,style:i},m)});ns.displayName="TextInput";var RS=k.div`
  display: inline-flex;
  align-items: center;
`,Yd=k(Br)`
  width: 30px;
  padding: 0;
  flex-shrink: 0;

  ${({variant:e})=>e==="flat"?I`
          height: calc(50% - 1px);
        `:I`
          height: 50%;
        `}
`,PS=k.div`
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  justify-content: space-between;

  ${({variant:e})=>e==="flat"?I`
          height: calc(${ce.md} - 4px);
        `:I`
          height: ${ce.md};
          margin-left: 2px;
        `}
`,Vg=k.span`
  width: 0px;
  height: 0px;
  display: inline-block;
  ${({invert:e})=>e?I`
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-bottom: 4px solid ${({theme:t})=>t.materialText};
        `:I`
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-top: 4px solid ${({theme:t})=>t.materialText};
        `}
  ${Yd}:disabled & {
    filter: drop-shadow(
      1px 1px 0px ${({theme:e})=>e.materialTextDisabledShadow}
    );
    ${({invert:e})=>e?I`
            border-bottom-color: ${({theme:t})=>t.materialTextDisabled};
          `:I`
            border-top-color: ${({theme:t})=>t.materialTextDisabled};
          `}
  }
`,rs=(0,et.forwardRef)(({className:e,defaultValue:t,disabled:n=!1,max:r,min:o,onChange:i,readOnly:s,step:l=1,style:a,value:u,variant:m="default",width:f,...h},y)=>{let[x,w]=it({defaultValue:t,onChange:i,readOnly:s,value:u}),A=(0,et.useCallback)(E=>{let b=parseFloat(E.target.value);w(b)},[w]),d=(0,et.useCallback)(E=>{let b=on(parseFloat(((x??0)+E).toFixed(2)),o??null,r??null);w(b),i?.(b)},[r,o,i,w,x]),c=(0,et.useCallback)(()=>{x!==void 0&&i?.(x)},[i,x]),p=(0,et.useCallback)(()=>{d(l)},[d,l]),v=(0,et.useCallback)(()=>{d(-l)},[d,l]),S=m==="flat"?"flat":"raised";return et.default.createElement(RS,{className:e,style:{...a,width:f!==void 0?ht(f):"auto"},...h},et.default.createElement(ns,{value:x,variant:m,onChange:A,disabled:n,type:"number",readOnly:s,ref:y,fullWidth:!0,onBlur:c}),et.default.createElement(PS,{variant:m},et.default.createElement(Yd,{"data-testid":"increment",variant:S,disabled:n||s,onClick:p},et.default.createElement(Vg,{invert:!0})),et.default.createElement(Yd,{"data-testid":"decrement",variant:S,disabled:n||s,onClick:v},et.default.createElement(Vg,null))))});rs.displayName="NumberInput";g();var xe=D(L(),1);g();var jg=D(L(),1);function NS(){let e="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",t="";for(let n=0;n<10;n+=1)t+=e[Math.floor(Math.random()*e.length)];return t}var qd=e=>(0,jg.useMemo)(()=>e??NS(),[e]);g();var Ug=I`
  box-sizing: border-box;
  padding-left: 4px;
  overflow: hidden;
  white-space: nowrap;
  user-select: none;
  line-height: 100%;
`,Hg=I`
  background: ${({theme:e})=>e.hoverBackground};
  color: ${({theme:e})=>e.canvasTextInvert};
`,os=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  width: 100%;
  &:focus {
    outline: none;
  }
`,Wg=k.div`
  ${Ug}
  padding-right: 8px;
  align-items: center;
  display: flex;
  height: calc(100% - 4px);
  width: calc(100% - 4px);
  margin: 0 2px;
  border: 2px solid transparent;
  ${os}:focus & {
    ${Hg}
    border: 2px dotted ${({theme:e})=>e.focusSecondary};
  }
`,Qg=I`
  height: ${ce.md};
  display: inline-block;
  color: ${({$disabled:e=!1,theme:t})=>e?Pe():t.canvasText};
  font-size: 1rem;
  cursor: ${({$disabled:e})=>e?"default":"pointer"};
`,Kg=k(Ne)`
  ${Qg}
  background: ${({$disabled:e=!1,theme:t})=>e?t.material:t.canvas};
  &:focus {
    outline: 0;
  }
`,Gg=k.div`
  ${Ot()}
  ${Qg}
  background: ${({$disabled:e=!1,theme:t})=>e?t.flatLight:t.canvas};
`,Yg=k.select`
  -moz-appearance: none;
  -webkit-appearance: none;
  display: block;
  width: 100%;
  height: 100%;
  color: inherit;
  font-size: 1rem;
  border: 0;
  margin: 0;
  background: none;
  -webkit-tap-highlight-color: transparent;
  border-radius: 0;
  padding-right: 30px;
  ${Ug}
  cursor: pointer;
  &:disabled {
    ${Pe()};
    background: ${({theme:e})=>e.material};
    cursor: default;
  }
`,Xd=k(rr).attrs(()=>({"aria-hidden":"true"}))`
  width: 30px;
  padding: 0;
  flex-shrink: 0;
  ${({variant:e="default"})=>e==="flat"?I`
          height: 100%;
          margin-right: 0;
        `:I`
          height: 100%;
        `}
  ${({native:e=!1,variant:t="default"})=>e&&(t==="flat"?`
      position: absolute;
      right: 0;
      height: 100%;
      `:`
    position: absolute;
    top: 2px;
    right: 2px;
    height: calc(100% - 4px);
    `)}
    pointer-events: ${({$disabled:e=!1,native:t=!1})=>e||t?"none":"auto"}
`,qg=k.span`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  display: inline-block;
  border-top: 6px solid
    ${({$disabled:e=!1,theme:t})=>e?t.materialTextDisabled:t.materialText};
  ${({$disabled:e=!1,theme:t})=>e&&`
    filter: drop-shadow(1px 1px 0px ${t.materialTextDisabledShadow});
    border-top-color: ${t.materialTextDisabled};
    `}
  ${Xd}:active & {
    margin-top: 2px;
  }
`,Xg=k.ul`
  box-sizing: border-box;

  font-size: 1rem;
  position: absolute;
  transform: translateY(100%);
  left: 0;
  background: ${({theme:e})=>e.canvas};
  padding: 2px;
  border-top: none;
  cursor: default;
  z-index: 1;
  cursor: pointer;
  box-shadow: ${qi};
  ${({variant:e="default"})=>e==="flat"?I`
          bottom: 2px;
          width: 100%;
          border: 2px solid ${({theme:t})=>t.flatDark};
        `:I`
          bottom: -2px;
          width: calc(100% - 2px);
          border: 2px solid ${({theme:t})=>t.borderDarkest};
        `}
  ${({variant:e="default"})=>Fr(e)}
`,Zg=k.li`
  box-sizing: border-box;

  width: 100%;
  padding-left: 8px;

  height: calc(${ce.md} - 4px);
  line-height: calc(${ce.md} - 4px);
  font-size: 1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${({theme:e})=>e.canvasText};
  &:focus {
    outline: 0;
  }
  ${({active:e})=>e?Hg:""}
  user-select: none;
`;g();var En=D(L(),1);var OS=[],xa=({className:e,defaultValue:t,disabled:n,native:r,onChange:o,options:i=OS,readOnly:s,style:l,value:a,variant:u,width:m})=>{var f;let h=(0,En.useMemo)(()=>i.filter(Boolean),[i]),[y,x]=it({defaultValue:t??((f=h?.[0])===null||f===void 0?void 0:f.value),onChange:o,readOnly:s,value:a}),w=!(n||s),A=(0,En.useMemo)(()=>({className:e,style:{...l,width:m}}),[e,l,m]),d=(0,En.useMemo)(()=>En.default.createElement(Xd,{as:"div","data-testid":"select-button",$disabled:n,native:r,tabIndex:-1,variant:u==="flat"?"flat":"raised"},En.default.createElement(qg,{"data-testid":"select-icon",$disabled:n})),[n,r,u]),c=(0,En.useMemo)(()=>u==="flat"?Gg:Kg,[u]);return(0,En.useMemo)(()=>({isEnabled:w,options:h,value:y,setValue:x,wrapperProps:A,DropdownButton:d,Wrapper:c}),[d,c,w,h,x,y,A])};g();var Y=D(L(),1);g();var Jg={ARROW_DOWN:"ArrowDown",ARROW_LEFT:"ArrowLeft",ARROW_RIGHT:"ArrowRight",ARROW_UP:"ArrowUp",END:"End",ENTER:"Enter",ESC:"Escape",HOME:"Home",SPACE:"Space",TAB:"Tab"};var DS=1e3,ey=({onBlur:e,onChange:t,onClose:n,onFocus:r,onKeyDown:o,onMouseDown:i,onOpen:s,open:l,options:a,readOnly:u,value:m,selectRef:f,setValue:h,wrapperRef:y})=>{let x=(0,Y.useRef)(null),w=(0,Y.useRef)([]),A=(0,Y.useRef)(0),d=(0,Y.useRef)(0),c=(0,Y.useRef)(),p=(0,Y.useRef)("search"),v=(0,Y.useRef)(""),S=(0,Y.useRef)(),[E,b]=it({defaultValue:!1,onChange:s,onChangePropName:"onOpen",readOnly:u,value:l,valuePropName:"open"}),C=(0,Y.useMemo)(()=>{let R=a.findIndex(F=>F.value===m);return A.current=on(R,0,null),a[R]},[a,m]),[N,O]=(0,Y.useState)(a[0]),B=(0,Y.useCallback)(R=>{let F=x.current,ee=w.current[R];if(!ee||!F){c.current=R;return}c.current=void 0;let me=F.clientHeight,de=F.scrollTop,Be=F.scrollTop+me,$e=ee.offsetTop,Et=ee.offsetHeight,un=ee.offsetTop+ee.offsetHeight;$e<de&&F.scrollTo(0,$e),un>Be&&F.scrollTo(0,$e-me+Et),ee.focus({preventScroll:!0})},[x]),Q=(0,Y.useCallback)((R,{scroll:F}={})=>{var ee;let me=a.length-1,de;switch(R){case"first":{de=0;break}case"last":{de=me;break}case"next":{de=on(d.current+1,0,me);break}case"previous":{de=on(d.current-1,0,me);break}case"selected":{de=on((ee=A.current)!==null&&ee!==void 0?ee:0,0,me);break}default:de=R}d.current=de,O(a[de]),F&&B(de)},[d,a,B]),ne=(0,Y.useCallback)(({fromEvent:R})=>{b(!0),Q("selected",{scroll:!0}),s?.({fromEvent:R})},[Q,s,b]),pe=(0,Y.useCallback)(()=>{p.current="search",v.current="",clearTimeout(S.current)},[]),ke=(0,Y.useCallback)(({focusSelect:R,fromEvent:F})=>{var ee;n?.({fromEvent:F}),b(!1),O(a[0]),pe(),c.current=void 0,R&&((ee=f.current)===null||ee===void 0||ee.focus())},[pe,n,a,f,b]),Qe=(0,Y.useCallback)(({fromEvent:R})=>{E?ke({focusSelect:!1,fromEvent:R}):ne({fromEvent:R})},[ke,ne,E]),Ke=(0,Y.useCallback)((R,{fromEvent:F})=>{A.current!==R&&(A.current=R,h(a[R].value),t?.(a[R],{fromEvent:F}))},[t,a,h]),K=(0,Y.useCallback)(({focusSelect:R,fromEvent:F})=>{Ke(d.current,{fromEvent:F}),ke({focusSelect:R,fromEvent:F})},[ke,Ke]),we=(0,Y.useCallback)((R,{fromEvent:F,select:ee})=>{var me;switch(p.current==="cycleFirstLetter"&&R!==v.current&&(p.current="search"),R===v.current?p.current="cycleFirstLetter":v.current+=R,p.current){case"search":{let de=a.findIndex(Be=>{var $e;return(($e=Be.label)===null||$e===void 0?void 0:$e.toLocaleUpperCase().indexOf(v.current))===0});de<0&&(de=a.findIndex(Be=>{var $e;return(($e=Be.label)===null||$e===void 0?void 0:$e.toLocaleUpperCase().indexOf(R))===0}),v.current=R),de>=0&&(ee?Ke(de,{fromEvent:F}):Q(de,{scroll:!0}));break}case"cycleFirstLetter":{let de=ee?(me=A.current)!==null&&me!==void 0?me:-1:d.current,Be=a.findIndex(($e,Et)=>{var un;return Et>de&&((un=$e.label)===null||un===void 0?void 0:un.toLocaleUpperCase().indexOf(R))===0});Be<0&&(Be=a.findIndex($e=>{var Et;return((Et=$e.label)===null||Et===void 0?void 0:Et.toLocaleUpperCase().indexOf(R))===0})),Be>=0&&(ee?Ke(Be,{fromEvent:F}):Q(Be,{scroll:!0}));break}}clearTimeout(S.current),S.current=setTimeout(()=>{p.current==="search"&&(v.current="")},DS)},[Q,a,Ke]),Fe=(0,Y.useCallback)(R=>{var F;R.button===0&&(R.preventDefault(),(F=f.current)===null||F===void 0||F.focus(),Qe({fromEvent:R}),i?.(R))},[i,f,Qe]),Le=(0,Y.useCallback)(R=>{K({focusSelect:!0,fromEvent:R})},[K]),_e=(0,Y.useCallback)(R=>{let{altKey:F,code:ee,ctrlKey:me,metaKey:de,shiftKey:Be}=R,{ARROW_DOWN:$e,ARROW_UP:Et,END:un,ENTER:vr,ESC:Rn,HOME:ru,SPACE:ou,TAB:Qo}=Jg,Yf=F||me||de||Be;if(!(ee===Qo&&(F||me||de)||ee!==Qo&&Yf))switch(ee){case $e:{if(R.preventDefault(),!E){ne({fromEvent:R});return}Q("next",{scroll:!0});break}case Et:{if(R.preventDefault(),!E){ne({fromEvent:R});return}Q("previous",{scroll:!0});break}case un:{if(R.preventDefault(),!E){ne({fromEvent:R});return}Q("last",{scroll:!0});break}case vr:{if(!E)return;R.preventDefault(),K({focusSelect:!0,fromEvent:R});break}case Rn:{if(!E)return;R.preventDefault(),ke({focusSelect:!0,fromEvent:R});break}case ru:{if(R.preventDefault(),!E){ne({fromEvent:R});return}Q("first",{scroll:!0});break}case ou:{R.preventDefault(),E?K({focusSelect:!0,fromEvent:R}):ne({fromEvent:R});break}case Qo:{if(!E)return;Be||R.preventDefault(),K({focusSelect:!Be,fromEvent:R});break}default:!Yf&&ee.match(/^Key/)&&(R.preventDefault(),R.stopPropagation(),we(ee.replace(/^Key/,""),{select:!E,fromEvent:R}))}},[Q,ke,E,ne,we,K]),j=(0,Y.useCallback)(R=>{_e(R),o?.(R)},[_e,o]),z=(0,Y.useCallback)(R=>{Q(R)},[Q]),J=(0,Y.useCallback)(R=>{E||(pe(),e?.(R))},[pe,e,E]),G=(0,Y.useCallback)(R=>{pe(),r?.(R)},[pe,r]),U=(0,Y.useCallback)(R=>{x.current=R,c.current!==void 0&&B(c.current)},[B]),re=(0,Y.useCallback)((R,F)=>{w.current[F]=R,c.current===F&&B(c.current)},[B]);return(0,Y.useEffect)(()=>{if(!E)return()=>{};let R=F=>{var ee;let me=F.target;!((ee=y.current)===null||ee===void 0)&&ee.contains(me)||(F.preventDefault(),ke({focusSelect:!1,fromEvent:F}))};return document.addEventListener("mousedown",R),()=>{document.removeEventListener("mousedown",R)}},[ke,E,y]),(0,Y.useMemo)(()=>({activeOption:N,handleActivateOptionIndex:z,handleBlur:J,handleButtonKeyDown:j,handleDropdownKeyDown:_e,handleFocus:G,handleMouseDown:Fe,handleOptionClick:Le,handleSetDropdownRef:U,handleSetOptionRef:re,open:E,selectedOption:C}),[N,z,J,j,G,_e,Fe,Le,U,re,E,C])};g();var An=D(L(),1);var Zd=(0,An.forwardRef)(({className:e,defaultValue:t,disabled:n,onChange:r,options:o,readOnly:i,style:s,value:l,variant:a,width:u,...m},f)=>{let{isEnabled:h,options:y,setValue:x,value:w,DropdownButton:A,Wrapper:d}=xa({defaultValue:t,disabled:n,native:!0,onChange:r,options:o,readOnly:i,value:l,variant:a}),c=(0,An.useCallback)(p=>{let v=y.find(S=>S.value===p.target.value);v&&(x(v.value),r?.(v,{fromEvent:p}))},[r,y,x]);return An.default.createElement(d,{className:e,style:{...s,width:u}},An.default.createElement(os,null,An.default.createElement(Yg,{...m,disabled:n,onChange:h?c:mt,ref:f,value:w},y.map((p,v)=>{var S;return An.default.createElement("option",{key:`${p.value}-${v}`,value:p.value},(S=p.label)!==null&&S!==void 0?S:p.value)})),A))});Zd.displayName="SelectNative";function LS({activateOptionIndex:e,active:t,index:n,onClick:r,option:o,selected:i,setRef:s}){let l=(0,xe.useCallback)(()=>{e(n)},[e,n]),a=(0,xe.useCallback)(m=>{s(m,n)},[n,s]),u=qd();return xe.default.createElement(Zg,{active:t,"aria-selected":i?"true":void 0,"data-value":o.value,id:u,onClick:r,onMouseEnter:l,ref:a,role:"option",tabIndex:0},o.label)}function zS({"aria-label":e,"aria-labelledby":t,className:n,defaultValue:r,disabled:o=!1,formatDisplay:i,inputProps:s,labelId:l,menuMaxHeight:a,name:u,onBlur:m,onChange:f,onClose:h,onFocus:y,onKeyDown:x,onMouseDown:w,onOpen:A,open:d,options:c,readOnly:p,shadow:v=!0,style:S,variant:E="default",value:b,width:C="auto",...N},O){let{isEnabled:B,options:Q,setValue:ne,value:pe,wrapperProps:ke,DropdownButton:Qe,Wrapper:Ke}=xa({className:n,defaultValue:r,disabled:o,native:!1,onChange:f,options:c,style:S,readOnly:p,value:b,variant:E,width:C}),K=(0,xe.useRef)(null),we=(0,xe.useRef)(null),Fe=(0,xe.useRef)(null),{activeOption:Le,handleActivateOptionIndex:_e,handleBlur:j,handleButtonKeyDown:z,handleDropdownKeyDown:J,handleFocus:G,handleMouseDown:U,handleOptionClick:re,handleSetDropdownRef:R,handleSetOptionRef:F,open:ee,selectedOption:me}=ey({onBlur:m,onChange:f,onClose:h,onFocus:y,onKeyDown:x,onMouseDown:w,onOpen:A,open:d,options:Q,value:pe,selectRef:we,setValue:ne,wrapperRef:Fe});(0,xe.useImperativeHandle)(O,()=>({focus:vr=>{var Rn;(Rn=we.current)===null||Rn===void 0||Rn.focus(vr)},node:K.current,value:String(pe)}),[pe]);let de=(0,xe.useMemo)(()=>me?typeof i=="function"?i(me):me.label:"",[i,me]),Be=B?1:void 0,$e=(0,xe.useMemo)(()=>a?{overflow:"auto",maxHeight:a}:void 0,[a]),Et=qd(),un=(0,xe.useMemo)(()=>Q.map((vr,Rn)=>{let ru=`${pe}-${Rn}`,ou=vr===Le,Qo=vr===me;return xe.default.createElement(LS,{activateOptionIndex:_e,active:ou,index:Rn,key:ru,onClick:re,option:vr,selected:Qo,setRef:F})}),[Le,_e,re,F,Q,me,pe]);return xe.default.createElement(Ke,{...ke,$disabled:o,ref:Fe,shadow:v,style:{...S,width:C}},xe.default.createElement("input",{name:u,ref:K,type:"hidden",value:String(pe),...s}),xe.default.createElement(os,{"aria-disabled":o,"aria-expanded":ee,"aria-haspopup":"listbox","aria-label":e,"aria-labelledby":t??l,"aria-owns":B&&ee?Et:void 0,onBlur:j,onFocus:G,onKeyDown:z,onMouseDown:B?U:w,ref:we,role:"button",tabIndex:Be,...N},xe.default.createElement(Wg,null,de),Qe),B&&ee&&xe.default.createElement(Xg,{id:Et,onKeyDown:J,ref:R,role:"listbox",style:$e,tabIndex:0,variant:E},un))}var wa=(0,xe.forwardRef)(zS);wa.displayName="Select";g();var Sa=D(L(),1);var MS=k.div`
  position: relative;
  display: flex;
  align-items: center;
  padding: ${e=>e.noPadding?"0":"4px"};
`,is=(0,Sa.forwardRef)(function({children:t,noPadding:n=!1,...r},o){return Sa.default.createElement(MS,{noPadding:n,ref:o,...r},t)});is.displayName="Toolbar";g();var ss=D(L(),1);g();var ka=D(L(),1);var FS=k.div`
  padding: 16px;
`,Ur=(0,ka.forwardRef)(function({children:t,...n},r){return ka.default.createElement(FS,{ref:r,...n},t)});Ur.displayName="WindowContent";g();var ba=D(L(),1);var BS=k.div`
  height: 33px;
  line-height: 33px;
  padding-left: 0.25rem;
  padding-right: 3px;
  font-weight: bold;
  border: 2px solid ${({theme:e})=>e.material};
  ${({active:e})=>e===!1?I`
          background: ${({theme:t})=>t.headerNotActiveBackground};
          color: ${({theme:t})=>t.headerNotActiveText};
        `:I`
          background: ${({theme:t})=>t.headerBackground};
          color: ${({theme:t})=>t.headerText};
        `}

  ${rr} {
    padding-left: 0;
    padding-right: 0;
    height: 27px;
    width: 31px;
  }
`,Hr=(0,ba.forwardRef)(function({active:t=!0,children:n,...r},o){return ba.default.createElement(BS,{active:t,ref:o,...r},n)});Hr.displayName="WindowHeader";var VS=k.div`
  position: relative;
  padding: 4px;
  font-size: 1rem;
  ${te({style:"window"})}
  ${Re()}
`,jS=k.span`
  ${({theme:e})=>I`
    display: inline-block;
    position: absolute;
    bottom: 10px;
    right: 10px;
    width: 25px;
    height: 25px;
    background-image: linear-gradient(
      135deg,
      ${e.borderLightest} 16.67%,
      ${e.material} 16.67%,
      ${e.material} 33.33%,
      ${e.borderDark} 33.33%,
      ${e.borderDark} 50%,
      ${e.borderLightest} 50%,
      ${e.borderLightest} 66.67%,
      ${e.material} 66.67%,
      ${e.material} 83.33%,
      ${e.borderDark} 83.33%,
      ${e.borderDark} 100%
    );
    background-size: 8.49px 8.49px;
    clip-path: polygon(100% 0px, 0px 100%, 100% 100%);
    cursor: nwse-resize;
  `}
`,Mo=(0,ss.forwardRef)(({children:e,resizable:t=!1,resizeRef:n,shadow:r=!0,...o},i)=>ss.default.createElement(VS,{ref:i,shadow:r,...o},e,t&&ss.default.createElement(jS,{"data-testid":"resizeHandle",ref:n})));Mo.displayName="Window";var US=k(es)`
  width: 234px;
  margin: 1rem 0;
  background: ${({theme:e})=>e.canvas};
`,HS=k.div`
  display: flex;
  background: ${({theme:e})=>e.materialDark};
  color: #dfe0e3;
`,WS=k.div`
  display: flex;
  flex-wrap: wrap;
`,Cn=k.div`
  text-align: center;
  height: 1.5em;
  line-height: 1.5em;
  width: 14.28%;
`,QS=k.span`
  cursor: pointer;

  background: ${({active:e,theme:t})=>e?t.hoverBackground:"transparent"};
  color: ${({active:e,theme:t})=>e?t.canvasTextInvert:t.canvasText};

  &:hover {
    border: 2px dashed
      ${({theme:e,active:t})=>t?"none":e.materialDark};
  }
`,KS=[{value:0,label:"January"},{value:1,label:"February"},{value:2,label:"March"},{value:3,label:"April"},{value:4,label:"May"},{value:5,label:"June"},{value:6,label:"July"},{value:7,label:"August"},{value:8,label:"September"},{value:9,label:"October"},{value:10,label:"November"},{value:11,label:"December"}];function GS(e,t){return new Date(e,t+1,0).getDate()}function YS(e,t,n){return new Date(e,t,n).getDay()}function qS(e){let t=new Date(Date.parse(e)),n=t.getUTCDate(),r=t.getUTCMonth(),o=t.getUTCFullYear();return{day:n,month:r,year:o}}var ty=(0,q.forwardRef)(({className:e,date:t=new Date().toISOString(),onAccept:n,onCancel:r,shadow:o=!0},i)=>{let[s,l]=(0,q.useState)(()=>qS(t)),{year:a,month:u,day:m}=s,f=(0,q.useCallback)(({value:A})=>{l(d=>({...d,month:A}))},[]),h=(0,q.useCallback)(A=>{l(d=>({...d,year:A}))},[]),y=(0,q.useCallback)(A=>{l(d=>({...d,day:A}))},[]),x=(0,q.useCallback)(()=>{let A=[s.year,s.month+1,s.day].map(d=>String(d).padStart(2,"0")).join("-");n?.(A)},[s.day,s.month,s.year,n]),w=(0,q.useMemo)(()=>{let A=Array.from({length:42}),d=YS(a,u,1),c=m,p=GS(a,u);return c=c<p?c:p,A.forEach((v,S)=>{if(S>=d&&S<p+d){let E=S-d+1;A[S]=q.default.createElement(Cn,{key:S,onClick:()=>{y(E)}},q.default.createElement(QS,{active:E===c},E))}else A[S]=q.default.createElement(Cn,{key:S})}),A},[m,y,u,a]);return q.default.createElement(Mo,{className:e,ref:i,shadow:o,style:{margin:20}},q.default.createElement(Hr,null,q.default.createElement("span",{role:"img","aria-label":"\u{1F4C6}"},"\u{1F4C6}"),"Date"),q.default.createElement(Ur,null,q.default.createElement(is,{noPadding:!0,style:{justifyContent:"space-between"}},q.default.createElement(wa,{options:KS,value:u,onChange:f,width:128,menuMaxHeight:200}),q.default.createElement(rs,{value:a,onChange:h,width:100})),q.default.createElement(US,null,q.default.createElement(HS,null,q.default.createElement(Cn,null,"S"),q.default.createElement(Cn,null,"M"),q.default.createElement(Cn,null,"T"),q.default.createElement(Cn,null,"W"),q.default.createElement(Cn,null,"T"),q.default.createElement(Cn,null,"F"),q.default.createElement(Cn,null,"S")),q.default.createElement(WS,null,w)),q.default.createElement(is,{noPadding:!0,style:{justifyContent:"space-between"}},q.default.createElement(Br,{fullWidth:!0,onClick:r,disabled:!r},"Cancel"),q.default.createElement(Br,{fullWidth:!0,onClick:n?x:void 0,disabled:!n},"OK"))))});ty.displayName="DatePicker";g();var Ea=D(L(),1);var XS=e=>{switch(e){case"status":case"well":return I`
        ${te({style:"status"})}
      `;case"window":case"outside":return I`
        ${te({style:"window"})}
      `;case"field":return I`
        ${te({style:"field"})}
      `;default:return I`
        ${te()}
      `}},ZS=k.div`
  position: relative;
  font-size: 1rem;
  ${({variant:e})=>XS(e)}
  ${({variant:e})=>Re(e==="field"?{background:"canvas",color:"canvasText"}:void 0)}
`,Jd=(0,Ea.forwardRef)(({children:e,shadow:t=!1,variant:n="window",...r},o)=>Ea.default.createElement(ZS,{ref:o,shadow:t,variant:n,...r},e));Jd.displayName="Frame";g();var ls=D(L(),1);var JS=k.fieldset`
  position: relative;
  border: 2px solid
    ${({theme:e,variant:t})=>t==="flat"?e.flatDark:e.borderLightest};
  padding: 16px;
  margin-top: 8px;
  font-size: 1rem;
  color: ${({theme:e})=>e.materialText};
  ${({variant:e})=>e!=="flat"&&I`
      box-shadow: -1px -1px 0 1px ${({theme:t})=>t.borderDark},
        inset -1px -1px 0 1px ${({theme:t})=>t.borderDark};
    `}
  ${e=>e.$disabled&&Pe()}
`,ek=k.legend`
  display: flex;
  position: absolute;
  top: 0;
  left: 8px;
  transform: translateY(calc(-50% - 2px));
  padding: 0 8px;

  font-size: 1rem;
  background: ${({theme:e,variant:t})=>t==="flat"?e.canvas:e.material};
`,ef=(0,ls.forwardRef)(({label:e,disabled:t=!1,variant:n="default",children:r,...o},i)=>ls.default.createElement(JS,{"aria-disabled":t,$disabled:t,variant:n,ref:i,...o},e&&ls.default.createElement(ek,{variant:n},e),r));ef.displayName="GroupBox";g();var tf=k.div`
  ${({theme:e,size:t="100%"})=>`
  display: inline-block;
  box-sizing: border-box;
  height: ${ht(t)};
  width: 5px;
  border-top: 2px solid ${e.borderLightest};
  border-left: 2px solid ${e.borderLightest};
  border-bottom: 2px solid ${e.borderDark};
  border-right: 2px solid ${e.borderDark};
  background: ${e.material};
`}
`;tf.displayName="Handle";g();var as=D(L(),1);g();var ny="url('data:image/gif;base64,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')";var tk=k.div`
  display: inline-block;
  height: ${({size:e})=>ht(e)};
  width: ${({size:e})=>ht(e)};
`,nk=k.span`
  display: block;
  background: ${ny};
  background-size: cover;
  width: 100%;
  height: 100%;
`,ry=(0,as.forwardRef)(({size:e=30,...t},n)=>as.default.createElement(tk,{size:e,ref:n,...t},as.default.createElement(nk,null)));ry.displayName="Hourglass";g();var sr=D(L(),1);var rk=k.div`
  position: relative;
  display: inline-block;
  padding-bottom: 26px;
`,ok=k.div`
  position: relative;
`,ik=k.div`
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  width: 195px;
  height: 155px;
  padding: 12px;
  background: ${({theme:e})=>e.material};
  border-top: 4px solid ${({theme:e})=>e.borderLightest};
  border-left: 4px solid ${({theme:e})=>e.borderLightest};
  border-bottom: 4px solid ${({theme:e})=>e.borderDark};
  border-right: 4px solid ${({theme:e})=>e.borderDark};

  outline: 1px dotted ${({theme:e})=>e.material};
  outline-offset: -3px;
  &:before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    outline: 1px dotted ${({theme:e})=>e.material};
  }
  box-shadow: 1px 1px 0 1px ${({theme:e})=>e.borderDarkest};

  &:after {
    content: '';
    display: inline-block;
    position: absolute;
    bottom: 4px;
    right: 12px;
    width: 10px;
    border-top: 2px solid #4d9046;
    border-bottom: 2px solid #07ff00;
  }
`,sk=k(Ne).attrs(()=>({"data-testid":"background"}))`
  width: 100%;
  height: 100%;
`,lk=k.div`
  box-sizing: border-box;
  position: absolute;
  top: calc(100% + 2px);
  left: 50%;
  transform: translateX(-50%);
  height: 10px;
  width: 50%;
  background: ${({theme:e})=>e.material};
  border-left: 2px solid ${({theme:e})=>e.borderLightest};
  border-bottom: 2px solid ${({theme:e})=>e.borderDarkest};
  border-right: 2px solid ${({theme:e})=>e.borderDarkest};
  box-shadow: inset 0px 0px 0px 2px ${({theme:e})=>e.borderDark};

  &:before {
    content: '';
    position: absolute;
    top: calc(100% + 2px);
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 8px;
    background: ${({theme:e})=>e.material};
    border-left: 2px solid ${({theme:e})=>e.borderLightest};
    border-right: 2px solid ${({theme:e})=>e.borderDarkest};
    box-shadow: inset 0px 0px 0px 2px ${({theme:e})=>e.borderDark};
  }
  &:after {
    content: '';
    position: absolute;
    top: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    width: 150%;
    height: 4px;
    background: ${({theme:e})=>e.material};
    border: 2px solid ${({theme:e})=>e.borderDark};
    border-bottom: none;
    box-shadow: inset 1px 1px 0px 1px ${({theme:e})=>e.borderLightest},
      1px 1px 0 1px ${({theme:e})=>e.borderDarkest};
  }
`,nf=(0,sr.forwardRef)(({backgroundStyles:e,children:t,...n},r)=>sr.default.createElement(rk,{ref:r,...n},sr.default.createElement(ok,null,sr.default.createElement(ik,null,sr.default.createElement(sk,{style:e},t)),sr.default.createElement(lk,null))));nf.displayName="Monitor";g();var Oe=D(L(),1);var ak=k.div`
  display: inline-block;
  height: ${ce.md};
  width: 100%;
`,uk=k(Ne)`
  width: 100%;
  height: 100%;
  position: relative;
  text-align: center;
  padding: 0;
  overflow: hidden;
  &:before {
    z-index: 1;
  }
`,oy=I`
  width: calc(100% - 4px);
  height: calc(100% - 4px);

  display: flex;
  align-items: center;
  justify-content: space-around;
`,ck=k.div`
  position: relative;
  top: 4px;
  ${oy}
  background: ${({theme:e})=>e.canvas};
  color: #000;
  margin-left: 2px;
  margin-top: -2px;
  color: ${({theme:e})=>e.materialText};
`,dk=k.div`
  position: absolute;
  top: 2px;
  left: 2px;
  ${oy}
  color: ${({theme:e})=>e.materialTextInvert};
  background: ${({theme:e})=>e.progress};
  clip-path: polygon(
    0 0,
    ${({value:e=0})=>e}% 0,
    ${({value:e=0})=>e}% 100%,
    0 100%
  );
  transition: 0.4s linear clip-path;
`,fk=k.div`
  width: calc(100% - 6px);
  height: calc(100% - 8px);
  position: absolute;
  left: 3px;
  top: 4px;
  box-sizing: border-box;
  display: inline-flex;
`,iy=17,pk=k.span`
  display: inline-block;
  width: ${iy}px;
  box-sizing: border-box;
  height: 100%;
  background: ${({theme:e})=>e.progress};
  border-color: ${({theme:e})=>e.material};
  border-width: 0px 1px;
  border-style: solid;
`,rf=(0,Oe.forwardRef)(({hideValue:e=!1,shadow:t=!0,value:n,variant:r="default",...o},i)=>{let s=e?null:`${n}%`,l=(0,Oe.useRef)(null),[a,u]=(0,Oe.useState)([]),m=(0,Oe.useCallback)(()=>{if(!l.current||n===void 0)return;let f=l.current.getBoundingClientRect().width,h=Math.round(n/100*f/iy);u(Array.from({length:h}))},[n]);return(0,Oe.useEffect)(()=>(m(),window.addEventListener("resize",m),()=>window.removeEventListener("resize",m)),[m]),Oe.default.createElement(ak,{"aria-valuenow":n!==void 0?Math.round(n):void 0,ref:i,role:"progressbar",variant:r,...o},Oe.default.createElement(uk,{variant:r,shadow:t},r==="default"?Oe.default.createElement(Oe.default.Fragment,null,Oe.default.createElement(ck,{"data-testid":"defaultProgress1"},s),Oe.default.createElement(dk,{"data-testid":"defaultProgress2",value:n},s)):Oe.default.createElement(fk,{ref:l,"data-testid":"tileProgress"},a.map((f,h)=>Oe.default.createElement(pk,{key:h})))))});rf.displayName="ProgressBar";g();var lr=D(L(),1);var sy=I`
  width: ${Dt}px;
  height: ${Dt}px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-right: 0.5rem;
`,mk=k(Ne)`
  ${sy}
  background: ${({$disabled:e,theme:t})=>e?t.material:t.canvas};

  &:before {
    content: '';
    position: absolute;
    left: 0px;
    top: 0px;
    width: calc(100% - 4px);
    height: calc(100% - 4px);
    border-radius: 50%;
    box-shadow: none;
  }
`,hk=k.div`
  ${Ot()}
  ${sy}
  outline: none;
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
  &:before {
    content: '';
    display: inline-block;
    position: absolute;
    top: 0;
    left: 0;
    width: calc(100% - 4px);
    height: calc(100% - 4px);
    border: 2px solid ${({theme:e})=>e.flatDark};
    border-radius: 50%;
  }
`,gk=k.span.attrs(()=>({"data-testid":"checkmarkIcon"}))`
  position: absolute;
  content: '';
  display: inline-block;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: ${e=>e.$disabled?e.theme.checkmarkDisabled:e.theme.checkmark};
`,yk={flat:hk,default:mk},ly=(0,lr.forwardRef)(({checked:e,className:t="",disabled:n=!1,label:r="",onChange:o,style:i={},variant:s="default",...l},a)=>{let u=yk[s];return lr.default.createElement(Lo,{$disabled:n,className:t,style:i},lr.default.createElement(u,{$disabled:n,role:"presentation"},e&&lr.default.createElement(gk,{$disabled:n,variant:s})),lr.default.createElement(Do,{disabled:n,onChange:n?void 0:o,readOnly:n,type:"radio",checked:e,ref:a,...l}),r&&lr.default.createElement(zo,null,r))});ly.displayName="Radio";g();var Ee=D(L(),1);g();var ar=D(L(),1),vk=typeof window<"u"?ar.useLayoutEffect:ar.useEffect;function ur(e){let t=ar.useRef(e);return vk(()=>{t.current=e}),ar.useCallback((...n)=>(0,t.current)(...n),[])}g();var uy=D(L(),1);function ay(e,t){typeof e=="function"?e(t):e&&(e.current=t)}function of(e,t){return(0,uy.useMemo)(()=>e==null&&t==null?null:n=>{ay(e,n),ay(t,n)},[e,t])}g();var dy=D(L(),1),fy=D(Zl(),1),Aa=!0,lf=!1,cy,xk={text:!0,search:!0,url:!0,tel:!0,email:!0,password:!0,number:!0,date:!0,month:!0,week:!0,time:!0,datetime:!0,"datetime-local":!0};function wk(e){if("type"in e){let{type:t,tagName:n}=e;if(n==="INPUT"&&xk[t]&&!e.readOnly||n==="TEXTAREA"&&!e.readOnly)return!0}return!!("isContentEditable"in e&&e.isContentEditable)}function Sk(e){e.metaKey||e.altKey||e.ctrlKey||(Aa=!0)}function sf(){Aa=!1}function kk(){this.visibilityState==="hidden"&&lf&&(Aa=!0)}function bk(e){e.addEventListener("keydown",Sk,!0),e.addEventListener("mousedown",sf,!0),e.addEventListener("pointerdown",sf,!0),e.addEventListener("touchstart",sf,!0),e.addEventListener("visibilitychange",kk,!0)}function Ek(e){let{target:t}=e;try{return t.matches(":focus-visible")}catch{}return Aa||wk(t)}function Ak(){lf=!0,window.clearTimeout(cy),cy=window.setTimeout(()=>{lf=!1},100)}function py(){let e=(0,dy.useCallback)(t=>{let n=(0,fy.findDOMNode)(t);n!=null&&bk(n.ownerDocument)},[]);return{isFocusVisible:Ek,onBlurVisible:Ak,ref:e}}function Ck(e,t,n){return(n-t)*e+t}function Ca(e,t){if(t!==void 0&&"changedTouches"in e){for(let n=0;n<e.changedTouches.length;n+=1){let r=e.changedTouches[n];if(r.identifier===t)return{x:r.clientX,y:r.clientY}}return!1}return"clientX"in e?{x:e.clientX,y:e.clientY}:!1}function _a(e){return e&&e.ownerDocument||document}function _k(e,t){var n;let{index:r}=(n=e.reduce((o,i,s)=>{let l=Math.abs(t-i);return o===null||l<o.distance||l===o.distance?{distance:l,index:s}:o},null))!==null&&n!==void 0?n:{};return r??-1}var $k=k.div`
  display: inline-block;
  position: relative;
  touch-action: none;
  &:before {
    content: '';
    display: inline-block;
    position: absolute;
    top: -2px;
    left: -15px;
    width: calc(100% + 30px);
    height: ${({hasMarks:e})=>e?"41px":"39px"};
    ${({isFocused:e,theme:t})=>e&&`
        outline: 2px dotted ${t.materialText};
        `}
  }

  ${({orientation:e,size:t})=>e==="vertical"?I`
          height: ${t};
          margin-right: 1.5rem;
          &:before {
            left: -6px;
            top: -15px;
            height: calc(100% + 30px);
            width: ${({hasMarks:n})=>n?"41px":"39px"};
          }
        `:I`
          width: ${t};
          margin-bottom: 1.5rem;
          &:before {
            top: -2px;
            left: -15px;
            width: calc(100% + 30px);
            height: ${({hasMarks:n})=>n?"41px":"39px"};
          }
        `}

  pointer-events: ${({$disabled:e})=>e?"none":"auto"};
`,my=()=>I`
  position: absolute;
  ${({orientation:e})=>e==="vertical"?I`
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          height: 100%;
          width: 8px;
        `:I`
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          height: 8px;
          width: 100%;
        `}
`,Tk=k(Ne)`
  ${my()}
`,Ik=k(Ne)`
  ${my()}

  border-left-color: ${({theme:e})=>e.flatLight};
  border-top-color: ${({theme:e})=>e.flatLight};
  border-right-color: ${({theme:e})=>e.canvas};
  border-bottom-color: ${({theme:e})=>e.canvas};
  &:before {
    border-left-color: ${({theme:e})=>e.flatDark};
    border-top-color: ${({theme:e})=>e.flatDark};
    border-right-color: ${({theme:e})=>e.flatLight};
    border-bottom-color: ${({theme:e})=>e.flatLight};
  }
`,Rk=k.span`
  position: relative;
  ${({orientation:e})=>e==="vertical"?I`
          width: 32px;
          height: 18px;
          right: 2px;
          transform: translateY(-50%);
        `:I`
          height: 32px;
          width: 18px;
          top: 2px;
          transform: translateX(-50%);
        `}
  ${({variant:e})=>e==="flat"?I`
          ${Ot()}
          outline: 2px solid ${({theme:t})=>t.flatDark};
          background: ${({theme:t})=>t.flatLight};
        `:I`
          ${Re()}
          ${te()}
          &:focus {
            outline: none;
          }
        `}
    ${({$disabled:e,theme:t})=>e&&bn({mainColor:t.material,secondaryColor:t.borderLightest})}
`,Fo=6,Pk=k.span`
  display: inline-block;
  position: absolute;

  ${({orientation:e})=>e==="vertical"?I`
          right: ${-Fo-2}px;
          bottom: 0px;
          transform: translateY(1px);
          width: ${Fo}px;
          border-bottom: 2px solid ${({theme:t})=>t.materialText};
        `:I`
          bottom: ${-Fo}px;
          height: ${Fo}px;
          transform: translateX(-1px);
          border-left: 1px solid ${({theme:t})=>t.materialText};
          border-right: 1px solid ${({theme:t})=>t.materialText};
        `}

  color:  ${({theme:e})=>e.materialText};
  ${({$disabled:e,theme:t})=>e&&I`
      ${Pe()}
      box-shadow: 1px 1px 0px ${t.materialTextDisabledShadow};
      border-color: ${t.materialTextDisabled};
    `}
`,Nk=k.div`
  position: absolute;
  bottom: 0;
  left: 0;
  line-height: 1;
  font-size: 0.875rem;

  ${({orientation:e})=>e==="vertical"?I`
          transform: translate(${Fo+2}px, ${Fo+1}px);
        `:I`
          transform: translate(-0.5ch, calc(100% + 2px));
        `}
`,hy=(0,Ee.forwardRef)(({defaultValue:e,disabled:t=!1,marks:n=!1,max:r=100,min:o=0,name:i,onChange:s,onChangeCommitted:l,onMouseDown:a,orientation:u="horizontal",size:m="100%",step:f=1,value:h,variant:y="default",...x},w)=>{let A=y==="flat"?Ik:Tk,d=u==="vertical",[c=o,p]=it({defaultValue:e,onChange:s??l,value:h}),{isFocusVisible:v,onBlurVisible:S,ref:E}=py(),[b,C]=(0,Ee.useState)(!1),N=(0,Ee.useRef)(),O=(0,Ee.useRef)(null),B=of(E,N),Q=of(w,B),ne=ur(j=>{v(j)&&C(!0)}),pe=ur(()=>{b!==!1&&(C(!1),S())}),ke=(0,Ee.useRef)(),Qe=(0,Ee.useMemo)(()=>n===!0&&Number.isFinite(f)?[...Array(Math.round((r-o)/f)+1)].map((j,z)=>({label:void 0,value:o+f*z})):Array.isArray(n)?n:[],[n,r,o,f]),Ke=ur(j=>{let z=(r-o)/10,J=Qe.map(re=>re.value),G=J.indexOf(c),U=0;switch(j.key){case"Home":U=o;break;case"End":U=r;break;case"PageUp":f&&(U=c+z);break;case"PageDown":f&&(U=c-z);break;case"ArrowRight":case"ArrowUp":f?U=c+f:U=J[G+1]||J[J.length-1];break;case"ArrowLeft":case"ArrowDown":f?U=c-f:U=J[G-1]||J[0];break;default:return}j.preventDefault(),f&&(U=Wd(U,f,o)),U=on(U,o,r),p(U),C(!0),s?.(U),l?.(U)}),K=(0,Ee.useCallback)(j=>{if(!N.current)return 0;let z=N.current.getBoundingClientRect(),J;d?J=(z.bottom-j.y)/z.height:J=(j.x-z.left)/z.width;let G;if(G=Ck(J,o,r),f)G=Wd(G,f,o);else{let U=Qe.map(R=>R.value),re=_k(U,G);G=U[re]}return G=on(G,o,r),G},[Qe,r,o,f,d]),we=ur(j=>{var z;let J=Ca(j,ke.current);if(!J)return;let G=K(J);(z=O.current)===null||z===void 0||z.focus(),p(G),C(!0),s?.(G)}),Fe=ur(j=>{let z=Ca(j,ke.current);if(!z)return;let J=K(z);l?.(J),ke.current=void 0;let G=_a(N.current);G.removeEventListener("mousemove",we),G.removeEventListener("mouseup",Fe),G.removeEventListener("touchmove",we),G.removeEventListener("touchend",Fe)}),Le=ur(j=>{var z;a?.(j),j.preventDefault(),(z=O.current)===null||z===void 0||z.focus(),C(!0);let J=Ca(j,ke.current);if(J){let U=K(J);p(U),s?.(U)}let G=_a(N.current);G.addEventListener("mousemove",we),G.addEventListener("mouseup",Fe)}),_e=ur(j=>{var z;j.preventDefault();let J=j.changedTouches[0];J!=null&&(ke.current=J.identifier),(z=O.current)===null||z===void 0||z.focus(),C(!0);let G=Ca(j,ke.current);if(G){let re=K(G);p(re),s?.(re)}let U=_a(N.current);U.addEventListener("touchmove",we),U.addEventListener("touchend",Fe)});return(0,Ee.useEffect)(()=>{let{current:j}=N;j?.addEventListener("touchstart",_e);let z=_a(j);return()=>{j?.removeEventListener("touchstart",_e),z.removeEventListener("mousemove",we),z.removeEventListener("mouseup",Fe),z.removeEventListener("touchmove",we),z.removeEventListener("touchend",Fe)}},[Fe,we,_e]),Ee.default.createElement($k,{$disabled:t,hasMarks:!!Qe.length,isFocused:b,onMouseDown:Le,orientation:u,ref:Q,size:ht(m),...x},Ee.default.createElement("input",{disabled:t,name:i,type:"hidden",value:c??0}),Qe&&Qe.map(j=>Ee.default.createElement(Pk,{$disabled:t,"data-testid":"tick",key:j.value/(r-o)*100,orientation:u,style:{[d?"bottom":"left"]:`${(j.value-o)/(r-o)*100}%`}},j.label&&Ee.default.createElement(Nk,{"aria-hidden":!0,"data-testid":"mark",orientation:u},j.label))),Ee.default.createElement(A,{orientation:u,variant:y}),Ee.default.createElement(Rk,{$disabled:t,"aria-disabled":t?!0:void 0,"aria-orientation":u,"aria-valuemax":r,"aria-valuemin":o,"aria-valuenow":c,onBlur:pe,onFocus:ne,onKeyDown:Ke,orientation:u,ref:O,role:"slider",style:{[d?"bottom":"left"]:`${(d?-100:0)+100*(c-o)/(r-o)}%`},tabIndex:t?void 0:0,variant:y}))});hy.displayName="Slider";g();var cs=D(L(),1);g();var $a=D(L(),1);var Ok=k.tbody`
  background: ${({theme:e})=>e.canvas};
  display: table-row-group;
  box-shadow: ${Xi};
  overflow-y: auto;
`,af=(0,$a.forwardRef)(function({children:t,...n},r){return $a.default.createElement(Ok,{ref:r,...n},t)});af.displayName="TableBody";g();var Ta=D(L(),1);var Dk=k.td`
  padding: 0 8px;
`,uf=(0,Ta.forwardRef)(function({children:t,...n},r){return Ta.default.createElement(Dk,{ref:r,...n},t)});uf.displayName="TableDataCell";g();var Ia=D(L(),1);var Lk=k.thead`
  display: table-header-group;
`,cf=(0,Ia.forwardRef)(function({children:t,...n},r){return Ia.default.createElement(Lk,{ref:r,...n},t)});cf.displayName="TableHead";g();var us=D(L(),1);var zk=k.th`
  position: relative;
  padding: 0 8px;
  display: table-cell;
  vertical-align: inherit;
  background: ${({theme:e})=>e.material};
  cursor: default;
  user-select: none;
  &:before {
    box-sizing: border-box;
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    ${te()}

    border-left: none;
    border-top: none;
  }
  ${({$disabled:e})=>!e&&I`
      &:active {
        &:before {
          ${te({invert:!0,style:"window"})}
          border-left: none;
          border-top: none;
          padding-top: 2px;
        }

        & > div {
          position: relative;
          top: 2px;
        }
      }
    `}

  color: ${({theme:e})=>e.materialText};
  ${({$disabled:e})=>e&&Pe()}
  &:hover {
    color: ${({theme:e})=>e.materialText};
    ${({$disabled:e})=>e&&Pe()}
  }
`,df=(0,us.forwardRef)(function({disabled:t=!1,children:n,onClick:r,onTouchStart:o=mt,sort:i,...s},l){let a=i==="asc"?"ascending":i==="desc"?"descending":void 0;return us.default.createElement(zk,{$disabled:t,"aria-disabled":t,"aria-sort":a,onClick:t?void 0:r,onTouchStart:t?void 0:o,ref:l,...s},us.default.createElement("div",null,n))});df.displayName="TableHeadCell";g();var Ra=D(L(),1);var Mk=k.tr`
  color: inherit;
  display: table-row;
  height: calc(${ce.md} - 2px);
  line-height: calc(${ce.md} - 2px);
  vertical-align: middle;
  outline: none;

  color: ${({theme:e})=>e.canvasText};
  &:hover {
    background: ${({theme:e})=>e.hoverBackground};
    color: ${({theme:e})=>e.canvasTextInvert};
  }
`,ff=(0,Ra.forwardRef)(function({children:t,...n},r){return Ra.default.createElement(Mk,{ref:r,...n},t)});ff.displayName="TableRow";var Fk=k.table`
  display: table;
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
  font-size: 1rem;
`,Bk=k(Ne)`
  &:before {
    box-shadow: none;
  }
`,gy=(0,cs.forwardRef)(({children:e,...t},n)=>cs.default.createElement(Bk,null,cs.default.createElement(Fk,{ref:n,...t},e)));gy.displayName="Table";g();var ln=D(L(),1);g();var Pa=D(L(),1);var Vk=k.button`
  ${Re()}
  ${te()}
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  height: ${ce.md};
  line-height: ${ce.md};
  padding: 0 8px;
  border-bottom: none;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
  margin: 0 0 -2px 0;
  cursor: default;
  color: ${({theme:e})=>e.materialText};
  user-select: none;
  font-family: inherit;
  &:focus:after,
  &:active:after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    ${rn}
    outline-offset: -6px;
  }
  ${e=>e.selected&&`
    z-index: 1;
    height: calc(${ce.md} + 4px);
    top: -4px;
    margin-bottom: -6px;
    padding: 0 16px;
    margin-left: -8px;
    &:not(:last-child) {
      margin-right: -8px;
    }
  `}
  &:before {
    content: '';
    position: absolute;
    width: calc(100% - 4px);
    height: 6px;
    background: ${({theme:e})=>e.material};
    bottom: -4px;
    left: 2px;
  }
`,pf=(0,Pa.forwardRef)(({value:e,onClick:t,selected:n=!1,children:r,...o},i)=>Pa.default.createElement(Vk,{"aria-selected":n,selected:n,onClick:s=>t?.(e,s),ref:i,role:"tab",...o},r));pf.displayName="Tab";g();var Na=D(L(),1);var jk=k.div`
  ${Re()}
  ${te()}
  position: relative;
  display: block;
  height: 100%;
  padding: 16px;
  font-size: 1rem;
`,mf=(0,Na.forwardRef)(({children:e,...t},n)=>Na.default.createElement(jk,{ref:n,...t},e));mf.displayName="TabBody";var Uk=k.div`
  position: relative;
  ${({isMultiRow:e,theme:t})=>e&&`
  button {
    flex-grow: 1;
  }
  button:last-child:before {
    border-right: 2px solid ${t.borderDark};
  }
  `}
`,Hk=k.div.attrs(()=>({"data-testid":"tab-row"}))`
  position: relative;
  display: flex;
  flex-wrap: no-wrap;
  text-align: left;
  left: 8px;
  width: calc(100% - 8px);

  &:not(:first-child):before {
    content: '';
    position: absolute;
    right: 0;
    left: 0;
    height: 100%;
    border-right: 2px solid ${({theme:e})=>e.borderDarkest};
    border-left: 2px solid ${({theme:e})=>e.borderLightest};
  }
`;function Wk(e,t){let n=[];for(let r=t;r>0;r-=1)n.push(e.splice(0,Math.ceil(e.length/r)));return n}var yy=(0,ln.forwardRef)(({value:e,onChange:t=mt,children:n,rows:r=1,...o},i)=>{let s=(0,ln.useMemo)(()=>{var l;let a=(l=ln.default.Children.map(n,f=>{if(!ln.default.isValidElement(f))return null;let h={selected:f.props.value===e,onClick:t};return ln.default.cloneElement(f,h)}))!==null&&l!==void 0?l:[],u=Wk(a,r).map((f,h)=>({key:h,tabs:f})),m=u.findIndex(f=>f.tabs.some(h=>h.props.selected));return u.push(u.splice(m,1)[0]),u},[n,t,r,e]);return ln.default.createElement(Uk,{...o,isMultiRow:r>1,role:"tablist",ref:i},s.map(l=>ln.default.createElement(Hk,{key:l.key},l.tabs)))});yy.displayName="Tabs";g();var _n=D(L(),1);g();var Qk=["blur","focus"],Kk=["click","contextmenu","doubleclick","drag","dragend","dragenter","dragexit","dragleave","dragover","dragstart","drop","mousedown","mouseenter","mouseleave","mousemove","mouseout","mouseover","mouseup"];function hf(e){return"nativeEvent"in e&&Qk.includes(e.type)}function gf(e){return"nativeEvent"in e&&Kk.includes(e.type)}var Gk={top:`top: -4px;
        left: 50%;
        transform: translate(-50%, -100%);`,bottom:`bottom: -4px;
           left: 50%;
           transform: translate(-50%, 100%);`,left:`left: -4px;
         top: 50%;
         transform: translate(-100%, -50%);`,right:`right: -4px;
          top: 50%;
          transform: translate(100%, -50%);`},Yk=k.span`
  position: absolute;

  z-index: 1;
  display: ${e=>e.show?"block":"none"};
  padding: 4px;
  border: 2px solid ${({theme:e})=>e.borderDarkest};
  background: ${({theme:e})=>e.tooltip};
  box-shadow: ${qi};
  text-align: center;
  font-size: 1rem;
  ${e=>Gk[e.position]}
`,qk=k.div`
  position: relative;
  display: inline-block;
  white-space: nowrap;
`,vy=(0,_n.forwardRef)(({className:e,children:t,disableFocusListener:n=!1,disableMouseListener:r=!1,enterDelay:o=1e3,leaveDelay:i=0,onBlur:s,onClose:l,onFocus:a,onMouseEnter:u,onMouseLeave:m,onOpen:f,style:h,text:y,position:x="top",...w},A)=>{let[d,c]=(0,_n.useState)(!1),[p,v]=(0,_n.useState)(),[S,E]=(0,_n.useState)(),b=!n,C=!r,N=K=>{window.clearTimeout(p),window.clearTimeout(S);let we=window.setTimeout(()=>{c(!0),f?.(K)},o);v(we)},O=K=>{K.persist(),hf(K)?a?.(K):gf(K)&&u?.(K),N(K)},B=K=>{window.clearTimeout(p),window.clearTimeout(S);let we=window.setTimeout(()=>{c(!1),l?.(K)},i);E(we)},Q=K=>{K.persist(),hf(K)?s?.(K):gf(K)&&m?.(K),B(K)},ne=b?Q:void 0,pe=b?O:void 0,ke=C?O:void 0,Qe=C?Q:void 0,Ke=b?0:void 0;return _n.default.createElement(qk,{"data-testid":"tooltip-wrapper",onBlur:ne,onFocus:pe,onMouseEnter:ke,onMouseLeave:Qe,tabIndex:Ke},_n.default.createElement(Yk,{className:e,"data-testid":"tooltip",position:x,ref:A,show:d,style:h,...w},y),t)});vy.displayName="Tooltip";g();var De=D(L(),1);var yf=k(zo)`
  white-space: nowrap;
`,ky=I`
  :focus {
    outline: none;
  }

  ${({$disabled:e})=>e?"cursor: default;":I`
          cursor: pointer;

          :focus {
            ${yf} {
              background: ${({theme:t})=>t.hoverBackground};
              color: ${({theme:t})=>t.materialTextInvert};
              outline: 2px dotted ${({theme:t})=>t.focusSecondary};
            }
          }
        `}
`,Xk=k.ul`
  position: relative;
  isolation: isolate;

  ${({isRootLevel:e})=>e&&I`
      &:before {
        content: '';
        position: absolute;
        top: 20px;
        bottom: 0;
        left: 5.5px;
        width: 1px;
        border-left: 2px dashed ${({theme:t})=>t.borderDark};
      }
    `}

  ul {
    padding-left: 19.5px;
  }

  li {
    position: relative;

    &:before {
      content: '';
      position: absolute;
      top: 17.5px;
      left: 5.5px;
      width: 22px;
      border-top: 2px dashed ${({theme:e})=>e.borderDark};
      font-size: 12px;
    }
  }
`,Zk=k.li`
  position: relative;
  padding-left: ${({hasItems:e})=>e?"0":"13px"};

  ${({isRootLevel:e})=>e?I`
          &:last-child {
            &:after {
              content: '';
              position: absolute;
              top: 19.5px;
              left: 1px;
              bottom: 0;
              width: 10px;
              background: ${({theme:t})=>t.material};
            }
          }
        `:I`
          &:last-child {
            &:after {
              content: '';
              position: absolute;
              z-index: 1;
              top: 19.5px;
              bottom: 0;
              left: 1.5px;
              width: 10px;
              background: ${({theme:t})=>t.material};
            }
          }
        `}

  & > details > ul {
    &:after {
      content: '';
      position: absolute;
      top: -18px;
      bottom: 0;
      left: 25px;
      border-left: 2px dashed ${({theme:e})=>e.borderDark};
    }
  }
`,Jk=k.details`
  position: relative;
  z-index: 2;

  &[open] > summary:before {
    content: '-';
  }
`,eb=k.summary`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  color: ${({theme:e})=>e.materialText};
  user-select: none;
  padding-left: 18px;
  ${ky};

  &::-webkit-details-marker {
    display: none;
  }

  &:before {
    content: '+';
    position: absolute;
    left: 0;
    display: block;
    width: 8px;
    height: 9px;
    border: 2px solid #808080;
    padding-left: 1px;
    background-color: #fff;
    line-height: 8px;
    text-align: center;
  }
`,xy=k(Lo)`
  position: relative;
  z-index: 1;
  background: none;
  border: 0;
  font-family: inherit;
  padding-top: 8px;
  padding-bottom: 8px;
  margin: 0;
  ${ky};
`,tb=k.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-right: 6px;
`;function wy(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t]}function Sy(e){e.preventDefault()}function by({className:e,disabled:t,expanded:n,innerRef:r,level:o,select:i,selected:s,style:l,tree:a=[]}){let u=o===0,m=(0,De.useCallback)(f=>{var h,y;let x=!!(f.items&&f.items.length>0),w=n.includes(f.id),A=(h=t||f.disabled)!==null&&h!==void 0?h:!1,d=A?Sy:S=>i(S,f),c=A?Sy:S=>i(S,f),p=s===f.id,v=De.default.createElement(tb,{"aria-hidden":!0},f.icon);return De.default.createElement(Zk,{key:f.label,isRootLevel:u,role:"treeitem","aria-expanded":w,"aria-selected":p,hasItems:x},x?De.default.createElement(Jk,{open:w},De.default.createElement(eb,{onClick:d,$disabled:A},De.default.createElement(xy,{$disabled:A},v,De.default.createElement(yf,null,f.label))),w&&De.default.createElement(by,{className:e,disabled:A,expanded:n,level:o+1,select:i,selected:s,style:l,tree:(y=f.items)!==null&&y!==void 0?y:[]})):De.default.createElement(xy,{as:"button",$disabled:A,onClick:c},v,De.default.createElement(yf,null,f.label)))},[e,t,n,u,o,i,s,l]);return De.default.createElement(Xk,{className:u?e:void 0,style:u?l:void 0,ref:u?r:void 0,role:u?"tree":"group",isRootLevel:u},a.map(m))}function nb({className:e,defaultExpanded:t=[],defaultSelected:n,disabled:r=!1,expanded:o,onNodeSelect:i,onNodeToggle:s,selected:l,style:a,tree:u=[]},m){let[f,h]=it({defaultValue:t,onChange:s,onChangePropName:"onNodeToggle",value:o,valuePropName:"expanded"}),[y,x]=it({defaultValue:n,onChange:i,onChangePropName:"onNodeSelect",value:l,valuePropName:"selected"}),w=(0,De.useCallback)((c,p)=>{if(s){let v=wy(f,p);s(c,v)}h(v=>wy(v,p))},[f,s,h]),A=(0,De.useCallback)((c,p)=>{x(p),i&&i(c,p)},[i,x]),d=(0,De.useCallback)((c,p)=>{c.preventDefault(),A(c,p.id),p.items&&p.items.length&&w(c,p.id)},[A,w]);return De.default.createElement(by,{className:e,disabled:r,expanded:f,level:0,innerRef:m,select:d,selected:y,style:a,tree:u})}var vf=(0,De.forwardRef)(nb);vf.displayName="TreeView";g();g();g();g();g();g();g();g();g();g();g();g();var Bv=D(Ay());var Cy="data:font/woff2;base64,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";var _y="data:font/woff2;base64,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";g();var Lv=D(L());g();g();g();g();var $y=Object.defineProperty,Ty=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)$y(n,r,{get:e[r],enumerable:!0});return t&1||$y(n,Symbol.toStringTag,{value:"Module"}),t&2?n:Object.preventExtensions(n)};g();var wf=fs(),M=e=>ds(e,wf),Sf=fs();M.write=e=>ds(e,Sf);var Da=fs();M.onStart=e=>ds(e,Da);var kf=fs();M.onFrame=e=>ds(e,kf);var bf=fs();M.onFinish=e=>ds(e,bf);var Bo=[];M.setTimeout=(e,t)=>{let n=M.now()+t,r=()=>{let i=Bo.findIndex(s=>s.cancel==r);~i&&Bo.splice(i,1),$n-=~i?1:0},o={time:n,handler:e,cancel:r};return Bo.splice(Iy(n),0,o),$n+=1,Ry(),o};var Iy=e=>~(~Bo.findIndex(t=>t.time>e)||~Bo.length);M.cancel=e=>{Da.delete(e),kf.delete(e),bf.delete(e),wf.delete(e),Sf.delete(e)};M.sync=e=>{xf=!0,M.batchedUpdates(e),xf=!1};M.throttle=e=>{let t;function n(){try{e(...t)}finally{t=null}}function r(...o){t=o,M.onStart(n)}return r.handler=e,r.cancel=()=>{Da.delete(n),t=null},r};var Ef=typeof window<"u"?window.requestAnimationFrame:()=>{};M.use=e=>Ef=e;M.now=typeof performance<"u"?()=>performance.now():Date.now;M.batchedUpdates=e=>e();M.catch=console.error;M.frameLoop="always";M.onDemand=()=>{};M.advance=()=>{M.frameLoop!=="demand"?console.warn("Cannot call the manual advancement of rafz whilst frameLoop is not set as demand"):Ny()};var cr=-1,$n=0,xf=!1,Oa=!1;function ds(e,t){xf?(t.delete(e),e(0)):(t.add(e),Ry())}function Ry(){sb(),M.frameLoop==="demand"&&M.onDemand()}function sb(){cr<0&&(cr=0,M.frameLoop!=="demand"&&!Oa&&(Oa=!0,Ef(Py)))}function lb(){cr=-1}function Py(){Oa=!1,~cr&&(Oa=!0,Ef(Py),M.batchedUpdates(Ny))}function Ny(){let e=cr;cr=M.now();let t=Iy(cr);if(t&&(Oy(Bo.splice(0,t),n=>n.handler()),$n-=t),!$n){lb();return}Da.flush(),wf.flush(e?Math.min(64,cr-e):16.667),kf.flush(),Sf.flush(),bf.flush(),M.frameLoop==="demand"&&$n>0&&M.onDemand()}function fs(){let e=new Set,t=e;return{add(n){$n+=t==e&&!e.has(n)?1:0,e.add(n)},delete(n){return $n-=t==e&&e.has(n)?1:0,e.delete(n)},flush(n){t.size&&(e=new Set,$n-=t.size,Oy(t,r=>r(n)&&e.add(r)),$n+=e.size,t=e)}}}function Oy(e,t){e.forEach(n=>{try{t(n)}catch(r){M.catch(r)}})}var kt=D(L(),1);function Va(){}var Wy=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0}),$={arr:Array.isArray,obj:e=>!!e&&e.constructor.name==="Object",fun:(e=>typeof e=="function"),str:e=>typeof e=="string",num:e=>typeof e=="number",und:e=>e===void 0};function an(e,t){if($.arr(e)){if(!$.arr(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}return e===t}var H=(e,t)=>e.forEach(t);function bt(e,t,n){if($.arr(e)){for(let r=0;r<e.length;r++)t.call(n,e[r],`${r}`);return}for(let r in e)e.hasOwnProperty(r)&&t.call(n,e[r],r)}var st=e=>$.und(e)?[]:$.arr(e)?e:[e];function Uo(e,t){if(e.size){let n=Array.from(e);e.clear(),H(n,t)}}var fr=(e,...t)=>Uo(e,n=>n(...t)),If=()=>typeof window>"u"||!window.navigator||/ServerSideRendering|^Deno\//.test(window.navigator.userAgent),zt=Ty({assign:()=>ab,colors:()=>dr,createStringInterpolator:()=>Rf,skipAnimation:()=>Ky,to:()=>Qy,willAdvance:()=>Pf}),Rf,Qy,dr=null,Ky=!1,Pf=Va,ab=e=>{e.to&&(Qy=e.to),e.now&&(M.now=e.now),e.colors!==void 0&&(dr=e.colors),e.skipAnimation!=null&&(Ky=e.skipAnimation),e.createStringInterpolator&&(Rf=e.createStringInterpolator),e.requestAnimationFrame&&M.use(e.requestAnimationFrame),e.batchedUpdates&&(M.batchedUpdates=e.batchedUpdates),e.willAdvance&&(Pf=e.willAdvance),e.frameLoop&&(M.frameLoop=e.frameLoop),e.onDemand&&(M.onDemand=e.onDemand)},ps=new Set,Lt=[],Af=[],Ma=0,Ho={get idle(){return!ps.size&&!Lt.length},start(e){Ma>e.priority?(ps.add(e),M.onStart(ub)):(Gy(e),M($f))},advance:$f,sort(e){if(Ma)M.onFrame(()=>Ho.sort(e));else{let t=Lt.indexOf(e);~t&&(Lt.splice(t,1),Yy(e))}},clear(){Lt=[],ps.clear()}};function ub(){ps.forEach(Gy),ps.clear(),M($f)}function Gy(e){Lt.includes(e)||Yy(e)}function Yy(e){Lt.splice(cb(Lt,t=>t.priority>e.priority),0,e)}function $f(e){let t=Af;for(let n=0;n<Lt.length;n++){let r=Lt[n];Ma=r.priority,r.idle||(Pf(r),r.advance(e),r.idle||t.push(r))}return Ma=0,Af=Lt,Af.length=0,Lt=t,Lt.length>0}function cb(e,t){let n=e.findIndex(t);return n<0?e.length:n}var db=(e,t,n)=>Math.min(Math.max(n,e),t),qy={transparent:0,aliceblue:4042850303,antiquewhite:4209760255,aqua:16777215,aquamarine:2147472639,azure:4043309055,beige:4126530815,bisque:4293182719,black:255,blanchedalmond:4293643775,blue:65535,blueviolet:2318131967,brown:2771004159,burlywood:3736635391,burntsienna:3934150143,cadetblue:1604231423,chartreuse:2147418367,chocolate:3530104575,coral:4286533887,cornflowerblue:1687547391,cornsilk:4294499583,crimson:3692313855,cyan:16777215,darkblue:35839,darkcyan:9145343,darkgoldenrod:3095792639,darkgray:2846468607,darkgreen:6553855,darkgrey:2846468607,darkkhaki:3182914559,darkmagenta:2332068863,darkolivegreen:1433087999,darkorange:4287365375,darkorchid:2570243327,darkred:2332033279,darksalmon:3918953215,darkseagreen:2411499519,darkslateblue:1211993087,darkslategray:793726975,darkslategrey:793726975,darkturquoise:13554175,darkviolet:2483082239,deeppink:4279538687,deepskyblue:12582911,dimgray:1768516095,dimgrey:1768516095,dodgerblue:512819199,firebrick:2988581631,floralwhite:4294635775,forestgreen:579543807,fuchsia:4278255615,gainsboro:3705462015,ghostwhite:4177068031,gold:4292280575,goldenrod:3668254975,gray:2155905279,green:8388863,greenyellow:2919182335,grey:2155905279,honeydew:4043305215,hotpink:4285117695,indianred:3445382399,indigo:1258324735,ivory:4294963455,khaki:4041641215,lavender:3873897215,lavenderblush:4293981695,lawngreen:2096890111,lemonchiffon:4294626815,lightblue:2916673279,lightcoral:4034953471,lightcyan:3774873599,lightgoldenrodyellow:4210742015,lightgray:3553874943,lightgreen:2431553791,lightgrey:3553874943,lightpink:4290167295,lightsalmon:4288707327,lightseagreen:548580095,lightskyblue:2278488831,lightslategray:2005441023,lightslategrey:2005441023,lightsteelblue:2965692159,lightyellow:4294959359,lime:16711935,limegreen:852308735,linen:4210091775,magenta:4278255615,maroon:2147483903,mediumaquamarine:1724754687,mediumblue:52735,mediumorchid:3126187007,mediumpurple:2473647103,mediumseagreen:1018393087,mediumslateblue:2070474495,mediumspringgreen:16423679,mediumturquoise:1221709055,mediumvioletred:3340076543,midnightblue:421097727,mintcream:4127193855,mistyrose:4293190143,moccasin:4293178879,navajowhite:4292783615,navy:33023,oldlace:4260751103,olive:2155872511,olivedrab:1804477439,orange:4289003775,orangered:4282712319,orchid:3664828159,palegoldenrod:4008225535,palegreen:2566625535,paleturquoise:2951671551,palevioletred:3681588223,papayawhip:4293907967,peachpuff:4292524543,peru:3448061951,pink:4290825215,plum:3718307327,powderblue:2967529215,purple:2147516671,rebeccapurple:1714657791,red:4278190335,rosybrown:3163525119,royalblue:1097458175,saddlebrown:2336560127,salmon:4202722047,sandybrown:4104413439,seagreen:780883967,seashell:4294307583,sienna:2689740287,silver:3233857791,skyblue:2278484991,slateblue:1784335871,slategray:1887473919,slategrey:1887473919,snow:4294638335,springgreen:16744447,steelblue:1182971135,tan:3535047935,teal:8421631,thistle:3636451583,tomato:4284696575,turquoise:1088475391,violet:4001558271,wheat:4125012991,white:4294967295,whitesmoke:4126537215,yellow:4294902015,yellowgreen:2597139199},Yt="[-+]?\\d*\\.?\\d+",Fa=Yt+"%";function ja(...e){return"\\(\\s*("+e.join(")\\s*,\\s*(")+")\\s*\\)"}var fb=new RegExp("rgb"+ja(Yt,Yt,Yt)),pb=new RegExp("rgba"+ja(Yt,Yt,Yt,Yt)),mb=new RegExp("hsl"+ja(Yt,Fa,Fa)),hb=new RegExp("hsla"+ja(Yt,Fa,Fa,Yt)),gb=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,yb=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,vb=/^#([0-9a-fA-F]{6})$/,xb=/^#([0-9a-fA-F]{8})$/;function wb(e){let t;return typeof e=="number"?e>>>0===e&&e>=0&&e<=4294967295?e:null:(t=vb.exec(e))?parseInt(t[1]+"ff",16)>>>0:dr&&dr[e]!==void 0?dr[e]:(t=fb.exec(e))?(Vo(t[1])<<24|Vo(t[2])<<16|Vo(t[3])<<8|255)>>>0:(t=pb.exec(e))?(Vo(t[1])<<24|Vo(t[2])<<16|Vo(t[3])<<8|zy(t[4]))>>>0:(t=gb.exec(e))?parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+"ff",16)>>>0:(t=xb.exec(e))?parseInt(t[1],16)>>>0:(t=yb.exec(e))?parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+t[4]+t[4],16)>>>0:(t=mb.exec(e))?(Dy(Ly(t[1]),La(t[2]),La(t[3]))|255)>>>0:(t=hb.exec(e))?(Dy(Ly(t[1]),La(t[2]),La(t[3]))|zy(t[4]))>>>0:null}function Cf(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Dy(e,t,n){let r=n<.5?n*(1+t):n+t-n*t,o=2*n-r,i=Cf(o,r,e+1/3),s=Cf(o,r,e),l=Cf(o,r,e-1/3);return Math.round(i*255)<<24|Math.round(s*255)<<16|Math.round(l*255)<<8}function Vo(e){let t=parseInt(e,10);return t<0?0:t>255?255:t}function Ly(e){return(parseFloat(e)%360+360)%360/360}function zy(e){let t=parseFloat(e);return t<0?0:t>1?255:Math.round(t*255)}function La(e){let t=parseFloat(e);return t<0?0:t>100?1:t/100}function My(e){let t=wb(e);return t===null?e:(t=t||0,`rgba(${(t&4278190080)>>>24}, ${(t&16711680)>>>16}, ${(t&65280)>>>8}, ${(t&255)/255})`)}var pr=(e,t,n)=>{if($.fun(e))return e;if($.arr(e))return pr({range:e,output:t,extrapolate:n});if($.str(e.output[0]))return Rf(e);let r=e,o=r.output,i=r.range||[0,1],s=r.extrapolateLeft||r.extrapolate||"extend",l=r.extrapolateRight||r.extrapolate||"extend",a=r.easing||(u=>u);return u=>{let m=r.map?r.map(u):u,f=kb(m,i);return Sb(m,i[f],i[f+1],o[f],o[f+1],a,s,l)}};function Sb(e,t,n,r,o,i,s,l){let a=e;if(a<t){if(s==="identity")return a;s==="clamp"&&(a=t)}if(a>n){if(l==="identity")return a;l==="clamp"&&(a=n)}return r===o?r:t===n?e<=t?r:o:(t===-1/0?a=-a:n===1/0?a=a-t:a=(a-t)/(n-t),a=i(a),r===-1/0?a=-a:o===1/0?a=a+r:a=a*(o-r)+r,a)}function kb(e,t){for(var n=1;n<t.length-1&&!(t[n]>=e);++n);return n-1}var bb=(e,t="end")=>n=>{n=t==="end"?Math.min(n,.999):Math.max(n,.001);let r=n*e;return db(0,1,(t==="end"?Math.floor(r):Math.ceil(r))/e)},Tf=1.70158,Fy=Tf*1.525,By=2.70158,Vy=2*Math.PI/3,jy=2*Math.PI/4.5,za=e=>e<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*(e-=2.625/2.75)*e+.984375,Nf={linear:e=>e,easeInQuad:e=>e*e,easeOutQuad:e=>1-(1-e)*(1-e),easeInOutQuad:e=>e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,easeInCubic:e=>e*e*e,easeOutCubic:e=>1-Math.pow(1-e,3),easeInOutCubic:e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,easeInQuart:e=>e*e*e*e,easeOutQuart:e=>1-Math.pow(1-e,4),easeInOutQuart:e=>e<.5?8*e*e*e*e:1-Math.pow(-2*e+2,4)/2,easeInQuint:e=>e*e*e*e*e,easeOutQuint:e=>1-Math.pow(1-e,5),easeInOutQuint:e=>e<.5?16*e*e*e*e*e:1-Math.pow(-2*e+2,5)/2,easeInSine:e=>1-Math.cos(e*Math.PI/2),easeOutSine:e=>Math.sin(e*Math.PI/2),easeInOutSine:e=>-(Math.cos(Math.PI*e)-1)/2,easeInExpo:e=>e===0?0:Math.pow(2,10*e-10),easeOutExpo:e=>e===1?1:1-Math.pow(2,-10*e),easeInOutExpo:e=>e===0?0:e===1?1:e<.5?Math.pow(2,20*e-10)/2:(2-Math.pow(2,-20*e+10))/2,easeInCirc:e=>1-Math.sqrt(1-Math.pow(e,2)),easeOutCirc:e=>Math.sqrt(1-Math.pow(e-1,2)),easeInOutCirc:e=>e<.5?(1-Math.sqrt(1-Math.pow(2*e,2)))/2:(Math.sqrt(1-Math.pow(-2*e+2,2))+1)/2,easeInBack:e=>By*e*e*e-Tf*e*e,easeOutBack:e=>1+By*Math.pow(e-1,3)+Tf*Math.pow(e-1,2),easeInOutBack:e=>e<.5?Math.pow(2*e,2)*(7.189819*e-Fy)/2:(Math.pow(2*e-2,2)*(3.5949095*(e*2-2)+Fy)+2)/2,easeInElastic:e=>e===0?0:e===1?1:-Math.pow(2,10*e-10)*Math.sin((e*10-10.75)*Vy),easeOutElastic:e=>e===0?0:e===1?1:Math.pow(2,-10*e)*Math.sin((e*10-.75)*Vy)+1,easeInOutElastic:e=>e===0?0:e===1?1:e<.5?-(Math.pow(2,20*e-10)*Math.sin((20*e-11.125)*jy))/2:Math.pow(2,-20*e+10)*Math.sin((20*e-11.125)*jy)/2+1,easeInBounce:e=>1-za(1-e),easeOutBounce:za,easeInOutBounce:e=>e<.5?(1-za(1-2*e))/2:(1+za(2*e-1))/2,steps:bb},ms=Symbol.for("FluidValue.get"),jo=Symbol.for("FluidValue.observers"),lt=e=>!!(e&&e[ms]),We=e=>e&&e[ms]?e[ms]():e,Ua=e=>e[jo]||null;function Eb(e,t){e.eventObserved?e.eventObserved(t):e(t)}function Wr(e,t){let n=e[jo];n&&n.forEach(r=>{Eb(r,t)})}var Ha=class{constructor(e){if(!e&&!(e=this.get))throw Error("Unknown getter");Ab(this,e)}},Ab=(e,t)=>Xy(e,ms,t);function Tn(e,t){if(e[ms]){let n=e[jo];n||Xy(e,jo,n=new Set),n.has(t)||(n.add(t),e.observerAdded&&e.observerAdded(n.size,t))}return t}function mr(e,t){let n=e[jo];if(n&&n.has(t)){let r=n.size-1;r?n.delete(t):e[jo]=null,e.observerRemoved&&e.observerRemoved(r,t)}}var Xy=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0}),Ba=/[+\-]?(?:(?:\d*\.\d+)|\d+)(?:[eE][+\-]?\d+)?/g,Cb=/(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,Uy=new RegExp(`(${Ba.source})(%|[a-z]+)`,"i"),_b=/rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,Wa=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/,Zy=e=>{let[t,n]=$b(e);if(!t||If())return e;let r=window.getComputedStyle(document.documentElement).getPropertyValue(t);if(r)return r.trim();if(n&&n.startsWith("--")){let o=window.getComputedStyle(document.documentElement).getPropertyValue(n);return o||e}else{if(n&&Wa.test(n))return Zy(n);if(n)return n}return e},$b=e=>{let t=Wa.exec(e);if(!t)return[,];let[,n,r]=t;return[n,r]},_f,Tb=(e,t,n,r,o)=>`rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${o})`,Hy=e=>e.match(Ba)??[],Qa=e=>{_f||(_f=dr?new RegExp(`(${Object.keys(dr).join("|")})(?!\\w)`,"g"):/^\b$/);let t=e.output.map(l=>We(l).replace(Wa,Zy).replace(Cb,My).replace(_f,My)),n=t.map(l=>Hy(l).map(Number)),r=n[0].map((l,a)=>n.map(u=>{if(!(a in u))throw Error('The arity of each "output" value must be equal');return u[a]})).map(l=>pr({...e,output:l})),o=e.range||[0,1],i=t.map(l=>Hy(l)),s=i[0].map((l,a)=>{let u=i.map(m=>{let f=m[a],h=f.indexOf(".");return h===-1?0:f.length-h-1});return u.every(m=>m===u[0])&&u[0]>0?u[0]:null});return l=>{let a=e.map?e.map(l):l,u=o.indexOf(a);if(u!==-1)return t[u];let m=!Uy.test(t[0])&&t.find(h=>Uy.test(h))?.replace(Ba,""),f=0;return t[0].replace(Ba,()=>{let h=f++,y=r[h](l),x=s[h];return`${x!=null?y.toFixed(x):y}${m||""}`}).replace(_b,Tb)}},Of="react-spring: ",Jy=e=>{let t=e,n=!1;if(typeof t!="function")throw new TypeError(`${Of}once requires a function parameter`);return(...r)=>{n||(t(...r),n=!0)}},Ib=Jy(console.warn);function ev(){Ib(`${Of}The "interpolate" function is deprecated in v9 (use "to" instead)`)}var Rb=Jy(console.warn);function tv(){Rb(`${Of}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`)}function Wo(e){return $.str(e)&&(e[0]=="#"||/\d/.test(e)||!If()&&Wa.test(e)||e in(dr||{}))}var hr=If()?kt.useEffect:kt.useLayoutEffect,Pb=()=>{let e=(0,kt.useRef)(!1);return hr(()=>(e.current=!0,()=>{e.current=!1}),[]),e};function Ka(){let e=(0,kt.useState)()[1],t=Pb();return()=>{t.current&&e(Math.random())}}var Df=e=>(0,kt.useEffect)(e,Nb),Nb=[],nv=e=>{let t=(0,kt.useRef)(!1);hr(()=>{t.current=!0},[]),(0,kt.useEffect)(()=>(t.current=!1,()=>{t.current||e()}),[])};function Lf(e){let t=(0,kt.useRef)(void 0);return(0,kt.useEffect)(()=>{t.current=e}),t.current}var Cs=D(L(),1),at=D(L(),1);g();var Ya=D(L(),1),In=D(L(),1),hs=Symbol.for("Animated:node"),Ob=e=>!!e&&e[hs]===e,qt=e=>e&&e[hs],qa=(e,t)=>Wy(e,hs,t),gs=e=>e&&e[hs]&&e[hs].getPayload(),sv=class{constructor(){qa(this,this)}getPayload(){return this.payload||[]}},ys=class lv extends sv{constructor(t){super(),this._value=t,this.done=!0,this.durationProgress=0,$.num(this._value)&&(this.lastPosition=this._value)}static create(t){return new lv(t)}getPayload(){return[this]}getValue(){return this._value}setValue(t,n){return $.num(t)&&(this.lastPosition=t,n&&(t=Math.round(t/n)*n,this.done&&(this.lastPosition=t))),this._value===t?!1:(this._value=t,!0)}reset(){let{done:t}=this;this.done=!1,$.num(this._value)&&(this.elapsedTime=0,this.durationProgress=0,this.lastPosition=this._value,t&&(this.lastVelocity=null),this.v0=null)}},vs=class av extends ys{constructor(t){super(0),this._string=null,this._toString=pr({output:[t,t]})}static create(t){return new av(t)}getValue(){let t=this._string;return t??(this._string=this._toString(this._value))}setValue(t){if($.str(t)){if(t==this._string)return!1;this._string=t,this._value=1}else if(super.setValue(t))this._string=null;else return!1;return!0}reset(t){t&&(this._toString=pr({output:[this.getValue(),t]})),this._value=0,super.reset()}},Ga={dependencies:null},xs=class extends sv{constructor(e){super(),this.source=e,this.setValue(e)}getValue(e){let t={};return bt(this.source,(n,r)=>{Ob(n)?t[r]=n.getValue(e):lt(n)?t[r]=We(n):e||(t[r]=n)}),t}setValue(e){this.source=e,this.payload=this._makePayload(e)}reset(){this.payload&&H(this.payload,e=>e.reset())}_makePayload(e){if(e){let t=new Set;return bt(e,this._addToPayload,t),Array.from(t)}}_addToPayload(e){Ga.dependencies&&lt(e)&&Ga.dependencies.add(e);let t=gs(e);t&&H(t,n=>this.add(n))}},Db=class uv extends xs{constructor(t){super(t)}static create(t){return new uv(t)}getValue(){return this.source.map(t=>t.getValue())}setValue(t){let n=this.getPayload();return t.length==n.length?n.map((r,o)=>r.setValue(t[o])).some(Boolean):(super.setValue(t.map(Lb)),!0)}};function Lb(e){return(Wo(e)?vs:ys).create(e)}function Xa(e){let t=qt(e);return t?t.constructor:$.arr(e)?Db:Wo(e)?vs:ys}var rv=(e,t)=>{let n=!$.fun(e)||e.prototype&&e.prototype.isReactComponent,r=n||parseInt(Ya.version,10)>=19;return(0,In.forwardRef)((o,i)=>{let s=(0,In.useRef)(null),l=(0,In.useCallback)(w=>{s.current=w;let A=Fb(i,w);if($.fun(A))return()=>{s.current=null,A()}},[i]),[a,u]=Mb(o,t),m=Ka(),f=()=>{let w=s.current;n&&!w||(w?t.applyAnimatedValues(w,a.getValue(!0)):!1)===!1&&m()},h=new zb(f,u),y=(0,In.useRef)(void 0);hr(()=>(y.current=h,H(u,w=>Tn(w,h)),()=>{let w=y.current;w&&(H(w.deps,A=>mr(A,w)),M.cancel(w.update))})),(0,In.useEffect)(f,[]),Df(()=>()=>{let w=y.current;w&&H(w.deps,A=>mr(A,w))});let x=t.getComponentProps(a.getValue());return Ya.createElement(e,{...x,ref:r?l:void 0})})},zb=class{constructor(e,t){this.update=e,this.deps=t}eventObserved(e){e.type=="change"&&M.write(this.update)}};function Mb(e,t){let n=new Set;return Ga.dependencies=n,e.style&&(e={...e,style:t.createAnimatedStyle(e.style)}),e=new xs(e),Ga.dependencies=null,[e,n]}function Fb(e,t){if(e){if($.fun(e))return e(t);e.current=t}}var ov=Symbol.for("AnimatedComponent"),cv=(e,{applyAnimatedValues:t=()=>!1,createAnimatedStyle:n=o=>new xs(o),getComponentProps:r=o=>o}={})=>{let o={applyAnimatedValues:t,createAnimatedStyle:n,getComponentProps:r},i=s=>{let l=iv(s)||"Anonymous";return $.str(s)?s=i[s]||(i[s]=rv(s,o)):s=s[ov]||(s[ov]=rv(s,o)),s.displayName=`Animated(${l})`,s};return bt(e,(s,l)=>{$.arr(e)&&(l=iv(s)),i[l]=i(s)}),{animated:i}},iv=e=>$.str(e)?e:e&&$.str(e.displayName)?e.displayName:$.fun(e)&&e.name||null;g();function Qr(e,...t){return $.fun(e)?e(...t):e}var bs=(e,t)=>e===!0||!!(t&&e&&($.fun(e)?e(t):st(e).includes(t))),Sv=(e,t)=>$.obj(e)?t&&e[t]:e,kv=(e,t)=>e.default===!0?e[t]:e.default?e.default[t]:void 0,Bb=e=>e,Uf=(e,t=Bb)=>{let n=Vb;e.default&&e.default!==!0&&(e=e.default,n=Object.keys(e));let r={};for(let o of n){let i=t(e[o],o);$.und(i)||(r[o]=i)}return r},Vb=["config","onProps","onStart","onChange","onPause","onResume","onRest"],jb={config:1,from:1,to:1,ref:1,loop:1,reset:1,pause:1,cancel:1,reverse:1,immediate:1,default:1,delay:1,onProps:1,onStart:1,onChange:1,onPause:1,onResume:1,onRest:1,onResolve:1,items:1,trail:1,sort:1,expires:1,initial:1,enter:1,update:1,leave:1,children:1,onDestroyed:1,keys:1,callId:1,parentId:1};function Ub(e){let t={},n=0;if(bt(e,(r,o)=>{jb[o]||(t[o]=r,n++)}),n)return t}function bv(e){let t=Ub(e);if(t){let n={to:t};return bt(e,(r,o)=>o in t||(n[o]=r)),n}return{...e}}function Es(e){let t=We(e);return $.arr(t)?t.map(Es):Wo(t)?zt.createStringInterpolator({range:[0,1],output:[t,t]})(1):t}function Hb(e){for(let t in e)return!0;return!1}function Ff(e){return $.fun(e)||$.arr(e)&&$.obj(e[0])}function Wb(e,t){e.ref?.delete(e),t?.delete(e)}function Qb(e,t){t&&e.ref!==t&&(e.ref?.delete(e),t.add(e),e.ref=t)}var Kb={default:{tension:170,friction:26},gentle:{tension:120,friction:14},wobbly:{tension:180,friction:12},stiff:{tension:210,friction:20},slow:{tension:280,friction:60},molasses:{tension:280,friction:120}},Bf={...Kb.default,mass:1,damping:1,easing:Nf.linear,clamp:!1},Gb=class{constructor(){this.velocity=0,Object.assign(this,Bf)}};function Yb(e,t,n){n&&(n={...n},dv(n,t),t={...n,...t}),dv(e,t),Object.assign(e,t);for(let s in Bf)e[s]==null&&(e[s]=Bf[s]);let{frequency:r,damping:o}=e,{mass:i}=e;return $.und(r)||(r<.01&&(r=.01),o<0&&(o=0),e.tension=Math.pow(2*Math.PI/r,2)*i,e.friction=4*Math.PI*o*i/r),e}function dv(e,t){if(!$.und(t.decay))e.duration=void 0;else{let n=!$.und(t.tension)||!$.und(t.friction);(n||!$.und(t.frequency)||!$.und(t.damping)||!$.und(t.mass))&&(e.duration=void 0,e.decay=void 0),n&&(e.frequency=void 0)}}var fv=[],qb=class{constructor(){this.changed=!1,this.values=fv,this.toValues=null,this.fromValues=fv,this.config=new Gb,this.immediate=!1}},Hf=(e,t)=>t.length==1?t[0]:t.some(n=>n.cancelled)?Kr(e.get()):t.every(n=>n.noop)?Ev(e.get()):Mt(e.get(),t.every(n=>n.finished)),Ev=e=>({value:e,noop:!0,finished:!0,cancelled:!1}),Mt=(e,t,n=!1)=>({value:e,finished:t,cancelled:n}),Kr=e=>({value:e,cancelled:!0,finished:!1});function Av(e,{key:t,target:n,props:r,defaultProps:o,state:i,actions:s}){return new Promise((l,a)=>{let u,m,f=bs(r.cancel??o?.cancel,t);if(f)w();else{$.und(r.pause)||(i.paused=bs(r.pause,t));let A=o?.pause;A!==!0&&(A=i.paused||bs(A,t)),u=Qr(r.delay||0,t),A?(i.resumeQueue.add(y),i.stopQueue.add(x),s.pause()):(s.resume(),y())}function h(){i.resumeQueue.add(y),i.timeouts.delete(m),m.cancel(),u=m.time-M.now()}function y(){u>0&&!zt.skipAnimation?(i.delayed=!0,m=M.setTimeout(w,u),i.pauseQueue.add(h),i.timeouts.add(m),i.stopQueue.add(x)):w()}function x(A){i.resumeQueue.delete(y);let d=n.get();l(A?Kr(d):Mt(d,!1))}function w(){i.delayed&&(i.delayed=!1),i.stopQueue.delete(x),i.pauseQueue.delete(h),i.timeouts.delete(m),e<=(i.cancelId||0)&&(f=!0);try{s.start({...r,callId:e,cancel:f},l)}catch(A){a(A)}}})}function Cv(e,t,n,r){let{callId:o,parentId:i,onRest:s}=t,{asyncTo:l,promise:a}=n;return!i&&e===l&&!t.reset?a:n.promise=(async()=>{n.asyncId=o,n.asyncTo=e;let u=Uf(t,(c,p)=>p==="onRest"?void 0:c);$.und(t.immediate)||(u.immediate=t.immediate);let m,f,h=new Promise((c,p)=>(m=c,f=p)),y=c=>{let p=o<=(n.cancelId||0)&&Kr(r)||o!==n.asyncId&&Mt(r,!1);if(p)throw c.result=p,f(c),c},x=0,w=1024,A=(c,p)=>{let v=new pv,S=new mv;return(async()=>{y(v);let E=$.obj(c)?{...c}:{...p,to:c};if(E.parentId=o,bt(u,(C,N)=>{$.und(E[N])&&(E[N]=C)}),zt.skipAnimation){if(++x>w)throw Za(n),S.result=Mt(r,!1),f(S),S;return E.immediate=!0,await r.start(E)}let b=await r.start(E);return y(v),n.paused&&(await new Promise(C=>{n.resumeQueue.add(C)}),y(v)),b})()},d;try{let c;$.arr(e)?c=(async p=>{for(let v of p)await A(v)})(e):c=Promise.resolve(e(A,r.stop.bind(r))),await Promise.all([c.then(m),h]),d=Mt(r.get(),!0,!1)}catch(c){if(c instanceof pv)d=c.result;else if(c instanceof mv)d=c.result;else throw c}finally{o==n.asyncId&&(n.asyncId=i,n.asyncTo=i?l:void 0,n.promise=i?a:void 0)}return $.fun(s)&&M.batchedUpdates(()=>{s(d,r,r.item)}),d})()}function Za(e,t){Uo(e.timeouts,n=>n.cancel()),e.delayed=!1,e.pauseQueue.clear(),e.asyncId=e.asyncTo=e.promise=void 0,t&&(e.cancelId=t),fr(e.stopQueue,!!t),fr(e.resumeQueue)}var pv=class extends Error{constructor(){super("An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.")}},mv=class extends Error{constructor(){super("SkipAnimationSignal")}},Vf=e=>e instanceof Wf,Xb=1,Wf=class extends Ha{constructor(...e){super(...e),this.id=Xb++,this._priority=0}get priority(){return this._priority}set priority(e){this._priority!=e&&(this._priority=e,this._onPriorityChange(e))}get(){let e=qt(this);return e&&e.getValue()}to(...e){return zt.to(this,e)}interpolate(...e){return ev(),zt.to(this,e)}toJSON(){return this.get()}observerAdded(e){e==1&&this._attach()}observerRemoved(e){e==0&&this._detach()}_attach(){}_detach(){}_onChange(e,t=!1){Wr(this,{type:"change",parent:this,value:e,idle:t})}_onPriorityChange(e){this.idle||Ho.sort(this),Wr(this,{type:"priority",parent:this,priority:e})}},Gr=Symbol.for("SpringPhase"),Zb=1,Jb=2,_v=4,zf=e=>(e[Gr]&Zb)>0,gr=e=>(e[Gr]&Jb)>0,ws=e=>(e[Gr]&_v)>0,hv=(e,t)=>t?e[Gr]|=3:e[Gr]&=-3,gv=(e,t)=>t?e[Gr]|=_v:e[Gr]&=-5,eE=class extends Wf{constructor(e,t){if(super(),this.animation=new qb,this.defaultProps={},this._state={paused:!1,delayed:!1,pauseQueue:new Set,resumeQueue:new Set,stopQueue:new Set,timeouts:new Set},this._pendingCalls=new Set,this._lastCallId=0,this._lastToId=0,this._memoizedDuration=0,!$.und(e)||!$.und(t)){let n=$.obj(e)?{...e}:{...t,from:e};$.und(n.default)&&(n.default=!0),this.start(n)}}get idle(){return!(gr(this)||this._state.asyncTo)||ws(this)}get goal(){return We(this.animation.to)}get velocity(){let e=qt(this);return e instanceof ys?e.lastVelocity||0:e.getPayload().map(t=>t.lastVelocity||0)}get hasAnimated(){return zf(this)}get isAnimating(){return gr(this)}get isPaused(){return ws(this)}get isDelayed(){return this._state.delayed}advance(e){let t=!0,n=!1,r=this.animation,{toValues:o}=r,{config:i}=r,s=gs(r.to);!s&&lt(r.to)&&(o=st(We(r.to))),r.values.forEach((u,m)=>{if(u.done)return;let f=u.constructor==vs?1:s?s[m].lastPosition:o[m],h=r.immediate,y=f;if(!h){if(y=u.lastPosition,i.tension<=0){u.done=!0;return}let x=u.elapsedTime+=e,w=r.fromValues[m],A=u.v0!=null?u.v0:u.v0=$.arr(i.velocity)?i.velocity[m]:i.velocity,d,c=i.precision||(w==f?.005:Math.max(Math.max(Math.abs(f),Math.abs(w),1)*Number.EPSILON,Math.min(1,Math.abs(f-w)*.001)));if($.und(i.duration))if(i.decay){let p=i.decay===!0?.998:i.decay,v=Math.exp(-(1-p)*x);y=w+A/(1-p)*(1-v),h=Math.abs(u.lastPosition-y)<=c,d=A*v}else{d=u.lastVelocity==null?A:u.lastVelocity;let p=i.restVelocity||c/10,v=i.clamp?0:i.bounce,S=!$.und(v),E=w==f?u.v0>0:w<f,b,C=!1,N=1,O=Math.ceil(e/N);for(let B=0;B<O&&(b=Math.abs(d)>p,!(!b&&(h=Math.abs(f-y)<=c,h)));++B){S&&(C=y==f||y>f==E,C&&(d=-d*v,y=f));let Q=(-i.tension*1e-6*(y-f)+-i.friction*.001*d)/i.mass;d=d+Q*N,y=y+d*N}}else{let p=1;i.duration>0&&(this._memoizedDuration!==i.duration&&(this._memoizedDuration=i.duration,u.durationProgress>0&&(u.elapsedTime=i.duration*u.durationProgress,x=u.elapsedTime+=e)),p=(i.progress||0)+x/this._memoizedDuration,p=p>1?1:p<0?0:p,u.durationProgress=p),y=w+i.easing(p)*(f-w),d=(y-u.lastPosition)/e,h=p==1}u.lastVelocity=d,Number.isNaN(y)&&(console.warn("Got NaN while animating:",this),h=!0)}s&&!s[m].done&&(h=!1),h?u.done=!0:t=!1,u.setValue(y,i.round)&&(n=!0)});let l=qt(this),a=l.getValue();if(t){let u=We(r.to);(a!==u||n)&&!i.decay?(l.setValue(u),this._onChange(u)):n&&i.decay&&this._onChange(a),this._stop()}else n&&this._onChange(a)}set(e){return M.batchedUpdates(()=>{this._stop(),this._focus(e),this._set(e)}),this}pause(){this._update({pause:!0})}resume(){this._update({pause:!1})}finish(){if(gr(this)){let{to:e,config:t}=this.animation;M.batchedUpdates(()=>{this._onStart(),t.decay||this._set(e,!1),this._stop()})}return this}update(e){return(this.queue||(this.queue=[])).push(e),this}start(e,t){let n;return $.und(e)?(n=this.queue||[],this.queue=[]):n=[$.obj(e)?e:{...t,to:e}],Promise.all(n.map(r=>this._update(r))).then(r=>Hf(this,r))}stop(e){let{to:t}=this.animation;return $.und(t)||this._focus(this.get()),Za(this._state,e&&this._lastCallId),M.batchedUpdates(()=>this._stop(t,e)),this}reset(){this._update({reset:!0})}eventObserved(e){e.type=="change"?this._start():e.type=="priority"&&(this.priority=e.priority+1)}_prepareNode(e){let t=this.key||"",{to:n,from:r}=e;n=$.obj(n)?n[t]:n,(n==null||Ff(n))&&(n=void 0),r=$.obj(r)?r[t]:r,r==null&&(r=void 0);let o={to:n,from:r};return zf(this)||(e.reverse&&([n,r]=[r,n]),r=We(r),$.und(r)?qt(this)||this._set(n):this._set(r)),o}_update({...e},t){let{key:n,defaultProps:r}=this;e.default&&Object.assign(r,Uf(e,(s,l)=>/^on/.test(l)?Sv(s,n):s)),vv(this,e,"onProps"),ks(this,"onProps",e,this);let o=this._prepareNode(e);if(Object.isFrozen(this))throw Error("Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?");let i=this._state;return Av(++this._lastCallId,{key:n,target:this,props:e,defaultProps:r,state:i,actions:{pause:()=>{ws(this)||(gv(this,!0),fr(i.pauseQueue),ks(this,"onPause",Mt(this,Ss(this,this.animation.to)),this))},resume:()=>{ws(this)&&(gv(this,!1),gr(this)&&this._resume(),fr(i.resumeQueue),ks(this,"onResume",Mt(this,Ss(this,this.animation.to)),this))},start:this._merge.bind(this,o)}}).then(s=>{if(e.loop&&s.finished&&!(t&&s.noop)){let l=$v(e);if(l)return this._update(l,!0)}return s})}_merge(e,t,n){if(t.cancel)return this.stop(!0),n(Kr(this));let r=!$.und(e.to),o=!$.und(e.from);if(r||o)if(t.callId>this._lastToId)this._lastToId=t.callId;else return n(Kr(this));let{key:i,defaultProps:s,animation:l}=this,{to:a,from:u}=l,{to:m=a,from:f=u}=e;o&&!r&&(!t.default||$.und(m))&&(m=f),t.reverse&&([m,f]=[f,m]);let h=!an(f,u);h&&(l.from=f),f=We(f);let y=!an(m,a);y&&this._focus(m);let x=Ff(t.to),{config:w}=l,{decay:A,velocity:d}=w;(r||o)&&!w.decay&&(w.velocity=0),t.config&&!x&&Yb(w,Qr(t.config,i),t.config!==s.config?Qr(s.config,i):void 0);let c=qt(this);if(!c||$.und(m))return n(Mt(this,!0));let p=$.und(t.reset)?o&&!t.default:!$.und(f)&&bs(t.reset,i),v=p?f:this.get(),S=Es(m),E=$.num(S)||$.arr(S)||Wo(S),b=!x&&(!E||bs(s.immediate||t.immediate,i));if(y){let B=Xa(m);if(B!==c.constructor)if(b)c=this._set(S);else throw Error(`Cannot animate between ${c.constructor.name} and ${B.name}, as the "to" prop suggests`)}let C=c.constructor,N=lt(m),O=!1;if(!N){let B=p||!zf(this)&&h;(y||B)&&(O=an(Es(v),S),N=!O),(!an(l.immediate,b)&&!b||!an(w.decay,A)||!an(w.velocity,d))&&(N=!0)}if(O&&gr(this)&&(l.changed&&!p?N=!0:N||this._stop(a)),!x&&((N||lt(a))&&(l.values=c.getPayload(),l.toValues=lt(m)?null:C==vs?[1]:st(S)),l.immediate!=b&&(l.immediate=b,!b&&!p&&this._set(a)),N)){let{onRest:B}=l;H(nE,ne=>vv(this,t,ne));let Q=Mt(this,Ss(this,a));fr(this._pendingCalls,Q),this._pendingCalls.add(n),l.changed&&M.batchedUpdates(()=>{l.changed=!p,p?(B?.(Q,this),Qr(s.onRest,Q)):l.onStart?.(Q,this)})}p&&this._set(v),x?n(Cv(t.to,t,this._state,this)):N?this._start():gr(this)&&!y?this._pendingCalls.add(n):n(Ev(v))}_focus(e){let t=this.animation;e!==t.to&&(Ua(this)&&this._detach(),t.to=e,Ua(this)&&this._attach())}_attach(){let e=0,{to:t}=this.animation;lt(t)&&(Tn(t,this),Vf(t)&&(e=t.priority+1)),this.priority=e}_detach(){let{to:e}=this.animation;lt(e)&&mr(e,this)}_set(e,t=!0){let n=We(e);if(!$.und(n)){let r=qt(this);if(!r||!an(n,r.getValue())){let o=Xa(n);!r||r.constructor!=o?qa(this,o.create(n)):r.setValue(n),(r||Ua(this))&&M.batchedUpdates(()=>{this._onChange(n,t)})}}return qt(this)}_onStart(){let e=this.animation;e.changed||(e.changed=!0,ks(this,"onStart",Mt(this,Ss(this,e.to)),this))}_onChange(e,t){let n=Mt(e,!1);t||(this._onStart(),Qr(this.animation.onChange,n,this)),Qr(this.defaultProps.onChange,n,this),super._onChange(e,t)}_start(){let e=this.animation;qt(this).reset(We(e.to)),e.immediate||(e.fromValues=e.values.map(t=>t.lastPosition)),gr(this)||(hv(this,!0),ws(this)||this._resume())}_resume(){zt.skipAnimation?this.finish():Ho.start(this)}_stop(e,t){if(gr(this)){hv(this,!1);let n=this.animation;H(n.values,o=>{o.done=!0}),n.toValues&&(n.onChange=n.onPause=n.onResume=void 0),Wr(this,{type:"idle",parent:this});let r=t?Kr(this.get()):Mt(this.get(),Ss(this,e??n.to));fr(this._pendingCalls,r),n.changed=!1,ks(this,"onRest",r,this)}}};function Ss(e,t){let n=Es(t),r=Es(e.get());return an(r,n)}function $v(e,t=e.loop,n=e.to){let r=Qr(t);if(r){let o=r!==!0&&bv(r),i=(o||e).reverse,s=!o||o.reset;return As({...e,loop:t,default:!1,pause:void 0,to:!i||Ff(n)?n:void 0,from:s?e.from:void 0,reset:s,...o})}}function As(e){let{to:t,from:n}=e=bv(e),r=new Set;return $.obj(t)&&yv(t,r),$.obj(n)&&yv(n,r),e.keys=r.size?Array.from(r):null,e}function tE(e){let t=As(e);return $.und(t.default)&&(t.default=Uf(t)),t}function yv(e,t){bt(e,(n,r)=>n!=null&&t.add(r))}var nE=["onStart","onRest","onChange","onPause","onResume"];function vv(e,t,n){e.animation[n]=t[n]!==kv(t,n)?Sv(t[n],e.key):void 0}function ks(e,t,...n){e.animation[t]?.(...n),e.defaultProps[t]?.(...n)}var rE=["onStart","onChange","onRest"],oE=1,iE=class{constructor(e,t){this.id=oE++,this.springs={},this.queue=[],this._lastAsyncId=0,this._lastLoopId=0,this._active=new Set,this._changed=new Set,this._started=!1,this._state={paused:!1,pauseQueue:new Set,resumeQueue:new Set,stopQueue:new Set,timeouts:new Set},this._events={onStart:new Map,onChange:new Map,onRest:new Map},this._onFrame=this._onFrame.bind(this),t&&(this._flush=t),e&&this.start({default:!0,...e})}get idle(){return!this._state.asyncTo&&Object.values(this.springs).every(e=>e.idle&&!e.isDelayed&&!e.isPaused)}get item(){return this._item}set item(e){this._item=e}get(){let e={};return this.each((t,n)=>e[n]=t.get()),e}set(e){for(let t in e){let n=e[t];$.und(n)||this.springs[t].set(n)}}update(e){return e&&this.queue.push(As(e)),this}start(e){let{queue:t}=this;return e?t=st(e).map(As):this.queue=[],this._flush?this._flush(this,t):(Pv(this,t),jf(this,t))}stop(e,t){if(e!==!!e&&(t=e),t){let n=this.springs;H(st(t),r=>n[r].stop(!!e))}else Za(this._state,this._lastAsyncId),this.each(n=>n.stop(!!e));return this}pause(e){if($.und(e))this.start({pause:!0});else{let t=this.springs;H(st(e),n=>t[n].pause())}return this}resume(e){if($.und(e))this.start({pause:!1});else{let t=this.springs;H(st(e),n=>t[n].resume())}return this}each(e){bt(this.springs,e)}onLoopReset(e){let t=this._onLoopReset??(this._onLoopReset=new Set);return t.add(e),()=>{t.delete(e)}}_onFrame(){let{onStart:e,onChange:t,onRest:n}=this._events,r=this._active.size>0,o=this._changed.size>0;(r&&!this._started||o&&!this._started)&&(this._started=!0,Uo(e,([l,a])=>{a.value=this.get(),l(a,this,this._item)}));let i=!r&&this._started,s=o||i&&n.size?this.get():null;o&&t.size&&Uo(t,([l,a])=>{a.value=s,l(a,this,this._item)}),i&&(this._started=!1,Uo(n,([l,a])=>{a.value=s,l(a,this,this._item)}))}eventObserved(e){if(e.type=="change")this._changed.add(e.parent),e.idle||this._active.add(e.parent);else if(e.type=="idle")this._active.delete(e.parent);else return;M.onFrame(this._onFrame)}};function jf(e,t){return Promise.all(t.map(n=>Tv(e,n))).then(n=>Hf(e,n))}async function Tv(e,t,n){let{keys:r,to:o,from:i,loop:s,onRest:l,onResolve:a}=t,u=$.obj(t.default)&&t.default;s&&(t.loop=!1);let m=t,f=!n&&!m.parentId&&"loop"in t?++e._lastLoopId:n?m.loopId:e._lastLoopId;o===!1&&(t.to=null),i===!1&&(t.from=null);let h=$.arr(o)||$.fun(o)?o:void 0;h?(t.to=void 0,t.onRest=void 0,u&&(u.onRest=void 0)):H(rE,v=>{let S=t[v];if($.fun(S)){let E=e._events[v];t[v]=(({finished:b,cancelled:C})=>{let N=E.get(S);N?(b||(N.finished=!1),C&&(N.cancelled=!0)):E.set(S,{value:null,finished:b||!1,cancelled:C||!1})}),u&&(u[v]=t[v])}});let y=e._state;t.pause===!y.paused?(y.paused=t.pause,fr(t.pause?y.pauseQueue:y.resumeQueue)):y.paused&&(t.pause=!0);let x=(r||Object.keys(e.springs)).map(v=>e.springs[v].start(t)),w=t.cancel===!0||kv(t,"cancel")===!0,A;(h||w&&y.asyncId)&&(A=Av(++e._lastAsyncId,{target:e,props:t,state:y,actions:{pause:Va,resume:Va,start(v,S){w?(Za(y,e._lastAsyncId),S(Kr(e))):(v.onRest=l,S(Cv(h,v,y,e)))}}}),x.push(A)),y.paused&&await new Promise(v=>{y.resumeQueue.add(v)});let d=await Promise.all(x),c=h&&await A,p=c?{...c,value:e.get()}:Hf(e,d);if(s&&p.finished&&!(n&&p.noop)&&f===e._lastLoopId){let v=$v(t,s,o);if(v)return v.loopId=f,e._onLoopReset?.forEach(S=>S()),Pv(e,[v]),Tv(e,v,!0)}return a&&M.batchedUpdates(()=>a(p,e,e.item)),p}function xv(e,t){let n={...e.springs};return t&&H(st(t),r=>{$.und(r.keys)&&(r=As(r)),$.obj(r.to)||(r={...r,to:void 0}),Rv(n,r)}),Iv(e,n),n}function Iv(e,t){bt(t,(n,r)=>{e.springs[r]||(e.springs[r]=n,Tn(n,e))})}function sE(e){let t=new eE;return t.key=e,t}function Rv(e,t,n){t.keys&&H(t.keys,r=>{let o=e[r];o?o._prepareNode(t):(o=e[r]=sE(r),o._prepareNode(t),n&&Tn(o,n))})}function Pv(e,t){H(t,n=>{Rv(e.springs,n,e)})}var lE=Cs.createContext({pause:!1,immediate:!1}),aE=()=>{let e=[],t=function(r){tv();let o=[];return H(e,(i,s)=>{if($.und(r))o.push(i.start());else{let l=n(r,i,s);l&&o.push(i.start(l))}}),o};t.current=e,t.add=function(r){e.includes(r)||e.push(r)},t.delete=function(r){let o=e.indexOf(r);~o&&e.splice(o,1)},t.pause=function(){return H(e,r=>r.pause(...arguments)),this},t.resume=function(){return H(e,r=>r.resume(...arguments)),this},t.set=function(r){H(e,(o,i)=>{let s=$.fun(r)?r(i,o):r;s&&o.set(s)})},t.start=function(r){let o=[];return H(e,(i,s)=>{if($.und(r))o.push(i.start());else{let l=this._getProps(r,i,s);l&&o.push(i.start(l))}}),o},t.stop=function(){return H(e,r=>r.stop(...arguments)),this},t.update=function(r){return H(e,(o,i)=>o.update(this._getProps(r,o,i))),this};let n=function(r,o,i){return $.fun(r)?r(i,o):r};return t._getProps=n,t};function uE(e,t,n){let r=$.fun(t)&&t;r&&!n&&(n=[]);let o=(0,at.useMemo)(()=>r||arguments.length==3?aE():void 0,[]),i=(0,at.useRef)(0),s=Ka(),l=(0,at.useMemo)(()=>({ctrls:[],queue:[],flush(d,c){let p=xv(d,c);return i.current>0&&!l.queue.length&&!Object.keys(p).some(v=>!d.springs[v])?jf(d,c):new Promise(v=>{Iv(d,p),l.queue.push(()=>{v(jf(d,c))}),s()})}}),[]),a=(0,at.useRef)([...l.ctrls]),u=(0,at.useRef)([]),m=(0,at.useRef)([]);m.current=[];let f=Lf(e)||0;(0,at.useMemo)(()=>{H(a.current.slice(e,f),d=>{Wb(d,o),d.stop(!0)}),a.current.length=e,h(f,e)},[e]),(0,at.useMemo)(()=>{h(0,Math.min(f,e))},n);function h(d,c){for(let p=d;p<c;p++){let v=a.current[p]||(a.current[p]=new iE(null,l.flush)),S=r?r(p,v):t[p];S&&(u.current[p]=tE(S))}}let y=a.current.map((d,c)=>xv(d,u.current[c])),x=(0,at.useContext)(lE),w=x!==Lf(x)&&Hb(x);hr(()=>{i.current++,l.ctrls=a.current;let{queue:d}=l;d.length&&(l.queue=[],H(d,p=>p()));let c=u.current.length>0?u.current:m.current;H(a.current,(p,v)=>{o?.add(p),w&&p.start({default:x});let S=c[v];S&&(Qb(p,S.ref),p.ref?($.obj(S.default)&&p.start({config:S.default.config,default:S.default}),p.queue.push({...S,default:$.obj(S.default)?{...S.default}:S.default})):p.start(S))}),u.current.length>0&&(m.current=u.current),u.current=[]}),nv(()=>{H(l.ctrls,d=>d.stop(!0))});let A=y.map(d=>({...d}));return o?[A,o]:A}function Qf(e,t){let n=$.fun(e),[[r],o]=uE(1,n?e:[e],n?t||[]:t);return n||arguments.length==2?[r,o]:r}var cE={any:0,all:1};function Ja(e,t){let[n,r]=(0,at.useState)(!1),o=(0,at.useRef)(void 0),i=$.fun(e)&&e,{to:s={},from:l={},...a}=i?i():{},u=i?t:e,[m,f]=Qf(()=>({from:l,...a}),[]);return hr(()=>{let h=o.current,{root:y,once:x,amount:w="any",...A}=u??{};if(!h||x&&n||typeof IntersectionObserver>"u")return;let d=new WeakMap,c=()=>(s&&f.start(s),r(!0),x?void 0:()=>{l&&f.start(l),r(!1)}),p=S=>{S.forEach(E=>{let b=d.get(E.target);if(E.isIntersecting!==!!b)if(E.isIntersecting){let C=c();$.fun(C)?d.set(E.target,C):v.unobserve(E.target)}else b&&(b(),d.delete(E.target))})},v=new IntersectionObserver(p,{root:y&&y.current||void 0,threshold:typeof w=="number"||Array.isArray(w)?w:cE[w],...A});return v.observe(h),()=>v.unobserve(h)},[u]),i?[o,m]:[o,n]}var dE=class extends Wf{constructor(e,t){super(),this.source=e,this.idle=!0,this._active=new Set,this.calc=pr(...t);let n=this._get(),r=Xa(n);qa(this,r.create(n))}advance(e){let t=this._get(),n=this.get();an(t,n)||(qt(this).setValue(t),this._onChange(t,this.idle)),!this.idle&&wv(this._active)&&Mf(this)}_get(){let e=$.arr(this.source)?this.source.map(We):st(We(this.source));return this.calc(...e)}_start(){this.idle&&!wv(this._active)&&(this.idle=!1,H(gs(this),e=>{e.done=!1}),zt.skipAnimation?(M.batchedUpdates(()=>this.advance()),Mf(this)):Ho.start(this))}_attach(){let e=1;H(st(this.source),t=>{lt(t)&&Tn(t,this),Vf(t)&&(t.idle||this._active.add(t),e=Math.max(e,t.priority+1))}),this.priority=e,this._start()}_detach(){H(st(this.source),e=>{lt(e)&&mr(e,this)}),this._active.clear(),Mf(this)}eventObserved(e){e.type=="change"?e.idle?this.advance():(this._active.add(e.parent),this._start()):e.type=="idle"?this._active.delete(e.parent):e.type=="priority"&&(this.priority=st(this.source).reduce((t,n)=>Math.max(t,(Vf(n)?n.priority:0)+1),0))}};function fE(e){return e.idle!==!1}function wv(e){return!e.size||Array.from(e).every(fE)}function Mf(e){e.idle||(e.idle=!0,H(gs(e),t=>{t.done=!0}),Wr(e,{type:"idle",parent:e}))}zt.assign({createStringInterpolator:Qa,to:(e,t)=>new dE(e,t)});var X3=Ho.advance;var Ov=D(Zl(),1);var Dv=/^--/;function pE(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t=="number"&&t!==0&&!Dv.test(e)&&!(_s.hasOwnProperty(e)&&_s[e])?t+"px":(""+t).trim()}var Nv={};function mE(e,t){if(!e.nodeType||!e.setAttribute||!e.removeAttribute)return!1;let n=e.nodeName==="filter"||e.parentNode&&e.parentNode.nodeName==="filter",{className:r,style:o,children:i,scrollTop:s,scrollLeft:l,viewBox:a,...u}=t,m=Object.values(u),f=Object.keys(u).map(h=>n||e.hasAttribute(h)?h:Nv[h]||(Nv[h]=h.replace(/([A-Z])/g,y=>"-"+y.toLowerCase())));t.hasOwnProperty("children")&&(e.textContent=i);for(let h in o)if(o.hasOwnProperty(h)){let y=pE(h,o[h]);Dv.test(h)?e.style.setProperty(h,y):e.style[h]=y}f.forEach((h,y)=>{let x=m[y];x!==void 0?e.setAttribute(h,x):e.removeAttribute(h)}),t.hasOwnProperty("className")&&(r!==void 0?e.className=r:e.removeAttribute("class")),s!==void 0&&(e.scrollTop=s),l!==void 0&&(e.scrollLeft=l),t.hasOwnProperty("viewBox")&&(a!==void 0?e.setAttribute("viewBox",a):e.removeAttribute("viewBox"))}var _s={animationIterationCount:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hE=(e,t)=>e+t.charAt(0).toUpperCase()+t.substring(1),gE=["Webkit","Ms","Moz","O"];_s=Object.keys(_s).reduce((e,t)=>(gE.forEach(n=>e[hE(n,t)]=e[t]),e),_s);var yE=/^(matrix3d|matrix|translate3d|translate[XYZ]?|scale3d|scale[XYZ]?|rotate3d|rotate[XYZ]?|skew[XY]?)$/,vE=/^(translate)/,xE=/^(rotate|skew)/,Kf=(e,t)=>$.num(e)&&e!==0?e+t:e,eu=(e,t)=>$.arr(e)?e.every(n=>eu(n,t)):$.num(e)?e===t:parseFloat(e)===t,wE=class extends xs{constructor({x:e,y:t,z:n,...r}){let o=[],i=[];(e||t||n)&&(o.push([e||0,t||0,n||0]),i.push(s=>[`translate3d(${s.map(l=>Kf(l,"px")).join(",")})`,eu(s,0)])),bt(r,(s,l)=>{if(l==="transform")o.push([s||""]),i.push(a=>[a,a===""]);else if(yE.test(l)){if(delete r[l],$.und(s))return;let a=vE.test(l)?"px":xE.test(l)?"deg":"";o.push(st(s)),i.push(l==="rotate3d"?([u,m,f,h])=>[`rotate3d(${u},${m},${f},${Kf(h,a)})`,eu(h,0)]:u=>[`${l}(${u.map(m=>Kf(m,a)).join(",")})`,eu(u,l.startsWith("scale")?1:0)])}}),o.length&&(r.transform=new SE(o,i)),super(r)}},SE=class extends Ha{constructor(e,t){super(),this.inputs=e,this.transforms=t,this._value=null}get(){return this._value||(this._value=this._get())}_get(){let e="",t=!0;return H(this.inputs,(n,r)=>{let o=We(n[0]),[i,s]=this.transforms[r]($.arr(o)?o:n.map(We));e+=" "+i,t=t&&s}),t?"none":e}observerAdded(e){e==1&&H(this.inputs,t=>H(t,n=>lt(n)&&Tn(n,this)))}observerRemoved(e){e==0&&H(this.inputs,t=>H(t,n=>lt(n)&&mr(n,this)))}eventObserved(e){e.type=="change"&&(this._value=null),Wr(this,e)}},kE=["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"];zt.assign({batchedUpdates:Ov.unstable_batchedUpdates,createStringInterpolator:Qa,colors:qy});var bE=cv(kE,{applyAnimatedValues:mE,createAnimatedStyle:e=>new wE(e),getComponentProps:({scrollTop:e,scrollLeft:t,...n})=>n}),tu=bE.animated;g();var nu=(e=100)=>{let t=[],n=1/e;for(let r=0;r<=e;r++)t.push(parseFloat((n*r).toFixed(2)));return t};var zv=({children:e})=>{let[t,n]=Ja(()=>({from:{opacity:0,y:80},to:{opacity:1,y:0}}),{rootMargin:"-45% 0px -45% 0px",amount:nu()});return Lv.createElement(tu.h2,{ref:t,style:n},e)};g();var $s=D(L());var EE=tu(Mo),Mv=()=>{let[e,t]=Ja({rootMargin:"-45% 0px -45% 0px",amount:nu()}),n=Qf({scale:t?1.5:0,config:{tension:300}});return $s.createElement(EE,{style:n,ref:e,className:"window"},$s.createElement(Hr,{active:!1,className:"window-title"},$s.createElement("span",null,"oh-no.exe")),$s.createElement(Ur,null,"Surprise!"))};var AE=Tg`
  @font-face {
    font-family: 'ms_sans_serif';
    src: url('${Cy}') format('woff2');
    font-weight: 400;
    font-style: normal
  }
  @font-face {
    font-family: 'ms_sans_serif';
    src: url('${_y}') format('woff2');
    font-weight: bold;
    font-style: normal
  }
  body, input, select, textarea {
    font-family: 'ms_sans_serif';
  }
  ${Ed}
`,CE=["Don't","you","just","hate","popups?"],_E=_g;function Gf(){return yr.createElement("div",null,yr.createElement(AE,null),yr.createElement(_E,{theme:Bv.default},CE.map(e=>yr.createElement(Fv,{key:e},yr.createElement(zv,null,e))),yr.createElement(Fv,null,yr.createElement(Mv,null))))}var Fv=k.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  & > h2 {
    font-size: 10vw;
  }
`;var $E=document.getElementById("root");(0,Vv.createRoot)($E).render(Ts.createElement(Ts.StrictMode,null,Ts.createElement(Gf,null)));
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
