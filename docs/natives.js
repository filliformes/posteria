/* Posteria native sources: Palinopsia engines (GPL-3.0-or-later, Filliformes), bundled with stand-ins from src/stubs. */
var PNAT=(()=>{var Xa=Object.create;var kr=Object.defineProperty;var ja=Object.getOwnPropertyDescriptor;var Ya=Object.getOwnPropertyNames;var Ka=Object.getPrototypeOf,$a=Object.prototype.hasOwnProperty;var K=(o,e)=>()=>(e||o((e={exports:{}}).exports,e),e.exports),Ja=(o,e)=>{for(var r in e)kr(o,r,{get:e[r],enumerable:!0})},$i=(o,e,r,t)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Ya(e))!$a.call(o,n)&&n!==r&&kr(o,n,{get:()=>e[n],enumerable:!(t=ja(e,n))||t.enumerable});return o};var Ji=(o,e,r)=>(r=o!=null?Xa(Ka(o)):{},$i(e||!o||!o.__esModule?kr(r,"default",{value:o,enumerable:!0}):r,o)),Qa=o=>$i(kr({},"__esModule",{value:!0}),o);var no=K(()=>{"use strict";Number.isFinite=Number.isFinite||function(o){return typeof o=="number"&&isFinite(o)};Number.isNaN=Number.isNaN||function(o){return o!==o}});var Lr=K((Tf,io)=>{"use strict";io.exports=function(e){return e&&e.constructor.prototype.isBigNumber||!1}});var ze=K(Ae=>{"use strict";function Ir(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?Ir=function(r){return typeof r}:Ir=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},Ir(o)}var eu=Lr();Ae.clone=function o(e){var r=Ir(e);if(r==="number"||r==="string"||r==="boolean"||e===null||e===void 0)return e;if(typeof e.clone=="function")return e.clone();if(Array.isArray(e))return e.map(function(t){return o(t)});if(e instanceof Date)return new Date(e.valueOf());if(eu(e))return e;if(e instanceof RegExp)throw new TypeError("Cannot clone "+e);return Ae.map(e,o)};Ae.map=function(o,e){var r={};for(var t in o)Ae.hasOwnProperty(o,t)&&(r[t]=e(o[t]));return r};Ae.extend=function(o,e){for(var r in e)Ae.hasOwnProperty(e,r)&&(o[r]=e[r]);return o};Ae.deepExtend=function o(e,r){if(Array.isArray(r))throw new TypeError("Arrays are not supported by deepExtend");for(var t in r)if(Ae.hasOwnProperty(r,t))if(r[t]&&r[t].constructor===Object)e[t]===void 0&&(e[t]={}),e[t].constructor===Object?o(e[t],r[t]):e[t]=r[t];else{if(Array.isArray(r[t]))throw new TypeError("Arrays are not supported by deepExtend");e[t]=r[t]}return e};Ae.deepEqual=function(e,r){var t,n,i;if(Array.isArray(e)){if(!Array.isArray(r)||e.length!==r.length)return!1;for(n=0,i=e.length;n<i;n++)if(!Ae.deepEqual(e[n],r[n]))return!1;return!0}else if(e instanceof Object){if(Array.isArray(r)||!(r instanceof Object))return!1;for(t in e)if(!Ae.deepEqual(e[t],r[t]))return!1;for(t in r)if(!Ae.deepEqual(e[t],r[t]))return!1;return!0}else return e===r};Ae.canDefineProperty=function(){try{if(Object.defineProperty)return Object.defineProperty({},"x",{get:function(){}}),!0}catch{}return!1};Ae.lazy=function(o,e,r){if(Ae.canDefineProperty()){var t=!0,n;Object.defineProperty(o,e,{get:function(){return t&&(n=r(),t=!1),n},set:function(a){n=a,t=!1},configurable:!0,enumerable:!0})}else o[e]=r()};Ae.traverse=function(o,e){var r=o;if(e)for(var t=e.split("."),n=0;n<t.length;n++){var i=t[n];i in r||(r[i]={}),r=r[i]}return r};Ae.hasOwnProperty=function(o,e){return o&&Object.hasOwnProperty.call(o,e)};Ae.isFactory=function(o){return o&&typeof o.factory=="function"}});var so=K((jn,oo)=>{"use strict";(function(o,e){typeof define=="function"&&define.amd?define([],e):typeof jn=="object"?oo.exports=e():o.typed=e()})(jn,function(){function o(){return!0}function e(){return!1}function r(){}function t(){var n=[{name:"number",test:function(A){return typeof A=="number"}},{name:"string",test:function(A){return typeof A=="string"}},{name:"boolean",test:function(A){return typeof A=="boolean"}},{name:"Function",test:function(A){return typeof A=="function"}},{name:"Array",test:Array.isArray},{name:"Date",test:function(A){return A instanceof Date}},{name:"RegExp",test:function(A){return A instanceof RegExp}},{name:"Object",test:function(A){return typeof A=="object"&&A.constructor===Object}},{name:"null",test:function(A){return A===null}},{name:"undefined",test:function(A){return A===void 0}}],i={name:"any",test:o},a=[],s=[],u={types:n,conversions:s,ignore:a};function l(A){var k=Pe(u.types,function(N){return N.name===A});if(k)return k;if(A==="any")return i;var D=Pe(u.types,function(N){return N.name.toLowerCase()===A.toLowerCase()});throw new TypeError('Unknown type "'+A+'"'+(D?'. Did you mean "'+D.name+'"?':""))}function h(A){return A===i?999:u.types.indexOf(A)}function c(A){var k=Pe(u.types,function(D){return D.test(A)});if(k)return k.name;throw new TypeError("Value has unknown type. Value: "+A)}function f(A,k){if(!A.signatures)throw new TypeError("Function is no typed-function");var D;if(typeof k=="string"){D=k.split(",");for(var N=0;N<D.length;N++)D[N]=D[N].trim()}else if(Array.isArray(k))D=k;else throw new TypeError("String array or a comma separated string expected");var H=D.join(","),$=A.signatures[H];if($)return $;throw new TypeError("Signature not found (signature: "+(A.name||"unnamed")+"("+D.join(", ")+"))")}function p(A,k){var D=c(A);if(k===D)return A;for(var N=0;N<u.conversions.length;N++){var H=u.conversions[N];if(H.from===D&&H.to===k)return H.convert(A)}throw new Error("Cannot convert from "+D+" to "+k)}function m(A){return A.map(function(k){var D=k.types.map(U);return(k.restParam?"...":"")+D.join("|")}).join(",")}function g(A,k){var D=A.indexOf("...")===0,N=D?A.length>3?A.slice(3):"any":A,H=N.split("|").map(Q).filter(oe).filter(C),$=G(k,H),J=H.map(function(X){var ee=l(X);return{name:X,typeIndex:h(ee),test:ee.test,conversion:null,conversionIndex:-1}}),Y=$.map(function(X){var ee=l(X.from);return{name:X.from,typeIndex:h(ee),test:ee.test,conversion:X,conversionIndex:k.indexOf(X)}});return{types:J.concat(Y),restParam:D}}function v(A,k,D){var N=[];return A.trim()!==""&&(N=A.split(",").map(Q).map(function(H,$,J){var Y=g(H,D);if(Y.restParam&&$!==J.length-1)throw new SyntaxError('Unexpected rest parameter "'+H+'": only allowed for the last parameter');return Y})),N.some(ue)?null:{params:N,fn:k}}function b(A){var k=Fe(A);return k?k.restParam:!1}function y(A){return A.types.some(function(k){return k.conversion!=null})}function S(A){if(!A||A.types.length===0)return o;if(A.types.length===1)return l(A.types[0].name).test;if(A.types.length===2){var k=l(A.types[0].name).test,D=l(A.types[1].name).test;return function($){return k($)||D($)}}else{var N=A.types.map(function(H){return l(H.name).test});return function($){for(var J=0;J<N.length;J++)if(N[J]($))return!0;return!1}}}function w(A){var k,D,N;if(b(A)){k=se(A).map(S);var H=k.length,$=S(Fe(A)),J=function(Y){for(var X=H;X<Y.length;X++)if(!$(Y[X]))return!1;return!0};return function(X){for(var ee=0;ee<k.length;ee++)if(!k[ee](X[ee]))return!1;return J(X)&&X.length>=H+1}}else return A.length===0?function(X){return X.length===0}:A.length===1?(D=S(A[0]),function(X){return D(X[0])&&X.length===1}):A.length===2?(D=S(A[0]),N=S(A[1]),function(X){return D(X[0])&&N(X[1])&&X.length===2}):(k=A.map(S),function(X){for(var ee=0;ee<k.length;ee++)if(!k[ee](X[ee]))return!1;return X.length===k.length})}function T(A,k){return k<A.params.length?A.params[k]:b(A.params)?Fe(A.params):null}function _(A,k,D){var N=T(A,k),H=N?D?N.types.filter(V):N.types:[];return H.map(U)}function U(A){return A.name}function V(A){return A.conversion===null||A.conversion===void 0}function O(A,k){var D=ge(me(A,function(N){return _(N,k,!1)}));return D.indexOf("any")!==-1?["any"]:D}function F(A,k,D){var N,H,$=A||"unnamed",J=D,Y;for(Y=0;Y<k.length;Y++){var X=J.filter(function(Ge){var wt=S(T(Ge,Y));return(Y<Ge.params.length||b(Ge.params))&&wt(k[Y])});if(X.length===0){if(H=O(J,Y),H.length>0){var ee=c(k[Y]);return N=new TypeError("Unexpected type of argument in function "+$+" (expected: "+H.join(" or ")+", actual: "+ee+", index: "+Y+")"),N.data={category:"wrongType",fn:$,index:Y,actual:ee,expected:H},N}}else J=X}var pe=J.map(function(Ge){return b(Ge.params)?1/0:Ge.params.length});if(k.length<Math.min.apply(null,pe))return H=O(J,Y),N=new TypeError("Too few arguments in function "+$+" (expected: "+H.join(" or ")+", index: "+k.length+")"),N.data={category:"tooFewArgs",fn:$,index:k.length,expected:H},N;var Ie=Math.max.apply(null,pe);return k.length>Ie?(N=new TypeError("Too many arguments in function "+$+" (expected: "+Ie+", actual: "+k.length+")"),N.data={category:"tooManyArgs",fn:$,index:k.length,expectedLength:Ie},N):(N=new TypeError('Arguments of type "'+k.join(", ")+'" do not match any of the defined signatures of function '+$+"."),N.data={category:"mismatch",actual:k.map(c)},N)}function R(A){for(var k=999,D=0;D<A.types.length;D++)V(A.types[D])&&(k=Math.min(k,A.types[D].typeIndex));return k}function P(A){for(var k=999,D=0;D<A.types.length;D++)V(A.types[D])||(k=Math.min(k,A.types[D].conversionIndex));return k}function E(A,k){var D;return D=A.restParam-k.restParam,D!==0||(D=y(A)-y(k),D!==0)||(D=R(A)-R(k),D!==0)?D:P(A)-P(k)}function I(A,k){var D=Math.min(A.params.length,k.params.length),N,H;if(H=A.params.some(y)-k.params.some(y),H!==0)return H;for(N=0;N<D;N++)if(H=y(A.params[N])-y(k.params[N]),H!==0)return H;for(N=0;N<D;N++)if(H=E(A.params[N],k.params[N]),H!==0)return H;return A.params.length-k.params.length}function G(A,k){var D={};return A.forEach(function(N){k.indexOf(N.from)===-1&&k.indexOf(N.to)!==-1&&!D[N.from]&&(D[N.from]=N)}),Object.keys(D).map(function(N){return D[N]})}function B(A,k){var D=k;if(A.some(y)){var N=b(A),H=A.map(q);D=function(){for(var X=[],ee=N?arguments.length-1:arguments.length,pe=0;pe<ee;pe++)X[pe]=H[pe](arguments[pe]);return N&&(X[ee]=arguments[ee].map(H[ee])),k.apply(null,X)}}var $=D;if(b(A)){var J=A.length-1;$=function(){return D.apply(null,Ke(arguments,0,J).concat([Ke(arguments,J)]))}}return $}function q(A){var k,D,N,H,$=[],J=[];switch(A.types.forEach(function(Y){Y.conversion&&($.push(l(Y.conversion.from).test),J.push(Y.conversion.convert))}),J.length){case 0:return function(X){return X};case 1:return k=$[0],N=J[0],function(X){return k(X)?N(X):X};case 2:return k=$[0],D=$[1],N=J[0],H=J[1],function(X){return k(X)?N(X):D(X)?H(X):X};default:return function(X){for(var ee=0;ee<J.length;ee++)if($[ee](X))return J[ee](X);return X}}}function re(A){var k={};return A.forEach(function(D){D.params.some(y)||Z(D.params,!0).forEach(function(N){k[m(N)]=D.fn})}),k}function Z(A,k){function D(N,H,$){if(H<N.length){var J=N[H],Y=k?J.types.filter(V):J.types,X;if(J.restParam){var ee=Y.filter(V);X=ee.length<Y.length?[ee,Y]:[Y]}else X=Y.map(function(Ie){return[Ie]});return me(X,function(Ie){return D(N,H+1,$.concat([Ie]))})}else{var pe=$.map(function(Ie,Ge){return{types:Ie,restParam:Ge===N.length-1&&b(N)}});return[pe]}}return D(A,0,[])}function W(A,k){for(var D=Math.max(A.params.length,k.params.length),N=0;N<D;N++){var H=_(A,N,!0),$=_(k,N,!0);if(!He(H,$))return!1}var J=A.params.length,Y=k.params.length,X=b(A.params),ee=b(k.params);return X?ee?J===Y:Y>=J:ee?J>=Y:J===Y}function j(A,k){if(Object.keys(k).length===0)throw new SyntaxError("No signatures provided");var D=[];Object.keys(k).map(function(_e){return v(_e,k[_e],u.conversions)}).filter(he).forEach(function(_e){var De=Pe(D,function(Je){return W(Je,_e)});if(De)throw new TypeError('Conflicting signatures "'+m(De.params)+'" and "'+m(_e.params)+'".');D.push(_e)});var N=me(D,function(_e){var De=_e?Z(_e.params,!1):[];return De.map(function(Je){return{params:Je,fn:_e.fn}})}).filter(he);N.sort(I);var H=N[0]&&N[0].params.length<=2&&!b(N[0].params),$=N[1]&&N[1].params.length<=2&&!b(N[1].params),J=N[2]&&N[2].params.length<=2&&!b(N[2].params),Y=N[3]&&N[3].params.length<=2&&!b(N[3].params),X=N[4]&&N[4].params.length<=2&&!b(N[4].params),ee=N[5]&&N[5].params.length<=2&&!b(N[5].params),pe=H&&$&&J&&Y&&X&&ee,Ie=N.map(function(_e){return w(_e.params)}),Ge=H?S(N[0].params[0]):e,wt=$?S(N[1].params[0]):e,Mt=J?S(N[2].params[0]):e,Dt=Y?S(N[3].params[0]):e,tr=X?S(N[4].params[0]):e,Et=ee?S(N[5].params[0]):e,le=H?S(N[0].params[1]):e,ne=$?S(N[1].params[1]):e,d=J?S(N[2].params[1]):e,M=Y?S(N[3].params[1]):e,L=X?S(N[4].params[1]):e,z=ee?S(N[5].params[1]):e,te=N.map(function(_e){return B(_e.params,_e.fn)}),ie=H?te[0]:r,tt=$?te[1]:r,Wn=J?te[2]:r,Ia=Y?te[3]:r,Da=X?te[4]:r,Ca=ee?te[5]:r,Oa=H?N[0].params.length:-1,Ua=$?N[1].params.length:-1,Ba=J?N[2].params.length:-1,Ga=Y?N[3].params.length:-1,za=X?N[4].params.length:-1,Va=ee?N[5].params.length:-1,qa=pe?6:0,Wa=N.length,Ha=function(){"use strict";for(var De=qa;De<Wa;De++)if(Ie[De](arguments))return te[De].apply(null,arguments);throw F(A,arguments,N)},Hn=function(De,Je){"use strict";return arguments.length===Oa&&Ge(De)&&le(Je)?ie.apply(null,arguments):arguments.length===Ua&&wt(De)&&ne(Je)?tt.apply(null,arguments):arguments.length===Ba&&Mt(De)&&d(Je)?Wn.apply(null,arguments):arguments.length===Ga&&Dt(De)&&M(Je)?Ia.apply(null,arguments):arguments.length===za&&tr(De)&&L(Je)?Da.apply(null,arguments):arguments.length===Va&&Et(De)&&z(Je)?Ca.apply(null,arguments):Ha.apply(null,arguments)};try{Object.defineProperty(Hn,"name",{value:A})}catch{}return Hn.signatures=re(N),Hn}function C(A){return u.ignore.indexOf(A)===-1}function Q(A){return A.trim()}function oe(A){return!!A}function he(A){return A!==null}function ue(A){return A.types.length===0}function se(A){return A.slice(0,A.length-1)}function Fe(A){return A[A.length-1]}function Ke(A,k,D){return Array.prototype.slice.call(A,k,D)}function Ne(A,k){return A.indexOf(k)!==-1}function He(A,k){for(var D=0;D<A.length;D++)if(Ne(k,A[D]))return!0;return!1}function Pe(A,k){for(var D=0;D<A.length;D++)if(k(A[D]))return A[D]}function ge(A){for(var k={},D=0;D<A.length;D++)k[A[D]]=!0;return Object.keys(k)}function me(A,k){return Array.prototype.concat.apply([],A.map(k))}function we(A){for(var k="",D=0;D<A.length;D++){var N=A[D];if((typeof N.signatures=="object"||typeof N.signature=="string")&&N.name!==""){if(k==="")k=N.name;else if(k!==N.name){var H=new Error("Function names do not match (expected: "+k+", actual: "+N.name+")");throw H.data={actual:N.name,expected:k},H}}}return k}function ke(A){var k,D={};function N(Y,X){if(D.hasOwnProperty(Y)&&X!==D[Y])throw k=new Error('Signature "'+Y+'" is defined twice'),k.data={signature:Y},k}for(var H=0;H<A.length;H++){var $=A[H];if(typeof $.signatures=="object")for(var J in $.signatures)$.signatures.hasOwnProperty(J)&&(N(J,$.signatures[J]),D[J]=$.signatures[J]);else if(typeof $.signature=="string")N($.signature,$),D[$.signature]=$;else throw k=new TypeError("Function is no typed-function (index: "+H+")"),k.data={index:H},k}return D}return u=j("typed",{"string, Object":j,Object:function(A){var k=[];for(var D in A)A.hasOwnProperty(D)&&k.push(A[D]);var N=we(k);return j(N,A)},"...Function":function(A){return j(we(A),ke(A))},"string, ...Function":function(A,k){return j(A,ke(k))}}),u.create=t,u.types=n,u.conversions=s,u.ignore=a,u.convert=p,u.find=f,u.addType=function(A,k){if(!A||typeof A.name!="string"||typeof A.test!="function")throw new TypeError("Object with properties {name: string, test: function} expected");if(k!==!1){for(var D=0;D<u.types.length;D++)if(u.types[D].name==="Object"){u.types.splice(D,0,A);return}}u.types.push(A)},u.addConversion=function(A){if(!A||typeof A.from!="string"||typeof A.to!="string"||typeof A.convert!="function")throw new TypeError("Object with properties {from: string, to: string, convert: function} expected");u.conversions.push(A)},u}return t()})});var rr=K(ae=>{"use strict";var tu=ze();ae.isNumber=function(o){return typeof o=="number"};ae.isInteger=function(o){return typeof o=="boolean"?!0:isFinite(o)?o===Math.round(o):!1};ae.sign=Math.sign||function(o){return o>0?1:o<0?-1:0};ae.format=function(o,e){if(typeof e=="function")return e(o);if(o===1/0)return"Infinity";if(o===-1/0)return"-Infinity";if(isNaN(o))return"NaN";var r="auto",t;switch(e&&(e.notation&&(r=e.notation),ae.isNumber(e)?t=e:ae.isNumber(e.precision)&&(t=e.precision)),r){case"fixed":return ae.toFixed(o,t);case"exponential":return ae.toExponential(o,t);case"engineering":return ae.toEngineering(o,t);case"auto":if(e&&e.exponential&&(e.exponential.lower!==void 0||e.exponential.upper!==void 0)){var n=tu.map(e,function(i){return i});return n.exponential=void 0,e.exponential.lower!==void 0&&(n.lowerExp=Math.round(Math.log(e.exponential.lower)/Math.LN10)),e.exponential.upper!==void 0&&(n.upperExp=Math.round(Math.log(e.exponential.upper)/Math.LN10)),console.warn("Deprecation warning: Formatting options exponential.lower and exponential.upper (minimum and maximum value) are replaced with exponential.lowerExp and exponential.upperExp (minimum and maximum exponent) since version 4.0.0. Replace "+JSON.stringify(e)+" with "+JSON.stringify(n)),ae.toPrecision(o,t,n)}return ae.toPrecision(o,t,e&&e).replace(/((\.\d*?)(0+))($|e)/,function(){var i=arguments[2],a=arguments[4];return i!=="."?i+a:a});default:throw new Error('Unknown notation "'+r+'". Choose "auto", "exponential", or "fixed".')}};ae.splitNumber=function(o){var e=String(o).toLowerCase().match(/^0*?(-?)(\d+\.?\d*)(e([+-]?\d+))?$/);if(!e)throw new SyntaxError("Invalid number "+o);var r=e[1],t=e[2],n=parseFloat(e[4]||"0"),i=t.indexOf(".");n+=i!==-1?i-1:t.length-1;var a=t.replace(".","").replace(/^0*/,function(s){return n-=s.length,""}).replace(/0*$/,"").split("").map(function(s){return parseInt(s)});return a.length===0&&(a.push(0),n++),{sign:r,coefficients:a,exponent:n}};ae.toEngineering=function(o,e){if(isNaN(o)||!isFinite(o))return String(o);var r=ae.roundDigits(ae.splitNumber(o),e),t=r.exponent,n=r.coefficients,i=t%3===0?t:t<0?t-3-t%3:t-t%3;if(ae.isNumber(e))for(;e>n.length||t-i+1>n.length;)n.push(0);else for(var a=t>=0?t:Math.abs(i);n.length-1<a;)n.push(0);for(var s=Math.abs(t-i),u=1;s>0;)u++,s--;var l=n.slice(u).join(""),h=ae.isNumber(e)&&l.length||l.match(/[1-9]/)?"."+l:"",c=n.slice(0,u).join("")+h+"e"+(t>=0?"+":"")+i.toString();return r.sign+c};ae.toFixed=function(o,e){if(isNaN(o)||!isFinite(o))return String(o);var r=ae.splitNumber(o),t=typeof e=="number"?ae.roundDigits(r,r.exponent+1+e):r,n=t.coefficients,i=t.exponent+1,a=i+(e||0);return n.length<a&&(n=n.concat(Ct(a-n.length))),i<0&&(n=Ct(-i+1).concat(n),i=1),i<n.length&&n.splice(i,0,i===0?"0.":"."),t.sign+n.join("")};ae.toExponential=function(o,e){if(isNaN(o)||!isFinite(o))return String(o);var r=ae.splitNumber(o),t=e?ae.roundDigits(r,e):r,n=t.coefficients,i=t.exponent;n.length<e&&(n=n.concat(Ct(e-n.length)));var a=n.shift();return t.sign+a+(n.length>0?"."+n.join(""):"")+"e"+(i>=0?"+":"")+i};ae.toPrecision=function(o,e,r){if(isNaN(o)||!isFinite(o))return String(o);var t=r&&r.lowerExp!==void 0?r.lowerExp:-3,n=r&&r.upperExp!==void 0?r.upperExp:5,i=ae.splitNumber(o);if(i.exponent<t||i.exponent>=n)return ae.toExponential(o,e);var a=e?ae.roundDigits(i,e):i,s=a.coefficients,u=a.exponent;s.length<e&&(s=s.concat(Ct(e-s.length))),s=s.concat(Ct(u-s.length+1+(s.length<e?e-s.length:0))),s=Ct(-u).concat(s);var l=u>0?u:0;return l<s.length-1&&s.splice(l+1,0,"."),a.sign+s.join("")};ae.roundDigits=function(o,e){for(var r={sign:o.sign,coefficients:o.coefficients,exponent:o.exponent},t=r.coefficients;e<=0;)t.unshift(0),r.exponent++,e++;if(t.length>e){var n=t.splice(e,t.length-e);if(n[0]>=5){var i=e-1;for(t[i]++;t[i]===10;)t.pop(),i===0&&(t.unshift(0),r.exponent++,i++),i--,t[i]++}}return r};function Ct(o){for(var e=[],r=0;r<o;r++)e.push(0);return e}ae.digits=function(o){return o.toExponential().replace(/e.*$/,"").replace(/^0\.?0*|\./,"").length};ae.DBL_EPSILON=Number.EPSILON||2220446049250313e-31;ae.nearlyEqual=function(o,e,r){if(r==null)return o===e;if(o===e)return!0;if(isNaN(o)||isNaN(e))return!1;if(isFinite(o)&&isFinite(e)){var t=Math.abs(o-e);return t<ae.DBL_EPSILON?!0:t<=Math.max(Math.abs(o),Math.abs(e))*r}return!1}});var uo=K((Pf,ao)=>{"use strict";ao.exports=function(e){return e&&e.constructor.prototype.isMatrix||!1}});var fo=K(co=>{"use strict";function Dr(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?Dr=function(r){return typeof r}:Dr=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},Dr(o)}var lo=so(),ru=rr().digits,nu=Lr(),iu=uo(),ho=function(){return ho=lo.create,lo};co.create=function(e){e.isNumber=function(t){return typeof t=="number"},e.isComplex=function(t){return e.Complex&&t instanceof e.Complex||!1},e.isBigNumber=nu,e.isFraction=function(t){return e.Fraction&&t instanceof e.Fraction||!1},e.isUnit=function(t){return t&&t.constructor.prototype.isUnit||!1},e.isString=function(t){return typeof t=="string"},e.isArray=Array.isArray,e.isMatrix=iu,e.isDenseMatrix=function(t){return t&&t.isDenseMatrix&&t.constructor.prototype.isMatrix||!1},e.isSparseMatrix=function(t){return t&&t.isSparseMatrix&&t.constructor.prototype.isMatrix||!1},e.isRange=function(t){return t&&t.constructor.prototype.isRange||!1},e.isIndex=function(t){return t&&t.constructor.prototype.isIndex||!1},e.isBoolean=function(t){return typeof t=="boolean"},e.isResultSet=function(t){return t&&t.constructor.prototype.isResultSet||!1},e.isHelp=function(t){return t&&t.constructor.prototype.isHelp||!1},e.isFunction=function(t){return typeof t=="function"},e.isDate=function(t){return t instanceof Date},e.isRegExp=function(t){return t instanceof RegExp},e.isObject=function(t){return Dr(t)==="object"&&t.constructor===Object&&!e.isComplex(t)&&!e.isFraction(t)},e.isNull=function(t){return t===null},e.isUndefined=function(t){return t===void 0},e.isAccessorNode=function(t){return t&&t.isAccessorNode&&t.constructor.prototype.isNode||!1},e.isArrayNode=function(t){return t&&t.isArrayNode&&t.constructor.prototype.isNode||!1},e.isAssignmentNode=function(t){return t&&t.isAssignmentNode&&t.constructor.prototype.isNode||!1},e.isBlockNode=function(t){return t&&t.isBlockNode&&t.constructor.prototype.isNode||!1},e.isConditionalNode=function(t){return t&&t.isConditionalNode&&t.constructor.prototype.isNode||!1},e.isConstantNode=function(t){return t&&t.isConstantNode&&t.constructor.prototype.isNode||!1},e.isFunctionAssignmentNode=function(t){return t&&t.isFunctionAssignmentNode&&t.constructor.prototype.isNode||!1},e.isFunctionNode=function(t){return t&&t.isFunctionNode&&t.constructor.prototype.isNode||!1},e.isIndexNode=function(t){return t&&t.isIndexNode&&t.constructor.prototype.isNode||!1},e.isNode=function(t){return t&&t.isNode&&t.constructor.prototype.isNode||!1},e.isObjectNode=function(t){return t&&t.isObjectNode&&t.constructor.prototype.isNode||!1},e.isOperatorNode=function(t){return t&&t.isOperatorNode&&t.constructor.prototype.isNode||!1},e.isParenthesisNode=function(t){return t&&t.isParenthesisNode&&t.constructor.prototype.isNode||!1},e.isRangeNode=function(t){return t&&t.isRangeNode&&t.constructor.prototype.isNode||!1},e.isSymbolNode=function(t){return t&&t.isSymbolNode&&t.constructor.prototype.isNode||!1},e.isChain=function(t){return t&&t.constructor.prototype.isChain||!1};var r=ho();return r.types=[{name:"number",test:e.isNumber},{name:"Complex",test:e.isComplex},{name:"BigNumber",test:e.isBigNumber},{name:"Fraction",test:e.isFraction},{name:"Unit",test:e.isUnit},{name:"string",test:e.isString},{name:"Array",test:e.isArray},{name:"Matrix",test:e.isMatrix},{name:"DenseMatrix",test:e.isDenseMatrix},{name:"SparseMatrix",test:e.isSparseMatrix},{name:"Range",test:e.isRange},{name:"Index",test:e.isIndex},{name:"boolean",test:e.isBoolean},{name:"ResultSet",test:e.isResultSet},{name:"Help",test:e.isHelp},{name:"function",test:e.isFunction},{name:"Date",test:e.isDate},{name:"RegExp",test:e.isRegExp},{name:"null",test:e.isNull},{name:"undefined",test:e.isUndefined},{name:"OperatorNode",test:e.isOperatorNode},{name:"ConstantNode",test:e.isConstantNode},{name:"SymbolNode",test:e.isSymbolNode},{name:"ParenthesisNode",test:e.isParenthesisNode},{name:"FunctionNode",test:e.isFunctionNode},{name:"FunctionAssignmentNode",test:e.isFunctionAssignmentNode},{name:"ArrayNode",test:e.isArrayNode},{name:"AssignmentNode",test:e.isAssignmentNode},{name:"BlockNode",test:e.isBlockNode},{name:"ConditionalNode",test:e.isConditionalNode},{name:"IndexNode",test:e.isIndexNode},{name:"RangeNode",test:e.isRangeNode},{name:"Node",test:e.isNode},{name:"Object",test:e.isObject}],r.conversions=[{from:"number",to:"BigNumber",convert:function(n){if(ru(n)>15)throw new TypeError("Cannot implicitly convert a number with >15 significant digits to BigNumber (value: "+n+"). Use function bignumber(x) to convert to BigNumber.");return new e.BigNumber(n)}},{from:"number",to:"Complex",convert:function(n){return new e.Complex(n,0)}},{from:"number",to:"string",convert:function(n){return n+""}},{from:"BigNumber",to:"Complex",convert:function(n){return new e.Complex(n.toNumber(),0)}},{from:"Fraction",to:"BigNumber",convert:function(n){throw new TypeError("Cannot implicitly convert a Fraction to BigNumber or vice versa. Use function bignumber(x) to convert to BigNumber or fraction(x) to convert to Fraction.")}},{from:"Fraction",to:"Complex",convert:function(n){return new e.Complex(n.valueOf(),0)}},{from:"number",to:"Fraction",convert:function(n){var i=new e.Fraction(n);if(i.valueOf()!==n)throw new TypeError("Cannot implicitly convert a number to a Fraction when there will be a loss of precision (value: "+n+"). Use function fraction(x) to convert to Fraction.");return new e.Fraction(n)}},{from:"string",to:"number",convert:function(n){var i=Number(n);if(isNaN(i))throw new Error('Cannot convert "'+n+'" to a number');return i}},{from:"string",to:"BigNumber",convert:function(n){try{return new e.BigNumber(n)}catch{throw new Error('Cannot convert "'+n+'" to BigNumber')}}},{from:"string",to:"Fraction",convert:function(n){try{return new e.Fraction(n)}catch{throw new Error('Cannot convert "'+n+'" to Fraction')}}},{from:"string",to:"Complex",convert:function(n){try{return new e.Complex(n)}catch{throw new Error('Cannot convert "'+n+'" to Complex')}}},{from:"boolean",to:"number",convert:function(n){return+n}},{from:"boolean",to:"BigNumber",convert:function(n){return new e.BigNumber(+n)}},{from:"boolean",to:"Fraction",convert:function(n){return new e.Fraction(+n)}},{from:"boolean",to:"string",convert:function(n){return+n}},{from:"Array",to:"Matrix",convert:function(n){return new e.DenseMatrix(n)}},{from:"Matrix",to:"Array",convert:function(n){return n.valueOf()}}],r}});var po=K((Nf,Kn)=>{function Yn(){}Yn.prototype={on:function(o,e,r){var t=this.e||(this.e={});return(t[o]||(t[o]=[])).push({fn:e,ctx:r}),this},once:function(o,e,r){var t=this;function n(){t.off(o,n),e.apply(r,arguments)}return n._=e,this.on(o,n,r)},emit:function(o){var e=[].slice.call(arguments,1),r=((this.e||(this.e={}))[o]||[]).slice(),t=0,n=r.length;for(t;t<n;t++)r[t].fn.apply(r[t].ctx,e);return this},off:function(o,e){var r=this.e||(this.e={}),t=r[o],n=[];if(t&&e)for(var i=0,a=t.length;i<a;i++)t[i].fn!==e&&t[i].fn._!==e&&n.push(t[i]);return n.length?r[o]=n:delete r[o],this}};Kn.exports=Yn;Kn.exports.TinyEmitter=Yn});var vo=K(mo=>{"use strict";var ou=po();mo.mixin=function(o){var e=new ou;return o.on=e.on.bind(e),o.off=e.off.bind(e),o.once=e.once.bind(e),o.emit=e.emit.bind(e),o}});var $n=K((Lf,go)=>{"use strict";function Ot(o,e,r,t){if(!(this instanceof Ot))throw new SyntaxError("Constructor must be called with the new operator");this.fn=o,this.count=e,this.min=r,this.max=t,this.message="Wrong number of arguments in function "+o+" ("+e+" provided, "+r+(t!=null?"-"+t:"")+" expected)",this.stack=new Error().stack}Ot.prototype=new Error;Ot.prototype.constructor=Error;Ot.prototype.name="ArgumentsError";Ot.prototype.isArgumentsError=!0;go.exports=Ot});var yo=K(ir=>{"use strict";function nr(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?nr=function(r){return typeof r}:nr=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},nr(o)}var bo=ze().lazy,xo=ze().isFactory,su=ze().traverse,au=$n();function uu(o,e,r,t,n){function i(v,b){var y=arguments.length;if(y!==1&&y!==2)throw new au("import",y,1,2);if(b||(b={}),xo(v))h(v,b);else if(Array.isArray(v))v.forEach(function(T){i(T,b)});else if(nr(v)==="object"){for(var S in v)if(v.hasOwnProperty(S)){var w=v[S];c(w)?a(S,w,b):xo(v)?h(v,b):i(w,b)}}else if(!b.silent)throw new TypeError("Factory, Object, or Array expected")}function a(v,b,y){if(y.wrap&&typeof b=="function"&&(b=l(b)),f(n[v])&&f(b)){y.override?b=t(v,b.signatures):b=t(n[v],b),n[v]=b,s(v,b),n.emit("import",v,function(){return b});return}if(n[v]===void 0||y.override){n[v]=b,s(v,b),n.emit("import",v,function(){return b});return}if(!y.silent)throw new Error('Cannot import "'+v+'": already exists')}function s(v,b){b&&typeof b.transform=="function"?(n.expression.transform[v]=b.transform,p(v)&&(n.expression.mathWithTransform[v]=b.transform)):(delete n.expression.transform[v],p(v)&&(n.expression.mathWithTransform[v]=b))}function u(v){delete n.expression.transform[v],p(v)?n.expression.mathWithTransform[v]=n[v]:delete n.expression.mathWithTransform[v]}function l(v){var b=function(){for(var S=[],w=0,T=arguments.length;w<T;w++){var _=arguments[w];S[w]=_&&_.valueOf()}return v.apply(n,S)};return v.transform&&(b.transform=v.transform),b}function h(v,b){if(typeof v.name=="string"){var y=v.name,S=y in n.expression.transform,w=v.path?su(n,v.path):n,T=w.hasOwnProperty(y)?w[y]:void 0,_=function(){var V=r(v);if(V&&typeof V.transform=="function")throw new Error('Transforms cannot be attached to factory functions. Please create a separate function for it with exports.path="expression.transform"');if(f(T)&&f(V))return b.override||(V=t(T,V)),V;if(T===void 0||b.override)return V;if(!b.silent)throw new Error('Cannot import "'+y+'": already exists')};v.lazy!==!1?(bo(w,y,_),S?u(y):(v.path==="expression.transform"||m(v))&&bo(n.expression.mathWithTransform,y,_)):(w[y]=_(),S?u(y):(v.path==="expression.transform"||m(v))&&(n.expression.mathWithTransform[y]=_())),n.emit("import",y,_,v.path)}else r(v)}function c(v){return typeof v=="function"||typeof v=="number"||typeof v=="string"||typeof v=="boolean"||v===null||v&&o.isUnit(v)||v&&o.isComplex(v)||v&&o.isBigNumber(v)||v&&o.isFraction(v)||v&&o.isMatrix(v)||v&&Array.isArray(v)}function f(v){return typeof v=="function"&&nr(v.signatures)==="object"}function p(v){return!g.hasOwnProperty(v)}function m(v){return v.path===void 0&&!g.hasOwnProperty(v.name)}var g={expression:!0,type:!0,docs:!0,error:!0,json:!0,chain:!0};return i}ir.math=!0;ir.name="import";ir.factory=uu;ir.lazy=!0});var Mo=K(Cr=>{"use strict";var rt=ze();function lu(o,e,r,t,n){var i=["Matrix","Array"],a=["number","BigNumber","Fraction"];function s(u){if(u){var l=rt.map(e,rt.clone);wo(u,"matrix",i),wo(u,"number",a),rt.deepExtend(e,u);var h=rt.map(e,rt.clone),c=rt.map(u,rt.clone);return n.emit("config",h,l,c),h}else return rt.map(e,rt.clone)}return s.MATRIX=i,s.NUMBER=a,s}function hu(o,e){return o.indexOf(e)!==-1}function cu(o,e){return o.map(function(r){return r.toLowerCase()}).indexOf(e.toLowerCase())}function wo(o,e,r){if(o[e]!==void 0&&!hu(r,o[e])){var t=cu(r,o[e]);t!==-1?(console.warn('Warning: Wrong casing for configuration option "'+e+'", should be "'+r[t]+'" instead of "'+o[e]+'".'),o[e]=r[t]):console.warn('Warning: Unknown value "'+o[e]+'" for configuration option "'+e+'". Available options: '+r.map(JSON.stringify).join(", ")+".")}}Cr.name="config";Cr.math=!0;Cr.factory=lu});var Ao=K(Eo=>{"use strict";no();var fu=ze().isFactory,pu=fo(),du=vo(),mu=yo(),vu=Mo();Eo.create=function(e){if(typeof Object.create!="function")throw new Error("ES5 not supported by this JavaScript engine. Please load the es5-shim and es5-sham library for compatibility.");var r=[],t=[],n=du.mixin({});n.type={},n.expression={transform:{},mathWithTransform:{}},n.typed=pu.create(n.type);var i={epsilon:1e-12,matrix:"Matrix",number:"number",precision:64,predictable:!1,randomSeed:null};function a(s){if(!fu(s))throw new Error("Factory object with properties `type`, `name`, and `factory` expected");var u=r.indexOf(s),l;return u===-1?(s.math===!0?l=s.factory(n.type,i,a,n.typed,n):l=s.factory(n.type,i,a,n.typed),r.push(s),t.push(l)):l=t[u],l}return n.import=a(mu),n.config=a(vu),n.expression.mathWithTransform.config=n.config,e&&n.config(e),n}});var To=K((Of,So)=>{So.exports=Ao()});var St=K((Uf,Ro)=>{"use strict";Ro.exports=function o(e,r,t){return e&&typeof e.map=="function"?e.map(function(n){return o(n,r,t)}):r(e)}});var Ur=K(Jn=>{"use strict";function Or(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?Or=function(r){return typeof r}:Or=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},Or(o)}function gu(o,e,r,t){var n=t("_typeof",{any:function(a){var s=Or(a);return s==="object"?a===null?"null":Array.isArray(a)?"Array":a instanceof Date?"Date":a instanceof RegExp?"RegExp":o.isBigNumber(a)?"BigNumber":o.isComplex(a)?"Complex":o.isFraction(a)?"Fraction":o.isMatrix(a)?"Matrix":o.isUnit(a)?"Unit":o.isIndex(a)?"Index":o.isRange(a)?"Range":o.isResultSet(a)?"ResultSet":o.isNode(a)?a.type:o.isChain(a)?"Chain":o.isHelp(a)?"Help":"Object":s==="function"?"Function":s}});return n.toTex=void 0,n}Jn.name="typeof";Jn.factory=gu});var Fo=K(Qn=>{"use strict";var bu=St();function xu(o,e,r,t){var n=t("number",{"":function(){return 0},number:function(a){return a},string:function(a){if(a==="NaN")return NaN;var s=Number(a);if(isNaN(s))throw new SyntaxError('String "'+a+'" is no valid number');return s},BigNumber:function(a){return a.toNumber()},Fraction:function(a){return a.valueOf()},Unit:function(a){throw new Error("Second argument with valueless unit expected")},null:function(a){return 0},"Unit, string | Unit":function(a,s){return a.toNumber(s)},"Array | Matrix":function(a){return bu(a,n)}});return n.toTex={0:"0",1:"\\left(${args[0]}\\right)",2:"\\left(\\left(${args[0]}\\right)${args[1]}\\right)"},n}Qn.name="number";Qn.factory=xu});var Po=K(Zn=>{"use strict";var yu=St();function wu(o,e,r,t){var n=t("bignumber",{"":function(){return new o.BigNumber(0)},number:function(a){return new o.BigNumber(a+"")},string:function(a){return new o.BigNumber(a)},BigNumber:function(a){return a},Fraction:function(a){return new o.BigNumber(a.n).div(a.d).times(a.s)},null:function(a){return new o.BigNumber(0)},"Array | Matrix":function(a){return yu(a,n)}});return n.toTex={0:"0",1:"\\left(${args[0]}\\right)"},n}Zn.name="bignumber";Zn.factory=wu});var _o=K(ei=>{"use strict";var Mu=St();function Eu(o,e,r,t){var n=t("fraction",{number:function(a){if(!isFinite(a)||isNaN(a))throw new Error(a+" cannot be represented as a fraction");return new o.Fraction(a)},string:function(a){return new o.Fraction(a)},"number, number":function(a,s){return new o.Fraction(a,s)},null:function(a){return new o.Fraction(0)},BigNumber:function(a){return new o.Fraction(a.toString())},Fraction:function(a){return a},Object:function(a){return new o.Fraction(a)},"Array | Matrix":function(a){return Mu(a,n)}});return n}ei.name="fraction";ei.factory=Eu});var No=K(Br=>{"use strict";function Au(o,e,r,t){var n=r(Ur()),i={string:!0,number:!0,BigNumber:!0,Fraction:!0},a={number:r(Fo()),BigNumber:r(Po()),Fraction:r(_o())},s=function(l,h){var c=n(l);if(!(c in i))throw new TypeError("Cannot convert "+l+' of type "'+c+'"; valid input types are '+Object.keys(i).join(", "));if(!(h in a))throw new TypeError("Cannot convert "+l+' to type "'+h+'"; valid output types are '+Object.keys(a).join(", "));return h===c?l:a[h](l)};return s.toTex=function(u,l){return u.args[0].toTex()},s}Br.path="type";Br.name="_numeric";Br.factory=Au});var Ce=K(Tt=>{"use strict";function or(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?or=function(r){return typeof r}:or=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},or(o)}var ti=ze().hasOwnProperty;function Su(o,e){if(ii(o)&&ri(o,e))return o[e];throw typeof o[e]=="function"&&ni(o,e)?new Error('Cannot access method "'+e+'" as a property'):new Error('No access to property "'+e+'"')}function Tu(o,e,r){if(ii(o)&&ri(o,e))return o[e]=r,r;throw new Error('No access to property "'+e+'"')}function ri(o,e){return!o||or(o)!=="object"?!1:ti(Fu,e)?!0:!(e in Object.prototype||e in Function.prototype)}function Ru(o,e){if(!ni(o,e))throw new Error('No access to method "'+e+'"')}function ni(o,e){return!o||typeof o[e]!="function"||ti(o,e)&&Object.getPrototypeOf&&e in Object.getPrototypeOf(o)?!1:ti(Pu,e)?!0:!(e in Object.prototype||e in Function.prototype)}function ii(o){return or(o)==="object"&&o&&o.constructor===Object}var Fu={length:!0,name:!0},Pu={toString:!0,valueOf:!0,toLocaleString:!0};Tt.getSafeProperty=Su;Tt.setSafeProperty=Tu;Tt.isSafeProperty=ri;Tt.validateSafeMethod=Ru;Tt.isSafeMethod=ni;Tt.isPlainObject=ii});var oi=K((Hf,ko)=>{"use strict";ko.exports={end:!0}});var Oe=K(sr=>{"use strict";function nt(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?nt=function(r){return typeof r}:nt=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},nt(o)}var _u=oi(),Nu=ze().deepEqual,ku=ze().hasOwnProperty;function Lu(o,e,r,t,n){function i(){if(!(this instanceof i))throw new SyntaxError("Constructor must be called with the new operator")}i.prototype.eval=function(s){return this.compile().eval(s)},i.prototype.type="Node",i.prototype.isNode=!0,i.prototype.comment="",i.prototype.compile=function(){var s=this._compile(n.expression.mathWithTransform,{}),u={},l=null;return{eval:function(c){var f=c||{};return a(f),s(f,u,l)}}},i.prototype._compile=function(s,u){throw new Error("Method _compile should be implemented by type "+this.type)},i.prototype.forEach=function(s){throw new Error("Cannot run forEach on a Node interface")},i.prototype.map=function(s){throw new Error("Cannot run map on a Node interface")},i.prototype._ifNode=function(s){if(!o.isNode(s))throw new TypeError("Callback function must return a Node");return s},i.prototype.traverse=function(s){s(this,null,null);function u(l,h){l.forEach(function(c,f,p){h(c,f,p),u(c,h)})}u(this,s)},i.prototype.transform=function(s){function u(h,c){return h.map(function(f,p,m){var g=c(f,p,m);return u(g,c)})}var l=s(this,null,null);return u(l,s)},i.prototype.filter=function(s){var u=[];return this.traverse(function(l,h,c){s(l,h,c)&&u.push(l)}),u},i.prototype.find=function(){throw new Error("Function Node.find is deprecated. Use Node.filter instead.")},i.prototype.match=function(){throw new Error("Function Node.match is deprecated. See functions Node.filter, Node.transform, Node.traverse.")},i.prototype.clone=function(){throw new Error("Cannot clone a Node interface")},i.prototype.cloneDeep=function(){return this.map(function(s){return s.cloneDeep()})},i.prototype.equals=function(s){return s?Nu(this,s):!1},i.prototype.toString=function(s){var u;if(s&&nt(s)==="object")switch(nt(s.handler)){case"object":case"undefined":break;case"function":u=s.handler(this,s);break;default:throw new TypeError("Object or function expected as callback")}return typeof u<"u"?u:this._toString(s)},i.prototype.toJSON=function(){throw new Error("Cannot serialize object: toJSON not implemented by "+this.type)},i.prototype.toHTML=function(s){var u;if(s&&nt(s)==="object")switch(nt(s.handler)){case"object":case"undefined":break;case"function":u=s.handler(this,s);break;default:throw new TypeError("Object or function expected as callback")}return typeof u<"u"?u:this.toHTML(s)},i.prototype._toString=function(){throw new Error("_toString not implemented for "+this.type)},i.prototype.toTex=function(s){var u;if(s&&nt(s)==="object")switch(nt(s.handler)){case"object":case"undefined":break;case"function":u=s.handler(this,s);break;default:throw new TypeError("Object or function expected as callback")}return typeof u<"u"?u:this._toTex(s)},i.prototype._toTex=function(s){throw new Error("_toTex not implemented for "+this.type)},i.prototype.getIdentifier=function(){return this.type},i.prototype.getContent=function(){return this};function a(s){for(var u in s)if(ku(s,u)&&u in _u)throw new Error('Scope contains an illegal symbol, "'+u+'" is a reserved keyword')}return i}sr.name="Node";sr.path="expression.node";sr.math=!0;sr.factory=Lu});var si=K((jf,Lo)=>{"use strict";function Ut(o,e,r){if(!(this instanceof Ut))throw new SyntaxError("Constructor must be called with the new operator");this.index=o,arguments.length<3?(this.min=0,this.max=e):(this.min=e,this.max=r),this.min!==void 0&&this.index<this.min?this.message="Index out of range ("+this.index+" < "+this.min+")":this.max!==void 0&&this.index>=this.max?this.message="Index out of range ("+this.index+" > "+(this.max-1)+")":this.message="Index out of range ("+this.index+")",this.stack=new Error().stack}Ut.prototype=new RangeError;Ut.prototype.constructor=RangeError;Ut.prototype.name="IndexError";Ut.prototype.isIndexError=!0;Lo.exports=Ut});var ai=K(Io=>{"use strict";var Iu=si();Io.transform=function(o){return o&&o.isIndexError?new Iu(o.index+1,o.min+1,o.max!==void 0?o.max+1:void 0):o}});var Do=K(Qe=>{"use strict";var Du=ze();Qe.format=function(o,e){if(typeof e=="function")return e(o);if(!o.isFinite())return o.isNaN()?"NaN":o.gt(0)?"Infinity":"-Infinity";var r="auto",t;switch(e!==void 0&&(e.notation&&(r=e.notation),typeof e=="number"?t=e:e.precision&&(t=e.precision)),r){case"fixed":return Qe.toFixed(o,t);case"exponential":return Qe.toExponential(o,t);case"engineering":return Qe.toEngineering(o,t);case"auto":if(e&&e.exponential&&(e.exponential.lower!==void 0||e.exponential.upper!==void 0)){var n=Du.map(e,function(l){return l});return n.exponential=void 0,e.exponential.lower!==void 0&&(n.lowerExp=Math.round(Math.log(e.exponential.lower)/Math.LN10)),e.exponential.upper!==void 0&&(n.upperExp=Math.round(Math.log(e.exponential.upper)/Math.LN10)),console.warn("Deprecation warning: Formatting options exponential.lower and exponential.upper (minimum and maximum value) are replaced with exponential.lowerExp and exponential.upperExp (minimum and maximum exponent) since version 4.0.0. Replace "+JSON.stringify(e)+" with "+JSON.stringify(n)),Qe.format(o,n)}var i=e&&e.lowerExp!==void 0?e.lowerExp:-3,a=e&&e.upperExp!==void 0?e.upperExp:5;if(o.isZero())return"0";var s,u=o.e;return u>=i&&u<a?s=o.toSignificantDigits(t).toFixed():s=Qe.toExponential(o,t),s.replace(/((\.\d*?)(0+))($|e)/,function(){var l=arguments[2],h=arguments[4];return l!=="."?l+h:h});default:throw new Error('Unknown notation "'+r+'". Choose "auto", "exponential", or "fixed".')}};Qe.toEngineering=function(o,e){var r=o.e,t=r%3===0?r:r<0?r-3-r%3:r-r%3,n=o.mul(Math.pow(10,-t)),i=n.toPrecision(e);return i.indexOf("e")!==-1&&(i=n.toString()),i+"e"+(r>=0?"+":"")+t.toString()};Qe.toExponential=function(o,e){return e!==void 0?o.toExponential(e-1):o.toExponential()};Qe.toFixed=function(o,e){return o.toFixed(e)}});var Xe=K(it=>{"use strict";function ar(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?ar=function(r){return typeof r}:ar=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},ar(o)}var Cu=rr().format,Ou=Do().format,Uu=Lr();it.isString=function(o){return typeof o=="string"};it.endsWith=function(o,e){var r=o.length-e.length,t=o.length;return o.substring(r,t)===e};it.format=function(o,e){if(typeof o=="number")return Cu(o,e);if(Uu(o))return Ou(o,e);if(Bu(o))return!e||e.fraction!=="decimal"?o.s*o.n+"/"+o.d:o.toString();if(Array.isArray(o))return Co(o,e);if(it.isString(o))return'"'+o+'"';if(typeof o=="function")return o.syntax?String(o.syntax):"function";if(o&&ar(o)==="object"){if(typeof o.format=="function")return o.format(e);if(o&&o.toString()!=={}.toString())return o.toString();var r=[];for(var t in o)o.hasOwnProperty(t)&&r.push('"'+t+'": '+it.format(o[t],e));return"{"+r.join(", ")+"}"}return String(o)};it.stringify=function(o){for(var e=String(o),r="",t=0;t<e.length;){var n=e.charAt(t);n==="\\"?(r+=n,t++,n=e.charAt(t),(n===""||'"\\/bfnrtu'.indexOf(n)===-1)&&(r+="\\"),r+=n):n==='"'?r+='\\"':r+=n,t++}return'"'+r+'"'};it.escape=function(o){var e=String(o);return e=e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),e};function Co(o,e){if(Array.isArray(o)){for(var r="[",t=o.length,n=0;n<t;n++)n!==0&&(r+=", "),r+=Co(o[n],e);return r+="]",r}else return it.format(o,e)}function Bu(o){return o&&ar(o)==="object"&&typeof o.s=="number"&&typeof o.n=="number"&&typeof o.d=="number"||!1}});var ui=K((Jf,Oo)=>{"use strict";function Bt(o,e,r){if(!(this instanceof Bt))throw new SyntaxError("Constructor must be called with the new operator");this.actual=o,this.expected=e,this.relation=r,this.message="Dimension mismatch ("+(Array.isArray(o)?"["+o.join(", ")+"]":o)+" "+(this.relation||"!=")+" "+(Array.isArray(e)?"["+e.join(", ")+"]":e)+")",this.stack=new Error().stack}Bt.prototype=new RangeError;Bt.prototype.constructor=RangeError;Bt.prototype.name="DimensionError";Bt.prototype.isDimensionError=!0;Oo.exports=Bt});var Ze=K(Le=>{"use strict";Object.defineProperty(Le,"__esModule",{value:!0});Le.size=ht;Le.validate=Vu;Le.validateIndex=qu;Le.resize=Wu;Le.reshape=Hu;Le.squeeze=ju;Le.unsqueeze=Yu;Le.flatten=zo;Le.map=Ku;Le.forEach=$u;Le.filter=Ju;Le.filterRegExp=Qu;Le.join=Zu;Le.identify=el;Le.generalize=tl;var Gr=zr(rr()),Gu=zr(Xe()),lt=zr(ui()),zu=zr(si());function zr(o){return o&&o.__esModule?o:{default:o}}function ht(o){for(var e=[];Array.isArray(o);)e.push(o.length),o=o[0];return e}function Uo(o,e,r){var t,n=o.length;if(n!==e[r])throw new lt.default(n,e[r]);if(r<e.length-1){var i=r+1;for(t=0;t<n;t++){var a=o[t];if(!Array.isArray(a))throw new lt.default(e.length-1,e.length,"<");Uo(o[t],e,i)}}else for(t=0;t<n;t++)if(Array.isArray(o[t]))throw new lt.default(e.length+1,e.length,">")}function Vu(o,e){var r=e.length===0;if(r){if(Array.isArray(o))throw new lt.default(o.length,0)}else Uo(o,e,0)}function qu(o,e){if(!Gr.default.isNumber(o)||!Gr.default.isInteger(o))throw new TypeError("Index must be an integer (value: "+o+")");if(o<0||typeof e=="number"&&o>=e)throw new zu.default(o,e)}function Wu(o,e,r){if(!Array.isArray(o)||!Array.isArray(e))throw new TypeError("Array expected");if(e.length===0)throw new Error("Resizing to scalar is not supported");e.forEach(function(n){if(!Gr.default.isNumber(n)||!Gr.default.isInteger(n)||n<0)throw new TypeError("Invalid size, must contain positive integers (size: "+Gu.default.format(e)+")")});var t=r!==void 0?r:0;return li(o,e,0,t),o}function li(o,e,r,t){var n,i,a=o.length,s=e[r],u=Math.min(a,s);if(o.length=s,r<e.length-1){var l=r+1;for(n=0;n<u;n++)i=o[n],Array.isArray(i)||(i=[i],o[n]=i),li(i,e,l,t);for(n=u;n<s;n++)i=[],o[n]=i,li(i,e,l,t)}else{for(n=0;n<u;n++)for(;Array.isArray(o[n]);)o[n]=o[n][0];for(n=u;n<s;n++)o[n]=t}}function Hu(o,e){var r=zo(o),t;function n(s){return s.reduce(function(u,l){return u*l})}if(!Array.isArray(o)||!Array.isArray(e))throw new TypeError("Array expected");if(e.length===0)throw new lt.default(0,n(ht(o)),"!=");for(var i=1,a=0;a<e.length;a++)i*=e[a];if(r.length!==i)throw new lt.default(n(e),n(ht(o)),"!=");try{t=Xu(r,e)}catch(s){throw s instanceof lt.default?new lt.default(n(e),n(ht(o)),"!="):s}return t}function Xu(o,e){for(var r=o,t,n=e.length-1;n>0;n--){var i=e[n];t=[];for(var a=r.length/i,s=0;s<a;s++)t.push(r.slice(s*i,(s+1)*i));r=t}return r}function ju(o,e){for(var r=e||ht(o);Array.isArray(o)&&o.length===1;)o=o[0],r.shift();for(var t=r.length;r[t-1]===1;)t--;return t<r.length&&(o=Bo(o,t,0),r.length=t),o}function Bo(o,e,r){var t,n;if(r<e){var i=r+1;for(t=0,n=o.length;t<n;t++)o[t]=Bo(o[t],e,i)}else for(;Array.isArray(o);)o=o[0];return o}function Yu(o,e,r,t){var n=t||ht(o);if(r)for(var i=0;i<r;i++)o=[o],n.unshift(1);for(o=Go(o,e,0);n.length<e;)n.push(1);return o}function Go(o,e,r){var t,n;if(Array.isArray(o)){var i=r+1;for(t=0,n=o.length;t<n;t++)o[t]=Go(o[t],e,i)}else for(var a=r;a<e;a++)o=[o];return o}function zo(o){if(!Array.isArray(o))return o;var e=[];return o.forEach(function r(t){Array.isArray(t)?t.forEach(r):e.push(t)}),e}function Ku(o,e){return Array.prototype.map.call(o,e)}function $u(o,e){Array.prototype.forEach.call(o,e)}function Ju(o,e){if(ht(o).length!==1)throw new Error("Only one dimensional matrices supported");return Array.prototype.filter.call(o,e)}function Qu(o,e){if(ht(o).length!==1)throw new Error("Only one dimensional matrices supported");return Array.prototype.filter.call(o,function(r){return e.test(r)})}function Zu(o,e){return Array.prototype.join.call(o,e)}function el(o){if(!Array.isArray(o))throw new TypeError("Array input expected");if(o.length===0)return o;var e=[],r=0;e[0]={value:o[0],identifier:0};for(var t=1;t<o.length;t++)o[t]===o[t-1]?r++:r=0,e.push({value:o[t],identifier:r});return e}function tl(o){if(!Array.isArray(o))throw new TypeError("Array input expected");if(o.length===0)return o;for(var e=[],r=0;r<o.length;r++)e.push(o[r].value);return e}});var ci=K(hi=>{"use strict";function rl(o,e,r,t){var n=t("matrix",{"":function(){return i([])},string:function(s){return i([],s)},"string, string":function(s,u){return i([],s,u)},Array:function(s){return i(s)},Matrix:function(s){return i(s,s.storage())},"Array | Matrix, string":i,"Array | Matrix, string, string":i});return n.toTex={0:"\\begin{bmatrix}\\end{bmatrix}",1:"\\left(${args[0]}\\right)",2:"\\left(${args[0]}\\right)"},n;function i(a,s,u){var l=o.Matrix.storage(s||"default");return new l(a,u)}}hi.name="matrix";hi.factory=rl});var di=K(pi=>{"use strict";var fi=ze().clone,Vr=Ze().validateIndex,nl=Ce().getSafeProperty,il=Ce().setSafeProperty,ur=ui();function ol(o,e,r,t){var n=r(ci()),i=t("subset",{"Array, Index":function(l,h){var c=n(l),f=c.subset(h);return h.isScalar()?f:f.valueOf()},"Matrix, Index":function(l,h){return l.subset(h)},"Object, Index":sl,"string, Index":a,"Array, Index, any":function(l,h,c){return n(fi(l)).subset(h,c,void 0).valueOf()},"Array, Index, any, any":function(l,h,c,f){return n(fi(l)).subset(h,c,f).valueOf()},"Matrix, Index, any":function(l,h,c){return l.clone().subset(h,c)},"Matrix, Index, any, any":function(l,h,c,f){return l.clone().subset(h,c,f)},"string, Index, string":s,"string, Index, string, string":s,"Object, Index, any":al});return i.toTex=void 0,i;function a(u,l){if(!o.isIndex(l))throw new TypeError("Index expected");if(l.size().length!==1)throw new ur(l.size().length,1);var h=u.length;Vr(l.min()[0],h),Vr(l.max()[0],h);var c=l.dimension(0),f="";return c.forEach(function(p){f+=u.charAt(p)}),f}function s(u,l,h,c){if(!l||l.isIndex!==!0)throw new TypeError("Index expected");if(l.size().length!==1)throw new ur(l.size().length,1);if(c!==void 0){if(typeof c!="string"||c.length!==1)throw new TypeError("Single character expected as defaultValue")}else c=" ";var f=l.dimension(0),p=f.size()[0];if(p!==h.length)throw new ur(f.size()[0],h.length);var m=u.length;Vr(l.min()[0]),Vr(l.max()[0]);for(var g=[],v=0;v<m;v++)g[v]=u.charAt(v);if(f.forEach(function(S,w){g[S]=h.charAt(w[0])}),g.length>m)for(var b=m-1,y=g.length;b<y;b++)g[b]||(g[b]=c);return g.join("")}}function sl(o,e){if(e.size().length!==1)throw new ur(e.size(),1);var r=e.dimension(0);if(typeof r!="string")throw new TypeError("String expected as index to retrieve an object property");return nl(o,r)}function al(o,e,r){if(e.size().length!==1)throw new ur(e.size(),1);var t=e.dimension(0);if(typeof t!="string")throw new TypeError("String expected as index to retrieve an object property");var n=fi(o);return il(n,t,r),n}pi.name="subset";pi.factory=ol});var mi=K(Vo=>{"use strict";function qr(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?qr=function(r){return typeof r}:qr=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},qr(o)}var ul=ai().transform,ll=Ce().getSafeProperty;function hl(o,e,r,t){var n=r(di());return function(a,s){try{if(Array.isArray(a))return n(a,s);if(a&&typeof a.subset=="function")return a.subset(s);if(typeof a=="string")return n(a,s);if(qr(a)==="object"){if(!s.isObjectProperty())throw new TypeError("Cannot apply a numeric index as object property");return ll(a,s.getObjectProperty())}else throw new TypeError("Cannot apply index: unsupported type of object")}catch(u){throw ul(u)}}}Vo.factory=hl});var qo=K(Wr=>{"use strict";var cl=Ce().getSafeProperty;function fl(o,e,r,t){var n=r(Oe()),i=r(mi());function a(u,l){if(!(this instanceof a))throw new SyntaxError("Constructor must be called with the new operator");if(!o.isNode(u))throw new TypeError('Node expected for parameter "object"');if(!o.isIndexNode(l))throw new TypeError('IndexNode expected for parameter "index"');this.object=u||null,this.index=l,Object.defineProperty(this,"name",{get:function(){return this.index?this.index.isObjectProperty()?this.index.getObjectProperty():"":this.object.name||""}.bind(this),set:function(){throw new Error("Cannot assign a new name, name is read-only")}})}a.prototype=new n,a.prototype.type="AccessorNode",a.prototype.isAccessorNode=!0,a.prototype._compile=function(u,l){var h=this.object._compile(u,l),c=this.index._compile(u,l);if(this.index.isObjectProperty()){var f=this.index.getObjectProperty();return function(m,g,v){return cl(h(m,g,v),f)}}else return function(m,g,v){var b=h(m,g,v),y=c(m,g,b);return i(b,y)}},a.prototype.forEach=function(u){u(this.object,"object",this),u(this.index,"index",this)},a.prototype.map=function(u){return new a(this._ifNode(u(this.object,"object",this)),this._ifNode(u(this.index,"index",this)))},a.prototype.clone=function(){return new a(this.object,this.index)},a.prototype._toString=function(u){var l=this.object.toString(u);return s(this.object)&&(l="("+l+")"),l+this.index.toString(u)},a.prototype.toHTML=function(u){var l=this.object.toHTML(u);return s(this.object)&&(l='<span class="math-parenthesis math-round-parenthesis">(</span>'+l+'<span class="math-parenthesis math-round-parenthesis">)</span>'),l+this.index.toHTML(u)},a.prototype._toTex=function(u){var l=this.object.toTex(u);return s(this.object)&&(l="\\left(' + object + '\\right)"),l+this.index.toTex(u)},a.prototype.toJSON=function(){return{mathjs:"AccessorNode",object:this.object,index:this.index}},a.fromJSON=function(u){return new a(u.object,u.index)};function s(u){return!(o.isAccessorNode(u)||o.isArrayNode(u)||o.isConstantNode(u)||o.isFunctionNode(u)||o.isObjectNode(u)||o.isParenthesisNode(u)||o.isSymbolNode(u))}return a}Wr.name="AccessorNode";Wr.path="expression.node";Wr.factory=fl});var Wo=K(Hr=>{"use strict";var vi=Ze().map;function pl(o,e,r,t){var n=r(Oe());function i(a){if(!(this instanceof i))throw new SyntaxError("Constructor must be called with the new operator");if(this.items=a||[],!Array.isArray(this.items)||!this.items.every(o.isNode))throw new TypeError("Array containing Nodes expected");var s=function(){throw new Error("Property `ArrayNode.nodes` is deprecated, use `ArrayNode.items` instead")};Object.defineProperty(this,"nodes",{get:s,set:s})}return i.prototype=new n,i.prototype.type="ArrayNode",i.prototype.isArrayNode=!0,i.prototype._compile=function(a,s){var u=vi(this.items,function(c){return c._compile(a,s)}),l=a.config().matrix!=="Array";if(l){var h=a.matrix;return function(f,p,m){return h(vi(u,function(g){return g(f,p,m)}))}}else return function(f,p,m){return vi(u,function(g){return g(f,p,m)})}},i.prototype.forEach=function(a){for(var s=0;s<this.items.length;s++){var u=this.items[s];a(u,"items["+s+"]",this)}},i.prototype.map=function(a){for(var s=[],u=0;u<this.items.length;u++)s[u]=this._ifNode(a(this.items[u],"items["+u+"]",this));return new i(s)},i.prototype.clone=function(){return new i(this.items.slice(0))},i.prototype._toString=function(a){var s=this.items.map(function(u){return u.toString(a)});return"["+s.join(", ")+"]"},i.prototype.toJSON=function(){return{mathjs:"ArrayNode",items:this.items}},i.fromJSON=function(a){return new i(a.items)},i.prototype.toHTML=function(a){var s=this.items.map(function(u){return u.toHTML(a)});return'<span class="math-parenthesis math-square-parenthesis">[</span>'+s.join('<span class="math-separator">,</span>')+'<span class="math-parenthesis math-square-parenthesis">]</span>'},i.prototype._toTex=function(a){var s="\\begin{bmatrix}";return this.items.forEach(function(u){u.items?s+=u.items.map(function(l){return l.toTex(a)}).join("&"):s+=u.toTex(a),s+="\\\\"}),s+="\\end{bmatrix}",s},i}Hr.name="ArrayNode";Hr.path="expression.node";Hr.factory=pl});var Xo=K(Ho=>{"use strict";function Xr(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?Xr=function(r){return typeof r}:Xr=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},Xr(o)}var dl=ai().transform,ml=Ce().setSafeProperty;function vl(o,e,r,t){var n=r(di()),i=r(ci());return function(s,u,l){try{if(Array.isArray(s))return i(s).subset(u,l).valueOf();if(s&&typeof s.subset=="function")return s.subset(u,l);if(typeof s=="string")return n(s,u,l);if(Xr(s)==="object"){if(!u.isObjectProperty())throw TypeError("Cannot apply a numeric index as object property");return ml(s,u.getObjectProperty(),l),s}else throw new TypeError("Cannot apply index: unsupported type of object")}catch(h){throw dl(h)}}}Ho.factory=vl});var Rt=K((op,hr)=>{"use strict";var lr=[{AssignmentNode:{},FunctionAssignmentNode:{}},{ConditionalNode:{latexLeftParens:!1,latexRightParens:!1,latexParens:!1}},{"OperatorNode:or":{associativity:"left",associativeWith:[]}},{"OperatorNode:xor":{associativity:"left",associativeWith:[]}},{"OperatorNode:and":{associativity:"left",associativeWith:[]}},{"OperatorNode:bitOr":{associativity:"left",associativeWith:[]}},{"OperatorNode:bitXor":{associativity:"left",associativeWith:[]}},{"OperatorNode:bitAnd":{associativity:"left",associativeWith:[]}},{"OperatorNode:equal":{associativity:"left",associativeWith:[]},"OperatorNode:unequal":{associativity:"left",associativeWith:[]},"OperatorNode:smaller":{associativity:"left",associativeWith:[]},"OperatorNode:larger":{associativity:"left",associativeWith:[]},"OperatorNode:smallerEq":{associativity:"left",associativeWith:[]},"OperatorNode:largerEq":{associativity:"left",associativeWith:[]},RelationalNode:{associativity:"left",associativeWith:[]}},{"OperatorNode:leftShift":{associativity:"left",associativeWith:[]},"OperatorNode:rightArithShift":{associativity:"left",associativeWith:[]},"OperatorNode:rightLogShift":{associativity:"left",associativeWith:[]}},{"OperatorNode:to":{associativity:"left",associativeWith:[]}},{RangeNode:{}},{"OperatorNode:add":{associativity:"left",associativeWith:["OperatorNode:add","OperatorNode:subtract"]},"OperatorNode:subtract":{associativity:"left",associativeWith:[]}},{"OperatorNode:multiply":{associativity:"left",associativeWith:["OperatorNode:multiply","OperatorNode:divide","Operator:dotMultiply","Operator:dotDivide"]},"OperatorNode:divide":{associativity:"left",associativeWith:[],latexLeftParens:!1,latexRightParens:!1,latexParens:!1},"OperatorNode:dotMultiply":{associativity:"left",associativeWith:["OperatorNode:multiply","OperatorNode:divide","OperatorNode:dotMultiply","OperatorNode:doDivide"]},"OperatorNode:dotDivide":{associativity:"left",associativeWith:[]},"OperatorNode:mod":{associativity:"left",associativeWith:[]}},{"OperatorNode:unaryPlus":{associativity:"right"},"OperatorNode:unaryMinus":{associativity:"right"},"OperatorNode:bitNot":{associativity:"right"},"OperatorNode:not":{associativity:"right"}},{"OperatorNode:pow":{associativity:"right",associativeWith:[],latexRightParens:!1},"OperatorNode:dotPow":{associativity:"right",associativeWith:[]}},{"OperatorNode:factorial":{associativity:"left"}},{"OperatorNode:transpose":{associativity:"left"}}];function gi(o,e){var r=o;e!=="keep"&&(r=o.getContent());for(var t=r.getIdentifier(),n=0;n<lr.length;n++)if(t in lr[n])return n;return null}function gl(o,e){var r=o;e!=="keep"&&(r=o.getContent());var t=r.getIdentifier(),n=gi(r,e);if(n===null)return null;var i=lr[n][t];if(i.hasOwnProperty("associativity")){if(i.associativity==="left")return"left";if(i.associativity==="right")return"right";throw Error("'"+t+"' has the invalid associativity '"+i.associativity+"'.")}return null}function bl(o,e,r){var t=r!=="keep"?o.getContent():o,n=r!=="keep"?o.getContent():e,i=t.getIdentifier(),a=n.getIdentifier(),s=gi(t,r);if(s===null)return null;var u=lr[s][i];if(u.hasOwnProperty("associativeWith")&&u.associativeWith instanceof Array){for(var l=0;l<u.associativeWith.length;l++)if(u.associativeWith[l]===a)return!0;return!1}return null}hr.exports.properties=lr;hr.exports.getPrecedence=gi;hr.exports.getAssociativity=gl;hr.exports.isAssociativeWith=bl});var jo=K(Yr=>{"use strict";var xl=Ce().getSafeProperty,jr=Ce().setSafeProperty;function yl(o,e,r,t){var n=r(Oe()),i=r(Xo()),a=r(mi()),s=Rt();function u(h,c,f){if(!(this instanceof u))throw new SyntaxError("Constructor must be called with the new operator");if(this.object=h,this.index=f?c:null,this.value=f||c,!o.isSymbolNode(h)&&!o.isAccessorNode(h))throw new TypeError('SymbolNode or AccessorNode expected as "object"');if(o.isSymbolNode(h)&&h.name==="end")throw new Error('Cannot assign to symbol "end"');if(this.index&&!o.isIndexNode(this.index))throw new TypeError('IndexNode expected as "index"');if(!o.isNode(this.value))throw new TypeError('Node expected as "value"');Object.defineProperty(this,"name",{get:function(){return this.index?this.index.isObjectProperty()?this.index.getObjectProperty():"":this.object.name||""}.bind(this),set:function(){throw new Error("Cannot assign a new name, name is read-only")}})}u.prototype=new n,u.prototype.type="AssignmentNode",u.prototype.isAssignmentNode=!0,u.prototype._compile=function(h,c){var f=this.object._compile(h,c),p=this.index?this.index._compile(h,c):null,m=this.value._compile(h,c),g=this.object.name;if(this.index)if(this.index.isObjectProperty()){var v=this.index.getObjectProperty();return function(T,_,U){var V=f(T,_,U),O=m(T,_,U);return jr(V,v,O)}}else{if(o.isSymbolNode(this.object))return function(T,_,U){var V=f(T,_,U),O=m(T,_,U),F=p(T,_,V);return jr(T,g,i(V,F,O)),O};var b=this.object.object._compile(h,c);if(this.object.index.isObjectProperty()){var y=this.object.index.getObjectProperty();return function(T,_,U){var V=b(T,_,U),O=xl(V,y),F=p(T,_,O),R=m(T,_,U);return jr(V,y,i(O,F,R)),R}}else{var S=this.object.index._compile(h,c);return function(T,_,U){var V=b(T,_,U),O=S(T,_,V),F=a(V,O),R=p(T,_,F),P=m(T,_,U);return i(V,O,i(F,R,P)),P}}}else{if(!o.isSymbolNode(this.object))throw new TypeError("SymbolNode expected as object");return function(T,_,U){return jr(T,g,m(T,_,U))}}},u.prototype.forEach=function(h){h(this.object,"object",this),this.index&&h(this.index,"index",this),h(this.value,"value",this)},u.prototype.map=function(h){var c=this._ifNode(h(this.object,"object",this)),f=this.index?this._ifNode(h(this.index,"index",this)):null,p=this._ifNode(h(this.value,"value",this));return new u(c,f,p)},u.prototype.clone=function(){return new u(this.object,this.index,this.value)};function l(h,c){c||(c="keep");var f=s.getPrecedence(h,c),p=s.getPrecedence(h.value,c);return c==="all"||p!==null&&p<=f}return u.prototype._toString=function(h){var c=this.object.toString(h),f=this.index?this.index.toString(h):"",p=this.value.toString(h);return l(this,h&&h.parenthesis)&&(p="("+p+")"),c+f+" = "+p},u.prototype.toJSON=function(){return{mathjs:"AssignmentNode",object:this.object,index:this.index,value:this.value}},u.fromJSON=function(h){return new u(h.object,h.index,h.value)},u.prototype.toHTML=function(h){var c=this.object.toHTML(h),f=this.index?this.index.toHTML(h):"",p=this.value.toHTML(h);return l(this,h&&h.parenthesis)&&(p='<span class="math-paranthesis math-round-parenthesis">(</span>'+p+'<span class="math-paranthesis math-round-parenthesis">)</span>'),c+f+'<span class="math-operator math-assignment-operator math-variable-assignment-operator math-binary-operator">=</span>'+p},u.prototype._toTex=function(h){var c=this.object.toTex(h),f=this.index?this.index.toTex(h):"",p=this.value.toTex(h);return l(this,h&&h.parenthesis)&&(p="\\left(".concat(p,"\\right)")),c+f+":="+p},u}Yr.name="AssignmentNode";Yr.path="expression.node";Yr.factory=yl});var Yo=K(Kr=>{"use strict";function wl(o,e,r,t){function n(i){if(!(this instanceof n))throw new SyntaxError("Constructor must be called with the new operator");this.entries=i||[]}return n.prototype.type="ResultSet",n.prototype.isResultSet=!0,n.prototype.valueOf=function(){return this.entries},n.prototype.toString=function(){return"["+this.entries.join(", ")+"]"},n.prototype.toJSON=function(){return{mathjs:"ResultSet",entries:this.entries}},n.fromJSON=function(i){return new n(i.entries)},n}Kr.name="ResultSet";Kr.path="type";Kr.factory=wl});var Ko=K($r=>{"use strict";var Ml=Ze().forEach,El=Ze().map;function Al(o,e,r,t){var n=r(Oe()),i=r(Yo());function a(s){if(!(this instanceof a))throw new SyntaxError("Constructor must be called with the new operator");if(!Array.isArray(s))throw new Error("Array expected");this.blocks=s.map(function(u){var l=u&&u.node,h=u&&u.visible!==void 0?u.visible:!0;if(!o.isNode(l))throw new TypeError('Property "node" must be a Node');if(typeof h!="boolean")throw new TypeError('Property "visible" must be a boolean');return{node:l,visible:h}})}return a.prototype=new n,a.prototype.type="BlockNode",a.prototype.isBlockNode=!0,a.prototype._compile=function(s,u){var l=El(this.blocks,function(h){return{eval:h.node._compile(s,u),visible:h.visible}});return function(c,f,p){var m=[];return Ml(l,function(v){var b=v.eval(c,f,p);v.visible&&m.push(b)}),new i(m)}},a.prototype.forEach=function(s){for(var u=0;u<this.blocks.length;u++)s(this.blocks[u].node,"blocks["+u+"].node",this)},a.prototype.map=function(s){for(var u=[],l=0;l<this.blocks.length;l++){var h=this.blocks[l],c=this._ifNode(s(h.node,"blocks["+l+"].node",this));u[l]={node:c,visible:h.visible}}return new a(u)},a.prototype.clone=function(){var s=this.blocks.map(function(u){return{node:u.node,visible:u.visible}});return new a(s)},a.prototype._toString=function(s){return this.blocks.map(function(u){return u.node.toString(s)+(u.visible?"":";")}).join(`
`)},a.prototype.toJSON=function(){return{mathjs:"BlockNode",blocks:this.blocks}},a.fromJSON=function(s){return new a(s.blocks)},a.prototype.toHTML=function(s){return this.blocks.map(function(u){return u.node.toHTML(s)+(u.visible?"":'<span class="math-separator">;</span>')}).join('<span class="math-separator"><br /></span>')},a.prototype._toTex=function(s){return this.blocks.map(function(u){return u.node.toTex(s)+(u.visible?"":";")}).join(`\\;\\;
`)},a}$r.name="BlockNode";$r.path="expression.node";$r.factory=Al});var $o=K(Jr=>{"use strict";var ct=Rt();function Sl(o,e,r,t){var n=r(Oe()),i=r(Ur());function a(u,l,h){if(!(this instanceof a))throw new SyntaxError("Constructor must be called with the new operator");if(!o.isNode(u))throw new TypeError("Parameter condition must be a Node");if(!o.isNode(l))throw new TypeError("Parameter trueExpr must be a Node");if(!o.isNode(h))throw new TypeError("Parameter falseExpr must be a Node");this.condition=u,this.trueExpr=l,this.falseExpr=h}a.prototype=new n,a.prototype.type="ConditionalNode",a.prototype.isConditionalNode=!0,a.prototype._compile=function(u,l){var h=this.condition._compile(u,l),c=this.trueExpr._compile(u,l),f=this.falseExpr._compile(u,l);return function(m,g,v){return s(h(m,g,v))?c(m,g,v):f(m,g,v)}},a.prototype.forEach=function(u){u(this.condition,"condition",this),u(this.trueExpr,"trueExpr",this),u(this.falseExpr,"falseExpr",this)},a.prototype.map=function(u){return new a(this._ifNode(u(this.condition,"condition",this)),this._ifNode(u(this.trueExpr,"trueExpr",this)),this._ifNode(u(this.falseExpr,"falseExpr",this)))},a.prototype.clone=function(){return new a(this.condition,this.trueExpr,this.falseExpr)},a.prototype._toString=function(u){var l=u&&u.parenthesis?u.parenthesis:"keep",h=ct.getPrecedence(this,l),c=this.condition.toString(u),f=ct.getPrecedence(this.condition,l);(l==="all"||this.condition.type==="OperatorNode"||f!==null&&f<=h)&&(c="("+c+")");var p=this.trueExpr.toString(u),m=ct.getPrecedence(this.trueExpr,l);(l==="all"||this.trueExpr.type==="OperatorNode"||m!==null&&m<=h)&&(p="("+p+")");var g=this.falseExpr.toString(u),v=ct.getPrecedence(this.falseExpr,l);return(l==="all"||this.falseExpr.type==="OperatorNode"||v!==null&&v<=h)&&(g="("+g+")"),c+" ? "+p+" : "+g},a.prototype.toJSON=function(){return{mathjs:"ConditionalNode",condition:this.condition,trueExpr:this.trueExpr,falseExpr:this.falseExpr}},a.fromJSON=function(u){return new a(u.condition,u.trueExpr,u.falseExpr)},a.prototype.toHTML=function(u){var l=u&&u.parenthesis?u.parenthesis:"keep",h=ct.getPrecedence(this,l),c=this.condition.toHTML(u),f=ct.getPrecedence(this.condition,l);(l==="all"||this.condition.type==="OperatorNode"||f!==null&&f<=h)&&(c='<span class="math-parenthesis math-round-parenthesis">(</span>'+c+'<span class="math-parenthesis math-round-parenthesis">)</span>');var p=this.trueExpr.toHTML(u),m=ct.getPrecedence(this.trueExpr,l);(l==="all"||this.trueExpr.type==="OperatorNode"||m!==null&&m<=h)&&(p='<span class="math-parenthesis math-round-parenthesis">(</span>'+p+'<span class="math-parenthesis math-round-parenthesis">)</span>');var g=this.falseExpr.toHTML(u),v=ct.getPrecedence(this.falseExpr,l);return(l==="all"||this.falseExpr.type==="OperatorNode"||v!==null&&v<=h)&&(g='<span class="math-parenthesis math-round-parenthesis">(</span>'+g+'<span class="math-parenthesis math-round-parenthesis">)</span>'),c+'<span class="math-operator math-conditional-operator">?</span>'+p+'<span class="math-operator math-conditional-operator">:</span>'+g},a.prototype._toTex=function(u){return"\\begin{cases} {"+this.trueExpr.toTex(u)+"}, &\\quad{\\text{if }\\;"+this.condition.toTex(u)+"}\\\\{"+this.falseExpr.toTex(u)+"}, &\\quad{\\text{otherwise}}\\end{cases}"};function s(u){if(typeof u=="number"||typeof u=="boolean"||typeof u=="string")return!!u;if(u){if(o.isBigNumber(u))return!u.isZero();if(o.isComplex(u))return!!(u.re||u.im);if(o.isUnit(u))return!!u.value}if(u==null)return!1;throw new TypeError('Unsupported type of condition "'+i(u)+'"')}return a}Jr.name="ConditionalNode";Jr.path="expression.node";Jr.factory=Sl});var Qo=K((hp,Jo)=>{"use strict";var bi=Object.assign||function(o){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(o[t]=r[t])}return o},Tl={"{":"\\{","}":"\\}","\\":"\\textbackslash{}","#":"\\#",$:"\\$","%":"\\%","&":"\\&","^":"\\textasciicircum{}",_:"\\_","~":"\\textasciitilde{}"},Rl={"\u2013":"\\--","\u2014":"\\---"," ":"~","	":"\\qquad{}","\r\n":"\\newline{}","\n":"\\newline{}"},Fl=function(e,r){return bi({},e,r)};Jo.exports=function(o){for(var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=e.preserveFormatting,t=r===void 0?!1:r,n=e.escapeMapFn,i=n===void 0?Fl:n,a=String(o),s="",u=i(bi({},Tl),t?bi({},Rl):{}),l=Object.keys(u),h=function(){var f=!1;l.forEach(function(p,m){f||a.length>=p.length&&a.slice(0,p.length)===p&&(s+=u[l[m]],a=a.slice(p.length,a.length),f=!0)}),f||(s+=a.slice(0,1),a=a.slice(1,a.length))};a;)h();return s}});var Ft=K(et=>{"use strict";var Pl=Qo();et.symbols={Alpha:"A",alpha:"\\alpha",Beta:"B",beta:"\\beta",Gamma:"\\Gamma",gamma:"\\gamma",Delta:"\\Delta",delta:"\\delta",Epsilon:"E",epsilon:"\\epsilon",varepsilon:"\\varepsilon",Zeta:"Z",zeta:"\\zeta",Eta:"H",eta:"\\eta",Theta:"\\Theta",theta:"\\theta",vartheta:"\\vartheta",Iota:"I",iota:"\\iota",Kappa:"K",kappa:"\\kappa",varkappa:"\\varkappa",Lambda:"\\Lambda",lambda:"\\lambda",Mu:"M",mu:"\\mu",Nu:"N",nu:"\\nu",Xi:"\\Xi",xi:"\\xi",Omicron:"O",omicron:"o",Pi:"\\Pi",pi:"\\pi",varpi:"\\varpi",Rho:"P",rho:"\\rho",varrho:"\\varrho",Sigma:"\\Sigma",sigma:"\\sigma",varsigma:"\\varsigma",Tau:"T",tau:"\\tau",Upsilon:"\\Upsilon",upsilon:"\\upsilon",Phi:"\\Phi",phi:"\\phi",varphi:"\\varphi",Chi:"X",chi:"\\chi",Psi:"\\Psi",psi:"\\psi",Omega:"\\Omega",omega:"\\omega",true:"\\mathrm{True}",false:"\\mathrm{False}",i:"i",inf:"\\infty",Inf:"\\infty",infinity:"\\infty",Infinity:"\\infty",oo:"\\infty",lim:"\\lim",undefined:"\\mathbf{?}"};et.operators={transpose:"^\\top",ctranspose:"^H",factorial:"!",pow:"^",dotPow:".^\\wedge",unaryPlus:"+",unaryMinus:"-",bitNot:"\\~",not:"\\neg",multiply:"\\cdot",divide:"\\frac",dotMultiply:".\\cdot",dotDivide:".:",mod:"\\mod",add:"+",subtract:"-",to:"\\rightarrow",leftShift:"<<",rightArithShift:">>",rightLogShift:">>>",equal:"=",unequal:"\\neq",smaller:"<",larger:">",smallerEq:"\\leq",largerEq:"\\geq",bitAnd:"\\&",bitXor:"\\underline{|}",bitOr:"|",and:"\\wedge",xor:"\\veebar",or:"\\vee"};et.defaultTemplate="\\mathrm{${name}}\\left(${args}\\right)";var Zo={deg:"^\\circ"};et.escape=function(o){return Pl(o,{preserveFormatting:!0})};et.toSymbol=function(o,e){return e=typeof e>"u"?!1:e,e?Zo.hasOwnProperty(o)?Zo[o]:"\\mathrm{"+et.escape(o)+"}":et.symbols.hasOwnProperty(o)?et.symbols[o]:et.escape(o)}});var es=K(Qr=>{"use strict";var _l=Xe().format,Nl=Ft().escape;function kl(o,e,r,t){var n=r(Oe()),i=r(Ur());function a(s){if(!(this instanceof a))throw new SyntaxError("Constructor must be called with the new operator");if(arguments.length===2)throw new SyntaxError("new ConstantNode(valueStr, valueType) is not supported anymore since math v4.0.0. Use new ConstantNode(value) instead, where value is a non-stringified value.");this.value=s}return a.prototype=new n,a.prototype.type="ConstantNode",a.prototype.isConstantNode=!0,a.prototype._compile=function(s,u){var l=this.value;return function(){return l}},a.prototype.forEach=function(s){},a.prototype.map=function(s){return this.clone()},a.prototype.clone=function(){return new a(this.value)},a.prototype._toString=function(s){return _l(this.value,s)},a.prototype.toHTML=function(s){var u=this._toString(s);switch(i(this.value)){case"number":case"BigNumber":case"Fraction":return'<span class="math-number">'+u+"</span>";case"string":return'<span class="math-string">'+u+"</span>";case"boolean":return'<span class="math-boolean">'+u+"</span>";case"null":return'<span class="math-null-symbol">'+u+"</span>";case"undefined":return'<span class="math-undefined">'+u+"</span>";default:return'<span class="math-symbol">'+u+"</span>"}},a.prototype.toJSON=function(){return{mathjs:"ConstantNode",value:this.value}},a.fromJSON=function(s){return new a(s.value)},a.prototype._toTex=function(s){var u=this._toString(s);switch(i(this.value)){case"string":return"\\mathtt{"+Nl(u)+"}";case"number":case"BigNumber":var l=u.toLowerCase().indexOf("e");return l!==-1?u.substring(0,l)+"\\cdot10^{"+u.substring(l+1)+"}":u;case"Fraction":return this.value.toLatex();default:return u}},a}Qr.name="ConstantNode";Qr.path="expression.node";Qr.factory=kl});var is=K(Zr=>{"use strict";var Ll=oi(),ts=Xe().escape,Il=Ze().forEach,rs=Ze().join,Dl=Ft(),ns=Rt(),Cl=Ce().setSafeProperty;function Ol(o,e,r,t){var n=r(Oe());function i(s,u,l){if(!(this instanceof i))throw new SyntaxError("Constructor must be called with the new operator");if(typeof s!="string")throw new TypeError('String expected for parameter "name"');if(!Array.isArray(u))throw new TypeError('Array containing strings or objects expected for parameter "params"');if(!o.isNode(l))throw new TypeError('Node expected for parameter "expr"');if(s in Ll)throw new Error('Illegal function name, "'+s+'" is a reserved keyword');this.name=s,this.params=u.map(function(h){return h&&h.name||h}),this.types=u.map(function(h){return h&&h.type||"any"}),this.expr=l}i.prototype=new n,i.prototype.type="FunctionAssignmentNode",i.prototype.isFunctionAssignmentNode=!0,i.prototype._compile=function(s,u){var l=Object.create(u);Il(this.params,function(g){l[g]=!0});var h=this.expr._compile(s,l),c=this.name,f=this.params,p=rs(this.types,","),m=c+"("+rs(this.params,", ")+")";return function(v,b,y){var S={};S[p]=function(){for(var T=Object.create(b),_=0;_<f.length;_++)T[f[_]]=arguments[_];return h(v,T,y)};var w=t(c,S);return w.syntax=m,Cl(v,c,w),w}},i.prototype.forEach=function(s){s(this.expr,"expr",this)},i.prototype.map=function(s){var u=this._ifNode(s(this.expr,"expr",this));return new i(this.name,this.params.slice(0),u)},i.prototype.clone=function(){return new i(this.name,this.params.slice(0),this.expr)};function a(s,u){var l=ns.getPrecedence(s,u),h=ns.getPrecedence(s.expr,u);return u==="all"||h!==null&&h<=l}return i.prototype._toString=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=this.expr.toString(s);return a(this,u)&&(l="("+l+")"),this.name+"("+this.params.join(", ")+") = "+l},i.prototype.toJSON=function(){var s=this.types;return{mathjs:"FunctionAssignmentNode",name:this.name,params:this.params.map(function(u,l){return{name:u,type:s[l]}}),expr:this.expr}},i.fromJSON=function(s){return new i(s.name,s.params,s.expr)},i.prototype.toHTML=function(s){for(var u=s&&s.parenthesis?s.parenthesis:"keep",l=[],h=0;h<this.params.length;h++)l.push('<span class="math-symbol math-parameter">'+ts(this.params[h])+"</span>");var c=this.expr.toHTML(s);return a(this,u)&&(c='<span class="math-parenthesis math-round-parenthesis">(</span>'+c+'<span class="math-parenthesis math-round-parenthesis">)</span>'),'<span class="math-function">'+ts(this.name)+'</span><span class="math-parenthesis math-round-parenthesis">(</span>'+l.join('<span class="math-separator">,</span>')+'<span class="math-parenthesis math-round-parenthesis">)</span><span class="math-operator math-assignment-operator math-variable-assignment-operator math-binary-operator">=</span>'+c},i.prototype._toTex=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=this.expr.toTex(s);return a(this,u)&&(l="\\left(".concat(l,"\\right)")),"\\mathrm{"+this.name+"}\\left("+this.params.map(Dl.toSymbol).join(",")+"\\right):="+l},i}Zr.name="FunctionAssignmentNode";Zr.path="expression.node";Zr.factory=Ol});var os=K(en=>{"use strict";var cr=rr();function Ul(o,e,r,t){function n(i,a,s){if(!(this instanceof n))throw new SyntaxError("Constructor must be called with the new operator");var u=i!=null,l=a!=null,h=s!=null;if(u){if(o.isBigNumber(i))i=i.toNumber();else if(typeof i!="number")throw new TypeError("Parameter start must be a number")}if(l){if(o.isBigNumber(a))a=a.toNumber();else if(typeof a!="number")throw new TypeError("Parameter end must be a number")}if(h){if(o.isBigNumber(s))s=s.toNumber();else if(typeof s!="number")throw new TypeError("Parameter step must be a number")}this.start=u?parseFloat(i):0,this.end=l?parseFloat(a):0,this.step=h?parseFloat(s):1}return n.prototype.type="Range",n.prototype.isRange=!0,n.parse=function(i){if(typeof i!="string")return null;var a=i.split(":"),s=a.map(function(l){return parseFloat(l)}),u=s.some(function(l){return isNaN(l)});if(u)return null;switch(s.length){case 2:return new n(s[0],s[1]);case 3:return new n(s[0],s[2],s[1]);default:return null}},n.prototype.clone=function(){return new n(this.start,this.end,this.step)},n.prototype.size=function(){var i=0,a=this.start,s=this.step,u=this.end,l=u-a;return cr.sign(s)===cr.sign(l)?i=Math.ceil(l/s):l===0&&(i=0),isNaN(i)&&(i=0),[i]},n.prototype.min=function(){var i=this.size()[0];if(i>0)return this.step>0?this.start:this.start+(i-1)*this.step},n.prototype.max=function(){var i=this.size()[0];if(i>0)return this.step>0?this.start+(i-1)*this.step:this.start},n.prototype.forEach=function(i){var a=this.start,s=this.step,u=this.end,l=0;if(s>0)for(;a<u;)i(a,[l],this),a+=s,l++;else if(s<0)for(;a>u;)i(a,[l],this),a+=s,l++},n.prototype.map=function(i){var a=[];return this.forEach(function(s,u,l){a[u[0]]=i(s,u,l)}),a},n.prototype.toArray=function(){var i=[];return this.forEach(function(a,s){i[s[0]]=a}),i},n.prototype.valueOf=function(){return this.toArray()},n.prototype.format=function(i){var a=cr.format(this.start,i);return this.step!==1&&(a+=":"+cr.format(this.step,i)),a+=":"+cr.format(this.end,i),a},n.prototype.toString=function(){return this.format()},n.prototype.toJSON=function(){return{mathjs:"Range",start:this.start,end:this.end,step:this.step}},n.fromJSON=function(i){return new n(i.start,i.end,i.step)},n}en.name="Range";en.path="type";en.factory=Ul});var as=K(tn=>{"use strict";var ss=Ze().map,Bl=Xe().escape;function Gl(o,e,r,t){var n=r(Oe()),i=r(os()),a=Array.isArray;function s(l,h){if(!(this instanceof s))throw new SyntaxError("Constructor must be called with the new operator");if(this.dimensions=l,this.dotNotation=h||!1,!a(l)||!l.every(o.isNode))throw new TypeError('Array containing Nodes expected for parameter "dimensions"');if(this.dotNotation&&!this.isObjectProperty())throw new Error("dotNotation only applicable for object properties");var c=function(){throw new Error("Property `IndexNode.object` is deprecated, use `IndexNode.fn` instead")};Object.defineProperty(this,"object",{get:c,set:c})}s.prototype=new n,s.prototype.type="IndexNode",s.prototype.isIndexNode=!0,s.prototype._compile=function(l,h){var c=ss(this.dimensions,function(f,p){if(o.isRangeNode(f))if(f.needsEnd()){var m=Object.create(h);m.end=!0;var g=f.start._compile(l,m),v=f.end._compile(l,m),b=f.step?f.step._compile(l,m):function(){return 1};return function(O,F,R){var P=l.size(R).valueOf(),E=Object.create(F);return E.end=P[p],u(g(O,E,R),v(O,E,R),b(O,E,R))}}else{var y=f.start._compile(l,h),S=f.end._compile(l,h),w=f.step?f.step._compile(l,h):function(){return 1};return function(O,F,R){return u(y(O,F,R),S(O,F,R),w(O,F,R))}}else if(o.isSymbolNode(f)&&f.name==="end"){var T=Object.create(h);T.end=!0;var _=f._compile(l,T);return function(O,F,R){var P=l.size(R).valueOf(),E=Object.create(F);return E.end=P[p],_(O,E,R)}}else{var U=f._compile(l,h);return function(O,F,R){return U(O,F,R)}}});return function(p,m,g){var v=ss(c,function(b){return b(p,m,g)});return l.index.apply(l,v)}},s.prototype.forEach=function(l){for(var h=0;h<this.dimensions.length;h++)l(this.dimensions[h],"dimensions["+h+"]",this)},s.prototype.map=function(l){for(var h=[],c=0;c<this.dimensions.length;c++)h[c]=this._ifNode(l(this.dimensions[c],"dimensions["+c+"]",this));return new s(h)},s.prototype.clone=function(){return new s(this.dimensions.slice(0))},s.prototype.isObjectProperty=function(){return this.dimensions.length===1&&o.isConstantNode(this.dimensions[0])&&typeof this.dimensions[0].value=="string"},s.prototype.getObjectProperty=function(){return this.isObjectProperty()?this.dimensions[0].value:null},s.prototype._toString=function(l){return this.dotNotation?"."+this.getObjectProperty():"["+this.dimensions.join(", ")+"]"},s.prototype.toJSON=function(){return{mathjs:"IndexNode",dimensions:this.dimensions,dotNotation:this.dotNotation}},s.fromJSON=function(l){return new s(l.dimensions,l.dotNotation)},s.prototype.toHTML=function(l){for(var h=[],c=0;c<this.dimensions.length;c++)h[c]=this.dimensions[c].toHTML();return this.dotNotation?'<span class="math-operator math-accessor-operator">.</span><span class="math-symbol math-property">'+Bl(this.getObjectProperty())+"</span>":'<span class="math-parenthesis math-square-parenthesis">[</span>'+h.join('<span class="math-separator">,</span>')+'<span class="math-parenthesis math-square-parenthesis">]</span>'},s.prototype._toTex=function(l){var h=this.dimensions.map(function(c){return c.toTex(l)});return this.dotNotation?"."+this.getObjectProperty():"_{"+h.join(",")+"}"};function u(l,h,c){return new i(o.isBigNumber(l)?l.toNumber():l,o.isBigNumber(h)?h.toNumber():h,o.isBigNumber(c)?c.toNumber():c)}return s}tn.name="IndexNode";tn.path="expression.node";tn.factory=Gl});var ls=K(on=>{"use strict";function nn(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?nn=function(r){return typeof r}:nn=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},nn(o)}var rn=Xe().stringify,zl=Xe().escape,Vl=Ce().isSafeProperty,us=ze().hasOwnProperty;function ql(o,e,r,t){var n=r(Oe());function i(a){if(!(this instanceof i))throw new SyntaxError("Constructor must be called with the new operator");if(this.properties=a||{},a&&(nn(a)!=="object"||!Object.keys(a).every(function(s){return o.isNode(a[s])})))throw new TypeError("Object containing Nodes expected")}return i.prototype=new n,i.prototype.type="ObjectNode",i.prototype.isObjectNode=!0,i.prototype._compile=function(a,s){var u={};for(var l in this.properties)if(us(this.properties,l)){var h=rn(l),c=JSON.parse(h);if(!Vl(this.properties,c))throw new Error('No access to property "'+c+'"');u[c]=this.properties[l]._compile(a,s)}return function(p,m,g){var v={};for(var b in u)us(u,b)&&(v[b]=u[b](p,m,g));return v}},i.prototype.forEach=function(a){for(var s in this.properties)this.properties.hasOwnProperty(s)&&a(this.properties[s],"properties["+rn(s)+"]",this)},i.prototype.map=function(a){var s={};for(var u in this.properties)this.properties.hasOwnProperty(u)&&(s[u]=this._ifNode(a(this.properties[u],"properties["+rn(u)+"]",this)));return new i(s)},i.prototype.clone=function(){var a={};for(var s in this.properties)this.properties.hasOwnProperty(s)&&(a[s]=this.properties[s]);return new i(a)},i.prototype._toString=function(a){var s=[];for(var u in this.properties)this.properties.hasOwnProperty(u)&&s.push(rn(u)+": "+this.properties[u].toString(a));return"{"+s.join(", ")+"}"},i.prototype.toJSON=function(){return{mathjs:"ObjectNode",properties:this.properties}},i.fromJSON=function(a){return new i(a.properties)},i.prototype.toHTML=function(a){var s=[];for(var u in this.properties)this.properties.hasOwnProperty(u)&&s.push('<span class="math-symbol math-property">'+zl(u)+'</span><span class="math-operator math-assignment-operator math-property-assignment-operator math-binary-operator">:</span>'+this.properties[u].toHTML(a));return'<span class="math-parenthesis math-curly-parenthesis">{</span>'+s.join('<span class="math-separator">,</span>')+'<span class="math-parenthesis math-curly-parenthesis">}</span>'},i.prototype._toTex=function(a){var s=[];for(var u in this.properties)this.properties.hasOwnProperty(u)&&s.push("\\mathbf{"+u+":} & "+this.properties[u].toTex(a)+"\\\\");return"\\left\\{\\begin{array}{ll}".concat(s.join(`
`),"\\end{array}\\right\\}")},i}on.name="ObjectNode";on.path="expression.node";on.factory=ql});var cs=K(sn=>{"use strict";var Wl=Ft(),hs=Ze().map,fr=Xe().escape,Hl=Ce().isSafeMethod,Xl=Ce().getSafeProperty,Se=Rt();function jl(o,e,r,t){var n=r(Oe());function i(s,u,l,h){if(!(this instanceof i))throw new SyntaxError("Constructor must be called with the new operator");if(typeof s!="string")throw new TypeError('string expected for parameter "op"');if(typeof u!="string")throw new TypeError('string expected for parameter "fn"');if(!Array.isArray(l)||!l.every(o.isNode))throw new TypeError('Array containing Nodes expected for parameter "args"');this.implicit=h===!0,this.op=s,this.fn=u,this.args=l||[]}i.prototype=new n,i.prototype.type="OperatorNode",i.prototype.isOperatorNode=!0,i.prototype._compile=function(s,u){if(typeof this.fn!="string"||!Hl(s,this.fn))throw s[this.fn]?new Error('No access to function "'+this.fn+'"'):new Error("Function "+this.fn+' missing in provided namespace "math"');var l=Xl(s,this.fn),h=hs(this.args,function(m){return m._compile(s,u)});if(h.length===1){var c=h[0];return function(g,v,b){return l(c(g,v,b))}}else if(h.length===2){var f=h[0],p=h[1];return function(g,v,b){return l(f(g,v,b),p(g,v,b))}}else return function(g,v,b){return l.apply(null,hs(h,function(y){return y(g,v,b)}))}},i.prototype.forEach=function(s){for(var u=0;u<this.args.length;u++)s(this.args[u],"args["+u+"]",this)},i.prototype.map=function(s){for(var u=[],l=0;l<this.args.length;l++)u[l]=this._ifNode(s(this.args[l],"args["+l+"]",this));return new i(this.op,this.fn,u,this.implicit)},i.prototype.clone=function(){return new i(this.op,this.fn,this.args.slice(0),this.implicit)},i.prototype.isUnary=function(){return this.args.length===1},i.prototype.isBinary=function(){return this.args.length===2};function a(s,u,l,h,c){var f=Se.getPrecedence(s,u),p=Se.getAssociativity(s,u);if(u==="all"||h.length>2&&s.getIdentifier()!=="OperatorNode:add"&&s.getIdentifier()!=="OperatorNode:multiply"){var m=h.map(function(P){switch(P.getContent().type){case"ArrayNode":case"ConstantNode":case"SymbolNode":case"ParenthesisNode":return!1;default:return!0}});return m}var g;switch(h.length){case 0:g=[];break;case 1:var v=Se.getPrecedence(h[0],u);if(c&&v!==null){var b,y;if(u==="keep"?(b=h[0].getIdentifier(),y=s.getIdentifier()):(b=h[0].getContent().getIdentifier(),y=s.getContent().getIdentifier()),Se.properties[f][y].latexLeftParens===!1){g=[!1];break}if(Se.properties[v][b].latexParens===!1){g=[!1];break}}if(v===null){g=[!1];break}if(v<=f){g=[!0];break}g=[!1];break;case 2:var S,w=Se.getPrecedence(h[0],u),T=Se.isAssociativeWith(s,h[0],u);w===null?S=!1:w===f&&p==="right"&&!T||w<f?S=!0:S=!1;var _,U=Se.getPrecedence(h[1],u),V=Se.isAssociativeWith(s,h[1],u);if(U===null?_=!1:U===f&&p==="left"&&!V||U<f?_=!0:_=!1,c){var O,F,R;u==="keep"?(O=s.getIdentifier(),F=s.args[0].getIdentifier(),R=s.args[1].getIdentifier()):(O=s.getContent().getIdentifier(),F=s.args[0].getContent().getIdentifier(),R=s.args[1].getContent().getIdentifier()),w!==null&&(Se.properties[f][O].latexLeftParens===!1&&(S=!1),Se.properties[w][F].latexParens===!1&&(S=!1)),U!==null&&(Se.properties[f][O].latexRightParens===!1&&(_=!1),Se.properties[U][R].latexParens===!1&&(_=!1))}g=[S,_];break;default:(s.getIdentifier()==="OperatorNode:add"||s.getIdentifier()==="OperatorNode:multiply")&&(g=h.map(function(P){var E=Se.getPrecedence(P,u),I=Se.isAssociativeWith(s,P,u),G=Se.getAssociativity(P,u);return E===null?!1:f===E&&p===G&&!I?!0:E<f}));break}return h.length>=2&&s.getIdentifier()==="OperatorNode:multiply"&&s.implicit&&u==="auto"&&l==="hide"&&(g=h.map(function(P,E){var I=P.getIdentifier()==="ParenthesisNode";return!!(g[E]||I)})),g}return i.prototype._toString=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=s&&s.implicit?s.implicit:"hide",h=this.args,c=a(this,u,l,h,!1);if(h.length===1){var f=Se.getAssociativity(this,u),p=h[0].toString(s);c[0]&&(p="("+p+")");var m=/[a-zA-Z]+/.test(this.op);return f==="right"?this.op+(m?" ":"")+p:f==="left"?p+(m?" ":"")+this.op:p+this.op}else if(h.length===2){var g=h[0].toString(s),v=h[1].toString(s);return c[0]&&(g="("+g+")"),c[1]&&(v="("+v+")"),this.implicit&&this.getIdentifier()==="OperatorNode:multiply"&&l==="hide"?g+" "+v:g+" "+this.op+" "+v}else if(h.length>2&&(this.getIdentifier()==="OperatorNode:add"||this.getIdentifier()==="OperatorNode:multiply")){var b=h.map(function(y,S){return y=y.toString(s),c[S]&&(y="("+y+")"),y});return this.implicit&&this.getIdentifier()==="OperatorNode:multiply"&&l==="hide"?b.join(" "):b.join(" "+this.op+" ")}else return this.fn+"("+this.args.join(", ")+")"},i.prototype.toJSON=function(){return{mathjs:"OperatorNode",op:this.op,fn:this.fn,args:this.args,implicit:this.implicit}},i.fromJSON=function(s){return new i(s.op,s.fn,s.args,s.implicit)},i.prototype.toHTML=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=s&&s.implicit?s.implicit:"hide",h=this.args,c=a(this,u,l,h,!1);if(h.length===1){var f=Se.getAssociativity(this,u),p=h[0].toHTML(s);return c[0]&&(p='<span class="math-parenthesis math-round-parenthesis">(</span>'+p+'<span class="math-parenthesis math-round-parenthesis">)</span>'),f==="right"?'<span class="math-operator math-unary-operator math-lefthand-unary-operator">'+fr(this.op)+"</span>"+p:p+'<span class="math-operator math-unary-operator math-righthand-unary-operator">'+fr(this.op)+"</span>"}else if(h.length===2){var m=h[0].toHTML(s),g=h[1].toHTML(s);return c[0]&&(m='<span class="math-parenthesis math-round-parenthesis">(</span>'+m+'<span class="math-parenthesis math-round-parenthesis">)</span>'),c[1]&&(g='<span class="math-parenthesis math-round-parenthesis">(</span>'+g+'<span class="math-parenthesis math-round-parenthesis">)</span>'),this.implicit&&this.getIdentifier()==="OperatorNode:multiply"&&l==="hide"?m+'<span class="math-operator math-binary-operator math-implicit-binary-operator"></span>'+g:m+'<span class="math-operator math-binary-operator math-explicit-binary-operator">'+fr(this.op)+"</span>"+g}else{var v=h.map(function(b,y){return b=b.toHTML(s),c[y]&&(b='<span class="math-parenthesis math-round-parenthesis">(</span>'+b+'<span class="math-parenthesis math-round-parenthesis">)</span>'),b});return h.length>2&&(this.getIdentifier()==="OperatorNode:add"||this.getIdentifier()==="OperatorNode:multiply")?this.implicit&&this.getIdentifier()==="OperatorNode:multiply"&&l==="hide"?v.join('<span class="math-operator math-binary-operator math-implicit-binary-operator"></span>'):v.join('<span class="math-operator math-binary-operator math-explicit-binary-operator">'+fr(this.op)+"</span>"):'<span class="math-function">'+fr(this.fn)+'</span><span class="math-paranthesis math-round-parenthesis">(</span>'+v.join('<span class="math-separator">,</span>')+'<span class="math-paranthesis math-round-parenthesis">)</span>'}},i.prototype._toTex=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=s&&s.implicit?s.implicit:"hide",h=this.args,c=a(this,u,l,h,!0),f=Wl.operators[this.fn];if(f=typeof f>"u"?this.op:f,h.length===1){var p=Se.getAssociativity(this,u),m=h[0].toTex(s);return c[0]&&(m="\\left(".concat(m,"\\right)")),p==="right"?f+m:m+f}else if(h.length===2){var g=h[0],v=g.toTex(s);c[0]&&(v="\\left(".concat(v,"\\right)"));var b=h[1],y=b.toTex(s);c[1]&&(y="\\left(".concat(y,"\\right)"));var S;switch(u==="keep"?S=g.getIdentifier():S=g.getContent().getIdentifier(),this.getIdentifier()){case"OperatorNode:divide":return f+"{"+v+"}{"+y+"}";case"OperatorNode:pow":switch(v="{"+v+"}",y="{"+y+"}",S){case"ConditionalNode":case"OperatorNode:divide":v="\\left(".concat(v,"\\right)")}break;case"OperatorNode:multiply":if(this.implicit&&l==="hide")return v+"~"+y}return v+f+y}else if(h.length>2&&(this.getIdentifier()==="OperatorNode:add"||this.getIdentifier()==="OperatorNode:multiply")){var w=h.map(function(T,_){return T=T.toTex(s),c[_]&&(T="\\left(".concat(T,"\\right)")),T});return this.getIdentifier()==="OperatorNode:multiply"&&this.implicit?w.join("~"):w.join(f)}else return"\\mathrm{"+this.fn+"}\\left("+h.map(function(T){return T.toTex(s)}).join(",")+"\\right)"},i.prototype.getIdentifier=function(){return this.type+":"+this.fn},i}sn.name="OperatorNode";sn.path="expression.node";sn.factory=jl});var fs=K(an=>{"use strict";function Yl(o,e,r,t){var n=r(Oe());function i(a){if(!(this instanceof i))throw new SyntaxError("Constructor must be called with the new operator");if(!o.isNode(a))throw new TypeError('Node expected for parameter "content"');this.content=a}return i.prototype=new n,i.prototype.type="ParenthesisNode",i.prototype.isParenthesisNode=!0,i.prototype._compile=function(a,s){return this.content._compile(a,s)},i.prototype.getContent=function(){return this.content.getContent()},i.prototype.forEach=function(a){a(this.content,"content",this)},i.prototype.map=function(a){var s=a(this.content,"content",this);return new i(s)},i.prototype.clone=function(){return new i(this.content)},i.prototype._toString=function(a){return!a||a&&!a.parenthesis||a&&a.parenthesis==="keep"?"("+this.content.toString(a)+")":this.content.toString(a)},i.prototype.toJSON=function(){return{mathjs:"ParenthesisNode",content:this.content}},i.fromJSON=function(a){return new i(a.content)},i.prototype.toHTML=function(a){return!a||a&&!a.parenthesis||a&&a.parenthesis==="keep"?'<span class="math-parenthesis math-round-parenthesis">(</span>'+this.content.toHTML(a)+'<span class="math-parenthesis math-round-parenthesis">)</span>':this.content.toHTML(a)},i.prototype._toTex=function(a){return!a||a&&!a.parenthesis||a&&a.parenthesis==="keep"?"\\left(".concat(this.content.toTex(a),"\\right)"):this.content.toTex(a)},i}an.name="ParenthesisNode";an.path="expression.node";an.factory=Yl});var yi=K(pr=>{"use strict";var Kl=Ft(),$l=Xe().escape,Jl=ze().hasOwnProperty,xi=Ce().getSafeProperty;function Ql(o,e,r,t,n){var i=r(Oe());function a(l){return o.Unit?o.Unit.isValuelessUnit(l):!1}function s(l){if(!(this instanceof s))throw new SyntaxError("Constructor must be called with the new operator");if(typeof l!="string")throw new TypeError('String expected for parameter "name"');this.name=l}s.prototype=new i,s.prototype.type="SymbolNode",s.prototype.isSymbolNode=!0,s.prototype._compile=function(l,h){var c=this.name;if(Jl(h,c))return function(p,m,g){return m[c]};if(c in l)return function(p,m,g){return c in p?xi(p,c):xi(l,c)};var f=a(c);return function(p,m,g){return c in p?xi(p,c):f?new o.Unit(null,c):u(c)}},s.prototype.forEach=function(l){},s.prototype.map=function(l){return this.clone()};function u(l){throw new Error("Undefined symbol "+l)}return s.prototype.clone=function(){return new s(this.name)},s.prototype._toString=function(l){return this.name},s.prototype.toHTML=function(l){var h=$l(this.name);return h==="true"||h==="false"?'<span class="math-symbol math-boolean">'+h+"</span>":h==="i"?'<span class="math-symbol math-imaginary-symbol">'+h+"</span>":h==="Infinity"?'<span class="math-symbol math-infinity-symbol">'+h+"</span>":h==="NaN"?'<span class="math-symbol math-nan-symbol">'+h+"</span>":h==="null"?'<span class="math-symbol math-null-symbol">'+h+"</span>":h==="undefined"?'<span class="math-symbol math-undefined-symbol">'+h+"</span>":'<span class="math-symbol">'+h+"</span>"},s.prototype.toJSON=function(){return{mathjs:"SymbolNode",name:this.name}},s.fromJSON=function(l){return new s(l.name)},s.prototype._toTex=function(l){var h=!1;typeof n[this.name]>"u"&&a(this.name)&&(h=!0);var c=Kl.toSymbol(this.name,h);return c[0]==="\\"?c:" "+c},s}pr.name="SymbolNode";pr.path="expression.node";pr.math=!0;pr.factory=Ql});var ds=K(vr=>{"use strict";function ot(o){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?ot=function(r){return typeof r}:ot=function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},ot(o)}function mr(){return mr=Object.assign||function(o){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(o[t]=r[t])}return o},mr.apply(this,arguments)}var Zl=Ft(),eh=Xe().escape,ps=ze().hasOwnProperty,un=Ze().map,th=Ce().validateSafeMethod,dr=Ce().getSafeProperty;function rh(o,e,r,t,n){var i=r(Oe()),a=r(yi());function s(c,f){if(!(this instanceof s))throw new SyntaxError("Constructor must be called with the new operator");if(typeof c=="string"&&(c=new a(c)),!o.isNode(c))throw new TypeError('Node expected as parameter "fn"');if(!Array.isArray(f)||!f.every(o.isNode))throw new TypeError('Array containing Nodes expected for parameter "args"');this.fn=c,this.args=f||[],Object.defineProperty(this,"name",{get:function(){return this.fn.name||""}.bind(this),set:function(){throw new Error("Cannot assign a new name, name is read-only")}});var p=function(){throw new Error("Property `FunctionNode.object` is deprecated, use `FunctionNode.fn` instead")};Object.defineProperty(this,"object",{get:p,set:p})}s.prototype=new i,s.prototype.type="FunctionNode",s.prototype.isFunctionNode=!0,s.prototype._compile=function(c,f){if(!(this instanceof s))throw new TypeError("No valid FunctionNode");var p=un(this.args,function(F){return F._compile(c,f)});if(o.isSymbolNode(this.fn)){var m=this.fn.name,g=m in c?dr(c,m):void 0,v=typeof g=="function"&&g.rawArgs===!0;if(v){var b=this.args;return function(R,P,E){return(m in R?dr(R,m):g)(b,c,mr({},R,P))}}else if(p.length===1){var y=p[0];return function(R,P,E){return(m in R?dr(R,m):g)(y(R,P,E))}}else if(p.length===2){var S=p[0],w=p[1];return function(R,P,E){return(m in R?dr(R,m):g)(S(R,P,E),w(R,P,E))}}else return function(R,P,E){return(m in R?dr(R,m):g).apply(null,un(p,function(I){return I(R,P,E)}))}}else if(o.isAccessorNode(this.fn)&&o.isIndexNode(this.fn.index)&&this.fn.index.isObjectProperty()){var T=this.fn.object._compile(c,f),_=this.fn.index.getObjectProperty(),U=this.args;return function(R,P,E){var I=T(R,P,E);th(I,_);var G=I[_]&&I[_].rawArgs;return G?I[_](U,c,mr({},R,P)):I[_].apply(I,un(p,function(B){return B(R,P,E)}))}}else{var V=this.fn._compile(c,f),O=this.args;return function(R,P,E){var I=V(R,P,E),G=I&&I.rawArgs;return G?I(O,c,mr({},R,P)):I.apply(I,un(p,function(B){return B(R,P,E)}))}}},s.prototype.forEach=function(c){c(this.fn,"fn",this);for(var f=0;f<this.args.length;f++)c(this.args[f],"args["+f+"]",this)},s.prototype.map=function(c){for(var f=this._ifNode(c(this.fn,"fn",this)),p=[],m=0;m<this.args.length;m++)p[m]=this._ifNode(c(this.args[m],"args["+m+"]",this));return new s(f,p)},s.prototype.clone=function(){return new s(this.fn,this.args.slice(0))};var u=s.prototype.toString;s.prototype.toString=function(c){var f,p=this.fn.toString(c);return c&&ot(c.handler)==="object"&&ps(c.handler,p)&&(f=c.handler[p](this,c)),typeof f<"u"?f:u.call(this,c)},s.prototype._toString=function(c){var f=this.args.map(function(m){return m.toString(c)}),p=o.isFunctionAssignmentNode(this.fn)?"("+this.fn.toString(c)+")":this.fn.toString(c);return p+"("+f.join(", ")+")"},s.prototype.toJSON=function(){return{mathjs:"FunctionNode",fn:this.fn,args:this.args}},s.fromJSON=function(c){return new s(c.fn,c.args)},s.prototype.toHTML=function(c){var f=this.args.map(function(p){return p.toHTML(c)});return'<span class="math-function">'+eh(this.fn)+'</span><span class="math-paranthesis math-round-parenthesis">(</span>'+f.join('<span class="math-separator">,</span>')+'<span class="math-paranthesis math-round-parenthesis">)</span>'};function l(c,f,p){for(var m="",g=new RegExp("\\$(?:\\{([a-z_][a-z_0-9]*)(?:\\[([0-9]+)\\])?\\}|\\$)","ig"),v=0,b;(b=g.exec(c))!==null;)if(m+=c.substring(v,b.index),v=b.index,b[0]==="$$")m+="$",v++;else{v+=b[0].length;var y=f[b[1]];if(!y)throw new ReferenceError("Template: Property "+b[1]+" does not exist.");if(b[2]===void 0)switch(ot(y)){case"string":m+=y;break;case"object":if(o.isNode(y))m+=y.toTex(p);else if(Array.isArray(y))m+=y.map(function(S,w){if(o.isNode(S))return S.toTex(p);throw new TypeError("Template: "+b[1]+"["+w+"] is not a Node.")}).join(",");else throw new TypeError("Template: "+b[1]+" has to be a Node, String or array of Nodes");break;default:throw new TypeError("Template: "+b[1]+" has to be a Node, String or array of Nodes")}else if(o.isNode(y[b[2]]&&y[b[2]]))m+=y[b[2]].toTex(p);else throw new TypeError("Template: "+b[1]+"["+b[2]+"] is not a Node.")}return m+=c.slice(v),m}var h=s.prototype.toTex;return s.prototype.toTex=function(c){var f;return c&&ot(c.handler)==="object"&&ps(c.handler,this.name)&&(f=c.handler[this.name](this,c)),typeof f<"u"?f:h.call(this,c)},s.prototype._toTex=function(c){var f=this.args.map(function(g){return g.toTex(c)}),p;n[this.name]&&(typeof n[this.name].toTex=="function"||ot(n[this.name].toTex)==="object"||typeof n[this.name].toTex=="string")&&(p=n[this.name].toTex);var m;switch(ot(p)){case"function":m=p(this,c);break;case"string":m=l(p,this,c);break;case"object":switch(ot(p[f.length])){case"function":m=p[f.length](this,c);break;case"string":m=l(p[f.length],this,c);break}}return typeof m<"u"?m:l(Zl.defaultTemplate,this,c)},s.prototype.getIdentifier=function(){return this.type+":"+this.name},s}vr.name="FunctionNode";vr.path="expression.node";vr.math=!0;vr.factory=rh});var ms=K(hn=>{"use strict";var ln=Rt();function nh(o,e,r,t){var n=r(Oe());function i(s,u,l){if(!(this instanceof i))throw new SyntaxError("Constructor must be called with the new operator");if(!o.isNode(s))throw new TypeError("Node expected");if(!o.isNode(u))throw new TypeError("Node expected");if(l&&!o.isNode(l))throw new TypeError("Node expected");if(arguments.length>3)throw new Error("Too many arguments");this.start=s,this.end=u,this.step=l||null}i.prototype=new n,i.prototype.type="RangeNode",i.prototype.isRangeNode=!0,i.prototype.needsEnd=function(){var s=this.filter(function(u){return o.isSymbolNode(u)&&u.name==="end"});return s.length>0},i.prototype._compile=function(s,u){var l=s.range,h=this.start._compile(s,u),c=this.end._compile(s,u);if(this.step){var f=this.step._compile(s,u);return function(m,g,v){return l(h(m,g,v),c(m,g,v),f(m,g,v))}}else return function(m,g,v){return l(h(m,g,v),c(m,g,v))}},i.prototype.forEach=function(s){s(this.start,"start",this),s(this.end,"end",this),this.step&&s(this.step,"step",this)},i.prototype.map=function(s){return new i(this._ifNode(s(this.start,"start",this)),this._ifNode(s(this.end,"end",this)),this.step&&this._ifNode(s(this.step,"step",this)))},i.prototype.clone=function(){return new i(this.start,this.end,this.step&&this.step)};function a(s,u){var l=ln.getPrecedence(s,u),h={},c=ln.getPrecedence(s.start,u);if(h.start=c!==null&&c<=l||u==="all",s.step){var f=ln.getPrecedence(s.step,u);h.step=f!==null&&f<=l||u==="all"}var p=ln.getPrecedence(s.end,u);return h.end=p!==null&&p<=l||u==="all",h}return i.prototype._toString=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=a(this,u),h,c=this.start.toString(s);if(l.start&&(c="("+c+")"),h=c,this.step){var f=this.step.toString(s);l.step&&(f="("+f+")"),h+=":"+f}var p=this.end.toString(s);return l.end&&(p="("+p+")"),h+=":"+p,h},i.prototype.toJSON=function(){return{mathjs:"RangeNode",start:this.start,end:this.end,step:this.step}},i.fromJSON=function(s){return new i(s.start,s.end,s.step)},i.prototype.toHTML=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=a(this,u),h,c=this.start.toHTML(s);if(l.start&&(c='<span class="math-parenthesis math-round-parenthesis">(</span>'+c+'<span class="math-parenthesis math-round-parenthesis">)</span>'),h=c,this.step){var f=this.step.toHTML(s);l.step&&(f='<span class="math-parenthesis math-round-parenthesis">(</span>'+f+'<span class="math-parenthesis math-round-parenthesis">)</span>'),h+='<span class="math-operator math-range-operator">:</span>'+f}var p=this.end.toHTML(s);return l.end&&(p='<span class="math-parenthesis math-round-parenthesis">(</span>'+p+'<span class="math-parenthesis math-round-parenthesis">)</span>'),h+='<span class="math-operator math-range-operator">:</span>'+p,h},i.prototype._toTex=function(s){var u=s&&s.parenthesis?s.parenthesis:"keep",l=a(this,u),h=this.start.toTex(s);if(l.start&&(h="\\left(".concat(h,"\\right)")),this.step){var c=this.step.toTex(s);l.step&&(c="\\left(".concat(c,"\\right)")),h+=":"+c}var f=this.end.toTex(s);return l.end&&(f="\\left(".concat(f,"\\right)")),h+=":"+f,h},i}hn.name="RangeNode";hn.path="expression.node";hn.factory=nh});var vs=K(cn=>{"use strict";var Gt=Rt(),ih=Ft(),oh=Xe().escape;function sh(o,e,r,t){var n=r(Oe()),i=Ce().getSafeProperty;function a(s,u){if(!(this instanceof a))throw new SyntaxError("Constructor must be called with the new operator");if(!Array.isArray(s))throw new TypeError("Parameter conditionals must be an array");if(!Array.isArray(u))throw new TypeError("Parameter params must be an array");if(s.length!==u.length-1)throw new TypeError("Parameter params must contain exactly one more element than parameter conditionals");this.conditionals=s,this.params=u}return a.prototype=new n,a.prototype.type="RelationalNode",a.prototype.isRelationalNode=!0,a.prototype._compile=function(s,u){var l=this,h=this.params.map(function(c){return c._compile(s,u)});return function(f,p,m){for(var g,v=h[0](f,p,m),b=0;b<l.conditionals.length;b++){g=v,v=h[b+1](f,p,m);var y=i(s,l.conditionals[b]);if(!y(g,v))return!1}return!0}},a.prototype.forEach=function(s){var u=this;this.params.forEach(function(l,h){return s(l,"params["+h+"]",u)},this)},a.prototype.map=function(s){var u=this;return new a(this.conditionals.slice(),this.params.map(function(l,h){return u._ifNode(s(l,"params["+h+"]",u))},this))},a.prototype.clone=function(){return new a(this.conditionals,this.params)},a.prototype._toString=function(s){for(var u=s&&s.parenthesis?s.parenthesis:"keep",l=Gt.getPrecedence(this,u),h=this.params.map(function(m,g){var v=Gt.getPrecedence(m,u);return u==="all"||v!==null&&v<=l?"("+m.toString(s)+")":m.toString(s)}),c={equal:"==",unequal:"!=",smaller:"<",larger:">",smallerEq:"<=",largerEq:">="},f=h[0],p=0;p<this.conditionals.length;p++)f+=" "+c[this.conditionals[p]]+" "+h[p+1];return f},a.prototype.toJSON=function(){return{mathjs:"RelationalNode",conditionals:this.conditionals,params:this.params}},a.fromJSON=function(s){return new a(s.conditionals,s.params)},a.prototype.toHTML=function(s){for(var u=s&&s.parenthesis?s.parenthesis:"keep",l=Gt.getPrecedence(this,u),h=this.params.map(function(m,g){var v=Gt.getPrecedence(m,u);return u==="all"||v!==null&&v<=l?'<span class="math-parenthesis math-round-parenthesis">(</span>'+m.toHTML(s)+'<span class="math-parenthesis math-round-parenthesis">)</span>':m.toHTML(s)}),c={equal:"==",unequal:"!=",smaller:"<",larger:">",smallerEq:"<=",largerEq:">="},f=h[0],p=0;p<this.conditionals.length;p++)f+='<span class="math-operator math-binary-operator math-explicit-binary-operator">'+oh(c[this.conditionals[p]])+"</span>"+h[p+1];return f},a.prototype._toTex=function(s){for(var u=s&&s.parenthesis?s.parenthesis:"keep",l=Gt.getPrecedence(this,u),h=this.params.map(function(p,m){var g=Gt.getPrecedence(p,u);return u==="all"||g!==null&&g<=l?"\\left("+p.toTex(s)+"\right)":p.toTex(s)}),c=h[0],f=0;f<this.conditionals.length;f++)c+=ih.operators[this.conditionals[f]]+h[f+1];return c},a}cn.name="RelationalNode";cn.path="expression.node";cn.factory=sh});var pn=K(fn=>{"use strict";function ft(){return ft=Object.assign||function(o){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(o[t]=r[t])}return o},ft.apply(this,arguments)}var ah=$n(),uh=St();function lh(o,e,r,t){var n=r(No()),i=r(qo()),a=r(Wo()),s=r(jo()),u=r(Ko()),l=r($o()),h=r(es()),c=r(is()),f=r(as()),p=r(ls()),m=r(cs()),g=r(fs()),v=r(ds()),b=r(ms()),y=r(vs()),S=r(yi());function w(d,M){if(arguments.length!==1&&arguments.length!==2)throw new ah("parse",arguments.length,1,2);var L=M&&M.nodes?M.nodes:{};if(typeof d=="string")return W(d,L);if(Array.isArray(d)||d instanceof o.Matrix)return uh(d,function(z){if(typeof z!="string")throw new TypeError("String expected");return W(z,L)});throw new TypeError("String or matrix expected")}var T={NULL:0,DELIMITER:1,NUMBER:2,SYMBOL:3,UNKNOWN:4},_={",":!0,"(":!0,")":!0,"[":!0,"]":!0,"{":!0,"}":!0,'"':!0,"'":!0,";":!0,"+":!0,"-":!0,"*":!0,".*":!0,"/":!0,"./":!0,"%":!0,"^":!0,".^":!0,"~":!0,"!":!0,"&":!0,"|":!0,"^|":!0,"=":!0,":":!0,"?":!0,"==":!0,"!=":!0,"<":!0,">":!0,"<=":!0,">=":!0,"<<":!0,">>":!0,">>>":!0},U={mod:!0,to:!0,in:!0,and:!0,xor:!0,or:!0,not:!0},V={true:!0,false:!1,null:null,undefined:void 0},O=["NaN","Infinity"];function F(){return{extraNodes:{},expression:"",comment:"",index:0,token:"",tokenType:T.NULL,nestingLevel:0,conditionalLevel:null}}function R(d,M){return d.expression.substr(d.index,M)}function P(d){return R(d,1)}function E(d){d.index++}function I(d){return d.expression.charAt(d.index-1)}function G(d){return d.expression.charAt(d.index+1)}function B(d){for(d.tokenType=T.NULL,d.token="",d.comment="";w.isWhitespace(P(d),d.nestingLevel);)E(d);if(P(d)==="#")for(;P(d)!==`
`&&P(d)!=="";)d.comment+=P(d),E(d);if(P(d)===""){d.tokenType=T.DELIMITER;return}if(P(d)===`
`&&!d.nestingLevel){d.tokenType=T.DELIMITER,d.token=P(d),E(d);return}var M=P(d),L=R(d,2),z=R(d,3);if(z.length===3&&_[z]){d.tokenType=T.DELIMITER,d.token=z,E(d),E(d),E(d);return}if(L.length===2&&_[L]){d.tokenType=T.DELIMITER,d.token=L,E(d),E(d);return}if(_[M]){d.tokenType=T.DELIMITER,d.token=M,E(d);return}if(w.isDigitDot(M)){if(d.tokenType=T.NUMBER,P(d)===".")d.token+=P(d),E(d),w.isDigit(P(d))||(d.tokenType=T.DELIMITER);else{for(;w.isDigit(P(d));)d.token+=P(d),E(d);w.isDecimalMark(P(d),G(d))&&(d.token+=P(d),E(d))}for(;w.isDigit(P(d));)d.token+=P(d),E(d);if(P(d)==="E"||P(d)==="e"){if(w.isDigit(G(d))||G(d)==="-"||G(d)==="+"){if(d.token+=P(d),E(d),(P(d)==="+"||P(d)==="-")&&(d.token+=P(d),E(d)),!w.isDigit(P(d)))throw le(d,'Digit expected, got "'+P(d)+'"');for(;w.isDigit(P(d));)d.token+=P(d),E(d);if(w.isDecimalMark(P(d),G(d)))throw le(d,'Digit expected, got "'+P(d)+'"')}else if(G(d)===".")throw E(d),le(d,'Digit expected, got "'+P(d)+'"')}return}if(w.isAlpha(P(d),I(d),G(d))){for(;w.isAlpha(P(d),I(d),G(d))||w.isDigit(P(d));)d.token+=P(d),E(d);U.hasOwnProperty(d.token)?d.tokenType=T.DELIMITER:d.tokenType=T.SYMBOL;return}for(d.tokenType=T.UNKNOWN;P(d)!=="";)d.token+=P(d),E(d);throw le(d,'Syntax error in part "'+d.token+'"')}function q(d){do B(d);while(d.token===`
`)}function re(d){d.nestingLevel++}function Z(d){d.nestingLevel--}w.isAlpha=function(M,L,z){return w.isValidLatinOrGreek(M)||w.isValidMathSymbol(M,z)||w.isValidMathSymbol(L,M)},w.isValidLatinOrGreek=function(M){return/^[a-zA-Z_$\u00C0-\u02AF\u0370-\u03FF\u2100-\u214F]$/.test(M)},w.isValidMathSymbol=function(M,L){return/^[\uD835]$/.test(M)&&/^[\uDC00-\uDFFF]$/.test(L)&&/^[^\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDFCC\uDFCD]$/.test(L)},w.isWhitespace=function(M,L){return M===" "||M==="	"||M===`
`&&L>0},w.isDecimalMark=function(M,L){return M==="."&&L!=="/"&&L!=="*"&&L!=="^"},w.isDigitDot=function(M){return M>="0"&&M<="9"||M==="."},w.isDigit=function(M){return M>="0"&&M<="9"};function W(d,M){var L=F();ft(L,{expression:d,extraNodes:M}),B(L);var z=j(L);if(L.token!=="")throw L.tokenType===T.DELIMITER?ne(L,"Unexpected operator "+L.token):le(L,'Unexpected part "'+L.token+'"');return z}function j(d){var M,L=[],z;for(d.token!==""&&d.token!==`
`&&d.token!==";"&&(M=C(d),M.comment=d.comment);d.token===`
`||d.token===";";)L.length===0&&M&&(z=d.token!==";",L.push({node:M,visible:z})),B(d),d.token!==`
`&&d.token!==";"&&d.token!==""&&(M=C(d),M.comment=d.comment,z=d.token!==";",L.push({node:M,visible:z}));return L.length>0?new u(L):(M||(M=new h(void 0),M.comment=d.comment),M)}function C(d){var M,L,z,te,ie=Q(d);if(d.token==="="){if(o.isSymbolNode(ie))return M=ie.name,q(d),z=C(d),new s(new S(M),z);if(o.isAccessorNode(ie))return q(d),z=C(d),new s(ie.object,ie.index,z);if(o.isFunctionNode(ie)&&o.isSymbolNode(ie.fn)&&(te=!0,L=[],M=ie.name,ie.args.forEach(function(tt,Wn){o.isSymbolNode(tt)?L[Wn]=tt.name:te=!1}),te))return q(d),z=C(d),new c(M,L,z);throw le(d,"Invalid left hand side of assignment operator =")}return ie}function Q(d){for(var M=oe(d);d.token==="?";){var L=d.conditionalLevel;d.conditionalLevel=d.nestingLevel,q(d);var z=M,te=C(d);if(d.token!==":")throw le(d,"False part of conditional expression expected");d.conditionalLevel=null,q(d);var ie=C(d);M=new l(z,te,ie),d.conditionalLevel=L}return M}function oe(d){for(var M=he(d);d.token==="or";)q(d),M=new m("or","or",[M,he(d)]);return M}function he(d){for(var M=ue(d);d.token==="xor";)q(d),M=new m("xor","xor",[M,ue(d)]);return M}function ue(d){for(var M=se(d);d.token==="and";)q(d),M=new m("and","and",[M,se(d)]);return M}function se(d){for(var M=Fe(d);d.token==="|";)q(d),M=new m("|","bitOr",[M,Fe(d)]);return M}function Fe(d){for(var M=Ke(d);d.token==="^|";)q(d),M=new m("^|","bitXor",[M,Ke(d)]);return M}function Ke(d){for(var M=Ne(d);d.token==="&";)q(d),M=new m("&","bitAnd",[M,Ne(d)]);return M}function Ne(d){for(var M=[He(d)],L=[],z={"==":"equal","!=":"unequal","<":"smaller",">":"larger","<=":"smallerEq",">=":"largerEq"};z.hasOwnProperty(d.token);){var te={name:d.token,fn:z[d.token]};L.push(te),q(d),M.push(He(d))}return M.length===1?M[0]:M.length===2?new m(L[0].name,L[0].fn,M):new y(L.map(function(ie){return ie.fn}),M)}function He(d){var M,L,z,te,ie;for(M=Pe(d),L={"<<":"leftShift",">>":"rightArithShift",">>>":"rightLogShift"};L.hasOwnProperty(d.token);)z=d.token,te=L[z],q(d),ie=[M,Pe(d)],M=new m(z,te,ie);return M}function Pe(d){var M,L,z,te,ie;for(M=ge(d),L={to:"to",in:"to"};L.hasOwnProperty(d.token);)z=d.token,te=L[z],q(d),z==="in"&&d.token===""?M=new m("*","multiply",[M,new S("in")],!0):(ie=[M,ge(d)],M=new m(z,te,ie));return M}function ge(d){var M,L=[];if(d.token===":"?M=new h(1):M=me(d),d.token===":"&&d.conditionalLevel!==d.nestingLevel){for(L.push(M);d.token===":"&&L.length<3;)q(d),d.token===")"||d.token==="]"||d.token===","||d.token===""?L.push(new S("end")):L.push(me(d));L.length===3?M=new b(L[0],L[2],L[1]):M=new b(L[0],L[1])}return M}function me(d){var M,L,z,te,ie;for(M=we(d),L={"+":"add","-":"subtract"};L.hasOwnProperty(d.token);)z=d.token,te=L[z],q(d),ie=[M,we(d)],M=new m(z,te,ie);return M}function we(d){var M,L,z,te,ie;for(M=ke(d),L=M,z={"*":"multiply",".*":"dotMultiply","/":"divide","./":"dotDivide","%":"mod",mod:"mod"};z.hasOwnProperty(d.token);)te=d.token,ie=z[te],q(d),L=ke(d),M=new m(te,ie,[M,L]);return M}function ke(d){var M,L;for(M=A(d),L=M;d.tokenType===T.SYMBOL||d.token==="in"&&o.isConstantNode(M)||d.tokenType===T.NUMBER&&!o.isConstantNode(L)&&(!o.isOperatorNode(L)||L.op==="!")||d.token==="(";)L=A(d),M=new m("*","multiply",[M,L],!0);return M}function A(d){for(var M=k(d),L=M,z=[];d.token==="/"&&o.isConstantNode(L);)if(z.push(ft({},d)),q(d),d.tokenType===T.NUMBER)if(z.push(ft({},d)),q(d),d.tokenType===T.SYMBOL||d.token==="(")ft(d,z.pop()),z.pop(),L=k(d),M=new m("/","divide",[M,L]);else{z.pop(),ft(d,z.pop());break}else{ft(d,z.pop());break}return M}function k(d){var M,L,z,te={"-":"unaryMinus","+":"unaryPlus","~":"bitNot",not:"not"};return te.hasOwnProperty(d.token)?(z=te[d.token],M=d.token,q(d),L=[k(d)],new m(M,z,L)):D(d)}function D(d){var M,L,z,te;return M=N(d),(d.token==="^"||d.token===".^")&&(L=d.token,z=L==="^"?"pow":"dotPow",q(d),te=[M,k(d)],M=new m(L,z,te)),M}function N(d){var M,L,z,te,ie;for(M=H(d),L={"!":"factorial","'":"ctranspose"};L.hasOwnProperty(d.token);)z=d.token,te=L[z],B(d),ie=[M],M=new m(z,te,ie),M=J(d,M);return M}function H(d){var M=[];if(d.tokenType===T.SYMBOL&&d.extraNodes.hasOwnProperty(d.token)){var L=d.extraNodes[d.token];if(B(d),d.token==="("){if(M=[],re(d),B(d),d.token!==")")for(M.push(C(d));d.token===",";)B(d),M.push(C(d));if(d.token!==")")throw le(d,"Parenthesis ) expected");Z(d),B(d)}return new L(M)}return $(d)}function $(d){var M,L;return d.tokenType===T.SYMBOL||d.tokenType===T.DELIMITER&&d.token in U?(L=d.token,B(d),V.hasOwnProperty(L)?M=new h(V[L]):O.indexOf(L)!==-1?M=new h(n(L,"number")):M=new S(L),M=J(d,M),M):Y(d)}function J(d,M,L){for(var z;(d.token==="("||d.token==="["||d.token===".")&&(!L||L.indexOf(d.token)!==-1);)if(z=[],d.token==="(")if(o.isSymbolNode(M)||o.isAccessorNode(M)){if(re(d),B(d),d.token!==")")for(z.push(C(d));d.token===",";)B(d),z.push(C(d));if(d.token!==")")throw le(d,"Parenthesis ) expected");Z(d),B(d),M=new v(M,z)}else return M;else if(d.token==="["){if(re(d),B(d),d.token!=="]")for(z.push(C(d));d.token===",";)B(d),z.push(C(d));if(d.token!=="]")throw le(d,"Parenthesis ] expected");Z(d),B(d),M=new i(M,new f(z))}else{if(B(d),d.tokenType!==T.SYMBOL)throw le(d,"Property name expected after dot");z.push(new h(d.token)),B(d);var te=!0;M=new i(M,new f(z,te))}return M}function Y(d){var M,L;return d.token==='"'?(L=X(d),M=new h(L),M=J(d,M),M):ee(d)}function X(d){for(var M="";P(d)!==""&&P(d)!=='"';)P(d)==="\\"&&(M+=P(d),E(d)),M+=P(d),E(d);if(B(d),d.token!=='"')throw le(d,'End of string " expected');return B(d),JSON.parse('"'+M+'"')}function ee(d){var M,L;return d.token==="'"?(L=pe(d),M=new h(L),M=J(d,M),M):Ie(d)}function pe(d){for(var M="";P(d)!==""&&P(d)!=="'";)P(d)==="\\"&&(M+=P(d),E(d)),M+=P(d),E(d);if(B(d),d.token!=="'")throw le(d,"End of string ' expected");return B(d),JSON.parse('"'+M+'"')}function Ie(d){var M,L,z,te;if(d.token==="["){if(re(d),B(d),d.token!=="]"){var ie=Ge(d);if(d.token===";"){for(z=1,L=[ie];d.token===";";)B(d),L[z]=Ge(d),z++;if(d.token!=="]")throw le(d,"End of matrix ] expected");Z(d),B(d),te=L[0].items.length;for(var tt=1;tt<z;tt++)if(L[tt].items.length!==te)throw ne(d,"Column dimensions mismatch ("+L[tt].items.length+" !== "+te+")");M=new a(L)}else{if(d.token!=="]")throw le(d,"End of matrix ] expected");Z(d),B(d),M=ie}}else Z(d),B(d),M=new a([]);return J(d,M)}return wt(d)}function Ge(d){for(var M=[C(d)],L=1;d.token===",";)B(d),M[L]=C(d),L++;return new a(M)}function wt(d){if(d.token==="{"){re(d);var M,L={};do if(B(d),d.token!=="}"){if(d.token==='"')M=X(d);else if(d.token==="'")M=pe(d);else if(d.tokenType===T.SYMBOL)M=d.token,B(d);else throw le(d,"Symbol or string expected as object key");if(d.token!==":")throw le(d,"Colon : expected after object key");B(d),L[M]=C(d)}while(d.token===",");if(d.token!=="}")throw le(d,"Comma , or bracket } expected after object value");Z(d),B(d);var z=new p(L);return z=J(d,z),z}return Mt(d)}function Mt(d){var M;return d.tokenType===T.NUMBER?(M=d.token,B(d),new h(n(M,e.number))):Dt(d)}function Dt(d){var M;if(d.token==="("){if(re(d),B(d),M=C(d),d.token!==")")throw le(d,"Parenthesis ) expected");return Z(d),B(d),M=new g(M),M=J(d,M),M}return tr(d)}function tr(d){throw d.token===""?le(d,"Unexpected end of expression"):le(d,"Value expected")}function Et(d){return d.index-d.token.length+1}function le(d,M){var L=Et(d),z=new SyntaxError(M+" (char "+L+")");return z.char=L,z}function ne(d,M){var L=Et(d),z=new SyntaxError(M+" (char "+L+")");return z.char=L,z}return w}fn.name="parse";fn.path="expression";fn.factory=lh});var gs=K(wi=>{"use strict";function hh(o,e,r,t){var n=r(pn());return t("parse",{"string | Array | Matrix":n,"string | Array | Matrix, Object":n})}wi.name="parse";wi.factory=hh});var bs=K(Mi=>{"use strict";var ch=St();function fh(o,e,r,t){var n=r(pn());return t("compile",{string:function(a){return n(a).compile()},"Array | Matrix":function(a){return ch(a,function(s){return n(s).compile()})}})}Mi.name="compile";Mi.factory=fh});var ys=K(Ei=>{"use strict";var xs=St();function ph(o,e,r,t){var n=r(pn());return t("compile",{string:function(a){var s={};return n(a).compile().eval(s)},"string, Object":function(a,s){return n(a).compile().eval(s)},"Array | Matrix":function(a){var s={};return xs(a,function(u){return n(u).compile().eval(s)})},"Array | Matrix, Object":function(a,s){return xs(a,function(u){return n(u).compile().eval(s)})}})}Ei.name="eval";Ei.factory=ph});var Ms=K(Ai=>{"use strict";var ws=Xe();function dh(o,e,r,t){var n=t("format",{any:ws.format,"any, Object | function | number":ws.format});return n.toTex=void 0,n}Ai.name="format";Ai.factory=dh});var Ss=K((Fp,As)=>{var mh=To(),Pt=mh.create();Pt.import(gs());Pt.import(bs());Pt.import(ys());Pt.import(Ms());Pt.import({add:function(o,e){return o+e},subtract:function(o,e){return o-e},multiply:function(o,e){return o*e},divide:function(o,e){return o/e},mod:function(o,e){return o%e},unaryPlus:function(o){return o},unaryMinus:function(o){return-o},bitOr:function(o,e){return o|e},bitXor:function(o,e){return o^e},bitAnd:function(o,e){return o&e},bitNot:function(o){return~o},leftShift:function(o,e){return o<<e},rightArithShift:function(o,e){return o>>e},rightLogShift:function(o,e){return o>>>e},or:function(o,e){return!!(o||e)},xor:function(o,e){return!!o!=!!e},and:function(o,e){return!!(o&&e)},not:function(o){return!o},equal:function(o,e){return o==e},unequal:function(o,e){return o!=e},smaller:function(o,e){return o<e},larger:function(o,e){return o>e},smallerEq:function(o,e){return o<=e},largerEq:function(o,e){return o>=e},matrix:function(){throw new Error("Matrices not supported")},index:function(){throw new Error("Matrix indexes not supported")},pi:Math.PI,e:Math.E,true:!0,false:!1,null:null});var Es={};Object.getOwnPropertyNames(Math).forEach(function(o){Object.prototype.hasOwnProperty(o)||(Es[o]=Math[o])});Pt.import(Es);As.exports=Pt});var Ps=K((Ip,Fs)=>{Fs.exports=function(){"use strict";var o,e,r={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"},t,n=function(p){throw{name:"SyntaxError",message:p,at:o,text:t}},i=function(p){return p&&p!==e&&n("Expected '"+p+"' instead of '"+e+"'"),e=t.charAt(o),o+=1,e},a=function(){var p,m="";for(e==="-"&&(m="-",i("-"));e>="0"&&e<="9";)m+=e,i();if(e===".")for(m+=".";i()&&e>="0"&&e<="9";)m+=e;if(e==="e"||e==="E")for(m+=e,i(),(e==="-"||e==="+")&&(m+=e,i());e>="0"&&e<="9";)m+=e,i();if(p=+m,!isFinite(p))n("Bad number");else return p},s=function(){var p,m,g="",v;if(e==='"')for(;i();){if(e==='"')return i(),g;if(e==="\\")if(i(),e==="u"){for(v=0,m=0;m<4&&(p=parseInt(i(),16),!!isFinite(p));m+=1)v=v*16+p;g+=String.fromCharCode(v)}else if(typeof r[e]=="string")g+=r[e];else break;else g+=e}n("Bad string")},u=function(){for(;e&&e<=" ";)i()},l=function(){switch(e){case"t":return i("t"),i("r"),i("u"),i("e"),!0;case"f":return i("f"),i("a"),i("l"),i("s"),i("e"),!1;case"n":return i("n"),i("u"),i("l"),i("l"),null}n("Unexpected '"+e+"'")},h,c=function(){var p=[];if(e==="["){if(i("["),u(),e==="]")return i("]"),p;for(;e;){if(p.push(h()),u(),e==="]")return i("]"),p;i(","),u()}}n("Bad array")},f=function(){var p,m={};if(e==="{"){if(i("{"),u(),e==="}")return i("}"),m;for(;e;){if(p=s(),u(),i(":"),Object.hasOwnProperty.call(m,p)&&n("Duplicate key '"+p+"'"),m[p]=h(),u(),e==="}")return i("}"),m;i(","),u()}}n("Bad object")};return h=function(){switch(u(),e){case"{":return f();case"[":return c();case'"':return s();case"-":return a();default:return e>="0"&&e<="9"?a():l()}},function(p,m){var g;return t=p,o=0,e=" ",g=h(),u(),e&&n("Syntax error"),typeof m=="function"?function v(b,y){var S,w,T=b[y];if(T&&typeof T=="object")for(S in T)Object.prototype.hasOwnProperty.call(T,S)&&(w=v(T,S),w!==void 0?T[S]=w:delete T[S]);return m.call(b,y,T)}({"":g},""):g}}()});var wf={};Ja(wf,{IDS:()=>xf,collectEngines:()=>Bs,enginesReady:()=>Gs,make:()=>yf});var At=[],Qi=[],Zi=new WeakMap;function eo(o){let e=Zi.get(o);return e===void 0&&(e=o.getExtension("KHR_parallel_shader_compile"),Zi.set(o,e)),e}function Za(){for(let o=0;o<At.length;o++){let{gl:e,p:r}=At[o],t=eo(e),n=!0;try{n=!t||e.isContextLost()||e.getProgramParameter(r,t.COMPLETION_STATUS_KHR)!==!1||performance.now()-At[o].at>4e3}catch{n=!0}n&&At.splice(o--,1)}}function to(){return At.length<1?!0:(Za(),At.length<1)}function Xn(o,e){eo(o)&&At.push({gl:o,p:e,at:performance.now()})}function ro(o){!Qi.length&&to()?o():Qi.push(o)}var Ls=Ji(Ss());var Si=function(e){this.gl=e,this.textureIndex=0};Si.prototype.newTextureIndex=function(){let e=this.textureIndex;return this.textureIndex+=1,e};Si.prototype.reset=function(){this.textureIndex=0};var Ts=Si;function _t(o,e,r){this.gl=o,this.vShader=this.createShader(e,this.gl.VERTEX_SHADER),this.fShader=this.createShader(r,this.gl.FRAGMENT_SHADER),this.program=this.createProgram(this.vShader,this.fShader),this.locations={}}_t.prototype.use=function(){this.gl.useProgram(this.program)};_t.prototype.getUniformLocation=function(e){return this.gl.getUniformLocation(this.program,e)};_t.prototype.bindVertices=function(){this.use();let e=this.gl.getAttribLocation(this.program,"isf_position");this.buffer=this.gl.createBuffer(),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.buffer);let r=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]);this.gl.bufferData(this.gl.ARRAY_BUFFER,r,this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)};_t.prototype.cleanup=function(){this.gl.deleteShader(this.fShader),this.gl.deleteShader(this.vShader),this.gl.deleteProgram(this.program),this.gl.deleteBuffer(this.buffer)};_t.prototype.createShader=function(e,r){let t=this.gl.createShader(r);if(this.gl.shaderSource(t,e),this.gl.compileShader(t),!this.gl.getShaderParameter(t,this.gl.COMPILE_STATUS)){let i=this.gl.getShaderInfoLog(t);throw console.log("Error Compiling Shader ",i),new Error({message:i,type:"shader"})}return t};_t.prototype.createProgram=function(e,r){let t=this.gl.createProgram();if(this.gl.attachShader(t,e),this.gl.attachShader(t,r),this.gl.linkProgram(t),!this.gl.getProgramParameter(t,this.gl.LINK_STATUS)){let i=this.gl.getProgramInfoLog(t);throw console.log("Error in program linking",i),new Error({message:i,type:"program"})}return t};var Ti=_t;function dn(o,e){o==null&&(o={}),this.contextState=e,this.float=o.float,this.gl=this.contextState.gl,this.texture=this.gl.createTexture(),this.gl.bindTexture(this.gl.TEXTURE_2D,this.texture),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,!0),this.gl.bindTexture(this.gl.TEXTURE_2D,null)}dn.prototype.bind=function(e){e==null&&(e=-1);let r=this.contextState.newTextureIndex();this.gl.activeTexture(this.gl.TEXTURE0+r),this.gl.bindTexture(this.gl.TEXTURE_2D,this.texture),e!==-1&&this.gl.uniform1i(e,r)};dn.prototype.setSize=function(e,r){if(this.width!==e||this.height!==r){this.width=e,this.height=r;let t=this.float?this.gl.FLOAT:this.gl.UNSIGNED_BYTE;this.gl.bindTexture(this.gl.TEXTURE_2D,this.texture),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,e,r,0,this.gl.RGBA,t,null)}};dn.prototype.destroy=function(){this.gl.deleteTexture(this.texture)};var gr=dn;function zt(o,e){this.contextState=e,this.gl=this.contextState.gl,this.persistent=o.persistent,this.name=o.target,this.textures=[],this.textures.push(new gr(o,this.contextState)),this.textures.push(new gr(o,this.contextState)),this.flipFlop=!1,this.fbo=this.gl.createFramebuffer(),this.flipFlop=!1}zt.prototype.setSize=function(e,r){if(this.width!==e||this.height!==r){this.width=e,this.height=r;for(let t=0;t<this.textures.length;t++)this.textures[t].setSize(e,r)}};zt.prototype.readTexture=function(){return this.flipFlop?this.textures[1]:this.textures[0]};zt.prototype.writeTexture=function(){return this.flipFlop?this.textures[0]:this.textures[1]};zt.prototype.flip=function(){this.flipFlop=!this.flipFlop};zt.prototype.destroy=function(){for(let e=0;e<this.textures.length;e++)this.textures[e].destroy();this.gl.deleteFramebuffer(this.fbo)};var Rs=zt;var Ns=Ji(Ps()),_s="Something is wrong with your ISF metadata";function br(o){let r=/\*([^*]|[\r\n]|(\*+([^*/]|[\r\n])))*\*+/.exec(o);if(!r)throw new Error("There is no metadata here.");let t=r[0];t=t.substring(1,t.length-1);let n;try{n=(0,Ns.default)(t)}catch(s){let u=s.at,l=s.message||"Invalid JSON";if(u){let h=(t||"").substring(0,u).split(/\r\n|\r|\n/),c=h.length,f=h[c-1].length,p=`${_s}: ${l}        at line ${c} and position ${f}`,m=new Error(p);throw m.lineNumber=c,m.position=f,m}throw new Error(`${_s}: ${l}`)}let i=o.indexOf("/*"),a=o.indexOf("*/");return{objectValue:n,stringValue:t,startIndex:i,endIndex:a}}var vh={float:"float",image:"sampler2D",bool:"bool",event:"bool",long:"int",color:"vec4",point2D:"vec2"},Me=function(){};Me.prototype.parse=function(e,r){try{this.valid=!0,this.rawFragmentShader=e,this.rawVertexShader=r||Me.vertexShaderDefault,this.error=null;let t=br(this.rawFragmentShader),n=t.objectValue,i=t.stringValue;this.metadata=n,this.credit=n.CREDIT,this.categories=n.CATEGORIES,this.inputs=n.INPUTS,this.imports=n.IMPORTED||{},this.description=n.DESCRIPTION;let a=n.PASSES||[{}];this.passes=this.parsePasses(a);let s=this.rawFragmentShader.indexOf(i)+i.length+2;this.rawFragmentMain=this.rawFragmentShader.substring(s),this.generateShaders(),this.inferFilterType(),this.isfVersion=this.inferISFVersion()}catch(t){this.valid=!1,this.error=t,this.inputs=[],this.categories=[],this.credit="",this.errorLine=t.lineNumber}};Me.prototype.parsePasses=function(e){let r=[];for(let t=0;t<e.length;++t){let n=e[t],i={};n.TARGET&&(i.target=n.TARGET),i.persistent=!!n.PERSISTENT,i.width=n.WIDTH||"$WIDTH",i.height=n.HEIGHT||"$HEIGHT",i.float=!!n.FLOAT,r.push(i)}return r};Me.prototype.generateShaders=function(){this.uniformDefs="";for(let e=0;e<this.inputs.length;++e)this.addUniform(this.inputs[e]);for(let e=0;e<this.passes.length;++e)this.passes[e].target&&this.addUniform({NAME:this.passes[e].target,TYPE:"image"});for(let e in this.imports)({}).hasOwnProperty.call(this.imports,e)&&this.addUniform({NAME:e,TYPE:"image"});this.fragmentShader=this.buildFragmentShader(),this.vertexShader=this.buildVertexShader()};Me.prototype.addUniform=function(e){let r=this.inputToType(e.TYPE);this.addUniformLine(`uniform ${r} ${e.NAME};`),r==="sampler2D"&&this.addUniformLine(this.samplerUniforms(e))};Me.prototype.addUniformLine=function(e){this.uniformDefs+=`${e}
`};Me.prototype.samplerUniforms=function(e){let r=e.NAME,t="";return t+=`uniform vec4 _${r}_imgRect;
`,t+=`uniform vec2 _${r}_imgSize;
`,t+=`uniform bool _${r}_flip;
`,t+=`varying vec2 _${r}_normTexCoord;
`,t+=`varying vec2 _${r}_texCoord;
`,t+=`
`,t};Me.prototype.buildFragmentShader=function(){let e=this.replaceSpecialFunctions(this.rawFragmentMain);return Me.fragmentShaderSkeleton.replace("[[uniforms]]",this.uniformDefs).replace("[[main]]",e)};Me.prototype.replaceSpecialFunctions=function(e){let r;return r=/IMG_THIS_PIXEL\((.+?)\)/g,e=e.replace(r,(t,n)=>`texture2D(${n}, isf_FragNormCoord)`),r=/IMG_THIS_NORM_PIXEL\((.+?)\)/g,e=e.replace(r,(t,n)=>`texture2D(${n}, isf_FragNormCoord)`),r=/IMG_PIXEL\((.+?)\)/g,e=e.replace(r,(t,n)=>{let i=n.split(","),a=i[0],s=i[1];return`texture2D(${a}, (${s}) / RENDERSIZE)`}),r=/IMG_NORM_PIXEL\((.+?)\)/g,e=e.replace(r,(t,n)=>{let i=n.split(","),a=i[0],s=i[1];return`VVSAMPLER_2DBYNORM(${a}, _${a}_imgRect, _${a}_imgSize, _${a}_flip, ${s})`}),r=/IMG_SIZE\((.+?)\)/g,e=e.replace(r,(t,n)=>`_${n}_imgSize`),e};Me.prototype.buildVertexShader=function(){let e=`
`;for(let r=0;r<this.inputs.length;++r){let t=this.inputs[r];t.TYPE==="image"&&(e+=`${this.texCoordFunctions(t)}
`)}return Me.vertexShaderSkeleton.replace("[[functions]]",e).replace("[[uniforms]]",this.uniformDefs).replace("[[main]]",this.rawVertexShader)};Me.prototype.texCoordFunctions=function(e){let r=e.NAME;return["_[[name]]_texCoord =","    vec2(((isf_fragCoord.x / _[[name]]_imgSize.x * _[[name]]_imgRect.z) + _[[name]]_imgRect.x), ","          (isf_fragCoord.y / _[[name]]_imgSize.y * _[[name]]_imgRect.w) + _[[name]]_imgRect.y);","","_[[name]]_normTexCoord =","  vec2((((isf_FragNormCoord.x * _[[name]]_imgSize.x) / _[[name]]_imgSize.x * _[[name]]_imgRect.z) + _[[name]]_imgRect.x),","          ((isf_FragNormCoord.y * _[[name]]_imgSize.y) / _[[name]]_imgSize.y * _[[name]]_imgRect.w) + _[[name]]_imgRect.y);"].join(`
`).replace(/\[\[name\]\]/g,r)};Me.prototype.inferFilterType=function(){function e(n,i){return n.filter(i).length>0}let r=e(this.inputs,n=>n.TYPE==="image"&&n.NAME==="inputImage"),t=e(this.inputs,n=>n.TYPE==="image"&&n.NAME==="startImage")&&e(this.inputs,n=>n.TYPE==="image"&&n.NAME==="endImage")&&e(this.inputs,n=>n.TYPE==="float"&&n.NAME==="progress");r?this.type="filter":t?this.type="transition":this.type="generator"};Me.prototype.inferISFVersion=function(){let e=2;return(this.metadata.PERSISTENT_BUFFERS||this.rawFragmentShader.indexOf("vv_FragNormCoord")!==-1||this.rawVertexShader.indexOf("vv_vertShaderInit")!==-1||this.rawVertexShader.indexOf("vv_FragNormCoord")!==-1)&&(e=1),e};Me.prototype.inputToType=function(e){let r=vh[e];if(!r)throw new Error(`Unknown input type [${e}]`);return r};Me.fragmentShaderSkeleton=`
precision highp float;
precision highp int;

uniform int PASSINDEX;
uniform vec2 RENDERSIZE;
varying vec2 isf_FragNormCoord;
varying vec2 isf_FragCoord;
uniform float TIME;
uniform float TIMEDELTA;
uniform int FRAMEINDEX;
uniform vec4 DATE;

[[uniforms]]

// We don't need 2DRect functions since we control all inputs.  Don't need flip either, but leaving
// for consistency sake.
vec4 VVSAMPLER_2DBYPIXEL(sampler2D sampler, vec4 samplerImgRect, vec2 samplerImgSize, bool samplerFlip, vec2 loc) {
  return (samplerFlip)
    ? texture2D   (sampler,vec2(((loc.x/samplerImgSize.x*samplerImgRect.z)+samplerImgRect.x), (samplerImgRect.w-(loc.y/samplerImgSize.y*samplerImgRect.w)+samplerImgRect.y)))
    : texture2D   (sampler,vec2(((loc.x/samplerImgSize.x*samplerImgRect.z)+samplerImgRect.x), ((loc.y/samplerImgSize.y*samplerImgRect.w)+samplerImgRect.y)));
}
vec4 VVSAMPLER_2DBYNORM(sampler2D sampler, vec4 samplerImgRect, vec2 samplerImgSize, bool samplerFlip, vec2 normLoc)  {
  vec4    returnMe = VVSAMPLER_2DBYPIXEL(   sampler,samplerImgRect,samplerImgSize,samplerFlip,vec2(normLoc.x*samplerImgSize.x, normLoc.y*samplerImgSize.y));
  return returnMe;
}

[[main]]

`;Me.vertexShaderDefault=`
void main() {
  isf_vertShaderInit();
}
`;Me.vertexShaderSkeleton=`
precision highp float;
precision highp int;
void isf_vertShaderInit();

attribute vec2 isf_position; // -1..1

uniform int     PASSINDEX;
uniform vec2    RENDERSIZE;
varying vec2    isf_FragNormCoord; // 0..1
vec2    isf_fragCoord; // Pixel Space

[[uniforms]]

[[main]]
void isf_vertShaderInit(void)  {
gl_Position = vec4( isf_position, 0.0, 1.0 );
  isf_FragNormCoord = vec2((gl_Position.x+1.0)/2.0, (gl_Position.y+1.0)/2.0);
  isf_fragCoord = floor(isf_FragNormCoord * RENDERSIZE);
  [[functions]]
}
`;var mn=Me;function ks(o){let e=o.split(`
`);for(let r=0;r<e.length;r++)if(console.log("line",e[r]),e[r].indexOf("main()")!==-1)return r;return-1}function Ri(o,e,r){let t=ks(e),n=ks(r),s=/ERROR: (\d+):(\d+): (.*)/g.exec(o.message)[2];return parseInt(s,10)+n-t}var gh=Ls.default.eval;function be(o){this.gl=o,this.uniforms=[],this.contextState=new Ts(this.gl),this.setupPaintToScreen(),this.startTime=Date.now(),this.lastRenderTime=Date.now(),this.frameIndex=0}be.prototype.loadSource=function(e,r){let t=new mn;t.parse(e,r),this.sourceChanged(t.fragmentShader,t.vertexShader,t)};be.prototype.sourceChanged=function(e,r,t){if(this.fragmentShader=e,this.vertexShader=r,this.model=t,!this.model.valid){this.valid=!1,this.error=this.model.error,this.errorLine=this.model.errorLine;return}try{this.valid=!0,this.error=null,this.errorLine=null,this.setupGL(),this.initUniforms();for(let n=0;n<t.inputs.length;n++){let i=t.inputs[n];i.DEFAULT!==void 0&&this.setValue(i.NAME,i.DEFAULT)}}catch(n){this.valid=!1,this.error=n,this.errorLine=Ri(n,this.fragmentShader,this.model.rawFragmentShader)}};be.prototype.initUniforms=function(){this.uniforms=this.findUniforms(this.fragmentShader);let e=this.model.inputs;for(let r=0;r<e.length;++r){let t=e[r],n=this.uniforms[t.NAME];n&&(n.value=this.model[t.NAME],n.type==="t"&&(n.texture=new gr({},this.contextState)))}this.pushTextures()};be.prototype.setValue=function(e,r){this.program.use();let t=this.uniforms[e];if(!t){console.error(`No uniform named ${e}`);return}t.value=r,t.type==="t"&&(t.textureLoaded=!1),this.pushUniform(t)};be.prototype.setNormalizedValue=function(e,r){let t=this.model.inputs,n=null;for(let i=0;i<t.length;i++){let a=t[i];if(a.NAME===e){n=a;break}}n&&n.MIN!==void 0&&n.MAX!==void 0?this.setValue(e,n.MIN+(n.MAX-n.MIN)*r):console.log("Trying to set normalized value without MIN and MAX input",e,n)};be.prototype.setupPaintToScreen=function(){return this.paintProgram=new Ti(this.gl,this.basicVertexShader,this.basicFragmentShader),this.paintProgram.bindVertices()};be.prototype.setupGL=function(){this.cleanup(),this.program=new Ti(this.gl,this.vertexShader,this.fragmentShader),this.program.bindVertices(),this.generatePersistentBuffers()};be.prototype.generatePersistentBuffers=function(){this.renderBuffers=[];let e=this.model.passes;for(let r=0;r<e.length;++r){let t=e[r],n=new Rs(t,this.contextState);t.buffer=n,this.renderBuffers.push(n)}};be.prototype.paintToScreen=function(e,r){this.paintProgram.use(),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.viewport(0,0,e.width,e.height);let t=this.paintProgram.getUniformLocation("tex");r.readTexture().bind(t),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.program.use()};be.prototype.pushTextures=function(){Object.keys(this.uniforms).forEach(e=>{let r=this.uniforms[e];r.type==="t"&&this.pushTexture(r)})};be.prototype.pushTexture=function(e){if(!e.value||e.value.constructor.name!=="OffscreenCanvas"&&e.value.tagName!=="CANVAS"&&!e.value.complete&&e.value.readyState!==4)return;let r=this.program.getUniformLocation(e.name);if(e.texture.bind(r),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,e.value),!e.textureLoaded){let t=e.value;e.textureLoaded=!0;let n=t.naturalWidth||t.width||t.videoWidth,i=t.naturalHeight||t.height||t.videoHeight;this.setValue(`_${e.name}_imgSize`,[n,i]),this.setValue(`_${e.name}_imgRect`,[0,0,1,1]),this.setValue(`_${e.name}_flip`,!1)}};be.prototype.pushUniforms=function(){for(let e of this.uniforms)this.pushUniform(e)};be.prototype.pushUniform=function(e){let r=this.program.getUniformLocation(e.name);if(r!==-1){if(e.type==="t"){this.pushTexture(e);return}let t=e.value;switch(e.type){case"f":this.gl.uniform1f(r,t);break;case"v2":this.gl.uniform2f(r,t[0],t[1]);break;case"v3":this.gl.uniform3f(r,t[0],t[1],t[2]);break;case"v4":this.gl.uniform4f(r,t[0],t[1],t[2],t[3]);break;case"i":this.gl.uniform1i(r,t);break;case"color":this.gl.uniform4f(r,t[0],t[1],t[2],t[3]);break;default:console.log(`Unknown type for uniform setting ${e.type}`,e);break}}};be.prototype.findUniforms=function(e){let r=e.split(`
`),t={},n=r.length;for(let i=0;i<n;++i){let a=r[i].trim();if(a.indexOf("uniform")===0){let s=a.split(" "),u=s[2].substring(0,s[2].length-1),l=this.typeToUniform(s[1]);l.name=u,t[u]=l}}return t};be.prototype.typeToUniform=function(e){switch(e){case"float":return{type:"f",value:0};case"vec2":return{type:"v2",value:[0,0]};case"vec3":return{type:"v3",value:[0,0,0]};case"vec4":return{type:"v4",value:[0,0,0,0]};case"bool":return{type:"i",value:0};case"int":return{type:"i",value:0};case"color":return{type:"v4",value:[0,0,0,0]};case"point2D":return{type:"v2",value:[0,0],isPoint:!0};case"sampler2D":return{type:"t",value:{complete:!1,readyState:0},texture:null,textureUnit:null};default:throw new Error(`Unknown uniform type in ISFRenderer.typeToUniform: ${e}`)}};be.prototype.setDateUniforms=function(){let e=Date.now();this.setValue("TIME",(e-this.startTime)/1e3),this.setValue("TIMEDELTA",(e-this.lastRenderTime)/1e3),this.setValue("FRAMEINDEX",this.frameIndex++);let r=new Date;this.setValue("DATE",[r.getFullYear(),r.getMonth()+1,r.getDate(),r.getHours()*3600+r.getMinutes()*60+r.getSeconds()]),this.lastRenderTime=e};be.prototype.draw=function(e){this.contextState.reset(),this.program.use(),this.setDateUniforms();let r=this.renderBuffers;for(let i=0;i<r.length;++i){let a=r[i],s=a.readTexture(),u=this.program.getUniformLocation(a.name);s.bind(u),a.name&&(this.setValue(`_${a.name}_imgSize`,[a.width,a.height]),this.setValue(`_${a.name}_imgRect`,[0,0,1,1]),this.setValue(`_${a.name}_flip`,!1))}let t=null,n=this.model.passes;for(let i=0;i<n.length;++i){let a=n[i];this.setValue("PASSINDEX",i);let s=a.buffer;if(a.target){let u=this.evaluateSize(e,a.width),l=this.evaluateSize(e,a.height);s.setSize(u,l);let h=s.writeTexture();this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,s.fbo),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,h.texture,0),this.setValue("RENDERSIZE",[s.width,s.height]),t=s,this.gl.viewport(0,0,u,l)}else{let u=e.width,l=e.height;this.gl.bindTexture(this.gl.TEXTURE_2D,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.setValue("RENDERSIZE",[u,l]),t=null,this.gl.viewport(0,0,u,l)}this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.gl.bindTexture(this.gl.TEXTURE_2D,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null)}for(let i=0;i<r.length;++i)r[i].flip();t&&this.paintToScreen(e,t)};be.prototype.evaluateSize=function(e,r){r+="";let t=r.replace("$WIDTH",e.offsetWidth||e.width).replace("$HEIGHT",e.offsetHeight||e.height);for(let n in this.uniforms)if({}.hasOwnProperty.call(this.uniforms,n)){let i=this.uniforms[n];t=t.replace(`$${n}`,i.value)}return gh(t)};be.prototype.cleanup=function(){if(this.contextState.reset(),this.renderBuffers)for(let e=0;e<this.renderBuffers.length;++e)this.renderBuffers[e].destroy()};be.prototype.basicVertexShader=`precision mediump float;
precision mediump int;
attribute vec2 isf_position; // -1..1
varying vec2 texCoord;

void main(void) {
  // Since webgl doesn't support ftransform, we do this by hand.
  gl_Position = vec4(isf_position, 0, 1);
  texCoord = isf_position;
}
`;be.prototype.basicFragmentShader=`precision mediump float;
uniform sampler2D tex;
varying vec2 texCoord;
void main()
{
  gl_FragColor = texture2D(tex, texCoord * 0.5 + 0.5);
  //gl_FragColor = vec4(texCoord.x);
}`;var xh=0;function st(){return xh}var Is=250;var Ds=`
// \u2500\u2500 Organic toolkit \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// Shared by the Organic family, inserted after the ISF header by the registry
// (index.ts, withOrganic). GLSL ES 1.00 (the ISF runtime's dialect) : no uint, no
// bit ops, constant loop bounds. Everything is prefixed og_ because the shaders
// keep their own hash / vnoise.
//   hashes : sine-free (Dave Hoskins, MIT) : no banding on large grids
//   third-party: Hash without Sine
//   og_noised : gradient noise with analytic derivatives (Inigo Quilez, MIT)
//   og_voronoi : distance to the cell border (Quilez's two-pass method, second
//     pass 3x3 : near-exact, a third of the cost), so cracks and walls keep one
//     width and meet in clean junctions (F2 - F1 swells at the vertices)
//   og_blackbody : Planck-locus colour for a temperature (Tanner Helland's fit)

float og_hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 og_hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float og_vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(og_hash(i), og_hash(i + vec2(1.0, 0.0)), f.x),
             mix(og_hash(i + vec2(0.0, 1.0)), og_hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Gradient noise, ~[-0.7, 0.7], with its derivative in .yz.
// third-party: Inigo Quilez, gradient noise with derivatives
vec3 og_noised(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = og_hash2(i) * 2.0 - 1.0;
  vec2 gb = og_hash2(i + vec2(1.0, 0.0)) * 2.0 - 1.0;
  vec2 gc = og_hash2(i + vec2(0.0, 1.0)) * 2.0 - 1.0;
  vec2 gd = og_hash2(i + vec2(1.0, 1.0)) * 2.0 - 1.0;
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  return vec3(va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k,
              ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd)
                 + du * (u.yx * k + vec2(vb, vc) - va));
}

// fbm of gradient noise, 0..1-ish, up to 8 octaves (rotated, non-integer lacunarity).
float og_fbm(vec2 p, float octaves) {
  float s = 0.0, a = 0.5;
  mat2 m = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 8; i++) {
    if (float(i) >= octaves) break;
    s += a * og_noised(p).x;
    p = m * p * 2.03 + 11.7;
    a *= 0.5;
  }
  return 0.5 + s;
}

// Voronoi : x = distance to the nearest border, y = cell id (0..1), z = F1.
// third-party: Inigo Quilez, Voronoi border distance
vec3 og_voronoi(vec2 x) {
  vec2 n = floor(x), f = fract(x);
  vec2 mg = vec2(0.0), mr = vec2(0.0);
  float md = 8.0, id = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 r = g + og_hash2(n + g) - f;
      float d = dot(r, r);
      if (d < md) { md = d; mr = r; mg = g; id = og_hash(n + g + 41.7); }
    }
  }
  float f1 = sqrt(md);
  md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 r = g + og_hash2(n + g) - f;
      if (dot(mr - r, mr - r) > 0.00001) md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
    }
  }
  return vec3(md, id, f1);
}

// Cheap Worley F1 / F2 / id (3x3) : cell interiors, grains, areolae.
vec3 og_worley(vec2 p) {
  vec2 ip = floor(p), fp = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 r = g + og_hash2(ip + g) - fp;
      float d = dot(r, r);
      if (d < d1) { d2 = d1; d1 = d; id = og_hash(ip + g + 41.7); } else if (d < d2) { d2 = d; }
    }
  }
  return vec3(sqrt(d1), sqrt(d2), id);
}

// Blackbody colour (normalised so the brightest channel is 1) for a temperature
// in kelvin. Flames sit between ~900 K (dull red) and ~2200 K (yellow-white).
vec3 og_blackbody(float kelvin) {
  float t = kelvin / 100.0;
  float r = t <= 66.0 ? 1.0 : clamp(1.2929 * pow(t - 60.0, -0.1332), 0.0, 1.0);
  float g = t <= 66.0 ? clamp(0.3901 * log(t) - 0.6318, 0.0, 1.0) : clamp(1.1298 * pow(t - 60.0, -0.0755), 0.0, 1.0);
  float b = t >= 66.0 ? 1.0 : (t <= 19.0 ? 0.0 : clamp(0.5432 * log(t - 10.0) - 1.1963, 0.0, 1.0));
  return vec3(r, g, b);
}
`;var xr=`#version 300 es
in vec2 p; out vec2 vUV;
void main(){ vUV = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`,je=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform vec2 RENDERSIZE;
${Ds}
`;var Cs=new WeakMap;function wh(o){let e=Cs.get(o);return e===void 0&&(e=o.getExtension("KHR_parallel_shader_compile"),Cs.set(o,e)),e}var Mh=2,Os=new WeakMap;function Us(o){let e=st(),r=Os.get(o);return(!r||r.gen!==e)&&(r={gen:e,m:new Map},Os.set(o,r)),r.m}var pt=class{constructor(e,r,t,n=xr){this.gl=e;this.label=t;this.key=n+"\0"+r;let i=Us(e).get(this.key)?.pop();if(i){this.p=i.p,this.locs=i.locs,this.v=this.f=null,this.issued=this.linked=!0,this.okKnown=!0;return}let a=(h,c)=>{let f=e.createShader(h);return e.shaderSource(f,c),e.compileShader(f),f},s=a(e.VERTEX_SHADER,n),u=a(e.FRAGMENT_SHADER,r),l=e.createProgram();e.attachShader(l,s),e.attachShader(l,u),e.bindAttribLocation(l,0,"p"),this.v=s,this.f=u,this.p=l,ro(()=>{this.gone||(e.linkProgram(l),Xn(e,l),this.issued=!0)})}p;locs=new Map;v;f;okKnown=null;linked=!1;key;gen=st();issued=!1;linkedAt=-1;gone=!1;done(){if(this.linked)return!0;if(!this.issued)return!1;let e=wh(this.gl);if(!e)return this.linked=!0;if(this.linkedAt<0){if(!this.gl.getProgramParameter(this.p,e.COMPLETION_STATUS_KHR))return!1;this.linkedAt=performance.now()}return performance.now()-this.linkedAt>=Is&&(this.linked=!0),this.linked}get ok(){if(this.okKnown!==null)return this.okKnown;if(!this.done())return!1;let e=this.gl,r=!0;for(let t of[this.v,this.f])t&&!e.getShaderParameter(t,e.COMPILE_STATUS)&&(console.error(`[${this.label}] compile:`,e.getShaderInfoLog(t)),r=!1);return r&&!e.getProgramParameter(this.p,e.LINK_STATUS)&&(console.error(`[${this.label}] link:`,e.getProgramInfoLog(this.p)),r=!1),this.v&&e.deleteShader(this.v),this.f&&e.deleteShader(this.f),this.v=this.f=null,this.linked=!0,this.okKnown=r,r}u(e){let r=this.locs.get(e);return r===void 0&&(r=this.gl.getUniformLocation(this.p,e),this.locs.set(e,r)),r}use(){return this.gl.useProgram(this.p),this}f1(e,r){return this.gl.uniform1f(this.u(e),r),this}f2(e,r,t){return this.gl.uniform2f(this.u(e),r,t),this}f3(e,r,t,n){return this.gl.uniform3f(this.u(e),r,t,n),this}f4(e,r,t,n,i){return this.gl.uniform4f(this.u(e),r,t,n,i),this}i1(e,r){return this.gl.uniform1i(this.u(e),r),this}i2(e,r,t){return this.gl.uniform2i(this.u(e),r,t),this}dispose(){if(!this.gone){if(this.gone=!0,this.gen===st()&&!this.gl.isContextLost()&&this.done()&&this.ok){let e=Us(this.gl),r=e.get(this.key);if(r||e.set(this.key,r=[]),r.length<Mh){r.push({p:this.p,locs:this.locs});return}}this.v&&this.gl.deleteShader(this.v),this.f&&this.gl.deleteShader(this.f),this.v=this.f=null,this.gl.deleteProgram(this.p)}}},vn=null;function Bs(o){let e=vn,r=[];vn=r;try{return{value:o(),engines:r}}finally{vn=e}}function Gs(o){for(let e of o)if(!e.ready())return!1;return!0}var Ue=class{constructor(e,r){this.gl=e;this.label=r;this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.pointVao=e.createVertexArray(),vn?.push(this)}vao;pointVao;quad;progs=[];ready(){for(let e of this.progs)if(!e.done())return!1;return!0}drawPointsAdd(e,r,t,n){let i=this.gl;i.bindFramebuffer(i.FRAMEBUFFER,e),i.viewport(0,0,r,t),i.bindVertexArray(this.pointVao),i.enable(i.BLEND),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ONE),i.drawArrays(i.POINTS,0,n),i.disable(i.BLEND),i.bindVertexArray(null)}prog(e,r){let t=new pt(this.gl,e,this.label,r);return this.progs.push(t),t}get ok(){return this.progs.every(e=>e.ok)}target(e,r,t={}){let n=this.gl,i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),t.half==="r"?n.texImage2D(n.TEXTURE_2D,0,n.R16F,e,r,0,n.RED,n.HALF_FLOAT,null):t.half==="rgba"?n.texImage2D(n.TEXTURE_2D,0,n.RGBA16F,e,r,0,n.RGBA,n.HALF_FLOAT,null):t.float!==!1?n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,e,r,0,n.RGBA,n.FLOAT,null):n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,r,0,n.RGBA,n.UNSIGNED_BYTE,null);let a=t.linear?n.LINEAR:n.NEAREST;n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,a);let s=t.repeat?n.REPEAT:n.CLAMP_TO_EDGE;n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,s),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,s),n.bindTexture(n.TEXTURE_2D,null);let u=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,u),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null),{tex:i,fbo:u,w:e,h:r}}freeTarget(e){e&&(this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.tex))}bind(e,r){let t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,r)}draw(e,r,t){let n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,r,t),n.bindVertexArray(this.vao),n.drawArrays(n.TRIANGLES,0,3)}done(e=4){let r=this.gl;for(let t=e-1;t>=0;t--)r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,null);r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindVertexArray(null)}dispose(){let e=this.gl;for(let r of this.progs)r.dispose();this.progs=[],e.bindVertexArray(this.vao),e.deleteBuffer(this.quad),e.bindVertexArray(null),e.deleteVertexArray(this.vao),e.deleteVertexArray(this.pointVao)}},Be=class{last=-1;tick(e){let r=Number.isFinite(e)?e:performance.now()/1e3,t=this.last<0?1/60:Math.max(0,Math.min(.1,r-this.last));return this.last=r,t}};function x(o,e,r){let t=o[e];return typeof t=="number"&&Number.isFinite(t)?t:r}function ce(o,e,r){let t=o[e];return Array.isArray(t)&&t.length>=3?[t[0],t[1],t[2]]:r}var Ee=class{prev=0;fired(e){let r=e>.5&&this.prev<=.5;return this.prev=e,r}};var Te=()=>0;var de={feature:(o,e)=>0};var Nt=new Map,gn=0;function Vt(){gn++}function qt(o,e,r){let t=e+"x"+r,n=Nt.get(t);if(n&&n.gl===o)return n;let i=Math.max(1,Math.min(4,o.getParameter(o.MAX_SAMPLES)||4)),a=o.createFramebuffer(),s=o.createRenderbuffer(),u=o.createRenderbuffer();o.bindRenderbuffer(o.RENDERBUFFER,s),o.renderbufferStorageMultisample(o.RENDERBUFFER,i,o.RGBA8,e,r),o.bindRenderbuffer(o.RENDERBUFFER,u),o.renderbufferStorageMultisample(o.RENDERBUFFER,i,o.DEPTH24_STENCIL8,e,r),o.bindRenderbuffer(o.RENDERBUFFER,null),o.bindFramebuffer(o.FRAMEBUFFER,a),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,s),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,u),o.bindFramebuffer(o.FRAMEBUFFER,null);let l={gl:o,gen:0,w:e,h:r,fbo:a,rb:[s,u],samples:i};for(Nt.set(t,l);Nt.size>3;){let[h,c]=Nt.entries().next().value;zs(c),Nt.delete(h)}return l}function zs(o){o.gl.deleteFramebuffer(o.fbo);for(let e of o.rb)o.gl.deleteRenderbuffer(e)}function Wt(o){if(gn=Math.max(0,gn-1),!gn){for(let e of Nt.values())e.gl===o&&zs(e);Nt.clear()}}var Eh=`
// The color a film of \`nm\` nanometers gives back at this angle (cosI : the incidence).
// Nine wavelengths, each weighted by a rough tristimulus response. 0 nm reflects
// nothing (the black of a bubble about to burst).
vec3 filmColor(float nm, float cosI, float ior) {
  float sinT2 = (1.0 - cosI * cosI) / (ior * ior);
  float cosT = sqrt(max(0.0, 1.0 - sinT2));
  vec3 sum = vec3(0.0);
  vec3 norm = vec3(0.0);
  for (int i = 0; i < 9; i++) {
    float l = 400.0 + 35.0 * float(i);
    float phase = 12.5663706 * ior * nm * cosT / l;
    // two-beam reflectance, the half-wave shift at the first face makes a thin film dark
    float I = 0.5 - 0.5 * cos(phase);
    // (squared by hand : pow() of a negative base is undefined, NaN on some drivers)
    float wq1 = (l - 605.0) / 52.0, wq2 = (l - 445.0) / 24.0, wq3 = (l - 545.0) / 48.0, wq4 = (l - 455.0) / 34.0;
    vec3 w = vec3(exp(-wq1 * wq1) + 0.18 * exp(-wq2 * wq2), exp(-wq3 * wq3), exp(-wq4 * wq4));
    sum += I * w;
    norm += w;
  }
  return sum / norm;
}
`,bn=`${Eh}
// A photo studio to reflect : a dark room, a big softbox where the lamp stands, a
// strip light opposite, a floor. It turns with the lamp, so turning the light slides
// every reflection across the metal.
vec3 studio(vec3 r, float az) {
  float c = cos(-az), s = sin(-az);
  vec3 q = vec3(c * r.x - s * r.y, s * r.x + c * r.y, r.z);
  // a pale ceiling, a hard dark horizon, a warm floor : what makes metal read as metal
  vec3 sky = mix(vec3(0.86, 0.89, 0.95), vec3(0.09, 0.1, 0.13), smoothstep(0.06, 0.92, q.z));
  vec3 gnd = mix(vec3(0.008, 0.008, 0.01), vec3(0.17, 0.145, 0.125), smoothstep(0.0, -0.85, q.z));
  vec3 room = mix(gnd, sky, smoothstep(-0.015, 0.03, q.z));
  // the key softbox
  float bx = smoothstep(0.6, 0.44, abs(q.y)) * smoothstep(0.1, 0.26, q.x) * smoothstep(0.92, 0.7, q.x);
  bx *= smoothstep(0.04, 0.16, q.z);
  // the strip light opposite
  float strip = smoothstep(0.1, 0.05, abs(q.y - 0.25)) * smoothstep(-0.2, -0.32, q.x) * smoothstep(0.92, 0.7, -q.x) * smoothstep(0.0, 0.12, q.z);
  return room + vec3(1.0, 0.98, 0.95) * bx * 1.7 + vec3(0.72, 0.8, 1.0) * strip * 0.9;
}

// Flowing metal : instead of the room, bands of light running across the surface by
// themselves. The bands live in the direction the surface reflects, so they wrap round
// the real volume, and a little in the frame, so a flat top still shows them passing.
// Red and blue read the same bands a little ahead and behind : the color split, widest
// where the surface turns away, as a prism does.
uniform float uFlow, uFlowT, uBands, uSplit, uRipple;
float flowN(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec4 q = vec4(i.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
  // third-party: Hash without Sine
  vec3 a = fract(vec3(q.xyx) * 0.1031); a += dot(a, a.yzx + 33.33);
  vec3 b = fract(vec3(q.zyz) * 0.1031); b += dot(b, b.yzx + 33.33);
  vec3 c = fract(vec3(q.xwx) * 0.1031); c += dot(c, c.yzx + 33.33);
  vec3 d = fract(vec3(q.zwz) * 0.1031); d += dot(d, d.yzx + 33.33);
  return mix(mix(fract((a.x + a.y) * a.z), fract((b.x + b.y) * b.z), f.x),
             mix(fract((c.x + c.y) * c.z), fract((d.x + d.y) * d.z), f.x), f.y);
}
// Where in the bands this reflection falls (they run at an angle to the lamp, and turn with it)
float flowAt(vec3 r, vec2 P, float az) {
  vec2 d = vec2(cos(az + 1.22), sin(az + 1.22));
  float rip = uRipple > 0.0 ? uRipple * 1.5 * (flowN(P * 3.1 + uFlowT * 0.23) + 0.5 * flowN(P * 7.3 - uFlowT * 0.31) - 0.75) : 0.0;
  return dot(r.xy, d) * uBands * 0.55 + dot(P, d) * uBands * 0.45 + rip - uFlowT;
}
// One band, s in 0..1 : a hard bright line, a dark gap, a thin line, then a long slide to dark
float flowBand(float s, float w) {
  float first = smoothstep(0.0, w, s) - smoothstep(0.07, 0.07 + w, s);
  float rest = smoothstep(0.11, 0.11 + w, s) * (1.0 - smoothstep(0.11, 1.0, s));
  return max(first, rest * rest);
}
// What this direction sees : the room, or as much of the bands as FLOWING asks
vec3 roomAt(vec3 r, float az, vec2 P, float nv, float w) {
  vec3 st = studio(r, az);
  if (uFlow <= 0.0) return st;
  float s = flowAt(r, P, az);
  float sp = uSplit * (0.03 + 0.34 * (1.0 - nv));
  vec3 b = vec3(flowBand(fract(s + sp), w), flowBand(fract(s), w), flowBand(fract(s - 1.3 * sp), w));
  return mix(st, mix(vec3(0.03, 0.03, 0.045), vec3(1.0, 1.0, 1.03), b), uFlow);
}

// The foil's knobs : how much rainbow (0 : silver), the flakes per frame height,
// how many glints fire. A shader that never uses the foil leaves them at 0.
uniform float uFoilSat, uFoilScale, uFoilGlint;
float foilHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 foilHue(float h) {
  vec3 c = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return c * c * (3.0 - 2.0 * c);
}

// A surface lit : M the material (0 matte 1 metal 2 brushed 3 gloss plastic 4 chrome
// 5 ink 6 film 7 foil), N its normal, L the lamp, a its color, g how tight its highlight.
vec3 shadeSurface(float M, vec3 a, vec3 N, vec3 L, float az, float g, vec3 reflected, float reflectAmt, float film, float filmNm, vec2 P) {
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float nl = max(0.0, dot(N, L));
  float nv = max(0.0, N.z);
  float fres = pow(1.0 - nv, 5.0);
  vec3 r = reflect(-V, N);
  // (the band edges as wide as a pixel of them, so they never shimmer where they crowd)
  float w = uFlow > 0.0 ? 0.012 + 1.5 * fwidth(flowAt(r, P, az)) : 0.012;
  vec3 env = mix(roomAt(r, az, P, nv, w), reflected, reflectAmt);
  vec3 c;
  if (M < 0.5) {
    // matte : a soft wrapped light and a broad dull sheen, as on modeling clay
    float wrap = (dot(N, L) + 0.45) / 1.45;
    c = a * (0.14 + 0.92 * max(0.0, wrap) * max(0.0, wrap)) + vec3(0.12) * pow(max(0.0, dot(N, H)), 14.0);
    c += a * fres * 0.15 + env * reflectAmt * 0.25;
  } else if (M < 1.5) {
    // polished colored metal
    c = env * mix(vec3(1.0), a * 1.35, 0.72) + vec3(1.0) * pow(max(0.0, dot(N, H)), 90.0 * g) * 0.9;
  } else if (M < 2.5) {
    // brushed metal : the highlight stretched across the cut
    // and the room's reflection blurred by the scratches, with a shoulder : never a flat band
    vec3 e = roomAt(normalize(r + vec3(0.17, 0.0, 0.0)), az, P, nv, w + 0.1) + roomAt(normalize(r - vec3(0.17, 0.0, 0.0)), az, P, nv, w + 0.1)
           + roomAt(normalize(r + vec3(0.0, 0.17, 0.0)), az, P, nv, w + 0.1) + roomAt(normalize(r - vec3(0.0, 0.17, 0.0)), az, P, nv, w + 0.1);
    e = mix(e * 0.25, reflected, reflectAmt);
    e /= 1.0 + 0.35 * e;
    float sp = pow(max(0.0, dot(N, H)), 22.0 * g);
    c = e * mix(vec3(1.0), a * 1.3, 0.8) * 0.85 + a * sp * 0.45 + vec3(0.9) * pow(sp, 6.0) * 0.3;
  } else if (M < 3.5) {
    // molded plastic : a colored body, a clear hard shine
    c = a * (0.2 + 0.85 * nl) + vec3(1.0) * pow(max(0.0, dot(N, H)), 120.0 * g) * 0.75 + env * (0.04 + 0.5 * fres);
  } else if (M < 4.5) {
    // chrome : only what it reflects
    c = env * mix(vec3(1.0), a * 1.25, 0.18) + vec3(1.0) * pow(max(0.0, dot(N, H)), 200.0 * g) * 1.2;
  } else if (M < 5.5) {
    // ink : flat
    c = a;
  } else if (M > 6.5) {
    // foil : each flake (a cell in the frame, so they hold at 4K and on the dome) is
    // tilted a little its own way; the hue follows the angle, the lamp and the place
    vec2 cell = floor(P * max(8.0, uFoilScale));
    float r1 = foilHash(cell), r2 = foilHash(cell + 17.31);
    vec3 Nf = normalize(N + (vec3(r1, r2, 0.5) - 0.5) * 0.09);
    // (the hue from the surface itself, so the rainbow runs in bands over the folds;
    // each flake only nudges it, and tilts its own glint and grain)
    float facing = max(0.0, N.z);
    float fresF = pow(1.0 - facing, 1.5);
    vec3 rb = foilHue(fract(az * 0.159 + facing * 1.7 + length(P) * 0.9 + r1 * 0.03));
    vec3 tintF = mix(vec3(1.0), rb, uFoilSat);
    float flake = 0.82 + 0.18 * r2;
    // a sparse set of flakes flashes at its own angle, as the lamp moves
    float gate = fract(r2 * 13.7 + max(0.0, Nf.z) * 6.0 + az * 0.8);
    float glint = smoothstep(1.0 - 0.012 * (0.3 + 2.0 * uFoilGlint), 1.0, gate) * 5.0 * uFoilGlint;
    vec3 rf = reflect(-V, Nf);
    vec3 e = mix(roomAt(rf, az, P, facing, w), reflected, reflectAmt);
    // the metal's color tinted by the rainbow : the reflections themselves go iridescent
    vec3 F0 = mix(vec3(0.92), a, 0.45) * (0.3 + tintF * 0.85);
    c = e * F0 * flake + tintF * ((0.22 + 0.78 * fresF) * flake * 0.22 + glint * fresF * 0.5)
      + vec3(1.0) * pow(max(0.0, dot(Nf, H)), 160.0 * g) * 0.7;
  } else {
    // a soap film over dark : its colors, what it reflects on top
    vec3 f = filmColor(filmNm, nv, 1.33);
    c = f * f * (0.3 + 0.62 * nv) + env * (0.05 + 0.55 * fres) + vec3(1.0) * pow(max(0.0, dot(N, H)), 160.0 * g) * 0.8;
  }
  // an oil slick over anything shiny
  if (film > 0.0 && M >= 0.5 && M < 5.5) {
    vec3 f = filmColor(filmNm, nv, 1.4);
    c = mix(c, c * (0.2 + 1.5 * f) + f * f * 0.1, film);
  }
  return c;
}
`;var yr=class{a;n=0;constructor(e=1024){this.a=new Float32Array(e)}push(e){if(this.n>=this.a.length){let r=new Float32Array(Math.max(64,this.a.length*2));r.set(this.a),this.a=r}this.a[this.n++]=e}push3(e,r,t){this.push(e),this.push(r),this.push(t)}done(){return this.a.slice(0,this.n)}},Ht=class{a;n=0;constructor(e=1024){this.a=new Uint32Array(e)}push(e){if(this.n>=this.a.length){let r=new Uint32Array(Math.max(64,this.a.length*2));r.set(this.a),this.a=r}this.a[this.n++]=e}done(){return this.a.slice(0,this.n)}},Pi=class{a;n=0;constructor(e=1024){this.a=new Uint8Array(e)}push(e){if(this.n>=this.a.length){let r=new Uint8Array(Math.max(64,this.a.length*2));r.set(this.a),this.a=r}this.a[this.n++]=e}done(){return this.a.slice(0,this.n)}},Xt=["sphere","torus","cylinder","open cylinder","cube","open cube","plane","disc","cone","capsule","tetrahedron","octahedron","dodecahedron","icosahedron","knot"],Mr=Xt.length,wr=class{pos=[];nrm=[];uv=[];idx=[];get count(){return this.pos.length/3}v(e,r,t,n){let i=Math.hypot(r[0],r[1],r[2])||1;return this.pos.push(e[0],e[1],e[2]),this.nrm.push(r[0]/i,r[1]/i,r[2]/i),this.uv.push(t,n),this.count-1}tri(e,r,t){let n=this.pos,i=this.nrm,a=n[e*3],s=n[e*3+1],u=n[e*3+2],l=n[r*3]-a,h=n[r*3+1]-s,c=n[r*3+2]-u,f=n[t*3]-a,p=n[t*3+1]-s,m=n[t*3+2]-u,g=h*m-c*p,v=c*f-l*m,b=l*p-h*f;if(g*g+v*v+b*b<1e-18)return;let y=i[e*3]+i[r*3]+i[t*3],S=i[e*3+1]+i[r*3+1]+i[t*3+1],w=i[e*3+2]+i[r*3+2]+i[t*3+2];g*y+v*S+b*w<0?this.idx.push(e,t,r):this.idx.push(e,r,t)}quad(e,r,t,n){this.tri(e,r,t),this.tri(e,t,n)}flatTri(e,r,t,n){let i=jt(We(r,e),We(t,e));dt(i,qe(qe(e,r),t))<0&&(i=Ye(i,-1));let a=at(We(r,e)),s=at(jt(i,a)),u=Ye(qe(qe(e,r),t),1/3),l=f=>{let p=We(f,u);return[.5+dt(p,a)*.7,.5-dt(p,s)*.7]},h=(f,p)=>{let m=qe(e,qe(Ye(We(r,e),f/n),Ye(We(t,e),p/n))),[g,v]=l(m);return this.v(m,i,g,v)},c=[];for(let f=0;f<=n;f++){c[f]=[];for(let p=0;p<=n-f;p++)c[f][p]=h(f,p)}for(let f=0;f<n;f++)for(let p=0;p<n-f;p++)this.tri(c[f][p],c[f+1][p],c[f][p+1]),p<n-f-1&&this.tri(c[f+1][p],c[f+1][p+1],c[f][p+1])}flatPoly(e,r){let t=Ye(e.reduce((n,i)=>qe(n,i),[0,0,0]),1/e.length);for(let n=0;n<e.length;n++)this.flatTri(t,e[n],e[(n+1)%e.length],r)}raw(e){return{pos:new Float32Array(this.pos),nrm:new Float32Array(this.nrm),uv:new Float32Array(this.uv),idx:new Uint32Array(this.idx),format:e}}},qe=(o,e)=>[o[0]+e[0],o[1]+e[1],o[2]+e[2]],We=(o,e)=>[o[0]-e[0],o[1]-e[1],o[2]-e[2]],Ye=(o,e)=>[o[0]*e,o[1]*e,o[2]*e],dt=(o,e)=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2],jt=(o,e)=>[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]],at=o=>{let e=Math.hypot(o[0],o[1],o[2])||1;return[o[0]/e,o[1]/e,o[2]/e]};function xn(o,e,r){let t=o.count;for(let i=0;i<e.length;i++){let a=e[i];for(let s=0;s<=r;s++){let u=s/r*Math.PI*2,l=Math.cos(u),h=Math.sin(u);o.v([a.r*h,a.y,a.r*l],[a.nr*h,a.ny,a.nr*l],s/r,a.v)}}let n=r+1;for(let i=0;i<e.length-1;i++)for(let a=0;a<r;a++){let s=t+i*n+a,u=s+1,l=s+n+1,h=s+n;o.quad(s,u,l,h)}}function yn(o,e,r,t,n,i){let a=o.count,s=[0,t,0];o.v([0,r,0],s,.5,.5);for(let u=1;u<=i;u++){let l=e*u/i;for(let h=0;h<n;h++){let c=h/n*Math.PI*2;o.v([l*Math.sin(c),r,l*Math.cos(c)],s,.5+.5*(l/e)*Math.sin(c),.5-.5*t*(l/e)*Math.cos(c))}}for(let u=0;u<n;u++)o.tri(a,a+1+u,a+1+(u+1)%n);for(let u=1;u<i;u++){let l=a+1+(u-1)*n,h=a+1+u*n;for(let c=0;c<n;c++){let f=(c+1)%n;o.quad(l+c,h+c,h+f,l+f)}}}function Vs(o,e,r,t,n){let i=at(jt(r,t)),a=o.count;for(let u=0;u<=n;u++)for(let l=0;l<=n;l++){let h=u/n*2-1,c=l/n*2-1;o.v(qe(e,qe(Ye(r,h),Ye(t,c))),i,u/n,1-l/n)}let s=n+1;for(let u=0;u<n;u++)for(let l=0;l<n;l++){let h=a+u*s+l;o.quad(h,h+s,h+s+1,h+1)}}var Fi=(1+Math.sqrt(5))/2;function Ah(o,e){let r=new wr;if(o==="tetra"){let t=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];for(let[n,i,a]of[[0,1,2],[0,3,1],[0,2,3],[1,3,2]])r.flatTri(t[n],t[i],t[a],e)}else if(o==="octa"){let t=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(let[n,i,a]of[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]])r.flatTri(t[n],t[i],t[a],e)}else if(o==="icosa"){let t=Fi,n=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let[a,s,u]of i)r.flatTri(n[a],n[s],n[u],e)}else{let t=Fi,n=1/Fi,i=[];for(let s of[-1,1])for(let u of[-1,1])for(let l of[-1,1])i.push([s,u,l]);for(let s of[-1,1])for(let u of[-1,1])i.push([0,s*n,u*t]),i.push([s*n,u*t,0]),i.push([s*t,0,u*n]);let a=[];for(let s of[-1,1])for(let u of[-1,1])a.push([0,s*t,u]),a.push([s*t,u,0]),a.push([u,0,s*t]);for(let s of a){let u=at(s),l=i.map((p,m)=>({i:m,k:dt(at(p),u)})).sort((p,m)=>m.k-p.k).slice(0,5).map(p=>i[p.i]),h=Ye(l.reduce((p,m)=>qe(p,m),[0,0,0]),.2),c=at(We(l[0],h)),f=jt(u,c);l.sort((p,m)=>Math.atan2(dt(We(p,h),f),dt(We(p,h),c))-Math.atan2(dt(We(m,h),f),dt(We(m,h),c))),r.flatPoly(l,e)}}return r}function qs(o,e,r){let t=Math.max(3,Math.min(256,Math.round(e))),n=Math.max(.03,Math.min(.95,r)),i=new wr,a=Xt[Math.max(0,Math.min(Xt.length-1,o))]??"sphere",s=Math.max(1,Math.min(32,Math.round(t/4)));switch(a){case"sphere":{let u=Math.max(2,Math.round(t/2)),l=[];for(let h=0;h<=u;h++){let c=h/u*Math.PI;l.push({r:Math.sin(c),y:Math.cos(c),nr:Math.sin(c),ny:Math.cos(c),v:h/u})}xn(i,l,t);break}case"capsule":{let h=Math.max(2,Math.round(t/4)),c=[];for(let p=0;p<=h;p++){let m=p/h*Math.PI/2;c.push({r:.48*Math.sin(m),y:.48+.48*Math.cos(m),nr:Math.sin(m),ny:Math.cos(m),v:0})}for(let p=0;p<=h;p++){let m=Math.PI/2+p/h*Math.PI/2;c.push({r:.48*Math.sin(m),y:-.48+.48*Math.cos(m),nr:Math.sin(m),ny:Math.cos(m),v:0})}let f=c.length-1;c.forEach((p,m)=>{p.v=m/f}),xn(i,c,t);break}case"torus":{let u=1/(1+n),l=n/(1+n),h=Math.max(3,Math.round(t/2)),c=i.count;for(let p=0;p<=t;p++){let m=p/t*Math.PI*2;for(let g=0;g<=h;g++){let v=g/h*Math.PI*2,b=[Math.cos(v)*Math.cos(m),Math.sin(v),Math.cos(v)*Math.sin(m)];i.v([(u+l*Math.cos(v))*Math.cos(m),l*Math.sin(v),(u+l*Math.cos(v))*Math.sin(m)],b,p/t,g/h)}}let f=h+1;for(let p=0;p<t;p++)for(let m=0;m<h;m++){let g=c+p*f+m;i.quad(g,g+f,g+f+1,g+1)}break}case"cylinder":case"open cylinder":{let h=[];for(let c=0;c<=s;c++)h.push({r:.7,y:.7-2*.7*c/s,nr:1,ny:0,v:c/s});xn(i,h,t),a==="cylinder"&&(yn(i,.7,.7,1,t,Math.max(1,Math.round(s/2))),yn(i,.7,-.7,-1,t,Math.max(1,Math.round(s/2))));break}case"cone":{let h=Math.hypot(.8,1.2),c=2*.6/h,f=.8/h,p=[];for(let m=0;m<=s*2;m++){let g=m/(s*2);p.push({r:.8*g,y:.6-2*.6*g,nr:c,ny:f,v:g})}xn(i,p,t),yn(i,.8,-.6,-1,t,Math.max(1,s));break}case"cube":case"open cube":{[[[0,0,.577],[.577,0,0],[0,.577,0]],[[0,0,-.577],[-.577,0,0],[0,.577,0]],[[.577,0,0],[0,0,-.577],[0,.577,0]],[[-.577,0,0],[0,0,.577],[0,.577,0]],[[0,.577,0],[.577,0,0],[0,0,-.577]],[[0,-.577,0],[.577,0,0],[0,0,.577]]].forEach((h,c)=>{(a==="cube"||c<4)&&Vs(i,h[0],h[1],h[2],s)});break}case"plane":Vs(i,[0,0,0],[.707,0,0],[0,.707,0],Math.max(1,Math.min(128,t)));break;case"disc":{let u=new wr;yn(u,1,0,1,t,Math.max(1,Math.round(t/4)));for(let l=0;l<u.count;l++){let h=u.pos[l*3],c=u.pos[l*3+2];i.v([h,-c,0],[0,0,1],u.uv[l*2],u.uv[l*2+1])}for(let l=0;l<u.idx.length;l+=3)i.tri(u.idx[l],u.idx[l+1],u.idx[l+2]);break}case"tetrahedron":case"octahedron":case"dodecahedron":case"icosahedron":{let u=Math.max(1,Math.min(16,Math.round(t/8)));return Ah(a==="tetrahedron"?"tetra":a==="octahedron"?"octa":a==="dodecahedron"?"dodeca":"icosa",u).raw(a)}case"knot":{let u=t*4,l=Math.max(4,Math.round(t/3)),h=.08+.32*n,c=g=>{let v=3*g,b=2*g,y=2+Math.cos(v);return[y*Math.cos(b)*.36,Math.sin(v)*.36,y*Math.sin(b)*.36]},f=i.count,p=.001;for(let g=0;g<=u;g++){let v=g/u*Math.PI*2,b=c(v),y=at(We(c(v+p),c(v-p))),S=at(We(qe(c(v+p),c(v-p)),Ye(b,2))),w=at(jt(y,S));S=jt(w,y);for(let T=0;T<=l;T++){let _=T/l*Math.PI*2,U=qe(Ye(S,Math.cos(_)),Ye(w,Math.sin(_)));i.v(qe(b,Ye(U,h)),U,g/u*6,T/l)}}let m=l+1;for(let g=0;g<u;g++)for(let v=0;v<l;v++){let b=f+g*m+v;i.quad(b,b+m,b+m+1,b+1)}break}}return i.raw(a)}function Ws(o){let e=o.length/3,r=new Uint32Array(e),t=new Map,n=[],i=65535;for(let a=0;a<e;a++){let s=Math.round((o[a*3]+1)*i),u=Math.round((o[a*3+1]+1)*i),l=Math.round((o[a*3+2]+1)*i),h=(s*131072+u)*131072+l,c=t.get(h);c===void 0&&(c=n.length,t.set(h,c),n.push(a)),r[a]=c}return{id:r,count:n.length,first:Uint32Array.from(n)}}function Hs(o,e){let r=e.length/3,t=new Float32Array(r*3),n=new Float32Array(r);for(let i=0;i<r;i++){let a=e[i*3]*3,s=e[i*3+1]*3,u=e[i*3+2]*3,l=o[s]-o[a],h=o[s+1]-o[a+1],c=o[s+2]-o[a+2],f=o[u]-o[a],p=o[u+1]-o[a+1],m=o[u+2]-o[a+2],g=h*m-c*p,v=c*f-l*m,b=l*p-h*f,y=Math.hypot(g,v,b);n[i]=y*.5,y>1e-20&&(t[i*3]=g/y,t[i*3+1]=v/y,t[i*3+2]=b/y)}return{fn:t,area:n}}var Sh=256;function Th(o,e=40){let{pos:r,idx:t}=o,n=Ws(r),{fn:i,area:a}=Hs(r,t),s=new Uint32Array(n.count+1);for(let w=0;w<t.length;w++)s[n.id[t[w]]+1]++;for(let w=0;w<n.count;w++)s[w+1]+=s[w];let u=s.slice(0,n.count),l=new Uint32Array(t.length);for(let w=0;w<t.length;w++)l[u[n.id[t[w]]]++]=w;let h=Math.cos(e*Math.PI/180),c=!!(o.uv||o.col),f=new yr(r.length),p=new yr(r.length),m=o.uv?new yr(o.uv.length):null,g=o.col?new Pi(o.col.length):null,v=new Uint32Array(t.length),b=(w,T,_,U)=>{let V=f.n/3;if(f.push3(r[w*3],r[w*3+1],r[w*3+2]),p.push3(T,_,U),m&&o.uv&&(m.push(o.uv[w*2]),m.push(o.uv[w*2+1])),g&&o.col)for(let O=0;O<4;O++)g.push(o.col[w*4+O]);return V},y=[],S=new Map;for(let w=0;w<n.count;w++){if(s[w+1]-s[w]>Sh){let T=0,_=0,U=0;for(let F=s[w];F<s[w+1];F++){let R=l[F]/3|0;T+=i[R*3]*a[R],_+=i[R*3+1]*a[R],U+=i[R*3+2]*a[R]}let V=Math.hypot(T,_,U)||1;T/=V,_/=V,U/=V,S.clear();let O=-1;for(let F=s[w];F<s[w+1];F++){let R=l[F],P=t[R],E=c?S.get(P)??-1:O;E<0&&(E=b(P,T,_,U),c?S.set(P,E):O=E),v[R]=E}continue}y.length=0;for(let T=s[w];T<s[w+1];T++){let _=l[T],U=_/3|0,V=0,O=0,F=0;for(let I=s[w];I<s[w+1];I++){let G=l[I]/3|0;(i[U*3]*i[G*3]+i[U*3+1]*i[G*3+1]+i[U*3+2]*i[G*3+2]>=h||G===U)&&(V+=i[G*3]*a[G],O+=i[G*3+1]*a[G],F+=i[G*3+2]*a[G])}let R=Math.hypot(V,O,F)||1;V/=R,O/=R,F/=R;let P=t[_],E=-1;for(let I=0;I<y.length;I+=5)if(!(c&&y[I]!==P)&&y[I+1]*V+y[I+2]*O+y[I+3]*F>.9995){E=y[I+4];break}E<0&&(E=b(P,V,O,F),y.push(P,V,O,F,E)),v[_]=E}}return{pos:f.done(),nrm:p.done(),uv:m?m.done():null,col:g?g.done():null,idx:v}}function Rh(o,e){let r=Ws(o),{fn:t}=Hs(o,e),n=e.length/3,i=new Map,a=new Ht(n*2),s=new Ht(n*2),u=new Ht(n*2),l=new Ht(n*2),h=4294967295;for(let m=0;m<n;m++)if(!(t[m*3]===0&&t[m*3+1]===0&&t[m*3+2]===0))for(let g=0;g<3;g++){let v=r.id[e[m*3+g]],b=r.id[e[m*3+(g+1)%3]];if(v===b)continue;let y=v<b?v:b,S=v<b?b:v,w=y*r.count+S,T=i.get(w);T===void 0?(i.set(w,a.n),a.push(y),s.push(S),u.push(m),l.push(h)):l.a[T]===h&&(l.a[T]=m)}let c=a.n,f=new Float32Array(c*12),p=new Uint32Array(c*2);for(let m=0;m<c;m++){p[m*2]=u.a[m],p[m*2+1]=l.a[m];let g=r.first[a.a[m]]*3,v=r.first[s.a[m]]*3,b=u.a[m]*3,y=l.a[m],S=m*12;f[S]=o[g],f[S+1]=o[g+1],f[S+2]=o[g+2],f[S+3]=o[v],f[S+4]=o[v+1],f[S+5]=o[v+2],f[S+6]=t[b],f[S+7]=t[b+1],f[S+8]=t[b+2],y!==h&&(f[S+9]=t[y*3],f[S+10]=t[y*3+1],f[S+11]=t[y*3+2])}return{edges:f,faces:p}}function Xs(o,e=!0){let r=[...o.notes??[]],t=o.pos,n=o.idx&&o.idx.length>=3?o.idx:null,i=o.nrm&&o.nrm.length===t.length&&o.nrm.every(Number.isFinite)?o.nrm:null;o.nrm&&!i&&r.push("its normals are damaged : the Model made its own");let a=o.uv&&o.uv.length===t.length/3*2?o.uv:null,s=o.col&&o.col.length===t.length/3*4?o.col:null,u=t.length/3;if(!u)throw new Error("the file holds no geometry");if(n){n.length%3&&(n=n.slice(0,n.length-n.length%3));let F=n.length/3;if(F>2e6)throw new Error(`${F.toLocaleString("en-US")} triangles : the Model draws up to ${(2e6/1e6).toFixed(0)} million (simplify it in a 3D editor first)`);for(let R=0;R<n.length;R++)if(n[R]>=u)throw new Error("the file is damaged : a face points past its vertices")}else if(u>4e6){let F=Math.ceil(u/4e6),R=Math.floor(u/F),P=(E,I)=>{if(!E)return null;let G=new E.constructor(R*I);for(let B=0;B<R;B++)for(let q=0;q<I;q++)G[B*I+q]=E[B*F*I+q];return G};t=P(t,3),i=P(i,3),a=P(a,2),s=P(s,4),r.push(`${u.toLocaleString("en-US")} points : every ${F===2?"second":F===3?"third":F+"th"} one drawn`),u=R}if(o.zUp){t=t.slice();for(let F=0;F<t.length;F+=3){let R=t[F+1];t[F+1]=t[F+2],t[F+2]=-R}if(i){i=i.slice();for(let F=0;F<i.length;F+=3){let R=i[F+1];i[F+1]=i[F+2],i[F+2]=-R}}}let l=1/0,h=1/0,c=1/0,f=-1/0,p=-1/0,m=-1/0;for(let F=0;F<t.length;F+=3){let R=t[F],P=t[F+1],E=t[F+2];if(!(Number.isFinite(R)&&Number.isFinite(P)&&Number.isFinite(E)))throw new Error("the file is damaged : a vertex is not a number");R<l&&(l=R),R>f&&(f=R),P<h&&(h=P),P>p&&(p=P),E<c&&(c=E),E>m&&(m=E)}let g=(l+f)/2,v=(h+p)/2,b=(c+m)/2,y=0;for(let F=0;F<t.length;F+=3){let R=t[F]-g,P=t[F+1]-v,E=t[F+2]-b,I=R*R+P*P+E*E;I>y&&(y=I)}let S=y>0?1/Math.sqrt(y):1,w=t===o.pos?new Float32Array(t.length):t;for(let F=0;F<t.length;F+=3)w[F]=(t[F]-g)*S,w[F+1]=(t[F+1]-v)*S,w[F+2]=(t[F+2]-b)*S;if(t=w,!i&&n){let F=Th({pos:t,uv:a,col:s,idx:n});t=F.pos,i=F.nrm,a=F.uv,s=F.col,n=F.idx,u=t.length/3}else if(i){i=i===o.nrm?i.slice():i;for(let F=0;F<i.length;F+=3){let R=Math.hypot(i[F],i[F+1],i[F+2]);R>1e-12&&(i[F]/=R,i[F+1]/=R,i[F+2]/=R)}}else i=new Float32Array(t.length);if(n&&o.nrm){let F=0;for(let R=0;R<n.length;R+=3){let P=n[R]*3,E=n[R+1]*3,I=n[R+2]*3,G=t[E]-t[P],B=t[E+1]-t[P+1],q=t[E+2]-t[P+2],re=t[I]-t[P],Z=t[I+1]-t[P+1],W=t[I+2]-t[P+2];(B*W-q*Z)*(i[P]+i[E]+i[I])+(q*re-G*W)*(i[P+1]+i[E+1]+i[I+1])+(G*Z-B*re)*(i[P+2]+i[E+2]+i[I+2])>0&&F++}if(F*2<n.length/3){n=n===o.idx?n.slice():n;for(let R=0;R<n.length;R+=3){let P=n[R+1];n[R+1]=n[R+2],n[R+2]=P}r.push("its faces were turned the wrong way : turned over")}}let T=!!a;if(!a){a=new Float32Array(u*2);for(let F=0;F<u;F++){let R=t[F*3],P=t[F*3+1],E=t[F*3+2],I=Math.hypot(R,P,E)||1;a[F*2]=.5+Math.atan2(R,E)/(Math.PI*2),a[F*2+1]=Math.acos(Math.max(-1,Math.min(1,P/I)))/Math.PI}}let _=!!s;s||(s=new Uint8Array(u*4).fill(255).map((F,R)=>(R&3)===3?0:F));let U=!1;if(o.texture){for(let F=3;F<s.length;F+=4)if(s[F]>127){U=!0;break}}o.texture&&!U&&o.texture.close();let V=n?n.length/3:0,O=e&&n&&V<=1e6?Rh(t,n):null;return n&&V>1e6&&r.push("too dense for wireframe and edges : those looks draw it solid"),{pos:t,nrm:i,uv:a,col:s,idx:n,edges:O?O.edges:null,edgeFaces:O?O.faces:null,texture:U?o.texture??null:null,info:{tris:V,verts:u,points:!n,hasUV:T,hasColor:_,hasTex:U,hasEdges:!!O,format:o.format,notes:r}}}var _i={peek:o=>null,get:(o,e)=>null};var Fh='(()=>{var y="opsia-asset://pose/",o=640,B=.65,p=null,f=null,O="",h=null,g=null,R=self,x=t=>R.postMessage(t);async function D(t){let n=await fetch(y+"manifest.json").catch(()=>null);if(!n||!n.ok)throw new Error("the Room tracker is not in this build : run npm run fetch:pose, then build again");p=await import(y+"ort.webgpu.min.mjs"),p.env.wasm.wasmPaths=y,p.env.wasm.numThreads=1,p.env.wasm.proxy=!1;let r=`${y}models/rtmo-${t}.onnx`,c="webgpu";try{f=await p.InferenceSession.create(r,{executionProviders:["webgpu"],graphOptimizationLevel:"all"})}catch{c="wasm",f=await p.InferenceSession.create(r,{executionProviders:["wasm"],graphOptimizationLevel:"all"})}O=f.inputNames[0],h=new OffscreenCanvas(o,o).getContext("2d",{willReadFrequently:!0}),g=new Float32Array(3*o*o),x({t:"ready",ep:c,inputs:f.inputNames,outputs:f.outputNames})}var z=(t,n)=>{let r=Math.max(t[0],n[0]),c=Math.max(t[1],n[1]),m=Math.min(t[2],n[2]),l=Math.min(t[3],n[3]),i=Math.max(0,m-r)*Math.max(0,l-c),d=(t[2]-t[0])*(t[3]-t[1])+(n[2]-n[0])*(n[3]-n[1])-i;return d>0?i/d:0};async function L(t,n,r){if(!f||!h||!g){t.close();return}let c=performance.now(),m=t.width,l=t.height,i=Math.min(o/m,o/l);h.fillStyle="rgb(114,114,114)",h.fillRect(0,0,o,o),h.drawImage(t,0,0,Math.round(m*i),Math.round(l*i)),t.close();let d=h.getImageData(0,0,o,o).data,M=o*o;for(let a=0,s=0;a<M;a++,s+=4)g[a]=d[s+2],g[M+a]=d[s+1],g[2*M+a]=d[s];let P=performance.now(),j=await f.run({[O]:new p.Tensor("float32",g,[1,3,o,o])}),C=performance.now(),w=null,b=null;for(let a of f.outputNames){let s=j[a];s.dims.length===3&&s.dims[2]===5?w=s:s.dims.length===4&&(b=s)}let N=[];if(w&&b){let a=w.data,s=b.data,E=w.dims[1],F=b.dims[2],k=[];for(let e=0;e<E;e++){let u=a[e*5+4];u>=r&&k.push({i:e,s:u,b:[a[e*5],a[e*5+1],a[e*5+2],a[e*5+3]]})}k.sort((e,u)=>u.s-e.s);let A=[];for(let e of k)A.every(u=>z(u.b,e.b)<B)&&A.push(e);for(let e of A){let u=[];for(let S=0;S<F;S++){let I=(e.i*F+S)*3;u.push(s[I]/i/m,s[I+1]/i/l,s[I+2])}N.push({score:e.s,box:[e.b[0]/i/m,e.b[1]/i/l,e.b[2]/i/m,e.b[3]/i/l],k:u})}}x({t:"result",id:n,people:N,runMs:C-P,prepMs:P-c,w:m,h:l})}var v=Promise.resolve();R.onmessage=t=>{let n=t.data;if(n.t==="init")v=v.then(()=>D(n.model??"s")).catch(r=>x({t:"error",msg:String(r&&r.message||r)}));else if(n.t==="frame"&&n.bitmap){let r=n.bitmap;v=v.then(()=>L(r,n.id??0,n.thr??.35)).catch(c=>x({t:"error",msg:String(c&&c.message||c),id:n.id}))}};})();\n',Er=class{constructor(){return new Worker(URL.createObjectURL(new Blob([Fh],{type:"text/javascript"})))}};var Ph="s",_h=.2,Nh=700,kh=.55,js=28,Lh=10,Ih=1.3,Dh=400,Ys=.35,Ch=[0,1,1,1,2,2,2,3,4,0,0,5,6,7,8,9,10,9,10,9,10,9,10,11,12,13,14,15,16,15,16,15,16],Oh={17:[9,7],18:[10,8],19:[9,7],20:[10,8],21:[9,7],22:[10,8]},Uh=(o,e)=>{let r=Math.max(o[0],e[0]),t=Math.max(o[1],e[1]),n=Math.min(o[2],e[2]),i=Math.min(o[3],e[3]),a=Math.max(0,n-r)*Math.max(0,i-t),s=(o[2]-o[0])*(o[3]-o[1])+(e[2]-e[0])*(e[3]-e[1])-a;return s>0?a/s:0},wn=o=>Math.max(0,o[2]-o[0])*Math.max(0,o[3]-o[1]),Ni=o=>o<0?0:o>1?1:o,ki=class{worker=null;ready=!1;err=null;ep="";runMs=0;inFlight=!1;inFlightAt=0;frameId=0;lastUpdate=0;version=0;people=[];nextId=1;mainId=null;count=0;countCand=0;countSince=0;events=[];waiters=[];start(){if(this.worker)return;this.stop(),this.err=null;let e=new Er;this.worker=e,e.onmessage=r=>this.onMessage(e,r.data),e.onerror=r=>{this.err=r.message||"the Room tracker stopped",this.inFlight=!1},e.postMessage({t:"init",model:Ph})}stop(){this.worker?.terminate(),this.worker=null,this.ready=!1,this.inFlight=!1,this.people=[],this.lastUpdate=0,this.mainId=null,this.count=this.countCand=0,this.events=[]}running(){return!!this.worker}status(){return{ready:this.ready,error:this.err,ep:this.ep,ms:this.runMs,people:this.people.length}}push(e){let r=this.worker;if(!r||!this.ready)return;let t=performance.now();if(this.inFlight&&t-this.inFlightAt<2e3||t-this.inFlightAt<1e3/Lh)return;this.inFlight=!0,this.inFlightAt=t;let n=++this.frameId;createImageBitmap(e).then(i=>{if(this.worker!==r){i.close();return}r.postMessage({t:"frame",bitmap:i,id:n,thr:Ys},[i])}).catch(()=>{this.inFlight=!1})}detect(e){let r=this.worker;return!r||!this.ready?Promise.resolve([]):(this.inFlight=!0,this.inFlightAt=performance.now(),r.postMessage({t:"frame",bitmap:e,id:++this.frameId,thr:Ys},[e]),new Promise(t=>this.waiters.push(t)))}onMessage(e,r){if(e===this.worker){if(r.t==="ready")this.ready=!0,this.ep=r.ep??"";else if(r.t==="error"){this.err=r.msg??"the Room tracker failed",this.inFlight=!1;let t=this.waiters;this.waiters=[];for(let n of t)n([])}else if(r.t==="result"){this.inFlight=!1,this.runMs=r.runMs??0,this.update(r.people??[]);let t=this.waiters;this.waiters=[];for(let n of t)n(this.people)}}}update(e){let r=performance.now(),t=this.lastUpdate?Math.min(.5,(r-this.lastUpdate)/1e3):1/js;this.lastUpdate=r,this.version++;let n=1-Math.pow(1-kh,t*js),i=new Set(this.people.map(f=>f.id)),a=[];e.forEach((f,p)=>{for(let m of this.people){let g=Uh(m.box,f.box);g>=_h&&a.push({p:m,d:p,o:g})}}),a.sort((f,p)=>p.o-f.o);let s=new Set;for(let{p:f,d:p,o:m}of a){if(!i.has(f.id)||s.has(p))continue;i.delete(f.id),s.add(p);let g=e[p];for(let v=0;v<4;v++)f.box[v]+=(g.box[v]-f.box[v])*n;for(let v=0;v<f.k.length;v+=3)f.k[v]+=(g.k[v]-f.k[v])*n,f.k[v+1]+=(g.k[v+1]-f.k[v+1])*n,f.k[v+2]=g.k[v+2];f.score=g.score,f.seenAt=r}e.forEach((f,p)=>{s.has(p)||this.people.push({id:this.nextId++,score:f.score,box:[f.box[0],f.box[1],f.box[2],f.box[3]],k:Float32Array.from(f.k),seenAt:r})}),this.people=this.people.filter(f=>r-f.seenAt<=Nh);let u=this.people.filter(f=>f.seenAt===r),l=u.find(f=>f.id===this.mainId),h=null;for(let f of u)(!h||wn(f.box)>wn(h.box))&&(h=f);l?h&&h!==l&&wn(h.box)>wn(l.box)*Ih&&(this.mainId=h.id):this.mainId=h?h.id:this.people.find(f=>f.id===this.mainId)?this.mainId:null;let c=u.length;c!==this.countCand?(this.countCand=c,this.countSince=r):c!==this.count&&r-this.countSince>=Dh&&(this.events.push(c>this.count?"personEnter":"personLeave"),this.count=c)}list(){return this.people}main(){return this.people.find(e=>e.id===this.mainId)??null}mainPose(){let e=this.main();if(!e)return null;let r=e.k;return Ch.map((t,n)=>{let i=Oh[n],a=r[t*3],s=r[t*3+1];if(i){let[u,l]=i;a=r[u*3]+(r[u*3]-r[l*3])*.15,s=r[u*3+1]+(r[u*3+1]-r[l*3+1])*.15}return{x:a,y:s,z:0,visibility:r[t*3+2]}})}features(e){let r=this.people,t=s=>{let u=(s.box[0]+s.box[2])/2;return e?1-u:u},n=r.length,i=r.map(t),a=this.main();return{peopleCount:Ni(n/8),peopleSpread:n>=2?Ni(Math.max(...i)-Math.min(...i)):0,peopleX:n?i.reduce((s,u)=>s+u,0)/n:.5,nearestX:a?t(a):.5,nearestSize:a?Ni(a.box[3]-a.box[1]):0}}takeEvents(){let e=this.events;return this.events=[],e}},Bh=new ki;var Ks=new Set;function $s(o){return Ks.add(o),()=>{Ks.delete(o)}}var Yt=(o,e,r)=>o<e?e:o>r?r:o;var Gh=3e3,Li=class{seq=0;taps=[];held=null;tap(e,r,t=1){this.taps.push({seq:++this.seq,u:Yt(e,0,1),v:Yt(r,0,1),s:Yt(t,0,4)}),this.taps.length>32&&this.taps.splice(0,this.taps.length-32)}holdAt(e,r,t=performance.now()){this.held={u:Yt(e,0,1),v:Yt(r,0,1),at:t}}release(){this.held=null}hold(e=performance.now()){return this.held&&e-this.held.at>Gh&&(this.held=null),this.held}since(e){return e<0?{taps:[],seq:this.seq}:{taps:e>=this.seq?[]:this.taps.filter(r=>r.seq>e),seq:this.seq}}},zh=new Li;$s(()=>zh.release());var Mn=class{prev=0;hit(){let e=de.feature("transient"),r=e>.8&&this.prev<=.8;return this.prev=e,r?Yt(.5+de.feature("level"),.5,1.5):0}};var Js=()=>4,Qs=()=>performance.now()/500;var Zs=[0,0,0,1];function ea(o){if(!Array.isArray(o)||o.length<4)return Zs;let e=Number(o[0]),r=Number(o[1]),t=Number(o[2]),n=Number(o[3]),i=Math.hypot(e,r,t,n);return!Number.isFinite(i)||i<1e-6?Zs:[e/i,r/i,t/i,n/i]}function ta(o){let[e,r,t,n]=o,i=new Float32Array(16);return i[0]=1-2*(r*r+t*t),i[1]=2*(e*r+t*n),i[2]=2*(e*t-r*n),i[4]=2*(e*r-t*n),i[5]=1-2*(e*e+t*t),i[6]=2*(r*t+e*n),i[8]=2*(e*t+r*n),i[9]=2*(r*t-e*n),i[10]=1-2*(e*e+r*r),i[15]=1,i}var ra=o=>o[0]===0&&o[1]===0&&o[2]===0&&o[3]===1,En=50,An=class{W=0;H=0;bits=new Uint8Array(0);builtAt=-1e9;any=!1;stale(e=120){return performance.now()-this.builtAt>e}begin(e){let t=Math.max(24,Math.min(256,Math.round(128/Math.max(.2,e))));128*t!==this.bits.length?this.bits=new Uint8Array(128*t):this.bits.fill(0),this.W=128,this.H=t,this.any=!1,this.builtAt=performance.now()}mark(e,r){e<0||r<0||e>=this.W||r>=this.H||(this.bits[r*this.W+e]=1,this.any=!0)}tri(e,r,t,n,i,a){if(!(Math.max(Math.abs(e),Math.abs(r),Math.abs(t),Math.abs(n),Math.abs(i),Math.abs(a))<En))return;let s=this.W,u=this.H,l=_=>(_*.5+.5)*s,h=_=>(_*.5+.5)*u,c=l(e),f=h(r),p=l(t),m=h(n),g=l(i),v=h(a),b=Math.max(0,Math.floor(Math.min(c,p,g))),y=Math.min(s-1,Math.floor(Math.max(c,p,g))),S=Math.max(0,Math.floor(Math.min(f,m,v))),w=Math.min(u-1,Math.floor(Math.max(f,m,v)));if(b>y||S>w)return;if((y-b+1)*(w-S+1)<=4){for(let _=S;_<=w;_++)for(let U=b;U<=y;U++)this.mark(U,_);return}let T=(p-c)*(v-f)-(g-c)*(m-f);if(Math.abs(T)<1e-9){this.segPx(c,f,p,m),this.segPx(p,m,g,v);return}for(let _=S;_<=w;_++){let U=_+.5;for(let V=b;V<=y;V++){let O=V+.5,F=(g-p)*(U-m)-(v-m)*(O-p),R=(c-g)*(U-v)-(f-v)*(O-g),P=(p-c)*(U-f)-(m-f)*(O-c);(T>0?F>=0&&R>=0&&P>=0:F<=0&&R<=0&&P<=0)&&this.mark(V,_)}}this.mark(Math.floor(c),Math.floor(f)),this.mark(Math.floor(p),Math.floor(m)),this.mark(Math.floor(g),Math.floor(v))}segPx(e,r,t,n){let i=Math.min(4096,Math.ceil(Math.max(Math.abs(t-e),Math.abs(n-r)))+1);for(let a=0;a<=i;a++){let s=a/i;this.mark(Math.floor(e+(t-e)*s),Math.floor(r+(n-r)*s))}}seg(e,r,t,n){if(!(Math.max(Math.abs(e),Math.abs(r),Math.abs(t),Math.abs(n))<En))return;let i=this.W,a=this.H;this.segPx((e*.5+.5)*i,(r*.5+.5)*a,(t*.5+.5)*i,(n*.5+.5)*a)}dot(e,r,t=0){if(!(Math.abs(e)<En&&Math.abs(r)<En))return;let n=this.W,i=this.H,a=(e*.5+.5)*n,s=(r*.5+.5)*i,u=Math.min(8,t*i);if(u<.75){this.mark(Math.floor(a),Math.floor(s));return}for(let l=Math.floor(s-u);l<=Math.floor(s+u);l++)for(let h=Math.floor(a-u);h<=Math.floor(a+u);h++)Math.hypot(h+.5-a,l+.5-s)<=u+.5&&this.mark(h,l)}hit(e,r,t=1){if(!this.any)return!1;let n=Math.floor(e*this.W),i=Math.floor(r*this.H);for(let a=-t;a<=t;a++){let s=i+a;if(!(s<0||s>=this.H))for(let u=-t;u<=t;u++){let l=n+u;if(l>=0&&l<this.W&&this.bits[s*this.W+l])return!0}}return!1}};var ca=`
// third-party: Hash without Sine
float h3(vec3 q) { q = mod(q, 64.0); vec3 p3 = fract(q * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vn3(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(h3(i + vec3(0.0, 1.0, 0.0)), h3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(h3(i + vec3(0.0, 0.0, 1.0)), h3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(h3(i + vec3(0.0, 1.0, 1.0)), h3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}`,$t=`#version 300 es
precision highp float;
precision highp int;
uniform mat4 uMV, uP;
uniform mat3 uNM;
uniform vec2 uOff;
uniform float uWob, uWobS, uWobT, uNear0, uFar0;
${ca}
// WOBBLE : the surface pushed in and out along its normal by a slow noise of its own
// place (a split vertex, at a hard edge, opens a little : a crack, kept), the normal
// leaned by the noise's slope so the light follows the bumps.
float wobAt(vec3 q) { return (vn3(q * uWobS + vec3(0.0, 0.0, uWobT)) + 0.5 * vn3(q * uWobS * 2.1 + vec3(17.0, 5.0, uWobT * 1.3)) - 0.75) * uWob * 0.5; }
void deform(inout vec3 q, inout vec3 n) {
  if (uWob <= 0.0 || dot(n, n) < 1e-8) return;
  float d = wobAt(q);
  const float e = 0.01;
  vec3 g = vec3(wobAt(q + vec3(e, 0.0, 0.0)) - d, wobAt(q + vec3(0.0, e, 0.0)) - d, wobAt(q + vec3(0.0, 0.0, e)) - d) / e;
  q += n * d;
  n = normalize(n - (g - n * dot(g, n)));
}
float depth01(float ez) { return clamp((uFar0 + ez) / max(1e-4, uFar0 - uNear0), 0.0, 1.0); }
`,na=`${$t}
layout(location = 0) in vec3 p;
layout(location = 1) in vec3 aN;
layout(location = 2) in vec2 aUV;
layout(location = 3) in vec4 aC;
out vec3 vPos;
out vec3 vN;
out vec3 vObjN;
out vec3 vObjP;
out vec2 vUV;
out vec4 vC;
out float vD;
void main() {
  vec3 q = p, n = aN;
  deform(q, n);
  vec4 e = uMV * vec4(q, 1.0);
  vPos = e.xyz;
  vN = uNM * n;
  vObjN = n;
  vObjP = p;
  vUV = aUV;
  vC = aC;
  vD = depth01(e.z);
  gl_Position = uP * e;
  gl_Position.xy += uOff * gl_Position.w;
}`,fa=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uTex, uSide;
uniform vec2 uRes, uAspect;
uniform vec3 uColor, uGround, uL;
uniform float uGroundA, uMat, uMatcap, uFileColor, uHasFile, uHasTex, uGloss, uCav, uFacets, uFilm, uFilmNm, uLight, uAmb, uAz;
uniform float uSkin, uSkinMode, uHasSide, uTile, uScrollT, uFog, uFpx;
uniform vec2 uFilmT;
uniform float uCrude, uCrDrip, uCrSheen;
uniform vec3 uCrDown, uCrCol, uCrRun;
${ca}
${bn}
// The frame whose depth axis looks back along the view ray : the shading written for a
// picture seen straight on is exact there.
mat3 viewFrame(vec3 posV) {
  vec3 z = normalize(-posV);
  vec3 x = cross(vec3(0.0, 1.0, 0.0), z);
  x = dot(x, x) < 1e-8 ? vec3(1.0, 0.0, 0.0) : normalize(x);
  return mat3(x, cross(z, x), z);
}
// The built-in lit spheres : a picture of a lit ball, read at the normal. The lamp's
// angle turns them.
vec3 litSphere(vec3 n, vec3 alb) {
  float a = uAz - 2.36;
  vec2 m = mat2(cos(a), sin(a), -sin(a), cos(a)) * n.xy;
  float z = sqrt(max(0.0, 1.0 - dot(m, m)));
  vec3 q = vec3(m, z);
  if (uMatcap < 0.5) {
    // pearl : a soft white body, a pink and blue sheen round its edge
    vec3 c = mix(vec3(0.5, 0.48, 0.56), vec3(0.98, 0.96, 0.95), smoothstep(-0.7, 0.9, m.y * 0.55 + z * 0.75));
    c += foilHue(fract(0.62 + z * 0.8 + m.x * 0.15)) * pow(1.0 - z, 2.0) * 0.4;
    return c + vec3(1.0) * pow(max(0.0, dot(q, normalize(vec3(-0.35, 0.45, 0.82)))), 60.0) * 0.6;
  }
  if (uMatcap < 1.5) {
    // red wax : a deep body, the light caught inside near the rim
    float l = dot(q, normalize(vec3(-0.4, 0.5, 0.75)));
    vec3 c = mix(vec3(0.16, 0.008, 0.015), vec3(0.86, 0.17, 0.12), smoothstep(-0.25, 1.0, l));
    c += vec3(0.95, 0.3, 0.22) * pow(1.0 - z, 3.0) * 0.45;
    return c + vec3(1.0, 0.85, 0.8) * pow(max(0.0, l), 36.0) * 0.55;
  }
  if (uMatcap < 2.5) {
    // jade : green stone, lit from within, a hard glint
    vec3 c = mix(vec3(0.03, 0.15, 0.1), vec3(0.48, 0.82, 0.62), z * z);
    c += vec3(0.25, 0.55, 0.4) * smoothstep(0.2, 0.9, -m.y * 0.5 + z * 0.5) * 0.35;
    return c + vec3(0.95, 1.0, 0.95) * pow(max(0.0, dot(q, normalize(vec3(0.3, 0.55, 0.78)))), 120.0) * 0.9;
  }
  if (uMatcap < 3.5) {
    // bronze : a warm metal reflecting a horizon, a dark band under it
    float f = m.y * 1.5 + z * 0.35;
    vec3 c = vec3(0.32, 0.18, 0.07) * (0.35 + 0.65 * smoothstep(-0.4, 0.5, f));
    c = mix(c, vec3(0.04, 0.025, 0.015), smoothstep(0.42, 0.5, f) * (1.0 - smoothstep(0.5, 0.62, f)));
    return c + vec3(1.0, 0.78, 0.45) * smoothstep(0.6, 0.85, f) + vec3(0.6, 0.4, 0.2) * pow(1.0 - z, 2.0) * 0.4;
  }
  // toon : the color in three flat steps, a dark outline where it turns away
  float l = dot(q, normalize(vec3(-0.4, 0.55, 0.73)));
  float s = l > 0.62 ? 1.0 : l > 0.18 ? 0.62 : 0.28;
  vec3 c = alb * s + vec3(1.0) * step(0.965, l) * 0.35;
  return z < 0.24 ? alb * 0.06 : c;
}
// One point of the surface lit. Nf, Lf : the normal and lamp in the view frame; alb
// its own color; uvS its place on the screen; uvM its texture coordinates; objN, objP
// its normal and place on the model itself; d01 how near (1) or far (0). Out :
// premultiplied (the color times its cover).
vec4 shadeAll(vec3 Nf, vec3 Lf, vec3 alb, vec2 uvS, vec2 uvM, vec3 objN, vec3 objP, float d01, float curv) {
  vec2 P = (uvS - 0.5) * uAspect;
  bool pic = uHasSide > 0.5 && uSkin > 0.0;
  vec3 picC = vec3(0.0);
  vec3 refl = vec3(0.0);
  float reflAmt = 0.0;
  if (pic) {
    if (uSkinMode < 0.5) {
      vec2 w = uvM * uTile + vec2(uScrollT, 0.0);
      picC = texture(uSide, vec2(fract(w.x), 1.0 - fract(w.y))).rgb;
    } else if (uSkinMode < 1.5) picC = texture(uSide, uvS).rgb;
    else if (uSkinMode < 2.5) { vec3 r = reflect(vec3(0.0, 0.0, -1.0), Nf); picC = texture(uSide, clamp(uvS + r.xy * 0.34, 0.0, 1.0)).rgb; }
    else picC = texture(uSide, Nf.xy * 0.5 + 0.5).rgb;
    if (uSkinMode < 1.5) alb = mix(alb, picC, uSkin);
    else if (uSkinMode < 2.5) { refl = picC * 1.2; reflAmt = uSkin; }
  }
  vec3 c;
  float a = 1.0;
  float m = uMat;
  if (m > 7.5 && m < 8.5) c = litSphere(Nf, alb);
  else if (m > 8.5 && m < 9.5) c = alb;
  else if (m > 9.5) c = normalize(objN + 1e-6) * 0.5 + 0.5;
  else if (m > 4.5 && m < 5.5) {
    // glass : the skin bent through it (red least, blue most), else clear in the middle
    // with the room on its shoulders, and a bright rim where it turns away
    float fr = pow(max(0.0, 1.0 - Nf.z), 3.0);
    vec3 room = roomAt(reflect(vec3(0.0, 0.0, -1.0), Nf), uAz, P, Nf.z, 0.05);
    if (pic) {
      vec2 bo = Nf.xy * 0.14;
      vec3 bent = vec3(texture(uSide, clamp(uvS + bo * 0.75, 0.0, 1.0)).r, texture(uSide, clamp(uvS + bo, 0.0, 1.0)).g, texture(uSide, clamp(uvS + bo * 1.3, 0.0, 1.0)).b);
      c = mix(alb * (0.2 + 0.8 * max(0.0, Nf.z)), bent * (0.86 + 0.2 * Nf.z), uSkin) + room * (0.08 + 0.75 * fr);
    } else {
      // (the lamp's glint and a faint body of its color, so it reads over black too)
      vec3 H = normalize(Lf + vec3(0.0, 0.0, 1.0));
      c = room * (0.16 + 0.8 * fr) + alb * 0.07 + vec3(1.0) * pow(max(0.0, dot(Nf, H)), 120.0 * (0.3 + uGloss * 1.2)) * 1.4;
      a = mix(0.36, 1.0, min(1.0, fr * 2.4));
    }
    c += vec3(0.92, 0.96, 1.0) * pow(max(0.0, 1.0 - Nf.z), 4.0) * 0.9;
  } else {
    // the shared materials : clay, plastic, metal, brushed metal, chrome, soap film, foil
    float M = m < 0.5 ? 0.0 : m < 1.5 ? 3.0 : m < 2.5 ? 1.0 : m < 3.5 ? 2.0 : m < 4.5 ? 4.0 : m < 6.5 ? 6.0 : 7.0;
    float nm = 160.0 + uFilmNm * 900.0 + (vn3(objP * 2.3 + vec3(uFilmT.x, 0.0, 0.0)) + 0.5 * vn3(objP * 5.1 - vec3(0.0, uFilmT.y, 0.0))) * 380.0;
    c = shadeSurface(M, alb, Nf, Lf, uAz, 0.3 + uGloss * 1.2, refl, reflAmt, uFilm, nm, P);
    c = c * uLight + alb * uAmb * 0.35;
  }
  if (pic && uSkinMode > 2.5) c = mix(c, picC, uSkin);
  // cavity : the creases (where the normals close in) get less light; the ridges a little more
  if (uCav > 0.0) c *= 1.0 - uCav * 0.85 * clamp(-curv * 0.35, 0.0, 1.0) + uCav * 0.12 * clamp(curv * 0.1, 0.0, 1.0);
  // crude coat : black wet oil over whatever it is, the rainbow where it thins, drips
  // running down it
  if (uCrude > 0.0) {
    vec3 dn = normalize(uCrDown + vec3(0.0, 1e-5, 0.0));
    float along = dot(objP, dn);
    vec3 acr = objP - dn * along;
    float lump = vn3(objP * 2.6 + 11.0) + 0.5 * vn3(objP * 6.1 + 3.0) - 0.75;
    float drip = 0.0;
    if (uCrDrip > 0.0) {
      // the streaks : columns across the down, the oil in them sliding down slowly
      float colm = smoothstep(0.52, 0.78, vn3(acr * 7.5 + 2.0));
      float run = smoothstep(0.35, 0.75, vn3(acr * 7.5 + dn * (along * 1.6) + uCrRun + 5.0));
      drip = colm * (0.45 + 0.55 * run) * uCrDrip;
    }
    float k = uCrude * 1.35 - 0.35 + lump * 0.4 + drip * 0.7;
    // (thinner where the surface turns away from the camera : the rainbow at its edges)
    float kv = k * mix(0.3, 1.0, smoothstep(0.0, 0.65, Nf.z));
    float cover = smoothstep(0.0, 0.05, kv);
    float thick = smoothstep(0.16, 0.5, kv);
    // (the slope of the coat, taken outside the branch : a derivative inside one is undefined)
    vec2 dk = vec2(dFdx(k), dFdy(k));
    if (cover > 0.0) {
      // its own lumps and runs catch the light
      vec3 Nc = normalize(Nf - vec3(dk, 0.0) * 22.0 * thick);
      vec3 crude = shadeSurface(3.0, uCrCol, Nc, Lf, uAz, 1.65, vec3(0.0), 0.0, 0.0, 0.0, P);
      vec3 Hc = normalize(Lf + vec3(0.0, 0.0, 1.0));
      // a sharp wet highlight, a broad sheen, and the wet rim where it turns away
      crude += vec3(1.0, 0.98, 0.95) * (pow(max(0.0, dot(Nc, Hc)), 380.0) * 0.9 + pow(max(0.0, dot(Nc, Hc)), 28.0) * 0.12);
      crude += roomAt(reflect(vec3(0.0, 0.0, -1.0), Nc), uAz, P, Nc.z, 0.05) * pow(1.0 - max(Nc.z, 0.0), 3.0) * 0.35;
      vec3 film = filmColor(110.0 + 2400.0 * kv, max(Nc.z, 0.05), 1.45);
      vec3 thin = c * (0.35 + 0.9 * film) + film * film * 0.14;
      crude *= mix(vec3(1.0), 0.45 + 1.1 * filmColor(520.0 + 380.0 * lump, max(Nc.z, 0.05), 1.5), 0.3 * uCrSheen);
      vec3 coated = mix(mix(c, thin, uCrSheen), crude, thick);
      c = mix(c, coated, cover);
      a = mix(a, 1.0, thick);
    }
  }
  // fog : the far side fades toward the ground
  float f = uFog * pow(1.0 - d01, 1.4);
  return vec4(mix(c * a, uGround * uGroundA, f), mix(a, uGroundA, f));
}`,ia=`${fa}
in vec3 vPos;
in vec3 vN;
in vec3 vObjN;
in vec3 vObjP;
in vec2 vUV;
in vec4 vC;
in float vD;
out vec4 o;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  if (uFacets > 0.5) N = normalize(cross(dFdx(vPos), dFdy(vPos)));
  // the curvature on the screen, brought back to the model's own size
  vec3 dx = dFdx(N), dy = dFdy(N);
  float curv = (dx.x + dy.y) / max(1e-6, -vPos.z * uFpx);
  mat3 F = viewFrame(vPos);
  vec3 Nf = N * F, Lf = normalize(uL * F);
  vec3 fileAlb = vC.rgb * (vC.a > 0.5 && uHasTex > 0.5 ? texture(uTex, vUV).rgb : vec3(1.0));
  vec3 alb = mix(uColor, fileAlb, uFileColor * uHasFile);
  o = shadeAll(Nf, Lf, alb, gl_FragCoord.xy / uRes, vUV, vObjN, vObjP, vD, curv);
}`,oa=`#version 300 es
precision highp float;
in float vD;
out vec4 o;
void main() { o = vec4(vD, vD, vD, 1.0); }`,Vh=`${$t}
layout(location = 0) in vec3 p;    // one end
layout(location = 1) in vec3 aB;   // the other
layout(location = 2) in vec3 aF0;  // the normals of the two faces that meet there
layout(location = 3) in vec3 aF1;  // (0 : an open boundary)
uniform vec2 uRes;
uniform float uWidth, uAll, uCrease;
out float vX;
out float vD;
void main() {
  vec3 a = p, b = aB;
  vec3 nA = normalize(aF0 + aF1 + 1e-6), nB = nA;
  deform(a, nA);
  deform(b, nB);
  vec4 ea = uMV * vec4(a, 1.0), eb = uMV * vec4(b, 1.0);
  // which edges show : all of them (wireframe), else an open boundary, a crease sharper
  // than the crease angle, or the silhouette (one face toward the camera, one away)
  bool boundary = dot(aF1, aF1) < 1e-8;
  vec3 mid = (ea.xyz + eb.xyz) * 0.5;
  float s0 = dot(uNM * aF0, -mid), s1 = dot(uNM * aF1, -mid);
  bool show = uAll > 0.5 || boundary || dot(aF0, aF1) < uCrease || s0 * s1 < 0.0;
  vec4 ca = uP * ea, cb = uP * eb;
  ca.xy += uOff * ca.w;
  cb.xy += uOff * cb.w;
  vX = 0.0;
  vD = 0.0;
  if (!show || ca.w < 1e-3 || cb.w < 1e-3) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 sa = (ca.xy / ca.w * 0.5 + 0.5) * uRes, sb = (cb.xy / cb.w * 0.5 + 0.5) * uRes;
  vec2 d = sb - sa;
  float l = length(d);
  d = l > 1e-3 ? d / l : vec2(1.0, 0.0);
  vec2 nrm = vec2(-d.y, d.x);
  float hw = uWidth * 0.5 + 1.0;
  int k = gl_VertexID;
  bool atB = k >= 2;
  float side = (k == 0 || k == 2) ? -1.0 : 1.0;
  vec4 c = atB ? cb : ca;
  vec2 s = (atB ? sb + d * hw * 0.5 : sa - d * hw * 0.5) + nrm * side * hw;
  vX = side * hw;
  vD = depth01(atB ? eb.z : ea.z);
  gl_Position = vec4((s / uRes * 2.0 - 1.0) * c.w, c.z, c.w);
}`,qh=`#version 300 es
precision highp float;
uniform vec3 uLineC, uGround;
uniform float uWidth, uFog, uGroundA;
in float vX;
in float vD;
out vec4 o;
void main() {
  float cov = clamp(uWidth * 0.5 + 0.5 - abs(vX), 0.0, 1.0);
  if (cov <= 0.0) discard;
  float f = uFog * pow(1.0 - vD, 1.4);
  vec3 c = mix(uLineC, uGround, f);
  float a = cov * mix(1.0, uGroundA, f);
  o = vec4(c * a, a);
}`,Ci=`${$t}
layout(location = 0) in vec3 p;
layout(location = 1) in vec3 aN;
layout(location = 2) in vec2 aUV;
layout(location = 3) in vec4 aC;
uniform vec2 uRes;
uniform float uSize, uDist;
out vec2 vQ;
out vec3 vPos;
out vec3 vObjN;
out vec3 vObjP;
out vec2 vUV;
out vec4 vC;
out float vD;
out float vR;
void main() {
  vec3 q = p, n = aN;
  deform(q, n);
  vec4 e = uMV * vec4(q, 1.0);
  int k = gl_VertexID;
  vec2 corner = vec2((k == 1 || k == 3) ? 1.0 : -1.0, k >= 2 ? 1.0 : -1.0);
  vec4 c = uP * e;
  c.xy += uOff * c.w;
  // its size in pixels : as asked at the model's distance, larger nearer, never under 1.5
  float r = max(0.75, uSize * 0.5 * uDist / max(0.05, -e.z));
  vR = r;
  vQ = corner * (r + 1.0) / r;
  vPos = e.xyz;
  vObjN = n;
  vObjP = p;
  vUV = aUV;
  vC = aC;
  vD = depth01(e.z);
  if (c.w < 1e-3) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  c.xy += corner * (r + 1.0) / uRes * 2.0 * c.w;
  gl_Position = c;
}`,Oi=`${fa}
in vec2 vQ;
in vec3 vPos;
in vec3 vObjN;
in vec3 vObjP;
in vec2 vUV;
in vec4 vC;
in float vD;
in float vR;
out vec4 o;
void main() {
  float rr = length(vQ);
  float cov = clamp((1.0 - rr) * vR + 0.5, 0.0, 1.0);
  if (cov <= 0.0) discard;
  // a bead : its own little sphere, already facing the camera
  vec2 q = vQ / max(rr, 1.0);
  vec3 Nf = vec3(q, sqrt(max(0.0, 1.0 - dot(q, q))));
  mat3 F = viewFrame(vPos);
  vec3 Lf = normalize(uL * F);
  vec3 fileAlb = vC.rgb * (vC.a > 0.5 && uHasTex > 0.5 ? texture(uTex, vUV).rgb : vec3(1.0));
  vec3 alb = mix(uColor, fileAlb, uFileColor * uHasFile);
  vec4 c = shadeAll(Nf, Lf, alb, gl_FragCoord.xy / uRes, vUV, vObjN, vObjP, vD, 0.0);
  o = c * cov;
}`,sa=`#version 300 es
precision highp float;
in vec2 vQ;
in float vD;
out vec4 o;
void main() { if (dot(vQ, vQ) > 1.0) discard; o = vec4(vD, vD, vD, 1.0); }`,Tn=`
uniform float uShE, uShThrow, uShScat, uShSpin, uShCrumble, uShGrav, uShDrift, uShDust, uShDustAt, uShT, uShTumble;
uniform vec3 uShDown;
// third-party: Hash without Sine
vec4 h43(vec3 p) {
  vec4 p4 = fract(vec4(p.xyzx) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}
// a turn of t radians round the unit axis a
mat3 turn3(vec3 a, float t) {
  float c = cos(t), s = sin(t), C = 1.0 - c;
  return mat3(c + a.x * a.x * C, a.y * a.x * C + a.z * s, a.z * a.x * C - a.y * s,
              a.x * a.y * C - a.z * s, c + a.y * a.y * C, a.z * a.y * C + a.x * s,
              a.x * a.z * C + a.y * s, a.y * a.z * C - a.x * s, c + a.z * a.z * C);
}
// Where shard id (its rest center c, its face's normal n) is : moved by off, turned
// by R round c, shrunk by k; dust : how far it has turned to dust (0..1).
void shard(int id, vec3 c, vec3 n, out vec3 off, out mat3 R, out float k, out float dust) {
  off = vec3(0.0); R = mat3(1.0); k = 1.0; dust = 0.0;
  vec3 key = vec3(float(id & 1023), float(id >> 10), 0.0);
  vec4 r = h43(key + vec3(0.0, 0.0, 3.7)), r2 = h43(key.yxz + vec3(0.0, 0.0, 11.3)), r3 = h43(key + vec3(0.0, 0.0, 23.9));
  // CRUMBLE : the shards leave one after another (and come back in the same order)
  float e = clamp(uShE * (1.0 + uShCrumble) - uShCrumble * r.w, 0.0, 1.0);
  if (e <= 0.0) return;
  // out along its face, a little away from the middle too (a flat sheet bursts), scattered
  vec3 d = n + normalize(c + vec3(1e-5, 0.0, 0.0)) * 0.45 + (r2.xyz - 0.5) * 2.4 * uShScat;
  d = dot(d, d) > 1e-10 ? normalize(d) : vec3(0.0, 0.0, 1.0);
  // most a little, a few far
  float fly = uShThrow * (0.35 + 0.8 * r.x + 1.4 * pow(r.y, 6.0));
  off = d * fly * e;
  // GRAVITY : falls (or rises) the further it is broken
  off += uShDown * (uShGrav * e * e * (0.6 + 0.8 * r3.z) * 1.2);
  // DRIFT : a slow air of its own, waves crossing at odd angles (uShT : a phase that
  // wraps at 2 pi, read only at whole multiples so the wrap never shows)
  if (uShDrift > 0.0) {
    vec3 q = c * 2.0 + r3.xyz * 6.2832;
    off += vec3(sin(q.y * 2.1 + uShT), sin(q.z * 1.7 + q.x * 1.3 + 2.0 * uShT), sin(q.x * 2.3 - uShT)) * (uShDrift * e * 0.7);
  }
  // SHARD SPIN : a turn round an axis of its own, more the further broken, and a slow
  // tumble while it is out (uShTumble eases to a stop : a long hold hangs still)
  float ang = e * uShSpin * ((1.2 + 3.6 * r.z) + uShTumble * (0.4 + 0.9 * r3.y)) * (r3.w < 0.5 ? -1.0 : 1.0);
  vec3 ax = r2.zxy - 0.5;
  R = turn3(dot(ax, ax) > 1e-6 ? normalize(ax) : vec3(0.0, 1.0, 0.0), ang);
  // DUST : past DUST AT, the dusting share of the shards shrinks into a point
  if (uShDust > 0.0 && r3.x < uShDust) {
    dust = smoothstep(uShDustAt, min(1.0, uShDustAt + 0.3) + 1e-3, e);
    k = 1.0 - dust;
  }
}`,Ui=`
precision highp usampler2D;
precision highp sampler2D;
uniform usampler2D uIdx;
uniform sampler2D uVtx;
ivec2 at(int i) { return ivec2(i & 2047, i >> 11); }
vec3 vpos(int v) { return texelFetch(uVtx, at(v * 2), 0).xyz; }
// a triangle's center and its face's normal (the same in all three corners, so the
// shard stays whole)
void faceOf(uvec4 t, out vec3 c, out vec3 fn) {
  vec3 p0 = vpos(int(t.x)), p1 = vpos(int(t.y)), p2 = vpos(int(t.z));
  c = (p0 + p1 + p2) / 3.0;
  fn = cross(p1 - p0, p2 - p0);
  fn = dot(fn, fn) > 1e-30 ? normalize(fn) : vec3(0.0, 0.0, 1.0);
}`,aa=`${$t}
${Tn}
${Ui}
uniform sampler2D uVcol;
out vec3 vPos;
out vec3 vN;
out vec3 vObjN;
out vec3 vObjP;
out vec2 vUV;
out vec4 vC;
out float vD;
void main() {
  int f = gl_VertexID / 3, k = gl_VertexID - f * 3;
  uvec4 t = texelFetch(uIdx, at(f), 0);
  int me = int(k == 0 ? t.x : k == 1 ? t.y : t.z);
  vec4 A = texelFetch(uVtx, at(me * 2), 0), B = texelFetch(uVtx, at(me * 2 + 1), 0);
  vec3 c, fn, off;
  mat3 R;
  float sk, dust;
  faceOf(t, c, fn);
  shard(f, c, fn, off, R, sk, dust);
  vec3 q = A.xyz, n = B.xyz;
  deform(q, n);
  q = c + off + R * ((q - c) * sk);
  n = R * n;
  vec4 e = uMV * vec4(q, 1.0);
  vPos = e.xyz;
  vN = uNM * n;
  vObjN = n;
  vObjP = A.xyz;
  vUV = vec2(A.w, B.w);
  vC = texelFetch(uVcol, at(me), 0);
  vD = depth01(e.z);
  gl_Position = uP * e;
  gl_Position.xy += uOff * gl_Position.w;
}`,Wh=`${$t}
${Tn}
${Ui}
layout(location = 0) in vec3 p;
layout(location = 1) in vec3 aB;
layout(location = 2) in vec3 aF0;
layout(location = 3) in vec3 aF1;
layout(location = 4) in uvec2 aFace;
uniform vec2 uRes;
uniform float uWidth, uAll, uCrease;
out float vX;
out float vD;
out float vA;
vec3 moved(vec3 q, vec3 c, vec3 off, mat3 R, float k) { return c + off + R * ((q - c) * k); }
void main() {
  vX = 0.0;
  vD = 0.0;
  vA = 0.0;
  bool second = (gl_InstanceID & 1) == 1;
  if (second && aFace.y == 0xffffffffu) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  int f = int(second ? aFace.y : aFace.x);
  vec3 a = p, b = aB;
  vec3 nA = normalize(aF0 + aF1 + 1e-6), nB = nA;
  deform(a, nA);
  deform(b, nB);
  vec3 c, fn, off;
  mat3 R;
  float sk, dust;
  faceOf(texelFetch(uIdx, at(f), 0), c, fn);
  shard(f, c, fn, off, R, sk, dust);
  vec3 a1 = moved(a, c, off, R, sk), b1 = moved(b, c, off, R, sk);
  float fade = 1.0;
  if (second) {
    int f0 = int(aFace.x);
    vec3 c0, fn0, off0;
    mat3 R0;
    float sk0, dust0;
    faceOf(texelFetch(uIdx, at(f0), 0), c0, fn0);
    shard(f0, c0, fn0, off0, R0, sk0, dust0);
    vec3 m = (a + b) * 0.5;
    vec4 pa = uP * (uMV * vec4(moved(m, c0, off0, R0, sk0), 1.0)), pb = uP * (uMV * vec4(moved(m, c, off, R, sk), 1.0));
    vec2 sep = (pb.xy / max(pb.w, 1e-3) - pa.xy / max(pa.w, 1e-3)) * 0.5 * uRes;
    fade = clamp(length(sep) - 0.5, 0.0, 1.0);
    if (fade <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  }
  vec4 ea = uMV * vec4(a1, 1.0), eb = uMV * vec4(b1, 1.0);
  bool boundary = dot(aF1, aF1) < 1e-8;
  vec3 mid = (ea.xyz + eb.xyz) * 0.5;
  float s0 = dot(uNM * aF0, -mid), s1 = dot(uNM * aF1, -mid);
  bool show = uAll > 0.5 || boundary || dot(aF0, aF1) < uCrease || s0 * s1 < 0.0;
  vec4 ca = uP * ea, cb = uP * eb;
  ca.xy += uOff * ca.w;
  cb.xy += uOff * cb.w;
  if (!show || ca.w < 1e-3 || cb.w < 1e-3) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 sa = (ca.xy / ca.w * 0.5 + 0.5) * uRes, sb = (cb.xy / cb.w * 0.5 + 0.5) * uRes;
  vec2 d = sb - sa;
  float l = length(d);
  d = l > 1e-3 ? d / l : vec2(1.0, 0.0);
  vec2 nrm = vec2(-d.y, d.x);
  float hw = uWidth * 0.5 + 1.0;
  int k = gl_VertexID;
  bool atB = k >= 2;
  float side = (k == 0 || k == 2) ? -1.0 : 1.0;
  vec4 cc = atB ? cb : ca;
  vec2 s = (atB ? sb + d * hw * 0.5 : sa - d * hw * 0.5) + nrm * side * hw;
  vX = side * hw;
  vD = depth01(atB ? eb.z : ea.z);
  vA = fade * sk;
  gl_Position = vec4((s / uRes * 2.0 - 1.0) * cc.w, cc.z, cc.w);
}`,Hh=`#version 300 es
precision highp float;
uniform vec3 uLineC, uGround;
uniform float uWidth, uFog, uGroundA;
in float vX;
in float vD;
in float vA;
out vec4 o;
void main() {
  float cov = clamp(uWidth * 0.5 + 0.5 - abs(vX), 0.0, 1.0) * vA;
  if (cov <= 0.0) discard;
  float f = uFog * pow(1.0 - vD, 1.4);
  vec3 c = mix(uLineC, uGround, f);
  float a = cov * mix(1.0, uGroundA, f);
  o = vec4(c * a, a);
}`,ua=`${$t}
${Tn}
${Ui}
uniform sampler2D uVcol;
uniform vec2 uRes;
uniform float uDustPx, uDist;
out vec2 vQ;
out vec3 vPos;
out vec3 vObjN;
out vec3 vObjP;
out vec2 vUV;
out vec4 vC;
out float vD;
out float vR;
out float vA;
void main() {
  int f = gl_InstanceID;
  uvec4 t = texelFetch(uIdx, at(f), 0);
  vec3 c, fn, off;
  mat3 R;
  float sk, dust;
  faceOf(t, c, fn);
  shard(f, c, fn, off, R, sk, dust);
  vQ = vec2(0.0);
  vR = 1.0;
  vA = dust;
  vPos = vec3(0.0);
  vObjN = fn;
  vObjP = c;
  vUV = vec2(0.0);
  vC = vec4(1.0);
  vD = 0.0;
  if (dust < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 e = uMV * vec4(c + off, 1.0);
  int k = gl_VertexID;
  vec2 corner = vec2((k == 1 || k == 3) ? 1.0 : -1.0, k >= 2 ? 1.0 : -1.0);
  vec4 cp = uP * e;
  cp.xy += uOff * cp.w;
  float r = max(0.6, uDustPx * 0.5 * uDist / max(0.05, -e.z));
  vR = r;
  vQ = corner * (r + 1.0) / r;
  vPos = e.xyz;
  vObjN = R * fn;
  int v0 = int(t.x);
  vUV = vec2(texelFetch(uVtx, at(v0 * 2), 0).w, texelFetch(uVtx, at(v0 * 2 + 1), 0).w);
  vC = texelFetch(uVcol, at(v0), 0);
  vD = depth01(e.z);
  if (cp.w < 1e-3) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  cp.xy += corner * (r + 1.0) / uRes * 2.0 * cp.w;
  gl_Position = cp;
}`,Xh=`#version 300 es
precision highp float;
uniform vec3 uLineC, uGround;
uniform float uFog, uGroundA;
in vec2 vQ;
in float vD;
in float vR;
in float vA;
out vec4 o;
void main() {
  float cov = clamp((1.0 - length(vQ)) * vR + 0.5, 0.0, 1.0) * vA;
  if (cov <= 0.0) discard;
  float f = uFog * pow(1.0 - vD, 1.4);
  vec3 c = mix(uLineC, uGround, f);
  float a = cov * mix(1.0, uGroundA, f);
  o = vec4(c * a, a);
}`;function Tr(o,e,r){if(!o.includes(e))throw new Error("ModelSource : a shard variant lost its anchor");return o.replace(e,r)}var la=Tr(Tr(Tr(Ci,"uniform float uSize, uDist;",`uniform float uSize, uDist, uDustPx;
${Tn}`),`  deform(q, n);
  vec4 e = uMV * vec4(q, 1.0);`,`  deform(q, n);
  vec3 sOff;
  mat3 sR;
  float sK, sDust;
  shard(gl_InstanceID, p, dot(aN, aN) > 1e-8 ? aN : normalize(p + vec3(1e-5, 0.0, 0.0)), sOff, sR, sK, sDust);
  q += sOff;
  vec4 e = uMV * vec4(q, 1.0);`),"float r = max(0.75, uSize * 0.5 * uDist / max(0.05, -e.z));","float r = mix(max(0.75, uSize * 0.5 * uDist / max(0.05, -e.z)), max(0.6, uDustPx * 0.5 * uDist / max(0.05, -e.z)), sDust);"),jh=Tr(Tr(Oi,"in float vR;",`in float vR;
in float vA;`),"o = c * cov;",`c.rgb = max(c.rgb, alb * c.a * 0.85);
  o = c * (cov * vA);`),Yh=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPic;
out vec4 o;
void main() {
  vec4 c = texelFetch(uPic, ivec2(gl_FragCoord.xy), 0);
  o = c.a > 0.0 ? vec4(c.rgb / c.a, c.a) : vec4(0.0);
}`,Ve=()=>{let o=new Float32Array(16);return o[0]=o[5]=o[10]=o[15]=1,o};function Kt(o,e,r=new Float32Array(16)){for(let t=0;t<4;t++)for(let n=0;n<4;n++){let i=0;for(let a=0;a<4;a++)i+=o[a*4+n]*e[t*4+a];r[t*4+n]=i}return r}function Rr(o){return o.fill(0),o[0]=o[5]=o[10]=o[15]=1,o}function Kh(o,e=Ve()){Rr(e);let r=Math.cos(o),t=Math.sin(o);return e[5]=r,e[6]=t,e[9]=-t,e[10]=r,e}function $h(o,e=Ve()){Rr(e);let r=Math.cos(o),t=Math.sin(o);return e[0]=r,e[2]=-t,e[8]=t,e[10]=r,e}function Jh(o,e=Ve()){Rr(e);let r=Math.cos(o),t=Math.sin(o);return e[0]=r,e[1]=t,e[4]=-t,e[5]=r,e}var Ar=0,Ii=1,ha=2,Sr=3,kt=4,Di=[0,0,1,2,-1,-2],Qh=4,mt=2048,Zh=o=>(o=Math.max(0,Math.min(1,o)),o*o*o*(o*(o*6-15)+10)),Sn=class{constructor(e,r,t){this.w=r;this.h=t;let n=this.g=new Ue(e,"model");this.solidP=n.prog(ia,na),this.depthP=n.prog(oa,na),this.showP=n.prog(Yh),this.lineP,this.pointP,this.ptDepthP,this.solidShP,this.depthShP,this.lineShP,this.pointShP,this.ptDepthShP,this.dustP,this.dustLineP,Vt()}g;solidP;depthP;showP;lineP_=null;pointP_=null;ptDepthP_=null;pic=null;depth=null;depthReady=!1;blankTex=null;gpu=null;inputs={};clock=new Be;side=null;path=null;files=[];ax=0;ay=0;az=0;wobT=Math.random()*64;scrollT=0;flowT=0;filmT=[0,0];dripT=[0,0,0];bass=0;mids=0;lastShapeBuild=0;hits=[];onset=new Mn;trig=new Ee;lastBeat=NaN;lastOn=-1;brokenFor=0;shT=Math.random()*Math.PI*2;shatterNow=0;solidShP_=null;depthShP_=null;lineShP_=null;pointShP_=null;ptDepthShP_=null;dustP_=null;dustLineP_=null;cover=new An;seen=null;cpx=new Float32Array(0);cpy=new Float32Array(0);cok=new Uint8Array(0);cstamp=new Uint32Array(0);cserial=0;mx={rx:Ve(),ry:Ve(),rz:Ve(),sc:Ve(),t1:Ve(),t2:Ve(),m0:Ve(),held:Ve(),v:Ve(),mv:Ve(),p:new Float32Array(16),nm:new Float32Array(9),mvp:Ve()};get lineP(){return this.lineP_??=this.g.prog(qh,Vh)}get pointP(){return this.pointP_??=this.g.prog(Oi,Ci)}get ptDepthP(){return this.ptDepthP_??=this.g.prog(sa,Ci)}get solidShP(){return this.solidShP_??=this.g.prog(ia,aa)}get depthShP(){return this.depthShP_??=this.g.prog(oa,aa)}get lineShP(){return this.lineShP_??=this.g.prog(Hh,Wh)}get pointShP(){return this.pointShP_??=this.g.prog(Oi,la)}get ptDepthShP(){return this.ptDepthShP_??=this.g.prog(sa,la)}get dustP(){return this.dustP_??=this.g.prog(jh,ua)}get dustLineP(){return this.dustLineP_??=this.g.prog(Xh,ua)}update(e){this.inputs={...e},this.trig.fired(x(e,"shatterNow",0))&&this.fire(1,!0)}setInput(e,r){this.inputs[e]=r,e==="shatterNow"&&typeof r=="number"&&this.trig.fired(r)&&this.fire(1,!0)}event(e){(e==="shatter"||e==="shatterNow")&&this.fire(1,!0)}fire(e,r=!1){let t=this.inputs,n=Math.max(0,Math.min(1,x(t,"shatter",.7))),i=Math.min(1,r?Math.max(e*n,.5):e*n);i<=.001||(this.hits.length>=Qh&&this.hits.shift(),this.hits.push({age:0,s:i,gather:Math.max(.2,Math.min(8,x(t,"gather",1.5)))}))}shatterStep(e){let r=this.inputs,t=Math.max(0,Math.min(Di.length-1,Math.round(x(r,"breakOn",0)))),n=Math.max(0,Math.min(1,x(r,"shatter",.7))),i=this.onset.hit();if(t!==this.lastOn&&(this.lastOn=t,this.lastBeat=NaN),n>.001){if(t===1&&i>0)this.fire(i);else if(Di[t]!==0){let s=Di[t],u=s>0?s:-s*Js(),l=Math.floor(Qs()/u+1e-6);Number.isFinite(l)&&(Number.isFinite(this.lastBeat)&&l!==this.lastBeat&&this.fire(1),this.lastBeat=l)}}let a=Math.max(0,Math.min(1,x(r,"broken",0)));for(let s of this.hits){s.age+=e;let u=1-Math.exp(-s.age/.06),l=Zh((s.age-s.gather*.25)/(s.gather*.75));a=Math.max(a,s.s*u*(1-l))}return this.hits=this.hits.filter(s=>s.age<s.gather+.05),this.brokenFor=a>1e-4?this.brokenFor+e:0,this.shT=(this.shT+e*.6)%(Math.PI*2),a}ensureShards(e,r=1/0){if(e.sh&&!e.sh.job)return e.sh.ok;let t=this.g.gl,n=e.mesh;if(!e.sh){let c={ok:!1,idx:null,vtx:null,vcol:null,edVao:null,bFace:null,job:null};if(e.sh=c,!n.idx)return!1;let f=n.pos.length/3,p=n.idx.length/3,m=Math.ceil(f*2/mt),g=Math.ceil(f/mt),v=Math.ceil(p/mt);if(Math.max(m,v)>t.getParameter(t.MAX_TEXTURE_SIZE))return!1;c.job={stage:0,i:0,nV:f,nT:p,rowsV:m,rowsC:g,rowsT:v,vd:new Float32Array(m*mt*4),cd:null,id:new Uint32Array(v*mt*4)}}let i=e.sh,a=i.job,s=performance.now(),u=65536,l=(c,f,p,m)=>{let g=t.createTexture();return t.bindTexture(t.TEXTURE_2D,g),t.texImage2D(t.TEXTURE_2D,0,f,mt,c,0,p,m,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null),g},h=(c,f,p,m,g)=>{let v=g.length/f,b=r===1/0?f:Math.max(1,Math.floor((4<<20)/(v*g.BYTES_PER_ELEMENT))),y=a.i,S=Math.min(f,y+b);return t.bindTexture(t.TEXTURE_2D,c),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.texSubImage2D(t.TEXTURE_2D,0,0,y,mt,S-y,p,m,g.subarray(y*v,S*v)),t.bindTexture(t.TEXTURE_2D,null),a.i=S,S<f?!1:(a.i=0,a.stage++,!0)};for(;a.stage<7;){if(a.stage===0){let c=a.vd,f=Math.min(a.nV,a.i+u);for(let p=a.i;p<f;p++){let m=p*8;c[m]=n.pos[p*3],c[m+1]=n.pos[p*3+1],c[m+2]=n.pos[p*3+2],c[m+3]=n.uv[p*2],c[m+4]=n.nrm[p*3],c[m+5]=n.nrm[p*3+1],c[m+6]=n.nrm[p*3+2],c[m+7]=n.uv[p*2+1]}a.i=f,f>=a.nV&&(a.i=0,a.stage++)}else if(a.stage===1){let c=a.id,f=n.idx,p=Math.min(a.nT,a.i+u);for(let m=a.i;m<p;m++)c[m*4]=f[m*3],c[m*4+1]=f[m*3+1],c[m*4+2]=f[m*3+2];a.i=p,p>=a.nT&&(a.cd=new Uint8Array(a.rowsC*mt*4),a.cd.set(n.col.subarray(0,a.nV*4)),a.i=0,a.stage++)}else if(a.stage===2)i.vtx=l(a.rowsV,t.RGBA32F,t.RGBA,t.FLOAT),i.vcol=l(a.rowsC,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE),i.idx=l(a.rowsT,t.RGBA32UI,t.RGBA_INTEGER,t.UNSIGNED_INT),a.stage++;else if(a.stage===3)h(i.vtx,a.rowsV,t.RGBA,t.FLOAT,a.vd)&&(a.vd=null);else if(a.stage===4)h(i.vcol,a.rowsC,t.RGBA,t.UNSIGNED_BYTE,a.cd)&&(a.cd=null);else if(a.stage===5)h(i.idx,a.rowsT,t.RGBA_INTEGER,t.UNSIGNED_INT,a.id)&&(a.id=null);else{if(e.bE&&n.edgeFaces&&e.nEdge){let c=t.createVertexArray();t.bindVertexArray(c),t.bindBuffer(t.ARRAY_BUFFER,e.bE);for(let p=0;p<4;p++)t.enableVertexAttribArray(p),t.vertexAttribPointer(p,3,t.FLOAT,!1,48,p*12),t.vertexAttribDivisor(p,2);let f=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferData(t.ARRAY_BUFFER,n.edgeFaces,t.STATIC_DRAW),t.enableVertexAttribArray(4),t.vertexAttribIPointer(4,2,t.UNSIGNED_INT,0,0),t.vertexAttribDivisor(4,2),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),i.edVao=c,i.bFace=f}a.stage++}if(a.stage<7&&performance.now()-s>r)return!1}return i.job=null,i.ok=!0,!0}warmShards(e,r){let t=this.inputs,n=x(t,"broken",0)>.001;if(x(t,"shatter",.7)<=.001&&!n)return;let i=n||Math.round(x(t,"breakOn",0))!==0;if(!i&&performance.now()-e.born<3e3)return;if(e.nIdx){if(e.sh&&!e.sh.job&&!e.sh.ok)return;if((!e.sh||e.sh.job)&&(i||e.nIdx/3<=25e4)){this.ensureShards(e,3);return}}let a=[],s=r===Ar||r===kt;e.nIdx?r===Sr?a.push([this.pointShP_,()=>this.pointShP],[this.depthShP_,()=>this.depthShP]):(s&&a.push([this.solidShP_,()=>this.solidShP]),a.push([this.depthShP_,()=>this.depthShP]),r!==Ar&&e.edVao&&a.push([this.lineShP_,()=>this.lineShP]),x(t,"dust",0)>0&&a.push(s?[this.dustP_,()=>this.dustP]:[this.dustLineP_,()=>this.dustLineP])):a.push([this.pointShP_,()=>this.pointShP],[this.ptDepthShP_,()=>this.ptDepthShP]);for(let[u,l]of a)if(!u){l();return}}feed(e,r){this.side=r}file(e,r=[]){this.path=e||null,this.files=r}status(){let e=this.inputs;if(Math.round(x(e,"shape",14))===Mr){if(!this.path)return"no file : open one in the Inspector, or drop it on the layer";let i=_i.peek(this.path);if(!i||i.state==="loading")return"reading the model\u2026";if(i.state==="error")return i.message}let t=this.gpu?.mesh.info;if(!t)return"";let n=i=>i<1e3?String(i):i<1e5?`${Math.round(i/100)/10}K`:`${Math.round(i/1e3)}K`;return t.points?`${n(t.verts)} points`:`${n(t.tris)} triangles`}depthTexture(){return this.depthReady&&x(this.inputs,"depthOut",1)>.5?this.depth?.tex??null:null}askDepth(){return this.depthAsked=performance.now(),this.depthReady?this.depth?.tex??null:null}depthAsked=-1e9;blank(){let e=this.g.gl;if(this.blankTex)return this.blankTex;let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindTexture(e.TEXTURE_2D,null),this.blankTex=r,r}upload(e,r){let t=this.g.gl;this.freeGpu();let n=(v,b)=>{let y=t.createBuffer();return t.bindBuffer(v,y),t.bufferData(v,b,t.STATIC_DRAW),y},i=t.createVertexArray();t.bindVertexArray(i);let a=n(t.ARRAY_BUFFER,r.pos);t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0);let s=n(t.ARRAY_BUFFER,r.nrm);t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,0,0);let u=n(t.ARRAY_BUFFER,r.uv);t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,0,0);let l=n(t.ARRAY_BUFFER,r.col);t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!0,0,0);let h=[a,s,u,l];r.idx&&h.push(n(t.ELEMENT_ARRAY_BUFFER,r.idx));let c=t.createVertexArray();t.bindVertexArray(c);let f=(v,b,y,S,w)=>{t.bindBuffer(t.ARRAY_BUFFER,b),t.enableVertexAttribArray(v),t.vertexAttribPointer(v,y,S,w,0,0),t.vertexAttribDivisor(v,1)};f(0,a,3,t.FLOAT,!1),f(1,s,3,t.FLOAT,!1),f(2,u,2,t.FLOAT,!1),f(3,l,4,t.UNSIGNED_BYTE,!0);let p=null,m=null;if(r.edges&&r.edges.length){p=t.createVertexArray(),t.bindVertexArray(p),m=n(t.ARRAY_BUFFER,r.edges),h.push(m);for(let v=0;v<4;v++)t.enableVertexAttribArray(v),t.vertexAttribPointer(v,3,t.FLOAT,!1,48,v*12),t.vertexAttribDivisor(v,1)}t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null);let g=null;if(r.texture){g=t.createTexture(),t.bindTexture(t.TEXTURE_2D,g),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,r.texture),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.REPEAT)}catch{t.deleteTexture(g),g=null}t.bindTexture(t.TEXTURE_2D,null)}this.gpu={key:e,mesh:r,vao:i,ptVao:c,edVao:p,bufs:h,tex:g,bE:m,sh:null,born:performance.now(),nIdx:r.idx?r.idx.length:0,nVert:r.pos.length/3,nEdge:r.edges?r.edges.length/12:0}}freeGpu(){let e=this.gpu;if(!e)return;let r=this.g.gl;r.bindVertexArray(e.vao);for(let t of e.bufs)r.deleteBuffer(t);if(e.sh?.bFace&&r.deleteBuffer(e.sh.bFace),r.bindVertexArray(null),r.deleteVertexArray(e.vao),r.deleteVertexArray(e.ptVao),e.edVao&&r.deleteVertexArray(e.edVao),e.tex&&r.deleteTexture(e.tex),e.sh){e.sh.edVao&&r.deleteVertexArray(e.sh.edVao);for(let t of[e.sh.idx,e.sh.vtx,e.sh.vcol])t&&r.deleteTexture(t)}this.gpu=null}pickMesh(e){let r=this.inputs,t=Math.max(0,Math.min(Mr,Math.round(x(r,"shape",14))));if(t===Mr&&this.path){let l=_i.get(this.path,this.files),h="file:"+this.path;if(l.state==="ready"){(this.gpu?.key!==h||this.gpu.mesh!==l.mesh)&&this.upload(h,l.mesh);return}if(l.state==="loading"&&this.gpu)return}let n=t===Mr?0:t,i=Math.round(x(r,"segments",48)),a=Math.round(x(r,"thickness",.35)*100)/100,s=`shape:${n}:${i}:${Xt[n]==="torus"||Xt[n]==="knot"?a:0}:${e?1:0}`;if(this.gpu?.key===s)return;let u=performance.now();this.gpu&&this.gpu.key.startsWith("shape:")&&u-this.lastShapeBuild<60||(this.lastShapeBuild=u,!(!e&&this.gpu?.key===s.slice(0,-1)+"1")&&this.upload(s,Xs(qs(n,i,a),e)))}ensureTargets(e){let r=this.g,t=r.gl;if(this.pic||(this.pic=r.target(this.w,this.h,{float:!1})),e&&!this.depth){let n=Math.min(.5,1024/Math.max(this.w,this.h)),i=Math.max(16,Math.round(this.w*n)),a=Math.max(16,Math.round(this.h*n)),s=t.createTexture();t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,i,a,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null);let u=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,u),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,i,a),t.bindRenderbuffer(t.RENDERBUFFER,null);let l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,s,0),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,u),t.bindFramebuffer(t.FRAMEBUFFER,null),this.depth={tex:s,fbo:l,rb:u,w:i,h:a}}}render(e,r){let t=this.g,n=t.gl;if(!t.ok){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}let i=this.inputs,a=this.clock.tick(r),s=Math.max(0,Math.min(4,Math.round(x(i,"style",0)))),u=s===Ii||s===ha||s===kt;this.pickMesh(u);let l=this.gpu;if(!l){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}l.nIdx?u&&!l.edVao&&(s=Ar):s=Sr;let h=x(i,"depthOut",1)>.5||performance.now()-this.depthAsked<500;this.ensureTargets(h);let c=this.shatterStep(a);this.shatterNow=c;let f=c>1e-4&&(!l.nIdx||this.ensureShards(l));f||this.warmShards(l,s);let p=Math.max(0,x(i,"throw",.8)),m=Math.max(-1,Math.min(1,x(i,"gravity",.2))),g=Math.max(0,Math.min(1,x(i,"drift",.2))),v=Math.max(0,Math.min(1,x(i,"crumble",.3))),b=Math.max(0,Math.min(1,x(i,"dust",0))),y=Math.max(0,Math.min(1,x(i,"audio",0))),S=0,w=0;y>0&&(S=Math.min(1,(de.feature("band",0)+de.feature("band",1))*.8),w=Math.min(1,(de.feature("band",2)+de.feature("band",3))*.8));let T=(ne,d)=>ne+(d-ne)*(1-Math.exp(-a/(d>ne?.04:.25)));this.bass=T(this.bass,S*y),this.mids=T(this.mids,w*y);let _=Te()>0,U=_?1:this.w/Math.max(1,this.h),V=x(i,"spin",.15)*2,O=Math.round(x(i,"spinAxis",0)),F=Math.PI*2;O===0?this.ay=(this.ay+V*a)%F:O===1?this.ax=(this.ax+V*a)%F:O===2?this.az=(this.az+V*a)%F:(this.ay=(this.ay+V*a)%F,this.ax=(this.ax+V*.63*a)%F,this.az=(this.az+V*.37*a)%F);let R=Math.max(.05,x(i,"scale",1))*(1+.3*this.bass),P=Math.max(0,x(i,"wobble",0))+this.mids*.6;this.wobT=(this.wobT+a*Math.max(0,x(i,"wobbleSpeed",.3))*1.2)%640;let E=this.mx;Rr(E.sc),E.sc[0]=E.sc[5]=E.sc[10]=R,Kt(Kh(x(i,"tilt",.1)*Math.PI+this.ax,E.rx),$h(x(i,"turn",0)*Math.PI+this.ay,E.ry),E.t1),Kt(E.t1,Jh(x(i,"roll",0)*Math.PI+this.az,E.rz),E.t2);let I=Kt(E.t2,E.sc,E.m0),G=ea(i.orient),B=ra(G)?I:Kt(ta(G),I,E.held),q=Math.max(.5,x(i,"distance",4))*(_?1.7:1),re=Rr(E.v);re[14]=-q;let Z=Kt(re,B,E.mv),W=R*(1+P*.6),j=f?R*Math.min(1,c*(1+v))*(p*2.6+Math.abs(m)*1.8+g*1.4+.2):0,C=Math.max(.02,q-(W+j)*1.2),Q=q+(W+j)*1.2,oe=Math.max(5,Math.min(150,x(i,"lens",35)))*Math.PI/180,he=1/Math.tan(oe/2),ue=E.p;ue.fill(0),ue[0]=he/U,ue[5]=he,ue[10]=(Q+C)/(C-Q),ue[11]=-1,ue[14]=2*Q*C/(C-Q);let se=E.nm;se[0]=Z[0]/R,se[1]=Z[1]/R,se[2]=Z[2]/R,se[3]=Z[4]/R,se[4]=Z[5]/R,se[5]=Z[6]/R,se[6]=Z[8]/R,se[7]=Z[9]/R,se[8]=Z[10]/R;let Fe=[x(i,"posX",0),x(i,"posY",0)],Ke=Math.max(.3,x(i,"pointSize",2.5))/1080*.5;Kt(ue,Z,E.mvp),this.seen?(this.seen.off=Fe,this.seen.ptR=Ke):this.seen={mvp:E.mvp,off:Fe,ptR:Ke};let Ne=(ne,d)=>(ne%d+d)%d;this.scrollT=Ne(this.scrollT+a*x(i,"scroll",0),1),this.flowT=Ne(this.flowT+a*x(i,"flowSpeed",.3)*.25,8192),this.filmT[0]=Ne(this.filmT[0]+a*.05,64),this.filmT[1]=Ne(this.filmT[1]+a*.04,64);{let ne=-se[1],d=-se[4]+1e-5,M=-se[7],L=Math.hypot(ne,d,M)||1,z=a*.14/L;this.dripT[0]=Ne(this.dripT[0]+ne*z,64),this.dripT[1]=Ne(this.dripT[1]+d*z,64),this.dripT[2]=Ne(this.dripT[2]+M*z,64)}let He=q-W,Pe=q+W,ge=ne=>(n.uniformMatrix4fv(ne.u("uMV"),!1,Z),n.uniformMatrix4fv(ne.u("uP"),!1,ue),n.uniformMatrix3fv(ne.u("uNM"),!1,se),ne.f2("uOff",Fe[0],Fe[1]).f1("uWob",P).f1("uWobS",Math.max(.1,x(i,"wobbleSize",1.5))).f1("uWobT",this.wobT).f1("uNear0",He).f1("uFar0",Pe)),me=this.h/1080,we=ne=>ne.f1("uShE",c).f1("uShThrow",p).f1("uShScat",Math.max(0,Math.min(1,x(i,"scatter",.35)))).f1("uShSpin",Math.max(0,Math.min(1,x(i,"shardSpin",.4)))).f1("uShCrumble",v).f1("uShGrav",m).f1("uShDrift",g).f1("uShDust",b).f1("uShDustAt",Math.max(0,Math.min(1,x(i,"dustAt",.6)))).f1("uShT",this.shT).f1("uShTumble",4*(1-Math.exp(-this.brokenFor/4))).f3("uShDown",-se[1],-se[4],-se[7]).f1("uDustPx",Math.max(.3,x(i,"dustSize",1.5))*me).i1("uIdx",5).i1("uVtx",6).i1("uVcol",7),ke=(ne,d)=>f?we(d().use()):ne.use();f&&l.sh?.ok&&(t.bind(5,l.sh.idx),t.bind(6,l.sh.vtx),t.bind(7,l.sh.vcol));let A=x(i,"lightAngle",2.36),D=.2+.9*Math.max(0,Math.min(1,x(i,"lightHeight",.55))),N=Math.hypot(1,D),[H,$,J]=ce(i,"color",[.78,.74,.7]),[Y,X,ee]=ce(i,"ground",[.02,.02,.025]),pe=Math.max(0,Math.min(1,x(i,"groundOp",0))),Ie=l.mesh.info,Ge=l.key.startsWith("file:")&&(Ie.hasColor||Ie.hasTex)?1:0,wt=this.side?1:0,Mt=ne=>(ne.f2("uRes",this.w,this.h).f2("uAspect",U,1).f3("uColor",H,$,J).f3("uGround",Y,X,ee).f1("uGroundA",pe).f3("uL",Math.cos(A)/N,Math.sin(A)/N,D/N).f1("uAz",A).f1("uMat",Math.round(x(i,"material",4))).f1("uMatcap",Math.round(x(i,"matcap",0))).f1("uFileColor",Math.max(0,Math.min(1,x(i,"fileColor",1)))).f1("uHasFile",Ge).f1("uHasTex",l.tex?1:0).f1("uGloss",Math.max(0,Math.min(1,x(i,"gloss",.5)))).f1("uCav",Math.max(0,Math.min(1,x(i,"cavity",.3)))).f1("uFacets",x(i,"facets",0)>.5?1:0).f1("uFilm",Math.max(0,Math.min(1,x(i,"film",0)))).f1("uFilmNm",Math.max(0,Math.min(1,x(i,"filmThick",.4)))).f1("uLight",Math.max(0,x(i,"light",1))).f1("uAmb",Math.max(0,Math.min(1,x(i,"ambient",.2)))).f1("uSkin",Math.max(0,Math.min(1,x(i,"skin",0)))).f1("uSkinMode",Math.round(x(i,"skinMode",0))).f1("uHasSide",wt).f1("uTile",Math.max(.05,x(i,"tile",1))).f1("uScrollT",this.scrollT).f1("uFog",Math.max(0,Math.min(1,x(i,"fog",0)))).f2("uFilmT",this.filmT[0],this.filmT[1]).f3("uCrRun",this.dripT[0],this.dripT[1],this.dripT[2]).f1("uFpx",Math.tan(oe/2)*2/this.h).f1("uFlow",Math.max(0,Math.min(1,x(i,"flow",0)))).f1("uFlowT",this.flowT).f1("uBands",3).f1("uSplit",.5).f1("uRipple",.3).f1("uFoilSat",Math.max(0,Math.min(1,x(i,"rainbow",.7)))).f1("uFoilScale",40+260*Math.max(0,Math.min(1,x(i,"flakes",.5)))).f1("uFoilGlint",Math.max(0,Math.min(1,x(i,"glint",.4)))).f1("uCrude",Math.max(0,Math.min(1,x(i,"crude",0)))).f1("uCrDrip",Math.max(0,Math.min(1,x(i,"crudeDrips",.4)))).f1("uCrSheen",Math.max(0,Math.min(1,x(i,"crudeSheen",.7)))).f3("uCrDown",-se[1],-se[4],-se[7]).f3("uCrCol",.035,.026,.02).i1("uTex",2).i1("uSide",3),ne);t.bind(2,l.tex??this.blank()),t.bind(3,this.side??this.blank());let Dt=qt(n,this.w,this.h);n.bindFramebuffer(n.FRAMEBUFFER,Dt.fbo),n.viewport(0,0,this.w,this.h),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(Y*pe,X*pe,ee*pe,pe),n.clearDepth(1),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT|n.STENCIL_BUFFER_BIT),n.disable(n.STENCIL_TEST),n.disable(n.CULL_FACE),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let tr=Math.round(x(i,"material",4))===5,Et=x(i,"hidden",0)>.5,le=ne=>{if(f){n.bindVertexArray(t.pointVao),n.drawArrays(n.TRIANGLES,0,l.nIdx);return}n.bindVertexArray(l.vao),n.drawElements(n.TRIANGLES,l.nIdx,n.UNSIGNED_INT,0)};if(s===Ar||s===kt?(tr&&(n.enable(n.CULL_FACE),n.cullFace(n.BACK)),s===kt&&(n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(1,1)),le(Mt(ge(ke(this.solidP,()=>this.solidShP)))),n.disable(n.CULL_FACE),n.disable(n.POLYGON_OFFSET_FILL)):s!==Sr&&Et&&(n.colorMask(!1,!1,!1,!1),n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(1,1),le(ge(ke(this.depthP,()=>this.depthShP))),n.disable(n.POLYGON_OFFSET_FILL),n.colorMask(!0,!0,!0,!0)),s===Ii||s===ha||s===kt){let[ne,d,M]=ce(i,"lineColor",[.92,.94,.95]),L=Math.max(1,Math.max(.3,x(i,"lineWidth",1.2))*me),z=Math.cos(Math.max(1,Math.min(179,x(i,"edgeAngle",30)))*Math.PI/180);s!==kt&&!Et&&n.disable(n.DEPTH_TEST),n.depthMask(!1);let ie=f&&!!l.sh?.edVao;ge(ie?we(this.lineShP.use()):this.lineP.use()).f2("uRes",this.w,this.h).f1("uWidth",L).f1("uAll",s===Ii?1:0).f1("uCrease",z).f3("uLineC",ne,d,M).f3("uGround",Y,X,ee).f1("uGroundA",pe).f1("uFog",Math.max(0,Math.min(1,x(i,"fog",0)))),ie?(n.bindVertexArray(l.sh.edVao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,l.nEdge*2)):(n.bindVertexArray(l.edVao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,l.nEdge)),n.depthMask(!0),n.enable(n.DEPTH_TEST)}else s===Sr&&(Mt(ge(ke(this.pointP,()=>this.pointShP))).f1("uSize",Math.max(.3,x(i,"pointSize",2.5))*me).f1("uDist",q),n.bindVertexArray(l.ptVao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,l.nVert));if(f&&l.nIdx&&b>0&&s!==Sr&&c*(1+v)>Math.max(0,Math.min(1,x(i,"dustAt",.6)))){n.depthMask(!1);let[ne,d,M]=ce(i,"lineColor",[.92,.94,.95]);(s===Ar||s===kt?Mt(ge(we(this.dustP.use()))):ge(we(this.dustLineP.use())).f3("uLineC",ne,d,M).f3("uGround",Y,X,ee).f1("uGroundA",pe).f1("uFog",Math.max(0,Math.min(1,x(i,"fog",0))))).f2("uRes",this.w,this.h).f1("uDist",q),n.bindVertexArray(t.pointVao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,l.nIdx/3),n.depthMask(!0)}if(n.disable(n.BLEND),this.depthReady=!1,h&&this.depth){let ne=this.depth;n.bindFramebuffer(n.FRAMEBUFFER,ne.fbo),n.viewport(0,0,ne.w,ne.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.depthFunc(n.LESS),l.nIdx?le(ge(ke(this.depthP,()=>this.depthShP))):(ge(ke(this.ptDepthP,()=>this.ptDepthShP)).f2("uRes",ne.w,ne.h).f1("uSize",Math.max(.3,x(i,"pointSize",2.5))*(ne.h/1080)).f1("uDist",q),n.bindVertexArray(l.ptVao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,l.nVert)),this.depthReady=!0}n.bindVertexArray(null),n.disable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.fbo),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.pic.fbo),n.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),this.showP.use().i1("uPic",0),t.bind(0,this.pic.tex),t.draw(e,this.w,this.h),t.done(f?8:4)}hitTest(e,r){let t=this.gpu,n=this.seen;return!t||!n?!1:(this.cover.stale()&&this.fillCover(t,n),this.cover.hit(e,r))}fillCover(e,r){let t=this.cover;t.begin(this.w/Math.max(1,this.h));let n=e.mesh.pos,i=n.length/3,a=r.mvp,s=r.off[0],u=r.off[1],l=e.mesh.idx,h=15e4;if(l&&l.length){this.cpx.length<i&&(this.cpx=new Float32Array(i),this.cpy=new Float32Array(i),this.cok=new Uint8Array(i),this.cstamp=new Uint32Array(i)),++this.cserial>=4294967295&&(this.cstamp.fill(0),this.cserial=1);let c=this.cpx,f=this.cpy,p=this.cok,m=this.cstamp,g=this.cserial,v=S=>{if(m[S]!==g){m[S]=g;let w=n[S*3],T=n[S*3+1],_=n[S*3+2],U=a[3]*w+a[7]*T+a[11]*_+a[15];U<.001?p[S]=0:(p[S]=1,c[S]=(a[0]*w+a[4]*T+a[8]*_+a[12])/U+s,f[S]=(a[1]*w+a[5]*T+a[9]*_+a[13])/U+u)}return p[S]===1},b=l.length/3,y=Math.max(1,Math.ceil(b/h));for(let S=0;S<b;S+=y){let w=l[S*3],T=l[S*3+1],_=l[S*3+2];v(w)&&v(T)&&v(_)&&t.tri(c[w],f[w],c[T],f[T],c[_],f[_])}}else{let c=Math.max(1,Math.ceil(i/h));for(let f=0;f<i;f+=c){let p=n[f*3],m=n[f*3+1],g=n[f*3+2],v=a[3]*p+a[7]*m+a[11]*g+a[15];v<.001||t.dot((a[0]*p+a[4]*m+a[8]*g+a[12])/v+s,(a[1]*p+a[5]*m+a[9]*g+a[13])/v+u,r.ptR)}}}dispose(){let e=this.g,r=e.gl;this.freeGpu(),e.freeTarget(this.pic),this.pic=null,this.depth&&(r.deleteFramebuffer(this.depth.fbo),r.deleteRenderbuffer(this.depth.rb),r.deleteTexture(this.depth.tex),this.depth=null),this.blankTex&&r.deleteTexture(this.blankTex),this.blankTex=null,e.dispose(),Wt(r)}};var Rn={on:!1,x:.5,y:.5};var Bi=class{acc={};smooth={};open={};waited=0;openWait={};a=.12;begin(e){this.open[e]=performance.now(),this.openWait[e]=this.waited}end(e){let r=this.open[e];if(r!=null){let t=this.waited-(this.openWait[e]??this.waited);this.acc[e]=(this.acc[e]??0)+Math.max(0,performance.now()-r-t),this.open[e]=void 0}}wait(e,r="gpuwait"){this.waited+=e,this.acc[r]=(this.acc[r]??0)+e}add(e,r){this.acc[e]=(this.acc[e]??0)+r}frame(){for(let e in this.acc)this.smooth[e]=(this.smooth[e]??0)*(1-this.a)+this.acc[e]*this.a;for(let e in this.smooth)e in this.acc||(this.smooth[e]=(this.smooth[e]??0)*(1-this.a));this.acc={}}read(){return{...this.smooth}}},pa=new Bi;var Lt=class{constructor(e,r=3){this.gl=e;this.slots=r}fbo=null;tex=null;w=0;h=0;pbos=[];fences=[];phase=0;out=null;dropInFlight(){let e=this.gl;for(let r=0;r<this.fences.length;r++)this.fences[r]&&(e.deleteSync(this.fences[r]),this.fences[r]=null)}ensure(e,r){if(this.w===e&&this.h===r)return;let t=this.gl;this.release();let n=e*r*4;for(let i=0;i<this.slots;i++){let a=t.createBuffer();t.bindBuffer(t.PIXEL_PACK_BUFFER,a),t.bufferData(t.PIXEL_PACK_BUFFER,n,t.STREAM_COPY),this.pbos.push(a)}t.bindBuffer(t.PIXEL_PACK_BUFFER,null),this.fences=new Array(this.slots).fill(null),this.out=new Uint8Array(n),this.w=e,this.h=r}target(){if(this.fbo)return this.fbo;let e=this.gl,r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,this.w,this.h,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let t=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,t),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.fbo=t,this.tex=r,t}release(){let e=this.gl;for(let r of this.fences)if(r)try{e.deleteSync(r)}catch{}this.fences=[];for(let r of this.pbos)e.deleteBuffer(r);this.pbos=[],this.fbo&&(e.deleteFramebuffer(this.fbo),this.fbo=null),this.tex&&(e.deleteTexture(this.tex),this.tex=null),this.out=null,this.w=0,this.h=0,this.phase=0}get pending(){return this.fences.reduce((e,r)=>e+(r?1:0),0)}get full(){return!!this.fences[this.phase]}kick(e,r,t,n,i,a,s=!0){let u=this.gl;this.ensure(e,r);let l=this.phase;return this.fences[l]?!1:(u.bindVertexArray(a),u.bindFramebuffer(u.FRAMEBUFFER,this.target()),u.viewport(0,0,e,r),u.useProgram(n),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,t),u.uniform1i(i,0),u.drawArrays(u.TRIANGLES,0,3),this.submit(l,0,0,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.bindVertexArray(null),!0)}kickStrip(e,r,t,n,i,a,s=!0,u=t.length){let l=this.gl;this.ensure(e,r*Math.max(u,t.length));let h=this.phase;if(this.fences[h])return!1;l.bindVertexArray(a),l.bindFramebuffer(l.FRAMEBUFFER,this.target()),l.useProgram(n),l.activeTexture(l.TEXTURE0),l.uniform1i(i,0);for(let c=0;c<t.length;c++)l.viewport(0,c*r,e,r),l.bindTexture(l.TEXTURE_2D,t[c]),l.drawArrays(l.TRIANGLES,0,3);return this.submit(h,0,0,s),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindVertexArray(null),!0}kickRead(e,r,t,n,i,a=!0){let s=this.gl;this.ensure(n,i);let u=this.phase;return this.fences[u]?!1:(s.bindFramebuffer(s.FRAMEBUFFER,e),this.submit(u,r,t,a),s.bindFramebuffer(s.FRAMEBUFFER,null),!0)}submit(e,r,t,n){let i=this.gl;i.bindBuffer(i.PIXEL_PACK_BUFFER,this.pbos[e]),i.readPixels(r,t,this.w,this.h,i.RGBA,i.UNSIGNED_BYTE,0),i.bindBuffer(i.PIXEL_PACK_BUFFER,null),this.fences[e]=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),n&&i.flush(),this.phase=(e+1)%this.slots}ready(e){let r=this.gl,t=this.fences[e];if(!t)return!1;let n=r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0);return n===r.ALREADY_SIGNALED||n===r.CONDITION_SATISFIED}takeLatest(){let e=this.gl,r=this.out;if(!r)return null;let t=-1;for(let i=0;i<this.slots;i++){let a=(this.phase+i)%this.slots;this.ready(a)&&(t=a)}if(t<0)return null;for(let i=0;i<this.slots;i++){let a=(this.phase+i)%this.slots;if(a===t)break;this.fences[a]&&(e.deleteSync(this.fences[a]),this.fences[a]=null)}e.deleteSync(this.fences[t]),this.fences[t]=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pbos[t]);let n=performance.now();return e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,r),pa.wait(performance.now()-n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),{grid:r,w:this.w,h:this.h}}dispose(){this.release()}};var Fn=()=>({}),Jt=class{reset(){}step(e){return{ev:[],mods:[]}}playingThings(e,r){return[]}};var Pn=1/60,_n=6e3,da=6e7,Nn=10,ec=.3,ma=["plasticine","molten","carved","chips","drops","ribbed","ink","film","foil"],tc=`#version 300 es
precision highp float;
layout(location = 0) in vec4 iAB;
layout(location = 1) in vec4 iR;
layout(location = 2) in vec2 iS;
uniform vec2 uFrame;
out vec2 vP;
flat out vec4 vAB;
flat out vec4 vR;
flat out vec2 vS;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1)) * 2.0 - 1.0;
  float R = max(iR.x, iR.y) * 1.35 + 0.002;
  vec2 ba = iAB.zw - iAB.xy;
  float L = length(ba);
  vec2 dx = L > 1e-5 ? ba / L : vec2(1.0, 0.0);
  vec2 dy = vec2(-dx.y, dx.x);
  vec2 P = (iAB.xy + iAB.zw) * 0.5 + dx * c.x * (L * 0.5 + R) + dy * c.y * R;
  vP = P;
  vAB = iAB;
  vR = iR;
  vS = iS;
  gl_Position = vec4(P / uFrame * 2.0, 0.0, 1.0);
}`,rc=`${je}
uniform float uConvex, uRough, uRibs, uDash, uBroken, uPx;
in vec2 vP;
flat in vec4 vAB;
flat in vec4 vR;
flat in vec2 vS;
out vec4 o;
void main() {
  vec2 a = vAB.xy, ba = vAB.zw - a, pa = vP - a;
  float ll = dot(ba, ba);
  float t = ll > 0.0 ? clamp(dot(pa, ba) / ll, 0.0, 1.0) : 0.0;
  vec2 rel = pa - ba * t;
  float r = mix(vR.x, vR.y, t);
  if (r <= 0.0) discard;
  float along = mix(vR.z, vR.w, t);
  float mat = floor(vS.y / 16.0), color = vS.y - mat * 16.0;
  // a rough edge : the stroke's boundary eaten by noise along its own length
  float seed = vS.x;
  float wob = uRough > 0.0 ? (og_fbm(vP * 40.0 + seed * 3.1, 2.0) - 0.5) * uRough * 0.75 : 0.0;
  float d0 = length(rel) / r;
  // (only at the very edge : on the body, a mirror would show every bite)
  float d = d0 + wob * smoothstep(0.72, 0.98, d0);
  if (d >= 1.0) discard;
  // the signed place across the stroke, -1..1 (ribs follow the line through every bend)
  vec2 tn = ll > 0.0 ? ba / sqrt(ll) : vec2(1.0, 0.0);
  float across = dot(rel, vec2(-tn.y, tn.x)) / r;
  float aa = smoothstep(1.0, 1.0 - min(0.5, 1.6 * uPx / r), d);
  float ex = mix(0.18, 0.75, uConvex);
  float dome = pow(max(0.0, 1.0 - d * d), ex);
  float h;
  if (mat < 0.5) h = dome;                                  // plasticine : soft and full
  else if (mat < 1.5) h = pow(max(0.0, 1.0 - d * d), ex * 0.8);  // molten : a full liquid body
  else if (mat < 2.5) h = (1.0 - 0.6 * d - 0.4 * d * d) * (0.22 + 0.42 * uConvex); // carved : two bellied facets, a sharp spine
  else if (mat < 3.5) h = pow(max(0.0, 1.0 - d * d), 0.22); // chips : a molded plateau
  else if (mat < 4.5) h = dome;                             // drops
  else if (mat < 5.5) {
    // ribbed : ribs along the line, polished crests over dark grooves
    float rb = abs(cos(across * 1.5708 * max(1.0, uRibs)));
    h = dome * (0.5 + 0.5 * pow(rb, 0.6));
    if (uDash > 0.0 && fract(along / (r * (2.0 + 8.0 * uDash))) > 0.72) discard;
  } else if (mat < 6.5) {
    // ink : flat, the form built only from its width; a broken line lifts off the page
    h = 0.05;
    if (uBroken > 0.0 && og_vnoise(vec2(along * 26.0 + seed, across * 2.5)) < uBroken * 0.62) discard;
  } else if (mat < 7.5) h = pow(max(0.0, 1.0 - d * d), 0.6); // film : a bubble's skin
  else {
    // foil : a thin sheet pressed flat, crinkled where it was folded
    float crk = og_vnoise(vP * 140.0 + seed * 5.0) + 0.5 * og_vnoise(vP * 310.0 - seed * 3.0);
    h = pow(max(0.0, 1.0 - d * d), 0.28) * (0.42 + 0.1 * crk);
  }
  h *= r * aa;
  gl_FragDepth = 1.0 - clamp(h / ${ec}, 0.0, 1.0);
  o = vec4(h, mat, color, seed);
}`,nc=`${je}
uniform sampler2D uH, uS;
uniform float uMode, uFuse, uLevel;
out vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 H = texelFetch(uH, c, 0), S = texelFetch(uS, c, 0);
  if (S.r <= 0.0) { o = H; return; }
  float h = H.r, s = S.r;
  if (uMode < 0.5) {
    // raise : they fuse, a smooth union (never against the stroke's own earlier part)
    float k = abs(H.a - S.a) < 1e-3 ? 0.0 : uFuse;
    float e = k > 0.0 ? pow(max(k - abs(h - s), 0.0), 2.0) / (4.0 * k) : 0.0;
    float top = max(h, s) + e;
    o = s >= h ? vec4(top, S.gba) : vec4(top, H.gba);
  } else if (uMode < 1.5) {
    o = vec4(h + s, S.gba);           // stack : a new layer on top
  } else if (uMode < 2.5) {
    o = vec4(uLevel + s * 0.35, S.gba); // plate : an opaque slab at one level
  } else if (uMode < 3.5) {
    o = vec4(max(0.0, h - s * 1.15), H.gba); // press : pushed down into what is there
  } else {
    o = vec4(h * (1.0 - smoothstep(0.0, 0.004, s)), H.gba); // erase
  }
}`,ic=`${je}
uniform sampler2D uH;
uniform vec2 uFrame;
uniform float uSink, uMelt, uFill;
out vec4 o;
void main() {
  vec2 uv = gl_FragCoord.xy / RENDERSIZE;
  vec2 px = 1.0 / RENDERSIZE;
  vec4 c = textureLod(uH, uv, 0.0);
  vec4 res = c;
  if (uMelt > 0.0) {
    // what is tall runs fastest; down, or out from the zenith on a dome
    vec2 P = uv - 0.5;
    vec2 down = uFill > 0.5 ? normalize(P + 1e-5) : vec2(0.0, -1.0);
    // (the height coming in from uphill, read a pixel's worth ahead)
    vec4 up = textureLod(uH, uv - down * px * 2.0, 0.0);
    float v = clamp(up.r * uMelt * 90.0, 0.0, 1.0);
    res = mix(c, up, v * 0.5);
    // (the material and color are indices : never blended, read at the nearest texel,
    // or two brushes touching melt into a third on the dome's fractional offsets)
    ivec2 upI = clamp(ivec2(floor((uv - down * px * 2.0) * RENDERSIZE)), ivec2(0), ivec2(RENDERSIZE) - 1);
    res.gba = up.r > c.r ? texelFetch(uH, upI, 0).gba : c.gba;
    // and it softens as it runs
    vec4 nb = textureLod(uH, uv + vec2(px.x, 0.0), 0.0) + textureLod(uH, uv - vec2(px.x, 0.0), 0.0)
            + textureLod(uH, uv + vec2(0.0, px.y), 0.0) + textureLod(uH, uv - vec2(0.0, px.y), 0.0);
    res.r = mix(res.r, nb.r * 0.25, min(0.5, uMelt * 2.5));
  }
  res.r *= uSink;
  if (res.r < 0.0004) res.r = 0.0;
  o = res;
}`,oc=`${je}
uniform sampler2D uC, uSide;
uniform vec2 uFrame;
uniform vec3 uGround, uEdgeCol, uPal[6];
uniform vec3 uL;
uniform float uAz, uGroundA, uRelief, uGrain, uDents, uBevel, uEdge, uFilm, uFilmNm, uSheen, uShadow, uSideAmt, uSideUse, uHasSide, uPx, uDrift, uCav, uDisp, uRim;
out vec4 fragColor;
${bn}
float hAt(vec2 uv) { return textureLod(uC, uv, 0.0).r; }
void main() {
  vec2 uv = gl_FragCoord.xy / RENDERSIZE;
  vec2 P = (uv - 0.5) * uFrame;
  vec4 c = textureLod(uC, uv, 0.0);
  float h = c.r;
  vec2 px = uPx / RENDERSIZE;
  // height from the map, the slope in frame heights
  float wx = uFrame.x / RENDERSIZE.x * uPx, wy = uFrame.y / RENDERSIZE.y * uPx;
  vec2 e = px * 1.5;
  float a1 = hAt(uv + vec2(-e.x, -e.y)), a2 = hAt(uv + vec2(0.0, -e.y)), a3 = hAt(uv + vec2(e.x, -e.y));
  float b1 = hAt(uv + vec2(-e.x, 0.0)), b3 = hAt(uv + vec2(e.x, 0.0));
  float c1 = hAt(uv + vec2(-e.x, e.y)), c2 = hAt(uv + vec2(0.0, e.y)), c3 = hAt(uv + vec2(e.x, e.y));
  vec2 slope = vec2((a3 + 2.0 * b3 + c3) - (a1 + 2.0 * b1 + c1), (c1 + 2.0 * c2 + c3) - (a1 + 2.0 * a2 + a3)) / (8.0 * 1.5 * vec2(wx, wy));
  float amp = uRelief * (1.0 + uBevel * 1.4 * (1.0 - smoothstep(0.0, 0.02, h)));
  float M = floor(c.g + 0.5);
  float inRelief = h > 0.00012 ? 1.0 : 0.0;
  // the material's skin : dents the size of a thumb, a grain the size of its print
  float skin = M < 0.5 ? 1.0 : (M > 2.5 && M < 3.5) ? 0.45 : M > 7.5 ? 0.5 : (M > 6.5 || (M > 1.5 && M < 2.5)) ? 0.0 : 0.16;
  if (inRelief > 0.5 && M > 1.5 && M < 2.5) slope *= 1.0 + (og_vnoise(vec2(h * 1100.0, c.a * 3.0)) - 0.5) * (0.12 + 0.9 * uGrain);
  if (inRelief > 0.5 && skin > 0.0) {
    if (uDents > 0.0) {
      vec3 n = og_noised(P * 34.0 + c.a * 7.0);
      slope += n.yz * uDents * skin * 0.05;
    }
    if (uGrain > 0.0) {
      float ridge = sin((og_fbm(P * 26.0 + c.a * 3.0, 2.0)) * 95.0);
      slope += vec2(dFdx(ridge) / max(wx, 1e-6), dFdy(ridge) / max(wy, 1e-6)) * uGrain * skin * 0.0016;
      slope += (vec2(og_vnoise(P * 420.0), og_vnoise(P * 420.0 + 9.0)) - 0.5) * uGrain * skin * 0.32;
    }
  }
  vec3 N = normalize(vec3(-slope * amp, 1.0));
  vec3 L = uL;
  // the shadow it throws : a short walk toward the lamp over the height map
  float shadow = 0.0;
  if (uShadow > 0.0) {
    vec2 d = normalize(L.xy + 1e-5) * 0.0035 / max(uFrame, vec2(1e-3));
    float rise = L.z / max(0.1, length(L.xy)) * 0.0035;
    float o = h + 0.0006;
    for (int i = 1; i <= 7; i++) {
      float fi = float(i);
      float t = hAt(uv + d * fi * (1.0 + fi * 0.35));
      shadow = max(shadow, clamp((t - (o + rise * fi * (1.0 + fi * 0.35))) * 90.0, 0.0, 1.0));
    }
    shadow *= uShadow;
  }
  vec3 sideC = uHasSide > 0.5 ? textureLod(uSide, uv, 0.0).rgb : vec3(0.0);
  vec3 ground = uGround;
  float groundA = uGroundA;
  // through the relief as through glass : the other layer, bent by its slope
  vec3 refl = vec3(0.0);
  float reflAmt = 0.0;
  if (uHasSide > 0.5 && uSideAmt > 0.0) {
    if (uSideUse > 0.5 && uSideUse < 1.5) {
      // reflected in the metal
      vec3 r = reflect(vec3(0.0, 0.0, -1.0), N);
      vec2 ruv = uv + r.xy * 0.34;
      refl = textureLod(uSide, ruv, 0.0).rgb * 1.2;
      reflAmt = uSideAmt;
    }
  }
  vec3 col3;
  float a = groundA;
  ground *= 1.0 - 0.6 * shadow * groundA;
  if (inRelief > 0.5) {
    float idx = clamp(c.b, 0.0, 5.0);
    int i0 = int(floor(idx));
    vec3 alb = uPal[i0];
    float shadeM = M < 0.5 ? 0.0 : M < 1.5 ? 1.0 : M < 2.5 ? 2.0 : M < 3.5 ? 3.0 : M < 4.5 ? 4.0 : M < 5.5 ? 2.0 : M < 6.5 ? 5.0 : M < 7.5 ? 6.0 : 7.0;
    if (M > 2.5 && M < 3.5) {
      // chips : a colored body of recycled plastic, flecks of the whole palette
      vec3 v = og_voronoi(P * 62.0 + c.a * 5.0);
      float pick = fract(v.y * 7.3) * 5.0;
      alb = mix(alb, uPal[int(pick)], step(0.34, fract(v.y * 13.7)));
    }
    if (uHasSide > 0.5 && uSideAmt > 0.0 && uSideUse < 0.5) alb = mix(alb, sideC * 1.1, uSideAmt);
    float nm = uFilmNm + h * 5200.0 + (og_fbm(P * 5.0 + uDrift, 3.0) - 0.5) * 420.0;
    vec3 lit = shadeSurface(shadeM, alb, N, L, uAz, 0.3 + uSheen * 1.2, refl, reflAmt, uFilm, nm, P);
    if (M > 4.5 && M < 5.5) {
      // ribbed : the grooves go dark
      float ao = smoothstep(0.0, 0.012, h);
      lit *= 0.35 + 0.65 * ao;
    }
    lit *= 1.0 - 0.72 * shadow;
    // cavity : where strokes meet and pressed lines run, the creases get less light
    // (the height's Laplacian over the slope's own taps; a valley is positive)
    if (uCav > 0.0) {
      float cur = ((b1 + b3 + a2 + c2) * 0.25 - h) / max(1e-8, 1.5 * wy * 1.5 * wy);
      lit *= 1.0 - uCav * 0.8 * clamp(cur * uRelief * 0.12, 0.0, 1.0);
    }
    if (uEdge > 0.0) {
      // a glow along the edges, where the side falls away
      float rim = pow(1.0 - N.z, 2.0);
      lit += uEdgeCol * rim * uEdge * 1.4;
    }
    // glass : the layer behind, bent, and only the shine of the surface on top
    if (uHasSide > 0.5 && uSideAmt > 0.0 && uSideUse > 1.5) {
      // the color split widest at the rim (DISPERSION), a bright edge there (RIM)
      vec2 bo = N.xy * 0.11;
      vec3 bent = vec3(textureLod(uSide, uv + bo * (1.0 - 0.3 * uDisp), 0.0).r, textureLod(uSide, uv + bo, 0.0).g, textureLod(uSide, uv + bo * (1.0 + 0.35 * uDisp), 0.0).b);
      bent += vec3(0.92, 0.96, 1.0) * pow(1.0 - N.z, 4.0) * uRim * 0.9;
      vec3 V = vec3(0.0, 0.0, 1.0);
      float fr = pow(1.0 - N.z, 3.0);
      vec3 glassC = bent * (0.86 + 0.2 * N.z) + roomAt(reflect(-V, N), uAz, P, N.z, 0.05) * (0.1 + 0.7 * fr);
      lit = mix(lit, glassC, uSideAmt);
    }
    // a soft edge where the relief meets the ground
    float cov = smoothstep(0.00012, 0.0008, h);
    col3 = mix(ground, lit, cov);
    a = mix(groundA, 1.0, cov);
  } else {
    col3 = ground;
    if (uHasSide > 0.5 && uSideAmt > 0.0 && uSideUse > 1.5) {
      // the glass's ground is the layer itself
      col3 = mix(col3, sideC * (1.0 - 0.5 * shadow), uSideAmt);
      a = mix(a, 1.0, uSideAmt);
    }
  }
  fragColor = vec4(a > 0.001 ? col3 : vec3(0.0), a);
}`,sc=`#version 300 es
precision highp float;
uniform sampler2D uTex;
in vec2 vUV;
out vec4 o;
void main() { o = texture(uTex, vUV); }`,Re=96,kn=class{constructor(e,r,t){this.w=r;this.h=t;let n=this.g=new Ue(e,"relief");this.stampP=n.prog(rc,tc),this.combP=n.prog(nc),this.lifeP=n.prog(ic),this.showP=n.prog(oc),this.copyP=n.prog(sc,xr),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.buf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.buf),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW);let i=Nn*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,i,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,i,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,i,32),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}g;stampP;combP;lifeP;showP;copyP;H=null;S=null;C=null;depth=null;hi=0;vao;buf;inst=new Float32Array(_n*Nn);nInst=0;sDirty=!1;clock=new Be;acc=0;inputs={};side=null;blankTex=null;clearE=new Ee;dropE=new Ee;frame=[1,1];az=0;pointers=new Map;walkers=[];things=new Map;player=new Jt;read=null;cur=new Uint8Array(Re*Re);prev=new Uint8Array(Re*Re);rgba=new Uint8Array(Re*Re*4);haveGrid=!1;lastGridAt=0;strokes=0;seedN=Math.random()*40;prevT=0;bakeIn=0;drift=0;rngS=Math.floor(Math.random()*2147483646)+1;applied=[];pendingOps=null;rawOps=void 0;logN=0;fuseBase=0;curMode=0;cleared=!1;compass=[];compassC=[];rand(){return this.rngS=this.rngS*16807%2147483647,(this.rngS-1)/2147483646}update(e){this.inputs={...e},this.clearE.fired(x(e,"clear",0))&&(this.cleared=!0),this.dropE.fired(x(e,"stroke",0))&&(this.newWalkerNow=!0)}setInput(e,r){this.inputs[e]=r,typeof r=="number"&&(e==="clear"&&this.clearE.fired(r)&&(this.cleared=!0),e==="stroke"&&this.dropE.fired(r)&&(this.newWalkerNow=!0))}newWalkerNow=!1;dropsLanded=!1;flowT=0;fineFill=da;feed(e,r){this.side=r}handOps(e){e!==this.rawOps&&(this.rawOps=e,this.pendingOps=e??[])}brushOf(){return Math.max(0,Math.min(ma.length-1,Math.round(x(this.inputs,"brush",1))))}colorIndex(){let e=Math.round(x(this.inputs,"colorPick",1));return e>=1&&e<=5?e-1:Math.floor(this.rand()*5)}baseSize(){return .005+.13*Math.pow(Math.max(0,Math.min(1,x(this.inputs,"size",.45))),1.5)}beginStroke(e,r,t,n,i=1){this.strokes++;let a=this.brushOf();this.seedN=(this.seedN+.61803)%40;let s={x:e,y:r,along:0,acc:0,seed:this.seedN,mat:a,color:this.colorIndex(),size:this.baseSize()*i,r:0,started:!1,log:t?[]:null,commit:n,sinceDrop:0,cx:e,cy:r,n:0};if(s.r=s.size,s.log){let u=this.inputs;s.log.push(a,s.color,Math.round(x(u,"mode",0)),s.size,s.seed),s.log.push(x(u,"mirror",0),x(u,"fold",6),x(u,"chaos",.15),x(u,"convex",.7),x(u,"rough",.1),x(u,"ribs",4),x(u,"dash",0),x(u,"broken",0),x(u,"fuse",.5)),s.log.push(e,r)}return this.emit(s,e,r,e,r,s.r,s.r),s}moveStroke(e,r,t){e.log&&e.log.push(r,t);let n=(e.cx+r)*.5,i=(e.cy+t)*.5;if(e.n===0)this.segTo(e,n,i);else{let a=e.x,s=e.y,u=e.cx,l=e.cy,h=u-a,c=l-s,f=n-u,p=i-l,m=Math.hypot(h,c)+Math.hypot(f,p),g=Math.abs(Math.atan2(h*p-c*f,h*f+c*p)),v=Math.floor((_n-this.nInst)/(this.copies()*2)),y=x(this.inputs,"chaos",.15)>0||e.mat===6?Math.max(.4/this.h,e.size*.008):Math.max(.002,e.size*.4),w=this.copies()*Math.pow(2*e.size*this.h,2),T=Math.max(1,Math.min(160,v,Math.floor(this.fineFill/w),Math.max(Math.ceil(m/y),Math.ceil(g/.012))));this.fineFill-=T*w;for(let _=1;_<=T;_++){let U=_/T,V=(1-U)*(1-U),O=2*(1-U)*U,F=U*U;this.segTo(e,V*a+O*u+F*n,V*s+O*l+F*i)}}e.cx=r,e.cy=t,e.n++}segTo(e,r,t){let n=r-e.x,i=t-e.y,a=Math.hypot(n,i);if(a<=0)return;let s=Math.max(0,Math.min(1,x(this.inputs,"chaos",.15)));if(e.mat===4){e.sinceDrop+=a;let m=e.size*.8,g=m-(e.sinceDrop-a);for(;e.sinceDrop>=m;){let v=Math.min(1,g/a),b=e.size*(.65+.7*this.rand()*(.3+s));this.seedN=(this.seedN+.61803)%40,e.seed=this.seedN,this.emit(e,e.x+n*v,e.y+i*v,e.x+n*v,e.y+i*v,b,b),this.dropsLanded=!0,e.sinceDrop-=m,g+=m}e.x=r,e.y=t,e.along+=a;return}let u=e.along*18+e.seed,l=(e.along+a)*18+e.seed,h=m=>1+s*.55*(Math.sin(m)*.6+Math.sin(m*2.3+1.1)*.4),c=e.size*h(u),f=e.size*h(l);if(e.mat===6){let m=g=>.55+.45*Math.min(1,g/(e.size*7));c*=m(e.along),f*=m(e.along+a)}let p=s*e.size*.125;this.emit(e,e.x+p*Math.sin(u*.7),e.y+p*Math.cos(u*.9),r+p*Math.sin(l*.7),t+p*Math.cos(l*.9),c,f),e.x=r,e.y=t,e.along+=a}endStroke(e){if(e.n>0&&this.segTo(e,e.cx,e.cy),e.log&&e.commit){this.logN++;let r={k:"stroke",id:this.logN,ev:e.log};e.commit(r)}this.bakeIn=0}copies(){let e=Math.round(x(this.inputs,"mirror",0));return e===1||e===2?2:e===3?4:e===4?Math.max(2,Math.min(32,Math.round(x(this.inputs,"fold",6)))):1}emit(e,r,t,n,i,a,s){let u=(h,c,f,p)=>{if(this.nInst>=_n)return;let m=this.nInst*Nn,g=this.inst;g[m]=h,g[m+1]=c,g[m+2]=f,g[m+3]=p,g[m+4]=a,g[m+5]=s,g[m+6]=e.along,g[m+7]=e.along+Math.hypot(n-r,i-t),g[m+8]=e.seed,g[m+9]=e.mat*16+e.color,this.nInst++};u(r,t,n,i);let l=Math.round(x(this.inputs,"mirror",0));if((l===1||l===3)&&u(-r,t,-n,i),(l===2||l===3)&&u(r,-t,n,-i),l===3&&u(-r,-t,-n,-i),l===4){let h=Math.max(2,Math.min(32,Math.round(x(this.inputs,"fold",6))));for(let c=1;c<h;c++){let f=c/h*Math.PI*2,p=Math.cos(f),m=Math.sin(f),[g,v]=this.turn(r,t,p,m),[b,y]=this.turn(n,i,p,m);u(g,v,b,y)}}this.sDirty=!0}turn(e,r,t,n){if(Te()<=0)return[t*e-n*r,n*e+t*r];let i=Math.max(-1,Math.min(1,e*2)),a=Math.max(-1,Math.min(1,r*2)),s=i*Math.sqrt(1-.5*a*a),u=a*Math.sqrt(1-.5*i*i),l=t*s-n*u,h=n*s+t*u,c=l*l,f=h*h,p=2*Math.SQRT2,m=.5*Math.sqrt(Math.max(0,2+c-f+p*l))-.5*Math.sqrt(Math.max(0,2+c-f-p*l)),g=.5*Math.sqrt(Math.max(0,2-c+f+p*h))-.5*Math.sqrt(Math.max(0,2-c+f-p*h));return[Math.max(-1,Math.min(1,m))*.5,Math.max(-1,Math.min(1,g))*.5]}pointer(e){let r=(e.u-.5)*this.frame[0],t=(e.v-.5)*this.frame[1];if(e.phase==="down"){let n=this.beginStroke(r,t,!!e.commit,e.commit);this.pointers.set(e.pid,n)}else if(e.phase==="move"){let n=this.pointers.get(e.pid);n&&this.moveStroke(n,r,t)}else{let n=this.pointers.get(e.pid);n&&(this.endStroke(n),this.pointers.delete(e.pid))}}pointerHint(){return`drag : draw in ${ma[this.brushOf()]}`}status(){return`${this.strokes} stroke${this.strokes===1?"":"s"}`}event(e){e==="clear"?this.cleared=!0:e==="stroke"&&(this.newWalkerNow=!0)}spawn(){let e=this.frame[0]/2,r=this.frame[1]/2;return{x:(this.rand()*1.7-.85)*e,y:(this.rand()*1.7-.85)*r,a:this.rand()*6.283,left:.5+this.rand()*1.2,stroke:null,vary:this.rand()*40,t:0}}wander(e,r,t){let n=this.frame[0]/2,i=this.frame[1]/2;for(let a of this.walkers){a.stroke||(a.stroke=this.beginStroke(a.x,a.y,!1)),a.vary+=e,a.a+=(Math.sin(a.vary*1.3)+Math.sin(a.vary*.57+1.7))*t*e*3;let s=a.x+Math.cos(a.a)*r*e,u=a.y+Math.sin(a.a)*r*e;(Math.abs(s)>n*.97||Math.abs(u)>i*.97)&&(a.a+=e*6),a.x=Math.max(-n,Math.min(n,s)),a.y=Math.max(-i,Math.min(i,u)),this.moveStroke(a.stroke,a.x,a.y),a.left-=e*(r/Math.max(.05,.22+.9*x(this.inputs,"length",.55))),a.left<=0&&(this.endStroke(a.stroke),a.stroke=null,Object.assign(a,this.spawn()))}}nextPrim(){let e=this.frame[1]/2;(!this.compassC.length||this.compass.length>14)&&(this.compassC=[[0,0]],this.compass=[]);let r=this.compassC[Math.floor(this.rand()*this.compassC.length)],t=e*(.28+.1*Math.floor(this.rand()*4)),n;if(this.rand()<.78){let i=this.rand()*6.283;n={kind:"arc",cx:r[0],cy:r[1],r:t,a0:i,a1:i+6.283*(this.rand()<.65?1:.5),bx:0,by:0,len:0};for(let a=0;a<6;a++){let s=a/6*6.283+i,u=[r[0]+Math.cos(s)*t,r[1]+Math.sin(s)*t];Math.abs(u[0])<this.frame[0]*.45&&Math.abs(u[1])<e*.9&&this.compassC.length<40&&this.compassC.push(u)}}else{let i=this.compassC[Math.floor(this.rand()*this.compassC.length)],a=Math.hypot(i[0]-r[0],i[1]-r[1]);n={kind:"line",cx:r[0],cy:r[1],r:0,a0:0,a1:0,bx:i[0],by:i[1],len:a>.02?a:t}}return this.compass.push(n),n}compassStep(e,r){for(let t of this.walkers){t.prim||(t.prim=this.nextPrim(),t.t=0);let n=t.prim,i=n.kind==="arc"?Math.abs(n.a1-n.a0)*n.r:Math.max(n.len,.02);t.t=Math.min(1,t.t+e*r/Math.max(.02,i));let a=l=>n.kind==="arc"?[n.cx+Math.cos(n.a0+(n.a1-n.a0)*l)*n.r,n.cy+Math.sin(n.a0+(n.a1-n.a0)*l)*n.r]:[n.cx+(n.bx-n.cx)*l,n.cy+(n.by-n.cy)*l],[s,u]=a(t.t);if(!t.stroke){let[l,h]=a(0);t.stroke=this.beginStroke(l,h,!1)}this.moveStroke(t.stroke,s,u),t.t>=1&&(this.endStroke(t.stroke),t.stroke=null,t.prim=void 0)}}readSide(e){let r=this.g,t=r.gl;if(!this.side)return!1;this.read||(this.read=new Lt(t));let n=this.read.takeLatest();if(n){this.prev.set(this.cur);for(let i=0;i<Re;i++){let a=(Re-1-i)*Re*4,s=i*Re;for(let u=0;u<Re;u++){let l=a+u*4;this.cur[s+u]=n.grid[l]*77+n.grid[l+1]*150+n.grid[l+2]*29>>8}}this.rgba.set(n.grid),this.haveGrid||this.prev.set(this.cur),this.haveGrid=!0}return e-this.lastGridAt>30&&(this.lastGridAt=e,this.read.kick(Re,Re,this.side,this.copyP.p,this.copyP.u("uTex"),r.vao,!1)),!!n}thingsStep(e,r){if(!this.readSide(r))return;let t={...Fn(),on:!0,sens:Math.max(0,Math.min(1,x(this.inputs,"sens",.8))),grid:"free",voices:"poly",slide:!1},n=new Float32Array([110,220,440,880]);this.player.step({cur:this.cur,prev:this.prev,rgba:this.rgba,fresh:!1,dt:Math.max(e,1/60),nowMs:r,cfg:t,table:n,aspect:this.frame[0]/this.frame[1],radial:(a,s)=>Math.hypot(a-.5,s-.5)*2,beats:0,bpm:120,bar:4,mod:()=>{}});let i=new Set;for(let a of this.player.playingThings("height",(s,u)=>Math.hypot(s-.5,u-.5)*2)){i.add(a.id);let s=(a.x-.5)*this.frame[0],u=(.5-a.y)*this.frame[1],l=this.things.get(a.id);l?this.moveStroke(l,s,u):this.things.set(a.id,this.beginStroke(s,u,!1))}for(let[a,s]of this.things)i.has(a)||(this.endStroke(s),this.things.delete(a))}outlineStep(e,r,t){if(this.readSide(t),!this.haveGrid)return;let n=(s,u)=>{let l=Math.max(0,Math.min(Re-1,Math.round((s/this.frame[0]+.5)*(Re-1)))),h=Math.max(0,Math.min(Re-1,Math.round((.5-u/this.frame[1])*(Re-1))));return this.cur[h*Re+l]},i=this.frame[1]/Re*1.5,a=(s,u)=>[n(s+i,u)-n(s-i,u),n(s,u+i)-n(s,u-i)];for(let s of this.walkers){let[u,l]=a(s.x,s.y),h=Math.hypot(u,l);if(h<24||s.left<=0){s.stroke&&(this.endStroke(s.stroke),s.stroke=null);for(let p=0;p<24;p++){let m=(this.rand()-.5)*this.frame[0],g=(this.rand()-.5)*this.frame[1],[v,b]=a(m,g);if(Math.hypot(v,b)>40){s.x=m,s.y=g,u=v,l=b,h=Math.hypot(v,b);break}}if(s.left=.8+this.rand()*1.5,s.a=this.rand()<.5?1:-1,h<24)continue}let c=-l/h*s.a,f=u/h*s.a;s.x+=c*r*e,s.y+=f*r*e,s.stroke||(s.stroke=this.beginStroke(s.x,s.y,!1)),this.moveStroke(s.stroke,s.x,s.y),s.left-=e}}blank(){let e=this.g.gl;if(this.blankTex)return this.blankTex;let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindTexture(e.TEXTURE_2D,null),this.blankTex=r,r}ensure(){let e=this.g,r=e.gl;if(this.H)return;let t=!!r.getExtension("OES_texture_float_linear"),n=()=>e.target(this.w,this.h,t?{linear:!0}:{half:"rgba",linear:!0});this.H=[n(),n()],this.S=n(),this.C=n(),this.depth=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,this.depth),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,this.w,this.h),r.bindRenderbuffer(r.RENDERBUFFER,null),r.bindFramebuffer(r.FRAMEBUFFER,this.S.fbo),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,this.depth),r.clearDepth(1),r.clear(r.DEPTH_BUFFER_BIT),r.bindFramebuffer(r.FRAMEBUFFER,null)}clearAll(){let e=this.g.gl;e.clearColor(0,0,0,0);for(let r of[...this.H,this.C])e.bindFramebuffer(e.FRAMEBUFFER,r.fbo),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,this.S.fbo),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sDirty=!1,this.nInst=0,this.strokes=0}flushStamps(){if(!this.nInst)return;let e=this.g,r=e.gl,t=this.S;r.bindFramebuffer(r.FRAMEBUFFER,t.fbo),r.viewport(0,0,this.w,this.h),r.enable(r.DEPTH_TEST),r.depthFunc(r.LESS),r.depthMask(!0),r.disable(r.BLEND);let n=this.inputs;this.stampP.use().f2("uFrame",this.frame[0],this.frame[1]).f2("RENDERSIZE",this.w,this.h).f1("uConvex",Math.max(0,Math.min(1,x(n,"convex",.7)))).f1("uRough",Math.max(0,Math.min(1,x(n,"rough",.1)))).f1("uRibs",Math.max(1,Math.min(8,Math.round(x(n,"ribs",4))))).f1("uDash",Math.max(0,Math.min(1,x(n,"dash",0)))).f1("uBroken",Math.max(0,Math.min(1,x(n,"broken",0)))).f1("uPx",1/this.h),r.bindVertexArray(this.vao),r.bindBuffer(r.ARRAY_BUFFER,this.buf),r.bufferSubData(r.ARRAY_BUFFER,0,this.inst.subarray(0,this.nInst*Nn)),r.bindBuffer(r.ARRAY_BUFFER,null),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,this.nInst),r.bindVertexArray(null),r.disable(r.DEPTH_TEST),this.nInst=0}combine(e){let r=this.g,t=(this.fuseBase||this.baseSize())*(.08+1.3*Math.pow(Math.max(0,Math.min(1,x(this.inputs,"fuse",.5))),1.5));this.combP.use().i1("uH",0).i1("uS",1).f2("RENDERSIZE",this.w,this.h).f1("uMode",this.curMode).f1("uFuse",t).f1("uLevel",.018),r.bind(0,this.H[this.hi].tex),r.bind(1,this.S.tex),r.draw(e.fbo,this.w,this.h),r.bind(1,null)}bake(){let e=this.g.gl;this.sDirty&&(this.combine(this.H[1-this.hi]),this.hi=1-this.hi,e.bindFramebuffer(e.FRAMEBUFFER,this.S.fbo),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sDirty=!1)}replay(e){let r=this.applied,t=e.length>=r.length&&r.every((u,l)=>e[l]===u);this.applied=e;let n=e.length===0&&this.rawOps!==void 0;if(!n&&t&&(e.length===0||e.length-r.length<=1)&&this.logN>=e.length)return;if(!n&&e.length&&r.length){let u=r.indexOf(e[0]),l=u>0?r.length-u:0;if(u>0&&e.length-l<=1&&r.slice(u).every((h,c)=>e[c]===h)&&e[e.length-1].id<=this.logN)return}n&&(this.walkers.length=0,this.things.clear()),this.clearAll(),this.logN=e.length?Math.max(...e.map(u=>u.id)):0;let i=this.inputs,a=this.curMode;this.fineFill=1/0;let s=14;for(let u of e){if(u.k!=="stroke"||u.ev.length<s+2)continue;let l=u.ev,[h,c,f,p,m]=l;this.curMode=f,this.fuseBase=p,this.inputs={...i,mirror:l[5],fold:l[6],chaos:l[7],convex:l[8],rough:l[9],ribs:l[10],dash:l[11],broken:l[12],fuse:l[13]};let g=l[s],v=l[s+1],b={x:g,y:v,along:0,acc:0,seed:m,mat:h,color:c,size:p,r:p,started:!0,log:null,sinceDrop:0,cx:g,cy:v,n:0};this.emit(b,b.x,b.y,b.x,b.y,p,p);for(let y=s+2;y+1<l.length;y+=2)this.nInst>_n-2048&&this.flushStamps(),this.moveStroke(b,l[y],l[y+1]),this.dropsLanded&&(this.dropsLanded=!1,this.flushStamps(),this.bake());b.n>0&&this.segTo(b,b.cx,b.cy),this.flushStamps(),this.bake(),this.strokes++}this.inputs=i,this.curMode=a,this.fuseBase=0}render(e,r){let t=this.g,n=t.gl;if(!t.ok){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}let i=this.inputs,a=Te()>0,s=a?1:this.w/Math.max(1,this.h);this.frame=[s,1];let u=!this.H;this.ensure(),u&&this.clearAll();let l=this.clock.tick(r);this.fineFill=da;let h=performance.now();if(this.pendingOps){let W=this.pendingOps;this.pendingOps=null,this.replay(W)}if(this.cleared){this.cleared=!1,this.clearAll();for(let W of this.walkers)W.stroke=null,W.prim=void 0;this.things.clear()}let c=Math.max(0,Math.min(4,Math.round(x(i,"mode",0))));c!==this.curMode&&(this.flushStamps(),this.bake(),this.curMode=c);let f=Math.round(x(i,"draw",1)),p=Math.max(0,x(i,"rate",.8)),m=.05+1.1*Math.pow(Math.max(0,Math.min(1,x(i,"speed",.4))),1.5),g=f===0?0:Math.max(p>0?1:0,Math.min(8,Math.round(p*3)));for(;this.walkers.length<g;)this.walkers.push(this.spawn());for(;this.walkers.length>g;){let W=this.walkers.pop();W.stroke&&this.endStroke(W.stroke)}if(l>0&&(f===1?this.wander(l,m,Math.max(0,Math.min(1,x(i,"curve",.45)))):f===2?this.compassStep(l,m):f===3?this.thingsStep(l,h):f===4&&this.outlineStep(l,m,h)),this.newWalkerNow){this.newWalkerNow=!1;let W=this.spawn(),j=this.beginStroke(W.x,W.y,!1);for(let C=1;C<=16;C++)W.a+=(this.rand()-.5)*.9,W.x+=Math.cos(W.a)*.03,W.y+=Math.sin(W.a)*.03,this.moveStroke(j,W.x,W.y);this.endStroke(j)}let v=Math.max(0,Math.min(1,x(i,"audio",0)));if(v>0){let W=de.feature("transient"),j=de.feature("level");if(W>.5&&this.prevT<=.5&&this.rand()<v){let C=this.spawn(),Q=this.beginStroke(C.x,C.y,!1,void 0,.7+2.2*j),oe=4+Math.floor(this.rand()*10);for(let he=1;he<=oe;he++)C.a+=(this.rand()-.5)*.8,C.x+=Math.cos(C.a)*.018,C.y+=Math.sin(C.a)*.018,this.moveStroke(Q,C.x,C.y);this.endStroke(Q)}this.prevT=W}this.flushStamps(),this.dropsLanded&&(this.dropsLanded=!1,this.bake()),this.bakeIn-=l;let b=this.pointers.size+this.walkers.filter(W=>W.stroke).length+this.things.size;this.sDirty&&(b===0||this.bakeIn<=0)&&(this.bake(),this.bakeIn=1.2),this.acc=Math.min(this.acc+l,Pn*2);let y=Math.max(0,Math.min(1,x(i,"sink",.1))),S=Math.max(0,Math.min(1,x(i,"melt",0)));for(;this.acc>=Pn;){if(this.acc-=Pn,y<=0&&S<=0)continue;let W=60*Math.pow(1/30,y),j=y>0?Math.pow(.5,Pn/W):1;this.lifeP.use().i1("uH",0).f2("RENDERSIZE",this.w,this.h).f2("uFrame",this.frame[0],this.frame[1]).f1("uSink",j).f1("uMelt",S*S*.5).f1("uFill",a?1:0),t.bind(0,this.H[this.hi].tex),t.draw(this.H[1-this.hi].fbo,this.w,this.h),this.hi=1-this.hi}let w=this.H[this.hi];this.sDirty&&(this.combine(this.C),w=this.C);let T=x(i,"orbit",.1);this.az=(this.az+T*1.2*l)%(Math.PI*2);let _=x(i,"lightAngle",2.36)+this.az,U=Math.max(0,Math.min(1,x(i,"lightHeight",.5)));if(Math.round(x(i,"follow",0))===1&&Rn.on){let W=Rn.x-.5,j=Rn.y-.5;_=Math.atan2(j,W),U=Math.max(.08,1-Math.min(1,Math.hypot(W,j)*1.9))}let V=.15+1.1*U,O=Math.hypot(1,V),F=[],R=[[.78,.8,.84],[.85,.32,.18],[.16,.34,.72],[.92,.72,.2],[.08,.08,.1]];for(let W=0;W<5;W++)F.push(...ce(i,`color${W+1}`,R[W]));F.push(...ce(i,"color1",R[0]));let[P,E,I]=ce(i,"ground",[.035,.035,.04]),[G,B,q]=ce(i,"edgeColor",[1,.72,.42]),re=Math.max(0,Math.min(1,x(i,"side",0)));this.drift=(this.drift+l*.012)%512,this.flowT=(this.flowT+Math.max(-1,Math.min(1,x(i,"flowSpeed",.3)))*.8*l+8192)%8192;let Z=this.showP;Z.use().i1("uC",0).i1("uSide",1).f2("RENDERSIZE",this.w,this.h).f2("uFrame",this.frame[0],this.frame[1]).f3("uGround",P,E,I).f3("uEdgeCol",G,B,q).f3("uL",Math.cos(_)/O,Math.sin(_)/O,V/O).f1("uAz",_).f1("uGroundA",Math.max(0,Math.min(1,x(i,"groundOp",1)))).f1("uRelief",.25+1.5*Math.max(0,Math.min(1,x(i,"relief",.5)))).f1("uGrain",Math.max(0,Math.min(1,x(i,"grain",.15)))).f1("uDents",Math.max(0,Math.min(1,x(i,"dents",.15)))).f1("uBevel",Math.max(0,Math.min(1,x(i,"bevel",.3)))).f1("uEdge",Math.max(0,Math.min(1,x(i,"edge",0)))).f1("uFilm",Math.max(0,Math.min(1,x(i,"film",0)))).f1("uFilmNm",80+900*Math.max(0,Math.min(1,x(i,"filmThick",.3)))).f1("uSheen",Math.max(0,Math.min(1,x(i,"gloss",.6)))).f1("uShadow",Math.max(0,Math.min(1,x(i,"shadow",.6)))).f1("uSideAmt",re).f1("uSideUse",Math.round(x(i,"sideUse",0))).f1("uHasSide",this.side?1:0).f1("uPx",Math.max(1,this.h/1080)).f1("uDrift",this.drift).f1("uFlow",Math.max(0,Math.min(1,x(i,"flow",0)))).f1("uFlowT",this.flowT).f1("uBands",Math.max(.5,Math.min(16,x(i,"bands",3)))).f1("uSplit",Math.max(0,Math.min(1,x(i,"split",.35)))).f1("uRipple",Math.max(0,Math.min(1,x(i,"ripple",.3)))).f1("uFoilSat",Math.max(0,Math.min(1,x(i,"rainbow",.25)))).f1("uFoilScale",Math.max(20,Math.min(400,x(i,"flakes",220)))).f1("uFoilGlint",Math.max(0,Math.min(1,x(i,"glint",.5)))).f1("uCav",Math.max(0,Math.min(1,x(i,"cavity",0)))).f1("uDisp",Math.max(0,Math.min(1,x(i,"dispersion",0)))).f1("uRim",Math.max(0,Math.min(1,x(i,"rim",0)))),n.uniform3fv(Z.u("uPal"),new Float32Array(F)),t.bind(0,w.tex),t.bind(1,this.side??this.blank()),t.draw(e,this.w,this.h),t.done(2)}dispose(){let e=this.g,r=e.gl;for(let t of[...this.H??[],this.S,this.C])e.freeTarget(t);this.H=null,this.S=null,this.C=null,this.depth&&r.deleteRenderbuffer(this.depth),this.depth=null,this.blankTex&&r.deleteTexture(this.blankTex),this.blankTex=null,this.read?.dispose(),this.read=null,r.bindVertexArray(this.vao),r.deleteBuffer(this.buf),r.bindVertexArray(null),r.deleteVertexArray(this.vao),e.dispose()}};var $e=1/60,Fr=8,ga=4,va=15e5,ac=`
uniform vec2 uAspect;
uniform float uFlow, uWhorl, uScale, uLean, uFill, uSeedA, uSeedB, uPart, uDrift;
vec2 restDir(vec2 uv, float seed) {
  vec2 P = (uv - 0.5) * uAspect;
  vec2 q = P * uScale + vec2(seed, seed * 0.7);
  float a = uFlow;
  // the flow bends a little everywhere, and turns right round at the whorls
  float bend = og_fbm(q * 1.3 + uDrift, 3.0) - 0.5;
  float swirl = og_fbm(q * 2.7 + 17.0 - uDrift * 0.6, 2.0) - 0.5;
  a += bend * 1.6 + swirl * uWhorl * 9.0;
  vec2 d = vec2(cos(a), sin(a));
  // under full-dome fill the hair grows out from a crown at the zenith
  if (uFill > 0.5) {
    float r = length(P);
    vec2 o = r > 1e-4 ? P / r : vec2(1.0, 0.0);
    float t = atan(o.y, o.x) + bend * 1.6 + swirl * uWhorl * 5.0;
    d = normalize(mix(vec2(cos(t), sin(t)), d, 0.15));
  }
  return d;
}
vec2 rest(vec2 uv) {
  vec2 d = uPart >= 1.0 ? restDir(uv, uSeedB) : normalize(mix(restDir(uv, uSeedA), restDir(uv, uSeedB), uPart) + 1e-5);
  // (the crown itself stands straight up : leaning away all round it would bare the skin)
  float crown = uFill > 0.5 ? smoothstep(0.0, 0.16, length((uv - 0.5) * uAspect)) : 1.0;
  return d * uLean * crown;
}`,uc=`${je}
uniform sampler2D uNap;
uniform float uHeal, uInit, uStrength, uBrush;
uniform int uSegN;
uniform vec4 uSeg[${Fr}];  // from x, y; to x, y (frame heights, 0 the middle)
uniform float uPoke[${Fr}]; // 1 : a click : the coat parts round the point
${ac}
out vec4 o;
void main() {
  vec2 uv = gl_FragCoord.xy / RENDERSIZE;
  vec2 target = rest(uv);
  vec2 n = uInit > 0.5 ? target : textureLod(uNap, uv, 0.0).xy;
  // it heals, the way it was combed fading back to how it grows
  n = mix(n, target, uHeal);
  vec2 P = (uv - 0.5) * uAspect;
  for (int i = 0; i < uSegN; i++) {
    vec2 a = uSeg[i].xy, ab = uSeg[i].zw - a;
    float ll = dot(ab, ab);
    vec2 cp = a + ab * (ll > 0.0 ? clamp(dot(P - a, ab) / ll, 0.0, 1.0) : 0.0);
    float d = length(P - cp) / uBrush;
    float f = smoothstep(1.0, 0.25, d);
    if (f <= 0.0) continue;
    vec2 dir = uPoke[i] > 0.5 ? (P - cp) / max(length(P - cp), 1e-4) : ab / max(sqrt(ll), 1e-5);
    // laid flat the way the comb went, firmest under its middle
    n = mix(n, dir * 0.96, f * uStrength);
  }
  o = vec4(n, 0.0, 1.0);
}`,lc=`${je}
uniform sampler2D uNap, uLean_;
uniform vec2 uGrid, uWindDir;
uniform float uWind, uGust, uFront, uT, uK, uC, uInitL;
uniform vec2 uAspect;
out vec4 o;
void main() {
  vec2 uv = gl_FragCoord.xy / RENDERSIZE;
  vec2 P = (uv - 0.5) * uAspect;
  vec2 nap = textureLod(uNap, uv, 0.0).xy;
  if (uInitL > 0.5) { o = vec4(nap, 0.0, 0.0); return; }
  vec4 s = textureLod(uLean_, uv, 0.0);
  // the wind : a slow restless breath, and gusts passing as fronts across the coat
  float breath = (og_fbm(P * 1.7 + vec2(uT * 0.21, -uT * 0.13), 2.0) - 0.5) * uWind * 1.6;
  float along = dot(P, uWindDir);
  float front = sin(along * 7.0 - uFront) * 0.5 + 0.5;
  front *= front;
  float patchy = og_fbm(P * 2.3 + vec2(-uT * 0.17, uT * 0.11) + 5.0, 2.0);
  vec2 wind = uWindDir * (breath + uGust * front * patchy * 2.2) + vec2(-uWindDir.y, uWindDir.x) * breath * 0.6;
  // a damped spring toward the nap; the neighbors pull a little, so a ripple travels
  vec2 e = 1.0 / uGrid;
  vec2 lap = textureLod(uLean_, uv + vec2(e.x, 0.0), 0.0).xy + textureLod(uLean_, uv - vec2(e.x, 0.0), 0.0).xy
           + textureLod(uLean_, uv + vec2(0.0, e.y), 0.0).xy + textureLod(uLean_, uv - vec2(0.0, e.y), 0.0).xy - 4.0 * s.xy;
  vec2 acc = (nap + wind - s.xy) * uK - s.zw * uC + lap * 18.0;
  vec2 v = s.zw + acc * ${$e};
  vec2 x = s.xy + v * ${$e};
  float l = length(x);
  if (l > 0.98) { x *= 0.98 / l; v *= 0.5; }
  o = vec4(x, v);
}`,hc=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uLean_, uSide;
uniform ivec2 uCells;
uniform vec2 uAspect;
uniform float uLen, uWidth, uClump, uCurl, uWild, uPx, uSideAmt, uSideUse, uHasSide, uPat, uPatScale;
uniform vec3 uTip, uRoot, uPatCol;
out float vT;
out vec3 vTan;
flat out vec3 vTipC;
flat out vec3 vRootC;
// third-party: Hash without Sine
float hash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash2(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
// the coat's markings, by the root's place
float marking(vec2 P) {
  if (uPat < 0.5) return 0.0;
  vec2 q = P * uPatScale + 3.7;
  float wob = vnoise(q * 1.7) * 0.6;
  if (uPat < 1.5) {
    // spots : rosettes, a dark ring round each cell's middle
    vec2 g = floor(q), f = fract(q);
    float best = 9.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 c = vec2(float(x), float(y));
      vec2 o = hash2(g + c);
      best = min(best, length(c + o - f));
    }
    best += (wob - 0.3) * 0.25;
    return smoothstep(0.42, 0.34, best) * smoothstep(0.12, 0.2, best);
  }
  if (uPat < 2.5) {
    // stripes : bands across the flow, broken and wandering
    float s = sin((q.y + wob * 1.4 + vnoise(q * 0.5) * 2.0) * 6.2832 * 0.8);
    return smoothstep(0.35, 0.65, s);
  }
  // patches : big soft-edged islands
  return smoothstep(0.5, 0.56, vnoise(q * 0.8) * 0.7 + vnoise(q * 1.9) * 0.3);
}
void main() {
  int id = gl_InstanceID;
  ivec2 cell = ivec2(id % uCells.x, id / uCells.x);
  vec2 c = vec2(cell);
  vec2 h = hash2(c * 1.37 + 0.5);
  vec2 h2 = hash2(c.yx * 0.73 + 7.1);
  // the root : a jittered grid over the frame, a little past its edges
  vec2 root = ((c + h) / vec2(uCells)) * 1.08 - 0.04;
  vec2 P0 = (root - 0.5) * uAspect;
  vec4 s = textureLod(uLean_, root, 0.0);
  vec2 lean = s.xy;
  // each hair strays from the nap; a clump's hairs lean to its middle at the tips
  lean += (h2 - 0.5) * uWild;
  float L = length(lean);
  if (L > 0.98) { lean *= 0.98 / L; L = 0.98; }
  float len = uLen * (0.7 + 0.6 * h.x);
  vec3 tipC = uTip, rootC = uRoot;
  float sideL = 1.0;
  if (uHasSide > 0.5 && uSideAmt > 0.0) {
    vec3 sc = textureLod(uSide, root, 0.0).rgb;
    float lum = dot(sc, vec3(0.3, 0.59, 0.11));
    if (uSideUse < 0.5 || uSideUse > 1.5) { tipC = mix(tipC, sc, uSideAmt); rootC = mix(rootC, sc * 0.4, uSideAmt); }
    if (uSideUse > 0.5) sideL = mix(1.0, smoothstep(0.05, 0.5, lum), uSideAmt);
  }
  len *= sideL;
  float mk = marking(P0);
  if (mk > 0.0) { tipC = mix(tipC, uPatCol, mk); rootC = mix(rootC, uPatCol * 0.6, mk); }
  // a hair's own shade
  float shade = 0.82 + 0.36 * h2.x;
  vTipC = tipC * shade;
  vRootC = rootC * shade;
  // no hair at all where a sidechain grows none (not a stub of one)
  vT = 0.0;
  vTan = vec3(0.0, 0.0, 1.0);
  if (sideL < 0.04) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  int vid = gl_VertexID;
  float t = float(vid / 2) / ${ga}.0;
  float side = (vid % 2 == 0) ? -1.0 : 1.0;
  vec2 dir = L > 1e-4 ? lean / L : vec2(0.0, 1.0);
  vec2 perp = vec2(-dir.y, dir.x);
  // the clump's middle, by a coarse grid over the roots
  // (turned and warped : on a straight grid the coat came out woven)
  vec2 cw = mat2(0.83, -0.56, 0.56, 0.83) * P0 + (vec2(vnoise(P0 * 9.0), vnoise(P0 * 9.0 + 31.0)) - 0.5) * 0.09;
  vec2 cg = floor(cw * 42.0);
  vec2 cc = (cg + 0.5 + (hash2(cg) - 0.5) * 0.9) / 42.0;
  vec2 toClump = (cc - cw) * uClump * (0.6 + 0.8 * hash(cg + 3.3)) * sideL;
  // bent from root to tip : up first, laying over toward the tip
  float up = sqrt(max(0.0, 1.0 - L * L));
  float w = sin(t * 3.1 + h.y * 6.28) * uCurl * 0.3;
  vec2 off = dir * L * len * t * (0.75 + 0.5 * t) + perp * w * len * t + toClump * t * t;
  float z = len * (up * t * (1.0 - 0.25 * t) + 0.2 * t);
  vec2 P = P0 + off;
  // the tangent, for the light and for the strip's width
  vec2 dp = dir * L * len * (0.75 + t) + perp * (uCurl * 0.3 * len * (sin(t * 3.1 + h.y * 6.28) + t * 3.1 * cos(t * 3.1 + h.y * 6.28))) + toClump * 2.0 * t;
  float dz = len * (up * (1.0 - 0.5 * t) + 0.2);
  vTan = vec3(dp, dz);
  vec2 sdir = length(dp) > 1e-6 ? normalize(dp) : perp;
  vec2 sn = vec2(-sdir.y, sdir.x);
  float wpx = uWidth * (1.0 - 0.86 * t) * (0.8 + 0.4 * h.y);
  // (in frame heights / 1080, so a hair keeps its size in the frame at any resolution;
  // never thinner than the multisampling can hold, or the far tips break up)
  wpx = max(wpx, 0.55 / uPx);
  vec2 clip = P / uAspect * 2.0 + sn * side * wpx / 1080.0 / uAspect;
  gl_Position = vec4(clip, 0.9 - 1.7 * clamp(z / max(uLen * 1.3, 1e-4), 0.0, 1.0), 1.0);
  vT = t;
}`,cc=`#version 300 es
precision highp float;
uniform vec3 uL;
uniform float uShine, uGloss;
in float vT;
in vec3 vTan;
flat in vec3 vTipC;
flat in vec3 vRootC;
out vec4 o;
void main() {
  vec3 T = normalize(vTan);
  // Kajiya-Kay : a fiber lights by the angle between it and the lamp, not by a normal
  float TL = dot(T, uL), TV = T.z;
  float sTL = sqrt(max(0.0, 1.0 - TL * TL)), sTV = sqrt(max(0.0, 1.0 - TV * TV));
  float diff = 0.34 + 0.66 * sTL;
  float spec = pow(max(0.0, sTL * sTV - TL * TV), uGloss);
  float spec2 = pow(max(0.0, sTL * sTV - (TL - 0.22) * TV), uGloss * 0.4);
  // deep in the coat it is dark, the light reaching only the upper part of a hair
  float ao = 0.1 + 0.9 * smoothstep(0.0, 0.85, vT);
  vec3 alb = mix(vRootC, vTipC, smoothstep(0.1, 0.8, vT));
  vec3 c = alb * diff * ao + (spec * 0.16 + spec2 * alb * 0.32) * uShine * ao;
  o = vec4(c, 1.0);
}`,fc=`${je}
uniform sampler2D uPic;
out vec4 o;
void main() {
  vec4 c = texelFetch(uPic, ivec2(gl_FragCoord.xy), 0);
  o = c.a > 0.0 ? vec4(c.rgb / c.a, c.a) : vec4(0.0);
}`,Ln=class{constructor(e,r,t){this.w=r;this.h=t;let n=this.g=new Ue(e,"fur");this.napP=n.prog(uc),this.leanP=n.prog(lc),this.strandP=n.prog(cc,hc),this.showP=n.prog(fc),Vt()}g;napP;leanP;strandP;showP;nap=null;lean=null;pic=null;blankTex=null;ni=0;li=0;gw=0;gh=0;clock=new Be;acc=0;t=0;front=0;inputs={};side=null;init=!0;partE=new Ee;groomE=new Ee;seedA=Math.random()*40;seedB=this.seedA;part=1;drift=0;prevT=0;gustEnv=0;aspect=[1,1];last=new Map;strokes=[];pendGroom=!1;windA=Math.random()*6.28;update(e){this.inputs={...e},this.partE.fired(x(e,"repart",0))&&this.repart(),this.groomE.fired(x(e,"groom",0))&&(this.pendGroom=!0)}setInput(e,r){this.inputs[e]=r,typeof r=="number"&&(e==="repart"&&this.partE.fired(r)&&this.repart(),e==="groom"&&this.groomE.fired(r)&&(this.pendGroom=!0))}feed(e,r){this.side=r}repart(){this.seedA=this.part>=1?this.seedB:this.seedA,this.seedB=Math.random()*40,this.part=0,this.windA=Math.random()*6.28}pointer(e){let r=(e.u-.5)*this.aspect[0],t=(e.v-.5)*this.aspect[1];if(e.phase==="down")this.last.set(e.pid,{x:r,y:t}),this.strokes.push({ax:r,ay:t,bx:r,by:t,poke:1});else if(e.phase==="move"){let n=this.last.get(e.pid);n&&(this.strokes.push({ax:n.x,ay:n.y,bx:r,by:t,poke:0}),this.last.set(e.pid,{x:r,y:t}))}else this.last.delete(e.pid)}pointerHint(){return"drag : comb the fur \xB7 click : part it"}status(){return`${Math.round(this.strandCount()/1e3)}K hairs`}event(e){e==="repart"?this.repart():e==="groom"&&(this.pendGroom=!0)}strandCount(){return Math.max(2e3,Math.min(va,Math.round(Math.max(.02,Math.min(1,x(this.inputs,"density",.5)))*va)))}blank(){let e=this.g.gl;if(this.blankTex)return this.blankTex;let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindTexture(e.TEXTURE_2D,null),this.blankTex=r,r}ensure(){let e=this.g,r=320,t=Math.max(32,Math.round(r*this.aspect[0]/this.aspect[1]));if(!this.nap||t!==this.gw||r!==this.gh){for(let i of[...this.nap??[],...this.lean??[]])e.freeTarget(i);let n=()=>e.target(t,r,{half:"rgba",linear:!0});this.nap=[n(),n()],this.lean=[n(),n()],this.gw=t,this.gh=r,this.init=!0}this.pic||(this.pic=e.target(this.w,this.h,{float:!1}))}render(e,r){let t=this.g,n=t.gl;if(!t.ok){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}let i=this.inputs,a=Te()>0,s=a?1:this.w/Math.max(1,this.h);this.aspect=[s,1],this.ensure();let u=this.clock.tick(r);this.acc=Math.min(this.acc+u,$e*3);let l=Math.max(0,Math.min(1,x(i,"audio",0))),h=0;if(l>0){let we=(de.feature("band",2)+de.feature("band",3))*.5;h=Math.min(1,we*1.6)*l;let ke=de.feature("transient");ke>.8&&this.prevT<=.8&&this.part>=1&&Math.random()<x(i,"audioPart",.5)&&this.repart(),this.prevT=ke}this.gustEnv+=(Math.max(h,Math.max(0,x(i,"gust",0)))-this.gustEnv)*(1-Math.exp(-u/(h>this.gustEnv?.08:.5)));let c=x(i,"flow",-1.5708),f=Math.max(0,Math.min(1,x(i,"whorl",.25))),p=Math.max(.2,x(i,"scale",1.4)),m=Math.max(0,Math.min(.95,x(i,"lie",.7))),g=Math.max(.5,x(i,"heal",15)),v=g>=60,b=.012+.2*Math.pow(Math.max(0,Math.min(1,x(i,"brush",.4))),1.5),y=Math.max(0,Math.min(1,x(i,"hold",.8))),S=Math.max(0,Math.min(1,x(i,"wind",.12))),w=Math.max(0,Math.min(1,x(i,"drift",.05))),T=Math.max(0,Math.min(1,x(i,"spring",.5))),_=this.nap,U=this.lean,V=we=>we.f2("uAspect",this.aspect[0],this.aspect[1]).f1("uFlow",c).f1("uWhorl",f).f1("uScale",p).f1("uLean",m).f1("uFill",a?1:0).f1("uSeedA",this.seedA).f1("uSeedB",this.seedB).f1("uPart",this.part).f1("uDrift",this.drift);for(;this.acc>=$e||this.init;){this.acc=Math.max(0,this.acc-$e),this.t=(this.t+$e)%4096,this.drift=(this.drift+$e*w*.05)%512,this.part<1&&(this.part=Math.min(1,this.part+$e)),this.windA+=$e*.03*(Math.sin(this.t*.11)+.3),this.front=(this.front+$e*(2.2+4.5*this.gustEnv))%6283.2;let we=this.strokes.splice(0,Fr),ke=new Float32Array(Fr*4),A=new Float32Array(Fr);we.forEach((H,$)=>{ke.set([H.ax,H.ay,H.bx,H.by],$*4),A[$]=H.poke});let k=this.pendGroom?.25:v?0:1-Math.exp(-$e/(g/3));V(this.napP.use()).i1("uNap",0).f2("RENDERSIZE",this.gw,this.gh).f1("uHeal",k).f1("uInit",this.init?1:0).f1("uStrength",.25+.75*y).f1("uBrush",b).i1("uSegN",we.length),n.uniform4fv(this.napP.u("uSeg"),ke),n.uniform1fv(this.napP.u("uPoke"),A),t.bind(0,_[this.ni].tex),t.draw(_[1-this.ni].fbo,this.gw,this.gh),this.ni=1-this.ni;let D=18+52*(1-T),N=2.2+9*(1-T);this.leanP.use().i1("uNap",0).i1("uLean_",1).f2("RENDERSIZE",this.gw,this.gh).f2("uGrid",this.gw,this.gh).f2("uAspect",this.aspect[0],this.aspect[1]).f2("uWindDir",Math.cos(this.windA),Math.sin(this.windA)).f1("uWind",S).f1("uGust",this.gustEnv).f1("uFront",this.front).f1("uT",this.t).f1("uK",D).f1("uC",N).f1("uInitL",this.init?1:0),t.bind(0,_[this.ni].tex),t.bind(1,U[this.li].tex),t.draw(U[1-this.li].fbo,this.gw,this.gh),this.li=1-this.li,this.init=!1}this.pendGroom=!1;let O=Math.max(.002,x(i,"length",.05)),F=Math.max(.2,x(i,"thickness",1)),R=Math.min(this.strandCount(),Math.round(225e3/(O*F))),P=Math.max(4,Math.round(Math.sqrt(R*s))),E=Math.max(4,Math.floor(R/P)),I=this.h/1080,[G,B,q]=ce(i,"tip",[.55,.37,.22]),[re,Z,W]=ce(i,"root",[.1,.055,.03]),[j,C,Q]=ce(i,"skin",[.02,.012,.008]),[oe,he,ue]=ce(i,"markColor",[.03,.022,.018]),se=Math.max(0,Math.min(1,x(i,"side",0))),Fe=x(i,"lightAngle",2.36),Ne=.2+.9*Math.max(0,Math.min(1,x(i,"lightHeight",.55))),He=Math.hypot(1,Ne),Pe=Math.max(0,Math.min(1,x(i,"ground",1))),ge=qt(n,this.w,this.h);n.bindFramebuffer(n.FRAMEBUFFER,ge.fbo),n.viewport(0,0,this.w,this.h),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(j*Pe,C*Pe,Q*Pe,Pe),n.clearDepth(1),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT|n.STENCIL_BUFFER_BIT),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.disable(n.BLEND),n.disable(n.STENCIL_TEST),n.disable(n.CULL_FACE),this.strandP.use().i1("uLean_",0).i1("uSide",1).i2("uCells",P,E).f2("uAspect",s,1).f1("uLen",O).f1("uWidth",1.45*F).f1("uPx",I).f1("uClump",Math.max(0,Math.min(1,x(i,"clump",.4)))).f1("uCurl",Math.max(0,Math.min(1,x(i,"curl",.15)))).f1("uWild",Math.max(0,Math.min(1,x(i,"wild",.3)))*.6).f1("uSideAmt",se).f1("uSideUse",Math.round(x(i,"sideUse",0))).f1("uHasSide",this.side?1:0).f1("uPat",Math.round(x(i,"marks",0))).f1("uPatScale",Math.max(.5,x(i,"markScale",6))).f3("uTip",G,B,q).f3("uRoot",re,Z,W).f3("uPatCol",oe,he,ue).f3("uL",Math.cos(Fe)/He,Math.sin(Fe)/He,Ne/He).f1("uShine",Math.max(0,Math.min(1,x(i,"shine",.5)))*1.1).f1("uGloss",10+60*Math.max(0,Math.min(1,x(i,"gloss",.45)))),t.bind(0,U[this.li].tex),t.bind(1,this.side??this.blank()),n.bindVertexArray(t.pointVao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,(ga+1)*2,P*E),n.bindVertexArray(null),n.disable(n.DEPTH_TEST),t.bind(1,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,ge.fbo),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.pic.fbo),n.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),this.showP.use().i1("uPic",0).f2("RENDERSIZE",this.w,this.h),t.bind(0,this.pic.tex),t.draw(e,this.w,this.h),t.done(2)}dispose(){let e=this.g,r=e.gl;for(let t of[...this.nap??[],...this.lean??[],this.pic])e.freeTarget(t);this.nap=null,this.lean=null,this.pic=null,this.blankTex&&r.deleteTexture(this.blankTex),this.blankTex=null,e.dispose(),Wt(r)}};var ba=`// lib/blob.glsl : organic outlines for the point sources (Ash, Particle Drift,
// Lattice : their IRREGULAR and EVOLVE controls). Plain math, the same text in
// GLSL ES 1.00 (the ISF shaders, at their "// @blob" line) and ES 3.00 (Lattice).
//
// A point is a round dot until IRREGULAR rises; then each one takes a shape of
// its own, dealt from its own three random numbers (stable : a point keeps its
// shape, no two alike). Four kinds, each point one of them or a cross of two :
//   drop  : an ink drop or a cell, its rim bent by a few low harmonics, egg-ish
//   petal : a seed or a pollen grain, 3 to 7 rounded lobes pinched between
//   torn  : torn paper confetti, a rough polygon with a ragged edge
//   shard : a sliver, a long thin triangle, quad or pentagon
// Up to IRREGULAR 0.45 every point first wobbles and stretches; from 0.2 up to 1
// it takes on its own kind. Each point is turned its own way; EVOLVE morphs the
// outlines and tumbles them slowly. Fine detail (lobes, the ragged edge) needs
// pixels to read, so it fades out on small points instead of shimmering.
//
// blobShape(p, seed, amt, ph, rpx) returns vec2(edge, soft) :
//   edge : the signed distance to the outline in point radii (negative inside),
//          first-order corrected for the outline's slope and stretch, so a one
//          pixel anti-aliasing band stays one pixel wide
//   soft : the radial field, 1 on the outline (a soft dot's falloff, reshaped)
// p    : the pixel's offset from the point's center, in point radii
// seed : three stable 0..1 numbers of the point's own
// amt  : IRREGULAR, 0..1 (callers keep their old round code at 0)
// ph   : the EVOLVE phase, wrapped at BLOB_WRAP (every rate below is a whole
//        number of turns per wrap, so the wrap never shows)
// rpx  : the point's radius in pixels
// The outline never leaves 1 + BLOB_REACH\xB7amt radii : callers widen their
// search (or their quad) by that much.

#define BLOB_WRAP 100.5309649
#define BLOB_REACH 1.6

vec4 blob_h44(vec4 p4) {
  // third-party: Hash without Sine
  p4 = fract(p4 * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}

vec2 blobShape(vec2 p, vec3 seed, float amt, float ph, float rpx) {
  vec3 s = seed * vec3(97.0, 89.0, 83.0);
  vec4 ha = blob_h44(vec4(s, 1.0));
  vec4 hb = blob_h44(vec4(s.yzx, 2.0));
  vec4 hc = blob_h44(vec4(s.zxy, 3.0));
  vec4 hd = blob_h44(vec4(s.xzy, 4.0) + 17.0);
  vec4 he = blob_h44(vec4(s.zyx, 5.0) + 29.0);

  float g1 = smoothstep(0.0, 0.45, amt); // every point wobbles first
  float g2 = smoothstep(0.2, 1.0, amt);  // then takes on its own kind, all the way up
  // The kind : drop, petal, torn, shard round a circle of four, each point mostly
  // one of them, a few crossed with their neighbor.
  vec4 kd = abs(mod(vec4(ha.x * 4.0) - vec4(0.0, 1.0, 2.0, 3.0) + 2.0, 4.0) - 2.0);
  vec4 w = smoothstep(0.25, 0.75, max(vec4(0.0), 1.0 - kd));
  float fine = smoothstep(2.0, 8.0, rpx);
  float fine3 = smoothstep(5.0, 14.0, rpx);

  // Its own turn (EVOLVE tumbles it, -4..4 half turns per wrap) and stretch (a
  // sliver needs a few pixels across, or it breaks into a shimmer).
  float th = 6.2831853 * ha.y + ph * (floor(ha.z * 9.0) - 4.0) * 0.125;
  float e = 1.0 + g1 * 0.3 * hb.x + g2 * (w.z * 0.2 * hb.y + w.w * (0.3 + 0.4 * hb.y));
  e = min(e, max(1.0, 0.6 * rpx));
  float cs = cos(th), sn = sin(th);
  vec2 q = vec2(cs * p.x + sn * p.y, cs * p.y - sn * p.x);
  q = vec2(q.x / e, q.y * e);
  float rho = length(q);
  if (rho < 1e-5) return vec2(-1.0, 0.0);
  float a = atan(q.y, q.x);

  // The rim as harmonics of the angle : H and its slope dH.
  float H = 0.0, dH = 0.0;
  // drop : the 1st (egg), 2nd and 3rd harmonics; everyone wobbles a little
  float wob = g1 * (1.0 - 0.6 * w.w);
  float A1 = g2 * w.x * 0.12;
  float A2 = wob * (0.08 + 0.1 * hb.z) + g2 * w.x * 0.05;
  float A3 = wob * (0.04 + 0.08 * hb.w) + g2 * w.x * 0.04;
  float p1 = 6.2831853 * he.w + ph * 0.25;
  float p2 = 6.2831853 * hc.x + ph * (1.0 + floor(hc.y * 6.0)) * 0.25;
  float p3 = 6.2831853 * hc.z - ph * (1.0 + floor(hc.w * 6.0)) * 0.25;
  H += A1 * cos(a + p1); dH -= A1 * sin(a + p1);
  H += A2 * cos(2.0 * a + p2); dH -= 2.0 * A2 * sin(2.0 * a + p2);
  H += A3 * cos(3.0 * a + p3); dH -= 3.0 * A3 * sin(3.0 * a + p3);
  // petal : 3 to 7 lobes, rounded, pinched between (2|cos| less its mean)
  float nL = 3.0 + floor(hd.x * 5.0);
  float AL = g2 * w.y * mix(0.3, 0.17, (nL - 3.0) * 0.25) * mix(0.35, 1.0, fine);
  AL *= 0.8 + 0.2 * sin(ph * 0.5 + 6.2831853 * hd.y); // the lobes breathe
  float uL = 0.5 * (nL * a + 6.2831853 * hd.y + ph * 0.5);
  float cL = cos(uL);
  H += AL * (2.0 * abs(cL) - 1.2732395); dH -= AL * nL * sign(cL) * sin(uL);
  // torn : a ragged edge, three higher harmonics falling off like a rough fbm
  float AT = g2 * (w.z * 0.13 + w.w * 0.05 + w.x * 0.02) * fine;
  float k1 = 6.0 + floor(hd.z * 3.0), k2 = 11.0 + floor(hd.w * 3.0), k3 = 17.0 + floor(ha.w * 4.0);
  float t1 = k1 * a + 6.2831853 * he.y + ph * 0.25;
  float t2 = k2 * a + 6.2831853 * he.z - ph * 0.5;
  float t3 = k3 * a + 6.2831853 * fract(he.z * 7.13) + ph * 0.75;
  H += AT * (0.55 * cos(t1) + 0.33 * cos(t2) + 0.22 * fine3 * cos(t3));
  dH -= AT * (0.55 * k1 * sin(t1) + 0.33 * k2 * sin(t2) + 0.22 * fine3 * k3 * sin(t3));

  // torn and shard : on a polygon (triangle, quad or pentagon) of about the
  // round dot's own mass
  float nP = 3.0 + floor(he.x * 3.0);
  float sec = 6.2831853 / nP;
  float uP = mod(a, sec) - 0.5 * sec;
  float Rp = cos(0.5 * sec) / cos(uP);
  float Kp = 2.0 / (1.0 + cos(0.5 * sec));
  float wP = g2 * (w.w * 0.9 + w.z * 0.6);
  float base = mix(1.0, Kp * Rp, wP);
  float dbase = wP * Kp * Rp * tan(uP);

  float R = base * (1.0 + H);
  float dR = dbase * (1.0 + H) + base * dH;
  // about the same mass whatever the shape, so a field neither brightens nor dims
  float nrm = inversesqrt(1.0 + 0.5 * (A1 * A1 + A2 * A2 + A3 * A3 + 0.5 * AL * AL + 0.4 * AT * AT));
  R *= nrm; dR *= nrm;
  // kept inside its reach (stretched : the long axis reaches R\xB7e)
  float cap = (1.0 + BLOB_REACH * amt) / e;
  if (R > cap) { R = cap; dR = 0.0; }
  if (R < 0.15) { R = 0.15; dR = 0.0; }

  // The distance to the rim, through the slope (the angular term, near the rim)
  // and back out of the stretch.
  vec2 ur = q / rho;
  vec2 gq = ur - vec2(-ur.y, ur.x) * (dR / R);
  float gl = length(vec2(gq.x / e, gq.y * e));
  return vec2((rho - R) / max(gl, 0.05), rho / R);
}
`;var dc=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uForm;            // 0 plane, 1 volume, 2 tunnel, 3 sphere, 4 torus, 5 galaxy
uniform int uN;               // cells per side (tunnel : rings along it; sphere, galaxy : points)
uniform int uNA, uNB;         // tunnel : points round a ring; torus : round the tube (A), round the ring (B)
uniform float uR0;            // tunnel : its radius; sphere, torus, galaxy : their radius
uniform float uDist, uExt;    // sphere, torus, galaxy : the camera's distance from the centre, their extent
uniform vec3 uCamW, uCamWP;   // and the camera there (world units), now and STREAK seconds ago
uniform float uRot, uRotP;    // their own turn (FLY), now and STREAK seconds ago
uniform float uStream, uStreamP; // the galaxy's stream along its arms (0..1), now and STREAK seconds ago
uniform vec3 uFace;           // the unit direction from their centre toward the camera
uniform float uReach01;       // REACH as set (0..1) : the new forms scale it their own way
uniform int uSquare;          // full-dome FILL : the view kept square, so round stays round on the dome
uniform float uS;             // cell size, world units
uniform vec3 uCam;            // camera position, in CELLS, wrapped at 4096
uniform vec3 uRight, uUp, uBack;          // camera basis now
uniform vec3 uRightP, uUpP, uBackP;       // and STREAK seconds ago
uniform vec3 uDelta;          // camera travel over the streak, world units
uniform float uF;             // focal length, frame heights
uniform vec2 uRes;            // target size, pixels
uniform float uDot;           // dot radius, world units
uniform float uVary, uJitter;
uniform vec3 uWell;           // the well / attractor, camera-relative world units
uniform float uWellAmt, uReach, uRipple, uRings, uRipplePh, uSwell, uSwellPh;
uniform float uAudio, uSide;
uniform float uFogStart, uEdge;
uniform int uHasAudio, uHasSide;
uniform sampler2D uAudioTex, uSideTex;
uniform float uBlobExt;       // IRREGULAR : how far an outline may reach, in radii (1 = round)
out vec2 vLocal;
out float vLen, vRad, vAmp;
flat out vec3 vSeed;          // the point's own three numbers, for its outline
flat out vec2 vDir;           // the streak's direction, to hold the outline still on screen
vec3 gSeed;

vec3 hash33(vec3 p3) {
  // third-party: Hash without Sine
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// Value noise with a period of 512 of its own cells. It is read at the point's
// WRAPPED cell over 8, so one noise period is exactly the 4096-cell wrap : the
// swell runs on across the wrap in space and in time. \xA72 : floored, small inputs.
float vnoise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(mod(i, 512.0)), b = hash12(mod(i + vec2(1.0, 0.0), 512.0));
  float c = hash12(mod(i + vec2(0.0, 1.0), 512.0)), d = hash12(mod(i + vec2(1.0, 1.0), 512.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
}
// The cell nearest the camera among those congruent to k (one axis).
float cellNear(float k, float cam, float n) { return k - n * floor((k - cam) / n + 0.5); }

// Bands of the shared spectrum by distance from the well, bass at its heart.
float band(float x) {
  if (uHasAudio == 0 || uAudio < 0.001) return 0.0;
  int bi = int(clamp(x, 0.0, 1.0) * 127.0);
  return texelFetch(uAudioTex, ivec2(bi, 1), 0).r;
}

// Under full-dome FILL the dome spreads the frame's width and its height over the
// same circle, so a wide frame would draw a sphere as an oval : the view is kept
// square there (as wide as it is tall), and round stays round on the dome.
vec2 toPx(vec3 v) {
  float depth = max(-v.z, 1e-4);
  vec2 s = v.xy * uF / depth;                      // frame heights from the centre
  return (vec2(uSquare == 1 ? s.x : s.x * uRes.y / uRes.x, s.y) + 0.5) * uRes;
}

// PLANE and VOLUME : the infinite grid of cells wrapped round the camera.
void gridPoint(int k, out vec3 P, out vec3 Pp, out float amp, out float sizeK) {
  float n = float(uN);
  vec3 cell;
  if (uForm == 0) cell = vec3(float(k % uN), 0.0, float(k / uN));
  else cell = vec3(float(k % uN), float((k / uN) % uN), float(k / (uN * uN)));
  vec3 idx = vec3(cellNear(cell.x, uCam.x, n), uForm == 0 ? 0.0 : cellNear(cell.y, uCam.y, n), cellNear(cell.z, uCam.z, n));
  vec3 id = mod(idx, 4096.0);
  vec3 h = hash33(id + vec3(7.0, 13.0, 29.0));
  vec3 jit = (hash33(id.zxy + 101.0) - 0.5) * uJitter;
  if (uForm == 0) jit.y = 0.0;
  gSeed = hash33(id + vec3(53.0, 71.0, 97.0));

  // Camera-relative position, world units. The plane lies at the camera's height
  // below it (uCam.y holds that height for the plane).
  P = (idx - uCam + jit) * uS;
  if (uForm == 0) P.y = -uCam.y;
  vec3 flatP = P;

  // The point as it would sit undisplaced, for the sidechain's screen lookup :
  // the other layer is read where this point appears, so its picture is embossed
  // on the field as the camera sees it.
  float lum = 0.0;
  if (uHasSide == 1 && uSide > 0.001) {
    vec3 v0 = vec3(dot(P, uRight), dot(P, uUp), dot(P, uBack));
    if (-v0.z > 1e-3) {
      vec2 uv = clamp(toPx(v0) / uRes, 0.0, 1.0);
      vec4 s = textureLod(uSideTex, uv, 0.0);
      lum = dot(s.rgb, vec3(0.2126, 0.7152, 0.0722)) * s.a;
    }
  }

  float R = uReach;
  sizeK = mix(1.0, 0.5 + 2.6 * pow(h.z, 4.0), uVary);
  amp = mix(1.0, 0.45 + 0.55 * h.y, uVary);
  if (uForm == 0) {
    float r = length(P.xz - uWell.xz);
    float y = -uWellAmt * 0.8 * R / (1.0 + (r * r) / (R * R));
    y += uRipple * 0.22 * R * sin(r * 6.2831853 * uRings / R - uRipplePh) * exp(-r / (R * 3.0));
    y += uSwell * 0.12 * R * vnoise(id.xz / 8.0 + vec2(uSwellPh, uSwellPh * 0.6));
    y += uAudio * 0.35 * R * band(r / (R * 4.0));
    y += uSide * 0.4 * R * lum;
    P.y += y;
  } else {
    vec3 d = P - uWell;
    float dl = max(length(d), 1e-4);
    vec3 dir = d / dl;
    float pull = uWellAmt * 1.6 * R * R * R / (dl * dl + R * R);
    P -= dir * min(pull, dl * 0.95);
    P += dir * uRipple * 0.3 * R * sin(dl * 6.2831853 * uRings / R - uRipplePh) * exp(-dl / (R * 3.0));
    P.y += uSwell * 0.25 * R * vnoise(id.xz / 8.0 + vec2(uSwellPh, uSwellPh * 0.6));
    P += dir * uAudio * 0.5 * R * band(dl / (R * 4.0));
    // In space there is no height to lift : the other layer lights the stars and
    // grows them where it is bright.
    amp *= mix(1.0, lum, uSide);
    sizeK *= mix(1.0, 0.4 + 1.2 * lum, uSide);
  }

  // The edge of the lattice always fades (the wrap must never show); FOG fades
  // it sooner. Measured on the flat lattice, so a deep well does not fade early.
  vec3 fq = abs(flatP - (uForm == 0 ? vec3(0.0, flatP.y, 0.0) : vec3(0.0)));
  float cheb = max(max(fq.x, fq.y), fq.z);
  float half_n = 0.5 * n * uS;
  amp *= 1.0 - smoothstep(uEdge * half_n, half_n, cheb);
  amp *= 1.0 - smoothstep(uFogStart * half_n, half_n, uForm == 0 ? length(flatP.xz) : length(flatP));
  Pp = P + uDelta;
}

// The sidechain's brightness where an undisplaced point (camera-relative)
// appears : the other layer is read where the camera sees the point.
float sideAt(vec3 P) {
  if (uHasSide == 0 || uSide < 0.001) return 0.0;
  vec3 v0 = vec3(dot(P, uRight), dot(P, uUp), dot(P, uBack));
  if (-v0.z <= 1e-3) return 0.0;
  vec2 uv = clamp(toPx(v0) / uRes, 0.0, 1.0);
  vec4 sd = textureLod(uSideTex, uv, 0.0);
  return dot(sd.rgb, vec3(0.2126, 0.7152, 0.0722)) * sd.a;
}
float wrapPi(float a) { return a - 6.2831853 * floor(a / 6.2831853 + 0.5); }
vec3 rotY(vec3 v, float a) { float c = cos(a), sn = sin(a); return vec3(c * v.x - sn * v.z, v.y, sn * v.x + c * v.z); }

// A galaxy's point at turn rot : two arms of a log spiral, crowding toward the
// core. The spiral turns as one (FLY) while every point streams out along its
// arm and comes back in at the core, faded at both ends (fade) : the arms stay
// arms however long it turns (a disc that sheared would wind them into rings).
// The stream is its own phase (wrapped at 1) : read off the turn, it jumped
// along the arms each time the turn wrapped.
vec3 galaxyPt(vec3 h3, vec3 h2, float rot, float along, out float r, out float fade) {
  float q0 = fract(h3.y + along);
  fade = smoothstep(0.0, 0.08, q0) * (1.0 - smoothstep(0.82, 1.0, q0));
  float q = 1.4 * (0.03 + 0.97 * pow(q0, 1.6));
  r = uR0 * q * (1.0 + (h2.z - 0.5) * 0.12);
  float arm = floor(h3.x * 2.0) * 3.14159265;
  float spread = (h2.x - 0.5) * (0.35 + uJitter * 1.4);
  float th = arm + 2.8 * log(1.0 + 4.0 * q) + spread + rot;
  return vec3(r * cos(th), (h2.y - 0.5) * uR0 * 0.04, r * sin(th));
}

// TUNNEL, SPHERE, TORUS, GALAXY : the same points on other shapes. The well,
// the ripple, the swell, the sound and the sidechain push each point along its
// shape's own outward direction.
void shapePoint(int k, out vec3 P, out vec3 Pp, out float amp, out float sizeK) {
  float fk = float(k);
  vec3 h = hash33(vec3(fk, 3.0, 7.0) + 11.0);
  vec3 h2 = hash33(vec3(7.0, fk, 3.0) + 23.0);
  gSeed = hash33(vec3(fk * 0.37, 43.0, 19.0));
  sizeK = mix(1.0, 0.5 + 2.6 * pow(h.z, 4.0), uVary);
  amp = mix(1.0, 0.45 + 0.55 * h.y, uVary);
  if (uForm == 2) {
    // TUNNEL : rings of points along the flight, the camera on the axis. The
    // rings wrap round it like the plane's cells, so the tunnel never ends.
    int nA = uNA;
    float nR = float(uN);
    float ia = float(k % nA), ir = float(k / nA);
    float zc = cellNear(ir, uCam.z, nR);
    float idz = mod(zc, 4096.0);
    vec3 jt = (hash33(vec3(ia, idz, 5.0)) - 0.5) * uJitter;
    gSeed = hash33(vec3(ia, idz, 61.0));
    // every other ring half a step round : the wall is woven, not ruled
    float th = (ia + 0.5 * mod(idz, 2.0) + jt.x) * 6.2831853 / float(nA);
    vec3 rad = vec3(cos(th), sin(th), 0.0);
    float z = (zc - uCam.z + jt.z) * uS; // along the tunnel, ahead is negative
    float R = uR0;
    vec3 B = rad * R + vec3(0.0, 0.0, z);
    float L = 4.0 + uReach01 * 40.0; // the reach, along the tunnel
    // a throat ahead (squared by hand : pow() of the negative base beyond it is undefined)
    float zw = (z + L) / (L * 0.5);
    float disp = -uWellAmt * 0.7 * R * exp(-zw * zw);
    disp += uRipple * 0.25 * R * sin(z * 6.2831853 * uRings / L + uRipplePh); // rings running along
    disp += uSwell * 0.3 * R * vnoise(vec2(cos(th) * 2.0 + idz / 8.0, sin(th) * 2.0) + vec2(uSwellPh, uSwellPh * 0.6));
    // the spectrum round the wall : bass at the floor, treble overhead
    disp += uAudio * 0.5 * R * band(abs(wrapPi(th + 1.5707963)) / 3.14159265);
    disp -= uSide * 0.5 * R * sideAt(B); // the other layer stands in from the wall
    disp = max(disp, -0.95 * R);
    P = B + rad * disp;
    Pp = P + uDelta;
    // the far ends fade (the wrap must never show); FOG fades them sooner
    float hn = 0.5 * nR * uS;
    amp *= 1.0 - smoothstep(uEdge * hn, hn, abs(z));
    amp *= 1.0 - smoothstep(uFogStart * hn, hn, abs(z));
    return;
  }
  if (uForm == 3) {
    // SPHERE : points spread evenly over a globe (a Fibonacci lattice), FLY turning it.
    float N = float(uN);
    float y = 1.0 - 2.0 * (fk + 0.5) / N;
    float rr = sqrt(max(0.0, 1.0 - y * y));
    float th = mod(fk * 2.39996323, 6.2831853);
    vec3 l = normalize(vec3(rr * cos(th), y, rr * sin(th)) + (h2 - 0.5) * uJitter * 0.35);
    vec3 nrm = rotY(l, uRot);
    float ang = acos(clamp(dot(nrm, uFace), -1.0, 1.0)); // 0 facing the camera, pi behind
    float RA = 0.15 + uReach01 * 1.6; // the reach, an angle
    float R = uR0;
    float disp = -uWellAmt * 0.6 * R * exp(-(ang * ang) / (RA * RA)); // a dent where it faces you
    disp += uRipple * 0.12 * R * sin(ang * 6.2831853 * uRings / (RA * 2.0) - uRipplePh) * exp(-ang / (RA * 3.0));
    disp += uSwell * 0.15 * R * (vnoise(nrm.xy * 2.5 + uSwellPh) + 0.5 * vnoise(nrm.yz * 2.5 - uSwellPh * 0.7));
    disp += uAudio * 0.35 * R * band(ang / 3.14159265);
    disp += uSide * 0.35 * R * sideAt(nrm * R - uCamW);
    disp = max(disp, -0.9 * R);
    P = nrm * (R + disp) - uCamW;
    Pp = rotY(l, uRotP) * (R + disp) - uCamWP;
  } else if (uForm == 4) {
    // TORUS : a ring of points, FLY rolling them round the tube, through itself.
    int nV = uNA, nU = uNB;
    float iu = float(k % nU), iv = float(k / nU);
    float R = uR0, r = uR0 * 0.4;
    float u = (iu + (h2.x - 0.5) * uJitter) * 6.2831853 / float(nU);
    float vb = (iv + 0.5 * mod(iu, 2.0) + (h2.y - 0.5) * uJitter) * 6.2831853 / float(nV);
    vec3 c = vec3(cos(u), 0.0, sin(u));
    vec3 nrm = cos(vb + uRot) * c + vec3(0.0, sin(vb + uRot), 0.0);
    float du = wrapPi(u - atan(uFace.z, uFace.x)); // round the ring from the side facing you
    float RA = 0.2 + uReach01 * 2.6;
    float disp = -uWellAmt * 0.8 * r * exp(-(du * du) / (RA * RA)); // the tube pinches there
    disp += uRipple * 0.3 * r * sin(abs(du) * 6.2831853 * uRings / (RA * 2.0) - uRipplePh);
    disp += uSwell * 0.4 * r * vnoise(vec2(cos(u) * 3.0 + cos(vb), sin(u) * 3.0 + sin(vb)) + uSwellPh);
    disp += uAudio * 0.6 * r * band(abs(du) / 3.14159265);
    disp += uSide * 0.6 * r * sideAt(c * R + nrm * r - uCamW);
    disp = max(disp, -0.9 * r);
    P = c * R + nrm * (r + disp) - uCamW;
    vec3 nrmP = cos(vb + uRotP) * c + vec3(0.0, sin(vb + uRotP), 0.0);
    Pp = c * R + nrmP * (r + disp) - uCamWP;
  } else {
    // GALAXY : a spiral disc; the well is its bulge, the ripple a density wave.
    vec3 h3 = hash33(vec3(fk, 17.0, 5.0) + 41.0);
    float rr, fd;
    vec3 g = galaxyPt(h3, h2, uRot, uStream, rr, fd);
    float R = uR0;
    float RR = R * (0.15 + uReach01 * 1.2); // the reach, a radius
    vec3 gp = vec3(0.0);
    bool bulge = h3.z < uWellAmt * 0.3;
    if (bulge) {
      // the bulge : a share of the points (WELL) leave the arms for a soft,
      // flattened ball at the core, crowding toward its heart
      vec3 hb = hash33(vec3(fk, 29.0, 13.0) + 7.0);
      float cz = hb.x * 2.0 - 1.0, ph = hb.y * 6.2831853;
      vec3 dir = vec3(sqrt(max(0.0, 1.0 - cz * cz)) * cos(ph), cz * 0.55, sqrt(max(0.0, 1.0 - cz * cz)) * sin(ph));
      vec3 b = dir * RR * pow(hb.z, 1.4);
      g = rotY(b, uRot);
      gp = rotY(b, uRotP);
      rr = length(b.xz);
      fd = 1.0;
    }
    amp *= fd;
    float y = 0.0;
    y += uRipple * 0.12 * R * sin(rr * 6.2831853 * uRings / (RR * 2.0) - uRipplePh) * exp(-rr / (RR * 3.0));
    y += uSwell * 0.12 * R * vnoise(g.xz / R * 2.0 + uSwellPh);
    y += uAudio * 0.3 * R * band(rr / (R * 1.4));
    y += uSide * 0.3 * R * sideAt(g - uCamW);
    P = g + vec3(0.0, y, 0.0) - uCamW;
    float rp, fp;
    Pp = (bulge ? gp : galaxyPt(h3, h2, uRotP, uStreamP, rp, fp)) + vec3(0.0, y, 0.0) - uCamWP;
  }
  // FOG : the far side dims, toward the back of the shape
  float depth = -dot(P, uBack);
  amp *= 1.0 - (1.0 - uFogStart) * 0.95 * clamp((depth - (uDist - uExt)) / (2.0 * uExt), 0.0, 1.0);
}

void main() {
  vec3 P, Pp;
  float amp, sizeK;
  if (uForm >= 2) shapePoint(gl_InstanceID, P, Pp, amp, sizeK);
  else gridPoint(gl_InstanceID, P, Pp, amp, sizeK);

  vec3 v = vec3(dot(P, uRight), dot(P, uUp), dot(P, uBack));
  float depth = -v.z;
  if (depth < 0.05 || amp < 0.002) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec3 vp = vec3(dot(Pp, uRightP), dot(Pp, uUpP), dot(Pp, uBackP));
  vec2 pc = toPx(v);
  vec2 pp = -vp.z > 0.05 ? toPx(vp) : pc;

  // Radius in pixels, floored at 0.75 (1.5 across) : below that the dot keeps
  // its size and loses brightness by the area it lost.
  float rPx = uDot * sizeK * uF / depth * uRes.y;
  // ...and capped near the lens : a point passing the camera swelled into a soft
  // ball filling a sixth of the frame (seen in the starfield). Points stay points.
  rPx = min(rPx, uRes.y * 0.018 * sizeK);
  if (rPx < 0.75) { amp *= (rPx / 0.75) * (rPx / 0.75); rPx = 0.75; }
  // A streak longer than a sixth of the frame is cut there : a point sweeping
  // past the lens would otherwise draw one quad across the whole screen.
  vec2 seg = pc - pp;
  float L = length(seg);
  float Lmax = uRes.y / 6.0;
  if (L > Lmax) { pp = pc - seg / L * Lmax; L = Lmax; }
  vec2 dir2 = L > 0.01 ? (pc - pp) / L : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir2.y, dir2.x);
  int vid = gl_VertexID;
  // the quad holds the outline's whole reach (exactly the round dot's at 1)
  float ex = rPx * uBlobExt;
  float a = (vid & 1) == 0 ? -ex - 1.0 : L + ex + 1.0;
  float b = (vid & 2) == 0 ? -ex - 1.0 : ex + 1.0;
  vSeed = gSeed;
  vDir = dir2;
  vec2 px = pp + dir2 * a + nrm * b;
  vLocal = vec2(a, b);
  vLen = L;
  vRad = rPx;
  vAmp = amp;
  gl_Position = vec4(px / uRes * 2.0 - 1.0, 0.0, 1.0);
}`,mc=`#version 300 es
precision highp float;
in vec2 vLocal;
in float vLen, vRad, vAmp;
flat in vec3 vSeed;
flat in vec2 vDir;
uniform float uIrr, uEvolve;  // IRREGULAR, and the EVOLVE phase (wrapped at BLOB_WRAP)
uniform float uBlobExt;       // how far an outline may reach, in radii
out vec4 o;
${ba}
void main() {
  float ca = clamp(vLocal.x, 0.0, vLen);
  vec2 lv = vec2(vLocal.x - ca, vLocal.y);
  float cov;
  if (uIrr > 0.0) {
    // its own outline, swept along the streak and turned back to the screen's
    // frame, so the shape holds still whichever way the point streaks. Past its
    // reach (the quad's corners) nothing to draw : most outlines stay well
    // inside it (half within 1.44 radii at irregular 1, the reach is 2.6).
    cov = 0.0;
    if (dot(lv, lv) < vRad * vRad * uBlobExt * uBlobExt + 2.0 * vRad * uBlobExt + 1.0) {
      vec2 scr = lv.x * vDir + lv.y * vec2(-vDir.y, vDir.x);
      vec2 bs = blobShape(scr / vRad, vSeed, uIrr, uEvolve, vRad);
      cov = clamp(0.5 - bs.x * vRad, 0.0, 1.0);
    }
  } else {
    float d = length(lv);
    cov = clamp(vRad - d + 0.5, 0.0, 1.0);
  }
  // A streak fades toward its tail, the way a long exposure does.
  float tail = vLen > vRad ? mix(0.25, 1.0, ca / max(vLen, 1e-4)) : 1.0;
  float v = cov * vAmp * tail;
  o = vec4(v);
}`,vc=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uCov;
uniform vec3 uInk;
uniform vec4 uGround;
out vec4 o;
void main() {
  float c = texelFetch(uCov, ivec2(gl_FragCoord.xy), 0).r;
  // Straight alpha : the dots over the ground, divided back out by the alpha so a
  // transparent ground gets no dark fringe around each dot.
  float a = c + uGround.a * (1.0 - c);
  vec3 rgb = (uInk * c + uGround.rgb * uGround.a * (1.0 - c)) / max(a, 1e-4);
  o = vec4(rgb, a);
}`,Pr=4096,gc=1.3963,Gi=64,It=12,xa=32*Math.PI,bc=1.6,ya=(o,e)=>[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]],zi=o=>{let e=Math.hypot(o[0],o[1],o[2])||1;return[o[0]/e,o[1]/e,o[2]/e]},Qt=o=>(o%Pr+Pr)%Pr;function wa(o,e){let r=[Math.cos(e)*Math.sin(o),-Math.sin(e),-Math.cos(e)*Math.cos(o)],t=zi(ya(r,[0,1,0])),n=ya(t,r);return{f:r,r:t,u:n,b:[-r[0],-r[1],-r[2]]}}var In=class{constructor(e,r,t){this.w=r;this.h=t;this.g=new Ue(e,"lattice"),this.dots=this.g.prog(mc,dc),this.show=this.g.prog(vc)}g;dots;show;cov=null;clock=new Be;inputs={};cam=[Math.random()*Pr,0,Math.random()*Pr];yaw=0;ripplePh=Math.random()*Math.PI*2;rot=0;stream=0;swellPh=Math.random()*5120;evolvePh=Math.random()*xa;cellS=0;audioTex=null;sideTex=null;blankTex=null;update(e){this.inputs={...e}}setInput(e,r){this.inputs[e]=r}blank(){if(this.blankTex)return this.blankTex;let e=this.g.gl,r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindTexture(e.TEXTURE_2D,null),this.blankTex=r,r}feed(e,r){this.audioTex=e,this.sideTex=r}render(e,r){let t=this.g,n=t.gl;if(!t.ok){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}this.cov||(this.cov=t.target(this.w,this.h,{float:!1}));let i=this.inputs,a=this.clock.tick(r),s=Math.max(0,Math.min(5,Math.round(x(i,"form",0)))),u=s>=3,l=Math.max(16,Math.min(256,x(i,"count",200))),h=s===0||s===2?Math.round(l):s===1?Math.max(6,Math.min(56,Math.round(l/5))):Math.max(64,Math.min(16384,Math.round(l*l/(s===5?3.3:4)))),c=s===2?Math.max(12,Math.min(128,Math.round(l/2))):Math.max(8,Math.min(64,Math.round(l/5))),f=Math.max(16,Math.min(128,Math.round(l/2))),p=s===0?h*h:s===1?h*h*h:s===2?h*c:s===4?c*f:h,m=s===2?Gi*2.5/h:Gi/(s===1||s===0?h:200);this.cellS>0&&Math.abs(this.cellS-m)>1e-9&&(this.cam=[Qt(this.cam[0]*this.cellS/m),Qt(this.cam[1]*this.cellS/m),Qt(this.cam[2]*this.cellS/m)]),this.cellS=m;let g=Math.max(-1,Math.min(1,x(i,"tilt",.45)))*gc,v=x(i,"spin",0)*.5;this.yaw=(this.yaw+v*a)%(Math.PI*2);let b=x(i,"turn",0)*Math.PI+this.yaw,y=wa(b,g),S=x(i,"fly",.15)*6,w=s===0?zi([y.f[0],0,y.f[2]]).map(me=>me*S):s===2?[0,0,-S]:u?[0,0,0]:y.f.map(me=>me*S);this.cam[0]=Qt(this.cam[0]+w[0]*a/m),this.cam[2]=Qt(this.cam[2]+w[2]*a/m),s===1&&(this.cam[1]=Qt(this.cam[1]+w[1]*a/m));let T=Math.max(.3,x(i,"height",10)),_=x(i,"fly",.15)*1.2;u&&(this.rot=(this.rot+_*a)%(Math.PI*200),this.stream=(this.stream+_*.04*a)%1);let U=Math.max(0,Math.min(1,x(i,"irregular",0))),V=Math.max(0,Math.min(1,x(i,"evolve",.25)));this.evolvePh=(this.evolvePh+V*a)%xa;let O=x(i,"pace",.3);this.ripplePh=(this.ripplePh+O*2*Math.PI*a)%(Math.PI*2),this.swellPh=(this.swellPh+O*.6*a)%5120;let F=Math.max(0,Math.min(1,x(i,"lens",.6))),R=.6*Math.pow(10,1-F),P=1+19*Math.max(0,Math.min(1,x(i,"reach",.3))),E;if(s===0){let me=Math.min(Gi*.3,T/Math.tan(Math.max(.08,g))),we=zi([y.f[0],0,y.f[2]]);E=[we[0]*me,0,we[2]*me]}else{let me=P*2.5+2;E=[y.f[0]*me,y.f[1]*me,y.f[2]*me]}let I=Math.max(0,Math.min(1,x(i,"streak",0)))*.5,G=wa(b-v*I,g),B=[w[0]*I,w[1]*I,w[2]*I],q=Te()>0,re=It*(.6+T*.27)*(q&&u?1.8:1),Z=[-y.f[0]*re,-y.f[1]*re,-y.f[2]*re],W=[-G.f[0]*re,-G.f[1]*re,-G.f[2]*re],j=s===4?It*.75:s===5?It*.8:It,C=s===4||s===5?j*1.4:j,Q=Math.max(0,Math.min(1,x(i,"fog",.35))),oe=Math.max(0,x(i,"size",.35)),he=s===3?It*Math.sqrt(4*Math.PI/h):s===4?2*Math.PI*It*.75*.4/c:s===5?It*.8*1.4*Math.sqrt(Math.PI/h)*1.6:m,ue=oe*(s===1?.08:.5)*he;n.bindFramebuffer(n.FRAMEBUFFER,this.cov.fbo),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT);let se=this.audioTex&&x(i,"audio",0)>.001?1:0,Fe=this.sideTex&&x(i,"side",0)>.001?1:0;this.dots.use().i1("uForm",s).i1("uN",h).f1("uS",m).i1("uNA",c).i1("uNB",f).f1("uR0",s===2?T:j).f1("uDist",re).f1("uExt",C).f3("uCamW",...Z).f3("uCamWP",...W).f1("uRot",this.rot).f1("uRotP",this.rot-_*I).f1("uStream",this.stream).f1("uStreamP",this.stream-_*.04*I).f3("uFace",-y.f[0],-y.f[1],-y.f[2]).f3("uCam",this.cam[0],s===0?T:this.cam[1],this.cam[2]).f3("uRight",...y.r).f3("uUp",...y.u).f3("uBack",...y.b).f3("uRightP",...G.r).f3("uUpP",...G.u).f3("uBackP",...G.b).f3("uDelta",...B).f1("uF",R).f2("uRes",this.w,this.h).f1("uDot",ue).f1("uVary",Math.max(0,Math.min(1,x(i,"vary",.2)))).f1("uJitter",Math.max(0,Math.min(1,x(i,"jitter",0)))).f3("uWell",...E).f1("uWellAmt",Math.max(0,x(i,"well",.5))).f1("uReach",P).f1("uReach01",Math.max(0,Math.min(1,x(i,"reach",.3)))).i1("uSquare",q?1:0).f1("uRipple",Math.max(0,x(i,"ripple",.3))).f1("uRings",Math.max(.25,x(i,"rings",3))).f1("uRipplePh",this.ripplePh).f1("uSwell",Math.max(0,x(i,"swell",0))).f1("uSwellPh",this.swellPh).f1("uAudio",Math.max(0,x(i,"audio",0))).f1("uSide",Math.max(0,Math.min(1,x(i,"side",0)))).f1("uFogStart",.98-.9*Q).f1("uEdge",.8).i1("uHasAudio",se).i1("uHasSide",Fe).f1("uBlobExt",1+bc*U).f1("uIrr",U).f1("uEvolve",this.evolvePh).i1("uAudioTex",0).i1("uSideTex",1),t.bind(0,se?this.audioTex:this.blank()),t.bind(1,Fe?this.sideTex:this.blank()),n.bindVertexArray(t.pointVao),n.enable(n.BLEND),n.blendEquation(n.MAX),n.blendFunc(n.ONE,n.ONE),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,p),n.disable(n.BLEND),n.blendEquation(n.FUNC_ADD),n.bindVertexArray(null);let[Ke,Ne,He]=ce(i,"ink",[.92,.94,.95]),Pe=i.ground,ge=Array.isArray(Pe)&&Pe.length>=4?Pe:[.02,.02,.025,1];this.show.use().i1("uCov",0).f3("uInk",Ke,Ne,He).f4("uGround",ge[0],ge[1],ge[2],ge[3]),t.bind(0,this.cov.tex),t.bind(1,null),t.draw(e,this.w,this.h),t.done(2)}dispose(){this.g.freeTarget(this.cov),this.cov=null,this.blankTex&&this.g.gl.deleteTexture(this.blankTex),this.blankTex=null,this.g.dispose()}};var Dn=()=>120;function Cn(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}function gt(...o){let e=2166136261;for(let r of o)e^=Math.floor(r)>>>0,e=Math.imul(e,16777619)>>>0,e^=e>>>13,e=Math.imul(e,1540483477)>>>0,e^=e>>>15;return e>>>0}function Ea(o,e,r,t){let n=t/2;switch(o){case 1:return e<n;case 2:return r<n;case 3:case 5:return e<n&&r<n;case 4:return e<n;default:return!0}}function Ma(o,e,r){if(r===0)return;let t=e/2;for(let n=0;n<e;n++)for(let i=0;i<e;i++){if(!Ea(r,i,n,e))continue;let a=o[n*e+i],s=e-1-i,u=e-1-n;switch(r){case 1:o[n*e+s]=a;break;case 2:o[u*e+i]=a;break;case 3:o[n*e+s]=a,o[u*e+i]=a,o[u*e+s]=a;break;case 4:o[u*e+s]=a;break;case 5:o[i*e+(e-1-n)]=a,o[u*e+s]=a,o[(e-1-i)*e+n]=a;break}}}function xc(o,e){let r=o.C,t=r/2,n=Math.max(2,Math.round(o.margin*r)),i=new Uint8Array(r*r),a=new Uint8Array(r*r),s=o.split*.22,u=o.sym===1||o.sym===3||o.sym===4||o.sym===5,l=o.sym===2||o.sym===3||o.sym===5;for(let f=0;f<r;f++)for(let p=0;p<r;p++){if(!Ea(o.sym,p,f,r)||p<n||f<n||p>=r-n||f>=r-n)continue;let m=(p+.5-t)/t,g=(f+.5-t)/t,v=o.density*(1.08-.3*(m*m+g*g));u&&Math.abs(m)<s&&(v*=1-o.split*.9),l&&Math.abs(g)<s&&(v*=1-o.split*.9),i[f*r+p]=e()<v?1:0}Ma(i,r,o.sym);let h=Math.round(o.birth),c=Math.round(o.survive);for(let f=0;f<Math.round(o.steps);f++){for(let m=0;m<r;m++)for(let g=0;g<r;g++){let v=0;for(let S=-1;S<=1;S++){let w=m+S;if(w<0||w>=r)continue;let T=w*r;for(let _=-1;_<=1;_++){if(!_&&!S)continue;let U=g+_;U<0||U>=r||(v+=i[T+U])}}let b=m*r+g,y=i[b]?v>=c:v>=h;a[b]=y&&g>=n&&m>=n&&g<r-n&&m<r-n?1:0}Ma(a,r,o.sym);let p=i;i=a,a=p}return i}var vt=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];function Vi(o,e,r){switch(o){case 1:return e<13;case 2:return r<13;case 3:case 5:return e<13&&r<13;case 4:return e<13;default:return!0}}function yc(o){let e=(r,t)=>[r,t];switch(o){case 1:return[e,(r,t)=>[-r,t]];case 2:return[e,(r,t)=>[r,-t]];case 3:return[e,(r,t)=>[-r,t],(r,t)=>[r,-t],(r,t)=>[-r,-t]];case 4:return[e,(r,t)=>[-r,-t]];case 5:return[e,(r,t)=>[-t,r],(r,t)=>[-r,-t],(r,t)=>[t,-r]];default:return[e]}}var qi=class{constructor(e){this.out=e}n=0;full(){return this.n>=320}push(e,r,t,n,i,a,s,u,l,h,c,f){if(this.n>=320)return;let p=this.n*12,m=this.out;m[p]=e,m[p+1]=r,m[p+2]=t,m[p+3]=n,m[p+4]=i,m[p+5]=a,m[p+6]=s,m[p+7]=u,m[p+8]=l,m[p+9]=h,m[p+10]=c,m[p+11]=f,this.n++}};function On(o,e,r,t,n,i,a=0,s=1){if(e.length<2)return;let u=0,l=[0];for(let c=1;c<e.length;c++)u+=Math.hypot(e[c][0]-e[c-1][0],e[c][1]-e[c-1][1]),l.push(u);if(u<=0)return;let h=26;for(let c of yc(r)){for(let f=1;f<e.length;f++){let[p,m]=c(e[f-1][0]/h-.5,e[f-1][1]/h-.5),[g,v]=c(e[f][0]/h-.5,e[f][1]/h-.5);o.push(p,m,g,v,a+l[f-1]/u*s,a+l[f]/u*s,t,0,l[f-1],l[f],u,i)}if(n>0){let f=e[e.length-1],[p,m]=c(f[0]/h-.5,f[1]/h-.5);o.push(p,m,p,m,a+s,a+s,1,n>1.5?2:1,u,u,u,i)}}}function wc(o,e){let r=o.length,t=[],n=i=>{let a=o[i+1][0]-o[i][0],s=o[i+1][1]-o[i][1],u=Math.hypot(a,s)||1;return[-s/u,a/u]};for(let i=0;i<r;i++){let a;if(i===0)a=n(0);else if(i===r-1)a=n(r-2);else{let s=n(i-1),u=n(i),l=s[0]+u[0],h=s[1]+u[1],c=Math.hypot(l,h)||1,f=l/c,p=h/c,m=Math.max(.5,f*s[0]+p*s[1]);a=[f/m,p/m]}t.push([o[i][0]+a[0]*e,o[i][1]+a[1]*e])}return t}function Mc(o,e,r,t){let n=o.C,i=26,a=i/2,s=r()<o.frame,u=s?2.5:1,l=i-u,h=new Uint8Array((i+1)*(i+1)),c=(y,S)=>y>=u&&S>=u&&y<=l&&S<=l&&Vi(o.sym,y,S)&&!h[S*(i+1)+y],f=(y,S,w)=>{for(let T=S-w;T<=S+w;T++)for(let _=y-w;_<=y+w;_++)_>=0&&T>=0&&_<=i&&T<=i&&(h[T*(i+1)+_]=1)},p=[];for(let y=1;y<n-1;y++)for(let S=1;S<n-1;S++){let w=y*n+S;if(!e[w]||e[w-1]&&e[w+1]&&e[w-n]&&e[w+n])continue;let T=Math.round((S+.5)/n*i),_=Math.round((y+.5)/n*i);Vi(o.sym,T,_)&&p.push([T,_])}let m=o.sym===3||o.sym===5?4:o.sym===0?1:2,g=Math.round(o.traces*(m>=4?4:m===2?6:10)*(.6+r()*.8)),v=Math.max(1,Math.min(4,Math.round(o.bundle))),b=0;for(let y=0;b<g&&y<g*6&&p.length&&!t.full();y++){let S=p[Math.floor(r()*p.length)],[w,T]=S;if(h[T*(i+1)+w])continue;let _=w-a,U=T-a,V=Math.atan2(U,_);r()<.65&&(V=Math.round(V/(Math.PI/2))*(Math.PI/2));let O=(Math.round(V/(Math.PI/4))%8+8)%8,F=Math.round(4+o.length*(8+r()*18)),R=[[w,T]],P=0,E=2+Math.floor(r()*4),I=0,G=[[w,T]];for(;I<F;){if(P>=E&&r()<o.turns){let C=r()<.5?1:-1,Q=r()<.75?1:2,oe=((O+C*Q)%8+8)%8,he=w-a,ue=T-a,se=Math.hypot(he,ue)||1;(vt[oe][0]*he+vt[oe][1]*ue)/(se*Math.hypot(vt[oe][0],vt[oe][1]))>-.35&&(O=oe,R.push([w,T]),P=0,E=2+Math.floor(r()*5))}let W=w+vt[O][0],j=T+vt[O][1];if(!c(W,j)){let C=!1;for(let Q of r()<.5?[1,-1,2,-2]:[-1,1,-2,2]){let oe=((O+Q)%8+8)%8,he=w+vt[oe][0],ue=T+vt[oe][1];if(c(he,ue)){O=oe,R.push([w,T]),P=0,W=he,j=ue,C=!0;break}}if(!C)break}w=W,T=j,G.push([w,T]),P++,I++}if(I<2)continue;R.push([w,T]);let B=[R[0]];for(let W=1;W<R.length;W++){let j=B[B.length-1];(j[0]!==R[W][0]||j[1]!==R[W][1])&&B.push(R[W])}if(B.length<2)continue;for(let W of G)f(W[0],W[1],v>1?v:0);let q=r(),re=r()<.22?2:1;On(t,B,o.sym,1,re,q);let Z=r()<.5?1:-1;for(let W=1;W<v;W++){let j=wc(B,Z*W*.95),C=!0;for(let Q of j){let oe=Math.round(Q[0]),he=Math.round(Q[1]);if(Q[0]<u-.2||Q[1]<u-.2||Q[0]>l+.2||Q[1]>l+.2||!Vi(o.sym,oe,he)){C=!1;break}}C&&On(t,j,o.sym,1,1,r())}b++}s&&Ec(o,r,t)}function Ec(o,e,r){let t=e()<.5,n=e()<.5?2:1,i=26;for(let a=0;a<n;a++){let s=i/2-.9-a*.85,u=t?s*.32:0,l=i/2,h=t?[[l,l+s],[l+s-u,l+s],[l+s,l+s-u],[l+s,l-s+u],[l+s-u,l-s],[l,l-s]]:[[l,l+s],[l+s,l+s],[l+s,l-s],[l,l-s]],c=e();if(On(r,h,1,.85,0,c,.15,.85),a===0&&e()<.7){let f=t?[h[1],h[2],h[3],h[4]]:[h[1],h[2]];for(let p of f){let m=p[0]+(p[0]>l?-1.6:1.6),g=p[1]+(p[1]>l?-1.6:1.6);On(r,[[p[0],p[1]],[m,g]],1,.85,1,e(),.6,.4)}}}}function Aa(o,e,r){let t={...o,C:Math.max(8,Math.min(64,Math.round(o.C/2)*2))},n=r??new Float32Array(320*12),i=new Uint8Array(0),a=0;for(let l=0;l<4;l++){let h=Cn(gt(e,l));i=xc({...t,density:Math.min(.9,t.density+l*.07)},h),a=0;for(let c=0;c<i.length;c++)a+=i[c];if(a>=i.length*.035)break}let s=Cn(gt(e,77)),u=new qi(n);Mc(t,i,s,u);for(let l=u.n;l<320;l++)n[l*12+7]=-1;return{C:t.C,cells:i,segs:n,nseg:u.n,alive:a}}var xe=224,Pc=96,Xi=24,bt=32768,xt=12,Wi=4096,_c=65536,Hi=16,Ta=Pc+Xi+2,Nc=0,Zt=1,kc=2;var Ra=4,Fa=[0,.25,.5,1,2,4],fe=o=>o<0?0:o>1?1:o,ji=`
uniform sampler2D uSide;
uniform float uSideAmt;
uniform float uHw;
float sideAt(vec2 c, vec2 h) {
  if (uSideAmt <= 0.0) return 1.0;
  vec2 uv = vec2(c.x / (2.0 * uHw) + 0.5, c.y + 0.5);
  vec2 d = vec2(h.x / (2.0 * uHw), h.y) * 0.5;
  vec3 w = vec3(0.299, 0.587, 0.114);
  float s = dot(textureLod(uSide, uv, 0.0).rgb, w);
  s += dot(textureLod(uSide, uv + vec2(d.x, d.y), 0.0).rgb, w);
  s += dot(textureLod(uSide, uv + vec2(-d.x, d.y), 0.0).rgb, w);
  s += dot(textureLod(uSide, uv + vec2(d.x, -d.y), 0.0).rgb, w);
  s += dot(textureLod(uSide, uv + vec2(-d.x, -d.y), 0.0).rgb, w);
  return s / 5.0;
}`,Yi="const vec2 CORNER[6] = vec2[6](vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, 1.0));",Lc=`#version 300 es
precision highp float;
precision highp sampler2D;
layout(location = 0) in vec4 i0; // rect : center x y, half w h
layout(location = 1) in vec4 i1; // old slot, new slot, morph 0..1, style
layout(location = 2) in vec4 i2; // old cells across, new cells across, weight, alpha
layout(location = 3) in vec4 i3; // r g b -
uniform float uPx;
${ji}
${Yi}
out vec2 vUV;
flat out vec4 vSl;
flat out vec4 vC;
flat out vec3 vCol;
void main() {
  vec2 c = CORNER[gl_VertexID];
  vec2 h = i0.zw;
  float ex = uPx * 1.5;
  vec2 w = i0.xy + c * (h + ex);
  vUV = (w - i0.xy) / (2.0 * h) + 0.5;
  float wt = i2.z;
  float a = i2.w;
  if (uSideAmt > 0.0) {
    float b = sideAt(i0.xy, h);
    wt += uSideAmt * (b - 0.5) * 1.4;
    a *= mix(1.0, smoothstep(0.03, 0.22, b), uSideAmt);
  }
  float th = clamp(0.5 - wt * 0.35, 0.06, 0.94);
  gl_Position = vec4(w.x / uHw, w.y * 2.0, 0.0, 1.0);
  if (a <= 0.0 || h.x <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vSl = i1;
  vC = vec4(i2.xy, th, a);
  vCol = i3.rgb;
}`,Ic=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
uniform sampler2DArray uCells;
uniform float uRound;
uniform int uLook;
uniform float uDots;
uniform float uDotSize;
uniform float uOutline;
in vec2 vUV;
flat in vec4 vSl;
flat in vec4 vC;
flat in vec3 vCol;
out vec4 o;
float tex(float L, vec2 g) { return texture(uCells, vec3(g / ${64 .toFixed(1)}, L)).r; }
float near(float L, vec2 g) { return texelFetch(uCells, ivec3(ivec2(clamp(floor(g), 0.0, ${63 .toFixed(1)})), int(L)), 0).r; }
// the cubic B-spline from four bilinear taps
float cubic(float L, vec2 g) {
  vec2 x = g - 0.5;
  vec2 i = floor(x);
  vec2 f = x - i;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 h0 = i - 0.5 + w1 / g0;
  vec2 h1 = i + 1.5 + w3 / g1;
  float a = tex(L, vec2(h0.x, h0.y)), b = tex(L, vec2(h1.x, h0.y));
  float c = tex(L, vec2(h0.x, h1.y)), d = tex(L, vec2(h1.x, h1.y));
  return g0.y * (g0.x * a + g1.x * b) + g1.y * (g0.x * c + g1.x * d);
}
float F(float L, float C, vec2 uv, vec2 duv) {
  if (L < 0.0) return 0.0;
  vec2 g = uv * C;
  vec2 dg = duv * C * 0.25;
  if (uRound < 0.5) {
    float n = 0.25 * (near(L, g + vec2(-dg.x, -dg.y)) + near(L, g + vec2(dg.x, -dg.y)) + near(L, g + vec2(-dg.x, dg.y)) + near(L, g + vec2(dg.x, dg.y)));
    return mix(n, tex(L, g), uRound * 2.0);
  }
  return mix(tex(L, g), cubic(L, g), uRound * 2.0 - 1.0);
}
// signed : > 0 inside the body, through the morph
float sdAt(vec2 uv, vec2 duv) {
  float e = vSl.z;
  float st = vSl.w;
  float th = vC.z;
  float f0 = F(vSl.x, vC.x, uv, duv);
  float f1 = F(vSl.y, vC.y, uv, duv);
  if (st < 1.5) return mix(f0, f1, smoothstep(0.0, 1.0, e)) - th;
  if (st < 2.5) return max(f0 - th - smoothstep(0.0, 0.14, e) * 0.8, f1 - th - (1.0 - smoothstep(0.86, 1.0, e)) * 0.8);
  if (st < 3.5) return (uv.y > 1.0 - e ? f1 : f0) - th;
  return e < 0.5 ? f0 - th - smoothstep(0.0, 0.5, e) * 0.6 : f1 - th - (1.0 - smoothstep(0.5, 1.0, e)) * 0.6;
}
void main() {
  vec2 duv = fwidth(vUV);
  float a;
  if (uLook == 2) {
    // a dot matrix : one square dot where the body covers its center
    vec2 q = vUV * uDots;
    vec2 cc = (floor(q) + 0.5) / uDots;
    float present = step(0.0, sdAt(cc, vec2(0.0)));
    vec2 l = fract(q) - 0.5;
    float hf = 0.5 * uDotSize;
    float r = hf * 0.3;
    float dd = length(max(abs(l) - (hf - r), 0.0)) - r;
    float px = max(fwidth(q.x), 1e-5);
    a = present * clamp(-dd / px + 0.5, 0.0, 1.0);
    if (any(lessThan(cc, vec2(0.0))) || any(greaterThan(cc, vec2(1.0)))) a = 0.0;
  } else {
    float f = sdAt(vUV, duv);
    float fw = max(fwidth(f), 1e-5);
    if (uLook == 1) a = clamp(uOutline - abs(f / fw) + 0.5, 0.0, 1.0);
    else a = clamp(f / fw + 0.5, 0.0, 1.0);
  }
  // the scan's line
  if (vSl.w > 2.5 && vSl.w < 3.5 && vSl.z > 0.0 && vSl.z < 1.0) {
    float ly = abs(vUV.y - (1.0 - vSl.z)) / max(duv.y, 1e-5);
    float inx = step(0.0, vUV.x) * step(vUV.x, 1.0);
    a = max(a, clamp(1.2 - ly, 0.0, 1.0) * 0.85 * inx);
  }
  a *= vC.w;
  o = vec4(vCol * a, a);
}`,Dc=`#version 300 es
precision highp float;
precision highp sampler2D;
layout(location = 0) in vec4 t0; // a.xy b.xy (glyph-local, -0.5..0.5)
layout(location = 1) in vec4 t1; // grow from, grow to, width, kind
layout(location = 2) in vec4 t2; // length along from, to, trace length, seed
uniform highp sampler2D uSlots;
uniform float uPx;
uniform float uLine;
uniform float uPad;
uniform float uSignal;
uniform int uRow; // 0 : the slot's place; 3 : its big copy
${ji}
${Yi}
out vec2 vP;
flat out vec4 vAB;
flat out vec4 vK; // kind, half width, pad radius, alpha
flat out vec4 vS; // s from, s to (shown), trace length, seed
flat out vec4 vX; // lattice step (world), -, -, -
flat out vec3 vCol;
void main() {
  int slot = gl_InstanceID / ${320};
  vec4 rect = texelFetch(uSlots, ivec2(slot, uRow), 0);
  vec4 st = texelFetch(uSlots, ivec2(slot, 1), 0);
  vec4 cl = texelFetch(uSlots, ivec2(slot, 2), 0);
  float kind = t1.w;
  float p = st.x;
  float alpha = st.y;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vK = vec4(-1.0);
  if (kind < -0.5 || alpha <= 0.0 || rect.z <= 0.0) return;
  if (uSideAmt > 0.0) alpha *= mix(1.0, smoothstep(0.03, 0.22, sideAt(rect.xy, rect.zw)), uSideAmt);
  float gs = 2.0 * min(rect.z, rect.w);
  // (thinner than the glyph's size on a big glyph : a trace stays a fine line)
  float hw = max(uLine * (gs * 0.0024 + 0.0011) * t1.z, uPx * 0.6);
  vec2 A = rect.xy + t0.xy * 2.0 * rect.zw;
  vec2 B = rect.xy + t0.zw * 2.0 * rect.zw;
  vec4 S = t2;
  float pr = 0.0;
  if (kind < 0.5) {
    float f = clamp((p - t1.x) / max(t1.y - t1.x, 1e-4), 0.0, 1.0);
    if (f <= 0.0) return;
    B = mix(A, B, f);
    S.y = mix(t2.x, t2.y, f);
  } else {
    float k = smoothstep(t1.x - 0.04, t1.x, p);
    if (k <= 0.0) return;
    pr = max(hw * (1.7 + uPad * 3.4) * k, uPx * 0.9);
  }
  float ext = max(max(hw * (uSignal > 0.0 ? 2.4 : 1.0), pr), uPx) + uPx * 1.5;
  vec2 c = CORNER[gl_VertexID];
  vec2 d = B - A;
  float L = length(d);
  vec2 dir = L > 1e-6 ? d / L : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  vec2 w = (A + B) * 0.5 + dir * c.x * (L * 0.5 + ext) + nrm * c.y * ext;
  gl_Position = vec4(w.x / uHw, w.y * 2.0, 0.0, 1.0);
  vP = w;
  vAB = vec4(A, B);
  vK = vec4(kind, hw, pr, alpha);
  vS = S;
  vX = vec4(gs / ${26 .toFixed(1)}, 0.0, 0.0, 0.0);
  vCol = cl.rgb;
}`,Cc=`#version 300 es
precision highp float;
uniform float uPx;
uniform float uRun; // how far the signals ran (the speed integrated on the CPU)
uniform float uSignal;
in vec2 vP;
flat in vec4 vAB;
flat in vec4 vK;
flat in vec4 vS;
flat in vec4 vX;
flat in vec3 vCol;
out vec4 o;
void main() {
  if (vK.x < -0.5) discard;
  vec2 A = vAB.xy, B = vAB.zw;
  float a;
  if (vK.x < 0.5) {
    vec2 ab = B - A;
    float l2 = max(dot(ab, ab), 1e-12);
    float t = clamp(dot(vP - A, ab) / l2, 0.0, 1.0);
    float d = length(vP - A - ab * t);
    a = clamp((vK.y - d) / uPx + 0.5, 0.0, 1.0);
    if (vS.w < uSignal && vS.z > 0.0) {
      // a signal running out along the trace, from the body to its pad
      float s = mix(vS.x, vS.y, t);
      float bead = fract(uRun / max(vS.z, 1.0) + vS.w) * vS.z;
      float ds = (s - bead) * vX.x;
      float r = vK.y * 2.2;
      float bd = length(vec2(ds, d));
      a = max(a, clamp((r - bd) / uPx + 0.5, 0.0, 1.0));
    }
  } else {
    float d = length(vP - A);
    if (vK.x < 1.5) a = clamp((vK.z - d) / uPx + 0.5, 0.0, 1.0);
    else a = clamp((vK.y * 1.1 - abs(d - vK.z * 0.78)) / uPx + 0.5, 0.0, 1.0);
  }
  a *= vK.w;
  if (a <= 0.0) discard;
  o = vec4(vCol * a, a);
}`,Oc=`#version 300 es
precision highp float;
precision highp sampler2D;
layout(location = 0) in vec4 d0; // from xy, to xy (glyph-local)
layout(location = 1) in vec4 d1; // delay, bulge, slot, birth
layout(location = 2) in vec4 d2; // duration, pitch, -, -
uniform highp sampler2D uSlots;
uniform float uT;
uniform float uPx;
uniform float uDotSize;
uniform int uRow;
${ji}
${Yi}
out vec2 vL;
flat out vec4 vK;
flat out vec3 vCol;
void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vK = vec4(0.0);
  float e = (uT - d1.w) / max(d2.x, 1e-3);
  if (e <= 0.0 || e >= 1.0) return;
  int slot = int(d1.z + 0.5);
  vec4 rect = texelFetch(uSlots, ivec2(slot, uRow), 0);
  vec4 st = texelFetch(uSlots, ivec2(slot, 1), 0);
  vec4 cl = texelFetch(uSlots, ivec2(slot, 2), 0);
  if (rect.z <= 0.0 || st.y <= 0.0) return;
  float lp = clamp((e - d1.x) / 0.62, 0.0, 1.0);
  float k = lp * lp * (3.0 - 2.0 * lp);
  vec2 a = d0.xy, b = d0.zw;
  vec2 ab = b - a;
  vec2 pos = mix(a, b, k) + vec2(-ab.y, ab.x) * d1.y * sin(3.14159 * k);
  float alpha = smoothstep(0.0, 0.08, e) * (1.0 - smoothstep(0.92, 1.0, e)) * st.y;
  if (uSideAmt > 0.0) alpha *= mix(1.0, smoothstep(0.03, 0.22, sideAt(rect.xy, rect.zw)), uSideAmt);
  vec2 h = 0.5 * uDotSize * d2.y * 2.0 * rect.zw + uPx;
  vec2 c = CORNER[gl_VertexID];
  vec2 w = rect.xy + pos * 2.0 * rect.zw + c * h;
  gl_Position = vec4(w.x / uHw, w.y * 2.0, 0.0, 1.0);
  vL = c * h;
  vK = vec4(h - uPx, alpha, 0.0);
  vCol = cl.rgb;
}`,Uc=`#version 300 es
precision highp float;
uniform float uPx;
in vec2 vL;
flat in vec4 vK;
flat in vec3 vCol;
out vec4 o;
void main() {
  vec2 hf = vK.xy;
  float r = min(hf.x, hf.y) * 0.3;
  float dd = length(max(abs(vL) - (hf - r), 0.0)) - r;
  float a = clamp(-dd / uPx + 0.5, 0.0, 1.0) * vK.z;
  if (a <= 0.0) discard;
  o = vec4(vCol * a, a);
}`,Bc=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPic;
out vec4 o;
void main() {
  vec4 c = texelFetch(uPic, ivec2(gl_FragCoord.xy), 0);
  o = c.a > 0.0 ? vec4(c.rgb / c.a, c.a) : vec4(0.0);
}`,Pa=new WeakMap,Un=null;function Gc(){if(!Un){Un=new Float32Array(xe*320*12);for(let o=0;o<xe*320;o++)Un[o*12+7]=-1}return Un}function zc(o){let e=st(),r=Pa.get(o);return(!r||r.gen!==e)&&(r={gen:e,item:new pt(o,Ic,"automata",Lc),trace:new pt(o,Cc,"automata",Dc),dot:new pt(o,Uc,"automata",Oc),show:new pt(o,Bc,"automata")},Pa.set(o,r)),r}function Vc(o,e,r){let t=l=>[Math.min(r-1,Math.max(0,Math.floor((l[0]+.5)*r))),Math.min(r-1,Math.max(0,Math.floor((l[1]+.5)*r)))],n=new Int32Array(r*r).fill(-1);e.forEach((l,h)=>{let[c,f]=t(l);n[f*r+c]=h});let i=new Uint8Array(e.length),a=[],s=o.map((l,h)=>h);for(let l=s.length-1;l>0;l--){let h=Math.floor(Math.random()*(l+1));[s[l],s[h]]=[s[h],s[l]]}let u=0;for(let l of s){let[h,c]=t(o[l]),f=-1;for(let p=0;p<=10&&f<0;p++)for(let m=-p;m<=p&&f<0;m++)for(let g=-p;g<=p;g++){if(Math.max(Math.abs(g),Math.abs(m))!==p)continue;let v=h+g,b=c+m;if(v<0||b<0||v>=r||b>=r)continue;let y=n[b*r+v];if(y>=0&&!i[y]){f=y;break}}if(f<0){for(;u<e.length&&i[u];)u++;f=u<e.length?u:Math.floor(Math.random()*e.length)}i[f]=1,a.push([o[l],e[f]])}for(let l=0;l<e.length;l++){if(i[l])continue;let h=0,c=1e9;for(let f=0;f<o.length;f++){let p=(o[f][0]-e[l][0])**2+(o[f][1]-e[l][1])**2;p<c&&(c=p,h=f)}a.push([o[h],e[l]])}return a}function _a(o,e){if(Math.abs(e)<1e-4)return o;let r=Math.cos(e*6.2832),t=Math.sin(e*6.2832),n=1/3,i=Math.sqrt(1/3),a=(h,c,f)=>h*(r+(1-r)*n)+c*((1-r)*n-i*t)+f*((1-r)*n+i*t),[s,u,l]=o;return[fe(a(s,u,l)),fe(a(u,l,s)),fe(a(l,s,u))]}var Bn=class{constructor(e,r,t){this.w=r;this.h=t;this.g=new Ue(e,"automata");let n=zc(e);this.itemP=n.item,this.traceP=n.trace,this.dotP=n.dot,this.show=n.show,e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.cellTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D_ARRAY,this.cellTex),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.R8,64,64,xe),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.pixelStorei(e.UNPACK_ALIGNMENT,4),this.slotTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.slotTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,xe,4,0,e.RGBA,e.FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindTexture(e.TEXTURE_2D,null),this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.bindTexture(e.TEXTURE_2D,null);let i=(s,u,l)=>{let h=e.createVertexArray();e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,u,e.DYNAMIC_DRAW);for(let c=0;c<l;c++)e.enableVertexAttribArray(c),e.vertexAttribPointer(c,4,e.FLOAT,!1,l*16,c*16),e.vertexAttribDivisor(c,1);return e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),h};this.itemBuf=e.createBuffer(),this.itemVao=i(this.itemBuf,this.items.byteLength,4),this.segBuf=e.createBuffer(),this.segVao=i(this.segBuf,xe*320*12*4,3);let a=Gc();e.bindBuffer(e.ARRAY_BUFFER,this.segBuf),e.bufferSubData(e.ARRAY_BUFFER,0,a),e.bindBuffer(e.ARRAY_BUFFER,null),this.dotBuf=e.createBuffer(),this.dotVao=i(this.dotBuf,this.dots.byteLength,3);for(let s=0;s<xe;s++)this.slots.push({used:!1,C:0,cells:null}),this.freeSlots.push(xe-1-s)}g;itemP;traceP;dotP;show;cellTex;slotTex;blank;itemBuf;itemVao;segBuf;segVao;dotBuf;dotVao;items=new Float32Array(Ta*Hi);slotData=new Float32Array(xe*4*4);dots=new Float32Array(bt*xt);dotHead=0;dotTail=0;dotRanges=[];dotDirty=[];pic=null;clock=new Be;t=0;tBase=0;run=0;inputs={};side=null;slots=[];freeSlots=[];cells=[];history=[];histPushed=0;histShown=0;jobs=[];paramKey="";seedKey=-1;evPage=new Ee;evOne=new Ee;acc=0;beats=0;prevT=0;readPos=0;focusCell=0;firstFrame=!0;dt=1/60;hw=16/18;scratch=new Uint8Array(64*64);segScratch=new Float32Array(320*12);gen=st();update(e){this.inputs={...e}}setInput(e,r){this.inputs[e]=r}feed(e,r){this.side=r}pointer(e){if(e.phase!=="down")return;let r=(e.u-.5)*2*this.hw,t=e.v-.5;for(let n=0;n<this.cells.length;n++){let i=this.cells[n];if(Math.abs(r-i.rx)<=i.rhx*1.1&&Math.abs(t-i.ry)<=i.rhy*1.1){this.ask(n,0,!0);return}}}pointerHint(){return"click a glyph : a new one"}status(){return`${this.cells.length} glyph${this.cells.length===1?"":"s"}`}event(e){e==="page"?this.newPage():e==="glyph"&&this.newOne()}I(e,r){return x(this.inputs,e,r)}paramsFor(e,r){let t=(b,y)=>this.I(b,y),n=this.cols(),i=this.rows(),a=fe(t("vary",.5)),s=Math.round(t("varyBy",0)),u=Cn(gt(r,991)),l=e%n,h=Math.floor(e/n),c=()=>s===1?i>1?h/(i-1)*2-1+(u()-.5)*.3:u()*2-1:s===2&&n>1?l/(n-1)*2-1+(u()-.5)*.3:u()*2-1,f=c()*a,p=(u()*2-1)*a,m=c()*a,g=(u()*2-1)*a,v=Math.round(t("symmetry",6));if(v>=6){let b=u();v=b<.38?1:b<.8?3:b<.9?4:5}return{C:Math.round(t("detail",52)),density:Math.max(.15,Math.min(.85,t("density",.5)+f*.08)),birth:Math.max(1,Math.min(8,t("birth",5)+(p>.6?1:p<-.6?-1:0))),survive:Math.max(1,Math.min(8,t("survive",4))),steps:Math.max(0,Math.min(10,t("steps",2))),margin:Math.max(0,Math.min(.4,t("margin",.1))),split:fe(t("split",.25)+g*.3),sym:v,traces:fe(t("traces",.5)*(1+m*.8)),length:fe(t("length",.5)+p*.2),bundle:Math.max(1,Math.min(4,t("bundle",2))),turns:fe(t("turns",.5)),frame:fe(t("frame",.12)*(1+g*.6))}}cols(){return Math.max(1,Math.min(12,Math.round(this.I("cols",7))))}rows(){return Math.max(1,Math.min(8,Math.round(this.I("rows",4))))}genKey(){return["detail","density","birth","survive","steps","margin","split","symmetry","traces","length","bundle","turns","frame","vary","varyBy"].map(r=>{let t=this.I(r,0);return Math.round(t*200)/200}).join("|")}allocSlot(){let e=this.freeSlots.pop();return e===void 0?-1:(this.slots[e].used=!0,e)}freeSlot(e){e<0||!this.slots[e].used||(this.slots[e].used=!1,this.slots[e].cells=null,this.freeSlots.push(e))}writeSlot(e,r,t){let n=this.g.gl,i=Aa(r,t,this.segScratch),a=i.C,s=this.scratch;s.fill(0);for(let u=0;u<a;u++)for(let l=0;l<a;l++)s[u*64+l]=i.cells[u*a+l]?255:0;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.bindTexture(n.TEXTURE_2D_ARRAY,this.cellTex),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,e,64,64,1,n.RED,n.UNSIGNED_BYTE,s),n.bindTexture(n.TEXTURE_2D_ARRAY,null),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.bindBuffer(n.ARRAY_BUFFER,this.segBuf),n.bufferSubData(n.ARRAY_BUFFER,e*320*12*4,i.segs),n.bindBuffer(n.ARRAY_BUFFER,null),this.slots[e].C=a,this.slots[e].cells=i.cells}ask(e,r,t){e<0||e>=this.cells.length||this.jobs.some(n=>n.cell===e&&n.fresh===t)||this.jobs.push({cell:e,at:this.t+r,fresh:t})}minGap(){return Math.max(.36,this.morphTime()*1.05)}morphTime(){return Math.max(.06,Math.min(4,this.I("morphTime",.9)))}idle(e){let r=this.cells[e];return!!r&&r.prev<0&&this.t-r.lastAt>=this.minGap()&&!this.jobs.some(t=>t.cell===e)}nextCell(){let e=this.cells.length;if(!e)return-1;let r=Math.round(this.I("order",0));if(r===1||r===2){let i=(r===1?a=>a:this.waveOrder())(this.readPos%e);return this.idle(i)?(this.readPos=(this.readPos+1)%e,i):-1}let t=Math.floor(Math.random()*e);for(let n=0;n<e;n++){let i=(t+n)%e;if(this.idle(i))return i}return-1}waveCache=null;waveOrder(){let e=this.cells.length,r=this.cols();if(!this.waveCache||this.waveCache.n!==e||this.waveCache.cols!==r){let n=[...Array(e).keys()];n.sort((i,a)=>i%r+Math.floor(i/r)-(a%r+Math.floor(a/r))||i-a),this.waveCache={n:e,cols:r,order:n}}let t=this.waveCache.order;return n=>t[n%t.length]}newOne(){let e=this.nextCell();e>=0&&this.ask(e,0,!0)}newPage(){let e=this.cells.length,r=Math.max(.6,this.morphTime()),t=Math.round(this.I("order",0)),n=t===2?this.waveOrder():a=>a,i=[...Array(e).keys()];if(t===0)for(let a=e-1;a>0;a--){let s=Math.floor(Math.random()*(a+1));[i[a],i[s]]=[i[s],i[a]]}for(let a=0;a<e;a++){let s=t===0?i[a]:n(a),u=this.cells[s],l=Math.max(0,u.lastAt+this.minGap()-this.t);this.ask(s,l+(e>1?a/(e-1)*r:0),!0)}}layout(){let e=this.cols(),r=this.rows(),t=Math.round(this.I("layout",0)),n=this.hw,i=Te()>0?.68:1,a=.05,s=.05,u=-n+a,l=n-a,h=-.5+s,c=.5-s,f=t===1,p=.12;f&&(h+=p+.03);let m=t===2,g=0,v=0,b=0;if(m){let R=Math.min(c-h,(l-u)*.48);b=R/2,g=u+b,v=(h+c)/2,u+=R+.05}let y=l-u,S=c-h,w=y/e,T=S/r,_=Math.max(0,Math.min(.7,this.I("spacing",.18))),U=fe(this.I("stretch",0)),V=.5*Math.min(w,T)*(1-_),O=V+(.5*w*(1-_)-V)*U,F=V+(.5*T*(1-_)-V)*U;for(let R=0;R<this.cells.length;R++){let P=this.cells[R],E=u+(R%e+.5)*w,I=c-(Math.floor(R/e)+.5)*T;P.tx=E*i,P.ty=I*i,P.thx=O*i,P.thy=F*i}if(this.focusRect=m?[g*i,v*i,b*.9*i,b*.9*i]:null,f){let R=p*1.08,P=Math.max(4,Math.min(Xi,Math.floor((n-a)*2/R)));this.histRect={x0:-n+a,y:-.5+s+p/2,pitch:R,half:p*.42,n:P,S:i}}else this.histRect=null}focusRect=null;histRect=null;resize(){let e=this.cols()*this.rows();for(;this.cells.length>e;){let r=this.cells.pop();this.freeSlot(r.cur),this.freeSlot(r.prev)}for(this.jobs=this.jobs.filter(r=>r.cell<e);this.cells.length<e;){let r=this.cells.length;this.cells.push({cur:-1,prev:-1,t0:-1e9,dur:.5,style:Ra,gen:0,gseed:0,lastAt:-1e9,rx:0,ry:0,rhx:0,rhy:0,tx:0,ty:0,thx:0,thy:0,placed:!1,phase:gt(r,4441)%1e3/1e3,toHistory:!1,hue:0}),this.jobs.push({cell:r,at:this.t,fresh:!1})}this.readPos%=Math.max(1,e)}runJobs(e){if(!this.jobs.length)return;let r=performance.now(),t=Math.round(this.I("seed",1));this.jobs.sort((i,a)=>i.at-a.at);let n=[];for(let i of this.jobs){if(i.at>this.t||performance.now()-r>e||i.cell>=this.cells.length){n.push(i);continue}let a=this.cells[i.cell];if(a.prev>=0){n.push(i);continue}if(i.fresh&&this.t-a.lastAt<this.minGap()){n.push(i);continue}let s=this.allocSlot();if(s<0){n.push(i);continue}i.fresh&&a.gen++,a.gseed=gt(t,i.cell,a.gen),this.writeSlot(s,this.paramsFor(i.cell,a.gseed),a.gseed);let u=i.fresh,l=a.cur<0;a.prev>=0&&(this.freeSlot(a.prev),a.prev=-1),a.prev=a.cur,a.cur=s,a.t0=this.t,l&&this.firstFrame?(a.dur=0,a.style=Zt):l?(a.dur=.5,a.style=Ra):u?(a.style=Math.max(0,Math.min(4,Math.round(this.I("morph",Zt)))),a.dur=a.style===Nc?.06:this.morphTime(),a.lastAt=this.t,a.style===kc&&this.launchDots(a,a.prev,s),this.focusCell=i.cell):(a.style=Zt,a.dur=.3),a.toHistory=u&&!l}this.jobs=n}launchDots(e,r,t){let n=this.slots[r]?.cells,i=this.slots[t]?.cells;if(!n||!i)return;let a=Math.max(8,Math.min(64,Math.round(this.I("dots",28)))),s=(m,g)=>{let v=[];for(let b=0;b<a;b++)for(let y=0;y<a;y++){let S=Math.floor((y+.5)/a*g),w=Math.floor((b+.5)/a*g);m[w*g+S]&&v.push([(y+.5)/a-.5,(b+.5)/a-.5])}return v},u=s(n,this.slots[r].C),l=s(i,this.slots[t].C);if(!u.length||!l.length)return;let h=Vc(u,l,a),c=Math.min(1600,h.length);if(c>bt-(this.dotHead-this.dotTail))return;let f=this.morphTime(),p=this.dotHead;for(let m=0;m<c;m++){let[g,v]=h[Math.floor(m*h.length/c)],b=this.dotHead++%bt*xt,y=this.dots;y[b]=g[0],y[b+1]=g[1],y[b+2]=v[0],y[b+3]=v[1],y[b+4]=Math.random()*.3,y[b+5]=(Math.random()-.5)*.25,y[b+6]=t,y[b+7]=this.t-this.tBase,y[b+8]=f,y[b+9]=1/a,y[b+10]=0,y[b+11]=0}this.dotRanges.push({start:p,end:this.dotHead,until:this.t+f}),this.dotDirty.push([p,this.dotHead])}pushHistory(e){if(!this.histRect){this.freeSlot(e);return}for(this.history.unshift({slot:e,id:this.histPushed++});this.history.length>Xi;)this.freeSlot(this.history.pop().slot)}render(e,r){let n=this.g.gl;if(this.gen!==st()||!this.itemP.ok||!this.traceP.ok||!this.dotP.ok||!this.show.ok){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}let i=this.clock.tick(r);if(this.dt=i,this.t+=i,this.t-this.tBase>Wi){this.tBase+=Wi;for(let f=this.dotTail;f<this.dotHead;f++)this.dots[f%bt*xt+7]-=Wi;this.dotHead>this.dotTail&&this.dotDirty.push([this.dotTail,this.dotHead])}let a=Te()>0?.5:this.w/Math.max(1,this.h)/2;this.hw=a;let s=Math.round(this.I("seed",1));if(s!==this.seedKey){let f=this.seedKey>=0;this.seedKey=s;for(let p of this.cells)p.gen=0;if(f)for(let p=0;p<this.cells.length;p++)this.ask(p,p/Math.max(1,this.cells.length)*.5,!1)}this.resize(),this.layout();let u=this.genKey();if(u!==this.paramKey){let f=this.paramKey!=="";if(this.paramKey=u,f)for(let p=0;p<this.cells.length;p++)this.ask(p,0,!1)}this.evPage.fired(this.I("newPage",0))&&this.newPage(),this.evOne.fired(this.I("newGlyph",0))&&this.newOne();let l=Math.max(0,Math.min(6,this.I("rate",.6))),h=Math.max(0,Math.min(Fa.length-1,Math.round(this.I("sync",0))));if(h>0&&l>0){let f=Fa[h],p=Math.floor(this.beats/f);this.beats+=i*Dn()/60;let m=Math.min(2,Math.floor(this.beats/f)-p);for(let g=0;g<m;g++)this.newOne()}else if(l>0)for(this.acc=Math.min(2,this.acc+i*l);this.acc>=1;){let f=this.nextCell();if(f<0)break;this.ask(f,0,!0),this.acc-=1}else this.acc=0;let c=fe(this.I("hits",0));if(c>0){let f=de.feature("transient");f>.95&&this.prevT<=.95&&Math.random()<c&&this.newOne(),this.prevT=f}this.runJobs(this.firstFrame?6:3),this.firstFrame=!1;for(let f of this.cells){f.prev>=0&&this.t-f.t0>=f.dur&&(f.toHistory?this.pushHistory(f.prev):this.freeSlot(f.prev),f.prev=-1);let p=f.placed?1-Math.exp(-i/.12):1;f.placed=!0,f.rx+=(f.tx-f.rx)*p,f.ry+=(f.ty-f.ry)*p,f.rhx+=(f.thx-f.rhx)*p,f.rhy+=(f.thy-f.rhy)*p}for(;this.dotRanges.length&&this.dotRanges[0].until<this.t;)this.dotTail=this.dotRanges.shift().end;this.dotRanges.length||(this.dotTail=this.dotHead),this.draw(e)}draw(e){let r=this.g,t=r.gl,n=(E,I)=>this.I(E,I),i=ce(this.inputs,"ink",[1,1,1]),a=ce(this.inputs,"paper",[0,0,0]);n("invert",0)>.5&&([i,a]=[a,i]);let s=fe(n("ground",1)),u=fe(n("hue",0)),l=fe(n("breathe",.3)),h=fe(n("audio",0)),c=h>0?de.feature("level"):0,f=Math.max(-1,Math.min(1,n("weight",0)))+h*c*.9,p=this.slotData;p.fill(0);let m=(E,I,G,B,q)=>{E<0||(p[(0*xe+E)*4]=I[0],p[(0*xe+E)*4+1]=I[1],p[(0*xe+E)*4+2]=I[2],p[(0*xe+E)*4+3]=I[3],p[(1*xe+E)*4]=G,p[(1*xe+E)*4+1]=B,p[(2*xe+E)*4]=q[0],p[(2*xe+E)*4+1]=q[1],p[(2*xe+E)*4+2]=q[2])},g=(E,I)=>{if(!(E<0))for(let G=0;G<4;G++)p[(3*xe+E)*4+G]=I[G]},v=this.items,b=0,y=(E,I,G,B,q,re,Z,W)=>{if(b>=Ta)return;let j=b*Hi;v[j]=E[0],v[j+1]=E[1],v[j+2]=E[2],v[j+3]=E[3],v[j+4]=I,v[j+5]=G,v[j+6]=B,v[j+7]=q,v[j+8]=I>=0?this.slots[I].C:1,v[j+9]=G>=0?this.slots[G].C:1,v[j+10]=re,v[j+11]=Z,v[j+12]=W[0],v[j+13]=W[1],v[j+14]=W[2],v[j+15]=0,b++},S=(E,I)=>E.dur<=0?[0,1]:[1-fe(I/.35),fe((I-.35)/.65)];for(let E=0;E<this.cells.length;E++){let I=this.cells[E];if(I.cur<0)continue;let G=I.dur>0?fe((this.t-I.t0)/I.dur):1,B=[I.rx,I.ry,I.rhx,I.rhy],q=(gt(I.gseed,5)%1e3/1e3-.5)*u,re=_a(i,q),Z=f+l*.18*Math.sin((this.t*(.35+I.phase*.3)+I.phase)*6.2832),[W,j]=S(I,G),C=I.prev;y(B,C,I.cur,I.dur>0?G:1,I.dur>0?I.style:Zt,Z,1,re),m(I.cur,B,C>=0||I.dur>0?j:1,1,re),C>=0&&m(C,B,W,1,re)}if(this.focusRect&&this.cells.length){let E=this.cells[Math.min(this.focusCell,this.cells.length-1)];if(E.cur>=0){let I=E.dur>0?fe((this.t-E.t0)/E.dur):1,G=(gt(E.gseed,5)%1e3/1e3-.5)*u;y(this.focusRect,E.prev,E.cur,E.prev>=0?I:1,E.prev>=0?E.style:Zt,f,1,_a(i,G)),g(E.cur,this.focusRect),g(E.prev,this.focusRect)}}if(this.histRect){let E=this.histRect;this.histShown+=(this.histPushed-this.histShown)*(1-Math.exp(-this.dt/.18));for(let I of this.history){let G=this.histShown-1-I.id;if(G>E.n+.5)continue;let B=fe(Math.min(G+1,E.n-G)),q=[(E.x0+(G+.5)*E.pitch)*E.S,E.y*E.S,E.half*E.S,E.half*E.S];y(q,-1,I.slot,1,Zt,f,B,i),m(I.slot,q,1,B,i)}for(;this.history.length&&this.histShown-1-this.history[this.history.length-1].id>E.n+.6;)this.freeSlot(this.history.pop().slot)}if(t.bindTexture(t.TEXTURE_2D,this.slotTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,4,t.RGBA,t.FLOAT,p),t.bindTexture(t.TEXTURE_2D,null),t.bindBuffer(t.ARRAY_BUFFER,this.itemBuf),t.bufferSubData(t.ARRAY_BUFFER,0,v,0,b*Hi),this.dotDirty.length){t.bindBuffer(t.ARRAY_BUFFER,this.dotBuf);for(let[E,I]of this.dotDirty)for(let G=E;G<I;){let B=G%bt,q=Math.min(I-G,bt-B);t.bufferSubData(t.ARRAY_BUFFER,B*xt*4,this.dots,B*xt,q*xt),G+=q}this.dotDirty=[]}t.bindBuffer(t.ARRAY_BUFFER,null),this.pic||(this.pic=r.target(this.w,this.h,{float:!1})),t.bindFramebuffer(t.FRAMEBUFFER,this.pic.fbo),t.viewport(0,0,this.w,this.h),t.clearColor(a[0]*s,a[1]*s,a[2]*s,s),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let w=1/Math.max(1,this.h),T=this.side?fe(n("side",0)):0,_=Math.max(.2,Math.min(3,n("line",1))),U=Math.max(0,Math.min(2,Math.round(n("look",0)))),V=Math.max(8,Math.min(64,Math.round(n("dots",28)))),O=Math.max(.2,Math.min(1,n("dotSize",.75))),F=E=>{E.f1("uHw",this.hw).f1("uPx",w).f1("uSideAmt",T).i1("uSide",0)};if(r.bind(0,this.side??this.blank),b>0){let E=this.itemP.use();F(E),E.f1("uRound",fe(n("round",.8))).i1("uLook",U).f1("uDots",V).f1("uDotSize",O),E.f1("uOutline",Math.max(.6,_*.9*Math.max(1,this.h/1080))).i1("uCells",1),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D_ARRAY,this.cellTex),t.bindVertexArray(this.itemVao),t.drawArraysInstanced(t.TRIANGLES,0,6,b),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D_ARRAY,null),t.activeTexture(t.TEXTURE0)}let R=fe(n("signal",.25));{let E=this.traceP.use();F(E),this.run=(this.run+this.dt*(2.2+h*c*8))%_c,E.f1("uLine",_).f1("uPad",fe(n("pad",.5))).f1("uSignal",R).f1("uRun",this.run).i1("uSlots",2),r.bind(2,this.slotTex),t.bindVertexArray(this.segVao),E.i1("uRow",0),t.drawArraysInstanced(t.TRIANGLES,0,6,xe*320),this.focusRect&&(E.i1("uRow",3),t.drawArraysInstanced(t.TRIANGLES,0,6,xe*320))}let P=this.dotHead-this.dotTail;if(P>0){let E=this.dotP.use();F(E),E.f1("uT",this.t-this.tBase).f1("uDotSize",O).i1("uSlots",2),t.bindVertexArray(this.dotVao);let I=this.focusRect?[0,3]:[0];for(let G of I){E.i1("uRow",G);let B=this.dotTail%bt,q=Math.min(P,bt-B);this.dotsAt(B),t.drawArraysInstanced(t.TRIANGLES,0,6,q),P>q&&(this.dotsAt(0),t.drawArraysInstanced(t.TRIANGLES,0,6,P-q))}}t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),t.disable(t.BLEND),t.blendFunc(t.ONE,t.ZERO),this.show.use().i1("uPic",0),r.bind(0,this.pic.tex),r.draw(e,this.w,this.h),r.done(3)}dotsAt(e){let r=this.g.gl;r.bindBuffer(r.ARRAY_BUFFER,this.dotBuf);for(let t=0;t<3;t++)r.vertexAttribPointer(t,4,r.FLOAT,!1,xt*4,e*xt*4+t*16)}dispose(){let e=this.g.gl;this.g.freeTarget(this.pic),this.pic=null,e.deleteTexture(this.cellTex),e.deleteTexture(this.slotTex),e.deleteTexture(this.blank);for(let[r,t]of[[this.itemVao,this.itemBuf],[this.segVao,this.segBuf],[this.dotVao,this.dotBuf]])e.bindVertexArray(r),e.deleteBuffer(t),e.bindVertexArray(null),e.deleteVertexArray(r);this.g.dispose()}};var qc=`(()=>{var ct=.016666666666666666,H=.004,Kt=.0011,Vt=2160,Pt=2,pt=4,jt=.25,Oe=.5,Lt=8,Ge=1500,_e=90,me=40,Re=15,pe=.02,Zt=.7,Ne=.25,de=.35,dt=0,Ft=1,$t=2,te=3,Qt=[8,3,8,6],N=o=>Math.round(o*1e5)/1e5;function ge(o){if(!Array.isArray(o))return[];let t=[];for(let e of o){if(!e||typeof e!="object")continue;let n=e;if(n.k!=="m"||!Array.isArray(n.ev))continue;let r=typeof n.id=="number"&&Number.isFinite(n.id)?n.id:t.length+1,s=n.ev,i=[],a=0,u=0,c=-1;for(;a+2<=s.length;){let l=s[a],h=s[a+1];if(typeof l!="number"||!Number.isInteger(l)||l<0||l>1e10||typeof h!="number"||!(h in Qt))break;let m=Qt[h];if(a+m>s.length)break;let M=s.slice(a+2,a+m);if(!M.every(x=>typeof x=="number"&&Number.isFinite(x)))break;let p=M;if(l<c||h===dt&&!(Math.abs(p[0])<20&&Math.abs(p[1])<20&&p[2]>0&&p[2]<=Zt&&p[3]>=0&&p[3]<6&&p[4]>=1&&p[4]<=600&&(p[5]===0||p[5]===1))||h===Ft&&!(Number.isInteger(p[0])&&p[0]>=0&&p[0]<u)||h===$t&&!(p.slice(0,4).every(x=>Math.abs(x)<20)&&p[4]>=1&&p[4]<=9&&p[5]>0&&p[5]<1)||h===te&&!(Math.abs(p[0])<20&&Math.abs(p[1])<20&&Math.abs(p[2])<7&&p[3]>0&&p[3]<5))break;h===dt&&u++,i.push(l,h,...p),c=l,a+=m}i.length&&t.push({k:"m",id:r,ev:i})}return t}function Ce(o,t){let e=0;for(;e+1<o.length;){let n=o[e+1],r=Qt[n];if(r===void 0||e+r>o.length)return;t(e,n),e+=r}}function Gt(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var at=new Float64Array(8192),bt=class{drops=[];step=0;points=0;hw=16/18;hh=.5;budget=6e4;px=Vt;fineEdge=H;maxEdge=H;level=0;share=1;trim=1;max2=H*H;fine2=H*H;sag64=64*(jt/Vt)**2;nextId=1;busy=!1;modeAng=[.3,2.4,4.4];modePh=[0,2.1,4.2];combPh=0;combDir=1;combLeg=0;swirlT=0;subCarry=0;constructor(t=1){let e=Gt(t*7919+13);this.modeAng=[e()*6.283,e()*6.283,e()*6.283],this.modePh=[e()*6.283,e()*6.283,e()*6.283],this.swirlT=e()*1e3}get count(){return this.drops.length}setDensity(t){!(t>0)||t===this.px||(this.px=t,this.fineEdge=H*Math.max(1,Math.min(Pt,Vt/t)),this.fine2=this.fineEdge*this.fineEdge,this.sag64=64*(jt/t)**2,this.level=0,this.share=1,this.levelEdge())}levelEdge(){this.maxEdge=this.fineEdge*(Pt*H/this.fineEdge)**(this.level/(pt-1)),this.max2=this.maxEdge*this.maxEdge}canCoarsen(){return this.level<pt-1&&this.fineEdge<Pt*H}setLevel(t){let e=this.fineEdge<Pt*H?Math.max(0,Math.min(pt-1,Math.round(t))):0;if(e===this.level)return;let n=this.weight(),r=e<this.level;this.level=e,this.levelEdge();for(let i of this.drops)(r?this.resample(i):this.decimate(i))&&this.bbox(i);let s=this.weight();this.share=e===0?1:n>2e3?this.share*(s/n):Math.sqrt(this.fineEdge/this.maxEdge),this.busy=!0}weight(){let t=0;for(let e of this.drops)t+=e.fadeStep===0?e.n:e.n*.5;return t}budgetPoints(){return Math.round(this.budget*(H/this.fineEdge)*this.share*this.trim)}active(){if(this.busy)return!0;for(let t of this.drops)if(t.spreading||t.fadeStep>0)return!0;return!1}spreading(){for(let t of this.drops)if(t.spreading)return!0;return!1}fullness(){let t=0;for(let e of this.drops)e.fadeStep===0&&(t+=Math.max(e.area,e.a0));return t/(4*this.hw*this.hh)}pushAll(t,e,n){if(n>0)for(let r of this.drops){if(!r.touched){let h=Math.max(r.minX-t,0,t-r.maxX),m=Math.max(r.minY-e,0,e-r.maxY),M=h*h+m*m;r.stretch+=n/(2*Math.max(M,1e-12)),(M<n*400+1e-4||r.stretch>.01)&&(r.touched=!0)}let s=r.xy,i=r.n*2,a=1/0,u=1/0,c=-1/0,l=-1/0;for(let h=0;h<i;h+=2){let m=s[h]-t,M=s[h+1]-e,p=m*m+M*M,x=Math.sqrt(1+n/(p>1e-24?p:1e-24)),w=t+m*x,y=e+M*x;s[h]=w,s[h+1]=y,w<a&&(a=w),w>c&&(c=w),y<u&&(u=y),y>l&&(l=y)}r.minX=a,r.minY=u,r.maxX=c,r.maxY=l}}tine(t,e,n,r,s,i,a){let u=Math.hypot(n-t,r-e);if(u<1e-7)return;let c=(n-t)/u,l=(r-e)/u,h=-l,m=c,M=Math.max(1,Math.ceil(u/(a*.3))),p=u/M,x=(s-1)/2,w=.12+i*x,y=a*7+i*x;for(let f=0;f<M;f++){let b=t+c*p*(f+.5),g=e+l*p*(f+.5);for(let A of this.drops){let v=Math.max(A.minX-b,0,b-A.maxX),k=Math.max(A.minY-g,0,g-A.maxY);if(v*v+k*k>(y+w*3)*(y+w*3))continue;A.touched=!0;let S=A.xy,E=A.n*2,L=1/0,X=1/0,P=-1/0,O=-1/0;for(let T=0;T<E;T+=2){let D=S[T],Y=S[T+1],j=D-b,C=Y-g,K=j*c+C*l,G=j*h+C*m;if(s>1){G=G+x*i;let U=Math.round(G/i);G=Math.abs(G-(U<0?0:U>s-1?s-1:U)*i)}else G=Math.abs(G);if(G<=y){let U=K/w,ft=Math.exp(-G/a),Xt=p*(2*ft/(1+ft*ft))*Math.exp(-U*U);D+=Xt*c,Y+=Xt*l,S[T]=D,S[T+1]=Y}D<L&&(L=D),D>P&&(P=D),Y<X&&(X=Y),Y>O&&(O=Y)}A.minX=L,A.minY=X,A.maxX=P,A.maxY=O}f<M-1&&this.resampleTouched()}this.busy=!0}vortex(t,e,n,r){if(!(Math.abs(n)>1e-9)||!(r>1e-4))return;let s=Math.max(1,Math.ceil(Math.abs(n)*5));for(let i=0;i<s;i++)this.vortexOnce(t,e,n/s,r),i<s-1&&this.resampleTouched();this.busy=!0}vortexOnce(t,e,n,r){let s=9*r*r,i=1/(r*r);for(let a of this.drops){let u=Math.max(a.minX-t,0,t-a.maxX),c=Math.max(a.minY-e,0,e-a.maxY);if(u*u+c*c>s)continue;a.touched=!0;let l=a.xy,h=a.n*2,m=1/0,M=1/0,p=-1/0,x=-1/0;for(let w=0;w<h;w+=2){let y=l[w],f=l[w+1],b=y-t,g=f-e,A=b*b+g*g;if(A<=s){let v=n*Math.exp(-A*i),k,S;if(v>.02||v<-.02)k=Math.cos(v),S=Math.sin(v);else{let E=v*v;k=1-E*.5+E*E/24,S=v-v*E/6}y=t+b*k-g*S,f=e+b*S+g*k,l[w]=y,l[w+1]=f}y<m&&(m=y),y>p&&(p=y),f<M&&(M=f),f>x&&(x=f)}a.minX=m,a.minY=M,a.maxX=p,a.maxY=x}}drop(t,e,n,r,s,i=!1){let a=2*Math.PI*n,u=a/(this.fineEdge*.75),c=1.1*a/Math.sqrt(8*n*jt/this.px),l=Math.max(24,Math.min(Ge,Math.round(Math.min(u,Math.max(a/(this.maxEdge*.75),c))))),h=n*Ne;this.pushAll(t,e,h*h);let m=new Float64Array(l*2);for(let p=0;p<l;p++){let x=p/l*Math.PI*2;m[p*2]=t+Math.cos(x)*h,m[p*2+1]=e+Math.sin(x)*h}let M={id:this.nextId++,n:l,xy:m,col:r|0,cx:t,cy:e,a0:Math.PI*n*n,area:Math.PI*h*h,steps:Math.max(1,Math.round(s)),age:0,pour:0,held:i,spreading:!0,fade:1,fadeStep:0,cap:0,touched:!0,stretch:0,minX:t-h,minY:e-h,maxX:t+h,maxY:e+h};return this.drops.push(M),this.points+=l,this.busy=!0,M}release(t){t&&(t.held=!1)}clear(){for(let t of this.drops)t.spreading=!1,t.held=!1,t.fadeStep===0&&(t.cap=t.n),(t.fadeStep===0||t.fadeStep<1/me)&&(t.fadeStep=1/me);this.busy=!0}dissolve(t){t.fadeStep>0||(t.fadeStep=1/_e,t.cap=t.n)}reset(){this.drops=[],this.points=0,this.busy=!1}stepOnce(){this.step++;let t=!1;for(let r=0;r<this.drops.length;r++){let s=this.drops[r];if(!s.spreading)continue;s.age++,s.held&&s.age>Re&&Math.sqrt(s.a0*(1+pe*(s.pour+1))/Math.PI)<Zt&&s.pour++;let i=s.a0*(1+pe*s.pour),a=Math.min(1,s.age/s.steps),u=1-(1-a)*(1-a)*(1-a),c=i*u;c>s.area&&(this.pushAll(s.cx,s.cy,(c-s.area)/Math.PI),s.area=c),a>=1&&!s.held&&(s.spreading=!1),t=!0}let e=this.fadeBoost(),n=!1;for(let r of this.drops)r.fadeStep>0&&(r.fade-=r.fadeStep*e,r.fade<=0&&(n=!0),t=!0);n&&(this.drops=this.drops.filter(r=>r.fade>0?!0:(this.points-=r.n,!1))),this.keepBudget(),this.resampleTouched()&&(t=!0),this.cull(),this.busy=t}keepBudget(){let t=this.budgetPoints(),e=0;for(let r of this.drops)e+=r.fadeStep===0?r.n:r.n*.5;if(e<=t)return;let n=this.drops.slice(0,Math.max(1,Math.ceil(this.drops.length/2))).filter(r=>r.fadeStep===0&&!r.spreading);n.sort((r,s)=>s.n/Math.sqrt(Math.max(s.area,1e-6))-r.n/Math.sqrt(Math.max(r.area,1e-6))||r.id-s.id);for(let r of n){if(e<=t)break;this.dissolve(r),e-=r.n*.5}for(let r of this.drops){if(e<=t)break;r.fadeStep>0||r.spreading||(this.dissolve(r),e-=r.n*.5)}}fadeBoost(){let t=this.points/Math.max(1,this.budgetPoints())-1.1;return t>0?Math.min(4,1+30*t):1}meanEdge(){let t=0,e=0;for(let n of this.drops){if(n.fadeStep>0)continue;let r=n.xy,s=n.n;e+=s;let i=r[s*2-2],a=r[s*2-1];for(let u=0;u<s*2;u+=2){let c=r[u],l=r[u+1];t+=Math.sqrt((c-i)*(c-i)+(l-a)*(l-a)),i=c,a=l}}return e?t/e:0}resampleTouched(){let t=!1;for(let e of this.drops)e.touched&&(e.touched=!1,e.stretch=0,this.resample(e)&&(t=!0,this.bbox(e),!e.spreading&&e.fadeStep===0&&this.thin(e)&&this.dissolve(e)));return t}resampleAll(){for(let t of this.drops)t.touched=!0;this.resampleTouched()}bbox(t){let e=t.xy,n=1/0,r=1/0,s=-1/0,i=-1/0,a=t.n*2;for(let u=0;u<a;u+=2){let c=e[u],l=e[u+1];c<n&&(n=c),c>s&&(s=c),l<r&&(r=l),l>i&&(i=l)}t.minX=n,t.minY=r,t.maxX=s,t.maxY=i}thin(t){let e=t.xy,n=t.n,r=0;for(let s=0;s<n;s++){let i=s+1===n?0:s+1;r+=Math.hypot(e[i*2]-e[s*2],e[i*2+1]-e[s*2+1])}return r>0&&2*t.area/r*this.px<Oe}needsResample(t){let e=t.n,n=t.xy,r=this.max2,s=this.fine2,i=this.sag64,a=!t.spreading&&e>Lt,u=t.fadeStep===0||t.n<t.cap,c=n[0],l=n[1],h=c-n[e*2-2],m=l-n[e*2-1],M=h*h+m*m;for(let p=0;p<e;p++){let x=p+1===e?0:p+1,w=x+1===e?0:x+1,y=n[x*2],f=n[x*2+1],b=y-c,g=f-l,A=b*b+g*g,v=n[w*2]-y,k=n[w*2+1]-f,S=v*v+k*k;if(u&&(A>r||A>be&&(Ot(h,m,M,b,g,A)||Ot(b,g,A,v,k,S))||A>s&&(lt(h,m,M,b,g,i)||lt(v,k,S,b,g,i)))||a&&x!==0&&A<Tt&&S<Tt&&Dt(b,g,A,v,k,S))return!0;h=b,m=g,M=A,c=y,l=f}return!1}resample(t){let e=t.n,n=t.xy,r=this.max2,s=this.maxEdge,i=this.fine2,a=!t.spreading;if(!this.needsResample(t))return!1;let u=t.fadeStep===0?1/0:Math.max(0,t.cap-e),c=at;c.length<e*4+64&&(c=at=new Float64Array(e*8+64));let l=0,h=n[0],m=n[1];c[l++]=h,c[l++]=m;let M=e;for(let x=0;x<e;x++){let w=x+1===e?0:x+1,y=w+1===e?0:w+1,f=x===0?e-1:x-1,b=n[w*2],g=n[w*2+1];if(a&&w!==0&&M>Lt){let E=b-h,L=g-m,X=n[y*2]-b,P=n[y*2+1]-g,O=E*E+L*L,T=X*X+P*P;if(O<Tt&&T<Tt&&Dt(E,L,O,X,P,T)){M--,u++;continue}}let A=b-h,v=g-m,k=A*A+v*v,S=k>i&&ze(n,e,x,w,this.sag64);if(u>0&&(S||k>r||k>be&&Be(n,e,x,w))){let E=Math.min(u+1,S||k>r?Math.ceil(Math.sqrt(k)/((S?this.fineEdge:s)*.8)):2);if(u-=E-1,l+E*2+4>c.length){let C=new Float64Array(Math.max(c.length*2,l+E*2+64));C.set(c.subarray(0,l)),c=at=C}let L=n[f*2],X=n[f*2+1],P=h,O=m,T=b,D=g,Y=n[y*2],j=n[y*2+1];for(let C=1;C<E;C++){let K=C/E,G=K*K,U=G*K;c[l++]=.5*(2*P+(-L+T)*K+(2*L-5*P+4*T-Y)*G+(-L+3*P-3*T+Y)*U),c[l++]=.5*(2*O+(-X+D)*K+(2*X-5*O+4*D-j)*G+(-X+3*O-3*D+j)*U)}}if(w!==0){if(l+2>c.length){let E=new Float64Array(c.length*2);E.set(c.subarray(0,l)),c=at=E}c[l++]=b,c[l++]=g,h=b,m=g}}let p=l>>1;return p===e&&!Ue(c,n,l)?!1:(n.length<l&&(t.xy=new Float64Array(Math.ceil(l*1.5)&-2)),t.xy.set(c.subarray(0,l)),this.points+=p-e,t.n=p,!0)}decimate(t){let e=t.n;if(t.spreading||e<=Lt)return!1;let n=t.xy,r=.64*this.max2,s=this.sag64/256,i=this.sag64,a=this.fine2,u=at;u.length<e*2+64&&(u=at=new Float64Array(e*4+64));let c=0,l=n[0],h=n[1];u[c++]=l,u[c++]=h;let m=l-n[e*2-2],M=h-n[e*2-1],p=e,x=1;for(;x<e;){let y=x;for(let g=x+1;g<e&&p-(g-x)>=Lt;g++){let A=n[g*2]-l,v=n[g*2+1]-h,k=A*A+v*v;if(!(k>0)||k>r)break;let S=!0;for(let T=x;T<g&&S;T++){let D=n[T*2]-l,Y=n[T*2+1]-h,j=A*Y-v*D,C=A*D+v*Y;S=j*j<=s*k&&C>0&&C<k}if(!S)break;let E=g+1===e?0:g+1,L=n[E*2]-n[g*2],X=n[E*2+1]-n[g*2+1],P=m*m+M*M,O=L*L+X*X;Dt(m,M,P,A,v,k)&&Dt(A,v,k,L,X,O)&&!(k>a&&(lt(m,M,P,A,v,i)||lt(L,X,O,A,v,i)))&&(y=g)}p-=y-x;let f=n[y*2],b=n[y*2+1];u[c++]=f,u[c++]=b,m=f-l,M=b-h,l=f,h=b,x=y+1}let w=c>>1;return w===e?!1:(t.xy.set(u.subarray(0,c)),this.points+=w-e,t.n=w,t.fadeStep>0&&(t.cap=Math.min(t.cap,w)),!0)}cull(){let t=this.hw+de,e=this.hh+de,n=!1;for(let r of this.drops)if(r.minX>t||r.maxX<-t||r.minY>e||r.maxY<-e){n=!0;break}n&&(this.drops=this.drops.filter(r=>r.spreading||!(r.minX>t||r.maxX<-t||r.minY>e||r.maxY<-e)?!0:(this.points-=r.n,!1)))}currents(t,e){let n=e.evolve;if(!(n>0)||!(t>0))return;let r=n*(.6+1.4*n),s=Math.max(.01,e.combSpacing)*.16+.004;this.subCarry+=Math.max(1,t*r/.05,e.comb*.11*r*t/(.3*s));let i=Math.floor(this.subCarry);this.subCarry-=i;for(let a=0;a<Math.min(i,12);a++)this.currentsOnce(t/i,e,r),a<i-1&&this.resampleTouched()}currentsOnce(t,e,n){let r=[.031,-.023,.017],s=[.23,-.31,.19],i=[.95,.63,.44],a=[.045,.03,.022],u=[0,0,0],c=[0,0,0],l=[0,0,0],h=[0,0,0],m=[0,0,0];for(let I=0;I<3;I++){this.modeAng[I]=(this.modeAng[I]+r[I]*n*t)%(Math.PI*2),this.modePh[I]=(this.modePh[I]+s[I]*n*t)%(Math.PI*2);let B=Math.PI*2/(i[I]*Math.max(.15,e.scale)),tt=Math.cos(this.modeAng[I]),et=Math.sin(this.modeAng[I]);u[I]=tt*B,c[I]=et*B,l[I]=-et*a[I]*n*t,h[I]=tt*a[I]*n*t,m[I]=this.modePh[I]}let M=0,p=0,x=0,w=0,y=0,f=0,b=0,g=Math.max(.01,e.combSpacing),A=g*.16+.004;if(e.comb>0){let I=9/Math.max(.2,n);if(this.combPh+=t/I,this.combPh>=1&&(this.combPh%=1,this.combDir=-this.combDir,this.combLeg=(this.combLeg+1)%4),this.combPh<.55){let B=e.combAngle+(this.combLeg>=2?Math.PI/2:0);p=Math.cos(B)*this.combDir,x=Math.sin(B)*this.combDir,w=-Math.sin(B),y=Math.cos(B);let tt=(this.combLeg&1?.5:0)*g;f=w*tt,b=y*tt;let et=Math.sin(this.combPh/.55*Math.PI);M=e.comb*.11*n*t*et*et}}let v=0,k=0,S=0,E=0;if(e.swirl>0){this.swirlT=(this.swirlT+t*n)%4e4;let I=this.swirlT;k=this.hw*.62*Math.sin(I*.071+1.3),S=.3*Math.sin(I*.053),E=.2*Math.sqrt(Math.max(.15,e.scale)),v=e.swirl*.45*n*t*(Math.sin(I*.021)>=0?1:-1)}let L=1/g,X=1/A,P=9*E*E,O=E>0?1/(E*E):0,T=u[0],D=c[0],Y=l[0],j=h[0],C=m[0],K=u[1],G=c[1],U=l[1],ft=h[1],Xt=m[1],Pe=u[2],Le=c[2],Te=l[2],De=h[2],Fe=m[2];for(let I of this.drops){let B=I.xy,tt=I.n*2,et=v!==0&&!(Math.max(I.minX-k,0,k-I.maxX)**2+Math.max(I.minY-S,0,S-I.maxY)**2>P),Bt=1/0,zt=1/0,Ut=-1/0,Ht=-1/0;for(let it=0;it<tt;it+=2){let _=B[it],R=B[it+1],Z=Jt(_*T+R*D+C);if(_+=Y*Z,R+=j*Z,Z=Jt(_*K+R*G+Xt),_+=U*Z,R+=ft*Z,Z=Jt(_*Pe+R*Le+Fe),_+=Te*Z,R+=De*Z,M!==0){let J=(_-f)*w+(R-b)*y;J=(J-Math.round(J*L)*g)*X;let Q=J*J,mt=M/(1+Q*(.5+Q*(1/24+Q*(1/720+Q/40320))));_+=mt*p,R+=mt*x}if(et){let J=_-k,Q=R-S,mt=J*J+Q*Q;if(mt<P){let Yt=v*We(mt*O),ue=Yt*Yt,he=1-ue*.5,fe=Yt-Yt*ue/6;_=k+J*he-Q*fe,R=S+J*fe+Q*he}}B[it]=_,B[it+1]=R,_<Bt&&(Bt=_),_>Ut&&(Ut=_),R<zt&&(zt=R),R>Ht&&(Ht=R)}I.minX=Bt,I.minY=zt,I.maxX=Ut,I.maxY=Ht,!I.touched&&this.needsResample(I)&&(I.touched=!0)}}snapshot(){return{drops:this.drops.map(t=>({...t,xy:t.xy.slice(0,t.n*2)})),points:this.points,nextId:this.nextId}}restore(t){this.drops=t.drops.map(e=>({...e,xy:e.xy.slice()})),this.points=t.points,this.nextId=Math.max(this.nextId,t.nextId),this.busy=!0}};function Jt(o){let t=o*.15915494309189535;t-=Math.round(t);let e=t<0?-t:t,n=1;e>.25&&(e=.5-e,n=-1);let r=e*6.283185307179586,s=r*r;return n*(1-s*(.5-s*(1/24-s*(1/720-s*(1/40320-s/3628800)))))}var qe=new Float64Array(64).map((o,t)=>2**-t);function We(o){let t=o*1.4426950408889634;if(!(t<63))return 0;let e=t|0,n=t-e;return(1-n*(.6931471805599453-n*(.2402265069591007-n*(.05550410866482158-n*(.009618129107628477-n*(.0013333558146428443-n*.00015403530393381606))))))*qe[e]}var be=(2.2*Kt)**2,Tt=Kt*Kt;function Ot(o,t,e,n,r,s){let i=o*n+t*r;return i<=0||i*i<.586756*e*s}function Dt(o,t,e,n,r,s){let i=o*n+t*r;return i>0&&i*i>.749956*e*s}function Be(o,t,e,n){let r=e===0?t-1:e-1,s=n+1===t?0:n+1,i=o[n*2]-o[e*2],a=o[n*2+1]-o[e*2+1],u=o[e*2]-o[r*2],c=o[e*2+1]-o[r*2+1],l=o[s*2]-o[n*2],h=o[s*2+1]-o[n*2+1],m=i*i+a*a;return Ot(u,c,u*u+c*c,i,a,m)||Ot(i,a,m,l,h,l*l+h*h)}function lt(o,t,e,n,r,s){let i=o*r-t*n;return i*i>s*e}function ze(o,t,e,n,r){let s=e===0?t-1:e-1,i=n+1===t?0:n+1,a=o[n*2]-o[e*2],u=o[n*2+1]-o[e*2+1],c=o[e*2]-o[s*2],l=o[e*2+1]-o[s*2+1],h=o[i*2]-o[n*2],m=o[i*2+1]-o[n*2+1];return c*a+l*u<=0||a*h+u*m<=0?!0:lt(c,l,c*c+l*l,a,u,r)||lt(h,m,h*h+m*m,a,u,r)}function Ue(o,t,e){for(let n=0;n<e;n++)if(o[n]!==t[n])return!0;return!1}function Me(o,t,e,n){let r=t[e+1],s=e+2;r===dt?n.push(o.drop(t[s],t[s+1],t[s+2],t[s+3],t[s+4],t[s+5]===1)):r===Ft?o.release(n[t[s]]):r===$t?o.tine(t[s],t[s+1],t[s+2],t[s+3],t[s+4],t[s+5],He(t[s+5],t[s+4])):r===te&&o.vortex(t[s],t[s+1],t[s+2],t[s+3])}function He(o,t){return t>1?Math.max(.006,o*.22):.018}var _t=o=>Math.max(1,Math.min(600,Math.round(o/ct)));function*ye(o,t,e){let n=[];if(t.forEach((a,u)=>Ce(a.ev,c=>n.push({s:a.ev[c],g:u,at:c}))),!n.length)return;n.sort((a,u)=>a.s-u.s||a.g-u.g||a.at-u.at),e||(o.step=n[0].s);let r=e?o.step-n[0].s:0,s=t.map(()=>[]),i=0;for(;i<n.length;){let a=n[i].s+r;for(;o.step<a;){if(!o.active()){o.step=a;break}o.stepOnce(),yield}for(;i<n.length&&n[i].s+r===a;){let u=n[i];Me(o,t[u.g].ev,u.at,s[u.g]),i++}}for(;o.active();)o.stepOnce(),yield}var xe=0,Ve=1;var xt=class{constructor(t){this.m=t}g=new Map;active(){return this.g.size>0}has(t){return this.g.has(t)}push(t,e,n){let r=[this.m.step,e,...n];Me(this.m,r,0,t.drops),t.log&&t.ev.push(...r)}down(t,e,n,r,s={}){this.g.has(t)&&this.cancel(t);let i={tool:r.tool|0,ev:[],drops:[],held:-1,lastX:N(e),lastY:N(n),trailR:0,trailCol:0,swirlX:N(e),swirlY:N(n),swirlA:null,tines:s.shift?5:1,log:s.log!==!1,id:s.id??Math.floor(Math.random()*2147483647)};if(this.g.set(t,i),i.tool===xe){let a=N(Math.max(.002,Math.min(Zt,r.radius())));this.push(i,dt,[N(e),N(n),a,r.color(),r.spreadSteps,1]),i.held=i.drops.length-1,i.trailR=N(Math.max(.002,a*.5))}}move(t,e,n,r){let s=this.g.get(t);if(s)if(e=N(e),n=N(n),s.tool===xe){s.held>=0&&(this.push(s,Ft,[s.held]),s.held=-1);let i=s.trailR*1.4,a=Math.hypot(e-s.lastX,n-s.lastY);for(;a>=i;){let u=i/a,c=N(s.lastX+(e-s.lastX)*u),l=N(s.lastY+(n-s.lastY)*u);this.push(s,dt,[c,l,s.trailR,r.color(),r.spreadSteps,0]),s.lastX=c,s.lastY=l,a=Math.hypot(e-s.lastX,n-s.lastY)}}else if(s.tool===Ve)(e!==s.lastX||n!==s.lastY)&&(this.push(s,$t,[s.lastX,s.lastY,e,n,s.tines,N(Math.max(.01,Math.min(.5,r.combSpacing)))]),s.lastX=e,s.lastY=n);else{let i=e-s.swirlX,a=n-s.swirlY,u=Math.hypot(i,a);if(u<.008)return;let c=Math.atan2(a,i);if(s.swirlA!==null){let l=c-s.swirlA;l-=Math.PI*2*Math.round(l/(Math.PI*2)),Math.abs(l)>1e-4&&this.push(s,te,[s.swirlX,s.swirlY,N(l),N(Math.min(4.9,u))])}s.swirlA=c}}up(t){let e=this.g.get(t);return e?(e.held>=0&&this.push(e,Ft,[e.held]),this.g.delete(t),e.log&&e.ev.length?{k:"m",id:e.id,ev:e.ev}:null):null}cancel(t){return this.up(t)}cancelAll(){for(let t of[...this.g.keys()])this.up(t)}gestureId(t){return this.g.get(t)?.id??null}};var je=[0,.25,.5,1,2,4],gt=48,ee=27,d=new bt(1),st=new xt(d),ot=Gt(1),V=null,Je=0,ve=-1,Mt=0,yt=0,vt=0,F=[],kt=new Map,z=null,Xe=-1e9,we=!1,W=!0,It=[],ae=(o,t)=>self.postMessage(o,t??[]);function le(){let o=Math.max(1,Math.min(6,Math.round(V?.count??6))),t;return(V?.order??0)>=1?(t=Math.floor(ot()*o),t===ve&&o>1&&(t=(t+1+Math.floor(ot()*(o-1)))%o)):t=Je++%o,ve=t,t}function ce(o=1){let t=V;if(!t)return .1;let e=.02+.32*t.size,n=Math.exp(t.vary*1.1*(ot()*2-1)),r=1/Math.sqrt(1+t.crowding*3*d.fullness());return Math.max(.004,Math.min(.6,e*n*r*o))}function Ke(){return{tool:V?.tool??0,radius:()=>ce(),color:le,spreadSteps:_t(V?.spreadSec??.6),combSpacing:V?.combSpacing??.08}}function ht(o=1){let t=d.hw;d.drop((ot()*2-1)*t*.94,(ot()*2-1)*.47,ce(o),le(),_t(V?.spreadSec??.6)),W=!0}var Qe=(o,t)=>o.length===t.length&&o.every((e,n)=>e.id===t[n].id);function Rt(o,t){if(!o.length)return;st.cancelAll();let e=ye(d,o,t),n=z;z=function*(){n&&(yield*n),yield*e}(),W=!0}function Ze(o){let t=ge(o);if(Qe(t,F)){F=t;return}let e=0;for(;e<t.length&&e<F.length&&t[e].id===F[e].id;)e++;if(e===F.length){let s=t.slice(e);F=t,Rt(s,!0);return}let n=t.length?F.findIndex(s=>s.id===t[0].id):-1;if(n>0&&t.slice(0,F.length-n).every((s,i)=>s.id===F[n+i].id)){let s=t.slice(F.length-n);F=t,s.length&&Rt(s,!0);return}if(!t.length&&d.step-Xe<30){F=[];return}let r=kt.get(F[e].id);st.cancelAll(),r&&!z?(d.restore(r),F=t,Rt(t.slice(e),!0)):(z=null,d.reset(),F=t,Rt(t,!1)),W=!0}function Nt(o){for(let t=0;t<It.length;t++)if(It[t].byteLength>=o*4)return It.splice(t,1)[0];return new ArrayBuffer(Math.ceil(o*1.4+64)*4)}var Ct=[],ut=new Int32Array(256),wt=new Int32Array(256),ne=new Int32Array(256),qt=[];function Ae(){let o=d.hw,t=d.hh,e=d.drops,n=e.length;ut.length<n&&(ut=new Int32Array(n*2),wt=new Int32Array(n*2),ne=new Int32Array(n*2));let r=0,s=0,i=0;for(let f=0;f<n;f++){let b=e[f];b.maxX<-o||b.minX>o||b.maxY<-t||b.minY>t||b.n<3||(ut[r++]=f,s+=b.n,i+=b.n-2)}let a=0,u=f=>Math.max(0,Math.min(gt-1,Math.floor((f+o)/(2*o)*gt))),c=f=>Math.max(0,Math.min(ee-1,Math.floor((f+t)/(2*t)*ee)));for(let f of Ct)f.fill(0);for(let f=0;f<r;f++){let b=e[ut[f]],g=u(b.minX),A=c(b.minY),v=u(b.maxX),k=c(b.maxY),S=0;for(;;S++){S===Ct.length&&Ct.push(new Uint8Array(gt*ee));let E=Ct[S],L=!0;for(let X=A;X<=k&&L;X++)for(let P=g;P<=v;P++)if(E[X*gt+P]){L=!1;break}if(L){for(let X=A;X<=k;X++)for(let P=g;P<=v;P++)E[X*gt+P]=1;break}}wt[f]=S,S+1>a&&(a=S+1)}let l=new Float32Array(Nt(s*2),0,s*2),h=new Uint32Array(Nt(i*3),0,i*3),m=new Float32Array(Nt(r*30),0,r*30),M=new Int32Array(Nt(a*4),0,a*4),p=0;for(let f=0;f<r;f++){let b=e[ut[f]];ne[f]=p>>1;let g=b.xy,A=b.n*2;for(let v=0;v<A;v++)l[p++]=g[v]}qt.length=r;for(let f=0;f<r;f++)qt[f]=f;qt.sort((f,b)=>wt[f]-wt[b]||f-b);let x=0,w=0,y=-1;for(let f=0;f<r;f++){let b=qt[f],g=wt[b];g!==y&&(y>=0&&(M[y*4+1]=x-M[y*4],M[y*4+3]=w/5-M[y*4+2]),y=g,M[g*4]=x,M[g*4+2]=w/5);let A=ut[b],v=e[A],k=ne[b];for(let Y=1;Y<v.n-1;Y++)h[x++]=k,h[x++]=k+Y,h[x++]=k+Y+1;let S=.001,E=v.minX-S,L=v.minY-S,X=v.maxX+S,P=v.maxY+S,O=1-(A+1)/(n+2),T=v.col,D=Math.max(0,Math.min(1,v.fade));for(let Y=0;Y<6;Y++)m[w++]=Y===1||Y===2||Y===4?X:E,m[w++]=Y>=2&&Y!==3?P:L,m[w++]=O,m[w++]=T,m[w++]=D}y>=0&&(M[y*4+1]=x-M[y*4],M[y*4+3]=w/5-M[y*4+2]),ae({t:"frame",pos:l,idx:h,cov:m,grp:M,groups:a,drops:n,points:d.points,spreading:d.spreading(),replaying:!!z,changed:!0,level:d.level},[l.buffer,h.buffer,m.buffer,M.buffer])}function Ye(){ae({t:"frame",pos:new Float32Array(0),idx:new Uint32Array(0),cov:new Float32Array(0),grp:new Int32Array(0),groups:0,drops:d.drops.length,points:d.points,spreading:d.spreading(),replaying:!!z,changed:!1,level:d.level})}var ke=10,$e=7.5,At=0,nt=-1,Se=0,$=-1,St=0,Ie=0,re=0,rt=null,Et=[1,1,1,1],se=.5,oe=.15,q=1,Wt=0,ie=.62,Ee=0;function tn(){if(d.points<2e3)return;let o=d.meanEdge()/d.fineEdge;if(!(o>0))return;if(d.level===0){ie+=(o-ie)*.3;return}let t=Math.max(.3,Math.min(1,ie/o));d.share+=(t-d.share)*.3,Et[d.level]=d.share}function en(o){let t=performance.now();if(At+=(o-At)*.1,z){nt=$=-1;return}if((rt!==null?++Ee>=60:t-Ie>=1e3)&&(Ee=0,Ie=t,tn()),rt!==null){d.level!==rt&&(d.setLevel(rt),W=!0);return}if(d.trim!==q){let r=Math.min(1,Math.max(0,t-Wt)/750);Wt=t,d.trim=Math.abs(q-d.trim)<.002?q:d.trim+(q-d.trim)*r}if(t<St)return;let e=d.level;if(At>ke&&(d.canCoarsen()||q>se)){if($=-1,nt<0&&(nt=t,Se=0),++Se>=3&&t-nt>=500){let r=At>2*ke;d.canCoarsen()?(d.setLevel(r?pt-1:e+1),Et[d.level]=d.share,St=t+1e3):(q=r?se:Math.max(se,q-oe),Wt=t,St=t+1e3),nt=-1,W=!0}return}nt=-1;let n=q<1?(q+oe)/q:e>0?Et[e-1]/Math.max(.05,Et[e]):0;n>0&&At*n<$e?$<0?$=t:t-$>=3e3&&(q<1?(q=Math.min(1,q+oe),Wt=t):d.setLevel(e-1),$=-1,St=t+2e3,W=!0):$=-1}self.onmessage=o=>{let t=o.data;if(t.t==="seed"){d=new bt(t.seed),st=new xt(d),ot=Gt(t.seed*31+7),nt=$=-1,St=0,Et=[1,1,1,1],d.trim=q;return}if(t.t==="level"){rt=t.level===null?null:Math.max(0,Math.round(t.level)),rt!==null&&d.setLevel(rt),W=!0;return}if(t.t==="log"){Ze(t.log);return}if(t.t==="tick"){let n=!1,r=performance.now();try{rn(t),n=!0}finally{n||Ye()}let s=performance.now()-r+re;re=0,en(s);return}let e=performance.now();try{nn(t)}finally{re+=performance.now()-e}};function nn(o){if(o.t==="ptr"){if(V=o.s,d.hw=o.s.hw,d.setDensity(o.s.px),z&&o.phase==="down")return;let t=Ke();if(o.phase==="down"){let e=Math.floor(ot()*2147483646)+1;if(o.log)for(kt.set(e,d.snapshot());kt.size>10;)kt.delete(kt.keys().next().value);st.down(o.pid,o.x,o.y,t,{shift:o.shift,log:o.log,id:e})}else if(o.phase==="move")st.move(o.pid,o.x,o.y,t);else{let e=st.up(o.pid);e&&(F=[...F,e],ae({t:"gesture",pid:o.pid,entry:e}))}W=!0;return}if(o.t==="ev"){if(z)return;if(o.name==="clear")d.clear(),Xe=d.step;else if(o.name==="sprinkle"){let t=Math.max(1,Math.min(200,Math.round(o.n??V?.sprinkleN??24)));for(let e=0;e<t;e++)ht(.6)}else o.name==="drop"&&(o.x!==void 0&&o.y!==void 0?(d.drop(o.x,o.y,ce(o.size??1),le(),_t(V?.spreadSec??.6)),W=!0):ht(o.size??1));W=!0}}function rn(o){for(let n of o.ret??[])It.length<12&&n.byteLength&&It.push(n);V=o.s,d.hw=o.s.hw,d.setDensity(o.s.px),d.budget=Math.max(5e3,o.s.budget);let t=Math.max(0,Math.min(.25,o.dt));if(z){let n=performance.now()+9,r=!1;for(;performance.now()<n;)if(z.next().done){r=!0;break}r&&(z=null),Ae();return}if(!we&&(we=!0,o.s.auto>0&&!d.drops.length&&!F.length)){let n=Math.max(1,Math.min(64,Math.round(o.s.sprinkleN)));for(let r=0;r<n;r++)ht(.7)}if(o.cur.evolve>0&&t>0&&d.drops.length&&(d.currents(t,o.cur),W=!0),o.s.auto>0&&t>0){let n=je[Math.max(0,Math.min(5,Math.round(o.s.sync)))];if(n>0){vt+=t*o.s.bpm/60;let r=0;for(;vt>=n&&r++<4;)ht(),vt-=n;vt>=n&&(vt%=n)}else{yt+=t*o.s.auto;let r=0;for(;yt>=1&&r++<4;)ht(),yt-=1;yt>=1&&(yt%=1)}}o.audio>0&&ht(.5+o.audio*1.2),Mt+=t;let e=0;for(;Mt>=ct&&e++<8;)(d.active()||st.active())&&(W=!0),d.stepOnce(),Mt-=ct;Mt>=ct&&(Mt%=ct),W?(W=!1,Ae()):Ye()}})();
`,Nr=class{constructor(){return new Worker(URL.createObjectURL(new Blob([qc],{type:"text/javascript"})))}};var Wc=`#version 300 es
layout(location = 0) in vec2 p;
uniform vec2 uScale;
void main() { gl_Position = vec4(p * uScale, 0.0, 1.0); }`,Hc=`#version 300 es
precision mediump float;
out vec4 o;
void main() { o = vec4(0.0); }`,Xc=`#version 300 es
layout(location = 0) in vec2 p;
layout(location = 1) in float depth;
layout(location = 2) in float slot;
layout(location = 3) in float fade;
uniform vec2 uScale;
uniform vec4 uPal[6];   // premultiplied (a color's alpha : the layers below show through that paint)
uniform vec4 uWater;    // premultiplied
flat out vec4 vCol;
void main() {
  int s = clamp(int(slot + 0.5), 0, 5);
  // a dissolving drop melts into the water (the oldest drops dissolve first, and
  // under the oldest drop there is only water)
  vCol = mix(uWater, uPal[s], fade);
  gl_Position = vec4(p * uScale, depth * 2.0 - 1.0, 1.0);
}`,jc=`#version 300 es
precision mediump float;
flat in vec4 vCol;
out vec4 o;
void main() { o = vCol; }`,Yc=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPic;
out vec4 o;
void main() {
  vec4 c = texelFetch(uPic, ivec2(gl_FragCoord.xy), 0);
  // premultiplied (the resolve averages it) back to straight alpha
  o = c.a > 0.0 ? vec4(c.rgb / c.a, c.a) : vec4(0.0);
}`,Kc=[[.12,.17,.37],[.82,.58,.2],[.72,.27,.36],[.94,.9,.81],[.1,.1,.11],[.37,.43,.28]],$c=[.95,.94,.91,1],Jc=["click : a drop \xB7 hold : pour \xB7 drag : a trail","drag : a stylus through the paint \xB7 shift-drag : a comb","press, then circle round the point : a swirl"],Gn=class{constructor(e,r,t){this.w=r;this.h=t;this.g=new Ue(e,"marble"),this.fan=this.g.prog(Hc,Wc),this.cov=this.g.prog(jc,Xc),this.show=this.g.prog(Yc),this.posBuf=e.createBuffer(),this.idxBuf=e.createBuffer(),this.covBuf=e.createBuffer(),this.fanVao=e.createVertexArray(),e.bindVertexArray(this.fanVao),e.bindBuffer(e.ARRAY_BUFFER,this.posBuf),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,8,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.idxBuf),this.covVao=e.createVertexArray(),e.bindVertexArray(this.covVao),e.bindBuffer(e.ARRAY_BUFFER,this.covBuf),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,20,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,20,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,20,12),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,20,16),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this.worker=new Nr,this.worker.onmessage=n=>this.onWorker(n.data),this.send({t:"seed",seed:Math.floor(Math.random()*1e6)+1}),Vt()}g;fan;cov;show;pic=null;fanVao;covVao;posBuf;idxBuf;covBuf;posCap=0;idxCap=0;covCap=0;groups=new Int32Array(0);nGroups=0;clock=new Be;inputs={};worker;waiting=!1;sentAt=0;pendDt=0;ret=[];frame=null;dirty=!0;drawnKey="";hw=16/18;evDrop=new Ee;evSprinkle=new Ee;evClear=new Ee;log=void 0;commits=new Map;prevT=0;stat={drops:0,points:0,spreading:!1,replaying:!1};rand=Math.random;idle=!1;kick=!0;sentKey="";pendAudio=0;send(e,r){this.worker.postMessage(e,r??[])}onWorker(e){if(e.t==="gesture"){let r=this.commits.get(e.pid);this.commits.delete(e.pid),r?.(e.entry);return}this.waiting=!1,this.stat={drops:e.drops,points:e.points,spreading:e.spreading,replaying:e.replaying},this.idle=!e.changed&&!e.spreading&&!e.replaying,e.changed&&(this.frame&&this.ret.push(this.frame.pos.buffer,this.frame.idx.buffer,this.frame.cov.buffer,this.frame.grp.buffer),this.frame=e)}update(e){this.inputs={...e}}setInput(e,r){this.inputs[e]=r}handOps(e){e!==this.log&&(this.log=e,this.logDirty=!0)}logDirty=!1;pointer(e){let r=(Math.max(-.5,Math.min(1.5,e.u))-.5)*2*this.hw,t=Math.max(-1,Math.min(1,e.v-.5));e.phase==="down"&&e.commit&&this.commits.set(e.pid,e.commit),e.phase==="cancel"&&this.commits.delete(e.pid),this.send({t:"ptr",phase:e.phase,pid:e.pid,x:r,y:t,shift:!!e.shift,log:!!e.commit,s:this.settings()}),this.kick=!0}pointerHint(){let e=Math.max(0,Math.min(2,Math.round(x(this.inputs,"tool",0))));return Jc[e]}status(){let e=this.stat,r=e.points>=1e3?`${Math.round(e.points/1e3)}K`:`${e.points}`,t=e.replaying?"pouring the log back":e.spreading?"spreading":x(this.inputs,"evolve",.3)>0?"moving":"still water";return`${e.drops} drop${e.drops===1?"":"s"} \xB7 ${r} points \xB7 ${t}`}event(e,r){if(e==="drop")if(r.length>=2&&Number.isFinite(r[0])&&Number.isFinite(r[1])){let t=Number.isFinite(r[2])?Math.max(.05,Math.min(4,r[2])):1;this.send({t:"ev",name:"drop",x:(r[0]-.5)*2*this.hw,y:r[1]-.5,size:t})}else this.send({t:"ev",name:"drop"});else e==="sprinkle"?this.send({t:"ev",name:"sprinkle",n:Number.isFinite(r[0])?r[0]:void 0}):e==="clear"&&this.send({t:"ev",name:"clear"});this.kick=!0}settings(){let e=this.inputs;return{hw:this.hw,size:Math.max(.02,Math.min(1,x(e,"size",.45))),vary:Math.max(0,Math.min(1,x(e,"vary",.4))),crowding:Math.max(0,Math.min(1,x(e,"crowding",.6))),spreadSec:Math.max(.05,Math.min(5,x(e,"spreadTime",.6))),count:Math.round(x(e,"count",6)),order:Math.round(x(e,"order",0)),tool:Math.round(x(e,"tool",0)),combSpacing:Math.max(.01,x(e,"spacing",.08)),budget:Math.max(5,Math.min(200,x(e,"budget",60)))*1e3,px:Te()>0?Math.max(this.w,this.h):this.h,auto:Math.max(0,x(e,"auto",.5)),sync:Math.round(x(e,"sync",0)),bpm:Dn(),sprinkleN:Math.round(x(e,"sprinkleN",24))}}render(e,r){let t=this.g,n=t.gl;if(!t.ok){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}let i=this.inputs,a=this.clock.tick(r),s=Te()>0?.5:this.w/Math.max(1,this.h)/2;s!==this.hw&&(this.hw=s,this.dirty=!0),this.evClear.fired(x(i,"clear",0))&&(this.send({t:"ev",name:"clear"}),this.kick=!0),this.evSprinkle.fired(x(i,"sprinkle",0))&&(this.send({t:"ev",name:"sprinkle"}),this.kick=!0),this.evDrop.fired(x(i,"drop",0))&&(this.send({t:"ev",name:"drop"}),this.kick=!0),this.logDirty&&(this.logDirty=!1,this.send({t:"log",log:this.log??[]}),this.kick=!0);let u=0,l=Math.max(0,Math.min(1,x(i,"audio",0)));if(l>0){let S=de.feature("transient");S>.95&&this.prevT<=.95&&this.rand()<l&&(u=Math.max(.01,de.feature("level"))),this.prevT=S}this.pendDt+=a,u>this.pendAudio&&(this.pendAudio=u);let h=performance.now(),c={evolve:Math.max(0,Math.min(1,x(i,"evolve",.3))),scale:Math.max(.2,x(i,"currents",1)),comb:Math.max(0,Math.min(1,x(i,"comb",.25))),combSpacing:Math.max(.01,x(i,"spacing",.08)),combAngle:x(i,"angle",0),swirl:Math.max(0,Math.min(1,x(i,"swirl",.2)))},f=this.settings(),p=14;if(this.idle&&!this.kick&&this.pendAudio===0&&c.evolve===0&&f.sync===0&&JSON.stringify(f)+JSON.stringify(c)===this.sentKey&&(p=f.auto>0?100:1/0),this.waiting?h-this.sentAt>2e3:h-this.sentAt>=p){let S=this.ret;this.ret=[],this.send({t:"tick",dt:this.pendDt,cur:c,s:f,audio:this.pendAudio,ret:S},S),this.pendDt=0,this.pendAudio=0,this.kick=!1,this.waiting=!0,this.sentAt=h,this.idle&&(this.sentKey=JSON.stringify(f)+JSON.stringify(c))}this.pic||(this.pic=t.target(this.w,this.h,{float:!1})),this.frame&&this.upload(this.frame);let m=[];for(let S=1;S<=6;S++){let w=ce(i,`color${S}`,Kc[S-1]),T=i[`color${S}`],_=Array.isArray(T)&&T.length>=4&&Number.isFinite(T[3])?Math.max(0,Math.min(1,T[3])):1;m.push(w[0]*_,w[1]*_,w[2]*_,_)}let g=i.water,v=Array.isArray(g)&&g.length>=3?[g[0],g[1],g[2],g.length>=4?g[3]:1]:$c,b=Math.max(0,Math.min(1,v[3])),y=m.join(",")+"|"+v.join(",");y!==this.drawnKey&&(this.drawnKey=y,this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw(m,[v[0]*b,v[1]*b,v[2]*b,b])),this.show.use().i1("uPic",0),t.bind(0,this.pic.tex),t.draw(e,this.w,this.h),t.done(1)}grow(e,r,t,n,i){let a=this.g.gl;return a.bindBuffer(e,r),n>t&&(t=Math.ceil(n*1.5),a.bufferData(e,t,a.DYNAMIC_DRAW)),n&&a.bufferSubData(e,0,i),t}upload(e){let r=this.g.gl;this.frame=null,r.bindVertexArray(null),this.posCap=this.grow(r.ARRAY_BUFFER,this.posBuf,this.posCap,e.pos.byteLength,e.pos),this.covCap=this.grow(r.ARRAY_BUFFER,this.covBuf,this.covCap,e.cov.byteLength,e.cov),r.bindBuffer(r.ARRAY_BUFFER,null),r.bindVertexArray(this.fanVao),this.idxCap=this.grow(r.ELEMENT_ARRAY_BUFFER,this.idxBuf,this.idxCap,e.idx.byteLength,e.idx),r.bindVertexArray(null),this.groups.length<e.grp.length&&(this.groups=new Int32Array(e.grp.length*2)),this.groups.set(e.grp),this.nGroups=e.groups,this.ret.push(e.pos.buffer,e.idx.buffer,e.cov.buffer,e.grp.buffer),this.dirty=!0}draw(e,r){let n=this.g.gl,i=qt(n,this.w,this.h);n.bindFramebuffer(n.FRAMEBUFFER,i.fbo),n.viewport(0,0,this.w,this.h),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.stencilMask(255),n.clearColor(r[0],r[1],r[2],r[3]),n.clearDepth(1),n.clearStencil(0),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT|n.STENCIL_BUFFER_BIT);let a=1/this.hw,s=2;this.fan.use().f2("uScale",a,s),this.cov.use().f2("uScale",a,s),n.uniform4fv(this.cov.u("uPal"),e),n.uniform4f(this.cov.u("uWater"),r[0],r[1],r[2],r[3]),n.disable(n.BLEND),n.enable(n.STENCIL_TEST),n.depthFunc(n.LESS);for(let u=0;u<this.nGroups;u++){let l=this.groups[u*4],h=this.groups[u*4+1],c=this.groups[u*4+2],f=this.groups[u*4+3];h<=0||f<=0||(n.colorMask(!1,!1,!1,!1),n.depthMask(!1),n.disable(n.DEPTH_TEST),n.stencilFunc(n.ALWAYS,0,1),n.stencilOp(n.KEEP,n.KEEP,n.INVERT),n.stencilMask(1),n.useProgram(this.fan.p),n.bindVertexArray(this.fanVao),n.drawElements(n.TRIANGLES,h,n.UNSIGNED_INT,l*4),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.enable(n.DEPTH_TEST),n.stencilFunc(n.EQUAL,1,1),n.stencilOp(n.KEEP,n.ZERO,n.ZERO),n.useProgram(this.cov.p),n.bindVertexArray(this.covVao),n.drawArrays(n.TRIANGLES,c,f))}n.bindVertexArray(null),n.disable(n.STENCIL_TEST),n.disable(n.DEPTH_TEST),n.stencilMask(255),n.stencilFunc(n.ALWAYS,0,255),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.bindFramebuffer(n.READ_FRAMEBUFFER,i.fbo),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.pic.fbo),n.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null)}dispose(){this.worker.terminate();let e=this.g.gl;this.g.freeTarget(this.pic),this.pic=null,e.bindVertexArray(this.fanVao),e.deleteBuffer(this.posBuf),e.deleteBuffer(this.covBuf),e.deleteBuffer(this.idxBuf),e.bindVertexArray(null),e.deleteVertexArray(this.fanVao),e.deleteVertexArray(this.covVao),this.g.dispose(),Wt(e)}};var er={running:!1,join:()=>({people:0,served:0,result:null}),leave:o=>{},mayPost:(o,e,r)=>!1,post:(o,e,r)=>{}};var zn=12,Na=65536,Qc=.0012,ve=96,Zc=[360,540,720],ef=8,tf=64,rf=12,nf=8,ka=1,of=48,sf=120,Vn=384,af=["pencil","line","arc","circle"],uf=`#version 300 es
precision highp float;
layout(location = 0) in vec4 iAB;
layout(location = 1) in vec4 iL;
layout(location = 2) in vec4 iR;
uniform vec2 uFrame;
out vec2 vP;
flat out vec4 vAB;
flat out vec4 vL;
flat out vec3 vR;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1)) * 2.0 - 1.0;
  float hw = iL.w;
  vec2 ba = iAB.zw - iAB.xy;
  float L = length(ba);
  vec2 dx = L > 1e-6 ? ba / L : vec2(1.0, 0.0);
  vec2 dy = vec2(-dx.y, dx.x);
  vec2 P = (iAB.xy + iAB.zw) * 0.5 + dx * c.x * (L * 0.5 + hw * 1.5) + dy * c.y * hw * 1.5;
  vP = P;
  vAB = iAB;
  vL = iL;
  vR = iR.rgb;
  gl_Position = vec4(P / uFrame * 2.0, 0.0, 1.0);
}`,lf=`#version 300 es
precision highp float;
in vec2 vP;
flat in vec4 vAB;
flat in vec4 vL;
flat in vec3 vR;
out vec4 o;
void main() {
  vec2 a = vAB.xy, ba = vAB.zw - a, pa = vP - a;
  float ll = dot(ba, ba);
  float L = sqrt(ll);
  float hw = vL.w;
  float t = ll > 0.0 ? dot(pa, ba) / ll : 0.0;
  // a little past each end, so the joints of a bending curve leave no gap for the
  // colors to leak through
  float e = L > 0.0 ? hw / L : 0.0;
  if (t < -e || t > 1.0 + e) discard;
  vec2 tn = L > 0.0 ? ba / L : vec2(1.0, 0.0);
  float s = dot(pa, vec2(-tn.y, tn.x));
  if (abs(s) > hw) discard;
  o = vec4(s >= 0.0 ? vL.rgb : vR, 1.0);
}`,hf=`${je}
uniform sampler2D uSide, uMask;
uniform float uMode, uLevels, uHw, uSides, uAlong, uShift, uPicture, uT, uHasMask, uLo, uHi;
uniform vec2 uRes;
uniform vec3 uPal[4];
in vec2 vUV;
out vec4 o;
vec3 ramp(float x) {
  x = mod(x, 4.0);
  int a = int(floor(x));
  float f = smoothstep(0.0, 1.0, fract(x));
  return mix(uPal[a], uPal[(a + 1) % 4], f);
}
// (premultiplied, as the small grid contour() reads the range from : the picture as seen)
vec3 seenAt(vec2 uv) { vec4 c = texture(uSide, uv); return c.rgb * clamp(c.a, 0.0, 1.0); }
float lumaAt(vec2 uv) {
  vec2 d = 1.5 / uRes;
  vec3 c = seenAt(uv + vec2(d.x, d.y)) + seenAt(uv - vec2(d.x, d.y))
         + seenAt(uv + vec2(d.x, -d.y)) + seenAt(uv + vec2(-d.x, d.y));
  return dot(c * 0.25, vec3(0.299, 0.587, 0.114));
}
vec3 picAt(vec2 uv) {
  vec2 d = 2.0 / uRes;
  vec4 c = texture(uSide, uv + d) + texture(uSide, uv - d) + texture(uSide, uv + vec2(d.x, -d.y)) + texture(uSide, uv + vec2(-d.x, d.y));
  return c.rgb * 0.25;
}
float maskAt(vec2 uv) { return texture(uMask, vec2(uv.x, 1.0 - uv.y)).r; }
float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
vec3 painted(vec3 c, vec2 uv) {
  if (uPicture <= 0.0) return c;
  vec3 p = picAt(uv);
  float lp = lum(p), fl = 0.6 * lum(c);
  if (lp < fl) {
    vec3 up = p * min(fl / max(lp, 1e-3), 3.0);
    p = mix(c, up, clamp(lp * 3.0 / max(fl, 1e-3), 0.0, 1.0));
  }
  return mix(c, p, uPicture);
}
float stepAt(vec2 uv, float N) { return floor(clamp((lumaAt(uv) - uLo) / max(uHi - uLo, 1e-3), 0.0, 0.9999) * N); }
void main() {
  vec2 uv = vUV;
  vec2 px = uHw / uRes;
  if (uMode < 0.5) {
    // the people : the edge of their mask, inside one color, outside the other
    if (uHasMask < 0.5) discard;
    bool inside = maskAt(uv) > 0.5;
    bool edge = false;
    for (int i = 0; i < 8; i++) {
      float an = float(i) * 0.7853982;
      if ((maskAt(uv + vec2(cos(an), sin(an)) * px) > 0.5) != inside) edge = true;
    }
    if (!edge) discard;
    float u = og_vnoise(uv * 2.2 + vec2(uT * 0.03, -uT * 0.021)) * 2.0 + og_vnoise(uv * 5.1 - uT * 0.05) * 0.6;
    vec3 inner = ramp(uShift + uAlong * 2.0 * u);
    vec3 outer = mix(inner, ramp(uShift + 1.0 + uAlong * 2.0 * u), uSides);
    vec3 c = inside ? inner : outer;
    o = vec4(painted(c, uv), 1.0);
  } else {
    // the contour levels of the picture : where its brightness crosses a step
    float N = max(2.0, uLevels);
    float k = stepAt(uv, N);
    float kn = k;
    bool edge = false;
    for (int i = 0; i < 4; i++) {
      vec2 d = i == 0 ? vec2(px.x, 0.0) : i == 1 ? vec2(-px.x, 0.0) : i == 2 ? vec2(0.0, px.y) : vec2(0.0, -px.y);
      float kk = stepAt(uv + d, N);
      if (kk != k) { edge = true; kn = kk; }
    }
    if (!edge) discard;
    float stp = 0.6 + 1.4 * uAlong;
    vec3 own = ramp(uShift + k * stp);
    vec3 other = ramp(uShift + kn * stp);
    vec3 c = mix(mix(own, other, 0.5), own, uSides);
    o = vec4(painted(c, uv), 1.0);
  }
}`,cf=`#version 300 es
precision highp float; precision highp int;
uniform sampler2D uC;
out vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy) * 2;
  ivec2 m = textureSize(uC, 0) - 1;
  vec3 s = vec3(0.0);
  float n = 0.0;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) {
    vec4 v = texelFetch(uC, min(c + ivec2(x, y), m), 0);
    if (v.a > 0.5) { s += v.rgb; n += 1.0; }
  }
  o = n > 0.0 ? vec4(s / n, 1.0) : vec4(0.0);
}`,ff=`#version 300 es
precision highp float; precision highp int;
uniform sampler2D uC, uUp;
uniform vec4 uG;
uniform float uTop;
in vec2 vUV;
out vec4 o;
void main() {
  vec4 c = texelFetch(uC, ivec2(gl_FragCoord.xy), 0);
  if (c.a > 0.5) { o = vec4(c.rgb, 1.0); return; }
  o = uTop > 0.5 ? uG : texture(uUp, vUV);
}`,pf=`#version 300 es
precision highp float; precision highp int;
uniform sampler2D uC, uU;
uniform vec4 uG;
uniform float uK;
out vec4 o;
vec4 at(ivec2 c) { return texelFetch(uU, clamp(c, ivec2(0), textureSize(uU, 0) - 1), 0); }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 k = texelFetch(uC, c, 0);
  if (k.a > 0.5) { o = vec4(k.rgb, 1.0); return; }
  vec4 s = at(c + ivec2(1, 0)) + at(c - ivec2(1, 0)) + at(c + ivec2(0, 1)) + at(c - ivec2(0, 1));
  o = (s + uK * uG) / (4.0 + uK);
}`,df=`#version 300 es
precision highp float;
uniform sampler2D uNew, uOld;
uniform float uK;
in vec2 vUV;
out vec4 o;
void main() { o = mix(texture(uOld, vUV), texture(uNew, vUV), uK); }`,mf=`${je}
uniform sampler2D uM;
uniform float uLod, uDark, uMatte, uBands, uGrain, uT, uLift, uFill;
uniform vec2 uTexel;
in vec2 vUV;
out vec4 fragColor;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 d = uTexel * exp2(uLod) * 0.5;
  vec4 c = (textureLod(uM, vUV + d, uLod) + textureLod(uM, vUV - d, uLod)
          + textureLod(uM, vUV + vec2(d.x, -d.y), uLod) + textureLod(uM, vUV + vec2(-d.x, d.y), uLod)) * 0.25;
  float a = clamp(c.a, 0.0, 1.0);
  vec3 rgb = a > 1e-4 ? max(c.rgb / a, 0.0) : vec3(0.0);
  rgb *= uLift;
  // MATTE : less color and no glare (the highlights bend over, a paper's finish)
  float l = dot(rgb, vec3(0.299, 0.587, 0.114));
  rgb = mix(rgb, vec3(l), 0.5 * uMatte);
  vec3 over = max(rgb - 0.42, 0.0);
  rgb = rgb - over + over / (1.0 + uMatte * 3.0 * over);
  // DARKNESS : the whole field sinks toward the ground, the mids first
  rgb = pow(max(rgb, 0.0), vec3(1.0 + 0.7 * uDark)) * (1.0 - 0.35 * uDark);
  // GRAIN : a fine moving tooth (half as strong on the dome, where the frame is enlarged)
  vec2 gp = floor(gl_FragCoord.xy);
  // (the grain's frame count wrapped : the hash's input stays under ~1.4e4, where it
  // keeps its precision; unwrapped it passed 1e5 in a minute and the grain turned to
  // a pattern. 241 frames : the same tooth comes back every ten seconds)
  float g = hash(gp + mod(floor(uT * 24.0), 241.0) * vec2(17.0, 41.0)) - 0.5;
  float gk = uGrain * (uFill > 0.5 ? 0.5 : 1.0);
  // BANDS : the gradient in steps (the grain breaks them a little)
  if (uBands > 0.0) {
    float n = floor(mix(24.0, 3.0, uBands));
    rgb = floor(rgb * n + 0.5 + g * gk * 0.3) / n;
  }
  rgb *= 1.0 + g * gk * 0.32;
  rgb += g * gk * 0.012;
  fragColor = vec4(clamp(rgb, 0.0, 1.0), a);
}`,vf=`#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uFlip;
in vec2 vUV;
out vec4 o;
vec3 tap(vec2 uv) { vec4 c = texture(uTex, uv); return c.rgb * clamp(c.a, 0.0, 1.0); }
void main() {
  vec2 uv = uFlip > 0.5 ? vec2(vUV.x, 1.0 - vUV.y) : vUV;
  vec3 c = tap(uv - uStep) + tap(uv + uStep) + tap(uv + vec2(uStep.x, -uStep.y)) + tap(uv + vec2(-uStep.x, uStep.y));
  o = vec4(clamp(c * 0.25, 0.0, 1.0), 1.0);
}`,gf=[[.62,.5,.36],[.22,.3,.36],[.46,.2,.17],[.38,.43,.36]],ye=o=>o<0?0:o>1?1:o;function Ki(o,e,r){if(e.length<4)return null;let t=e[0],n=e[1],i=e[e.length-2],a=e[e.length-1];if(o===0){let p=e.slice();if(p.length<6)return{pts:Float32Array.from(p),closed:!1};for(let g=0;g<2;g++){let v=[p[0],p[1]];for(let b=0;b+3<p.length;b+=2){let y=p[b],S=p[b+1],w=p[b+2],T=p[b+3];v.push(y*.75+w*.25,S*.75+T*.25,y*.25+w*.75,S*.25+T*.75)}if(v.push(p[p.length-2],p[p.length-1]),p=v,p.length>4e3)break}let m=[p[0],p[1]];for(let g=2;g+1<p.length-2;g+=2)Math.hypot(p[g]-m[m.length-2],p[g+1]-m[m.length-1])>=Qc&&m.push(p[g],p[g+1]);return m.push(p[p.length-2],p[p.length-1]),{pts:Float32Array.from(m),closed:!1}}let s=Math.hypot(i-t,a-n);if(o===3){if(s<.004)return null;let p=Math.max(24,Math.min(160,Math.round(s*400))),m=new Float32Array(p*2),g=Math.atan2(a-n,i-t);for(let v=0;v<p;v++){let b=g+v/p*Math.PI*2;m[v*2]=t+Math.cos(b)*s,m[v*2+1]=n+Math.sin(b)*s}return{pts:m,closed:!0}}if(s<.004)return null;let u=Math.max(8,Math.min(96,Math.round(s*120))),l=new Float32Array((u+1)*2),h=-(a-n)/s,c=(i-t)/s,f=o===2?r*.5*s:0;for(let p=0;p<=u;p++){let m=p/u,g=o===2?Math.sin(m*Math.PI)*f:0;l[p*2]=t+(i-t)*m+h*g,l[p*2+1]=n+(a-n)*m+c*g}return{pts:l,closed:!1}}function bf(o){let e=2166136261;for(let r=0;r<o.length;r+=97)e=Math.imul(e^o[r],16777619);return e>>>0}var qn=class{constructor(e,r,t){this.w=r;this.h=t;e.getExtension("EXT_color_buffer_float");let n=this.g=new Ue(e,"diffusion");this.bandP=n.prog(lf,uf),this.picP=n.prog(hf),this.downP=n.prog(cf),this.initP=n.prog(ff),this.relaxP=n.prog(pf),this.emaP=n.prog(df),this.showP=n.prog(mf),this.packP=n.prog(vf,xr),this.bandVao=e.createVertexArray(),e.bindVertexArray(this.bandVao),this.bandBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.bandBuf),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW);let i=zn*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,i,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,i,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,i,32),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}g;bandP;picP;downP;initP;relaxP;emaP;showP;packP;bandVao;bandBuf;inst=new Float32Array(Na*zn);nInst=0;levels=[];rows=0;M=null;MF=null;mLevels=1;mi=0;mFresh=!0;blankTex=null;clock=new Be;inputs={};side=null;clearE=new Ee;seedE=new Ee;cleared=!1;reseedNow=!1;frame=[1,1];T=0;shift=0;grainT=0;rngS=Math.floor(Math.random()*2147483646)+1;logged=[];pending=[];live=[];drawing=new Map;rawOps=void 0;pendingOps=null;logN=0;turn=0;wanderers=[];player=new Jt;read=null;cur=new Uint8Array(ve*ve);prev=new Uint8Array(ve*ve);rgba=new Uint8Array(ve*ve*4);haveGrid=!1;lastGridAt=0;trails=new Map;client=null;pread=null;maskTex=null;maskW=0;maskH=0;hasMask=!1;nextPollAt=0;lastHash=-1;sameLooks=0;hasResult=!1;foundAt=-1e9;lvLo=0;lvHi=1;lvFresh=!0;lvOk=!1;lvHist=new Uint32Array(256);rand(){return this.rngS=this.rngS*16807%2147483647,(this.rngS-1)/2147483646}update(e){this.inputs={...e},this.clearE.fired(x(e,"clear",0))&&(this.cleared=!0),this.seedE.fired(x(e,"reseed",0))&&(this.reseedNow=!0)}setInput(e,r){this.inputs[e]=r,typeof r=="number"&&(e==="clear"&&this.clearE.fired(r)&&(this.cleared=!0),e==="reseed"&&this.seedE.fired(r)&&(this.reseedNow=!0))}feed(e,r){this.side=r}handOps(e){e!==this.rawOps&&(this.rawOps=e,this.pendingOps=e??[])}event(e){e==="clear"?this.cleared=!0:e==="reseed"&&(this.reseedNow=!0)}tool(){return Math.max(0,Math.min(3,Math.round(x(this.inputs,"tool",0))))}pointerHint(){return`drag : draw a ${af[this.tool()]} of color`}status(){let e=this.logged.length+this.pending.length+this.live.length;return`${e} stroke${e===1?"":"s"}`}halfWidth(){let e=ye(x(this.inputs,"width",.1));return .05*e*e}nextBase(){let e=Math.round(x(this.inputs,"colorPick",0));if(e>=1&&e<=4)return e-1;let r=this.turn%4;return this.turn++,r}pointer(e){let r=(e.u-.5)*this.frame[0],t=(e.v-.5)*this.frame[1];if(e.phase==="down"){this.drawing.set(e.pid,{tool:this.tool(),base:this.nextBase(),hw:this.halfWidth(),bend:Math.max(-1,Math.min(1,x(this.inputs,"bend",.5))),pts:[r,t],live:!e.commit,commit:e.commit});return}let n=this.drawing.get(e.pid);if(!n)return;if(e.phase==="move"){if(n.tool===0){let l=n.pts[n.pts.length-2],h=n.pts[n.pts.length-1];Math.hypot(r-l,t-h)>.0035&&n.pts.length<4e3&&n.pts.push(r,t)}else n.pts.length=2,n.pts.push(r,t);return}if(this.drawing.delete(e.pid),e.phase==="cancel")return;let i=Ki(n.tool,n.pts,n.bend);if(!i)return;let a={pts:i.pts,closed:i.closed,base:n.base,hw:n.hw,seed:this.rand()*40};if(n.live||!n.commit){for(this.live.push(a);this.live.length>of;)this.live.shift();return}this.logN++,a.id=this.logN;let s=[ka,n.tool,n.base,n.hw,n.bend,Math.round(a.seed*1e3)/1e3],u=n.tool===0?n.pts:n.pts.slice(0,2).concat(n.pts.slice(-2));for(let l of u)s.push(Math.round(l*1e4)/1e4);this.pending.push(a),n.commit({k:"stroke",id:this.logN,ev:s})}replay(e){let r=[],t=new Set,n=0;for(let i of e){if(i.k!=="stroke"||i.ev.length<10||i.ev[0]!==ka)continue;let a=i.ev;t.add(i.id),n=Math.max(n,i.id);let s=a.slice(6);if(!s.every(Number.isFinite))continue;let u=(h,c)=>Number.isFinite(h)?h:c,l=Ki(Math.round(u(a[1],0)),s,u(a[4],.5));l&&r.push({pts:l.pts,closed:l.closed,base:u(a[2],0),hw:Math.max(0,Math.min(.05,u(a[3],5e-4))),seed:u(a[5],0),id:i.id})}this.logged=r,this.pending=this.pending.filter(i=>!t.has(i.id??-1)&&(i.id??0)>n),this.logN=Math.max(this.logN,n),!e.length&&this.rawOps!==void 0&&(this.live=[],this.pending=[])}wanderStep(){let e=Math.max(0,Math.min(10,Math.round(x(this.inputs,"count",4))));for(this.reseedNow&&(this.wanderers.length=0);this.wanderers.length<e;){let r=this.wanderers.length,t=r*2.39996+this.rand()*.6,n=r===0?.05:.14+.1*this.rand();this.wanderers.push({seed:this.rand()*40,kind:r%3,base:r%4,ph:this.rand()*6.283,hx:Math.cos(t)*n,hy:Math.sin(t)*n})}this.wanderers.length>e&&(this.wanderers.length=e)}wanderCurve(e){let r=this.T,t=e.seed,n=this.frame[0],i=Te()>0?.22:.3,a=Te()>0?.7:1,s=e.hx*n*a+Math.sin(r*.13+t)*i*n*.5+Math.sin(r*.071+t*2.1)*.05,u=e.hy*a+Math.cos(r*.11+t*1.7)*i*.5,l=.1+.1*(.5+.5*Math.sin(t*3.3))+.03*Math.sin(r*.23+t),h,c=!1;if(e.kind===0){h=new Float32Array(64*2);for(let p=0;p<64;p++){let m=p/64*Math.PI*2,g=l*(1+.3*Math.sin(2*m+r*.37+t)+.16*Math.sin(3*m-r*.29+t*2.3));h[p*2]=s+Math.cos(m)*g,h[p*2+1]=u+Math.sin(m)*g}c=!0}else if(e.kind===1){h=new Float32Array(48*2);let p=r*.09+t*2,m=Math.PI*(.7+.5*(.5+.5*Math.sin(t*5.1+r*.05))),g=l*1.6;for(let v=0;v<48;v++){let b=p+v/47*m;h[v*2]=s+Math.cos(b)*g,h[v*2+1]=u+Math.sin(b)*g}}else{h=new Float32Array(40*2);let p=t*1.3+r*.05,m=Math.cos(p),g=Math.sin(p),v=.22+.1*Math.sin(t*2.7);for(let b=0;b<40;b++){let y=b/39*2-1,S=Math.sin((y+1)*Math.PI*.5)*.07*Math.sin(r*.31+t);h[b*2]=s+m*y*v-g*S,h[b*2+1]=u+g*y*v+m*S}}return{pts:h,closed:c,base:e.base,hw:this.halfWidth(),seed:t}}readSide(e){let r=this.g,t=r.gl;if(!this.side)return!1;this.read||(this.read=new Lt(t));let n=this.read.takeLatest();if(n){this.prev.set(this.cur);for(let i=0;i<ve;i++){let a=(ve-1-i)*ve*4,s=i*ve;for(let u=0;u<ve;u++){let l=a+u*4;this.cur[s+u]=n.grid[l]*77+n.grid[l+1]*150+n.grid[l+2]*29>>8}}this.rgba.set(n.grid),this.haveGrid||this.prev.set(this.cur),this.haveGrid=!0}return e-this.lastGridAt>30&&(this.lastGridAt=e,this.packP.use().f2("uStep",.25/ve,.25/ve).f1("uFlip",0),this.read.kick(ve,ve,this.side,this.packP.p,this.packP.u("uTex"),r.vao,!1)),!!n}contour(e,r){if(!this.side){this.lvOk=!1;return}if(!this.readSide(r))return;let t=this.lvHist;t.fill(0);let n=ve*ve;for(let f=0;f<n;f++)t[this.cur[f]]++;let i=0,a=-1,s=255;for(let f=0;f<256;f++)if(i+=t[f],a<0&&i>=n*.05&&(a=f),i>=n*.95){s=f;break}let u=a/255,l=s/255;if(this.lvOk=l-u>=.015,!this.lvOk)return;this.foundAt=r;let h=.04;if(l-u<h){let f=Math.min(1-h/2,Math.max(h/2,(u+l)/2));u=f-h/2,l=f+h/2}let c=this.lvFresh||u>this.lvHi||l<this.lvLo?1:1-Math.exp(-Math.max(0,e)/1.2);this.lvFresh=!1,this.lvLo+=(u-this.lvLo)*c,this.lvHi+=(l-this.lvHi)*c}thingsStep(e,r){let t=.3+5.7*Math.pow(ye(x(this.inputs,"trail",.4)),1.5);if(this.readSide(r)){let i={...Fn(),on:!0,sens:ye(x(this.inputs,"sens",.9)),grid:"free",voices:"poly",slide:!1},a=new Float32Array([110,220,440,880]);this.player.step({cur:this.cur,prev:this.prev,rgba:this.rgba,fresh:!1,dt:Math.max(e,1/60),nowMs:r,cfg:i,table:a,aspect:this.frame[0]/this.frame[1],radial:(u,l)=>Math.hypot(u-.5,l-.5)*2,beats:0,bpm:120,bar:4,mod:()=>{}});let s=new Set;for(let u of this.player.playingThings("height",(l,h)=>Math.hypot(l-.5,h-.5)*2)){s.add(u.id);let l=(u.x-.5)*this.frame[0],h=(.5-u.y)*this.frame[1],c=this.trails.get(u.id);c||(c={pts:[],t:[],col:[],base:u.id*1.618%4,gone:-1},this.trails.set(u.id,c)),c.gone=-1;let f=c.pts.length;if(f===0||Math.hypot(l-c.pts[f-2],h-c.pts[f-1])>.004){c.pts.push(l,h),c.t.push(this.T);let p=Math.max(0,Math.min(ve-1,Math.round(u.x*(ve-1)))),g=(Math.max(0,Math.min(ve-1,Math.round((1-u.y)*(ve-1))))*ve+p)*4;c.col.push(this.rgba[g]/255,this.rgba[g+1]/255,this.rgba[g+2]/255)}}for(let[u,l]of this.trails)!s.has(u)&&l.gone<0&&(l.gone=this.T)}for(let[i,a]of this.trails){let s=0;for(;s<a.t.length&&this.T-a.t[s]>t;)s++;s&&(a.pts.splice(0,s*2),a.t.splice(0,s),a.col.splice(0,s*3)),a.t.length<2&&(a.gone>=0||a.t.length===0)&&this.trails.delete(i)}}trailCurves(){let e=.3+5.7*Math.pow(ye(x(this.inputs,"trail",.4)),1.5),r=[],t=this.halfWidth();for(let[n,i]of this.trails){let a=i.t.length;if(a<2)continue;let s=new Float32Array(a);for(let u=0;u<a;u++)s[u]=ye(1-(this.T-i.t[u])/e)*ye((this.T-i.t[0])*4+.25);r.push({pts:Float32Array.from(i.pts),closed:!1,base:i.base,hw:t,seed:n*.37,fade:s,color:Float32Array.from(i.col)})}return r}peopleStep(e){let r=this.g.gl;if(!this.side){this.hasMask=!1;return}let t=this.client??(this.client=er.join());t.people=Math.max(1,Math.min(4,Math.round(x(this.inputs,"people",2))));let n=this.w,i=this.h,a=n>=i?Vn:Math.max(16,Math.round(Vn*n/i)),s=n>=i?Math.max(16,Math.round(Vn*i/n)):Vn;this.pread||(this.pread=new Lt(r,3));let u=this.pread;if(er.mayPost(t,e,e>=this.nextPollAt)){let h=u.takeLatest();if(h&&h.w===a&&h.h===s){let c=bf(h.grid);this.sameLooks=this.hasResult&&c===this.lastHash?this.sameLooks+1:0,this.sameLooks>=3?(this.nextPollAt=e+150,t.served=e):(this.lastHash=c,er.post(t,new ImageData(new Uint8ClampedArray(h.grid),a,s),e),this.nextPollAt=e+1e3/30-4)}}let l=t.result;if(l)if(t.result=null,this.hasResult=!0,!l.mask)this.hasMask=!1;else{if(!this.maskTex){let h=r.createTexture();r.bindTexture(r.TEXTURE_2D,h),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),this.maskTex=h}r.bindTexture(r.TEXTURE_2D,this.maskTex),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_ALIGNMENT,1),l.w!==this.maskW||l.h!==this.maskH?(r.texImage2D(r.TEXTURE_2D,0,r.R8,l.w,l.h,0,r.RED,r.UNSIGNED_BYTE,l.mask),this.maskW=l.w,this.maskH=l.h):r.texSubImage2D(r.TEXTURE_2D,0,0,0,l.w,l.h,r.RED,r.UNSIGNED_BYTE,l.mask),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.bindTexture(r.TEXTURE_2D,null),this.hasMask=!0}er.running&&(u.full&&u.dropInFlight(),this.packP.use().f2("uStep",.25/a,.25/s).f1("uFlip",1),u.kick(a,s,this.side,this.packP.p,this.packP.u("uTex"),this.g.vao,!1))}ensure(e){if(this.levels.length&&this.rows===e&&this.M)return;let r=this.g,t=r.gl;this.freeLevels(),this.rows=e;let n=e,i=Math.max(8,Math.round(e*this.w/Math.max(1,this.h)));for(;this.levels.push({w:i,h:n,C:r.target(i,n,{half:"rgba"}),U:[r.target(i,n,{half:"rgba",linear:!0}),r.target(i,n,{half:"rgba",linear:!0})]}),!(Math.min(i,n)<=ef);)i=Math.ceil(i/2),n=Math.ceil(n/2);let a=this.levels[0];this.mLevels=Math.floor(Math.log2(Math.max(a.w,a.h)))+1;let s=()=>{let h=t.createTexture();t.bindTexture(t.TEXTURE_2D,h),t.texStorage2D(t.TEXTURE_2D,this.mLevels,t.RGBA16F,a.w,a.h),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let c=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,c),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,h,0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null),[h,c]},u=s(),l=s();this.M=[u[0],l[0]],this.MF=[u[1],l[1]],this.mFresh=!0}freeLevels(){let e=this.g,r=e.gl;for(let t of this.levels)e.freeTarget(t.C),e.freeTarget(t.U[0]),e.freeTarget(t.U[1]);if(this.levels=[],this.M)for(let t of this.M)r.deleteTexture(t);if(this.MF)for(let t of this.MF)r.deleteFramebuffer(t);this.M=null,this.MF=null}blank(){if(this.blankTex)return this.blankTex;let e=this.g.gl,r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e.bindTexture(e.TEXTURE_2D,null),this.blankTex=r,r}ramp(e,r,t,n){r=(r%4+4)%4;let i=Math.floor(r),a=r-i,s=a*a*(3-2*a),u=(i+1)%4;for(let l=0;l<3;l++)t[n+l]=e[i*3+l]*(1-s)+e[u*3+l]*s}emit(e,r,t,n,i,a,s,u){let l=e.pts,h=l.length>>1;if(h<2)return;let c=Math.max(1.25*u,e.hw),f=this.T,p=e.closed?h:h-1,m=[0,0,0,0,0,0],g=y=>{let S=l[y*2],w=l[y*2+1];if(n<=0)return[S,w];let T=e.seed;return[S+n*.03*Math.sin(w*3.1+f*.37+T),w+n*.03*Math.cos(S*2.7+f*.29+T*1.3)]},[v,b]=g(0);for(let y=0;y<p;y++){if(this.nInst>=Na)return;let S=(y+1)%h,[w,T]=g(S),_=(y+.5)/p,U=e.closed?1-Math.abs(2*_-1):_,V=this.shift+e.base+a*2*U;this.ramp(r,V,m,0),this.ramp(r,V+1,m,3);let O=m[0],F=m[1],R=m[2],P=O+(m[3]-O)*i,E=F+(m[4]-F)*i,I=R+(m[5]-R)*i;if(e.color&&s>0){let q=y*3,re=e.color[q],Z=e.color[q+1],W=e.color[q+2],j=re*.299+Z*.587+W*.114,C=.6*(O*.299+F*.587+R*.114);if(j<C){let Q=Math.min(C/Math.max(j,.001),3),oe=Math.min(1,j*3/Math.max(C,.001));re=O+(re*Q-O)*oe,Z=F+(Z*Q-F)*oe,W=R+(W*Q-R)*oe}O+=(re-O)*s,F+=(Z-F)*s,R+=(W-R)*s,P+=(re-P)*s,E+=(Z-E)*s,I+=(W-I)*s}if(e.fade){let q=(e.fade[y]+e.fade[S])*.5;O=t[0]+(O-t[0])*q,F=t[1]+(F-t[1])*q,R=t[2]+(R-t[2])*q,P=t[0]+(P-t[0])*q,E=t[1]+(E-t[1])*q,I=t[2]+(I-t[2])*q}let G=this.nInst*zn,B=this.inst;B[G]=v,B[G+1]=b,B[G+2]=w,B[G+3]=T,B[G+4]=O,B[G+5]=F,B[G+6]=R,B[G+7]=c,B[G+8]=P,B[G+9]=E,B[G+10]=I,B[G+11]=0,this.nInst++,v=w,b=T}}render(e,r){let t=this.g,n=t.gl;if(!t.ok){n.bindFramebuffer(n.FRAMEBUFFER,e),n.viewport(0,0,this.w,this.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.FRAMEBUFFER,null);return}let i=this.inputs,a=Te()>0;this.frame=[a?1:this.w/Math.max(1,this.h),1];let s=Zc[Math.max(0,Math.min(2,Math.round(x(i,"detail",1))))];this.ensure(Math.min(s,this.h));let u=this.clock.tick(r),l=performance.now();if(this.pendingOps){let C=this.pendingOps;this.pendingOps=null,this.replay(C)}this.cleared&&(this.cleared=!1,this.live=[],this.pending=[],this.trails.clear());let h=.05+1.4*Math.pow(ye(x(i,"speed",.3)),1.5);if(this.T+=u*h,this.T>=1e5){this.T-=1e5;for(let C of this.trails.values())for(let Q=0;Q<C.t.length;Q++)C.t[Q]-=1e5}this.shift=(this.shift+u*.25*Math.pow(ye(x(i,"breathe",.15)),1.5))%4,this.grainT=(this.grainT+u)%1e3;let c=Math.max(0,Math.min(4,Math.round(x(i,"curves",1))));this.wanderStep(),this.reseedNow=!1,c===3&&u>0?this.thingsStep(u,l):c!==3&&this.trails.size&&this.trails.clear(),c===2&&this.peopleStep(l),c===4?this.contour(u,l):this.lvFresh=!0;let f=[];for(let C=0;C<4;C++)f.push(...ce(i,`color${C+1}`,gf[C]));let p=ce(i,"ground",[.018,.018,.022]),m=ye(x(i,"groundOp",1)),g=ye(x(i,"sides",.55)),v=ye(x(i,"along",.4)),b=ye(x(i,"picture",0)),y=ye(x(i,"drift",.25)),S=1+.8*ye(x(i,"audio",0))*de.feature("level"),w=this.levels[0],T=1/w.h;this.nInst=0;let _=c===3?this.trailCurves():[],U=0;for(let C of _){let Q=C.pts.length>>1;if(!C.fade){U+=Math.max(0,Q-1);continue}for(let oe=1;oe<Q;oe++)U+=(C.fade[oe-1]+C.fade[oe])*.5}(c===2&&this.hasMask||_.length>=2&&U>=sf)&&(this.foundAt=l);let V=(c===2||c===3||c===4)&&l-this.foundAt>2e3;if(c===1||V)for(let C of this.wanderers)this.emit(this.wanderCurve(C),f,p,0,g,v,b,T);for(let C of _)this.emit(C,f,p,0,g,v,b,T);for(let C of this.logged)this.emit(C,f,p,y,g,v,0,T);for(let C of this.pending)this.emit(C,f,p,y,g,v,0,T);for(let C of this.live)this.emit(C,f,p,y,g,v,0,T);for(let C of this.drawing.values()){let Q=Ki(C.tool,C.tool===0||C.pts.length>=4?C.pts:[],C.bend);Q&&this.emit({pts:Q.pts,closed:Q.closed,base:C.base,hw:C.hw,seed:0},f,p,0,g,v,0,T)}n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindFramebuffer(n.FRAMEBUFFER,w.C.fbo),n.viewport(0,0,w.w,w.h),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT);let O=new Float32Array(f),F=Math.max(1.25,this.halfWidth()/T);if(c===2&&this.hasMask||c===4&&this.side&&this.lvOk){let C=this.picP;C.use().i1("uSide",0).i1("uMask",1).f2("RENDERSIZE",w.w,w.h).f2("uRes",w.w,w.h).f1("uMode",c===2?0:1).f1("uLevels",Math.round(Math.max(2,Math.min(12,x(i,"levels",5))))).f1("uHw",F).f1("uSides",g).f1("uAlong",v).f1("uShift",this.shift).f1("uPicture",b).f1("uT",this.T).f1("uHasMask",this.hasMask?1:0).f1("uLo",this.lvLo).f1("uHi",this.lvHi),n.uniform3fv(C.u("uPal"),O),t.bind(0,this.side??this.blank()),t.bind(1,this.maskTex??this.blank()),t.draw(w.C.fbo,w.w,w.h)}this.nInst>0&&(n.bindVertexArray(this.bandVao),n.bindBuffer(n.ARRAY_BUFFER,this.bandBuf),n.bufferSubData(n.ARRAY_BUFFER,0,this.inst,0,this.nInst*zn),n.bindBuffer(n.ARRAY_BUFFER,null),this.bandP.use().f2("uFrame",this.frame[0],this.frame[1]),n.bindFramebuffer(n.FRAMEBUFFER,w.C.fbo),n.viewport(0,0,w.w,w.h),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,this.nInst),n.bindVertexArray(null)),this.downP.use().i1("uC",0);for(let C=1;C<this.levels.length;C++)t.bind(0,this.levels[C-1].C.tex),t.draw(this.levels[C].C.fbo,this.levels[C].w,this.levels[C].h);let R=[p[0]*m,p[1]*m,p[2]*m,m],P=ye(x(i,"reach",.55)),E=P>=.995?0:.02*Math.pow(60,P),I=E>0?T/E*(T/E):0,G=null;for(let C=this.levels.length-1;C>=0;C--){let Q=this.levels[C];this.initP.use().i1("uC",0).i1("uUp",1).f4("uG",R[0],R[1],R[2],R[3]).f1("uTop",G?0:1),t.bind(0,Q.C.tex),t.bind(1,G?G.tex:this.blank()),t.draw(Q.U[0].fbo,Q.w,Q.h),t.bind(1,null);let oe=C===this.levels.length-1?tf:C===0?nf:rf,he=I*Math.pow(4,C);this.relaxP.use().i1("uC",0).i1("uU",1).f4("uG",R[0],R[1],R[2],R[3]).f1("uK",he);let ue=0;for(let se=0;se<oe;se++)t.bind(1,Q.U[ue].tex),t.draw(Q.U[1-ue].fbo,Q.w,Q.h),ue=1-ue;t.bind(1,null),G=Q.U[ue]}let B=ye(x(i,"linger",.2)),q=2.5*B*B,re=this.mFresh||q<.005?1:1-Math.exp(-u/q),Z=1-this.mi;this.emaP.use().i1("uNew",0).i1("uOld",1).f1("uK",u>0?re:1),t.bind(0,G.tex),t.bind(1,this.M[this.mi]),t.draw(this.MF[Z],w.w,w.h),t.bind(1,null),this.mi=Z,this.mFresh=!1,n.bindTexture(n.TEXTURE_2D,this.M[this.mi]),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,null);let W=ye(x(i,"soften",.15)),j=Math.min(this.mLevels-1,W*W*6);this.showP.use().i1("uM",0).f2("RENDERSIZE",this.w,this.h).f2("uTexel",1/w.w,1/w.h).f1("uLod",j).f1("uDark",ye(x(i,"darkness",.25))).f1("uMatte",ye(x(i,"matte",.5))).f1("uBands",ye(x(i,"bands",0))).f1("uGrain",ye(x(i,"grain",.25))).f1("uT",this.grainT).f1("uLift",S).f1("uFill",a?1:0),t.bind(0,this.M[this.mi]),t.draw(e,this.w,this.h),t.done(2)}dispose(){let e=this.g,r=e.gl;this.freeLevels(),this.blankTex&&r.deleteTexture(this.blankTex),this.blankTex=null,this.maskTex&&r.deleteTexture(this.maskTex),this.maskTex=null,this.read?.dispose(),this.read=null,this.pread?.dispose(),this.pread=null,this.client&&er.leave(this.client),this.client=null,r.bindVertexArray(this.bandVao),r.deleteBuffer(this.bandBuf),r.bindVertexArray(null),r.deleteVertexArray(this.bandVao),e.dispose()}};var La={"gen-model":(o,e,r)=>new Sn(o,e,r),"gen-relief":(o,e,r)=>new kn(o,e,r),"gen-fur":(o,e,r)=>new Ln(o,e,r),"gen-lattice":(o,e,r)=>new In(o,e,r),"gen-automata":(o,e,r)=>new Bn(o,e,r),"gen-marble":(o,e,r)=>new Gn(o,e,r),"gen-diffuse":(o,e,r)=>new qn(o,e,r)},xf=Object.keys(La);function yf(o,e,r,t){let n=La[o];return n?n(e,r,t):null}return Qa(wf);})();
