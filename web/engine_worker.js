// Built by tool/build_engine_worker.dart. Source adf2b1c3
(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.rT(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.lV(b)
return new s(c,this)}:function(){if(s===null)s=A.lV(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.lV(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
m1(a,b,c,d){return{i:a,p:b,e:c,x:d}},
kQ(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.lY==null){A.rz()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.n8("Return interceptor for "+A.D(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.iD
if(o==null)o=$.iD=A.kP(n)
p=q[o]}if(p!=null)return p
p=A.rG(a)
if(p!=null)return p
if(typeof a=="function")return B.bb
s=Object.getPrototypeOf(a)
if(s==null)return B.aw
if(s===Object.prototype)return B.aw
if(typeof q=="function"){o=$.iD
if(o==null)o=$.iD=A.kP(n)
Object.defineProperty(q,o,{value:B.a6,enumerable:false,writable:true,configurable:true})
return B.a6}return B.a6},
mq(a,b){if(a<0||a>4294967295)throw A.e(A.ab(a,0,4294967295,"length",null))
return J.p8(new Array(a),b)},
ht(a,b){if(a<0)throw A.e(A.aw("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.h("F<0>"))},
hs(a,b){if(a<0)throw A.e(A.aw("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.h("F<0>"))},
p8(a,b){var s=A.b(a,b.h("F<0>"))
s.$flags=1
return s},
p9(a,b){var s=t.e8
return J.oI(s.a(a),s.a(b))},
mr(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
pa(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.mr(r))break;++b}return b},
pb(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.mr(q))break}return b},
bV(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dO.prototype
return J.f6.prototype}if(typeof a=="string")return J.bD.prototype
if(a==null)return J.dP.prototype
if(typeof a=="boolean")return J.f5.prototype
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bf.prototype
if(typeof a=="symbol")return J.cS.prototype
if(typeof a=="bigint")return J.cR.prototype
return a}if(a instanceof A.m)return a
return J.kQ(a)},
G(a){if(typeof a=="string")return J.bD.prototype
if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bf.prototype
if(typeof a=="symbol")return J.cS.prototype
if(typeof a=="bigint")return J.cR.prototype
return a}if(a instanceof A.m)return a
return J.kQ(a)},
as(a){if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bf.prototype
if(typeof a=="symbol")return J.cS.prototype
if(typeof a=="bigint")return J.cR.prototype
return a}if(a instanceof A.m)return a
return J.kQ(a)},
rt(a){if(typeof a=="number")return J.c5.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.bM.prototype
return a},
ru(a){if(typeof a=="number")return J.c5.prototype
if(typeof a=="string")return J.bD.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.bM.prototype
return a},
rv(a){if(typeof a=="string")return J.bD.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.bM.prototype
return a},
bW(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bf.prototype
if(typeof a=="symbol")return J.cS.prototype
if(typeof a=="bigint")return J.cR.prototype
return a}if(a instanceof A.m)return a
return J.kQ(a)},
A(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bV(a).N(a,b)},
J(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.rF(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.G(a).i(a,b)},
dh(a,b,c){return J.as(a).m(a,b,c)},
cF(a,b){return J.as(a).v(a,b)},
oB(a,b){return J.as(a).S(a,b)},
m7(a,b){return J.rv(a).cp(a,b)},
oC(a,b){return J.as(a).af(a,b)},
h_(a){return J.bW(a).dm(a)},
oD(a,b,c){return J.bW(a).bC(a,b,c)},
oE(a){return J.bW(a).dq(a)},
oF(a,b,c){return J.bW(a).bD(a,b,c)},
oG(a,b,c){return J.bW(a).dr(a,b,c)},
oH(a){return J.bW(a).ds(a)},
lp(a,b,c){return J.bW(a).bE(a,b,c)},
b5(a){return J.bW(a).dt(a)},
di(a,b,c){return J.bW(a).bF(a,b,c)},
m8(a,b){return J.as(a).bG(a,b)},
oI(a,b){return J.ru(a).aq(a,b)},
m9(a,b){return J.G(a).M(a,b)},
h0(a,b){return J.as(a).Y(a,b)},
oJ(a,b){return J.as(a).ao(a,b)},
oK(a,b,c){return J.as(a).bL(a,b,c)},
oL(a,b){return J.as(a).a4(a,b)},
ma(a){return J.as(a).gaG(a)},
aA(a){return J.bV(a).gC(a)},
mb(a){return J.G(a).gH(a)},
O(a){return J.as(a).gp(a)},
mc(a){return J.as(a).gaH(a)},
a6(a){return J.G(a).gk(a)},
oM(a){return J.bV(a).ga1(a)},
md(a,b,c){return J.as(a).aP(a,b,c)},
oN(a,b,c,d,e){return J.as(a).a6(a,b,c,d,e)},
cG(a,b){return J.as(a).al(a,b)},
lq(a){return J.rt(a).t(a)},
bx(a){return J.bV(a).q(a)},
f2:function f2(){},
f5:function f5(){},
dP:function dP(){},
dQ:function dQ(){},
bF:function bF(){},
ff:function ff(){},
bM:function bM(){},
bf:function bf(){},
cR:function cR(){},
cS:function cS(){},
F:function F(a){this.$ti=a},
f4:function f4(){},
hu:function hu(a){this.$ti=a},
bZ:function bZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c5:function c5(){},
dO:function dO(){},
f6:function f6(){},
bD:function bD(){}},A={lv:function lv(){},
dm(a,b,c){if(t.U.b(a))return new A.ee(a,b.h("@<0>").G(c).h("ee<1,2>"))
return new A.c_(a,b.h("@<0>").G(c).h("c_<1,2>"))},
mt(a){return new A.bE("Field '"+a+"' has been assigned during initialization.")},
mu(a){return new A.bE("Field '"+a+"' has not been initialized.")},
pd(a){return new A.bE("Field '"+a+"' has already been initialized.")},
bo(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hU(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
kt(a,b,c){return a},
lZ(a){var s,r
for(s=$.aK.length,r=0;r<s;++r)if(a===$.aK[r])return!0
return!1},
cZ(a,b,c,d){A.aj(b,"start")
if(c!=null){A.aj(c,"end")
if(b>c)A.v(A.ab(b,0,c,"start",null))}return new A.bn(a,b,c,d.h("bn<0>"))},
hB(a,b,c,d){if(t.U.b(a))return new A.c1(a,b,c.h("@<0>").G(d).h("c1<1,2>"))
return new A.bh(a,b,c.h("@<0>").G(d).h("bh<1,2>"))},
n5(a,b,c){var s="count"
if(t.U.b(a)){A.dk(b,s,t.S)
A.aj(b,s)
return new A.cM(a,b,c.h("cM<0>"))}A.dk(b,s,t.S)
A.aj(b,s)
return new A.bl(a,b,c.h("bl<0>"))},
ho(a,b,c){return new A.cL(a,b,c.h("cL<0>"))},
ax(){return new A.ct("No element")},
p5(){return new A.ct("Too many elements")},
mp(){return new A.ct("Too few elements")},
d1:function d1(a){this.a=0
this.b=a},
ec:function ec(a){this.a=0
this.b=a},
bO:function bO(){},
dn:function dn(a,b){this.a=a
this.$ti=b},
c_:function c_(a,b){this.a=a
this.$ti=b},
ee:function ee(a,b){this.a=a
this.$ti=b},
ed:function ed(){},
b6:function b6(a,b){this.a=a
this.$ti=b},
c0:function c0(a,b){this.a=a
this.$ti=b},
h7:function h7(a,b){this.a=a
this.b=b},
h6:function h6(a){this.a=a},
bE:function bE(a){this.a=a},
a9:function a9(a){this.a=a},
hR:function hR(){},
u:function u(){},
a3:function a3(){},
bn:function bn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
c8:function c8(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bh:function bh(a,b,c){this.a=a
this.b=b
this.$ti=c},
c1:function c1(a,b,c){this.a=a
this.b=b
this.$ti=c},
c9:function c9(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bi:function bi(a,b,c){this.a=a
this.b=b
this.$ti=c},
al:function al(a,b,c){this.a=a
this.b=b
this.$ti=c},
cu:function cu(a,b,c){this.a=a
this.b=b
this.$ti=c},
ba:function ba(a,b,c){this.a=a
this.b=b
this.$ti=c},
dG:function dG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bl:function bl(a,b,c){this.a=a
this.b=b
this.$ti=c},
cM:function cM(a,b,c){this.a=a
this.b=b
this.$ti=c},
e7:function e7(a,b,c){this.a=a
this.b=b
this.$ti=c},
b9:function b9(a){this.$ti=a},
dE:function dE(a){this.$ti=a},
c4:function c4(a,b,c){this.a=a
this.b=b
this.$ti=c},
cL:function cL(a,b,c){this.a=a
this.b=b
this.$ti=c},
aD:function aD(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
au:function au(){},
bN:function bN(){},
d0:function d0(){},
ex:function ex(){},
oX(){throw A.e(A.aS("Cannot modify unmodifiable Map"))},
oY(){throw A.e(A.aS("Cannot modify constant Set"))},
og(a){var s=A.of(a)
if(s!=null)return s
return"minified:"+a},
rF(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
D(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bx(a)
return s},
e5(a){var s,r=$.mS
if(r==null)r=$.mS=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
fi(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.e(A.ab(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
mZ(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.j.dP(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
fh(a){var s,r,q,p
if(a instanceof A.m)return A.av(A.ad(a),null)
s=J.bV(a)
if(s===B.ba||s===B.bc||t.ak.b(a)){r=B.a9(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.av(A.ad(a),null)},
n_(a){var s,r,q
if(a==null||typeof a=="number"||A.jV(a))return J.bx(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.at)return a.q(0)
if(a instanceof A.aI)return a.dh(!0)
s=$.oz()
for(r=0;r<1;++r){q=s[r].fE(a)
if(q!=null)return q}return"Instance of '"+A.fh(a)+"'"},
mR(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
pq(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r){q=a[r]
if(!A.cD(q))throw A.e(A.bU(q))
if(q<=65535)B.c.v(p,q)
else if(q<=1114111){B.c.v(p,55296+(B.a.u(q-65536,10)&1023))
B.c.v(p,56320+(q&1023))}else throw A.e(A.bU(q))}return A.mR(p)},
pp(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.cD(q))throw A.e(A.bU(q))
if(q<0)throw A.e(A.bU(q))
if(q>65535)return A.pq(a)}return A.mR(a)},
pr(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
fj(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.u(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.ab(a,0,1114111,null,null))},
n1(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.a.a5(h,1000)
g+=B.a.a8(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
aH(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
fg(a){return a.c?A.aH(a).getUTCFullYear()+0:A.aH(a).getFullYear()+0},
mX(a){return a.c?A.aH(a).getUTCMonth()+1:A.aH(a).getMonth()+1},
mT(a){return a.c?A.aH(a).getUTCDate()+0:A.aH(a).getDate()+0},
mU(a){return a.c?A.aH(a).getUTCHours()+0:A.aH(a).getHours()+0},
mW(a){return a.c?A.aH(a).getUTCMinutes()+0:A.aH(a).getMinutes()+0},
mY(a){return a.c?A.aH(a).getUTCSeconds()+0:A.aH(a).getSeconds()+0},
mV(a){return a.c?A.aH(a).getUTCMilliseconds()+0:A.aH(a).getMilliseconds()+0},
po(a){var s=a.$thrownJsError
if(s==null)return null
return A.dd(s)},
n0(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a0(a,s)
a.$thrownJsError=s
s.stack=b.q(0)}},
H(a){throw A.e(A.bU(a))},
a(a,b){if(a==null)J.a6(a)
throw A.e(A.fV(a,b))},
fV(a,b){var s,r="index"
if(!A.cD(b))return new A.aW(!0,b,r,null)
s=A.j(J.a6(a))
if(b<0||b>=s)return A.f0(b,s,a,null,r)
return A.hP(b,r)},
ro(a,b,c){if(a>c)return A.ab(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ab(b,a,c,"end",null)
return new A.aW(!0,b,"end",null)},
bU(a){return new A.aW(!0,a,null,null)},
bv(a){return a},
e(a){return A.a0(a,new Error())},
a0(a,b){var s
if(a==null)a=new A.bp()
b.dartException=a
s=A.rU
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
rU(){return J.bx(this.dartException)},
v(a,b){throw A.a0(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.v(A.qi(a,b,c),s)},
qi(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.ea("'"+s+"': Cannot "+o+" "+l+k+n)},
a1(a){throw A.e(A.Z(a))},
bq(a){var s,r,q,p,o,n
a=A.oe(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.hV(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
hW(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
n7(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
lw(a,b){var s=b==null,r=s?null:b.method
return new A.f8(a,r,s?null:b.receiver)},
bY(a){var s
if(a==null)return new A.hD(a)
if(a instanceof A.dF){s=a.a
return A.bX(a,s==null?A.ey(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bX(a,a.dartException)
return A.rb(a)},
bX(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
rb(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.u(r,16)&8191)===10)switch(q){case 438:return A.bX(a,A.lw(A.D(s)+" (Error "+q+")",null))
case 445:case 5007:A.D(s)
return A.bX(a,new A.e2())}}if(a instanceof TypeError){p=$.om()
o=$.on()
n=$.oo()
m=$.op()
l=$.os()
k=$.ot()
j=$.or()
$.oq()
i=$.ov()
h=$.ou()
g=p.ar(s)
if(g!=null)return A.bX(a,A.lw(A.am(s),g))
else{g=o.ar(s)
if(g!=null){g.method="call"
return A.bX(a,A.lw(A.am(s),g))}else if(n.ar(s)!=null||m.ar(s)!=null||l.ar(s)!=null||k.ar(s)!=null||j.ar(s)!=null||m.ar(s)!=null||i.ar(s)!=null||h.ar(s)!=null){A.am(s)
return A.bX(a,new A.e2())}}return A.bX(a,new A.ft(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.e8()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bX(a,new A.aW(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.e8()
return a},
dd(a){var s
if(a instanceof A.dF)return a.b
if(a==null)return new A.er(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.er(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
fX(a){if(a==null)return J.aA(a)
if(typeof a=="object")return A.e5(a)
return J.aA(a)},
rk(a){if(typeof a=="number")return B.b.gC(a)
if(a instanceof A.fP)return A.e5(a)
if(a instanceof A.aI)return a.gC(a)
return A.fX(a)},
o3(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
rs(a,b){var s,r=a.length
for(s=0;s<r;++s)b.v(0,a[s])
return b},
qB(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.ip("Unsupported number of arguments for wrapped closure"))},
db(a,b){var s=a.$identity
if(!!s)return s
s=A.rl(a,b)
a.$identity=s
return s},
rl(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.qB)},
oV(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.fp().constructor.prototype):Object.create(new A.cI(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.mj(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.oR(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.mj(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
oR(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.oP)}throw A.e("Error in functionType of tearoff")},
oS(a,b,c,d){var s=A.mi
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
mj(a,b,c,d){if(c)return A.oU(a,b,d)
return A.oS(b.length,d,a,b)},
oT(a,b,c,d){var s=A.mi,r=A.oQ
switch(b?-1:a){case 0:throw A.e(new A.fm("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
oU(a,b,c){var s,r
if($.mg==null)$.mg=A.mf("interceptor")
if($.mh==null)$.mh=A.mf("receiver")
s=b.length
r=A.oT(s,c,a,b)
return r},
lV(a){return A.oV(a)},
oP(a,b){return A.ev(v.typeUniverse,A.ad(a.a),b)},
mi(a){return a.a},
oQ(a){return a.b},
mf(a){var s,r,q,p=new A.cI("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aw("Field name "+a+" not found.",null))},
kP(a){return v.getIsolateTag(a)},
tm(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
rG(a){var s,r,q,p,o,n=A.am($.o5.$1(a)),m=$.kz[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.l_[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.ez($.nV.$2(a,n))
if(q!=null){m=$.kz[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.l_[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.l3(s)
$.kz[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.l_[n]=s
return s}if(p==="-"){o=A.l3(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.oa(a,s)
if(p==="*")throw A.e(A.n8(n))
if(v.leafTags[n]===true){o=A.l3(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.oa(a,s)},
oa(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.m1(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
l3(a){return J.m1(a,!1,null,!!a.$iaE)},
rH(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.l3(s)
else return J.m1(s,c,null,null)},
rz(){if(!0===$.lY)return
$.lY=!0
A.rA()},
rA(){var s,r,q,p,o,n,m,l
$.kz=Object.create(null)
$.l_=Object.create(null)
A.ry()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.od.$1(o)
if(n!=null){m=A.rH(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
ry(){var s,r,q,p,o,n,m=B.aA()
m=A.da(B.aB,A.da(B.aC,A.da(B.aa,A.da(B.aa,A.da(B.aD,A.da(B.aE,A.da(B.aF(B.a9),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.o5=new A.kS(p)
$.nV=new A.kT(o)
$.od=new A.kU(n)},
da(a,b){return a(b)||b},
rm(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ms(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.hk("Illegal RegExp pattern ("+String(o)+")",a,null))},
rQ(a,b,c){var s=a.indexOf(b,c)
return s>=0},
o2(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
oe(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aM(a,b,c){var s
if(typeof b=="string")return A.rS(a,b,c)
if(b instanceof A.cQ){s=b.gd4()
s.lastIndex=0
return a.replace(s,A.o2(c))}return A.rR(a,b,c)},
rR(a,b,c){var s,r,q,p
for(s=J.m7(b,a),s=s.gp(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gbY())+c
r=p.gbJ()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
rS(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.oe(b),"g"),A.o2(c))},
Q:function Q(a,b){this.a=a
this.b=b},
ep:function ep(a,b){this.a=a
this.b=b},
cA:function cA(a,b){this.a=a
this.b=b},
d5:function d5(a,b){this.a=a
this.b=b},
cB:function cB(a,b,c){this.a=a
this.b=b
this.c=c},
cJ:function cJ(){},
hd:function hd(a,b,c){this.a=a
this.b=b
this.c=c},
aY:function aY(a,b,c){this.a=a
this.b=b
this.$ti=c},
cx:function cx(a,b){this.a=a
this.$ti=b},
br:function br(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bc:function bc(a,b){this.a=a
this.$ti=b},
cK:function cK(){},
b7:function b7(a,b,c){this.a=a
this.b=b
this.$ti=c},
bd:function bd(a,b){this.a=a
this.$ti=b},
f1:function f1(){},
cP:function cP(a,b){this.a=a
this.$ti=b},
e6:function e6(){},
hV:function hV(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
e2:function e2(){},
f8:function f8(a,b,c){this.a=a
this.b=b
this.c=c},
ft:function ft(a){this.a=a},
hD:function hD(a){this.a=a},
dF:function dF(a,b){this.a=a
this.b=b},
er:function er(a){this.a=a
this.b=null},
at:function at(){},
eH:function eH(){},
eI:function eI(){},
fr:function fr(){},
fp:function fp(){},
cI:function cI(a,b){this.a=a
this.b=b},
fm:function fm(a){this.a=a},
aO:function aO(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hw:function hw(a){this.a=a},
hx:function hx(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
af:function af(a,b){this.a=a
this.$ti=b},
I:function I(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bg:function bg(a,b){this.a=a
this.$ti=b},
ag:function ag(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aF:function aF(a,b){this.a=a
this.$ti=b},
dR:function dR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c6:function c6(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
kS:function kS(a){this.a=a},
kT:function kT(a){this.a=a},
kU:function kU(a){this.a=a},
aI:function aI(){},
bs:function bs(){},
d4:function d4(){},
cQ:function cQ(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
ek:function ek(a){this.b=a},
fw:function fw(a,b,c){this.a=a
this.b=b
this.c=c},
fx:function fx(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fq:function fq(a,b){this.a=a
this.c=b},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
fN:function fN(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
rT(a){throw A.a0(A.mt(a),new Error())},
R(){throw A.a0(A.mu(""),new Error())},
ln(){throw A.a0(A.pd(""),new Error())},
lm(){throw A.a0(A.mt(""),new Error())},
n9(){var s=new A.im()
return s.b=s},
im:function im(){this.b=null},
qf(a){return a},
bu(a,b,c){},
z(a){var s,r,q
if(t.aP.b(a))return a
s=J.G(a)
r=A.dS(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.c.m(r,q,s.i(a,q))
return r},
ph(a,b,c){var s
A.bu(a,b,c)
s=new DataView(a,b)
return s},
pi(a){return new Float32Array(a)},
pj(a,b,c){A.bu(a,b,c)
c=B.a.a8(a.byteLength-b,4)
return new Float32Array(a,b,c)},
pk(a){return new Uint16Array(A.z(a))},
pl(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
mB(a){return new Uint32Array(A.z(a))},
pm(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
pn(a){return new Uint8Array(a)},
mC(a,b,c){A.bu(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bt(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.fV(b,a))},
lK(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.ro(a,b,c))
if(b==null)return c
return b},
bG:function bG(){},
cU:function cU(){},
dZ:function dZ(){},
fS:function fS(a){this.a=a},
dT:function dT(){},
ai:function ai(){},
bH:function bH(){},
aG:function aG(){},
dU:function dU(){},
dV:function dV(){},
dW:function dW(){},
dX:function dX(){},
dY:function dY(){},
e_:function e_(){},
e0:function e0(){},
e1:function e1(){},
ca:function ca(){},
el:function el(){},
em:function em(){},
en:function en(){},
eo:function eo(){},
lB(a,b){var s=b.c
return s==null?b.c=A.et(a,"c2",[b.x]):s},
n4(a){var s=a.w
if(s===6||s===7)return A.n4(a.x)
return s===11||s===12},
pv(a){return a.as},
aL(a){return A.iQ(v.typeUniverse,a,!1)},
rE(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.bT(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
bT(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bT(a1,s,a3,a4)
if(r===s)return a2
return A.nj(a1,r,!0)
case 7:s=a2.x
r=A.bT(a1,s,a3,a4)
if(r===s)return a2
return A.ni(a1,r,!0)
case 8:q=a2.y
p=A.d9(a1,q,a3,a4)
if(p===q)return a2
return A.et(a1,a2.x,p)
case 9:o=a2.x
n=A.bT(a1,o,a3,a4)
m=a2.y
l=A.d9(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.lH(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.d9(a1,j,a3,a4)
if(i===j)return a2
return A.nk(a1,k,i)
case 11:h=a2.x
g=A.bT(a1,h,a3,a4)
f=a2.y
e=A.r7(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.nh(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.d9(a1,d,a3,a4)
o=a2.x
n=A.bT(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.lI(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.eF("Attempted to substitute unexpected RTI kind "+a0))}},
d9(a,b,c,d){var s,r,q,p,o=b.length,n=A.iS(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bT(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
r8(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.iS(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bT(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
r7(a,b,c,d){var s,r=b.a,q=A.d9(a,r,c,d),p=b.b,o=A.d9(a,p,c,d),n=b.c,m=A.r8(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fC()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
ku(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.rx(s)
return a.$S()}return null},
rD(a,b){var s
if(A.n4(b))if(a instanceof A.at){s=A.ku(a)
if(s!=null)return s}return A.ad(a)},
ad(a){if(a instanceof A.m)return A.f(a)
if(Array.isArray(a))return A.V(a)
return A.lP(J.bV(a))},
V(a){var s=a[v.arrayRti],r=t.gn
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
f(a){var s=a.$ti
return s!=null?s:A.lP(a)},
lP(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.qx(a,s)},
qx(a,b){var s=a instanceof A.at?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.pZ(v.typeUniverse,s.name)
b.$ccache=r
return r},
rx(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.iQ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
rw(a){return A.bw(A.f(a))},
lW(a){var s=A.ku(a)
return A.bw(s==null?A.ad(a):s)},
lT(a){var s
if(a instanceof A.aI)return A.rq(a.$r,a.c9())
s=a instanceof A.at?A.ku(a):null
if(s!=null)return s
if(t.dm.b(a))return J.oM(a).a
if(Array.isArray(a))return A.V(a)
return A.ad(a)},
bw(a){var s=a.r
return s==null?a.r=new A.fP(a):s},
rq(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.ev(v.typeUniverse,A.lT(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.nm(v.typeUniverse,s,A.lT(q[r]))}return A.ev(v.typeUniverse,s,a)},
b2(a){return A.bw(A.iQ(v.typeUniverse,a,!1))},
qw(a){var s=this
s.b=A.r4(s)
return s.b(a)},
r4(a){var s,r,q,p,o
if(a===t.K)return A.qH
if(A.cE(a))return A.qL
s=a.w
if(s===6)return A.qq
if(s===1)return A.nF
if(s===7)return A.qC
r=A.r3(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cE)){a.f="$i"+q
if(q==="k")return A.qF
if(a===t.m)return A.qE
return A.qK}}else if(s===10){p=A.rm(a.x,a.y)
o=p==null?A.nF:p
return o==null?A.ey(o):o}return A.qo},
r3(a){if(a.w===8){if(a===t.S)return A.cD
if(a===t.i||a===t.q)return A.qG
if(a===t.N)return A.qJ
if(a===t.y)return A.jV}return null},
qv(a){var s=this,r=A.qn
if(A.cE(s))r=A.q4
else if(s===t.K)r=A.ey
else if(A.de(s)){r=A.qp
if(s===t.w)r=A.q2
else if(s===t.dk)r=A.ez
else if(s===t.fQ)r=A.nr
else if(s===t.n)r=A.lJ
else if(s===t.cD)r=A.ns
else if(s===t.bX)r=A.q3}else if(s===t.S)r=A.j
else if(s===t.N)r=A.am
else if(s===t.y)r=A.nq
else if(s===t.q)r=A.aJ
else if(s===t.i)r=A.X
else if(s===t.m)r=A.d7
s.a=r
return s.a(a)},
qo(a){var s=this
if(a==null)return A.de(s)
return A.o8(v.typeUniverse,A.rD(a,s),s)},
qq(a){if(a==null)return!0
return this.x.b(a)},
qK(a){var s,r=this
if(a==null)return A.de(r)
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.bV(a)[s]},
qF(a){var s,r=this
if(a==null)return A.de(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.bV(a)[s]},
qE(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.m)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
nE(a){if(typeof a=="object"){if(a instanceof A.m)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
qn(a){var s=this
if(a==null){if(A.de(s))return a}else if(s.b(a))return a
throw A.a0(A.nx(a,s),new Error())},
qp(a){var s=this
if(a==null||s.b(a))return a
throw A.a0(A.nx(a,s),new Error())},
nx(a,b){return new A.d6("TypeError: "+A.na(a,A.av(b,null)))},
nX(a,b,c,d){if(A.o8(v.typeUniverse,a,b))return a
throw A.a0(A.pR("The type argument '"+A.av(a,null)+"' is not a subtype of the type variable bound '"+A.av(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
na(a,b){return A.hg(a)+": type '"+A.av(A.lT(a),null)+"' is not a subtype of type '"+b+"'"},
pR(a){return new A.d6("TypeError: "+a)},
aU(a,b){return new A.d6("TypeError: "+A.na(a,b))},
qC(a){var s=this
return s.x.b(a)||A.lB(v.typeUniverse,s).b(a)},
qH(a){return a!=null},
ey(a){if(a!=null)return a
throw A.a0(A.aU(a,"Object"),new Error())},
qL(a){return!0},
q4(a){return a},
nF(a){return!1},
jV(a){return!0===a||!1===a},
nq(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a0(A.aU(a,"bool"),new Error())},
nr(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a0(A.aU(a,"bool?"),new Error())},
X(a){if(typeof a=="number")return a
throw A.a0(A.aU(a,"double"),new Error())},
ns(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aU(a,"double?"),new Error())},
cD(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a0(A.aU(a,"int"),new Error())},
q2(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a0(A.aU(a,"int?"),new Error())},
qG(a){return typeof a=="number"},
aJ(a){if(typeof a=="number")return a
throw A.a0(A.aU(a,"num"),new Error())},
lJ(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aU(a,"num?"),new Error())},
qJ(a){return typeof a=="string"},
am(a){if(typeof a=="string")return a
throw A.a0(A.aU(a,"String"),new Error())},
ez(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a0(A.aU(a,"String?"),new Error())},
d7(a){if(A.nE(a))return a
throw A.a0(A.aU(a,"JSObject"),new Error())},
q3(a){if(a==null)return a
if(A.nE(a))return a
throw A.a0(A.aU(a,"JSObject?"),new Error())},
nP(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.av(a[q],b)
return s},
qU(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.nP(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.av(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
nA(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.b([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.c.v(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.av(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.av(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.av(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.av(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.av(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
av(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.av(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.av(a.x,b)+">"
if(l===8){p=A.ra(a.x)
o=a.y
return o.length>0?p+("<"+A.nP(o,b)+">"):p}if(l===10)return A.qU(a,b)
if(l===11)return A.nA(a,b,null)
if(l===12)return A.nA(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
ra(a){var s=A.of(a)
if(s!=null)return s
return"minified:"+a},
q_(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
pZ(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.iQ(a,b,!1)
else if(typeof m=="number"){s=m
r=A.eu(a,5,"#")
q=A.iS(s)
for(p=0;p<s;++p)q[p]=r
o=A.et(a,b,q)
n[b]=o
return o}else return m},
pY(a,b){return A.nn(a.tR,b)},
pX(a,b){return A.nn(a.eT,b)},
iQ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.nl(a,null,b,!1)
r.set(b,s)
return s},
ev(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.nl(a,b,c,!0)
q.set(c,r)
return r},
nm(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.lH(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
nl(a,b,c,d){return A.pL(A.pF(a,b,c,d))},
bS(a,b){b.a=A.qv
b.b=A.qw
return b},
eu(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aZ(null,null)
s.w=b
s.as=c
r=A.bS(a,s)
a.eC.set(c,r)
return r},
nj(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.pV(a,b,r,c)
a.eC.set(r,s)
return s},
pV(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cE(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.de(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.aZ(null,null)
q.w=6
q.x=b
q.as=c
return A.bS(a,q)},
ni(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.pT(a,b,r,c)
a.eC.set(r,s)
return s},
pT(a,b,c,d){var s,r
if(d){s=b.w
if(A.cE(b)||b===t.K)return b
else if(s===1)return A.et(a,"c2",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.aZ(null,null)
r.w=7
r.x=b
r.as=c
return A.bS(a,r)},
pW(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aZ(null,null)
s.w=13
s.x=b
s.as=q
r=A.bS(a,s)
a.eC.set(q,r)
return r},
es(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
pS(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
et(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.es(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aZ(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bS(a,r)
a.eC.set(p,q)
return q},
lH(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.es(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aZ(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bS(a,o)
a.eC.set(q,n)
return n},
nk(a,b,c){var s,r,q="+"+(b+"("+A.es(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aZ(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bS(a,s)
a.eC.set(q,r)
return r},
nh(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.es(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.es(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.pS(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aZ(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bS(a,p)
a.eC.set(r,o)
return o},
lI(a,b,c,d){var s,r=b.as+("<"+A.es(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.pU(a,b,c,r,d)
a.eC.set(r,s)
return s},
pU(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.iS(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bT(a,b,r,0)
m=A.d9(a,c,r,0)
return A.lI(a,n,m,c!==m)}}l=new A.aZ(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bS(a,l)},
pF(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
pL(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.pH(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.nd(a,r,l,k,!1)
else if(q===46)r=A.nd(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cz(a.u,a.e,k.pop()))
break
case 94:k.push(A.pW(a.u,k.pop()))
break
case 35:k.push(A.eu(a.u,5,"#"))
break
case 64:k.push(A.eu(a.u,2,"@"))
break
case 126:k.push(A.eu(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.pJ(a,k)
break
case 38:A.pI(a,k)
break
case 63:p=a.u
k.push(A.nj(p,A.cz(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.ni(p,A.cz(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.pG(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.ne(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.pM(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.cz(a.u,a.e,m)},
pH(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
nd(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.q_(s,o.x)[p]
if(n==null)A.v('No "'+p+'" in "'+A.pv(o)+'"')
d.push(A.ev(s,o,n))}else d.push(p)
return m},
pJ(a,b){var s,r=a.u,q=A.nc(a,b),p=b.pop()
if(typeof p=="string")b.push(A.et(r,p,q))
else{s=A.cz(r,a.e,p)
switch(s.w){case 11:b.push(A.lI(r,s,q,a.n))
break
default:b.push(A.lH(r,s,q))
break}}},
pG(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.nc(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cz(p,a.e,o)
q=new A.fC()
q.a=s
q.b=n
q.c=m
b.push(A.nh(p,r,q))
return
case-4:b.push(A.nk(p,b.pop(),s))
return
default:throw A.e(A.eF("Unexpected state under `()`: "+A.D(o)))}},
pI(a,b){var s=b.pop()
if(0===s){b.push(A.eu(a.u,1,"0&"))
return}if(1===s){b.push(A.eu(a.u,4,"1&"))
return}throw A.e(A.eF("Unexpected extended operation "+A.D(s)))},
nc(a,b){var s=b.splice(a.p)
A.ne(a.u,a.e,s)
a.p=b.pop()
return s},
cz(a,b,c){if(typeof c=="string")return A.et(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.pK(a,b,c)}else return c},
ne(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cz(a,b,c[s])},
pM(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cz(a,b,c[s])},
pK(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.eF("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.eF("Bad index "+c+" for "+b.q(0)))},
o8(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a8(a,b,null,c,null)
r.set(c,s)}return s},
a8(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cE(d))return!0
s=b.w
if(s===4)return!0
if(A.cE(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a8(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.a8(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a8(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a8(a,b.x,c,d,e))return!1
return A.a8(a,A.lB(a,b),c,d,e)}if(s===6)return A.a8(a,p,c,d,e)&&A.a8(a,b.x,c,d,e)
if(q===7){if(A.a8(a,b,c,d.x,e))return!0
return A.a8(a,b,c,A.lB(a,d),e)}if(q===6)return A.a8(a,b,c,p,e)||A.a8(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.cj)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.a8(a,j,c,i,e)||!A.a8(a,i,e,j,c))return!1}return A.nD(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.nD(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.qD(a,b,c,d,e)}if(o&&q===10)return A.qI(a,b,c,d,e)
return!1},
nD(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a8(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.a8(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a8(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a8(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.a8(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
qD(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ev(a,b,r[o])
return A.np(a,p,null,c,d.y,e)}return A.np(a,b.y,null,c,d.y,e)},
np(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a8(a,b[s],d,e[s],f))return!1
return!0},
qI(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a8(a,r[s],c,q[s],e))return!1
return!0},
de(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.cE(a))if(s!==6)r=s===7&&A.de(a.x)
return r},
cE(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
nn(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
iS(a){return a>0?new Array(a):v.typeUniverse.sEA},
aZ:function aZ(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fC:function fC(){this.c=this.b=this.a=null},
fP:function fP(a){this.a=a},
fB:function fB(){},
d6:function d6(a){this.a=a},
pA(){var s,r,q
if(self.scheduleImmediate!=null)return A.rf()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.db(new A.ij(s),1)).observe(r,{childList:true})
return new A.ii(s,r,q)}else if(self.setImmediate!=null)return A.rg()
return A.rh()},
pB(a){self.scheduleImmediate(A.db(new A.ik(t.M.a(a)),0))},
pC(a){self.setImmediate(A.db(new A.il(t.M.a(a)),0))},
pD(a){t.M.a(a)
A.pQ(0,a)},
pQ(a,b){var s=new A.iO()
s.e5(a,b)
return s},
qP(a){return new A.fy(new A.ac($.a_,a.h("ac<0>")),a.h("fy<0>"))},
q8(a,b){a.$2(0,null)
b.b=!0
return b.a},
q5(a,b){A.q9(a,b)},
q7(a,b){b.cr(a)},
q6(a,b){b.cs(A.bY(a),A.dd(a))},
q9(a,b){var s,r,q=new A.jk(b),p=new A.jl(b)
if(a instanceof A.ac)a.dg(q,p,t.z)
else{s=t.z
if(a instanceof A.ac)a.dO(q,p,s)
else{r=new A.ac($.a_,t.c)
r.a=8
r.c=a
r.dg(q,p,s)}}},
rd(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.a_
return r.d8(r,t.as.a(new A.ko(s)),t.o,t.S,t.z)},
ng(a,b,c){return 0},
h5(a){var s
if(t.Q.b(a)){s=a.gb6()
if(s!=null)return s}return B.R},
qy(a,b){var s=$.a_
if(s===B.H)return null
s.eq(s,a,b)
return null},
qz(a,b){if($.a_!==B.H)A.qy(a,b)
if(b==null)if(t.Q.b(a)){b=a.gb6()
if(b==null){A.n0(a,B.R)
b=B.R}}else b=B.R
else if(t.Q.b(a))A.n0(a,b)
return new A.aN(a,b)},
lD(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.pw()
b.c2(new A.aN(new A.aW(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.d6(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.bz()
b.bw(n.a)
A.d2(b,p)
return}b.a^=2
o=b.b
o.bf(o,new A.it(n,b))},
d2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.d1(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.d2(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.a_
if(h!==i)$.a_=i
else h=null
d=d.c
if((d&15)===8)new A.ix(q,e,n).$0()
else if(o){if((d&1)!==0)new A.iw(q,j).$0()}else if((d&2)!==0)new A.iv(e,q).$0()
if(h!=null)$.a_=h
d=q.c
if(d instanceof A.ac){p=q.a.$ti
p=p.h("c2<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bA(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.lD(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bA(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
qV(a,b){var s=t.V
if(s.b(a))return b.d8(b,s.a(a),t.z,t.K,t.l)
s=t.B
if(s.b(a))return b.d9(b,s.a(a),t.z,t.K)
throw A.e(A.cH(a,"onError",u.c))},
qR(){var s,r
for(s=$.d8;s!=null;s=$.d8){$.eB=null
r=s.b
$.d8=r
if(r==null)$.eA=null
s.a.$0()}},
r6(){$.lQ=!0
try{A.qR()}finally{$.eB=null
$.lQ=!1
if($.d8!=null)$.m5().$1(A.nW())}},
nQ(a){var s=new A.fz(a),r=$.eA
if(r==null){$.d8=$.eA=s
if(!$.lQ)$.m5().$1(A.nW())}else $.eA=r.b=s},
r0(a){var s,r,q,p=$.d8
if(p==null){A.nQ(a)
$.eB=$.eA
return}s=new A.fz(a)
r=$.eB
if(r==null){s.b=p
$.d8=$.eB=s}else{q=r.b
s.b=q
$.eB=r.b=s
if(q==null)$.eA=s}},
t3(a,b){A.kt(a,"stream",t.K)
return new A.fL(b.h("fL<0>"))},
qY(a,b){A.r0(new A.k6(a,b))},
qZ(a,b){if(B.H!==a)b=a.f_(b,t.o)
A.nQ(b)},
ij:function ij(a){this.a=a},
ii:function ii(a,b,c){this.a=a
this.b=b
this.c=c},
ik:function ik(a){this.a=a},
il:function il(a){this.a=a},
iO:function iO(){},
iP:function iP(a,b){this.a=a
this.b=b},
fy:function fy(a,b){this.a=a
this.b=!1
this.$ti=b},
jk:function jk(a){this.a=a},
jl:function jl(a){this.a=a},
ko:function ko(a){this.a=a},
cC:function cC(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bR:function bR(a,b){this.a=a
this.$ti=b},
aN:function aN(a,b){this.a=a
this.b=b},
fA:function fA(){},
eb:function eb(a,b){this.a=a
this.$ti=b},
cv:function cv(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ac:function ac(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
iq:function iq(a,b){this.a=a
this.b=b},
iu:function iu(a,b){this.a=a
this.b=b},
it:function it(a,b){this.a=a
this.b=b},
is:function is(a,b){this.a=a
this.b=b},
ir:function ir(a,b){this.a=a
this.b=b},
ix:function ix(a,b,c){this.a=a
this.b=b
this.c=c},
iy:function iy(a,b){this.a=a
this.b=b},
iz:function iz(a){this.a=a},
iw:function iw(a,b){this.a=a
this.b=b},
iv:function iv(a,b){this.a=a
this.b=b},
fz:function fz(a){this.a=a
this.b=null},
fL:function fL(a){this.$ti=a},
i2:function i2(){},
i3:function i3(a,b,c){this.a=a
this.b=b
this.c=c},
k6:function k6(a,b){this.a=a
this.b=b},
nb(a,b){var s=a[b]
return s===a?null:s},
lF(a,b,c){if(c==null)a[b]=a
else a[b]=c},
lE(){var s=Object.create(null)
A.lF(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
mv(a,b){return new A.aO(a.h("@<0>").G(b).h("aO<1,2>"))},
ah(a,b,c){return b.h("@<0>").G(c).h("lx<1,2>").a(A.o3(a,new A.aO(b.h("@<0>").G(c).h("aO<1,2>"))))},
C(a,b){return new A.aO(a.h("@<0>").G(b).h("aO<1,2>"))},
my(a){return new A.aT(a.h("aT<0>"))},
c7(a){return new A.aT(a.h("aT<0>"))},
mz(a,b){return b.h("mx<0>").a(A.rs(a,new A.aT(b.h("aT<0>"))))},
lG(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
fE(a,b,c){var s=new A.cy(a,b,c.h("cy<0>"))
s.c=a.e
return s},
p6(a,b){var s=J.O(a.a)
if(new A.cu(s,a.b,a.$ti.h("cu<1>")).l())return s.gn()
return null},
mw(a,b,c){var s=A.mv(b,c)
s.S(0,a)
return s},
ly(a,b){var s,r,q=A.my(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r)q.v(0,b.a(a[r]))
return q},
hy(a,b){var s=A.my(b)
s.S(0,a)
return s},
lz(a){var s,r
if(A.lZ(a))return"{...}"
s=new A.bm("")
try{r={}
B.c.v($.aK,a)
s.a+="{"
r.a=!0
a.a4(0,new A.hA(r,s))
s.a+="}"}finally{if(0>=$.aK.length)return A.a($.aK,-1)
$.aK.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
pg(a,b,c){var s,r,q,p,o,n=b.a,m=new A.I(n,n.r,n.e,b.$ti.h("I<1>"))
n=A.V(c)
s=new J.bZ(c,c.length,n.h("bZ<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.aw("Iterables do not have same length.",null))},
eg:function eg(){},
iA:function iA(a){this.a=a},
d3:function d3(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
cw:function cw(a,b){this.a=a
this.$ti=b},
eh:function eh(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aT:function aT(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fD:function fD(a){this.a=a
this.c=this.b=null},
cy:function cy(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
x:function x(){},
E:function E(){},
hz:function hz(a){this.a=a},
hA:function hA(a,b){this.a=a
this.b=b},
ei:function ei(a,b){this.a=a
this.$ti=b},
ej:function ej(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
bk:function bk(){},
eq:function eq(){},
fR:function fR(){},
fQ:function fQ(){},
eG:function eG(){},
dp:function dp(){},
a2:function a2(){},
eN:function eN(){},
hm:function hm(){},
eS:function eS(){},
f9:function f9(){},
fb:function fb(){},
fa:function fa(a){this.a=a},
fu:function fu(){},
iR:function iR(a){this.b=0
this.c=a},
aV(a,b){var s=A.fi(a,b)
if(s!=null)return s
throw A.e(A.hk(a,null,null))},
rp(a){var s=A.mZ(a)
if(s!=null)return s
throw A.e(A.hk("Invalid double",a,null))},
p1(a,b){a=A.a0(a,new Error())
if(a==null)a=A.ey(a)
a.stack=b.q(0)
throw a},
dS(a,b,c,d){var s,r=c?J.ht(a,d):J.mq(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
pe(a,b,c){var s,r,q=A.b([],c.h("F<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r)B.c.v(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
pf(a,b,c){var s
if(b)s=A.l(a,c)
else{s=A.l(a,c)
s.$flags=1
s=s}return s},
l(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.h("F<0>"))
s=A.b([],b.h("F<0>"))
for(r=J.O(a);r.l();)B.c.v(s,r.gn())
return s},
e9(a,b,c){var s,r
A.aj(b,"start")
s=c!=null
if(s){r=c-b
if(r<0)throw A.e(A.ab(c,b,null,"end",null))
if(r===0)return""}if(t.bm.b(a))return A.py(a,b,c)
if(s)a=A.cZ(a,0,A.kt(c,"count",t.S),A.ad(a).h("x.E"))
if(b>0)a=J.cG(a,b)
s=A.l(a,t.S)
return A.pp(s)},
py(a,b,c){var s=a.length
if(b>=s)return""
return A.pr(a,b,c==null||c>s?s:c)},
ak(a){return new A.cQ(a,A.ms(a,!1,!0,!1,!1,""))},
n6(a,b,c){var s=J.O(b)
if(!s.l())return a
if(c.length===0){do a+=A.D(s.gn())
while(s.l())}else{a+=A.D(s.gn())
while(s.l())a=a+c+A.D(s.gn())}return a},
pw(){return A.dd(new Error())},
ml(a,b){var s="microsecond"
if(b>999)throw A.e(A.ab(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.ab(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.cH(b,s,"Time including microseconds is outside valid range"))
return a},
oZ(a,b,c,d,e,f){var s=A.n1(a,b,c,d,e,f,0,0,!1)
return new A.aB(s==null?new A.eM(a,b,c,d,e,f,0,0).$0():s,0,!1)},
p_(a,b,c,d,e,f){var s=A.n1(a,b,c,d,e,f,0,0,!0)
return new A.aB(s==null?new A.eM(a,b,c,d,e,f,0,0).$0():s,0,!0)},
mk(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
p0(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
he(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
b8(a){if(a>=10)return""+a
return"0"+a},
hg(a){if(typeof a=="number"||A.jV(a)||a==null)return J.bx(a)
if(typeof a=="string")return JSON.stringify(a)
return A.n_(a)},
p2(a,b){A.kt(a,"error",t.K)
A.kt(b,"stackTrace",t.l)
A.p1(a,b)},
eF(a){return new A.eE(a)},
aw(a,b){return new A.aW(!1,null,b,a)},
cH(a,b,c){return new A.aW(!0,a,b,c)},
dk(a,b,c){return a},
pt(a){var s=null
return new A.cY(s,s,!1,s,s,a)},
hP(a,b){return new A.cY(null,null,!0,a,b,"Value not in range")},
ab(a,b,c,d,e){return new A.cY(b,c,!0,a,d,"Invalid value")},
bJ(a,b,c){if(0>a||a>c)throw A.e(A.ab(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.ab(b,a,c,"end",null))
return b}return c},
aj(a,b){if(a<0)throw A.e(A.ab(a,0,null,b,null))
return a},
f0(a,b,c,d,e){return new A.f_(b,!0,a,e,"Index out of range")},
aS(a){return new A.ea(a)},
n8(a){return new A.fs(a)},
P(a){return new A.ct(a)},
Z(a){return new A.eK(a)},
hk(a,b,c){return new A.hj(a,b,c)},
f3(a,b){if(a<=0)return new A.b9(b.h("b9<0>"))
if(!b.h("0(c)").b(A.nY()))throw A.e(A.aw("Generator must be supplied or element type must allow integers","generator"))
return new A.ef(a,A.nY(),b.h("ef<0>"))},
p7(a,b,c){var s,r
if(A.lZ(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.c.v($.aK,a)
try{A.qM(a,s)}finally{if(0>=$.aK.length)return A.a($.aK,-1)
$.aK.pop()}r=A.n6(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
lu(a,b,c){var s,r
if(A.lZ(a))return b+"..."+c
s=new A.bm(b)
B.c.v($.aK,a)
try{r=s
r.a=A.n6(r.a,a,", ")}finally{if(0>=$.aK.length)return A.a($.aK,-1)
$.aK.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
pE(a){return A.j(a)},
qM(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.D(l.gn())
B.c.v(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.c.v(b,A.D(p))
return}r=A.D(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.c.v(b,"...")
return}}q=A.D(p)
r=A.D(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.c.v(b,m)
B.c.v(b,q)
B.c.v(b,r)},
mA(a,b,c,d,e){return new A.c0(a,b.h("@<0>").G(c).G(d).G(e).h("c0<1,2,3,4>"))},
hE(a,b,c,d){var s
if(B.w===c){s=J.aA(a)
b=J.aA(b)
return A.hU(A.bo(A.bo($.fZ(),s),b))}if(B.w===d){s=J.aA(a)
b=J.aA(b)
c=J.aA(c)
return A.hU(A.bo(A.bo(A.bo($.fZ(),s),b),c))}s=J.aA(a)
b=J.aA(b)
c=J.aA(c)
d=J.aA(d)
d=A.hU(A.bo(A.bo(A.bo(A.bo($.fZ(),s),b),c),d))
return d},
r(a){var s,r,q=$.fZ()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r)q=A.bo(q,J.aA(a[r]))
return A.hU(q)},
qg(a,b){return 65536+((a&1023)<<10)+(b&1023)},
eM:function eM(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aB:function aB(a,b,c){this.a=a
this.b=b
this.c=c},
io:function io(){},
U:function U(){},
eE:function eE(a){this.a=a},
bp:function bp(){},
aW:function aW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cY:function cY(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
f_:function f_(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ea:function ea(a){this.a=a},
fs:function fs(a){this.a=a},
ct:function ct(a){this.a=a},
eK:function eK(a){this.a=a},
fc:function fc(){},
e8:function e8(){},
ip:function ip(a){this.a=a},
hj:function hj(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
ef:function ef(a,b,c){this.a=a
this.b=b
this.$ti=c},
K:function K(a,b,c){this.a=a
this.b=b
this.$ti=c},
a4:function a4(){},
m:function m(){},
fO:function fO(){},
cs:function cs(a){this.a=a},
fl:function fl(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bm:function bm(a){this.a=a},
hC:function hC(a){this.a=a},
qa(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
qb(a,b,c,d,e){t.Z.a(a)
A.j(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
qc(a,b,c,d,e,f){t.Z.a(a)
A.j(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
nJ(a){return a==null||A.jV(a)||typeof a=="number"||typeof a=="string"||t.cu.b(a)||t.p.b(a)||t.go.b(a)||t.dQ.b(a)||t.h7.b(a)||t.an.b(a)||t.bv.b(a)||t.h4.b(a)||t.gN.b(a)||t.dI.b(a)||t.fd.b(a)},
m0(a){if(A.nJ(a))return a
return new A.l0(new A.d3(t.hg)).$1(a)},
oc(a,b){var s=new A.ac($.a_,b.h("ac<0>")),r=new A.eb(s,b.h("eb<0>"))
a.then(A.db(new A.l8(r,b),1),A.db(new A.l9(r),1))
return s},
nI(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
nZ(a){if(A.nI(a))return a
return new A.ky(new A.d3(t.hg)).$1(a)},
l0:function l0(a){this.a=a},
l8:function l8(a,b){this.a=a
this.b=b},
l9:function l9(a){this.a=a},
ky:function ky(a){this.a=a},
o9(a,b,c){A.nX(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
iC:function iC(a){this.a=a},
ay(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bJ(b,c,B.a.cL(a.byteLength,s))
return J.di(B.f.gE(a),a.byteOffset+b*s,(c-b)*s)},
pz(a,b,c){return J.lp(a,b,c)},
eO:function eO(){},
qs(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.e9(l,0,null)},
aC:function aC(a){this.a=a},
dD:function dD(){this.a=null},
c3:function c3(){},
eR:function eR(){},
fF:function fF(){},
fH:function fH(){},
fG:function fG(a,b,c,d,e,f,g,h){var _=this
_.y=a
_.z=b
_.a=c
_.b=d
_.c=e
_.d=f
_.e=0
_.f=g
_.r=0
_.w=!1
_.x=h},
fI:function fI(){},
fJ:function fJ(){},
fK:function fK(){},
fn:function fn(a,b,c,d,e,f,g,h,i){var _=this
_.y=a
_.z=b
_.Q=c
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
fo:function fo(a,b,c,d,e,f,g,h,i){var _=this
_.y=a
_.z=b
_.Q=c
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
S:function S(a){this.a=-1
this.b=a},
b3:function b3(a,b){this.a=a
this.b=b},
dq:function dq(a){this.a=a},
dr:function dr(a){this.a=a},
ds:function ds(a){this.a=a},
dt:function dt(a){this.a=a},
du:function du(a){this.a=a},
dv:function dv(a){this.a=a},
dw:function dw(a,b){this.a=a
this.b=b},
dx:function dx(a){this.a=a},
dy:function dy(a,b){this.a=a
this.b=b},
dz:function dz(a){this.a=a},
dA:function dA(a,b){this.a=a
this.b=b},
dB:function dB(a){this.a=a},
dC:function dC(a){this.a=a},
eL:function eL(a){this.a=a},
dc(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.br.i(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.a.u(A.j(a),1)
case 7:return a*10922+B.a.u(A.j(a),1)
case 8:return a*715827882+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.a.u(A.j(a),1)
case 7:return a*2184+B.a.u(A.j(a),1)
case 8:return a*143165576+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),6)
case 2:return B.a.u(A.j(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.a.u(A.j(a),1)
case 7:return a*128+B.a.u(A.j(a),1)
case 8:return a*8421504+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),14)
case 2:return B.a.u(A.j(a),12)
case 3:return B.a.u(A.j(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.a.u(A.j(a),9)
case 7:return B.a.u(A.j(a),1)
case 8:return a*32768+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),30)
case 2:return B.a.u(A.j(a),28)
case 3:return B.a.u(A.j(a),24)
case 4:return B.a.u(A.j(a),16)
case 5:return a
case 6:return B.a.u(A.j(a),25)
case 7:return B.a.u(A.j(a),17)
case 8:return B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.u(A.j(a),5)
case 2:return a<=0?0:B.a.u(A.j(a),3)
case 3:return a<=0?0:a*2+B.a.u(A.j(a),6)
case 4:return a<=0?0:a*516+B.a.u(A.j(a),5)
case 5:return a<=0?0:a*33818640+B.a.u(A.j(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.a.u(A.j(a),6)
case 8:return a<0?a*16777216:a*16909320+B.a.u(A.j(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.u(A.j(a),13)
case 2:return a<=0?0:B.a.u(A.j(a),11)
case 3:return a<=0?0:B.a.u(A.j(a),7)
case 4:return a<=0?0:a*2+B.a.u(A.j(a),14)
case 5:return a<=0?0:a*131076+B.a.u(A.j(a),13)
case 6:return B.a.u(A.j(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.a.u(A.j(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.u(A.j(a),29)
case 2:return a<=0?0:B.a.u(A.j(a),27)
case 3:return a<=0?0:B.a.u(A.j(a),23)
case 4:return a<=0?0:B.a.u(A.j(a),15)
case 5:return a<=0?0:a*2+B.a.u(A.j(a),30)
case 6:return B.a.u(A.j(a),24)
case 7:return B.a.u(A.j(a),16)
case 8:return a
case 9:case 10:case 11:return a<0?a/2147483648:a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a<=0?0:1
case 1:return B.b.t(B.b.P(a,0,1)*3)
case 2:return B.b.t(B.b.P(a,0,1)*15)
case 3:return B.b.t(B.b.P(a,0,1)*255)
case 4:return B.b.t(B.b.P(a,0,1)*65535)
case 5:return B.b.t(B.b.P(a,0,1)*4294967295)
case 6:return B.b.t(a<0?B.b.P(a,-1,1)*128:B.b.P(a,-1,1)*127)
case 7:return B.b.t(a<0?B.b.P(a,-1,1)*32768:B.b.P(a,-1,1)*32767)
case 8:return B.b.t(a<0?B.b.P(a,-1,1)*2147483648:B.b.P(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
ap:function ap(a,b){this.a=a
this.b=b},
eP:function eP(a){this.b=null
this.a=a},
h(a,b,c){return new A.eQ(a,b)},
eQ:function eQ(a,b){this.a=a
this.b=b},
be:function be(a){this.a=a},
bA:function bA(a,b){this.a=a
this.b=b},
mn(a){var s=new Uint32Array(1)
s[0]=a
return new A.bB(s)},
bC:function bC(a,b){this.a=a
this.b=b},
cO:function cO(){},
bB:function bB(a){this.a=a},
hf:function hf(){},
pc(a,b){return a>0?a:a+B.a.ab(1,b)-1},
f7:function f7(a,b){this.a=a
this.b=b},
hv:function hv(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.r=_.f=_.e=$
_.x=e
_.y=f
_.z=g
_.Q=null
_.at=_.as=0},
iB:function iB(a,b){this.a=a
this.b=b},
hl:function hl(a,b){this.a=a
this.b=b},
dI:function dI(){var _=this
_.e=_.c=_.a=null
_.x=$},
aq:function aq(){},
eT:function eT(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eU:function eU(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eV:function eV(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eW:function eW(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eX:function eX(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eY:function eY(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dJ:function dJ(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
dK:function dK(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
dL:function dL(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eZ:function eZ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dM:function dM(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
dN:function dN(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
mF(a){return new A.cf(-1,0,-a.c,a)},
cf:function cf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mG(a){return new A.cg(-1,0,-a.c,a)},
cg:function cg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mH(a){return new A.ch(-1,0,-a.c,a)},
ch:function ch(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mI(a){return new A.ci(-1,0,-a.c,a)},
ci:function ci(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mJ(a){return new A.cj(-1,0,-a.c,a)},
cj:function cj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mK(a){return new A.ck(-1,0,-a.c,a)},
ck:function ck(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mL(a){return new A.cl(-1,0,0,-1,0,a)},
cl:function cl(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
mM(a){return new A.cm(-1,0,-a.c,a)},
cm:function cm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mN(a){return new A.cn(-1,0,0,-2,0,a)},
cn:function cn(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
mO(a){return new A.co(-1,0,-a.c,a)},
co:function co(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mP(a){return new A.cp(-1,0,0,-(a.c<<2>>>0),a)},
cp:function cp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mQ(a){return new A.cq(-1,0,-a.c,a)},
cq:function cq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cX:function cX(){},
mo(a){return new A.hn(a)},
hn:function hn(a){this.a=a},
mD(a){return new A.hG(a,new Uint8Array(8192))},
hG:function hG(a,b){this.a=0
this.b=a
this.c=b},
by(a,b){var s,r,q,p,o=a.length
if(!(b<o))return A.a(a,b)
s=a[b]
r=b+1
if(!(r<o))return A.a(a,r)
r=a[r]
q=b+2
if(!(q<o))return A.a(a,q)
q=a[q]
p=b+3
if(!(p<o))return A.a(a,p)
return(s<<24|r<<16|q<<8|a[p])>>>0},
h2(a,b,c){var s,r
a.$flags&2&&A.i(a)
s=a.length
if(!(b<s))return A.a(a,b)
a[b]=c>>>24
r=b+1
if(!(r<s))return A.a(a,r)
a[r]=c>>>16
r=b+2
if(!(r<s))return A.a(a,r)
a[r]=c>>>8
r=b+3
if(!(r<s))return A.a(a,r)
a[r]=c},
lr(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.cH(l,"key length",null))
s=new A.h1()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.by(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.a.a5(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.bv()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.a.a5(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
me(a){return(a<<1^B.a.u(a,7)*283)&255},
oO(a,b){return(B.a.bg(a,b)|B.a.ab(a,32-b))>>>0},
dj:function dj(a){this.a=a},
h4:function h4(a){this.a=a},
h1:function h1(){},
h3:function h3(){},
oW(a){var s=B.a.u(a,16),r=B.a.u(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.b.ah(s)<<16|B.b.ah(r*0.3)<<8|B.b.ah(q*0.3))>>>0},
h8(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.b.av((B.a.u(a,B.bf[s])&255)/255,3))
return B.c.b2(r," ")},
eJ:function eJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
hc:function hc(){},
hb:function hb(){},
h9:function h9(a){this.a=a},
ha:function ha(a){this.a=a},
rK(a,b){return A.an(A.aP(a,b),new A.lb(a),t.J)},
ri(a,b,c,d,e){return A.an(A.aP(a,b),new A.kr(c,e,d),t.p)},
nK(a){var s,r,q,p,o,n,m,l,k=A.b([],t.bN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.fi(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.cD(n)
if(m){o=n==null?A.j(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.cD(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.Q(o,l==null?A.j(l):l)
break A}k=A.v(B.S)}return k},
fU(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.A(r,0))return!1
try{d.$1(new A.b_(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(r)],s),t.n)}return!0},
qS(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.bk
s=A.df(a,b)
r=t.I
q=A.C(h,r)
p=A.C(h,h)
for(o=0;o<g;++o)A.fU(a,b,o,new A.jY(p,o,q,c,s))
for(n=q.$ti,m=new A.aF(q,n.h("aF<1,2>")).gp(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.mz([o],h)
i=p.i(0,o)
for(;;){if(!(i!=null&&!q.F(i)&&j.v(0,i)))break
i=p.i(0,i)}l=q.i(0,i)
l=l==null?null:l.i(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.l(new A.bg(q,n.h("bg<2>")),r)
return h},
qe(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.n9()
a.Z(b,new A.jp(r,a.a,s),t.P)
if(B.c.af(r.c,new A.jq())){r=s.b
if(r===s)A.v(new A.bE("Local '' has not been initialized."))
A.ql(a,b,r)}},
qW(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.eK)
for(s=0;s<l;++s)k.push(A.c7(m))
for(s=0;s<l;++s)A.fU(a,b,s,new A.k2(k,s))
r=A.hy(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].af(0,r.gbH(r)))r.v(0,s)}}while(r.a>q)
k=A.l(r,A.f(r).c)
B.c.bt(k,new A.k3())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.a1)(k),++p){o=k[p]
A.fU(a,b,o,new A.k4())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.aZ)}},
q0(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.i(0,"kind")
c4.toString
s=A.am(c4)
c4=c8.i(0,"color")
c4.toString
r=B.b.t(A.aJ(c4))
q=A.lS(c8.i(0,"rect"))
c4=t.x
a0=A.b([],c4)
a1=c8.i(0,"lines")
a1.toString
a2=t.j
a1=J.O(a2.a(a1))
while(a1.l())a0.push(A.lS(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.i(0,"strokes")
a0.toString
a0=J.O(a2.a(a0))
while(a0.l()){a3=A.lS(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.i(0,"strokeWidth")
c4.toString
n=A.aJ(c4)
a4=A.lJ(c8.i(0,"changedAt"))
m=A.nU(a4==null?new A.aB(Date.now(),0,!1):new A.aB(A.ml(B.b.t(a4),0),0,!1))
switch(s){case"note":c4=A.nC(q)
break
case"drawing":if(J.a6(o)!==0){c4=n
if(typeof c4!=="number")return c4.dV()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.a6(p)!==0&&J.oJ(p,A.rj())
break}if(!c4)throw A.e(B.b4)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.a2.ga0().f9(0,new A.jd(s),new A.je())],c4),a0)
if(J.A(l,0))throw A.e(B.q)
try{k=new A.b_(c5,c6,l)
if(J.A(s,"note")){a1=J.J(q,0)
a2=J.J(q,1)
a3=c7.aY(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.eJ(new A.cb(a5,a6,a5,a6,0),new A.bm(""),B.ax)}else a7=new A.eJ(c7,new A.bm(""),B.ax)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.f4(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.f5(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.a1)(h),++a8){i=h[a8]
if(A.ce(c5,J.b5(B.u.gE(new Float32Array(A.z(A.nS(c7,i))))),new A.jf(c5,l,i),a0)===0)A.v(B.q)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.j(l),0,0,A.X(n)],c4),a0)===0)A.v(B.q)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.A(s,c3)){a1=J.A(s,"underline")?0.92:0.56
j.f3(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.a1)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.a6(c)===4
if(b0){g=J.J(c,0)
f=J.J(c,1)
e=J.J(c,2)
d=J.J(c,3)}if(!b0){h=A.P("Pattern matching error")
throw A.e(h)}b0=j
b0.bQ(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.R()
if(typeof b2!=="number")return A.H(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.R()
if(typeof b4!=="number")return A.H(b4)
b0.bQ(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.R()
if(typeof b1!=="number")return A.H(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.R()
if(typeof b7!=="number")return A.H(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.R()
if(typeof b9!=="number")return A.H(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.R()
if(typeof c1!=="number")return A.H(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.ce(c5,J.b5(B.u.gE(new Float32Array(A.z(A.nS(c7,b))))),new A.jg(c5,l),a0)===0)A.v(B.q)}}h=r
if(typeof h!=="number")return h.bX()
h=B.b.u(h,16)
a1=r
if(typeof a1!=="number")return a1.bX()
a1=B.b.u(a1,8)
a2=r
if(typeof a2!=="number")return a2.fG()
if(c5.j("FPDFAnnot_SetColor",A.b([A.j(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.v(B.q)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.hK(c5,A.b([a1,a2,a9,h],t.u),new A.jh(c5,l),a0)===0)A.v(B.q)
h=c8.i(0,"text")
h.toString
A.am(h)
a1=A.ak("\\r\\n|\\n")
h=A.aM(h,a1,"\r")
a1=c8.i(0,"author")
a1.toString
a2=t.N
a=A.ah(["Contents",h,"T",A.am(a1),"CreationDate",m,"M",m],a2,a2)
J.oL(a,new A.ji(k))
if(!J.A(s,c3))if(A.lA(c5,A.D(j),new A.jj(c5,l),a0)===0)A.v(B.q)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.j(l)],c4),t.n)}},
lS(a){var s,r,q=A.b([],t.u)
a.toString
s=J.O(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.aJ(r)
q.push(isFinite(r)?r:A.v(B.b2))}return q},
nC(a){var s
t.H.a(a)
s=J.G(a)
return s.i(a,2)>0&&s.i(a,3)>0},
nS(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.G(b),r=0;r<s.gk(b);r+=2){q=a.aY(s.i(b,r),s.i(b,r+1))
B.c.S(o,A.b([q.a,q.b],p))}return o},
ql(a,b,c){var s=t.S,r=A.C(s,s)
s=new A.jL(a,b,a.a)
s.$1(new A.jJ(c,r))
A.eC(a,b,0,!1)
s.$1(new A.jK(r,c))},
nU(a){var s=B.j.aL(a.fD().fC(),0,19),r=A.ak("[-T:]")
return"D:"+A.aM(s,r,"")+"+00'00'"},
nM(a){var s,r,q,p,o,n,m,l,k,j=A.ak("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").cv(a)
if(j==null)return null
s=new A.jX(j)
r=s.$2(1,0)
q=s.$2(2,1)
p=s.$2(3,1)
o=s.$2(4,0)
n=s.$2(5,0)
m=s.$2(6,0)
l=j.b
k=l.length
if(7>=k)return A.a(l,7)
if(l[7]==null){if(8>=k)return A.a(l,8)
k=l[8]==null}else k=!1
if(k)return A.oZ(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.aa()
s=s.$2(10,0)
if(typeof s!=="number")return A.H(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.p_(r,q,p,o,n-(k*60+s)*l,m).a},
lb:function lb(a){this.a=a},
la:function la(a,b){this.a=a
this.b=b},
kr:function kr(a,b,c){this.a=a
this.b=b
this.c=c},
ks:function ks(a,b){this.a=a
this.b=b},
kq:function kq(a){this.a=a},
bP:function bP(a,b,c){this.a=a
this.b=b
this.c=c},
b_:function b_(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
i4:function i4(a){this.a=a},
ih:function ih(a){this.a=a},
ig:function ig(a,b){this.a=a
this.b=b},
ia:function ia(a,b){this.a=a
this.b=b},
i9:function i9(a,b){this.a=a
this.b=b},
i7:function i7(a){this.a=a},
i6:function i6(a){this.a=a},
i8:function i8(a){this.a=a},
i5:function i5(a,b,c){this.a=a
this.b=b
this.c=c},
ic:function ic(a,b){this.a=a
this.b=b},
id:function id(a,b,c){this.a=a
this.b=b
this.c=c},
ib:function ib(a){this.a=a},
ie:function ie(a){this.a=a},
jY:function jY(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jp:function jp(a,b,c){this.a=a
this.b=b
this.c=c},
jo:function jo(a,b){this.a=a
this.b=b},
jq:function jq(){},
k2:function k2(a,b){this.a=a
this.b=b},
k3:function k3(){},
k4:function k4(){},
jd:function jd(a){this.a=a},
je:function je(){},
jf:function jf(a,b,c){this.a=a
this.b=b
this.c=c},
jg:function jg(a,b){this.a=a
this.b=b},
jh:function jh(a,b){this.a=a
this.b=b},
ji:function ji(a){this.a=a},
jj:function jj(a,b){this.a=a
this.b=b},
jL:function jL(a,b,c){this.a=a
this.b=b
this.c=c},
jN:function jN(a,b){this.a=a
this.b=b},
jM:function jM(a,b){this.a=a
this.b=b},
jJ:function jJ(a,b){this.a=a
this.b=b},
jK:function jK(a,b){this.a=a
this.b=b},
jX:function jX(a){this.a=a},
re(a,b,c,d){var s,r,q,p,o,n,m,l=c.length
if(l===0)throw A.e(B.aT)
q=t.S
s=new A.iN(a,b,A.C(q,t.eI))
try{for(p=t.a,o=0;o<c.length;c.length===l||(0,A.a1)(c),++o){r=c[o]
n=J.J(s,r.a)
m=r.b
if(m<0||m>=n.a.j("FPDF_GetPageCount",A.b([n.b],p),q))A.v(A.a7("There is no page "+(m+1)+" in this PDF.",B.e,null))}l=d?A.qT(s,c):A.ny(s,c)
return l}finally{s.b0()}},
lL(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.C(a1,t.bS),a3=t.S,a4=A.C(a1,a3)
for(a1=J.O(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.Q(q,a4.fF(new A.Q(q,p),new A.jt(),new A.ju()))
n=a2.i(0,o)
if(n==null){n=A.C(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aF(a2,a2.$ti.h("aF<1,2>")).gp(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.i(0,q)
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.qk(j,k.ga0()):B.bG
g=new A.jw(l,j,a8,a5,m)
f=A.c7(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.a1)(a6),++d){c=a6[d]
if(c.a===q)f.v(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.jx()
a=new A.jy(g,h,b)
if(!a9||f>=i){a.$1(l.a.ga0())
continue}a0=A.b([],a1)
b.$2(l.a.ga0(),new A.jv(j,a0,g))
a.$1(a0)}return m},
nz(a,b){var s
for(s=0;s<b;++s)A.o4(a,s,null)},
rc(a,b){return A.an(A.e3(a.a),new A.kn(a,b),t.L)},
nt(a){var s,r,q,p,o=a.az()
for(s=0,r=0;r<2;++r){q=B.bm[r]
for(p=A.fW(o,q,0);p>=0;p=A.fW(o,q,p+1))++s}return s},
fT(a,b,c){var s="FPDF_GetPageCount",r=c.a,q=c.b,p=t.a,o=t.S,n=r.j(s,A.b([q],p),o)
if(A.fe(r,b,new A.jU(r,c,a,b,n),o)===0||r.j(s,A.b([q],p),o)!==n+J.a6(b))throw A.e(B.aK)},
qk(a,b){var s,r,q,p=A.c7(t.S)
for(s=b.gp(b),r=t.P;s.l();){q=s.gn()
a.Z(q,new A.jG(a,p,q),r)}return p},
lN(a,b,c,d){return a.Z(b,new A.jR(a,c,d),t.o)},
nB(a,b){return a.Z(b,new A.jS(a),t.R)},
qT(a,b){return A.an(A.aP(a.a,B.c.gaG(a.b)),new A.k0(a,b),t.p)},
qr(a){var s=B.G.bi(a.az())
return A.ak("/Type/Pages(?![A-Za-z])").cp(0,s).af(0,new A.jT(s))},
nL(a,b){var s,r,q,p,o,n,m=a.a,l=A.qO(b),k=A.ly(b,A.V(b).c).f2(l),j=A.l(k,A.f(k).c)
B.c.aS(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.a1)(j),++q){p=j[q]
o=B.c.bl(b,p)
B.c.fu(b,o)
n=p===0?0:B.c.bl(b,p-1)+1
B.c.dH(b,n,p)
if(o===n)continue
if(A.ce(m,J.b5(B.Q.gE(new Int32Array(A.z(A.b([o],s))))),new A.jW(m,a,n),r)===0)throw A.e(B.b0)}return A.ly(j,A.V(j).c)},
qO(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.dS(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.a.a8(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.c.m(h,s,k[r])}if(o===k.length)B.c.v(k,s)
else B.c.m(k,o,s)}l=A.c7(i)
s=k.length===0?-1:B.c.gaH(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.v(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
qX(a,b,c,d){var s=a.a,r=d.b,q=t.a,p=t.S,o=d.a.j("FPDF_GetPageCount",A.b([r],q),p),n=t.t
A.lL(a,b,A.b([c],n),d,!1)
A.fe(s,A.b([o],n),new A.k5(s,d,c),p)
s.j("FPDFPage_Delete",A.b([r,c+1],q),t.n)},
ny(a,b){return A.an(A.e3(a.a),new A.jP(a,b),t.p)},
e4:function e4(a,b,c){this.a=a
this.b=b
this.c=c},
iN:function iN(a,b,c){this.a=a
this.b=b
this.c=c},
jt:function jt(){},
ju:function ju(){},
jw:function jw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jB:function jB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jC:function jC(a){this.a=a},
jx:function jx(){},
jy:function jy(a,b,c){this.a=a
this.b=b
this.c=c},
jA:function jA(a){this.a=a},
jz:function jz(a){this.a=a},
jv:function jv(a,b,c){this.a=a
this.b=b
this.c=c},
jr:function jr(a){this.a=a},
js:function js(a){this.a=a},
kn:function kn(a,b){this.a=a
this.b=b},
km:function km(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jU:function jU(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jG:function jG(a,b,c){this.a=a
this.b=b
this.c=c},
jR:function jR(a,b,c){this.a=a
this.b=b
this.c=c},
jQ:function jQ(a,b,c){this.a=a
this.b=b
this.c=c},
jS:function jS(a){this.a=a},
k0:function k0(a,b){this.a=a
this.b=b},
jZ:function jZ(){},
k_:function k_(a){this.a=a},
jT:function jT(a){this.a=a},
jW:function jW(a,b,c){this.a=a
this.b=b
this.c=c},
k5:function k5(a,b,c){this.a=a
this.b=b
this.c=c},
jP:function jP(a,b){this.a=a
this.b=b},
px(a){var s,r,q,p,o,n,m
a.toString
s=t.j
s.a(a)
r=J.G(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.i(a,0)
p=r.i(a,1)
o=r.i(a,2)}else n=null
if(!q)throw A.e(A.P("Pattern matching error"))
n.toString
r=B.b.t(A.aJ(n))
q=A.b([],t.u)
p.toString
s=J.O(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.aJ(m))}return new A.aR(r,q,A.mE(o))},
lO(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bW()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.j(i)],l),k)
if(J.A(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.j(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.j(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.d
if(o===0){o=a.d=n.bR(g)
if(o===0)A.v(B.J)}r=new A.ew(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.k.F(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.j(s)],l),h)}}q=i
if(typeof q!=="number")return q.R()
i=q+1}},
lU(a,b,c){return a.Z(b,new A.kj(a,c),t.o)},
rL(a,b){return A.an(A.aP(a,b),new A.lg(a),t.J)},
rr(a,b,c,d){return A.an(A.aP(a,b),new A.kF(c,d),t.p)},
qd(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.b5)
s=t.N
r=A.C(s,t.hh)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.a1)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.c7(t.w)
for(n=new A.I(r,r.r,r.e,r.$ti.h("I<1>"));n.l();)q.v(0,A.fi(B.c.gaG(n.d.split(":")),null))
m=A.C(s,t.dJ)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.M(0,j))continue
A.lU(a,j,new A.jn(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.aQ)
if(m.a!==0)throw A.e(A.a7(m.gaw().gaG(0).a,A.pf(m.ga0(),!0,s),"letters"))},
q1(a,b,c){var s,r,q,p,o,n,m,l,k=a.Z(b,new A.j8(a),t.R)
for(s=J.O(c);s.l();){r=s.gn().b
q=!0
if(B.c.ao(r,new A.j9())){p=r.length
if(2>=p)return A.a(r,2)
if(!(r[2]<=0)){if(3>=p)return A.a(r,3)
q=r[3]<=0}}if(q)throw A.e(B.aX)}s=new A.ja(a,b,k)
o=A.lM(a,b)
s.$2$onTop(c,!1)
n=A.qh(a,b,k,o,c)
m=n.a
if(m.length!==0){A.o4(a,b,n.b)
s.$2$onTop(m,!1)}q=new A.jc(a,b,c,o,k)
l=q.$0()
if(J.a6(l)===0)return
s.$2$onTop(l,!0)
if(J.a6(q.$0())!==0)throw A.e(A.a7("Something added to page "+(b+1)+" cannot be seen there. Move it, then try again.",B.e,null))},
lM(a,b){var s
a.bK()
s=A.eC(a,b,0,!0)
a.bK()
return s},
qh(a,b,c,d,e){var s=A.lM(a,b),r=A.b([],t.d),q=A.c7(t.S)
a.Z(b,new A.jD(e,a,c,d,s,r,q),t.P)
return new A.Q(r,q)},
no(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="Pattern matching error",a8=null,a9=null,b0=null,b1=null,b2=b7.length,b3=b2===4
if(b3){if(0>=b2)return A.a(b7,0)
a8=b7[0]
if(1>=b2)return A.a(b7,1)
a9=b7[1]
if(2>=b2)return A.a(b7,2)
b0=b7[2]
if(3>=b2)return A.a(b7,3)
b1=b7[3]}if(!b3)throw A.e(A.P(a7))
s=A.b([],t.au)
r=0
b2=t.a
b3=t.S
b=t.n
a=t.u
a0=t.i
for(;;){a1=r
a2=b4.j("FPDFPage_GetAnnotCount",A.b([b5],b2),b3)
if(typeof a1!=="number")return a1.bW()
if(!(a1<a2))break
A:{q=b4.j("FPDFPage_GetAnnot",A.b([b5,A.j(r)],b2),b3)
if(J.A(q,0))break A
try{p=b4.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],b2),b3)
if(J.A(p,20)!==b8||J.A(p,2)||J.A(p,16))break A
if((b4.j("FPDFAnnot_GetFlags",A.b([A.j(q)],b2),b3)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.nN(b4,q)
a1=J.a6(k)===4
if(a1){o=J.J(k,0)
n=J.J(k,1)
m=J.J(k,2)
l=J.J(k,3)}if(!a1){a1=A.P(a7)
throw A.e(a1)}j=null
i=null
h=null
g=null
f=b6.bI(o,l,m,n)
a1=J.a6(f)===4
if(a1){j=J.J(f,0)
i=J.J(f,1)
h=J.J(f,2)
g=J.J(f,3)}if(!a1){a1=A.P(a7)
throw A.e(a1)}a1=a8
a2=j
a2=Math.max(A.bv(a1),A.bv(a2))
a1=a9
a3=i
e=A.b([a2,Math.max(A.bv(a1),A.bv(a3))],a)
a3=a8
a1=b0
if(typeof a3!=="number")return a3.R()
if(typeof a1!=="number")return A.H(a1)
a2=j
a4=h
if(typeof a2!=="number")return a2.R()
if(typeof a4!=="number")return A.H(a4)
a4=Math.min(a3+a1,a2+a4)
a2=J.J(e,0)
a1=a9
a3=b1
if(typeof a1!=="number")return a1.R()
if(typeof a3!=="number")return A.H(a3)
a5=i
a6=g
if(typeof a5!=="number")return a5.R()
if(typeof a6!=="number")return A.H(a6)
d=A.b([a4-a2,Math.min(a1+a3,a5+a6)-J.J(e,1)],a)
if(J.J(d,0)>0&&J.J(d,1)>0){a1=r
a2=A.l(e,a0)
c=a2
J.oB(c,d)
J.cF(s,new A.Q(a1,c))}}finally{b4.j("FPDFPage_CloseAnnot",A.b([A.j(q)],b2),b)}}a1=r
if(typeof a1!=="number")return a1.R()
r=a1+1}return s},
nN(a,b){return A.ar(a,16,new A.k1(a,b),t.H)},
nu(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=J.G(a1),f=g.gk(a1)===4,e=h,d=h,c=h
if(f){s=g.i(a1,0)
e=g.i(a1,1)
d=g.i(a1,2)
c=g.i(a1,3)}else s=h
if(!f)throw A.e(A.P("Pattern matching error"))
r=600/a0.gdD()
q=600/a0.gdC()
p=new A.jE()
if(typeof s!=="number")return s.R()
if(typeof d!=="number")return A.H(d)
o=p.$1((s+d)*r+1)
if(typeof e!=="number")return e.R()
if(typeof c!=="number")return A.H(c)
n=p.$1((e+c)*q+1)
for(m=p.$1(e*q-1),g=s*r-1,f=a.length,l=b.length;m<n;++m){k=m*600
j=p.$1(g)
if(typeof j!=="number")return A.H(j)
i=(k+j)*4
k=(k+o)*4
for(;i<k;++i){if(i>>>0!==i||i>=f)return A.a(a,i)
j=a[i]
if(i>>>0!==i||i>=l)return A.a(b,i)
if(j!==b[i])return!0}}return!1},
dH:function dH(a,b,c){this.a=a
this.b=b
this.c=c},
aR:function aR(a,b,c){this.a=a
this.b=b
this.c=c},
hS:function hS(a,b){this.a=a
this.b=b},
hT:function hT(a,b){this.a=a
this.b=b},
ew:function ew(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
j4:function j4(a){this.a=a},
j6:function j6(a){this.a=a},
j5:function j5(a,b){this.a=a
this.b=b},
j7:function j7(a){this.a=a},
j3:function j3(a){this.a=a},
iZ:function iZ(a){this.a=a},
j0:function j0(a){this.a=a},
j_:function j_(a,b){this.a=a
this.b=b},
j1:function j1(a){this.a=a},
j2:function j2(a){this.a=a},
iY:function iY(){},
iT:function iT(a){this.a=a},
iU:function iU(a){this.a=a},
iW:function iW(a){this.a=a},
iX:function iX(a){this.a=a},
iV:function iV(a,b){this.a=a
this.b=b},
kj:function kj(a,b){this.a=a
this.b=b},
lg:function lg(a){this.a=a},
le:function le(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ld:function ld(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lf:function lf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lc:function lc(a,b){this.a=a
this.b=b},
kF:function kF(a,b){this.a=a
this.b=b},
kE:function kE(a){this.a=a},
jn:function jn(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jm:function jm(a,b,c){this.a=a
this.b=b
this.c=c},
j8:function j8(a){this.a=a},
j9:function j9(){},
ja:function ja(a,b,c){this.a=a
this.b=b
this.c=c},
jb:function jb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jc:function jc(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jD:function jD(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
k1:function k1(a,b){this.a=a
this.b=b},
jE:function jE(){},
a7(a,b,c){return new A.B(a,c,b)},
cd(a){var s
a.toString
t.f.a(a)
s=a.i(0,"bytes")
s.toString
return new A.cc(t.p.a(s),A.ez(a.i(0,"password")))},
e3(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.aY)
return new A.T(a,s,0)},
aP(a,b){var s,r,q,p,o,n,m=b.a,l=m.length
if(l===0)throw A.e(B.aP)
s=a.bB(l)
B.f.b3(a.a9(s,l),0,m)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,l,0],t.a),p):A.cW(a,r,new A.hF(a,s,m),p)
if(o===0){l=t.a
n=a.j("FPDF_GetLastError",A.b([],l),p)
a.j("free",A.b([s],l),t.n)
switch(n){case 4:l=q?"This PDF needs a password.":"The password is not correct."
break
case 5:l=u.d
break
default:l="This file is not a PDF, or it is damaged."
break}throw A.e(A.a7(l,B.e,null))}return new A.T(a,o,s)},
qu(a){var s,r,q,p,o,n,m
for(s=A.fW(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.fW(a,"/XFA",p)){p=s+4
if(p<r){o=new A.a9(" [<")
if(!(p<r))return A.a(a,p)
o=!o.M(o,a[p])}else o=!0
if(o)continue
n=A.qN(a," obj",s)
m=n<0?-1:A.fW(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
fW(a,b,c){var s,r,q=new A.a9(b),p=a.length,o=b.length,n=p-o
for(s=c;s<=n;++s){if(!(s>=0&&s<p))return A.a(a,s)
r=a[s]
if(0>=o)return A.a(b,0)
if(r===b.charCodeAt(0)&&A.nH(a,q,s))return s}return-1},
qN(a,b,c){var s,r,q,p,o=new A.a9(b)
for(s=b.length,r=c-s,q=a.length;r>=0;--r){if(!(r<q))return A.a(a,r)
p=a[r]
if(0>=s)return A.a(b,0)
if(p===b.charCodeAt(0)&&A.nH(a,o,r))return r}return-1},
nH(a,b,c){var s,r,q,p,o
for(s=b.a,r=s.length,q=a.length,p=0;p<r;++p){o=c+p
if(!(o>=0&&o<q))return A.a(a,o)
if(a[o]!==s.charCodeAt(p))return!1}return!0},
an(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.b0()}},
df(a,b){return A.ar(a,16,new A.lh(a,b),t.R)},
o6(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?3388:60
return o>=0&&(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)!==n},
rC(a,b){return A.an(A.aP(a,b),new A.kY(a),t.I)},
B:function B(a,b,c){this.a=a
this.b=b
this.c=c},
cc:function cc(a,b){this.a=a
this.b=b},
T:function T(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
hF:function hF(a,b,c){this.a=a
this.b=b
this.c=c},
lh:function lh(a,b){this.a=a
this.b=b},
kY:function kY(a){this.a=a},
kZ:function kZ(a,b){this.a=a
this.b=b},
mE(a){var s,r,q
a.toString
t.f.a(a)
s=a.i(0,"pixels")
s.toString
t.p.a(s)
r=a.i(0,"width")
r.toString
r=B.b.t(A.aJ(r))
q=a.i(0,"height")
q.toString
return new A.bj(s,r,B.b.t(A.aJ(q)))},
o7(a,b,c,d){return A.nT(a,c,d,new A.kX(a,b))},
rB(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a6.a,a3=t.a,a4=t.S,a5=a2.j("FPDFPage_CreateAnnot",A.b([a7,13],a3),a4)
if(J.A(a5,0))throw A.e(B.U)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=a9
i=J.a6(m)===6
if(i){s=J.J(m,0)
r=J.J(m,1)
q=J.J(m,2)
p=J.J(m,3)
o=J.J(m,4)
n=J.J(m,5)}if(!i){a4=A.P("Pattern matching error")
throw A.e(a4)}i=o
h=o
g=s
if(typeof h!=="number")return h.R()
if(typeof g!=="number")return A.H(g)
f=o
e=q
if(typeof f!=="number")return f.R()
if(typeof e!=="number")return A.H(e)
d=o
c=s
if(typeof d!=="number")return d.R()
if(typeof c!=="number")return A.H(c)
b=q
if(typeof b!=="number")return A.H(b)
a=t.u
a0=A.b([i,h+g,f+e,d+c+b],a)
B.c.aS(a0)
l=a0
b=n
c=n
d=r
if(typeof c!=="number")return c.R()
if(typeof d!=="number")return A.H(d)
e=n
f=p
if(typeof e!=="number")return e.R()
if(typeof f!=="number")return A.H(f)
g=n
h=r
if(typeof g!=="number")return g.R()
if(typeof h!=="number")return A.H(h)
i=p
if(typeof i!=="number")return A.H(i)
a1=A.b([b,c+d,e+f,g+h+i],a)
B.c.aS(a1)
k=a1
j=!J.A(A.hK(a2,A.b([J.ma(l),J.mc(k),J.mc(l),J.ma(k)],a),new A.kV(a2,a5),a4),0)&&a2.j("FPDFAnnot_SetFlags",A.b([A.j(a5),196],a3),a4)!==0
if(!j)throw A.e(B.U)
A.nT(a6,a8,a9,new A.kW(a2,a5))}finally{a2.j("FPDFPage_CloseAnnot",A.b([A.j(a5)],a3),t.n)}},
nT(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=b.a
k.c=p
o=k.b=b.b
n=k.a=b.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.e(B.ak)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.ar(j,s,new A.kk(k,j,s,r),t.P)
A.hK(j,c,new A.kl(j,r),l)
q=d.$1(r)
if(!q)throw A.e(B.U)}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.j(r)],m),t.n)}},
m_(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.A(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(q)],s),t.n)}},
lX(a,b){var s=t.S
return A.f3(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).af(0,new A.kR(a,b))},
nO(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
qt(a,b,c){var s,r,q,p,o,n,m
for(s=A.fE(c,c.r,A.f(c).c),r=t.a,q=t.S,p=t.n,o=s.$ti.c;s.l();){n=s.d
m=a.j("FPDFPage_GetAnnot",A.b([b,n==null?o.a(n):n],r),q)
a.j("FPDFAnnot_SetFlags",A.b([m,(a.j("FPDFAnnot_GetFlags",A.b([m],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([m],r),p)}},
o4(a,b,c){var s=a.a
if(!a.Z(b,new A.kN(s),t.y))return
A.an(A.e3(s),new A.kO(s,b,a,c),t.P)},
o0(a,b){a.Z(b,new A.kD(a.a),t.P)},
m4(a,b){var s=a.length
return s===b.length&&A.f3(s,t.S).ao(0,new A.lj(a,b))},
eC(a,b,c,d){return a.Z(b,new A.kB(c,a,d),t.p)},
o_(a,b){var s=a.a
return A.ar(s,144e4,new A.kC(s,b),t.p)},
bj:function bj(a,b,c){this.a=a
this.b=b
this.c=c},
hL:function hL(a){this.a=a},
kX:function kX(a,b){this.a=a
this.b=b},
kV:function kV(a,b){this.a=a
this.b=b},
kW:function kW(a,b){this.a=a
this.b=b},
kk:function kk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kl:function kl(a,b){this.a=a
this.b=b},
kR:function kR(a,b){this.a=a
this.b=b},
kN:function kN(a){this.a=a},
kO:function kO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kJ:function kJ(a,b,c){this.a=a
this.b=b
this.c=c},
kK:function kK(a,b){this.a=a
this.b=b},
kI:function kI(a,b,c){this.a=a
this.b=b
this.c=c},
kL:function kL(a){this.a=a},
kM:function kM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kG:function kG(a,b){this.a=a
this.b=b},
kH:function kH(a,b){this.a=a
this.b=b},
kD:function kD(a){this.a=a},
lj:function lj(a,b){this.a=a
this.b=b},
kB:function kB(a,b,c){this.a=a
this.b=b
this.c=c},
kA:function kA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kC:function kC(a,b){this.a=a
this.b=b},
rn(a,b,c){return A.an(A.aP(a,b),new A.kx(c,a),t.p)},
kx:function kx(a,b){this.a=a
this.b=b},
kw:function kw(a,b){this.a=a
this.b=b},
kv:function kv(a,b,c){this.a=a
this.b=b
this.c=c},
cb:function cb(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
rO(a,b,c){var s,r,q,p=c==null
if(!p){if(c.length===0)A.v(B.b3)
s=$.ox()
if(!s.b.test(c))A.v(B.aW)
if(B.Y.a3(c).length>127)A.v(B.aN)}r=A.an(A.aP(a,b),new A.lk(a),t.aD)
if(r==null)throw A.e(B.T)
p=p?null:A.ps(c)
s=$.dg()
q=t.S
return new A.iE(r,p,new A.d1(s),A.C(q,q),A.b([],t.bT)).fw()},
lk:function lk(a){this.a=a},
pN(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.c.S(n,p)}n.push(41)
return new Uint8Array(A.z(n))},
nf(){return A.v(B.b8)},
az(){return A.v(B.T)},
iE:function iE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
iH:function iH(a,b){this.a=a
this.b=b},
iI:function iI(){},
iF:function iF(a){this.a=a},
iG:function iG(){},
ar(a,b,c,d){var s,r=a.bB(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.j(r)],t.a),t.n)}},
ce(a,b,c,d){return A.ar(a,b.length,new A.hJ(a,b,c,d),d)},
fe(a,b,c,d){return A.ce(a,J.b5(B.Q.gE(new Int32Array(A.z(b)))),c,d)},
hK(a,b,c,d){return A.ce(a,J.b5(B.u.gE(new Float32Array(A.z(b)))),c,d)},
cW(a,b,c,d){var s=A.l(B.Y.a3(b),t.S)
s.push(0)
return A.ce(a,new Uint8Array(A.z(s)),c,d)},
lA(a,b,c,d){var s=A.l(new A.a9(b),t.S)
s.push(0)
return A.ce(a,J.b5(B.v.gE(new Uint16Array(A.z(s)))),c,d)},
bI(a,b,c){return B.u.aX(J.oE(B.f.gE(new Uint8Array(A.z(a.a9(b,c*4))))))},
cV(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.ar(a,s,new A.hI(b,s,a),t.N)},
fd:function fd(){},
hJ:function hJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hI:function hI(a,b,c){this.a=a
this.b=b
this.c=c},
fv:function fv(a,b){this.a=a
this.b=b},
i1:function i1(a,b){this.a=a
this.b=b},
i0:function i0(a,b,c){this.a=a
this.b=b
this.c=c},
i_:function i_(a,b){this.a=a
this.b=b},
hZ:function hZ(a,b){this.a=a
this.b=b},
rJ(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.e(B.aM)
s=A.o1(a,B.a0,88)
r=B.r.a3("q "+(B.b.av(c,2)+" 0 0 "+B.b.av(b,2)+" 0 0")+" cm /P Do Q")
q=new A.d1($.dg())
p=A.b([],t.t)
o=new A.l5(q)
n=new A.l4(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.b.av(c,2)+" "+B.b.av(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gk(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.a1)(p),++k)o.$1(B.j.cE(B.a.q(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.bp()},
o1(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.e(B.ak)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.a.a8(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.dI()
s.e2(e,B.f.gE(r),0,e,B.n,0,0,B.b9,b,e,0,3,e,e,B.n,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.hv(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.bx(B.av,B.V)
q.f=q.bx(B.at,B.V)
q.r=q.bx(B.an,B.aq)
q.w=q.bx(B.ar,B.au)
q.eB()
q.dW(a1)
return q.f6(s,a0)},
l5:function l5(a){this.a=a},
l4:function l4(a,b,c){this.a=a
this.b=b
this.c=c},
rP(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.bq.i(0,c)
h.toString
s=A.an(A.aP(a,b),new A.ll(a),t.dw)
r=s.a
q=s.b
p=A.C(t.S,t.eb)
for(o=A.r1(a,r).gaF(),o=o.gp(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.pO(r,l)
i=j==null?null:A.r2(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.nR(r,p):A.r9(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
nR(a,b){var s,r,q,p,o,n,m,l,k,j=A.C(t.S,t._),i=new A.cN(j)
for(s=a.b,r=new A.I(s,s.r,s.e,A.f(s).h("I<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.i(0,n)
if(m==null){l=s.i(0,n)
l.toString
k=p.i(0,n)
k.toString
j.m(0,n,A.b([A.ay(q,l,k)],o))}else i.aW(0,n,m.a,m.b)}j=a.d
j===$&&A.R()
return i.aK(j)},
r9(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.nR(c,B.bo)
s=A.an(A.aP(a,b),new A.kh(a,a0),t.eg)
r=c.b
q=A.f(r)
p=new A.af(r,q.h("af<1>")).bo(0,B.a7)
o=A.b([],t.t)
for(n=s.b,m=new A.I(n,n.r,n.e,A.f(n).h("I<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.F(j)){i=n.i(0,j)
i.toString
i=new A.bQ(k,i)
i.W()
i.W()
i.W()
i=i.aJ()}else i=null
i=l.b(i)&&J.A(i.i(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.c.aS(o)
if(o.length!==a0.a)throw A.e(B.T)
n=t.S
h=A.mv(n,n)
A.pg(h,new A.af(a0,A.f(a0).h("af<1>")),o)
n=A.C(n,t._)
g=new A.cN(n)
for(q=new A.I(r,r.r,r.e,q.h("I<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.F(j))continue
if(r.F(j)){i=r.i(0,j)
i.toString
i=new A.bQ(o,i)
i.W()
i.W()
i.W()
f=i.aJ()}else f=null
if(!A.m2(f,h)){i=r.i(0,j)
i.toString
e=m.i(0,j)
e.toString
n.m(0,j,A.b([A.ay(o,i,e)],k))}else{d=l.b(f)&&f.F("Length")
i=A.m3(f,h)
g.aW(0,j,i,d?c.bu(j):null)}}h.a4(0,new A.ki(s,g,a0))
r=c.d
r===$&&A.R()
return g.aK(r)},
r1(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.C(a,t._),a1=new A.cN(a0),a2=A.c7(a),a3=b.a=1
for(s=a5.b,r=new A.I(s,s.r,s.e,A.f(s).h("I<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.F(k)){j=s.i(0,k)
j.toString
j=new A.bQ(q,j)
j.W()
j.W()
j.W()
i=j.aJ()}else i=null
if(n.b(i)&&J.A(i.i(0,"Subtype"),"/Image")){j=A.ah(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.D(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.aW(0,k,j,new Uint8Array(0))
l=!0}else{j=s.i(0,k)
j.toString
h=p.i(0,k)
h.toString
a0.m(0,k,A.b([A.ay(q,j,h)],o))}for(k=A.lR(i),j=k.$ti,k=new A.cC(k.a(),j.h("cC<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.qm(a5,h))return B.bp
for(h=h.gaF(),h=h.gp(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.bD.M(0,f))a5.dE(e,a2)
if(f==="UserUnit"){g=b.a
d=A.mZ(A.D(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.C(a,t.fY)
if(!l)return c
a=a5.d
a===$&&A.R()
A.an(A.aP(a4,new A.cc(a1.aK(a),null)),new A.ka(b,a4,new A.kb(a4,a2,c)),t.P)
return c},
qm(a,b){return!b.F("G")&&B.c.af(A.b(["TR","TR2"],t.s),new A.jO(a,b))},
lR(a){return new A.bR(A.qQ(a),t.ea)},
qQ(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$lR(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.I
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaw()
r=6
return b.dl(o.bL(o,A.ob(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.dl(J.oK(s,A.ob(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
pO(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.i(0,a6)
a4.toString
t.I.a(a4)
s=new A.iK(a5,a4)
r=new A.iL(s)
if(J.A(s.$1("ImageMask"),"true")||a4.F("Mask")||a4.F("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.F("Matte")||!J.A(r.$1("SMaskInData"),0))return a3
o=s.$1("ColorSpace")
A:{n=!0
if("/DeviceGray"===o){p=n
break A}m=a3
l=a3
k=!1
if("/DeviceRGB"!==o){j=t.j.b(o)
i=!1
if(j){h=J.G(o)
m=h.gk(o)===2
if(m){l=h.i(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.a6(o)===2){f="/ICCBased"===(k?l:J.J(o,0))
if(f){g=J.J(o,1)
i=g instanceof A.a5}}if(i){i=f?g:J.J(o,1)
e=a5.i(0,t.gr.a(i).a)
B:{d=p.b(e)
c=a3
p=!1
if(d){b=e.i(0,"N")
a=b==null
if(a){c=e.F("N")
i=c}else i=!0
if(i)p="1"===b}else{b=a3
a=!1}if(p){p=n
break B}p=!1
if(d){if(b==null)n=a?c:e.F("N")
else n=!0
if(n)p="3"===b}if(p){p=!1
break B}p=a3
break B}break A}p=a3
break A}a0=r.$1("Width")
a1=r.$1("Height")
if(p==null||a0<=0||a1<=0||a0*a1>6e7)return a3
a2=new A.iJ(a5,a6,a4,a0,a1,p)
if(a2.cb("/JPXDecode"))return a4.F("Decode")?a3:a2
return B.c.M(B.bh,r.$1("BitsPerComponent"))?a2:a3},
r2(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bu(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.b.ah(s*q)):s
n=p?Math.max(1,B.b.ah(r*q)):r
if((b.c.F("SMask")?s*r:o*n)>25e6)return j
m=A.qj(a,b,o,n)
if(m==null)return j
l=A.o1(m,p?B.bd:B.a0,e)
k=!b.cb("/DCTDecode")&&!b.cb("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.e1(o,n,l)},
qj(a,b,c,d){var s,r
if(b.c.F("SMask")){s=A.nw(a,b.dn(!0),b.d,b.e)
if(!A.nG(s)){if(!A.r5(s))return null
return c===s.b&&d===s.c?s:A.r_(a,s,c,d)}}r=A.nw(a,b.dn(!1),c,d)
return A.nG(r)?r:null},
nw(a,b,c,d){return A.an(A.aP(a,new A.cc(b,null)),new A.jI(a,c,d),t.C)},
r_(a,b,c,d){return A.an(A.e3(a),new A.k8(a,b,c,d),t.C)},
nv(a,b,c,d){var s=c*d*4
return A.ar(a,s,new A.jF(a,c,d,b,s),t.C)},
nG(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
r5(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bJ(0,null,B.a.cL(s.byteLength,q))*q
if(B.a.a5(p,4)!==0)A.v(A.aw("The number of bytes to view must be a multiple of 4",null))
o=J.lp(B.f.gE(s),s.byteOffset+0*q,B.a.a8(p,4))
n=new A.ke(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.p.a6(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.p.bj(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.i(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.p.a6(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.i(m)
m[g]=255}return k!=null},
ll:function ll(a){this.a=a},
kh:function kh(a,b){this.a=a
this.b=b},
kg:function kg(a,b,c){this.a=a
this.b=b
this.c=c},
kf:function kf(a,b,c){this.a=a
this.b=b
this.c=c},
ki:function ki(a,b,c){this.a=a
this.b=b
this.c=c},
kb:function kb(a,b,c){this.a=a
this.b=b
this.c=c},
kc:function kc(a,b,c){this.a=a
this.b=b
this.c=c},
kd:function kd(a,b){this.a=a
this.b=b},
ka:function ka(a,b,c){this.a=a
this.b=b
this.c=c},
k9:function k9(a,b,c){this.a=a
this.b=b
this.c=c},
jO:function jO(a,b){this.a=a
this.b=b},
iJ:function iJ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
iK:function iK(a,b){this.a=a
this.b=b},
iL:function iL(a){this.a=a},
jI:function jI(a,b,c){this.a=a
this.b=b
this.c=c},
jH:function jH(a,b,c){this.a=a
this.b=b
this.c=c},
k8:function k8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k7:function k7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jF:function jF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ke:function ke(a){this.a=a},
ps(a){var s,r,q,p,o,n=A.fk(32),m=new A.hN(B.Y.a3(a),n),l=m.$0(),k=l.a,j=l.b,i=m.$1(k),h=i.a,g=i.b,f=new A.dj(A.lr(n)),e=A.b([252],t.t)
for(s=1;s<8;++s)e.push(255)
B.c.S(e,new A.a9("Tadb"))
B.c.S(e,A.fk(4))
r=A.eD(k)
q=A.eD(j)
p=A.eD(h)
o=A.eD(g)
return new A.hM(f,"<</Filter/Standard/V 5/R 6/Length 256/P -4/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.eD(A.n2(f,new Uint8Array(16),e))+">>")},
n2(a,b,c){var s,r=A.l(b,t.S)
B.c.S(r,c)
s=new Uint8Array(A.z(r))
a.cu(s)
return B.f.c_(s,16)},
n3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.l(a,f)
B.c.S(e,b)
B.c.S(e,c)
s=new Uint8Array(A.z(B.ab.a3(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.l(a,f)
B.c.S(p,s)
B.c.S(p,c)
o=A.lr(A.ay(s,0,16))
n=A.ay(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.c.S(m,p)
p=A.l(n,f)
B.c.S(p,m)
k=new Uint8Array(A.z(p))
new A.dj(o).cu(k)
j=new Uint8Array(k.subarray(16,A.lK(16,null,k.length)))
p=A.ad(j)
o=new A.bn(j,0,16,p.h("bn<x.E>"))
o.cM(j,0,16,p.h("x.E"))
i=B.a.a5(o.bo(0,new A.hO()),3)
o=[B.ab,B.aH,B.aI]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.dD()
g=o.b7(h)
if(g.w)A.v(A.P("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.cP(j,0,p)
g.b0()
s=new Uint8Array(A.z(h.a.a))
if(q>=64){if(p===0)A.v(A.ax())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.lK(0,32,s.length)))}},
fk(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.ok().fs(4294967296))
return J.b5(B.p.gE(new Uint32Array(A.z(r))))},
eD(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
hM:function hM(a,b){this.a=a
this.b=b},
hN:function hN(a,b){this.a=a
this.b=b},
hO:function hO(){},
lC(a){var s=t.S
s=new A.aQ(a,A.C(s,s),A.C(s,s))
s.e3(a)
return s},
kp(a){var s,r,q,p
A:{if(a instanceof A.a5){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaF(),r=r.gp(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.D(p)+" "+A.kp(a))}s="<<"+B.c.fl(s)+">>"
break A}if(t.j.b(a)){s="["+J.md(a,A.rN(),t.N).b2(0," ")+"]"
break A}s=A.D(a)
break A}return s},
m2(a,b){var s
A:{if(a instanceof A.a5){s=b.F(a.a)
break A}if(t.f.b(a)){s=a.gaw()
s=s.af(s,new A.l6(b))
break A}if(t.j.b(a)){s=J.oC(a,new A.l7(b))
break A}s=!1
break A}return s},
m3(a,b){var s,r,q
A:{if(a instanceof A.a5){s=a.a
r=b.i(0,s)
r=new A.a5(r==null?s:r)
break A}if(t.f.b(a)){r=a.dM(0,new A.li(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.O(a);q.l();)r.push(A.m3(q.gn(),b))
break A}r=a
break A}return r},
pP(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
a5:function a5(a){this.a=a},
aQ:function aQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
hQ:function hQ(){},
cN:function cN(a){this.a=a},
l6:function l6(a){this.a=a},
l7:function l7(a){this.a=a},
li:function li(a){this.a=a},
bQ:function bQ(a,b){this.a=a
this.b=b},
l1(){var s=0,r=A.qP(t.o),q,p,o
var $async$l1=A.rd(function(a,b){if(a===1)return A.q6(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.q5(A.oc(A.d7(o.pdfAppStartPdfium()),t.X),$async$l1)
case 2:q=t.S
q=new A.l2(new A.fv(A.d7(o.pdfAppPdfium),A.C(q,q)))
if(typeof q=="function")A.v(A.aw("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.qa,q)
p[$.fY()]=q
o.onmessage=p
o.postMessage(A.m0(A.ah(["isReady",!0],t.N,t.y)),A.b([],t.O))
return A.q7(null,r)}})
return A.q8($async$l1,r)},
l2:function l2(a){this.a=a},
of(a){return v.mangledGlobalNames[a]},
b0(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gJ(),l=a.gO(),k=l==null?null:l.gJ()
if(k==null)k=a.gJ()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.gV():a.i(0,0)
b.m(0,0,A.dc(!B.ay.M(0,k)?B.b.b1(r):r,k,m))}else if(n===2){r=s>2?a.gV():a.i(0,0)
b.m(0,0,A.dc(!B.ay.M(0,k)?B.b.b1(r):r,k,m))
b.m(0,1,A.dc(s===2?a.i(0,1):a.gA(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.dc(a.i(0,q),k,m))
else if(s===2){p=A.dc(a.i(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.dc(a.i(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.dc(a.i(0,q),k,m))
o=s===1?b.i(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
b1(a,b,c,d){var s,r=null,q=a.gO(),p=q==null?r:q.gJ()
if(p==null)p=a.gJ()
if(c==null)c=a.gJ()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.X()
return q}switch(c.a){case 3:s=new A.dB(new Uint8Array(d))
return A.b0(a,s,0)
case 0:return A.b0(a,new A.dw(d,0),0)
case 1:return A.b0(a,new A.dy(d,0),0)
case 2:q=d<3?1:2
s=new A.dA(d,new Uint8Array(q))
return A.b0(a,s,0)
case 4:s=new A.dx(new Uint16Array(d))
return A.b0(a,s,0)
case 5:s=new A.dz(new Uint32Array(d))
return A.b0(a,s,0)
case 6:s=new A.dv(new Int8Array(d))
return A.b0(a,s,0)
case 7:s=new A.dt(new Int16Array(d))
return A.b0(a,s,0)
case 8:s=new A.du(new Int32Array(d))
return A.b0(a,s,0)
case 9:s=new A.dq(new Uint16Array(d))
return A.b0(a,s,0)
case 10:s=new A.dr(new Float32Array(d))
return A.b0(a,s,0)
case 11:s=new A.ds(new Float64Array(d))
return A.b0(a,s,0)}},
Y(a){return a.gk(a)<3?a.gD():0.299*a.gD()+0.587*a.gL()+0.114*a.gK()},
bz(a){var s,r,q,p=$.m6()
p.$flags&2&&A.i(p)
p[0]=a
p=$.ow()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.aa==null)A.ao()
r=s>>>23&511
p=$.mm.eG()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.p3(s)},
p3(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.bX(o+(B.a.ab(1,s-1)-1)+(B.a.aB(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
ao(){var s,r,q,p,o,n=$.aa
if(n!=null)return n
s=new Uint32Array(65536)
$.aa=J.oF(B.p.gE(s),0,null)
n=new Uint16Array(512)
$.mm.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.p4(r)
n=$.aa
n.toString
return n},
p4(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
rM(b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="file",a9="password",b0="Pattern matching error"
try{s=null
switch(b2){case"inspect":s=A.rC(b1,A.cd(b3.i(0,a8)))
break
case"arrange":r=A.b([],t.aO)
n=b3.i(0,"sources")
n.toString
l=t.j
n=J.O(l.a(n))
j=t.f
h=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.i(0,"bytes")
e.toString
J.cF(r,new A.cc(h.a(e),A.ez(g.i(0,a9))))}p=A.b([],t.fr)
n=b3.i(0,"pages")
n.toString
n=J.O(l.a(n))
j=t.q
while(n.l()){o=n.gn()
h=o
h.toString
a=J.m8(l.a(h),j)
h=a.a
g=J.G(h)
e=g.gk(h)===3
a0=a7
a1=a7
if(e){a2=a.$ti.y[1]
q=a2.a(g.i(h,0))
a0=a2.a(g.i(h,1))
a1=a2.a(g.i(h,2))
a1=a1}else q=a7
if(!e)A.v(A.P(b0))
J.cF(p,new A.e4(J.lq(q),J.lq(a0),J.lq(a1)))}n=b3.i(0,"keepDocument")
n.toString
s=A.re(b1,r,p,A.nq(n))
break
case"pictureToPdf":r=A.mE(b3.i(0,"picture"))
p=b3.i(0,"width")
p.toString
A.aJ(p)
n=b3.i(0,"height")
n.toString
s=A.rJ(r,A.aJ(n),p)
break
case"readFields":s=A.rL(b1,A.cd(b3.i(0,a8)))
break
case"fill":r=A.cd(b3.i(0,a8))
n=A.b([],t.b1)
p=b3.i(0,"values")
p.toString
j=t.j
p=J.O(j.a(p))
while(p.l()){m=p.gn()
h=m
h.toString
j.a(h)
g=J.G(h)
e=g.gk(h)===3
a3=a7
a4=a7
if(e){a5=g.i(h,0)
a3=g.i(h,1)
a4=g.i(h,2)}else a5=a7
if(!e)A.v(A.P(b0))
a5.toString
J.cF(n,new A.dH(A.am(a5),A.ez(a3),A.nr(a4)))}l=A.b([],t.d)
p=b3.i(0,"stamps")
p.toString
p=J.O(j.a(p))
while(p.l()){k=p.gn()
J.cF(l,A.px(k))}s=A.rr(b1,r,n,l)
break
case"readComments":s=A.rK(b1,A.cd(b3.i(0,a8)))
break
case"changeComments":r=A.cd(b3.i(0,a8))
j=A.b([],t.e2)
p=b3.i(0,"added")
p.toString
n=t.j
p=J.O(n.a(p))
l=t.f
while(p.l()){i=p.gn()
g=i
g.toString
J.cF(j,l.a(g))}p=b3.i(0,"texts")
p.toString
g=t.N
p=l.a(p).cq(0,g,g)
l=b3.i(0,"removed")
l.toString
h=A.hy(J.m8(n.a(l),g),g)
s=A.ri(b1,r,j,h,p)
break
case"shrink":r=A.cd(b3.i(0,a8))
p=b3.i(0,"quality")
p.toString
s=A.rP(b1,r,A.am(p))
break
case"crop":r=A.cd(b3.i(0,a8))
g=A.C(t.S,t.H)
p=b3.i(0,"areas")
p.toString
n=t.j
p=J.O(n.a(p))
l=t.u
while(p.l()){f=p.gn()
j=f
j.toString
j=J.J(n.a(j),0)
j.toString
j=B.b.t(A.aJ(j))
e=A.b([],l)
h=J.J(f,1)
h.toString
h=J.O(n.a(h))
while(h.l()){d=h.gn()
a2=d
a2.toString
J.cF(e,A.aJ(a2))}J.dh(g,j,e)}s=A.rn(b1,r,g)
break
case"setPassword":s=A.rO(b1,A.cd(b3.i(0,a8)),A.ez(b3.i(0,a9)))
break
default:r=A.cH(b2,"method",a7)
s=A.v(r)}c=s
s=A.ah(["value",c],t.N,t.X)
return s}catch(a6){s=A.bY(a6)
if(s instanceof A.B){b=s
return A.ah(["error",b.a,"reason",b.b,"fieldIds",b.c],t.N,t.X)}else throw a6}}},B={}
var w=[A,J,B]
var $={}
A.lv.prototype={}
J.f2.prototype={
N(a,b){return a===b},
gC(a){return A.e5(a)},
q(a){return"Instance of '"+A.fh(a)+"'"},
ga1(a){return A.bw(A.lP(this))}}
J.f5.prototype={
q(a){return String(a)},
gC(a){return a?519018:218159},
ga1(a){return A.bw(t.y)},
$iM:1,
$iy:1}
J.dP.prototype={
N(a,b){return null==b},
q(a){return"null"},
gC(a){return 0},
$iM:1,
$ia4:1}
J.dQ.prototype={$iW:1}
J.bF.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.ff.prototype={}
J.bM.prototype={}
J.bf.prototype={
q(a){var s=a[$.oi()]
if(s==null)s=a[$.fY()]
if(s==null)return this.e0(a)
return"JavaScript function for "+J.bx(s)},
$ibb:1}
J.cR.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.cS.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.F.prototype={
bG(a,b){return new A.b6(a,A.V(a).h("@<1>").G(b).h("b6<1,2>"))},
v(a,b){A.V(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
fu(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.hP(b,null))
return a.splice(b,1)[0]},
dH(a,b,c){A.V(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.hP(b,null))
a.splice(b,0,c)},
fv(a,b){A.V(a).h("y(1)").a(b)
a.$flags&1&&A.i(a,16)
this.eJ(a,b,!0)},
eJ(a,b,c){var s,r,q,p,o
A.V(a).h("y(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.Z(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
aZ(a,b){var s=A.V(a)
return new A.al(a,s.h("y(1)").a(b),s.h("al<1>"))},
bL(a,b,c){var s=A.V(a)
return new A.ba(a,s.G(c).h("d<1>(2)").a(b),s.h("@<1>").G(c).h("ba<1,2>"))},
S(a,b){var s
A.V(a).h("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.e7(a,b)
return}for(s=J.O(b);s.l();)a.push(s.gn())},
e7(a,b){var s,r
t.gn.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.Z(a))
for(r=0;r<s;++r)a.push(b[r])},
bh(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a4(a,b){var s,r
A.V(a).h("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.Z(a))}},
aP(a,b,c){var s=A.V(a)
return new A.bi(a,s.G(c).h("1(2)").a(b),s.h("@<1>").G(c).h("bi<1,2>"))},
b2(a,b){var s,r=A.dS(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.D(a[s]))
return r.join(b)},
fl(a){return this.b2(a,"")},
al(a,b){return A.cZ(a,b,null,A.V(a).c)},
Y(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
c_(a,b){var s=a.length
if(b>s)throw A.e(A.ab(b,0,s,"start",null))
if(b===s)return A.b([],A.V(a))
return A.b(a.slice(b,s),A.V(a))},
gaG(a){if(a.length>0)return a[0]
throw A.e(A.ax())},
gaH(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.ax())},
gcI(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.ax())
throw A.e(A.p5())},
a6(a,b,c,d,e){var s,r,q,p
A.V(a).h("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bJ(b,c,a.length)
s=c-b
if(s===0)return
A.aj(e,"skipCount")
r=A.f(d)
r=A.dm(J.cG(d.a,e),r.c,r.y[1])
r=A.l(r,A.f(r).h("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.mp())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
af(a,b){var s,r
A.V(a).h("y(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.Z(a))}return!1},
ao(a,b){var s,r
A.V(a).h("y(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.Z(a))}return!0},
bt(a,b){var s,r,q,p,o,n=A.V(a)
n.h("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.qA()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.dV()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.db(b,2))
if(p>0)this.eK(a,p)},
aS(a){return this.bt(a,null)},
eK(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bl(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.A(a[s],b))return s}return-1},
M(a,b){var s
for(s=0;s<a.length;++s)if(J.A(a[s],b))return!0
return!1},
gH(a){return a.length===0},
q(a){return A.lu(a,"[","]")},
gp(a){return new J.bZ(a,a.length,A.V(a).h("bZ<1>"))},
gC(a){return A.e5(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.ab(b,0,null,"newLength",null))
if(b>a.length)A.V(a).c.a(null)
a.length=b},
i(a,b){if(!(b>=0&&b<a.length))throw A.e(A.fV(a,b))
return a[b]},
m(a,b,c){A.V(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.fV(a,b))
a[b]=c},
$iae:1,
$iu:1,
$id:1,
$ik:1}
J.f4.prototype={
fE(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fh(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.hu.prototype={}
J.bZ.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a1(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$ip:1}
J.c5.prototype={
aq(a,b){var s
A.aJ(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gbP(b)
if(this.gbP(a)===s)return 0
if(this.gbP(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbP(a){return a===0?1/a<0:a<0},
t(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aS(""+a+".toInt()"))},
ap(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.aS(""+a+".ceil()"))},
b1(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.aS(""+a+".floor()"))},
ah(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aS(""+a+".round()"))},
P(a,b,c){if(this.aq(b,c)>0)throw A.e(A.bU(b))
if(this.aq(a,b)<0)return b
if(this.aq(a,c)>0)return c
return a},
av(a,b){var s
if(b>20)throw A.e(A.ab(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gbP(a))return"-"+s
return s},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gC(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a5(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
cL(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.df(a,b)},
a8(a,b){return(a|0)===a?a/b|0:this.df(a,b)},
df(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aS("Result of truncating division is "+A.D(s)+": "+A.D(a)+" ~/ "+b))},
ab(a,b){if(b<0)throw A.e(A.bU(b))
return b>31?0:a<<b>>>0},
eQ(a,b){return b>31?0:a<<b>>>0},
bX(a,b){var s
if(b<0)throw A.e(A.bU(b))
if(a>0)s=this.bg(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
u(a,b){var s
if(a>0)s=this.bg(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aB(a,b){if(0>b)throw A.e(A.bU(b))
return this.bg(a,b)},
bg(a,b){return b>31?0:a>>>b},
ga1(a){return A.bw(t.q)},
$iaX:1,
$io:1,
$in:1}
J.dO.prototype={
gdu(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a8(q,4294967296)
s+=32}return s-Math.clz32(q)},
ga1(a){return A.bw(t.S)},
$iM:1,
$ic:1}
J.f6.prototype={
ga1(a){return A.bw(t.i)},
$iM:1}
J.bD.prototype={
cp(a,b){return new A.fM(b,a,0)},
f7(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.b8(a,r-s)},
dX(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cQ){s=b.e
s=!(s==null?b.e=b.ei():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.eo(a,b)}},
eo(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.m7(b,a),s=s.gp(s),r=0,q=1;s.l();){p=s.gn()
o=p.gbY()
n=p.gbJ()
q=n-o
if(q===0&&r===o)continue
B.c.v(m,this.aL(a,r,o))
r=n}if(r<a.length||q>0)B.c.v(m,this.b8(a,r))
return m},
aL(a,b,c){return a.substring(b,A.bJ(b,c,a.length))},
b8(a,b){return this.aL(a,b,null)},
dP(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.pa(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.pb(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aa(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.aG)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cE(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aa(c,s)+a},
dJ(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.e(A.ab(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
fm(a,b){return this.dJ(a,b,null)},
M(a,b){return A.rQ(a,b,0)},
aq(a,b){var s
A.am(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
q(a){return a},
gC(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga1(a){return A.bw(t.N)},
gk(a){return a.length},
i(a,b){if(b>=a.length)throw A.e(A.fV(a,b))
return a[b]},
$iae:1,
$iM:1,
$iaX:1,
$ihH:1,
$it:1}
A.d1.prototype={
v(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
t.L.a(b)
s=J.G(b)
r=s.gk(b)
if(r===0)return
q=i.a+r
p=i.b
o=p.length
if(o<q){n=q*2
if(n<1024)n=1024
else{m=n-1
m|=B.a.u(m,1)
m|=m>>>2
m|=m>>>4
m|=m>>>8
n=((m|m>>>16)>>>0)+1}l=new Uint8Array(n)
B.f.ak(l,0,o,p)
i.b=l
p=l}if(t.p.b(b))B.f.ak(p,i.a,q,b)
else for(k=0;k<r;++k){p=i.b
o=i.a+k
j=s.i(b,k)
p.$flags&2&&A.i(p)
if(!(o>=0&&o<p.length))return A.a(p,o)
p[o]=j}i.a=q},
bp(){var s,r=this
if(r.a===0)return $.dg()
s=J.di(B.f.gE(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dg()
return s},
gk(a){return this.a},
$ilt:1}
A.ec.prototype={
v(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.z(b))
B.c.v(this.b,s)
this.a=this.a+s.length},
bp(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dg()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.c.bh(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.a1)(s),++o,p=m){n=s[o]
m=p+n.length
B.f.ak(q,p,m,n)}l.a=0
B.c.bh(s)
return q},
gk(a){return this.a},
$ilt:1}
A.bO.prototype={
gp(a){return new A.dn(J.O(this.gaN()),A.f(this).h("dn<1,2>"))},
gk(a){return J.a6(this.gaN())},
gH(a){return J.mb(this.gaN())},
al(a,b){var s=A.f(this)
return A.dm(J.cG(this.gaN(),b),s.c,s.y[1])},
Y(a,b){return A.f(this).y[1].a(J.h0(this.gaN(),b))},
M(a,b){return J.m9(this.gaN(),b)},
q(a){return J.bx(this.gaN())}}
A.dn.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$ip:1}
A.c_.prototype={
gaN(){return this.a}}
A.ee.prototype={$iu:1}
A.ed.prototype={
i(a,b){return this.$ti.y[1].a(J.J(this.a,b))},
m(a,b,c){var s=this.$ti
J.dh(this.a,b,s.c.a(s.y[1].a(c)))},
a6(a,b,c,d,e){var s=this.$ti
J.oN(this.a,b,c,A.dm(s.h("d<2>").a(d),s.y[1],s.c),e)},
ak(a,b,c,d){return this.a6(0,b,c,d,0)},
$iu:1,
$ik:1}
A.b6.prototype={
bG(a,b){return new A.b6(this.a,this.$ti.h("@<1>").G(b).h("b6<1,2>"))},
gaN(){return this.a}}
A.c0.prototype={
cq(a,b,c){return new A.c0(this.a,this.$ti.h("@<1,2>").G(b).G(c).h("c0<1,2,3,4>"))},
F(a){return this.a.F(a)},
i(a,b){return this.$ti.h("4?").a(this.a.i(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
a4(a,b){this.a.a4(0,new A.h7(this,this.$ti.h("~(3,4)").a(b)))},
ga0(){var s=this.$ti
return A.dm(this.a.ga0(),s.c,s.y[2])},
gaw(){var s=this.$ti
return A.dm(this.a.gaw(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
gaF(){var s=this.a.gaF(),r=this.$ti.h("K<3,4>"),q=A.f(s)
return A.hB(s,q.G(r).h("1(d.E)").a(new A.h6(this)),q.h("d.E"),r)}}
A.h7.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.h6.prototype={
$1(a){var s=this.a.$ti
s.h("K<1,2>").a(a)
return new A.K(s.y[2].a(a.a),s.y[3].a(a.b),s.h("K<3,4>"))},
$S(){return this.a.$ti.h("K<3,4>(K<1,2>)")}}
A.bE.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.a9.prototype={
gk(a){return this.a.length},
i(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.hR.prototype={}
A.u.prototype={}
A.a3.prototype={
gp(a){var s=this
return new A.c8(s,s.gk(s),A.f(s).h("c8<a3.E>"))},
gH(a){return this.gk(this)===0},
M(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.A(r.Y(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.Z(r))}return!1},
ao(a,b){var s,r,q=this
A.f(q).h("y(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.Y(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.Z(q))}return!0},
af(a,b){var s,r,q=this
A.f(q).h("y(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.Y(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.Z(q))}return!1},
b2(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.D(p.Y(0,0))
if(o!==p.gk(p))throw A.e(A.Z(p))
for(r=s,q=1;q<o;++q){r=r+b+A.D(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.Z(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.D(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.Z(p))}return r.charCodeAt(0)==0?r:r}},
aZ(a,b){return this.e_(0,A.f(this).h("y(a3.E)").a(b))},
aP(a,b,c){var s=A.f(this)
return new A.bi(this,s.G(c).h("1(a3.E)").a(b),s.h("@<a3.E>").G(c).h("bi<1,2>"))},
bo(a,b){var s,r,q,p=this
A.f(p).h("a3.E(a3.E,a3.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.ax())
r=p.Y(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.Y(0,q))
if(s!==p.gk(p))throw A.e(A.Z(p))}return r},
al(a,b){return A.cZ(this,b,null,A.f(this).h("a3.E"))},
au(a,b){var s=A.l(this,A.f(this).h("a3.E"))
return s},
aX(a){return this.au(0,!0)}}
A.bn.prototype={
cM(a,b,c,d){var s,r=this.b
A.aj(r,"start")
s=this.c
if(s!=null){A.aj(s,"end")
if(r>s)throw A.e(A.ab(r,0,s,"start",null))}},
gep(){var s=J.a6(this.a),r=this.c
if(r==null||r>s)return s
return r},
geR(){var s=J.a6(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.a6(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
Y(a,b){var s=this,r=s.geR()+b
if(b<0||r>=s.gep())throw A.e(A.f0(b,s.gk(0),s,null,"index"))
return J.h0(s.a,r)},
al(a,b){var s,r,q=this
A.aj(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.b9(q.$ti.h("b9<1>"))
return A.cZ(q.a,s,r,q.$ti.c)},
fz(a,b){var s,r,q,p=this
A.aj(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.cZ(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.cZ(p.a,r,q,p.$ti.c)}},
au(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.G(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.ht(0,n):J.mq(0,n)}r=A.dS(s,m.Y(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.c.m(r,q,m.Y(n,o+q))
if(m.gk(n)<l)throw A.e(A.Z(p))}return r},
aX(a){return this.au(0,!0)}}
A.c8.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.G(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.Z(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.Y(q,s);++r.c
return!0},
$ip:1}
A.bh.prototype={
gp(a){var s=this.a
return new A.c9(s.gp(s),this.b,A.f(this).h("c9<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
Y(a,b){var s=this.a
return this.b.$1(s.Y(s,b))}}
A.c1.prototype={$iu:1}
A.c9.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$ip:1}
A.bi.prototype={
gk(a){return J.a6(this.a)},
Y(a,b){return this.b.$1(J.h0(this.a,b))}}
A.al.prototype={
gp(a){return new A.cu(J.O(this.a),this.b,this.$ti.h("cu<1>"))},
aP(a,b,c){var s=this.$ti
return new A.bh(this,s.G(c).h("1(2)").a(b),s.h("@<1>").G(c).h("bh<1,2>"))}}
A.cu.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$ip:1}
A.ba.prototype={
gp(a){return new A.dG(J.O(this.a),this.b,B.a8,this.$ti.h("dG<1,2>"))}}
A.dG.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.O(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$ip:1}
A.bl.prototype={
al(a,b){A.dk(b,"count",t.S)
A.aj(b,"count")
return new A.bl(this.a,this.b+b,A.f(this).h("bl<1>"))},
gp(a){var s=this.a
return new A.e7(s.gp(s),this.b,A.f(this).h("e7<1>"))}}
A.cM.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
al(a,b){A.dk(b,"count",t.S)
A.aj(b,"count")
return new A.cM(this.a,this.b+b,this.$ti)},
$iu:1}
A.e7.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$ip:1}
A.b9.prototype={
gp(a){return B.a8},
gH(a){return!0},
gk(a){return 0},
Y(a,b){throw A.e(A.ab(b,0,0,"index",null))},
M(a,b){return!1},
ao(a,b){this.$ti.h("y(1)").a(b)
return!0},
af(a,b){this.$ti.h("y(1)").a(b)
return!1},
aZ(a,b){this.$ti.h("y(1)").a(b)
return this},
aP(a,b,c){this.$ti.G(c).h("1(2)").a(b)
return new A.b9(c.h("b9<0>"))},
al(a,b){A.aj(b,"count")
return this},
au(a,b){var s=J.ht(0,this.$ti.c)
return s},
aX(a){return this.au(0,!0)}}
A.dE.prototype={
l(){return!1},
gn(){throw A.e(A.ax())},
$ip:1}
A.c4.prototype={
gk(a){return J.a6(this.a)},
gH(a){return J.mb(this.a)},
Y(a,b){return new A.Q(b+this.b,J.h0(this.a,b))},
M(a,b){var s,r,q,p=null,o=null,n=!1
if(t.ei.b(b)){s=b.a
if(A.cD(s)){A.j(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.bZ()
n=J.cG(this.a,p-this.b)
q=n.gp(n)
return q.l()&&J.A(q.gn(),o)}return!1},
al(a,b){A.dk(b,"count",t.S)
A.aj(b,"count")
return new A.c4(J.cG(this.a,b),b+this.b,A.f(this).h("c4<1>"))},
gp(a){return new A.aD(J.O(this.a),this.b,A.f(this).h("aD<1>"))}}
A.cL.prototype={
M(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.ei.b(b)){s=b.a
if(A.cD(s)){A.j(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.bZ()
q=o-this.b
m=this.a
p=J.G(m)
return q<p.gk(m)&&J.A(p.Y(m,q),n)}return!1},
al(a,b){A.dk(b,"count",t.S)
A.aj(b,"count")
return new A.cL(J.cG(this.a,b),this.b+b,this.$ti)},
$iu:1}
A.aD.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.Q(this.b+s,this.a.gn()):A.v(A.ax())},
$ip:1}
A.au.prototype={}
A.bN.prototype={
m(a,b,c){A.f(this).h("bN.E").a(c)
throw A.e(A.aS("Cannot modify an unmodifiable list"))},
a6(a,b,c,d,e){A.f(this).h("d<bN.E>").a(d)
throw A.e(A.aS("Cannot modify an unmodifiable list"))},
ak(a,b,c,d){return this.a6(0,b,c,d,0)}}
A.d0.prototype={}
A.ex.prototype={}
A.Q.prototype={$r:"+(1,2)",$s:1}
A.ep.prototype={$r:"+dictionary,jpeg(1,2)",$s:2}
A.cA.prototype={$r:"+dots,jpeg(1,2)",$s:3}
A.d5.prototype={$r:"+height,width(1,2)",$s:4}
A.cB.prototype={$r:"+(1,2,3)",$s:5}
A.cJ.prototype={
cq(a,b,c){var s=A.f(this)
return A.mA(this,s.c,s.y[1],b,c)},
gH(a){return this.gk(this)===0},
q(a){return A.lz(this)},
m(a,b,c){var s=A.f(this)
s.c.a(b)
s.y[1].a(c)
A.oX()},
gaF(){return new A.bR(this.f8(),A.f(this).h("bR<K<1,2>>"))},
f8(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaF(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga0(),o=o.gp(o),n=A.f(s),m=n.y[1],n=n.h("K<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.i(0,l)
r=4
return a.b=new A.K(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
dM(a,b,c,d){var s=A.C(c,d)
this.a4(0,new A.hd(this,A.f(this).G(c).G(d).h("K<1,2>(3,4)").a(b),s))
return s},
$iL:1}
A.hd.prototype={
$2(a,b){var s=A.f(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.f(this.a).h("~(1,2)")}}
A.aY.prototype={
gk(a){return this.b.length},
gd2(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
F(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.F(b))return null
return this.b[this.a[b]]},
a4(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gd2()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga0(){return new A.cx(this.gd2(),this.$ti.h("cx<1>"))},
gaw(){return new A.cx(this.b,this.$ti.h("cx<2>"))}}
A.cx.prototype={
gk(a){return this.a.length},
gH(a){return 0===this.a.length},
gp(a){var s=this.a
return new A.br(s,s.length,this.$ti.h("br<1>"))}}
A.br.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$ip:1}
A.bc.prototype={
aM(){var s=this,r=s.$map
if(r==null){r=new A.c6(s.$ti.h("c6<1,2>"))
A.o3(s.a,r)
s.$map=r}return r},
F(a){return this.aM().F(a)},
i(a,b){return this.aM().i(0,b)},
a4(a,b){this.$ti.h("~(1,2)").a(b)
this.aM().a4(0,b)},
ga0(){var s=this.aM()
return new A.af(s,A.f(s).h("af<1>"))},
gaw(){var s=this.aM()
return new A.bg(s,A.f(s).h("bg<2>"))},
gk(a){return this.aM().a}}
A.cK.prototype={
v(a,b){A.f(this).c.a(b)
A.oY()}}
A.b7.prototype={
gk(a){return this.b},
gH(a){return this.b===0},
gp(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.br(s,s.length,r.$ti.h("br<1>"))},
M(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bd.prototype={
gk(a){return this.a.length},
gH(a){return this.a.length===0},
gp(a){var s=this.a
return new A.br(s,s.length,this.$ti.h("br<1>"))},
aM(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.c6(o.$ti.h("c6<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.a1)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
M(a,b){return this.aM().F(b)}}
A.f1.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.cP&&this.a.N(0,b.a)&&A.lW(this)===A.lW(b)},
gC(a){return A.hE(this.a,A.lW(this),B.w,B.w)},
q(a){var s=B.c.b2([A.bw(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+s+">")}}
A.cP.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.rE(A.ku(this.a),this.$ti)}}
A.e6.prototype={}
A.hV.prototype={
ar(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.e2.prototype={
q(a){return"Null check operator used on a null value"}}
A.f8.prototype={
q(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ft.prototype={
q(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.hD.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dF.prototype={}
A.er.prototype={
q(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibL:1}
A.at.prototype={
q(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.og(r==null?"unknown":r)+"'"},
$ibb:1,
gfH(){return this},
$C:"$1",
$R:1,
$D:null}
A.eH.prototype={$C:"$0",$R:0}
A.eI.prototype={$C:"$2",$R:2}
A.fr.prototype={}
A.fp.prototype={
q(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.og(s)+"'"}}
A.cI.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cI))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.fX(this.a)^A.e5(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fh(this.a)+"'")}}
A.fm.prototype={
q(a){return"RuntimeError: "+this.a}}
A.aO.prototype={
gk(a){return this.a},
gH(a){return this.a===0},
ga0(){return new A.af(this,A.f(this).h("af<1>"))},
gaw(){return new A.bg(this,A.f(this).h("bg<2>"))},
gaF(){return new A.aF(this,A.f(this).h("aF<1,2>"))},
F(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.ff(a)},
ff(a){var s=this.d
if(s==null)return!1
return this.bm(this.cO(s,a),a)>=0},
S(a,b){A.f(this).h("L<1,2>").a(b).a4(0,new A.hw(this))},
i(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.fg(b)},
fg(a){var s,r,q=this.d
if(q==null)return null
s=this.cO(q,a)
r=this.bm(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.f(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.cN(s==null?q.b=q.cc():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.cN(r==null?q.c=q.cc():r,b,c)}else q.fi(b,c)},
fi(a,b){var s,r,q,p,o=this,n=A.f(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.cc()
r=o.bO(a)
q=s[r]
if(q==null)s[r]=[o.cd(a,b)]
else{p=o.bm(q,a)
if(p>=0)q[p].b=b
else q.push(o.cd(a,b))}},
aQ(a,b){var s=this
if(typeof b=="string")return s.da(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.da(s.c,b)
else return s.fh(b)},
fh(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bO(a)
r=n[s]
q=o.bm(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.di(p)
if(r.length===0)delete n[s]
return p.b},
a4(a,b){var s,r,q=this
A.f(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.Z(q))
s=s.c}},
cN(a,b,c){var s,r=A.f(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.cd(b,c)
else s.b=c},
da(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.di(s)
delete a[b]
return s.b},
d3(){this.r=this.r+1&1073741823},
cd(a,b){var s=this,r=A.f(s),q=new A.hx(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.d3()
return q},
di(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.d3()},
bO(a){return J.aA(a)&1073741823},
cO(a,b){return a[this.bO(b)]},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.A(a[r].a,b))return r
return-1},
q(a){return A.lz(this)},
cc(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ilx:1}
A.hw.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.f(this.a).h("~(1,2)")}}
A.hx.prototype={}
A.af.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.I(s,s.r,s.e,this.$ti.h("I<1>"))},
M(a,b){return this.a.F(b)}}
A.I.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.Z(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$ip:1}
A.bg.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.ag(s,s.r,s.e,this.$ti.h("ag<1>"))}}
A.ag.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.Z(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$ip:1}
A.aF.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.dR(s,s.r,s.e,this.$ti.h("dR<1,2>"))}}
A.dR.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.Z(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.K(s.a,s.b,r.$ti.h("K<1,2>"))
r.c=s.c
return!0}},
$ip:1}
A.c6.prototype={
bO(a){return A.rk(a)&1073741823},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.A(a[r].a,b))return r
return-1}}
A.kS.prototype={
$1(a){return this.a(a)},
$S:44}
A.kT.prototype={
$2(a,b){return this.a(a,b)},
$S:84}
A.kU.prototype={
$1(a){return this.a(A.am(a))},
$S:45}
A.aI.prototype={
q(a){return this.dh(!1)},
dh(a){var s,r,q,p,o,n=this.ev(),m=this.c9(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.n_(o):l+A.D(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
ev(){var s,r=this.$s
while($.iM.length<=r)B.c.v($.iM,null)
s=$.iM[r]
if(s==null){s=this.eh()
B.c.m($.iM,r,s)}return s},
eh(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.hs(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.c.m(j,q,r[s])}}j=A.pe(j,!1,k)
j.$flags=3
return j}}
A.bs.prototype={
c9(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.bs&&this.$s===b.$s&&J.A(this.a,b.a)&&J.A(this.b,b.b)},
gC(a){return A.hE(this.$s,this.a,this.b,B.w)}}
A.d4.prototype={
c9(){return[this.a,this.b,this.c]},
N(a,b){var s=this
if(b==null)return!1
return b instanceof A.d4&&s.$s===b.$s&&J.A(s.a,b.a)&&J.A(s.b,b.b)&&J.A(s.c,b.c)},
gC(a){var s=this
return A.hE(s.$s,s.a,s.b,s.c)}}
A.cQ.prototype={
q(a){return"RegExp/"+this.a+"/"+this.b.flags},
gd4(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.ms(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
ei(){var s,r=this.a
if(!B.j.M(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cv(a){var s=this.b.exec(a)
if(s==null)return null
return new A.ek(s)},
cp(a,b){return new A.fw(this,b,0)},
es(a,b){var s,r=this.gd4()
if(r==null)r=A.ey(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.ek(s)},
$ihH:1,
$ipu:1}
A.ek.prototype={
gbY(){return this.b.index},
gbJ(){var s=this.b
return s.index+s[0].length},
i(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$icT:1,
$icr:1}
A.fw.prototype={
gp(a){return new A.fx(this.a,this.b,this.c)}}
A.fx.prototype={
gn(){var s=this.d
return s==null?t.cz.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.es(l,s)
if(p!=null){m.d=p
o=p.gbJ()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.a(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.a(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$ip:1}
A.fq.prototype={
gbJ(){return this.a+this.c.length},
i(a,b){if(b!==0)throw A.e(A.hP(b,null))
return this.c},
$icT:1,
gbY(){return this.a}}
A.fM.prototype={
gp(a){return new A.fN(this.a,this.b,this.c)}}
A.fN.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fq(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$ip:1}
A.im.prototype={
eG(){var s=this.b
if(s===this)throw A.e(A.mu(""))
return s}}
A.bG.prototype={
ga1(a){return B.bI},
bF(a,b,c){A.bu(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dt(a){return this.bF(a,0,null)},
dr(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
bE(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
ds(a){return this.bE(a,0,null)},
bD(a,b,c){A.bu(a,b,c)
c=B.a.a8(a.byteLength-b,4)
return new Float32Array(a,b,c)},
dq(a){return this.bD(a,0,null)},
bC(a,b,c){var s
A.bu(a,b,c)
s=new DataView(a,b)
return s},
dm(a){return this.bC(a,0,null)},
$iM:1,
$ibG:1,
$idl:1}
A.cU.prototype={$icU:1}
A.dZ.prototype={
gE(a){if(((a.$flags|0)&2)!==0)return new A.fS(a.buffer)
else return a.buffer},
eC(a,b,c,d){var s=A.ab(b,0,c,d,null)
throw A.e(s)},
cU(a,b,c,d){if(b>>>0!==b||b>c)this.eC(a,b,c,d)}}
A.fS.prototype={
bF(a,b,c){var s=A.mC(this.a,b,c)
s.$flags=3
return s},
dt(a){return this.bF(0,0,null)},
dr(a,b,c){var s=A.pl(this.a,b,c)
s.$flags=3
return s},
bE(a,b,c){var s=A.pm(this.a,b,c)
s.$flags=3
return s},
ds(a){return this.bE(0,0,null)},
bD(a,b,c){var s=A.pj(this.a,b,c)
s.$flags=3
return s},
dq(a){return this.bD(0,0,null)},
bC(a,b,c){var s=A.ph(this.a,b,c)
s.$flags=3
return s},
dm(a){return this.bC(0,0,null)},
$idl:1}
A.dT.prototype={
ga1(a){return B.bJ},
$iM:1,
$ils:1}
A.ai.prototype={
gk(a){return a.length},
dd(a,b,c,d,e){var s,r,q=a.length
this.cU(a,b,q,"start")
this.cU(a,c,q,"end")
if(b>c)throw A.e(A.ab(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.aw(e,null))
r=d.length
if(r-e<s)throw A.e(A.P("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iae:1,
$iaE:1}
A.bH.prototype={
i(a,b){A.bt(b,a,a.length)
return a[b]},
m(a,b,c){A.X(c)
a.$flags&2&&A.i(a)
A.bt(b,a,a.length)
a[b]=c},
a6(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.i(a,5)
if(t.d4.b(d)){this.dd(a,b,c,d,e)
return}this.cK(a,b,c,d,e)},
ak(a,b,c,d){return this.a6(a,b,c,d,0)},
$iu:1,
$id:1,
$ik:1}
A.aG.prototype={
m(a,b,c){A.j(c)
a.$flags&2&&A.i(a)
A.bt(b,a,a.length)
a[b]=c},
a6(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.eB.b(d)){this.dd(a,b,c,d,e)
return}this.cK(a,b,c,d,e)},
ak(a,b,c,d){return this.a6(a,b,c,d,0)},
$iu:1,
$id:1,
$ik:1}
A.dU.prototype={
ga1(a){return B.bK},
$iM:1,
$ihh:1}
A.dV.prototype={
ga1(a){return B.bL},
$iM:1,
$ihi:1}
A.dW.prototype={
ga1(a){return B.bM},
i(a,b){A.bt(b,a,a.length)
return a[b]},
$iM:1,
$ihp:1}
A.dX.prototype={
ga1(a){return B.bN},
i(a,b){A.bt(b,a,a.length)
return a[b]},
$iM:1,
$ihq:1}
A.dY.prototype={
ga1(a){return B.bO},
i(a,b){A.bt(b,a,a.length)
return a[b]},
$iM:1,
$ihr:1}
A.e_.prototype={
ga1(a){return B.bQ},
i(a,b){A.bt(b,a,a.length)
return a[b]},
$iM:1,
$ihX:1}
A.e0.prototype={
ga1(a){return B.bR},
i(a,b){A.bt(b,a,a.length)
return a[b]},
$iM:1,
$id_:1}
A.e1.prototype={
ga1(a){return B.bS},
gk(a){return a.length},
i(a,b){A.bt(b,a,a.length)
return a[b]},
$iM:1,
$ihY:1}
A.ca.prototype={
ga1(a){return B.bT},
gk(a){return a.length},
i(a,b){A.bt(b,a,a.length)
return a[b]},
cJ(a,b,c){return new Uint8Array(a.subarray(b,A.lK(b,c,a.length)))},
c_(a,b){return this.cJ(a,b,null)},
$iM:1,
$ica:1,
$iN:1}
A.el.prototype={}
A.em.prototype={}
A.en.prototype={}
A.eo.prototype={}
A.aZ.prototype={
h(a){return A.ev(v.typeUniverse,this,a)},
G(a){return A.nm(v.typeUniverse,this,a)}}
A.fC.prototype={}
A.fP.prototype={
q(a){return A.av(this.a,null)}}
A.fB.prototype={
q(a){return this.a}}
A.d6.prototype={$ibp:1}
A.ij.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:35}
A.ii.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:43}
A.ik.prototype={
$0(){this.a.$0()},
$S:23}
A.il.prototype={
$0(){this.a.$0()},
$S:23}
A.iO.prototype={
e5(a,b){if(self.setTimeout!=null)self.setTimeout(A.db(new A.iP(this,b),0),a)
else throw A.e(A.aS("`setTimeout()` not found."))}}
A.iP.prototype={
$0(){this.b.$0()},
$S:2}
A.fy.prototype={
cr(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.cS(a)
else{s=r.a
if(q.h("c2<1>").b(a))s.cT(a)
else s.cV(a)}},
cs(a,b){var s
if(b==null)b=A.h5(a)
s=this.a
if(this.b)s.c4(new A.aN(a,b))
else s.c2(new A.aN(a,b))}}
A.jk.prototype={
$1(a){return this.a.$2(0,a)},
$S:12}
A.jl.prototype={
$2(a,b){this.a.$2(1,new A.dF(a,t.l.a(b)))},
$S:52}
A.ko.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:59}
A.cC.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
eL(a,b){var s,r,q
a=A.j(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
l(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.l()){o.b=s.gn()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.eL(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.ng
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.ng
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.P("sync*"))}return!1},
dl(a){var s,r,q=this
if(a instanceof A.bR){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.c.v(r,q.a)
q.a=s
return 2}else{q.d=J.O(a)
return 2}},
$ip:1}
A.bR.prototype={
gp(a){return new A.cC(this.a(),this.$ti.h("cC<1>"))}}
A.aN.prototype={
q(a){return A.D(this.a)},
$iU:1,
gb6(){return this.b}}
A.fA.prototype={
cs(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.P("Future already completed"))
s.c2(A.qz(a,b))},
dA(a){return this.cs(a,null)}}
A.eb.prototype={
cr(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.P("Future already completed"))
s.cS(r.h("1/").a(a))}}
A.cv.prototype={
fq(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ck(s,t.bO.a(this.d),a.a,t.y,t.K)},
fc(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.V.b(q))p=l.eM(l,q,m,a.b,o,n,t.l)
else p=l.ck(l,t.B.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.bV.b(A.bY(s))){if((r.c&1)!==0)throw A.e(A.aw("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aw("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ac.prototype={
dO(a,b,c){var s,r,q,p=this.$ti
p.G(c).h("1/(2)").a(a)
s=$.a_
if(s===B.H){if(b!=null&&!t.V.b(b)&&!t.B.b(b))throw A.e(A.cH(b,"onError",u.c))}else{r=p.c
a=s.d9(s,c.h("@<0/>").G(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.qV(b,s)}q=new A.ac(s,c.h("ac<0>"))
r=b==null?1:3
this.c1(new A.cv(q,r,a,b,p.h("@<1>").G(c).h("cv<1,2>")))
return q},
dg(a,b,c){var s,r=this.$ti
r.G(c).h("1/(2)").a(a)
s=new A.ac($.a_,c.h("ac<0>"))
this.c1(new A.cv(s,19,a,b,r.h("@<1>").G(c).h("cv<1,2>")))
return s},
eP(a){this.a=this.a&1|16
this.c=a},
bw(a){this.a=a.a&30|this.a&1
this.c=a.c},
c1(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.c1(a)
return}r.bw(s)}q=r.b
q.bf(q,new A.iq(r,a))}},
d6(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.d6(a)
return}m.bw(n)}l.a=m.bA(a)
s=m.b
s.bf(s,new A.iu(l,m))}},
bz(){var s=t.F.a(this.c)
this.c=null
return this.bA(s)},
bA(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
cV(a){var s,r=this
r.$ti.c.a(a)
s=r.bz()
r.a=8
r.c=a
A.d2(r,s)},
eg(a){var s=this.bz()
this.bw(a)
A.d2(this,s)},
c4(a){var s=this.bz()
this.eP(a)
A.d2(this,s)},
cS(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("c2<1>").b(a)){this.cT(a)
return}this.e8(a)},
e8(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bf(s,new A.is(r,a))},
cT(a){A.lD(this.$ti.h("c2<1>").a(a),this,!1)
return},
c2(a){var s
this.a^=2
s=this.b
s.bf(s,new A.ir(this,a))},
$ic2:1}
A.iq.prototype={
$0(){A.d2(this.a,this.b)},
$S:2}
A.iu.prototype={
$0(){A.d2(this.b,this.a.a)},
$S:2}
A.it.prototype={
$0(){A.lD(this.a.a,this.b,!0)},
$S:2}
A.is.prototype={
$0(){this.a.cV(this.b)},
$S:2}
A.ir.prototype={
$0(){this.a.c4(this.b)},
$S:2}
A.ix.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dc(p,t.fO.a(q.d),t.z)}catch(o){s=A.bY(o)
r=A.dd(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.h5(q)
n=k.a
n.c=new A.aN(q,p)
q=n}q.b=!0
return}if(j instanceof A.ac&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.ac){m=k.b.a
l=new A.ac(m.b,m.$ti)
j.dO(new A.iy(l,m),new A.iz(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:2}
A.iy.prototype={
$1(a){this.a.eg(this.b)},
$S:35}
A.iz.prototype={
$2(a,b){A.ey(a)
t.l.a(b)
this.a.c4(new A.aN(a,b))},
$S:77}
A.iw.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ck(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.bY(k)
r=A.dd(k)
q=s
p=r
if(p==null)p=A.h5(q)
o=this.a
o.c=new A.aN(q,p)
o.b=!0}},
$S:2}
A.iv.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.fq(s)&&p.a.e!=null){p.c=p.a.fc(s)
p.b=!1}}catch(o){r=A.bY(o)
q=A.dd(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.h5(p)
m=l.b
m.c=new A.aN(p,n)
p=m}p.b=!0}},
$S:2}
A.fz.prototype={}
A.fL.prototype={}
A.i2.prototype={
f_(a,b){return new A.i3(this,this.eI(this,b.h("0()").a(a),b),b)},
i(a,b){var s,r
while(!1){s=null.gfO(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
d1(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.qY(b,c)
return}r=s.gcF()
q=r.gfL()
p=$.a_
try{$.a_=q
s.fb(r,r.gce(),a,b,c)
$.a_=p}catch(m){o=A.bY(m)
n=A.dd(m)
$.a_=p
l=b===o?c:n
q.d1(r,o,l)}},
dc(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.a_
if(r===a)return b.$0()
s=r
$.a_=a
try{r=b.$0()
return r}finally{$.a_=s}q=null.gcF()
return null.fM(q,q.gce(),a,b)},
ck(a,b,c,d,e){var s,r,q
d.h("@<0>").G(e).h("1(2)").a(b)
e.a(c)
r=$.a_
if(r===a)return b.$1(c)
s=r
$.a_=a
try{r=b.$1(c)
return r}finally{$.a_=s}q=null.gcF()
return null.fb(q,q.gce(),a,b,c)},
eM(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").G(f).G(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.a_
if(r===a)return b.$2(c,d)
s=r
$.a_=a
try{r=b.$2(c,d)
return r}finally{$.a_=s}q=null.gcF()
return null.fN(q,q.gce(),a,b,c,d)},
eI(a,b,c){c.h("0()").a(b)
return b},
d9(a,b,c,d){c.h("@<0>").G(d).h("1(2)").a(b)
return b},
d8(a,b,c,d,e){c.h("@<0>").G(d).G(e).h("1(2,3)").a(b)
return b},
eq(a,b,c){return null},
bf(a,b){A.qZ(a,t.M.a(b))
return}}
A.i3.prototype={
$0(){var s=this.a
return s.dc(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.k6.prototype={
$0(){A.p2(this.a,this.b)},
$S:2}
A.eg.prototype={
gk(a){return this.a},
gH(a){return this.a===0},
ga0(){return new A.cw(this,this.$ti.h("cw<1>"))},
gaw(){var s=this.$ti
return A.hB(new A.cw(this,s.h("cw<1>")),new A.iA(this),s.c,s.y[1])},
F(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.ek(a)},
ek(a){var s=this.d
if(s==null)return!1
return this.b_(this.d0(s,a),a)>=0},
i(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.nb(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.nb(q,b)
return r}else return this.ex(b)},
ex(a){var s,r,q=this.d
if(q==null)return null
s=this.d0(q,a)
r=this.b_(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.cR(s==null?m.b=A.lE():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.cR(r==null?m.c=A.lE():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.lE()
p=A.fX(b)&1073741823
o=q[p]
if(o==null){A.lF(q,p,[b,c]);++m.a
m.e=null}else{n=m.b_(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
a4(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.h("~(1,2)").a(b)
s=m.cX()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.i(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.Z(m))}},
cX(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.dS(i.a,null,!1,t.z)
s=i.b
r=0
if(s!=null){q=Object.getOwnPropertyNames(s)
p=q.length
for(o=0;o<p;++o){h[r]=q[o];++r}}n=i.c
if(n!=null){q=Object.getOwnPropertyNames(n)
p=q.length
for(o=0;o<p;++o){h[r]=+q[o];++r}}m=i.d
if(m!=null){q=Object.getOwnPropertyNames(m)
p=q.length
for(o=0;o<p;++o){l=m[q[o]]
k=l.length
for(j=0;j<k;j+=2){h[r]=l[j];++r}}}return i.e=h},
cR(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.lF(a,b,c)},
d0(a,b){return a[A.fX(b)&1073741823]}}
A.iA.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.i(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.h("2(1)")}}
A.d3.prototype={
b_(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.cw.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.eh(s,s.cX(),this.$ti.h("eh<1>"))},
M(a,b){return this.a.F(b)}}
A.eh.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.Z(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$ip:1}
A.aT.prototype={
eE(){return new A.aT(A.f(this).h("aT<1>"))},
gp(a){var s=this,r=new A.cy(s,s.r,A.f(s).h("cy<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gH(a){return this.a===0},
M(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.ej(b)},
ej(a){var s=this.d
if(s==null)return!1
return this.b_(s[this.cW(a)],a)>=0},
v(a,b){var s,r,q=this
A.f(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cQ(s==null?q.b=A.lG():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cQ(r==null?q.c=A.lG():r,b)}else return q.e6(b)},
e6(a){var s,r,q,p=this
A.f(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.lG()
r=p.cW(a)
q=s[r]
if(q==null)s[r]=[p.c3(a)]
else{if(p.b_(q,a)>=0)return!1
q.push(p.c3(a))}return!0},
cQ(a,b){A.f(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.c3(b)
return!0},
ed(){this.r=this.r+1&1073741823},
c3(a){var s,r=this,q=new A.fD(A.f(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.ed()
return q},
cW(a){return J.aA(a)&1073741823},
b_(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.A(a[r].a,b))return r
return-1},
$imx:1}
A.fD.prototype={}
A.cy.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.Z(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$ip:1}
A.x.prototype={
gp(a){return new A.c8(a,this.gk(a),A.ad(a).h("c8<x.E>"))},
Y(a,b){return this.i(a,b)},
gH(a){return this.gk(a)===0},
M(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.A(this.i(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.Z(a))}return!1},
af(a,b){var s,r
A.ad(a).h("y(x.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.i(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.Z(a))}return!1},
aZ(a,b){var s=A.ad(a)
return new A.al(a,s.h("y(x.E)").a(b),s.h("al<x.E>"))},
aP(a,b,c){var s=A.ad(a)
return new A.bi(a,s.G(c).h("1(x.E)").a(b),s.h("@<x.E>").G(c).h("bi<1,2>"))},
bL(a,b,c){var s=A.ad(a)
return new A.ba(a,s.G(c).h("d<1>(x.E)").a(b),s.h("@<x.E>").G(c).h("ba<1,2>"))},
al(a,b){return A.cZ(a,b,null,A.ad(a).h("x.E"))},
au(a,b){var s,r,q,p,o=this
if(o.gH(a)){s=J.ht(0,A.ad(a).h("x.E"))
return s}r=o.i(a,0)
q=A.dS(o.gk(a),r,!0,A.ad(a).h("x.E"))
for(p=1;p<o.gk(a);++p)B.c.m(q,p,o.i(a,p))
return q},
aX(a){return this.au(a,!0)},
bG(a,b){return new A.b6(a,A.ad(a).h("@<x.E>").G(b).h("b6<1,2>"))},
bj(a,b,c,d){var s,r,q=A.ad(a)
q.h("x.E?").a(d)
s=d==null?q.h("x.E").a(d):d
A.bJ(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
a6(a,b,c,d,e){var s,r,q,p,o
A.ad(a).h("d<x.E>").a(d)
A.bJ(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aj(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.cG(d,e).au(0,!1)
r=0}p=J.G(q)
if(r+s>p.gk(q))throw A.e(A.mp())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.i(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.i(q,r+o))},
ak(a,b,c,d){return this.a6(a,b,c,d,0)},
dG(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.A(this.i(a,s),b))return s
return-1},
bl(a,b){return this.dG(a,b,0)},
b3(a,b,c){A.ad(a).h("d<x.E>").a(c)
this.ak(a,b,b+c.length,c)},
q(a){return A.lu(a,"[","]")},
$iu:1,
$id:1,
$ik:1}
A.E.prototype={
cq(a,b,c){var s=A.f(this)
return A.mA(this,s.h("E.K"),s.h("E.V"),b,c)},
a4(a,b){var s,r,q,p=A.f(this)
p.h("~(E.K,E.V)").a(b)
for(s=this.ga0(),s=s.gp(s),p=p.h("E.V");s.l();){r=s.gn()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
fF(a,b,c){var s,r=this,q=A.f(r)
q.h("E.K").a(a)
q.h("E.V(E.V)").a(b)
q.h("E.V()?").a(c)
if(r.F(a)){s=r.i(0,a)
q=b.$1(s==null?q.h("E.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.cH(a,"key","Key not in map."))},
gaF(){var s=this.ga0(),r=A.f(this).h("K<E.K,E.V>"),q=A.f(s)
return A.hB(s,q.G(r).h("1(d.E)").a(new A.hz(this)),q.h("d.E"),r)},
dM(a,b,c,d){var s,r,q,p,o,n=A.f(this)
n.G(c).G(d).h("K<1,2>(E.K,E.V)").a(b)
s=A.C(c,d)
for(r=this.ga0(),r=r.gp(r),n=n.h("E.V");r.l();){q=r.gn()
p=this.i(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
F(a){return this.ga0().M(0,a)},
gk(a){var s=this.ga0()
return s.gk(s)},
gH(a){var s=this.ga0()
return s.gH(s)},
gaw(){return new A.ei(this,A.f(this).h("ei<E.K,E.V>"))},
q(a){return A.lz(this)},
$iL:1}
A.hz.prototype={
$1(a){var s=this.a,r=A.f(s)
r.h("E.K").a(a)
s=s.i(0,a)
if(s==null)s=r.h("E.V").a(s)
return new A.K(a,s,r.h("K<E.K,E.V>"))},
$S(){return A.f(this.a).h("K<E.K,E.V>(E.K)")}}
A.hA.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.D(a)
r.a=(r.a+=s)+": "
s=A.D(b)
r.a+=s},
$S:36}
A.ei.prototype={
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
gp(a){var s=this.a,r=s.ga0()
return new A.ej(r.gp(r),s,this.$ti.h("ej<1,2>"))}}
A.ej.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.i(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$ip:1}
A.bk.prototype={
gH(a){return this.gk(this)===0},
S(a,b){var s
for(s=J.O(A.f(this).h("d<1>").a(b));s.l();)this.v(0,s.gn())},
aP(a,b,c){var s=A.f(this)
return new A.c1(this,s.G(c).h("1(2)").a(b),s.h("@<1>").G(c).h("c1<1,2>"))},
q(a){return A.lu(this,"{","}")},
aZ(a,b){var s=A.f(this)
return new A.al(this,s.h("y(1)").a(b),s.h("al<1>"))},
bo(a,b){var s,r
A.f(this).h("1(1,1)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.ax())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
ao(a,b){var s
A.f(this).h("y(1)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
af(a,b){var s
A.f(this).h("y(1)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
al(a,b){return A.n5(this,b,A.f(this).c)},
Y(a,b){var s,r
A.aj(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.f0(b,b-r,this,null,"index"))},
$iu:1,
$id:1,
$ibK:1}
A.eq.prototype={
f2(a){var s,r,q,p=this,o=p.eE()
for(s=A.fE(p,p.r,A.f(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.M(0,q))o.v(0,q)}return o}}
A.fR.prototype={
a3(a){var s,r,q=a.length,p=A.bJ(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.cH(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.fQ.prototype={
a3(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bJ(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.hk("Invalid value in input: "+p,null,null))
return this.em(a,0,r)}}return A.e9(a,0,r)},
em(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.fj((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.eG.prototype={$ib4:1}
A.dp.prototype={}
A.a2.prototype={
b7(a){A.f(this).h("b4<a2.T>").a(a)
throw A.e(A.aS("This converter does not support chunked conversions: "+this.q(0)))}}
A.eN.prototype={}
A.hm.prototype={
q(a){return"element"}}
A.eS.prototype={
el(a,b,c){var s,r,q,p
for(s=a.length,r=b,q=null;r<c;++r){if(!(r<s))return A.a(a,r)
p=null
switch(a[r]){case"&":p="&amp;"
break
case'"':break
case"'":break
case"<":p="&lt;"
break
case">":p="&gt;"
break
case"/":break}if(p!=null){if(q==null)q=new A.bm("")
if(r>b)q.a+=B.j.aL(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.j.aL(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.f9.prototype={
bi(a){var s
t.L.a(a)
s=B.be.a3(a)
return s}}
A.fb.prototype={}
A.fa.prototype={}
A.fu.prototype={
a3(a){var s,r,q,p=a.length,o=A.bJ(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.iR(s)
if(r.ew(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.cn()}return B.f.cJ(s,0,r.b)}}
A.iR.prototype={
cn(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.i(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
eY(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.i(r)
o=r.length
if(!(q<o))return A.a(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.a(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s&63|128
return!0}else{n.cn()
return!1}},
ew(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.i(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.eY(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cn()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.i(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.i(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.eM.prototype={
$0(){var s=this
return A.v(A.aw("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:18}
A.aB.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.aB&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gC(a){return A.hE(this.a,this.b,B.w,B.w)},
aq(a,b){var s
t.dy.a(b)
s=B.a.aq(this.a,b.a)
if(s!==0)return s
return B.a.aq(this.b,b.b)},
fD(){var s=this
if(s.c)return s
return new A.aB(s.a,s.b,!0)},
q(a){var s=this,r=A.mk(A.fg(s)),q=A.b8(A.mX(s)),p=A.b8(A.mT(s)),o=A.b8(A.mU(s)),n=A.b8(A.mW(s)),m=A.b8(A.mY(s)),l=A.he(A.mV(s)),k=s.b,j=k===0?"":A.he(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
fC(){var s=this,r=A.fg(s)>=-9999&&A.fg(s)<=9999?A.mk(A.fg(s)):A.p0(A.fg(s)),q=A.b8(A.mX(s)),p=A.b8(A.mT(s)),o=A.b8(A.mU(s)),n=A.b8(A.mW(s)),m=A.b8(A.mY(s)),l=A.he(A.mV(s)),k=s.b,j=k===0?"":A.he(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$iaX:1}
A.io.prototype={
q(a){return this.bb()}}
A.U.prototype={
gb6(){return A.po(this)}}
A.eE.prototype={
q(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.hg(s)
return"Assertion failed"}}
A.bp.prototype={}
A.aW.prototype={
gc7(){return"Invalid argument"+(!this.a?"(s)":"")},
gc6(){return""},
q(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.D(p),n=s.gc7()+q+o
if(!s.a)return n
return n+s.gc6()+": "+A.hg(s.gcw())},
gcw(){return this.b}}
A.cY.prototype={
gcw(){return A.lJ(this.b)},
gc7(){return"RangeError"},
gc6(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.D(q):""
else if(q==null)s=": Not greater than or equal to "+A.D(r)
else if(q>r)s=": Not in inclusive range "+A.D(r)+".."+A.D(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.D(r)
return s}}
A.f_.prototype={
gcw(){return A.j(this.b)},
gc7(){return"RangeError"},
gc6(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.ea.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.fs.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.ct.prototype={
q(a){return"Bad state: "+this.a}}
A.eK.prototype={
q(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.hg(s)+"."}}
A.fc.prototype={
q(a){return"Out of Memory"},
gb6(){return null},
$iU:1}
A.e8.prototype={
q(a){return"Stack Overflow"},
gb6(){return null},
$iU:1}
A.ip.prototype={
q(a){return"Exception: "+this.a}}
A.hj.prototype={
q(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.j.aL(e,0,75)+"..."
return g+"\n"+e}for(r=e.length,q=1,p=0,o=!1,n=0;n<f;++n){if(!(n<r))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10){if(p!==n||!o)++q
p=n+1
o=!1}else if(m===13){++q
p=n+1
o=!0}}g=q>1?g+(" (at line "+q+", character "+(f-p+1)+")\n"):g+(" (at character "+(f+1)+")\n")
for(n=f;n<r;++n){if(!(n>=0))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10||m===13){r=n
break}}l=""
if(r-p>78){k="..."
if(f-p<75){j=p+75
i=p}else{if(r-f<75){i=r-75
j=r
k=""}else{i=f-36
j=f+36}l="..."}}else{j=r
i=p
k=""}return g+l+B.j.aL(e,i,j)+k+"\n"+B.j.aa(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.D(f)+")"):g}}
A.d.prototype={
bG(a,b){return A.dm(this,A.f(this).h("d.E"),b)},
aP(a,b,c){var s=A.f(this)
return A.hB(this,s.G(c).h("1(d.E)").a(b),s.h("d.E"),c)},
aZ(a,b){var s=A.f(this)
return new A.al(this,s.h("y(d.E)").a(b),s.h("al<d.E>"))},
bL(a,b,c){var s=A.f(this)
return new A.ba(this,s.G(c).h("d<1>(d.E)").a(b),s.h("@<d.E>").G(c).h("ba<1,2>"))},
M(a,b){var s
for(s=this.gp(this);s.l();)if(J.A(s.gn(),b))return!0
return!1},
bo(a,b){var s,r
A.f(this).h("d.E(d.E,d.E)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.ax())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
ao(a,b){var s
A.f(this).h("y(d.E)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
b2(a,b){var s,r,q=this.gp(this)
if(!q.l())return""
s=J.bx(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.bx(q.gn())
while(q.l())}else{r=s
do r=r+b+J.bx(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
af(a,b){var s
A.f(this).h("y(d.E)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
au(a,b){var s=A.f(this).h("d.E")
if(b)s=A.l(this,s)
else{s=A.l(this,s)
s.$flags=1
s=s}return s},
aX(a){return this.au(0,!0)},
gk(a){var s,r=this.gp(this)
for(s=0;r.l();)++s
return s},
gH(a){return!this.gp(this).l()},
al(a,b){return A.n5(this,b,A.f(this).h("d.E"))},
gaG(a){var s=this.gp(this)
if(!s.l())throw A.e(A.ax())
return s.gn()},
gaH(a){var s,r=this.gp(this)
if(!r.l())throw A.e(A.ax())
do s=r.gn()
while(r.l())
return s},
f9(a,b,c){var s,r=A.f(this)
r.h("y(d.E)").a(b)
r.h("d.E()?").a(c)
for(r=this.gp(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
Y(a,b){var s,r
A.aj(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.f0(b,b-r,this,null,"index"))},
q(a){return A.p7(this,"(",")")}}
A.ef.prototype={
Y(a,b){var s=this.a
if(0>b||b>=s)A.v(A.f0(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.K.prototype={
q(a){return"MapEntry("+A.D(this.a)+": "+A.D(this.b)+")"}}
A.a4.prototype={
gC(a){return A.m.prototype.gC.call(this,0)},
q(a){return"null"}}
A.m.prototype={$im:1,
N(a,b){return this===b},
gC(a){return A.e5(this)},
q(a){return"Instance of '"+A.fh(this)+"'"},
ga1(a){return A.rw(this)},
toString(){return this.q(this)}}
A.fO.prototype={
q(a){return""},
$ibL:1}
A.cs.prototype={
gp(a){return new A.fl(this.a)}}
A.fl.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.qg(s,q)
return!0}}p.c=r
p.d=s
return!0},
$ip:1}
A.bm.prototype={
gk(a){return this.a.length},
q(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hC.prototype={
q(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.l0.prototype={
$1(a){var s,r,q,p
if(A.nJ(a))return a
s=this.a
if(s.F(a))return s.i(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga0(),s=s.gp(s);s.l();){q=s.gn()
r[q]=this.$1(a.i(0,q))}return r}else if(t.hf.b(a)){p=[]
s.m(0,a,p)
B.c.S(p,J.md(a,this,t.z))
return p}else return a},
$S:29}
A.l8.prototype={
$1(a){return this.a.cr(this.b.h("0/?").a(a))},
$S:12}
A.l9.prototype={
$1(a){if(a==null)return this.a.dA(new A.hC(a===undefined))
return this.a.dA(a)},
$S:12}
A.ky.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.nI(a))return a
s=this.a
a.toString
if(s.F(a))return s.i(0,a)
if(a instanceof Date)return new A.aB(A.ml(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.aw("structured clone of RegExp",null))
if(a instanceof Promise)return A.oc(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.C(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.as(o),q=s.gp(o);q.l();)n.push(A.nZ(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.i(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.j(a.length)
for(s=J.G(j),m=0;m<i;++m)p.push(this.$1(s.i(j,m)))
return p}return a},
$S:29}
A.iC.prototype={
e4(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aS("No source of cryptographically secure random numbers available."))},
fs(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.pt("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.j(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.di(B.bt.gE(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.eO.prototype={}
A.aC.prototype={
N(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.aC){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gC(a){return A.r(this.a)},
q(a){return A.qs(this.a)}}
A.dD.prototype={$ib4:1}
A.c3.prototype={
a3(a){var s,r,q,p
t.L.a(a)
s=new A.dD()
r=this.b7(s)
if(r.w)A.v(A.P("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.cP(a,0,p)
r.b0()
p=s.a
p.toString
return p}}
A.eR.prototype={
cP(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.f.a6(r,s,o,a,p)
n.e=o
return}B.f.a6(r,s,q,a,p)
p+=q-s
n.cj()}},
cj(){var s,r=this,q=r.f,p=r.c,o=B.X===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.i(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.dQ(q)},
b0(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.v(A.aS("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.i(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.f.bj(s,q,p,0)
j.cj()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.f.bj(s,r,n,0)
m=B.a.a8(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.X===s
p=n+4
k=r.$flags|0
if(s===B.F){k&2&&A.i(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.i(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.cj()
j.e=0
s=j.a
r=j.e9()
if(s.a!=null)A.v(A.P("add may only be called once."))
s.a=new A.aC(r)},
e9(){var s,r,q,p,o,n,m
if(this.b===$.oj())return J.b5(B.p.gE(this.gct()))
s=this.gct()
r=s.byteLength
q=new Uint8Array(r)
p=J.h_(B.f.gE(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.fF.prototype={
b7(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.z(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.fG(s,r,a,B.F,J.h_(B.f.gE(q)),q,p,8)}}
A.fH.prototype={
dQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
if(15>=b)return A.a(a,15)
s=this.z
r=this.y
if(7>=r.length)return A.a(r,7)
for(q=s.$flags|0,p=0;p<16;++p){if(!(p<b))return A.a(a,p)
o=a[p]
q&2&&A.i(s)
s[p]=o}for(p=16;p<64;++p){b=s[p-2]
o=s[p-7]
n=s[p-15]
m=s[p-16]
q&2&&A.i(s)
s[p]=((((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)>>>0)+o>>>0)+((((n>>>7|n<<25)^(n>>>18|n<<14)^n>>>3)>>>0)+m>>>0)>>>0}l=r[0]
k=r[1]
j=r[2]
i=r[3]
h=r[4]
g=r[5]
f=r[6]
e=r[7]
for(d=l,p=0;p<64;p+=8){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.m[p]+s[p]>>>0)>>>0)>>>0
i=i+c>>>0
b=d&k
e=c+((((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))>>>0)+((b^d&j^k&j)>>>0)>>>0)>>>0
q=p+1
if(!(q<64))return A.a(B.m,q)
c=(f+(((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))>>>0)>>>0)+(((i&h^~i&g)>>>0)+(B.m[q]+s[q]>>>0)>>>0)>>>0
j=j+c>>>0
q=e&d
f=c+((((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))>>>0)+((q^e&k^b)>>>0)>>>0)>>>0
b=p+2
if(!(b<64))return A.a(B.m,b)
c=(g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)>>>0)+(((j&i^~j&h)>>>0)+(B.m[b]+s[b]>>>0)>>>0)>>>0
k=k+c>>>0
b=f&e
g=c+((((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((b^f&d^q)>>>0)>>>0)>>>0
q=p+3
if(!(q<64))return A.a(B.m,q)
c=(h+(((k>>>6|k<<26)^(k>>>11|k<<21)^(k>>>25|k<<7))>>>0)>>>0)+(((k&j^~k&i)>>>0)+(B.m[q]+s[q]>>>0)>>>0)>>>0
d=d+c>>>0
q=g&f
h=c+((((g>>>2|g<<30)^(g>>>13|g<<19)^(g>>>22|g<<10))>>>0)+((q^g&e^b)>>>0)>>>0)>>>0
b=p+4
if(!(b<64))return A.a(B.m,b)
c=(i+(((d>>>6|d<<26)^(d>>>11|d<<21)^(d>>>25|d<<7))>>>0)>>>0)+(((d&k^~d&j)>>>0)+(B.m[b]+s[b]>>>0)>>>0)>>>0
e=e+c>>>0
b=h&g
i=c+((((h>>>2|h<<30)^(h>>>13|h<<19)^(h>>>22|h<<10))>>>0)+((b^h&f^q)>>>0)>>>0)>>>0
q=p+5
if(!(q<64))return A.a(B.m,q)
c=(j+(((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))>>>0)>>>0)+(((e&d^~e&k)>>>0)+(B.m[q]+s[q]>>>0)>>>0)>>>0
f=f+c>>>0
q=i&h
j=c+((((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))>>>0)+((q^i&g^b)>>>0)>>>0)>>>0
b=p+6
if(!(b<64))return A.a(B.m,b)
c=(k+(((f>>>6|f<<26)^(f>>>11|f<<21)^(f>>>25|f<<7))>>>0)>>>0)+(((f&e^~f&d)>>>0)+(B.m[b]+s[b]>>>0)>>>0)>>>0
g=g+c>>>0
b=j&i
k=c+((((j>>>2|j<<30)^(j>>>13|j<<19)^(j>>>22|j<<10))>>>0)+((b^j&h^q)>>>0)>>>0)>>>0
q=p+7
if(!(q<64))return A.a(B.m,q)
c=(d+(((g>>>6|g<<26)^(g>>>11|g<<21)^(g>>>25|g<<7))>>>0)>>>0)+(((g&f^~g&e)>>>0)+(B.m[q]+s[q]>>>0)>>>0)>>>0
h=h+c>>>0
d=c+((((k>>>2|k<<30)^(k>>>13|k<<19)^(k>>>22|k<<10))>>>0)+((k&j^k&i^b)>>>0)>>>0)>>>0}r.$flags&2&&A.i(r)
r[0]=d+l>>>0
r[1]=k+r[1]>>>0
r[2]=j+r[2]>>>0
r[3]=i+r[3]>>>0
r[4]=h+r[4]>>>0
r[5]=g+r[5]>>>0
r[6]=f+r[6]>>>0
r[7]=e+r[7]>>>0}}
A.fG.prototype={
gct(){return this.y}}
A.fI.prototype={
b7(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.z(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.fn(s,r,q,a,B.F,J.h_(B.f.gE(p)),p,o,16)}}
A.fJ.prototype={
b7(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.z(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.fo(s,r,q,a,B.F,J.h_(B.f.gE(p)),p,o,16)}}
A.fK.prototype={
gct(){return J.lp(B.p.gE(this.y),0,this.gdB())},
dQ(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
for(s=this.z,r=a5.length,q=s.$flags|0,p=0;p<32;++p){if(!(p<r))return A.a(a5,p)
o=a5[p]
q&2&&A.i(s)
s[p]=o}for(r=this.Q,o=r.$flags|0,p=32;p<160;p+=2){n=p-4
m=s[n]
o&2&&A.i(r)
r[0]=m>>>19
m=(s[n]<<13|s[1+n]>>>19)>>>0
r[1]=m
m=1+n
l=s[m]
r[2]=l<<13>>>0
r[3]=0
r[4]=(r[0]|r[2])>>>0
r[5]=(r[1]|r[3])>>>0
r[0]=0
l=s[n]
r[1]=l>>>29
l=(s[n]<<3|s[m]>>>29)>>>0
r[2]=l
l=s[m]
r[3]=l<<3>>>0
r[6]=(r[0]|r[2])>>>0
r[7]=(r[1]|r[3])>>>0
l=s[n]
r[8]=l>>>6
n=(s[n]<<26|s[m]>>>6)>>>0
r[9]=n
r[10]=(r[6]^r[8])>>>0
r[11]=(r[7]^r[9])>>>0
r[28]=(r[4]^r[10])>>>0
r[29]=(r[5]^r[11])>>>0
n=p-14
m=r[29]
r[31]=m+s[1+n]
l=r[28]
n=s[n]
k=r[31]
m=k<m?1:0
r[30]=l+n+m
m=p-30
n=s[m]
r[0]=n>>>1
n=(s[m]<<31|s[1+m]>>>1)>>>0
r[1]=n
n=1+m
l=s[n]
r[2]=l<<31>>>0
r[3]=0
r[4]=(r[0]|r[2])>>>0
r[5]=(r[1]|r[3])>>>0
l=s[m]
r[0]=l>>>8
l=(s[m]<<24|s[n]>>>8)>>>0
r[1]=l
l=s[n]
r[2]=l<<24>>>0
r[3]=0
r[6]=(r[0]|r[2])>>>0
r[7]=(r[1]|r[3])>>>0
l=s[m]
r[8]=l>>>7
n=(s[m]<<25|s[n]>>>7)>>>0
r[9]=n
r[10]=(r[6]^r[8])>>>0
r[11]=(r[7]^r[9])>>>0
r[28]=(r[4]^r[10])>>>0
r[29]=(r[5]^r[11])>>>0
n=p-32
m=r[29]
r[33]=m+s[1+n]
l=r[28]
n=s[n]
j=r[33]
m=j<m?1:0
r[32]=l+n+m
m=1+p
q&2&&A.i(s)
if(!(m<160))return A.a(s,m)
s[m]=k+j
j=r[30]
k=r[32]
n=s[m]<r[31]?1:0
s[p]=j+k+n}q=this.y
B.p.ak(r,12,28,q)
for(p=0;p<160;p+=2){n=r[20]
o&2&&A.i(r)
r[0]=n>>>14
m=(n<<18|r[21]>>>14)>>>0
r[1]=m
m=r[21]
r[2]=m<<18>>>0
r[3]=0
r[4]=(r[0]|r[2])>>>0
r[5]=(r[1]|r[3])>>>0
r[0]=n>>>18
l=(n<<14|m>>>18)>>>0
r[1]=l
r[2]=m<<14>>>0
r[3]=0
r[6]=(r[0]|r[2])>>>0
r[7]=(r[1]|r[3])>>>0
r[0]=0
r[1]=n>>>9
l=(n<<23|m>>>9)>>>0
r[2]=l
r[3]=m<<23>>>0
r[8]=(r[0]|r[2])>>>0
r[9]=(r[1]|r[3])>>>0
r[10]=(r[6]^r[8])>>>0
r[11]=(r[7]^r[9])>>>0
r[28]=(r[4]^r[10])>>>0
r[29]=(r[5]^r[11])>>>0
l=r[27]
r[31]=l+r[29]
k=r[26]
j=r[28]
i=r[31]
l=i<l?1:0
r[30]=k+j+l
l=r[22]
j=r[24]
r[32]=(n&(l^j)^j)>>>0
k=r[23]
h=r[25]
r[33]=(m&(k^h)^h)>>>0
r[35]=i+r[33]
g=r[30]
f=r[32]
e=r[35]
i=e<i?1:0
r[34]=g+f+i
i=$.oy()
f=1+p
g=i.length
if(!(f<g))return A.a(i,f)
d=i[f]
if(!(f<160))return A.a(s,f)
r[37]=d+s[f]
if(!(p<g))return A.a(i,p)
g=i[p]
d=s[p]
c=r[37]
i=c<i[f]?1:0
r[36]=g+d+i
r[29]=e+c
c=r[34]
i=r[36]
g=r[29]
f=g<e?1:0
r[28]=c+i+f
i=r[12]
r[0]=i>>>28
f=(i<<4|r[13]>>>28)>>>0
r[1]=f
f=r[13]
r[2]=f<<4>>>0
r[3]=0
r[4]=(r[0]|r[2])>>>0
r[5]=(r[1]|r[3])>>>0
r[0]=0
r[1]=i>>>2
e=(i<<30|f>>>2)>>>0
r[2]=e
r[3]=f<<30>>>0
r[6]=(r[0]|r[2])>>>0
r[7]=(r[1]|r[3])>>>0
r[0]=0
r[1]=i>>>7
e=(i<<25|f>>>7)>>>0
r[2]=e
r[3]=f<<25>>>0
r[8]=(r[0]|r[2])>>>0
r[9]=(r[1]|r[3])>>>0
r[10]=(r[6]^r[8])>>>0
r[11]=(r[7]^r[9])>>>0
r[32]=(r[4]^r[10])>>>0
r[33]=(r[5]^r[11])>>>0
e=r[14]
d=r[16]
r[34]=(i&(e|d)|e&d)>>>0
c=r[15]
b=r[17]
r[35]=(f&(c|b)|c&b)>>>0
a=r[33]
r[31]=a+r[35]
a0=r[32]
a1=r[34]
a2=r[31]
a=a2<a?1:0
r[30]=a0+a1+a
r[26]=j
r[27]=h
r[24]=l
r[25]=k
r[22]=n
r[23]=m
m=r[19]
r[21]=m+g
n=r[18]
k=r[28]
m=r[21]<m?1:0
r[20]=n+k+m
r[18]=d
r[19]=b
r[16]=e
r[17]=c
r[14]=i
r[15]=f
r[13]=g+a2
a2=r[30]
n=r[13]<g?1:0
r[12]=k+a2+n}s=q.length
if(1>=s)return A.a(q,1)
a3=q[1]
o=r[13]
q.$flags&2&&A.i(q)
q[1]=a3+o
o=q[0]
n=r[12]
q[0]=o+(n+(q[1]<a3?1:0))
if(3>=s)return A.a(q,3)
a4=q[3]
q[3]=a4+r[15]
o=q[2]
n=r[14]
q[2]=o+(n+(q[3]<a4?1:0))
if(5>=s)return A.a(q,5)
a3=q[5]
q[5]=a3+r[17]
o=q[4]
n=r[16]
q[4]=o+(n+(q[5]<a3?1:0))
if(7>=s)return A.a(q,7)
a4=q[7]
q[7]=a4+r[19]
o=q[6]
n=r[18]
q[6]=o+(n+(q[7]<a4?1:0))
if(9>=s)return A.a(q,9)
a3=q[9]
q[9]=a3+r[21]
o=q[8]
n=r[20]
q[8]=o+(n+(q[9]<a3?1:0))
if(11>=s)return A.a(q,11)
a4=q[11]
q[11]=a4+r[23]
o=q[10]
n=r[22]
q[10]=o+(n+(q[11]<a4?1:0))
if(13>=s)return A.a(q,13)
a3=q[13]
q[13]=a3+r[25]
o=q[12]
n=r[24]
q[12]=o+(n+(q[13]<a3?1:0))
if(15>=s)return A.a(q,15)
a4=q[15]
q[15]=a4+r[27]
s=q[14]
r=r[26]
q[14]=s+(r+(q[15]<a4?1:0))}}
A.fn.prototype={
gdB(){return 12}}
A.fo.prototype={
gdB(){return 16}}
A.S.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.i(0,this.a)},
$ip:1}
A.b3.prototype={
bb(){return"ChannelOrder."+this.b}}
A.dq.prototype={
X(){return new A.dq(new Uint16Array(A.z(this.a)))},
gJ(){return B.D},
gk(a){return this.a.length},
gI(){return 1},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.bz(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s,r=this.a
if(!B.v.gH(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.aa
s=s!=null?s:A.ao()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gT(){return this.gA()/1},
gV(){return this.a.length===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.dr.prototype={
X(){return new A.dr(new Float32Array(A.z(this.a)))},
gJ(){return B.A},
gk(a){return this.a.length},
gI(){return 1},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gD(){var s=this.a
if(!B.u.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gT(){return this.gA()/1},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.u.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.ds.prototype={
X(){return new A.ds(new Float64Array(A.z(this.a)))},
gJ(){return B.B},
gk(a){return this.a.length},
gI(){return 1},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gD(){var s=this.a
if(!B.a3.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gT(){return this.gA()/1},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.a3.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.dt.prototype={
X(){return new A.dt(new Int16Array(A.z(this.a)))},
gJ(){return B.N},
gk(a){return this.a.length},
gI(){return 32767},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s=this.a
if(!B.a4.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gT(){return this.gA()/32767},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.a4.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.du.prototype={
X(){return new A.du(new Int32Array(A.z(this.a)))},
gJ(){return B.O},
gk(a){return this.a.length},
gI(){return 2147483647},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s=this.a
if(!B.Q.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gT(){return this.gA()/2147483647},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.Q.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.dv.prototype={
X(){return new A.dv(new Int8Array(A.z(this.a)))},
gJ(){return B.M},
gk(a){return this.a.length},
gI(){return 127},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s=this.a
if(!B.a5.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gT(){return this.gA()/127},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.a5.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.dw.prototype={
X(){var s=this.b
s===$&&A.R()
return new A.dw(this.a,s)},
gJ(){return B.y},
gI(){return 1},
gO(){return null},
aT(a){var s
if(a<this.a){s=this.b
s===$&&A.R()
s=B.a.aB(s,7-a)&1}else s=0
return s},
ee(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.R()
this.b=b!==0?(s|B.a.ab(1,a))>>>0:(s&~(B.a.ab(1,a)&255))>>>0},
i(a,b){return this.aT(b)},
m(a,b,c){return this.ee(b,c)},
gD(){return this.aT(0)},
gL(){return this.aT(this.a===2?0:1)},
gK(){return this.aT(this.a===2?0:2)},
gA(){return this.aT(this.a===2?1:3)},
gT(){return this.aT(this.a===2?1:3)/1},
gV(){return this.a===2?this.aT(0):A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1,
gk(a){return this.a}}
A.dx.prototype={
X(){return new A.dx(new Uint16Array(A.z(this.a)))},
gJ(){return B.K},
gk(a){return this.a.length},
gI(){return 65535},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s=this.a
if(!B.v.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gT(){return this.gA()/65535},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.v.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.dy.prototype={
X(){var s=this.b
s===$&&A.R()
return new A.dy(this.a,s)},
gJ(){return B.z},
gI(){return 3},
gO(){return null},
aU(a){var s
if(a<this.a){s=this.b
s===$&&A.R()
s=B.a.aB(s,6-(a<<1>>>0))&3}else s=0
return s},
ef(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.ao,a)
s=B.ao[a]
r=B.b.t(b)
q=this.b
q===$&&A.R()
this.b=(q&s|B.a.ab(r&3,6-(a<<1>>>0)))>>>0},
i(a,b){return this.aU(b)},
m(a,b,c){return this.ef(b,c)},
gD(){return this.aU(0)},
gL(){return this.aU(this.a===2?0:1)},
gK(){return this.aU(this.a===2?0:2)},
gA(){return this.aU(this.a===2?1:3)},
gT(){return this.aU(this.a===2?1:3)/3},
gV(){return this.a===2?this.aU(0):A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1,
gk(a){return this.a}}
A.dz.prototype={
X(){return new A.dz(new Uint32Array(A.z(this.a)))},
gJ(){return B.L},
gk(a){return this.a.length},
gI(){return 4294967295},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s=this.a
if(!B.p.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gT(){return this.gA()/4294967295},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.p.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.dA.prototype={
X(){return new A.dA(this.a,new Uint8Array(A.z(this.b)))},
gJ(){return B.C},
gI(){return 15},
gO(){return null},
aV(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.aB(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.aB(s[1],4-((a&1)<<2))&15}}return s},
eN(a,b){var s,r,q,p
if(a>=this.a)return
s=B.a.P(B.b.t(b),0,15)
if(a>1){a&=1
r=1}else r=0
if(a===0){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.i(q)
q[r]=(p&15|s<<4)>>>0}else if(a===1){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.i(q)
q[r]=(p&240|s)>>>0}},
i(a,b){return this.aV(b)},
m(a,b,c){return this.eN(b,c)},
gD(){return this.aV(0)},
gL(){return this.aV(this.a===2?0:1)},
gK(){return this.aV(this.a===2?0:2)},
gA(){return this.aV(this.a===2?1:3)},
gT(){return this.aV(this.a===2?1:3)/15},
gV(){return this.a===2?this.aV(0):A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1,
gk(a){return this.a}}
A.dB.prototype={
X(){return new A.dB(new Uint8Array(A.z(this.a)))},
gJ(){return B.n},
gk(a){return this.a.length},
gI(){return 255},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s=this.a
if(!B.f.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
gT(){return this.gA()/255},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.f.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.Y(this)
return s},
gp(a){return new A.S(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.dC.prototype={
X(){return new A.dC(this.a)},
gJ(){return B.n},
gk(a){return 4},
gI(){return 255},
gO(){return null},
i(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.bg((this.a&B.a.eQ(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gD(){return this.i(0,0)},
gL(){return this.i(0,1)},
gK(){return this.i(0,2)},
gA(){return this.i(0,3)},
gT(){return this.gA()/255},
gV(){return A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===q.gk(q)){s=b.gC(b)
r=A.l(q,A.f(q).h("d.E"))
s=s===A.r(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
$iw:1}
A.eL.prototype={
gA(){return 255},
gT(){return 1},
gk(a){return 3}}
A.ap.prototype={
bb(){return"Format."+this.b}}
A.eP.prototype={
bs(a){var s=$.oA()
if(!s.F(a))return"<unknown>"
return s.i(0,a).a},
q(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.I(s,s.r,s.e,A.f(s).h("I<1>")),q=t.S,p=t.r,o=t.N,n=t.b,m="";r.l();){l=r.d
m+=l+"\n"
k=s.i(0,l)
for(l=k.a,l=new A.I(l,l.r,l.e,A.f(l).h("I<1>"));l.l();){j=l.d
i=k.i(0,j)
m=i==null?m+("\t"+e.bs(j)+"\n"):m+("\t"+e.bs(j)+": "+i.q(0)+"\n")}for(l=k.b.a,j=new A.I(l,l.r,l.e,A.f(l).h("I<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.F(h))l.m(0,h,new A.bA(A.C(q,p),new A.be(A.C(o,n))))
g=l.i(0,h)
for(h=g.a,h=new A.I(h,h.r,h.e,A.f(h).h("I<1>"));h.l();){f=h.d
i=g.i(0,f)
m=i==null?m+("\t"+e.bs(f)+"\n"):m+("\t"+e.bs(f)+": "+i.q(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aK(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.a7(19789)
a8.a7(42)
a8.aR(8)
s=a6.a
if(s.i(0,"ifd0")==null)s.m(0,"ifd0",new A.bA(A.C(t.S,t.r),new A.be(A.C(t.N,t.b))))
r=s.i(0,"ifd1")
q=a6.b
p=q!=null&&!B.f.gH(q)&&r!=null
if(p){r.m(0,513,A.mn(0))
r.m(0,514,A.mn(q.length))}else if(r!=null){o=r.a
o.aQ(0,513)
o.aQ(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.I(s,s.r,s.e,A.f(s).h("I<1>"));o.l();){m=o.d
if(m!=="ifd0")B.c.v(n,m)}o=t.N
m=t.S
l=A.C(o,m)
for(k=n.length,j=t.r,i=t.b,h=8,g=0;g<n.length;n.length===k||(0,A.a1)(n),++g){f=n[g]
e=s.i(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.F("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.bB(c))}else e.a.aQ(0,34665)
if(d.F("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.bB(c))}else e.a.aQ(0,40965)
if(d.F("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.bB(c))}else e.a.aQ(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.ag(e,e.r,e.e,A.f(e).h("ag<2>"));e.l();){c=e.d
b=c.gaI().a
if(!(b<14))return A.a(B.t,b)
a=B.t[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.I(d,d.r,d.e,A.f(d).h("I<1>")),c=f+".";e.l();){b=e.d
if(!d.F(b))d.m(0,b,new A.bA(A.C(m,j),new A.be(A.C(o,i))))
a0=d.i(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.ag(a0,a0.r,a0.e,A.f(a0).h("ag<2>"));b.l();){a0=b.d
a2=a0.gaI().a
if(!(a2<14))return A.a(B.t,a2)
a=B.t[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.i(0,513).b4(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.i(0,f)
e=a5.b.a
if(e.F("exif")){d=a5.i(0,34665)
d.toString
c=l.i(0,f+".exif")
c.toString
d.b4(c)}if(e.F("interop")){d=a5.i(0,40965)
d.toString
c=l.i(0,f+".interop")
c.toString
d.b4(c)}if(e.F("gps")){d=a5.i(0,34853)
d.toString
c=l.i(0,f+".gps")
c.toString
d.b4(c)}d=l.i(0,f)
d.toString
a6.dj(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.aR(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.i(0,n[d])
d.toString
a8.aR(d)}a6.dk(a8,a5)
for(d=new A.I(e,e.r,e.e,A.f(e).h("I<1>")),c=f+".";d.l();){b=d.d
if(!e.F(b))e.m(0,b,new A.bA(A.C(m,j),new A.be(A.C(o,i))))
a0=e.i(0,b)
a0.toString
b=l.i(0,c+b)
b.toString
a6.dj(a8,a0,b+2+12*a0.a.a+4)
a8.aR(0)
a6.dk(a8,a0)}}if(p)a8.dR(q)
a8.b=a7},
dj(a,b,c){var s,r,q,p,o,n,m=b.a
a.a7(m.a)
for(m=new A.I(m,m.r,m.e,A.f(m).h("I<1>"));m.l();){s=m.d
r=b.i(0,s)
r.toString
q=s===273
p=q&&r.gaI()===B.E?B.l:r.gaI()
o=q&&r.gaI()===B.E?1:r.gk(r)
a.a7(s)
a.a7(p.a)
a.aR(o)
s=r.gaI().a
if(!(s<14))return A.a(B.t,s)
n=B.t[s]*r.gk(r)
if(n<=4){r.aK(a)
while(n<4){a.B(0);++n}}else{a.aR(c)
c+=n}}return c},
dk(a,b){var s,r,q
for(s=b.a,s=new A.ag(s,s.r,s.e,A.f(s).h("ag<2>"));s.l();){r=s.d
q=r.gaI().a
if(!(q<14))return A.a(B.t,q)
if(B.t[q]*r.gk(r)>4)r.aK(a)}}}
A.eQ.prototype={}
A.be.prototype={
gH(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.ag(r,r.r,r.e,A.f(r).h("ag<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gH(0)))return!1}return!0},
i(a,b){var s
A.am(b)
s=this.a
if(!s.F(b))s.m(0,b,new A.bA(A.C(t.S,t.r),new A.be(A.C(t.N,t.b))))
s=s.i(0,b)
s.toString
return s}}
A.bA.prototype={
i(a,b){var s=this.a.i(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.bC.prototype={
bb(){return"IfdValueType."+this.b}}
A.cO.prototype={
q(a){return""},
N(a,b){var s=this
if(b==null)return!1
return b instanceof A.cO&&s.gaI()===b.gaI()&&s.gk(s)===b.gk(b)&&s.gC(s)===b.gC(b)},
gC(a){return 0},
b4(a){}}
A.bB.prototype={
gaI(){return B.l},
gk(a){return this.a.length},
N(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bB){s=this.a
r=b.a
s=s.length===r.length&&A.r(s)===A.r(r)}else s=!1
return s},
gC(a){return A.r(this.a)},
b4(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aK(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.aR(r[s])},
q(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.D(s)
return s}}
A.hf.prototype={}
A.f7.prototype={
bb(){return"JpegChroma."+this.b}}
A.hv.prototype={
dW(a){a=B.a.t(B.a.P(a,1,100))
if(this.Q===a)return
this.eA(a<50?B.b.b1(5000/a):B.a.b1(200-a*2))
this.Q=a},
f6(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gbV()<1||b3.gbN()<1||b3.a==null)A.v(A.mo("Cannot encode an empty image"))
s=A.mD(!0)
b2.aO(s,216)
b2.aO(s,224)
s.a7(16)
s.B(74)
s.B(70)
s.B(73)
s.B(70)
s.B(0)
s.B(1)
s.B(1)
s.B(0)
s.a7(1)
s.a7(1)
s.B(0)
s.B(0)
r=b3.e
b2.eW(s,r==null?b3.e=new A.eP(A.C(t.N,t.b)):r)
b2.eV(s)
r=b3.gbV()
q=b3.gbN()
b2.aO(s,192)
s.a7(17)
s.B(8)
s.a7(q)
s.a7(r)
s.B(3)
s.B(1)
r=b4===B.a0
s.B(r?17:34)
s.B(0)
s.B(2)
s.B(17)
s.B(1)
s.B(3)
s.B(17)
s.B(1)
b2.eU(s)
b2.aO(s,218)
s.a7(12)
s.B(3)
s.B(1)
s.B(0)
s.B(2)
s.B(17)
s.B(3)
s.B(17)
s.B(0)
s.B(63)
s.B(0)
b2.at=b2.as=0
p=b3.gbV()
o=b3.gbN()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.b9(b3,g,h,p,o,n,m,l,B.I)
f=b2.e
f===$&&A.R()
e=b2.r
e===$&&A.R()
k=b2.aA(s,n,r,k,f,e)
e=b2.f
e===$&&A.R()
f=b2.w
f===$&&A.R()
j=b2.aA(s,m,q,j,e,f)
i=b2.aA(s,l,q,i,b2.f,b2.w)}}else{r=t.h4
n=J.hs(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.hs(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.hs(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.b9(b3,g,h,p,o,e,a,a0,B.I)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.b9(b3,a1,h,p,o,a2,a3,a4,B.I)
a5=n[2]
a6=m[2]
a7=l[2]
b2.b9(b3,g,f,p,o,a5,a6,a7,B.I)
a8=n[3]
a9=m[3]
b0=l[3]
b2.b9(b3,a1,f,p,o,a8,a9,b0,B.I)
b2.cZ(c,a,a3,a6,a9)
b2.cZ(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.R()
a7=b2.r
a7===$&&A.R()
k=b2.aA(s,a8,r,b2.aA(s,a5,r,b2.aA(s,a2,r,b2.aA(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.R()
b0=b2.w
b0===$&&A.R()
j=b2.aA(s,c,q,j,a7,b0)
i=b2.aA(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.aE(s,B.a.ab(1,b1)-1,b1)
b2.aO(s,217)
return J.di(B.f.gE(s.c),0,s.a)},
b9(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gJ()===B.n){s=a.a
s=(s==null?c:s.gO())==null&&a.gcC()>=3}else s=!1
if(s){s=a.a
this.ea(J.b5(s.gE(s)),a.a.gai(),a.gcC(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aj(m,n,q)
if(q==null)q=new A.cX()
l=q.gO()
l=l==null?c:l.gJ()
k=(l==null?q.gJ():l)!==B.n?q.ag(B.n):q
j=B.b.t(k.gD())
i=k.gk(k)<3?j:B.b.t(k.gL())
h=k.gk(k)<3?j:B.b.t(k.gK())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.i(0,1)/k.gI():k.gT()
f=1-g
j=B.a.P(B.b.ah(j*g+a6.i(0,0)*f),0,255)
i=B.a.P(B.b.ah(i*g+a6.i(0,1)*f),0,255)
h=B.a.P(B.b.ah(h*g+a6.i(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
l=s[j]
e=i+256
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+512
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.a.u(l+e+s[d],16)
a3.$flags&2&&A.i(a3)
if(!(p<64))return A.a(a3,p)
a3[p]=d-128
d=j+768
if(!(d<2048))return A.a(s,d)
d=s[d]
e=i+1024
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
l=h+1280
if(!(l>=0&&l<2048))return A.a(s,l)
l=B.a.u(d+e+s[l],16)
a4.$flags&2&&A.i(a4)
if(!(p<64))return A.a(a4,p)
a4[p]=l-128
l=j+1280
if(!(l<2048))return A.a(s,l)
l=s[l]
e=i+1536
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+1792
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.a.u(l+e+s[d],16)
a5.$flags&2&&A.i(a5)
if(!(p<64))return A.a(a5,p)
a5[p]=d-128}},
ea(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.i(0,0),a2=b4.i(0,1),a3=b4.i(0,2)
for(s=a6>3,r=a4.length,q=a9-1,p=b0-1,o=0,n=0;o<8;++o){m=a8+o
l=(m<b0?m:p)*a5
for(k=0;k<8;++k,++n){j=a7+k
i=l+(j<a9?j:q)*a6
if(!(i>=0&&i<r))return A.a(a4,i)
h=a4[i]
g=i+1
if(!(g<r))return A.a(a4,g)
f=a4[g]
g=i+2
if(!(g<r))return A.a(a4,g)
e=a4[g]
if(s){g=i+3
if(!(g<r))return A.a(a4,g)
d=a4[g]/255
c=1-d
h=B.a.P(B.b.ah(h*d+a1*c),0,255)
f=B.a.P(B.b.ah(f*d+a2*c),0,255)
e=B.a.P(B.b.ah(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
g=a0[h]
b=f+256
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+512
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.a.u(g+b+a0[a],16)
b1.$flags&2&&A.i(b1)
if(!(n>=0&&n<64))return A.a(b1,n)
b1[n]=a-128
a=h+768
if(!(a<2048))return A.a(a0,a)
a=a0[a]
b=f+1024
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
g=e+1280
if(!(g>=0&&g<2048))return A.a(a0,g)
g=B.a.u(a+b+a0[g],16)
b2.$flags&2&&A.i(b2)
if(!(n<64))return A.a(b2,n)
b2[n]=g-128
g=h+1280
if(!(g<2048))return A.a(a0,g)
g=a0[g]
b=f+1536
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+1792
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.a.u(g+b+a0[a],16)
b3.$flags&2&&A.i(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
cZ(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.a.a5(r,8)<4?b:c
else q=B.a.a5(r,8)<4?d:e
p=(B.a.a8(B.a.a5(r,32),8)<<4>>>0)+(B.a.a5(r,4)<<1>>>0)
if(!(p<64))return A.a(q,p)
o=q[p]
n=p+1
if(!(n<64))return A.a(q,n)
n=q[n]
m=p+8
if(!(m<64))return A.a(q,m)
m=q[m]
l=p+9
if(!(l<64))return A.a(q,l)
l=q[l]
s&2&&A.i(a)
if(!(r<64))return A.a(a,r)
a[r]=(o+n+m+l)/4}},
aO(a,b){a.B(255)
a.B(b&255)},
eA(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.b1((B.bj[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.P[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.b1((B.bg[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.P[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.P,i)
f=B.P[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.ap[h]
c=B.ap[g]
l&2&&A.i(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.i(k)
k[i]=1/(f*d*c*8);++i}},
bx(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.iB(l,s)},
eB(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
eu(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
for(s=d6.$flags|0,r=0,q=0;q<8;++q){if(!(r<64))return A.a(d6,r)
p=d6[r]
o=r+1
if(!(o<64))return A.a(d6,o)
n=d6[o]
m=r+2
if(!(m<64))return A.a(d6,m)
l=d6[m]
k=r+3
if(!(k<64))return A.a(d6,k)
j=d6[k]
i=r+4
if(!(i<64))return A.a(d6,i)
h=d6[i]
g=r+5
if(!(g<64))return A.a(d6,g)
f=d6[g]
e=r+6
if(!(e<64))return A.a(d6,e)
d=d6[e]
c=r+7
if(!(c<64))return A.a(d6,c)
b=d6[c]
a=p+b
a0=p-b
a1=n+d
a2=n-d
a3=l+f
a4=l-f
a5=j+h
a6=a+a5
a7=a-a5
a8=a1+a3
s&2&&A.i(d6)
if(!(r<64))return A.a(d6,r)
d6[r]=a6+a8
if(!(i<64))return A.a(d6,i)
d6[i]=a6-a8
a9=(a1-a3+a7)*0.707106781
if(!(m<64))return A.a(d6,m)
d6[m]=a7+a9
if(!(e<64))return A.a(d6,e)
d6[e]=a7-a9
a6=j-h+a4
b0=a2+a0
b1=(a6-b0)*0.382683433
b2=0.5411961*a6+b1
b3=1.306562965*b0+b1
b4=(a4+a2)*0.707106781
b5=a0+b4
b6=a0-b4
if(!(g<64))return A.a(d6,g)
d6[g]=b6+b2
if(!(k<64))return A.a(d6,k)
d6[k]=b6-b2
if(!(o<64))return A.a(d6,o)
d6[o]=b5+b3
if(!(c<64))return A.a(d6,c)
d6[c]=b5-b3
r+=8}for(r=0,q=0;q<8;++q){if(!(r<64))return A.a(d6,r)
p=d6[r]
o=r+8
if(!(o<64))return A.a(d6,o)
n=d6[o]
m=r+16
if(!(m<64))return A.a(d6,m)
l=d6[m]
k=r+24
if(!(k<64))return A.a(d6,k)
j=d6[k]
i=r+32
if(!(i<64))return A.a(d6,i)
h=d6[i]
g=r+40
if(!(g<64))return A.a(d6,g)
f=d6[g]
e=r+48
if(!(e<64))return A.a(d6,e)
d=d6[e]
c=r+56
if(!(c<64))return A.a(d6,c)
b=d6[c]
b7=p+b
b8=p-b
b9=n+d
c0=n-d
c1=l+f
c2=l-f
c3=j+h
c4=b7+c3
c5=b7-c3
c6=b9+c1
s&2&&A.i(d6)
if(!(r<64))return A.a(d6,r)
d6[r]=c4+c6
if(!(i<64))return A.a(d6,i)
d6[i]=c4-c6
c7=(b9-c1+c5)*0.707106781
if(!(m<64))return A.a(d6,m)
d6[m]=c5+c7
if(!(e<64))return A.a(d6,e)
d6[e]=c5-c7
c4=j-h+c2
c8=c0+b8
c9=(c4-c8)*0.382683433
d0=0.5411961*c4+c9
d1=1.306562965*c8+c9
d2=(c2+c0)*0.707106781
d3=b8+d2
d4=b8-d2
if(!(g<64))return A.a(d6,g)
d6[g]=d4+d0
if(!(k<64))return A.a(d6,k)
d6[k]=d4-d0
if(!(o<64))return A.a(d6,o)
d6[o]=d3+d1
if(!(c<64))return A.a(d6,c)
d6[c]=d3-d1;++r}for(s=this.x,q=0;q<64;++q){d5=d6[q]*d7[q]
o=d5>0?B.b.t(d5+0.5):B.b.t(d5-0.5)
s.$flags&2&&A.i(s)
s[q]=o}return s},
eW(a,b){var s,r
if(b.gH(0))return
s=A.mD(!1)
b.aK(s)
r=J.di(B.f.gE(s.c),0,s.a)
this.aO(a,225)
a.a7(r.length+8)
a.aR(1165519206)
a.a7(0)
a.dR(r)},
eV(a){var s,r,q
this.aO(a,219)
a.a7(132)
a.B(0)
for(s=this.a,r=0;r<64;++r)a.B(s[r])
a.B(1)
for(s=this.b,q=0;q<64;++q)a.B(s[q])},
eU(a){var s,r,q,p,o,n,m,l
this.aO(a,196)
a.a7(418)
a.B(0)
for(s=0;s<16;){++s
a.B(B.av[s])}for(r=0;r<=11;++r)a.B(B.V[r])
a.B(16)
for(q=0;q<16;){++q
a.B(B.an[q])}for(p=0;p<=161;++p)a.B(B.aq[p])
a.B(1)
for(o=0;o<16;){++o
a.B(B.at[o])}for(n=0;n<=11;++n)a.B(B.V[n])
a.B(17)
for(m=0;m<16;){++m
a.B(B.ar[m])}for(l=0;l<=161;++l)a.B(B.au[l])},
aA(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.eu(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.P[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.aE(a,a2.a[0],a2.b[0])
else{n=B.a.gdu(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.aE(a,q[n],a2.b[n])
e.aE(a,A.pc(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.aE(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.u(j,4)
for(h=1;h<=i;++h)e.aE(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.gdu(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.aE(a,q[f],p[f])
e.aE(a,g>0?g:g+B.a.ab(1,n)-1,n)
l=k+1}if(m!==63)e.aE(a,q[0],p[0])
return s},
aE(a,b,c){var s,r,q=this
q.as=(B.a.ab(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.aB(q.as,s)&255
a.B(r)
if(r===255)a.B(0)}q.as=(q.as&B.a.ab(1,s)-1)>>>0}}
A.iB.prototype={
gk(a){return this.b}}
A.hl.prototype={
bb(){return"FrameType."+this.b}}
A.dI.prototype={
e2(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.c.v(d===$?e.x=A.b([],t.cd):d,e)
if(a8>4)throw A.e(A.mo("An Image can only have 1-4 channels."))
if(a8===3)a9=B.a_
else if(a8===4)a9=B.Z
else{s=a8===1?B.ah:B.ag
a9=s}if(a8===1)a9=B.ah
else if(a8===2)a9=B.ag
else if(a8===3){if(a9!==B.a_&&a9!==B.af)a9=B.a_}else if(a8===4)if(a9!==B.ac&&a9!==B.Z&&a9!==B.ad&&a9!==B.ae)a9=B.Z
if(b4<0||a5<0)A.v(A.aw("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.en(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.b5(s.gE(s))
q=J.di(b,c,null)
if(a1===B.y)b2=B.b.ap(b4*a8/8)
else if(a1===B.z){s=B.b.ap(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.C)s=B.b.ap(s/2)
else{p=B.bs.i(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gai()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.f.ak(r,m,m+n,A.ay(q,l,l+n))
if(a8===3&&a9===B.af)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
j.sD(j.gK())
j.sK(i)}else{s=a8===4
if(s&&a9===B.ad)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
h=j.gL()
g=j.gK()
j.sD(j.gA())
j.sL(g)
j.sK(h)
j.sA(i)}else if(s&&a9===B.ae)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
h=j.gL()
g=j.gK()
j.sD(j.gA())
j.sL(i)
j.sK(h)
j.sA(g)}else if(s&&a9===B.ac)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
h=j.gL()
g=j.gK()
f=j.gA()
j.sD(g)
j.sL(h)
j.sK(i)
j.sA(f)}}},
en(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.ap(a*d/8)
r=new A.dJ(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/8)
r=new A.dJ(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.ap(a*(d<<1>>>0)/8)
r=new A.dL(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/4)
r=new A.dL(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.ap(a*1.5):B.b.ap(a/2)
r=new A.dM(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/2)
r=new A.dM(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.dN(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.dN(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.dK(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.dK(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.eZ(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.eY(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.eW(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.eX(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.eT(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.eU(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.eV(new Float64Array(a*b*4*d),a,b,d)
break}},
q(a){var s=this
return"Image("+s.gbV()+", "+s.gbN()+", "+s.gJ().b+", "+s.gcC()+")"},
gbV(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gbN(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gJ(){var s=this.a
s=s==null?null:s.gJ()
return s==null?B.n:s},
gp(a){var s=this.a
return s.gp(s)},
gcC(){var s=this.a
s=s==null?null:s.gO()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aq.prototype={
gO(){return null}}
A.eT.prototype={
gJ(){return B.D},
gE(a){return B.v.gE(this.d)},
gai(){return this.a*this.c*2},
gp(a){return A.mF(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cf)||c.d!==this)c=A.mF(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.eU.prototype={
gJ(){return B.A},
gE(a){return B.u.gE(this.d)},
gp(a){return A.mG(this)},
gk(a){return this.d.byteLength},
gai(){return this.a*this.c*4},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cg)||c.d!==this)c=A.mG(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.eV.prototype={
gJ(){return B.B},
gE(a){return B.a3.gE(this.d)},
gk(a){return this.d.byteLength},
gp(a){return A.mH(this)},
gai(){return this.a*this.c*8},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.ch)||c.d!==this)c=A.mH(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.eW.prototype={
gJ(){return B.N},
gE(a){return B.a4.gE(this.d)},
gp(a){return A.mI(this)},
gk(a){return this.d.byteLength},
gai(){return this.a*this.c*2},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.ci)||c.d!==this)c=A.mI(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.eX.prototype={
gJ(){return B.O},
gE(a){return B.Q.gE(this.d)},
gai(){return this.a*this.c*4},
gp(a){return A.mJ(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cj)||c.d!==this)c=A.mJ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.eY.prototype={
gJ(){return B.M},
gE(a){return B.a5.gE(this.d)},
gai(){return this.a*this.c},
gp(a){return A.mK(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.ck)||c.d!==this)c=A.mK(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.dJ.prototype={
fI(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ln()
this.d=s},
gJ(){return B.y},
gk(a){var s=this.d
s===$&&A.R()
return s.byteLength},
gI(){var s=this.f
s=s==null?null:s.gI()
return s==null?1:s},
gE(a){var s=this.d
s===$&&A.R()
return B.f.gE(s)},
gp(a){return A.mL(this)},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cl)||c.f!==this)c=A.mL(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.a.u(s,3)
c.d=s&7
return c},
q(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gai(){return this.e},
gO(){return this.f}}
A.dK.prototype={
gJ(){return B.K},
gE(a){return B.v.gE(this.d)},
gI(){var s=this.e
s=s==null?null:s.gI()
return s==null?65535:s},
gai(){return this.a*this.c*2},
gp(a){return A.mM(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cm)||c.d!==this)c=A.mM(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gO(){return this.e}}
A.dL.prototype={
fJ(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ln()
this.d=s},
gJ(){return B.z},
gE(a){var s=this.d
s===$&&A.R()
return B.f.gE(s)},
gp(a){return A.mN(this)},
gk(a){var s=this.d
s===$&&A.R()
return s.byteLength},
gI(){var s=this.f
s=s==null?null:s.gI()
return s==null?3:s},
aj(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cn)||c.f!==this)c=A.mN(this)
c.a=a
c.b=b
s=c.gdv()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.a.u(q,3)
c.d=q&7
return c},
q(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gai(){return this.e},
gO(){return this.f}}
A.eZ.prototype={
gJ(){return B.L},
gE(a){return B.p.gE(this.d)},
gai(){return this.a*this.c*4},
gp(a){return A.mO(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.co)||c.d!==this)c=A.mO(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.dM.prototype={
fK(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ln()
this.d=s},
gJ(){return B.C},
gE(a){var s=this.d
s===$&&A.R()
return B.f.gE(s)},
gp(a){return A.mP(this)},
gk(a){var s=this.d
s===$&&A.R()
return s.byteLength},
gI(){var s=this.f
s=s==null?null:s.gI()
return s==null?15:s},
aj(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cp)||c.e!==this)c=A.mP(this)
c.a=a
c.b=b
s=c.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.a.u(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.a.u(a*r,3)}c.c=s
s=a*r
c.d=r>7?s&4:s&7
return c},
q(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gai(){return this.e},
gO(){return this.f}}
A.dN.prototype={
gJ(){return B.n},
gE(a){return B.f.gE(this.d)},
gai(){return this.a*this.c},
gp(a){return A.mQ(this)},
gk(a){return this.d.byteLength},
gI(){var s=this.e
s=s==null?null:s.gI()
return s==null?255:s},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cq)||c.d!==this)c=A.mQ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gO(){return this.e}}
A.cf.prototype={
X(){var s=this
return new A.cf(s.a,s.b,s.c,s.d)},
gJ(){return B.D},
gk(a){return this.d.c},
gO(){return null},
gI(){return 1},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.bz(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aa
r=r!=null?r:A.ao()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.bz(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aa
s=s!=null?s:A.ao()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aa
s=s!=null?s:A.ao()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bz(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.bz(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aa
s=s!=null?s:A.ao()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aa
s=s!=null?s:A.ao()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bz(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.bz(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aa
s=s!=null?s:A.ao()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aa
s=s!=null?s:A.ao()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.bz(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.bz(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/1},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cf){s=A.l(n,A.f(n).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=J.G(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cg.prototype={
X(){var s=this
return new A.cg(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 1},
gJ(){return B.A},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sA(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gT(){return this.gA()/1},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cg){s=A.l(n,A.f(n).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=J.G(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.ch.prototype={
X(){var s=this
return new A.ch(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 1},
gJ(){return B.B},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sA(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gT(){return this.gA()/1},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ch){s=A.l(n,A.f(n).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=J.G(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.ci.prototype={
X(){var s=this
return new A.ci(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 32767},
gJ(){return B.N},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=32767
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/32767},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ci){s=A.l(n,A.f(n).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=J.G(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cj.prototype={
X(){var s=this
return new A.cj(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 2147483647},
gJ(){return B.O},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=2147483647
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/2147483647},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cj){s=A.l(n,A.f(n).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=J.G(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.ck.prototype={
X(){var s=this
return new A.ck(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 127},
gJ(){return B.M},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=127
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/127},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ck){s=A.l(n,A.f(n).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=J.G(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cl.prototype={
X(){var s=this
return new A.cl(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gI(){var s=this.f.f
s=s==null?null:s.gI()
return s==null?1:s},
gJ(){return B.y},
gn(){return this},
l(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.a.u(q,3)}q=r.c
p=p.d
p===$&&A.R()
return q<p.byteLength},
cf(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.R()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.aB(s[q],p)&1},
ac(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.cf(a):0
else s=r.bq(this.cf(0),a)
return s},
bc(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.R()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.P(B.b.t(b),0,1)
if(!(r>=0&&r<8))return A.a(B.as,r)
o=B.as[r]
n=B.a.ab(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
i(a,b){return this.ac(b)},
m(a,b,c){return this.bc(b,c)},
gD(){return this.ac(0)},
sD(a){this.bc(0,a)},
gL(){return this.f.c===2?this.ac(0):this.ac(1)},
sL(a){this.bc(this.f.c===2?0:1,a)},
gK(){return this.f.c===2?this.ac(0):this.ac(2)},
sK(a){this.bc(this.f.c===2?0:2,a)},
gA(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.br(s.cf(0))
else{q=r.c
if(q===2)r=s.ac(1)
else r=q<4?r.gI():s.ac(3)}return r},
sA(a){this.bc(this.f.c===2?1:3,a)},
gT(){return this.gA()/this.f.gI()},
gV(){return this.f.c===2?this.ac(0):A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cl){s=A.l(p,A.f(p).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.ac(0)!==s.i(b,0))return!1
if(q>1){if(p.ac(1)!==s.i(b,1))return!1
if(q>2){if(p.ac(2)!==s.i(b,2))return!1
if(q>3)if(p.ac(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cm.prototype={
X(){var s=this
return new A.cm(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gI(){var s=this.d.e
s=s==null?null:s.gI()
return s==null?65535:s},
gJ(){return B.K},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
an(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.bq(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
i(a,b){return this.an(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.dU(r[s])
r=s}return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>1){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.dT(q[s])
q=s}return q},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>2){q=q.d
p=r.c+2
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.dS(q[s])
q=s}return q},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>3){q=q.d
p=r.c+3
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=q.gI()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.br(q[s])
q=s}return q},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/this.d.gI()},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cm){s=A.l(p,A.f(p).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.an(0)!==s.i(b,0))return!1
if(q>1){if(p.an(1)!==s.i(b,1))return!1
if(q>2){if(p.an(2)!==s.i(b,2))return!1
if(q>3)if(p.an(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cn.prototype={
X(){var s=this
return new A.cn(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gI(){var s=this.f.f
s=s==null?null:s.gI()
return s==null?3:s},
gJ(){return B.z},
gdv(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gdv()
s.d=r&7
s.c=s.e+B.a.u(r,3)}r=s.c
q=q.d
q===$&&A.R()
return r<q.length},
cg(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.R()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aB(s[r],q)&3},
ad(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.cg(a):0
else s=r.bq(this.cg(0),a)
return s},
bd(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.R()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.P(B.b.t(b),0,3)
o=B.a.u(r,1)
if(!(o<4))return A.a(B.am,o)
n=B.am[o]
o=B.a.ab(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
i(a,b){return this.ad(b)},
m(a,b,c){return this.bd(b,c)},
gD(){return this.ad(0)},
sD(a){this.bd(0,a)},
gL(){return this.f.c===2?this.ad(0):this.ad(1)},
sL(a){this.bd(this.f.c===2?0:1,a)},
gK(){return this.f.c===2?this.ad(0):this.ad(2)},
sK(a){this.bd(this.f.c===2?0:2,a)},
gA(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.br(s.cg(0))
else{q=r.c
if(q===2)r=s.ad(1)
else r=q<4?r.gI():s.ad(3)}return r},
sA(a){this.bd(this.f.c===2?1:3,a)},
gT(){return this.gA()/this.f.gI()},
gV(){return this.f.c===2?this.ad(0):A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cn){s=A.l(p,A.f(p).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.ad(0)!==s.i(b,0))return!1
if(q>1){if(p.ad(1)!==s.i(b,1))return!1
if(q>2){if(p.ad(2)!==s.i(b,2))return!1
if(q>3)if(p.ad(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.co.prototype={
X(){var s=this
return new A.co(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 4294967295},
gJ(){return B.L},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=4294967295
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.t(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/4294967295},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.co){s=A.l(n,A.f(n).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=J.G(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cp.prototype={
X(){var s=this
return new A.cp(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.e.f},
gI(){var s=this.e.f
s=s==null?null:s.gI()
return s==null?15:s},
gJ(){return B.C},
gn(){return this},
l(){var s,r,q,p=this,o=p.e
if(++p.a===o.a){p.a=0
s=++p.b
p.d=0
p.c=s*o.e
return s<o.b}r=o.c
s=o.f!=null||r===1
q=p.d
if(s){s=q+4
p.d=s
if(s>7){p.d=0;++p.c}}else{s=p.d=q+(r<<2>>>0)
while(s>7){s-=8
p.d=s;++p.c}}s=p.c
o=o.d
o===$&&A.R()
return s<o.length},
ci(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.R()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aB(s[r],q)&15},
ae(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.ci(a):0
else s=r.bq(this.ci(0),a)
return s},
be(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.R()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.P(B.b.t(b),0,15)
o=r===4?15:240
n=B.a.ab(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
i(a,b){return this.ae(b)},
m(a,b,c){return this.be(b,c)},
gD(){return this.ae(0)},
sD(a){this.be(0,a)},
gL(){return this.e.c===2?this.ae(0):this.ae(1)},
sL(a){this.be(this.e.c===2?0:1,a)},
gK(){return this.e.c===2?this.ae(0):this.ae(2)},
sK(a){this.be(this.e.c===2?0:2,a)},
gA(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.br(s.ci(0))
else{q=r.c
if(q===2)r=s.ae(1)
else r=q<4?r.gI():s.ae(3)}return r},
sA(a){this.be(this.e.c===2?1:3,a)},
gT(){return this.gA()/this.e.gI()},
gV(){return this.e.c===2?this.ae(0):A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cp){s=A.l(p,A.f(p).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){q=p.e.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.ae(0)!==s.i(b,0))return!1
if(q>1){if(p.ae(1)!==s.i(b,1))return!1
if(q>2){if(p.ae(2)!==s.i(b,2))return!1
if(q>3)if(p.ae(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cq.prototype={
X(){var s=this
return new A.cq(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gI(){var s=this.d.e
s=s==null?null:s.gI()
return s==null?255:s},
gJ(){return B.n},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
an(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.bq(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
i(a,b){return this.an(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(B.b.P(c,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.dU(r[s])
r=s}return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(B.b.P(a,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>1){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.dT(q[s])
q=s}return q},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(B.b.P(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.t(B.b.P(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>2){q=q.d
p=r.c+2
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.dS(q[s])
q=s}return q},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(B.b.P(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.t(B.b.P(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>3){q=q.d
p=r.c+3
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=255}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.br(q[s])
q=s}return q},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.t(B.b.P(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.t(B.b.P(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/this.d.gI()},
gV(){return this.d.c===2?this.gD():A.Y(this)},
gp(a){return new A.S(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cq){s=A.l(p,A.f(p).h("d.E"))
s=A.r(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.r(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.an(0)!==s.i(b,0))return!1
if(q>1){if(p.an(1)!==s.i(b,1))return!1
if(q>2){if(p.an(2)!==s.i(b,2))return!1
if(q>3)if(p.an(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.r(s)},
ag(a){return A.b1(this,null,a,null)},
$ip:1,
$iw:1,
$iq:1}
A.cX.prototype={
X(){return new A.cX()},
gk(a){return 0},
gI(){return 0},
gJ(){return B.n},
gO(){return null},
i(a,b){return 0},
m(a,b,c){},
gD(){return 0},
sD(a){},
gL(){return 0},
sL(a){},
gK(){return 0},
sK(a){},
gA(){return 0},
sA(a){},
gT(){return 0},
gV(){return 0},
gn(){return this},
l(){return!1},
N(a,b){if(b==null)return!1
return b instanceof A.cX},
gC(a){return 0},
gp(a){return new A.S(this)},
ag(a){return this},
$ip:1,
$iw:1,
$iq:1}
A.hn.prototype={
q(a){return"ImageException: "+this.a}}
A.hG.prototype={
B(a){var s,r=this,q=r.a
if(q===r.c.length)r.d_(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
dR(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.d_(r)
r=p.c
q=p.a
B.f.ak(r,q,q+s,a)
p.a+=s},
a7(a){var s=this
if(s.b){s.B(B.a.u(a,8)&255)
s.B(a&255)
return}s.B(a&255)
s.B(B.a.u(a,8)&255)},
aR(a){var s=this
if(s.b){s.B(B.a.u(a,24)&255)
s.B(B.a.u(a,16)&255)
s.B(B.a.u(a,8)&255)
s.B(a&255)
return}s.B(a&255)
s.B(B.a.u(a,8)&255)
s.B(B.a.u(a,16)&255)
s.B(B.a.u(a,24)&255)},
d_(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.f.ak(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.dj.prototype={
cu(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.lo(),b0=$.oh(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.e(A.P("Pattern matching error"))
r=A.by(b6,0)
q=A.by(b6,4)
p=A.by(b6,8)
o=A.by(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.by(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.by(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.by(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.by(b6,h)
if(3>=a7)return A.a(a6,3)
o=(o^g^a6[3])>>>0
for(f=4;f<a8;f+=4,p=a4,q=a3,r=a2){g=r>>>24
e=s.length
if(!(g<e))return A.a(s,g)
g=s[g]
d=q>>>16&255
c=b3.length
if(!(d<c))return A.a(b3,d)
d=b3[d]
b=p>>>8&255
a=b1.length
if(!(b<a))return A.a(b1,b)
b=b1[b]
a0=o&255
a1=b5.length
if(!(a0<a1))return A.a(b5,a0)
a2=(g^d^b^b5[a0]^a6[f])>>>0
a0=q>>>24
if(!(a0<e))return A.a(s,a0)
a0=s[a0]
b=p>>>16&255
if(!(b<c))return A.a(b3,b)
b=b3[b]
d=o>>>8&255
if(!(d<a))return A.a(b1,d)
d=b1[d]
g=r&255
if(!(g<a1))return A.a(b5,g)
a3=(a0^b^d^b5[g]^a6[f+1])>>>0
g=p>>>24
if(!(g<e))return A.a(s,g)
g=s[g]
d=o>>>16&255
if(!(d<c))return A.a(b3,d)
d=b3[d]
b=r>>>8&255
if(!(b<a))return A.a(b1,b)
b=b1[b]
a0=q&255
if(!(a0<a1))return A.a(b5,a0)
a4=(g^d^b^b5[a0]^a6[f+2])>>>0
a0=o>>>24
if(!(a0<e))return A.a(s,a0)
a0=s[a0]
e=r>>>16&255
if(!(e<c))return A.a(b3,e)
e=b3[e]
c=q>>>8&255
if(!(c<a))return A.a(b1,c)
c=b1[c]
a=p&255
if(!(a<a1))return A.a(b5,a)
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.h4(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.bv()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.bv()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.bv()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.bv()
o=(g^d)>>>0
A.h2(b6,k,a2)
A.h2(b6,j,a3)
A.h2(b6,i,a4)
A.h2(b6,h,o)}}}
A.h4.prototype={
$4(a,b,c,d){var s,r,q,p=this.a,o=a>>>24,n=p.length
if(!(o<n))return A.a(p,o)
o=p[o]
s=b>>>16&255
if(!(s<n))return A.a(p,s)
s=p[s]
r=c>>>8&255
if(!(r<n))return A.a(p,r)
r=p[r]
q=d&255
if(!(q<n))return A.a(p,q)
return(o<<24|s<<16|r<<8|p[q])>>>0},
$S:31}
A.h1.prototype={
$1(a){var s,r,q,p=$.lo(),o=a>>>24,n=p.length
if(!(o<n))return A.a(p,o)
o=p[o]
s=a>>>16&255
if(!(s<n))return A.a(p,s)
s=p[s]
r=a>>>8&255
if(!(r<n))return A.a(p,r)
r=p[r]
q=a&255
if(!(q<n))return A.a(p,q)
return(o<<24|s<<16|r<<8|p[q])>>>0},
$S:0}
A.h3.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:81}
A.eJ.prototype={
q(a){return this.b.q(0)},
dL(a,b,c){var s=this,r=s.a.aY(a,b),q=r.a,p=r.b,o=new A.hc(),n=new A.hb()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
bQ(a,b){return this.dL(a,b,0)},
f5(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.gj.a(a)
s=e.b
r=A.h8(b)+" RG "+B.b.av(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.a1)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.dL(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.a2(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.c.c_(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.P("Pattern matching error"))
if(typeof f!=="number")return f.R()
if(typeof h!=="number")return A.H(h)
if(typeof i!=="number")return i.R()
if(typeof g!=="number")return A.H(g)
e.ba(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.a2(o[l],B.c.gaH(o),"l")
s.a+="S\n"}},
f3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.gj.a(a)
s=this.b
r=A.h8(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.a1)(a),++q){p=a[q]
o=p.length
n=o===4
m=i
l=i
k=i
if(n){if(0>=o)return A.a(p,0)
j=p[0]
if(1>=o)return A.a(p,1)
m=p[1]
if(2>=o)return A.a(p,2)
l=p[2]
if(3>=o)return A.a(p,3)
k=p[3]}else j=i
if(!n)throw A.e(A.P("Pattern matching error"))
if(typeof k!=="number")return k.aa()
p=B.b.av(B.b.P(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.R()
p=m+k*c
A.X(j)
this.a2(j,p,"m")
if(typeof l!=="number")return A.H(l)
this.a2(j+l,p,"l")
s.a+="S\n"}},
f4(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
t.H.a(a)
f.a=f.b=f.c=f.d=null
s=a.length
r=s===4
q=null
if(r){if(0>=s)return A.a(a,0)
p=f.d=a[0]
if(1>=s)return A.a(a,1)
o=a[1]
f.c=o
if(2>=s)return A.a(a,2)
f.b=a[2]
if(3>=s)return A.a(a,3)
f.a=a[3]
s=o
q=s
s=p}else s=null
if(!r)throw A.e(A.P("Pattern matching error"))
n=new A.h9(f)
m=new A.ha(f)
h.bQ(s,q)
h.bQ(f.d+f.b,f.c+f.a)
s=h.b
r=A.h8(b)+" rg "+A.h8(A.oW(b))+" RG "+B.b.av(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.a2(A.X(r),A.X(q),"m")
q=n.$1(16)
r=m.$1(1)
h.a2(A.X(q),A.X(r),g)
h.ba(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.a2(A.X(r),A.X(q),g)
h.ba(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.a2(A.X(q),A.X(r),g)
r=n.$1(5)
q=m.$1(19)
h.a2(A.X(r),A.X(q),g)
q=n.$1(5)
r=m.$1(15)
h.a2(A.X(q),A.X(r),g)
r=n.$1(4)
q=m.$1(15)
h.a2(A.X(r),A.X(q),g)
h.ba(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.a2(A.X(q),A.X(r),g)
h.ba(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.by,B.bz,B.bx],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.a2(A.X(j),A.X(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.a2(A.X(p),A.X(i),g)}s.a+="S\n"},
ba(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.a2(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.a2(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.a2(c,d,"c")},
a2(a,b,c){var s,r,q
this.c=new A.Q(a,b)
s=this.a.aY(a,b)
r=this.b
q=B.b.av(s.a,3)+" "+B.b.av(s.b,3)+" "+c+"\n"
r.a+=q}}
A.hc.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:26}
A.hb.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:26}
A.h9.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:20}
A.ha.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:20}
A.lb.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.A)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bp,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)B.c.S(l,a.Z(m,new A.la(o,m),n))
return l},
$S:21}
A.la.prototype={
$1(a){return A.qS(this.a,a,this.b)},
$S:40}
A.kr.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.aR)
s=A.C(h,t.av)
r=new A.ks(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.a1)(h),++p){o=h[p]
n=o.i(0,"page")
n.toString
B.c.v(r.$1(B.b.t(A.aJ(n))).a,o)}for(h=this.b.gaF(),q=h.a,n=A.f(h),h=new A.c9(q.gp(q),h.b,n.h("c9<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.nK(l)
if(!q.M(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.fE(q,q.r,A.f(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.nK(n==null?q.a(n):n)
r.$1(i.a).c.v(0,i.b)}s.a4(0,new A.kq(a))
return a.az()},
$S:7}
A.ks.prototype={
$1(a){var s,r
this.a.dz(a)
s=this.b
r=s.i(0,a)
if(r==null){r=t.S
r=new A.bP(A.b([],t.e2),A.C(r,t.N),A.c7(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:50}
A.kq.prototype={
$2(a,b){return A.qe(this.a,A.j(a),t.av.a(b))},
$S:37}
A.bP.prototype={}
A.b_.prototype={
gc0(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.lm()
r.d=s
q=s}return q},
gbn(){var s=this.gc0(),r=B.a2.i(0,s)
if(r==null)s=B.bE.M(0,s)?"other":null
else s=r
return s},
gdw(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gc0()!==3&&!s.bM("Cap")},
bM(a){return!J.A(A.cW(this.a,a,new A.i4(this),t.S),0)},
bS(a){return A.cW(this.a,a,new A.ih(this),t.N)},
b5(a,b){return!J.A(A.cW(this.a,a,new A.ia(this,b),t.S),0)},
gdF(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gfp(){return A.cV(this.a,new A.i7(this))},
cB(a){var s,r=this.a,q=t.S,p=A.cW(r,a,new A.i6(this),q)
if(J.A(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.j(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bW()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.j(p)],t.a),t.n)}},
ft(a){var s,r,q=null,p=this.a,o=A.ar(p,16,new A.i8(this),t.H),n=J.G(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.i(o,0)
l=n.i(o,1)
k=n.i(o,2)
j=n.i(o,3)}else s=q
if(!m)throw A.e(A.P("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bI(s,l,k,j)
r=a.bT(Math.min(A.bv(s),A.bv(k)),Math.max(A.bv(l),A.bv(j)))
if(typeof s!=="number")return s.bZ()
if(typeof k!=="number")return A.H(k)
if(typeof l!=="number")return l.bZ()
if(typeof j!=="number")return A.H(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
fn(a){var s,r,q,p,o,n,m=A.b([],t.x)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.ar(s,32,new A.i5(this,n,a),o))
return m},
dZ(a){var s,r,q,p,o,n,m,l=new A.ic(this,a),k=A.b([],t.x)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.a6(n)
if(m!==0)k.push(n)}return k},
gdY(){return A.ar(this.a,12,new A.ib(this),t.i)},
fA(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.ar(s,16,new A.ie(this),r)},
bh(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.bM(p))o.b5(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.i4.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:0}
A.ih.prototype={
$1(a){var s=this.a
return A.cV(s.a,new A.ig(s,a))},
$S:22}
A.ig.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:4}
A.ia.prototype={
$1(a){var s=this.a
return A.lA(s.a,this.b,new A.i9(s,a),t.S)},
$S:0}
A.i9.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:0}
A.i7.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:4}
A.i6.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:0}
A.i8.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bI(r,a,4)},
$S:6}
A.i5.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bI(f,a,8)
g=s.length
f=g===8
r=h
q=h
p=h
o=h
n=h
m=h
l=h
if(f){if(0>=g)return A.a(s,0)
k=s[0]
if(1>=g)return A.a(s,1)
r=s[1]
if(2>=g)return A.a(s,2)
q=s[2]
if(3>=g)return A.a(s,3)
p=s[3]
if(4>=g)return A.a(s,4)
o=s[4]
if(5>=g)return A.a(s,5)
n=s[5]
if(6>=g)return A.a(s,6)
m=s[6]
if(7>=g)return A.a(s,7)
l=s[7]}else k=h
if(!f)throw A.e(A.P("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.c.aS(j)
i=A.b([r,p,n,l],g)
B.c.aS(i)
return this.c.bI(B.c.gaG(j),B.c.gaG(i),B.c.gaH(j),B.c.gaH(i))},
$S:6}
A.ic.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.ar(n,m*8,new A.id(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.G(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.bT(s.i(l,q),s.i(l,q+1))
B.c.S(n,A.b([p.a,p.b],o))}return n},
$S:6}
A.id.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bI(r,a,q*2)},
$S:6}
A.ib.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.c.gaH(A.bI(q,a,3))
r=A.ak("(?:^|\\s)(\\d*\\.?\\d+)\\s+w\\s").cv(r.gfp())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.rp(s)},
$S:48}
A.ie.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.a9(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:0}
A.jY.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gbn()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.bM("IRT")
r=a.cB("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.bS("Contents")
p=A.ak("\\r\\n|\\r")
o=A.aM(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.ft(n)
l=a.fn(n)
n=a.dZ(n)
k=e==="drawing"?a.gdY():1
j=a.fA()
i=a.bS("T")
h=A.nM(a.bS("M"))
if(h==null)h=A.nM(a.bS("CreationDate"))
g.c.m(0,q,A.ah(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gdw(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:8}
A.jp.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.hy(new A.af(r,A.f(r).h("af<1>")),j),r.S(0,s.a),r=A.fE(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.S)
if(!A.fU(l,a,p,new A.jo(s,p)))throw A.e(B.S)}r=s.a
if(r.a!==0)A.qW(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.v(new A.bE("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.df(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.a1)(k),++n)A.q0(l,a,o,k[n])},
$S:5}
A.jo.prototype={
$1(a){var s,r,q,p
if(a.gbn()==null)throw A.e(B.S)
s=this.a.b.i(0,this.b)
if(s!=null){if(!a.gdw())A.v(B.aL)
r=A.ak("\\r\\n|\\n")
q=!1
if(a.b5("Contents",A.aM(s,r,"\r")))if(a.b5("M",A.nU(new A.aB(Date.now(),0,!1)))){if(a.bM("RC")){p=B.az.el(s,0,s.length)
r=p==null?s:p
r=a.b5("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.aM(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.v(B.b7)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.b_)},
$S:8}
A.jq.prototype={
$1(a){return J.A(t.cv.a(a).i(0,"kind"),"highlight")},
$S:58}
A.k2.prototype={
$1(a){var s,r,q,p=this,o=a.cB(a.gc0()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].v(0,o)}q=a.cB("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].v(0,p.b)}},
$S:8}
A.k3.prototype={
$2(a,b){A.j(a)
return A.j(b)-a},
$S:4}
A.k4.prototype={
$1(a){return a.bh(0)},
$S:8}
A.jd.prototype={
$1(a){return B.a2.i(0,A.j(a))===this.a},
$S:1}
A.je.prototype={
$0(){return A.v(B.q)},
$S:18}
A.jf.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.a.a8(J.a6(this.c),2)],t.a),t.S)+1},
$S:0}
A.jg.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:0}
A.jh.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:0}
A.ji.prototype={
$2(a,b){A.am(a)
A.am(b)
if(b.length!==0&&!this.a.b5(a,b))throw A.e(B.q)},
$S:61}
A.jj.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:0}
A.jL.prototype={
$1(a){return this.a.Z(this.b,new A.jN(this.c,t.eV.a(a)),t.o)},
$S:74}
A.jN.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.fU(s,a,o,new A.jM(p,o))},
$S:3}
A.jM.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:8}
A.jJ.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gbn()==null||b.gdF())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:25}
A.jK.prototype={
$2(a,b){var s=this.a.i(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gdF())throw A.e(B.q)},
$S:25}
A.jX.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.aV(s==null?""+b:s,null)},
$S:4}
A.e4.prototype={}
A.iN.prototype={
i(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.b1)
s=q.c
r=s.i(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.aP(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
b0(){var s,r,q,p,o,n,m
for(s=this.c,s=new A.ag(s,s.r,s.e,A.f(s).h("ag<2>")),r=t.a,q=t.n;s.l();){p=s.d
o=p.d
if(o!==0){n=p.a
n.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
m=n.b.aQ(0,o)
if(m!=null)n.j("free",A.b([m],r),q)}p.d=0
o=p.a
o.j("FPDF_CloseDocument",A.b([p.b],r),q)
p=p.c
if(p!==0)o.j("free",A.b([p],r),q)}}}
A.jt.prototype={
$1(a){return A.j(a)+1},
$S:0}
A.ju.prototype={
$0(){return 0},
$S:38}
A.jw.prototype={
$2(a,b){var s,r,q,p=this
t.L.a(a)
t.f5.a(b)
s=J.G(a)
if(s.gH(a))return
r=p.b
q=p.c
if(b==null)A.fT(r,a,q)
else A.an(A.e3(p.d.a),new A.jB(r,a,b,q),t.P)
B.c.S(p.e,s.aP(a,new A.jC(p.a),t.S))},
$S:39}
A.jB.prototype={
$1(a){var s,r,q,p=this,o=p.b
A.fT(p.a,o,a)
p.c.$1(a)
s=A.b([],t.t)
for(r=J.G(o),q=0;q<r.gk(o);++q)s.push(q)
A.fT(a,s,p.d)},
$S:14}
A.jC.prototype={
$1(a){var s
A.j(a)
s=this.a.a.i(0,a)
s.toString
return s},
$S:0}
A.jx.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.f8.a(b)
s=a.aX(a)
for(r=A.V(s),q=r.c,r=r.h("bn<1>"),p=0;p<s.length;p+=20){o=new A.bn(s,p,null,r)
o.cM(s,p,null,q)
b.$1(o.fz(0,20).aX(0))}},
$S:41}
A.jy.prototype={
$1(a){var s,r,q,p,o,n
t.Y.a(a)
s=this.a
r=A.b([],t.t)
for(q=J.as(a),p=q.gp(a),o=this.b;p.l();){n=p.gn()
if(!o.M(0,n))r.push(n)}s.$2(r,null)
this.c.$2(q.aZ(a,o.gbH(o)),new A.jA(s))},
$S:42}
A.jA.prototype={
$1(a){t.L.a(a)
this.a.$2(a,new A.jz(a))},
$S:13}
A.jz.prototype={
$1(a){return A.nz(a,this.a.length)},
$S:27}
A.jv.prototype={
$1(a){var s,r
t.L.a(a)
s=A.rc(this.a,a)
r=A.V(a)
B.c.S(this.b,new A.al(a,r.h("y(1)").a(new A.jr(s)),r.h("al<1>")))
this.c.$2(s,new A.js(s))},
$S:13}
A.jr.prototype={
$1(a){return!J.m9(this.a,A.j(a))},
$S:1}
A.js.prototype={
$1(a){var s,r,q
for(s=this.a,r=J.G(s),q=0;q<r.gk(s);++q)A.o0(a,q)
A.nz(a,r.gk(s))},
$S:27}
A.kn.prototype={
$1(a){var s,r,q=this.a,p=this.b
A.fT(q,p,a)
s=A.nt(a)
if(s===0)return B.a1
for(r=0;r<p.length;++r)A.o0(a,r)
return A.an(A.e3(q.a),new A.km(a,p,s,q),t.L)},
$S:28}
A.km.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.fT(m.a,k,a)
if(A.nt(a)===m.c)return B.a1
l=A.b([],l)
for(k=A.ho(s,0,t.S),s=J.O(k.a),q=k.b,k=new A.aD(s,q,A.f(k).h("aD<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.Q(q+o,s.gn()):A.v(A.ax())
n=o.b
if(A.m4(A.eC(a,o.a,0,!1),A.eC(p,n,0,!1)))l.push(n)}return l},
$S:28}
A.jU.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.a6(s.d),s.e],t.a),t.S)},
$S:0}
A.jG.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.lX(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)
this.b.v(0,this.c)},
$S:5}
A.jR.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.ar(q,16,new A.jQ(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.a.a5(s.e+this.c,4)],t.a),t.n)},
$S:3}
A.jQ.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:5}
A.jS.prototype={
$1(a){return A.df(this.a.a,a)},
$S:10}
A.k0.prototype={
$1(a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a9.a,a6=a9.b,a7=t.a,a8=t.S
if(a5.j("FPDF_GetFormType",A.b([a6],a7),a8)===2)throw A.e(B.ai)
s=this.a
r=s.a
q=a5.j("FPDF_GetPageCount",A.b([a6],a7),a8)
p=A.C(a8,a8)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.e3,k=A.ho(m,0,l),j=J.O(k.a),i=k.b,k=new A.aD(j,i,A.f(k).h("aD<1>"));k.l();){h=k.c
h=h>=0?new A.Q(i+h,j.gn()):A.v(A.ax())
g=h.a
f=h.b
if(f.a===0&&!p.F(f.b))p.m(0,f.b,g)
else B.c.v(n,g)}if(!(m.length===q&&new A.aF(p,p.$ti.h("aF<1,2>")).ao(0,new A.jZ()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a9.f0(e))k.push(e)
d=A.p6(new A.al(k,t.fT.a(p.gf1()),t.dD),a8)
if(d!=null)throw A.e(A.a7("Page "+(d+1)+" is damaged. Delete it too, and then the others can be changed.",B.e,null))
if(k.length!==0&&a5.j("FPDF_GetSecurityHandlerRevision",A.b([a6],a7),a8)>=0)throw A.e(A.a7("Page "+(B.c.gaG(k)+1)+" is damaged, so the pages of this file cannot be changed.",B.e,null))
if(k.length!==0)return A.ny(s,m)}c=A.lL(s,m,n,a9,!1)
for(e=q-1,a5=t.n;e>=0;--e)if(!p.F(e))r.j("FPDFPage_Delete",A.b([a6,e],a7),a5)
a5=A.b([],o)
for(e=0;e<q;++e){a6=p.i(0,e)
if(a6!=null)a5.push(a6)}B.c.S(a5,c)
b=!A.f3(a5.length,a8).ao(0,new A.k_(a5))&&A.qr(a9)
a=A.nL(a9,a5)
a0=A.ly(n,a8)
for(a5=A.ho(m,0,l),a6=J.O(a5.a),a7=a5.b,a5=new A.aD(a6,a7,A.f(a5).h("aD<1>")),a8=!b;a5.l();){o=a5.c
o=o>=0?new A.Q(a7+o,a6.gn()):A.v(A.ax())
a1=o.a
f=o.b
e=f.b
a2=f.c
o=!a0.M(0,a1)
if(o&&!a.M(0,a1)&&B.a.a5(a2,4)===0)continue
a3=s.i(0,f.a)
a4=A.nB(a3,e)
A.lN(a9,a1,a4,a2)
if(!o||!a.M(0,a1)||a8)continue
if(!A.m4(A.eC(a9,a1,a2,!1),A.eC(a3,e,0,!1))){A.qX(s,m,a1,a9)
A.lN(a9,a1,a4,a2)}}return a9.az()},
$S:7}
A.jZ.prototype={
$1(a){t.gM.a(a)
return a.a===a.b},
$S:46}
A.k_.prototype={
$1(a){var s
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]===a},
$S:1}
A.jT.prototype={
$1(a){var s=this.a,r=t.cz.a(a).b.index,q=B.j.aL(s,B.j.dJ(s," obj",r),r)
return B.j.M(q,"/Parent")&&B.j.M(q,"/Resources")},
$S:47}
A.jW.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.k5.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.jP.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.nL(a,A.lL(o,n,A.f3(n.length,t.S),a,!0))
for(n=A.ho(n,0,t.e3),s=J.O(n.a),r=n.b,n=new A.aD(s,r,A.f(n).h("aD<1>"));n.l();){q=n.c
q=q>=0?new A.Q(r+q,s.gn()):A.v(A.ax())
p=q.b
A.lN(a,q.a,A.nB(o.i(0,p.a),p.b),p.c)}return a.az()},
$S:7}
A.dH.prototype={}
A.aR.prototype={
fd(a){var s,r,q,p,o,n,m,l,k,j,i,h,g={}
t.H.a(a)
g.a=g.b=null
s=this.c
r=s.a
g.b=s.b
g.a=s.c
q=new A.hS(g,this)
p=new A.hT(g,this)
o=J.G(a)
n=q.$1(o.i(a,0))
m=q.$1(o.i(a,0)+o.i(a,2))
l=p.$1(o.i(a,1))
k=r.length
for(;;){j=p.$1(o.i(a,1)+o.i(a,3))
if(typeof j!=="number")return A.H(j)
if(!(l<j))break
for(j=l*g.b,i=n;i<m;++i){h=(j+i)*4+3
if(!(h>=0&&h<k))return A.a(r,h)
if(r[h]>127)return!0}++l}return!1}}
A.hS.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
r=r[2]
q=this.a.b
return B.a.P(B.b.ah((a-s)/r*q),0,q)},
$S:15}
A.hT.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
r=r[3]
q=this.a.a
return B.a.P(B.b.ah((a-s)/r*q),0,q)},
$S:15}
A.ew.prototype={
gfe(){return""+this.c+":"+this.d},
gbn(){var s=B.k.i(0,this.f)
s.toString
return s},
gfj(){var s=this.f,r=B.k.i(0,s)
r.toString
if(r!=="comboBox"){s=B.k.i(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gbk(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gU(),q.e],t.a),t.S)
q.r!==$&&A.lm()
q.r=r
p=r}return p},
gcA(){return(this.gbk()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gdI(){var s=B.k.i(0,this.f)
s.toString
return s==="text"&&(this.gbk()&4096)!==0},
gcz(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gU(),this.e],t.a),t.S)!==0},
gam(){var s,r=this,q=r.w
if(q===$){s=A.cV(r.a.a,new A.j4(r))
r.w!==$&&A.lm()
r.w=s
q=s}return q},
gfB(){var s=this.f,r=B.k.i(0,s)
r.toString
if(r!=="checkBox"){s=B.k.i(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.cV(this.a.a,new A.j6(this)):""},
gcD(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h===$){s=i.f
r=B.k.i(0,s)
r.toString
if(r!=="comboBox"){s=B.k.i(0,s)
s.toString
s=s==="listBox"}else s=!0
if(s){s=A.b([],t.s)
r=i.a
q=r.a
p=i.e
o=t.a
n=t.S
m=r.b
l=0
for(;;){k=r.d
if(k===0){k=r.d=q.bR(m)
if(k===0)A.v(B.J)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.cV(q,new A.j5(i,l)));++l}j=s}else j=B.e
i.x!==$&&A.lm()
h=i.x=j}return h},
gbU(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gcD(),m<l.length;++m){k=p.d
if(k===0){k=p.d=o.bR(n)
if(k===0)A.v(B.J)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.k.i(0,s)
r.toString
if(r!=="checkBox"){s=B.k.i(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.cV(o,new A.j7(j))},
gfa(){return A.ar(this.a.a,4,new A.j3(this),t.cD)},
ey(a){return!J.A(A.cW(this.a.a,a,new A.iZ(this),t.S),0)},
gd5(){return A.cW(this.a.a,"MaxLen",new A.j0(this),t.w)},
eF(){var s,r,q,p=this
if(p.gcA()||(p.gbk()&8388608)!==0)return null
p.cl(B.j.aa("i",5000))
s=p.a
r=s.a
q=A.cV(r,new A.j1(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return q>0&&q<5000?q:null},
c8(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gU(),this.e],t.a),t.S)===0)throw A.e(A.a7('The field "'+this.gam()+'" cannot be filled in.',B.e,null))},
cl(a){var s,r,q=this
q.c8()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gU(),q.b],t.a),t.S)
A.lA(r,a,new A.j2(q),t.o)},
eO(a){var s,r,q,p,o=this
if(o.gcz()===a)return
o.c8()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gU(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gU()],q),p)
if(o.gcz()===a)return
throw A.e(A.a7(o.gbn()==="radioButton"&&!a?'One choice of "'+o.gam()+'" has to stay selected.':'The field "'+o.gam()+'" cannot be changed.',B.e,null))},
ec(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gcD(),h=B.c.bl(i,a)
if(h<0){i=B.k.i(0,k.f)
i.toString
if(i!=="comboBox"||(k.gbk()&262144)===0)throw A.e(A.a7('"'+a+'" is not one of the choices of "'+k.gam()+'".',B.e,null))
return k.de(a)}k.c8()
if((k.gbk()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.d
if(l===0){l=p.d=o.bR(n)
if(l===0)A.v(B.J)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gU(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gU()],r),q)
if(k.gbU()!==a)throw A.e(A.a7('The field "'+k.gam()+'" cannot be changed.',B.e,null))},
de(a){var s,r,q,p,o=this,n="\\r\\n|\\r|\\n",m=A.ak("[\u2018\u2019\u201a\u2032]")
m=A.aM(a,m,"'")
s=A.ak("[\u201c\u201d\u201e\u2033]")
m=A.aM(m,s,'"')
s=A.ak("[\u2010-\u2015\u2212]")
m=A.aM(m,s,"-")
s=A.ak("[\xa0\u2000-\u200a\u202f]")
m=A.aM(m,s," ")
s=A.ak("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
m=A.aM(m,s,"")
m=A.aM(m,"\u2026","...")
s=A.ak(n)
r=o.gdI()?"\r":" "
q=A.aM(m,s,r)
if(o.gbU()===q)return
if(!o.eb(q)){m=o.gam()
s=o.gfj()?null:"letters"
throw A.e(A.a7('The field "'+m+'" cannot show these letters. Put the text on the page instead.',B.e,s))}p=o.gd5()
if(p!=null&&new A.cs(q).gk(0)>p)throw A.e(A.a7('The field "'+o.gam()+'" has room for only '+A.D(p)+" characters.",B.e,null))
o.cl(q)
m=o.a
m.a.j("FORM_ForceToKillFocus",A.b([m.gU()],t.a),t.S)
m=o.gbU()
s=A.ak(n)
m=A.aM(m,s,"\n")
s=A.ak(n)
if(m!==A.aM(q,s,"\n"))throw A.e(A.a7('The text does not fit in the field "'+o.gam()+'".',B.e,null))},
eb(a){var s,r,q,p=new A.iY()
if(new A.cs(a).af(0,new A.iT(p)))return!1
s=t.al
r=s.h("al<d.E>")
q=A.hy(new A.al(new A.cs(a),s.h("y(d.E)").a(new A.iU(p)),r),r.h("d.E"))
if(q.a===0)return!0
p=new A.iW(this)
return q.ao(0,new A.iV(p.$1(" "),p))}}
A.j4.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:4}
A.j6.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:4}
A.j5.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gU(),s.e,this.b,a,b],t.a),t.S)},
$S:4}
A.j7.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:4}
A.j3.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gU(),r.e,a],t.a),t.S)===0)return null
s=B.c.gcI(A.bI(p,a,1))
return s>0?s:null},
$S:49}
A.iZ.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:0}
A.j0.prototype={
$1(a){var s=this.a
return A.ar(s.a.a,4,new A.j_(s,a),t.w)},
$S:30}
A.j_.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.b.t(B.c.gcI(A.bI(q,a,1)))
return s>0?s:null},
$S:30}
A.j1.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gU(),s.b,a,b],t.a),t.S)},
$S:4}
A.j2.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gU(),s.b,a],t.a),t.n)},
$S:3}
A.iY.prototype={
$1(a){return a<127},
$S:1}
A.iT.prototype={
$1(a){var s
A.j(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:1}
A.iU.prototype={
$1(a){return!this.a.$1(A.j(a))},
$S:1}
A.iW.prototype={
$1(a){var s,r=this.a
r.cl(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return A.o_(s,new A.iX(r))},
$S:51}
A.iX.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gU(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:3}
A.iV.prototype={
$1(a){return!A.m4(this.a,this.b.$1(A.fj(A.j(a))))},
$S:1}
A.kj.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.lX(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gU()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)}},
$S:3}
A.lg.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.A),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r)A.lU(a,r,new A.le(s,a,r,o))
r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.A(o[s].i(0,"page"),r))break A
A.lU(a,r,new A.lf(p,a,r,o))}++r}return o},
$S:21}
A.le.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.lO(s.b,a,q,new A.ld(r,s.d,q,A.df(r,a)))},
$S:3}
A.ld.prototype={
$1(a){var s,r,q,p,o,n=this,m=null,l=A.nN(n.a,a.e),k=J.G(l),j=k.gk(l)===4,i=m,h=m,g=m
if(j){s=k.i(l,0)
i=k.i(l,1)
h=k.i(l,2)
g=k.i(l,3)}else s=m
if(!j)throw A.e(A.P("Pattern matching error"))
k=a.gam()
j=a.f
r=B.k.i(0,j)
r.toString
q=n.d.bI(s,g,h,i)
p=a.gbU()
o=B.k.i(0,j)
o.toString
if(o!=="checkBox"){j=B.k.i(0,j)
j.toString
j=j==="radioButton"}else j=!0
j=j&&a.gcz()
B.c.v(n.b,A.ah(["id",""+a.c+":"+a.d,"name",k,"kind",r,"page",n.c,"rect",q,"value",p,"isChecked",j,"tickValue",a.gfB(),"options",a.gcD(),"isReadOnly",a.gcA(),"isMultiline",a.gdI(),"fontSize",a.gfa()],t.N,t.X))},
$S:16}
A.lf.prototype={
$1(a){var s=this
A.lO(s.b,a,s.c,new A.lc(s.a,s.d))},
$S:3}
A.lc.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.k.i(0,a.f)
s.toString
if(s==="text"){s=a.gd5()
if(s==null)s=a.ey("T")?null:a.eF()}else s=null
r.m(0,"maxLength",s)
return s},
$S:16}
A.kF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=a.a,j=a.b,i=t.a,h=t.S
if(k.j("FPDF_GetFormType",A.b([j],i),h)===2)throw A.e(B.aJ)
s=this.a
if(s.length!==0)A.qd(a,s)
a.bK()
r=A.C(h,t.W)
for(s=this.b,q=s.length,p=t.d,o=0;o<s.length;s.length===q||(0,A.a1)(s),++o){n=s[o]
m=n.a
if(m<0||m>=k.j("FPDF_GetPageCount",A.b([j],i),h))A.v(A.a7("There is no page "+(m+1)+" in this PDF.",B.e,null))
l=r.i(0,m)
if(l==null){l=A.b([],p)
r.m(0,m,l)
m=l}else m=l
B.c.v(m,n)}r.a4(0,new A.kE(a))
return a.az()},
$S:7}
A.kE.prototype={
$2(a,b){return A.q1(this.a,A.j(a),t.W.a(b))},
$S:53}
A.jn.prototype={
$1(a){var s=this
A.lO(s.a,a,s.b,new A.jm(s.c,s.d,s.e))},
$S:3}
A.jm.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a,k=""+a.c+":"+a.d,j=l.i(0,k)
if(j==null||j.c===!1!==this.b)return
try{r=j
if(a.gcA())A.v(A.a7('The field "'+a.gam()+'" is read-only.',B.e,m))
q=r.b
p=r.c
r=a.f
o=B.k.i(0,r)
o.toString
if(o!=="checkBox"){o=B.k.i(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.v(A.a7('The field "'+a.gam()+'" can only be ticked or not.',B.e,m))
a.eO(p)}else{if(q==null)A.v(A.a7('The field "'+a.gam()+'" needs text.',B.e,m))
o=B.k.i(0,r)
o.toString
if(o!=="comboBox"){r=B.k.i(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.ec(q)
else a.de(q)}}catch(n){r=A.bY(n)
if(r instanceof A.B){s=r
if(s.b!=="letters")throw A.e(A.a7(s.a,A.b([a.gfe()],t.s),m))
this.c.m(0,k,s)}else throw n}l.aQ(0,k)},
$S:16}
A.j8.prototype={
$1(a){return A.df(this.a.a,a)},
$S:10}
A.j9.prototype={
$1(a){return isFinite(A.X(a))},
$S:54}
A.ja.prototype={
$2$onTop(a,b){var s=this.a
return s.Z(this.b,new A.jb(t.eo.a(a),this.c,b,s),t.o)},
$S:55}
A.jb.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
for(s=J.O(e.a),r=e.d,q=!e.c,p=e.b,o=r.a;s.l();){n=s.gn()
m=n.b
l=n.c
n=m.length
k=n===4
j=d
i=d
h=d
if(k){if(0>=n)return A.a(m,0)
g=m[0]
if(1>=n)return A.a(m,1)
j=m[1]
if(2>=n)return A.a(m,2)
i=m[2]
if(3>=n)return A.a(m,3)
h=m[3]}else g=d
if(!k)throw A.e(A.P("Pattern matching error"))
f=p.dN(g,j,i,h)
if(!q||A.no(o,a,p,m,!1).length!==0)A.rB(r,a,l,f)
else A.o7(r,a,l,f)}if(o.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.v(B.x)},
$S:3}
A.jc.prototype={
$0(){var s,r,q,p,o=this,n=A.lM(o.a,o.b),m=A.b([],t.d)
for(s=J.O(o.c),r=o.d,q=o.e;s.l();){p=s.gn()
if(!p.c.gfk()&&!A.nu(r,n,q,p.b))m.push(p)}return m},
$S:85}
A.jD.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(s=J.O(d.a),r=d.r,q=d.b.a,p=d.c,o=d.d,n=d.e,m=t.t,l=d.f;s.l();){k=s.gn()
j=A.b([],m)
for(i=A.no(q,a,p,k.b,!0),h=i.length,g=0;g<i.length;i.length===h||(0,A.a1)(i),++g){f=i[g]
e=f.b
if(k.fd(e)&&!A.nu(o,n,p,e))j.push(f.a)}if(j.length!==0)B.c.v(l,k)
r.S(0,j)}},
$S:5}
A.k1.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bI(s,a,4)},
$S:6}
A.jE.prototype={
$1(a){return B.b.t(B.b.P(a,0,600))},
$S:15}
A.B.prototype={
q(a){return this.a}}
A.cc.prototype={}
A.T.prototype={
gU(){var s,r,q,p,o=this,n=o.d
if(n===0){n=o.a
s=n.bB(512)
r=n.a9(s,4)
r.$flags&2&&A.i(r)
if(0>=r.length)return A.a(r,0)
r[0]=2
r=t.a
q=n.j("FPDFDOC_InitFormFillEnvironment",A.b([o.b,s],r),t.S)
p=q===0
if(p)n.j("free",A.b([s],r),t.n)
else n.b.m(0,q,s)
o.d=q
if(p)throw A.e(B.J)
n=q}return n},
bK(){var s,r,q,p,o=this.d
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.aQ(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.d=0},
dz(a){if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.a7("There is no page "+(a+1)+" in this PDF.",B.e,null))},
Z(a,b,c){var s,r,q,p
c.h("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.A(s,0))throw A.e(A.a7("Page "+(a+1)+" is damaged.",B.e,null))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.j(s)],q),t.n)}},
f0(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
cG(a){var s=this.a,r=this.b,q=s.cH(r,a)
if(q==null)throw A.e(B.T)
if(s.j("FPDF_GetFormType",A.b([r],t.a),t.S)===3&&!A.qu(q))throw A.e(B.aS)
return q},
az(){return this.cG(!1)},
b0(){var s,r,q,p,o=this
o.bK()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.hF.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:0}
A.lh.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.aU)
s=A.bI(k,a,4)
r=s.length
q=r===4
p=l
o=l
n=l
if(q){if(0>=r)return A.a(s,0)
m=s[0]
if(1>=r)return A.a(s,1)
p=s[1]
if(2>=r)return A.a(s,2)
o=s[2]
if(3>=r)return A.a(s,3)
n=s[3]}else m=l
if(!q)throw A.e(A.P("Pattern matching error"))
return new A.cb(m,n,o,p,B.a.a5(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:10}
A.kY.prototype={
$1(a){var s=this.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=0,m=new A.kZ(n,s.j("FPDF_GetDocPermissions",A.b([r],q),p)),l=a.a,k=l.j("FPDF_GetPageCount",A.b([r],q),p)
l=l.j("FPDF_GetFormType",A.b([r],q),p)
p=B.a.P(s.j("FPDF_GetSignatureCount",A.b([r],q),p),0,1048576)
s=o>=3
r=m.$1(s?1032:8)
return A.ah(["pageCount",k,"isEncrypted",n,"isDynamicForm",l===2,"certificateSignatures",p,"allowsArranging",r,"allowsFilling",m.$1(s?288:32),"allowsPrinting",m.$1(4),"allowsCopying",m.$1(16),"allowsNewPassword",!A.o6(a),"allowsCommenting",m.$1(32)],t.N,t.X)},
$S:57}
A.kZ.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:1}
A.bj.prototype={
gfk(){return A.f3(this.b*this.c,t.S).ao(0,new A.hL(this))}}
A.hL.prototype={
$1(a){var s=this.a.a,r=A.j(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:1}
A.kX.prototype={
$1(a){this.a.a.j("FPDFPage_InsertObject",A.b([this.b,a],t.a),t.n)
return!0},
$S:1}
A.kV.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:0}
A.kW.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendObject",A.b([this.b,a],t.a),t.S)!==0},
$S:1}
A.kk.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.a9(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bW()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.R()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dh(k,r,q[p])
p=i
if(typeof p!=="number")return p.R()
q=h.c
r=i
if(typeof r!=="number")return r.R();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.dh(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.R()
J.dh(k,r+2,B.f.i(h.c,i))
r=i
if(typeof r!=="number")return r.R()
q=h.c
p=i
if(typeof p!=="number")return p.R()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dh(k,r+3,q[p])
if(j){r=h.c
q=i
if(typeof q!=="number")return q.R()
q+=3
if(q>>>0!==q||q>=r.length)return A.a(r,q)
o=r[q]===255}else o=!1
j=o
r=i
if(typeof r!=="number")return r.R()
i=r+4}l=h.b
h=h.a
r=j?3:4
q=t.a
p=t.S
s=m.j("FPDFBitmap_CreateEx",A.b([l,h,r,a,l*4],q),p)
if(J.A(s,0))throw A.e(B.aO)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.j(s)],q),p)===0)throw A.e(B.U)}finally{m.j("FPDFBitmap_Destroy",A.b([A.j(s)],q),t.n)}},
$S:5}
A.kl.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.kR.prototype={
$1(a){return A.m_(this.a,this.b,A.j(a))},
$S:1}
A.kN.prototype={
$1(a){return A.lX(this.a,a)},
$S:1}
A.kO.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.fe(m,A.b([l],t.t),new A.kJ(m,a,k),j)
q=n.d
p=t.P
a.Z(0,new A.kK(m,q),p)
s=a.Z(0,new A.kL(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.A(r,0))throw A.e(B.al)
try{k.Z(l,new A.kM(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.j(r)],o),t.n)}},
$S:14}
A.kJ.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:0}
A.kK.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.nO(n,a,new A.kI(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.v(B.x)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.al)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:5}
A.kI.prototype={
$1(a){var s=this.a
return s==null?!A.m_(this.b,this.c,a):!s.M(0,a)},
$S:1}
A.kL.prototype={
$1(a){return A.df(this.a,a)},
$S:10}
A.kM.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.nO(n,a,new A.kG(n,a))
else A.qt(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.hK(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.kH(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.j(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.v(B.x)},
$S:5}
A.kG.prototype={
$1(a){return A.m_(this.a,this.b,a)},
$S:1}
A.kH.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.kD.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.v(B.x)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.v(B.x)},
$S:5}
A.lj.prototype={
$1(a){var s,r
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:1}
A.kB.prototype={
$1(a){var s=this.b
return A.o_(s,new A.kA(s,a,B.a.a5(-this.a,4),this.c))},
$S:32}
A.kA.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gU()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gU(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gU()],n),m)}},
$S:3}
A.kC.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.f.bj(p.a9(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.A(s,0))throw A.e(B.aj)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.j(s)],r),t.n)}return new Uint8Array(A.z(p.a9(a,q)))},
$S:32}
A.kx.prototype={
$1(a){if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.ai)
this.a.a4(0,new A.kw(a,this.b))
return a.az()},
$S:7}
A.kw.prototype={
$2(a,b){var s
A.j(a)
t.H.a(b)
s=this.a
s.dz(a)
s.Z(a,new A.kv(this.b,a,b),t.o)},
$S:33}
A.kv.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.df(c,a5),a0=J.G(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.i(b,0)
a2=a0.i(b,1)
a3=a0.i(b,2)
a4=a0.i(b,3)}else s=e
if(!a1)A.v(A.P(d))
r=Math.max(A.bv(s),0)
q=Math.max(A.bv(a2),0)
if(typeof s!=="number")return s.R()
if(typeof a3!=="number")return A.H(a3)
p=Math.min(s+a3,a.gdD())
if(typeof a2!=="number")return a2.R()
if(typeof a4!=="number")return A.H(a4)
o=Math.min(a2+a4,a.gdC())
a0=p-r
if(!(a0>=3&&o-q>=3))A.v(A.a7("The part to keep of page "+(this.b+1)+" is too small.",B.e,e))
n=a.dN(r,q,a0,o-q)
a0=n.length
a1=a0===6
m=e
l=e
k=e
j=e
i=e
if(a1){if(0>=a0)return A.a(n,0)
h=n[0]
if(1>=a0)return A.a(n,1)
m=n[1]
if(2>=a0)return A.a(n,2)
l=n[2]
if(3>=a0)return A.a(n,3)
k=n[3]
if(4>=a0)return A.a(n,4)
j=n[4]
if(5>=a0)return A.a(n,5)
i=n[5]}else h=e
if(!a1)A.v(A.P(d))
if(typeof j!=="number")return j.R()
if(typeof h!=="number")return A.H(h)
if(typeof l!=="number")return A.H(l)
g=j+h+l
if(typeof i!=="number")return i.R()
if(typeof m!=="number")return A.H(m)
if(typeof k!=="number")return A.H(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:3}
A.cb.prototype={
aY(a,b){var s,r=this
switch(B.a.a5(r.e,4)){case 0:s=new A.Q(r.a+a,r.d-b)
break
case 1:s=new A.Q(r.a+b,r.b+a)
break
case 2:s=new A.Q(r.c-a,r.b+b)
break
default:s=new A.Q(r.c-b,r.d-a)
break}return s},
bT(a,b){var s,r=this
switch(B.a.a5(r.e,4)){case 0:s=new A.Q(a-r.a,r.d-b)
break
case 1:s=new A.Q(b-r.b,a-r.a)
break
case 2:s=new A.Q(r.c-a,b-r.b)
break
default:s=new A.Q(r.d-b,r.c-a)
break}return s},
gdD(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gdC(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bI(a,b,c,d){var s=this.bT(a,b),r=s.a,q=s.b,p=this.bT(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
dN(a,b,c,d){var s=b+d,r=this.aY(a,s),q=r.a,p=r.b,o=this.aY(a+c,s),n=this.aY(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.lk.prototype={
$1(a){if(A.o6(a))throw A.e(B.aV)
return this.a.cH(a.b,!0)},
$S:60}
A.iE.prototype={
fw(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.eH(),g=i.aD(h.i(0,"Root")),f=i.aD(h.i(0,"Info")),e=i.aD(h.i(0,"ID"))
if(g.length===0||e.length===0)A.az()
s=t.S
r=A.C(s,s)
s=i.c
s.v(0,new Uint8Array(A.z(new A.a9("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.I(q,q.r,q.e,A.f(q).h("I<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.eX(p,g===A.D(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.af(r,r.$ti.h("af<1>")).gaH(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bm(p)
for(k=0;k<m;++k){o=r.i(0,k)
p=o==null?"0000000000 65535 f\r\n":B.j.cE(A.D(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.j.f7(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.v(0,new Uint8Array(A.z(new A.a9(l.q(0)))))
return s.bp()},
eH(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.e9(l,k<100?0:k-100,m)
l=A.ak("startxref\\s+(\\d+)\\s+%%EOF\\s*$").cv(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.az()
n.f=A.aV(s,m)
if(n.a_()!=="xref")A.az()
for(r=n.a_(),l=n.d;r!=="trailer";r=n.a_()){q=A.aV(r,m)
for(k=q+A.aV(n.a_(),m),p=q;p<k;++p){o=A.aV(n.a_(),m)
n.a_()
if(n.a_()==="n")l.m(0,p,o)}}return n.c5()},
eX(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.c.bh(d)
s=e.d.i(0,a)
s.toString
e.f=s
s=""+a
if(e.a_()!==s)A.az()
if(e.a_()!=="0")A.az()
if(e.a_()!=="obj")A.az()
e.aC()
r=e.f
q=e.gca()
p=q?e.c5():B.bn
if(!q)e.cm()
o=e.f
n=e.a_()==="stream"
m=e.aD(p.i(0,"Type"))
l=e.aD(p.i(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.F("U")){if(p.F("EFF")&&e.aD(p.i(0,"EFF"))!==e.aD(p.i(0,"StmF")))A.nf()
return!1}k=new A.iH(e,r)
if(b&&e.b!=null&&!p.F("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.v(0,new Uint8Array(A.z(new A.a9(s+" 0 obj\r\n"))))
e.cY(r,o)
d.v(0,new Uint8Array(A.z(new A.a9("\r\nendobj\r\n"))))
return!0}if(B.j.M(l,"/Crypt"))A.nf()
j=e.f+2
i=p.i(0,"Length")
if(i==null)A.az()
h=A.ay(e.a,j,j+e.eT(i))
g=h.length
e.f=j+g
if(e.a_()!=="endstream")A.az()
if(m==="/Metadata"&&l.length===0&&!B.f.gH(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.dK(h)
h=f==null?h:f
B.c.v(d,new A.cB(i.a,i.b,new Uint8Array(A.z(new A.a9(""+h.length)))))
B.c.bt(d,new A.iI())
d=e.c
d.v(0,new Uint8Array(A.z(new A.a9(s+" 0 obj\r\n"))))
e.cY(r,o)
d.v(0,new Uint8Array(A.z(new A.a9("stream\r\n"))))
d.v(0,h)
d.v(0,new Uint8Array(A.z(new A.a9("\r\nendstream\r\nendobj\r\n"))))
return!0},
cY(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.a1)(s),++n,o=l){m=s[n]
l=m.b
q.v(0,A.ay(p,o,m.a))
q.v(0,m.c)}q.v(0,A.ay(p,o,b))},
eT(a){var s,r,q,p,o=this,n=o.aD(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.aV(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.i(0,A.aV(r,null))
o.f=q==null?A.az():q
if(0>=m)return A.a(n,0)
if(o.a_()!==r)A.az()
if(o.a_()!=="0")A.az()
if(o.a_()!=="obj")A.az()
p=A.aV(o.a_(),null)
o.f=s
return p},
aD(a){return a==null?"":A.e9(this.a,a.a,a.b)},
c5(){var s,r,q,p,o,n,m,l=this,k=A.C(t.N,t.k)
l.aC()
if(!l.gca())A.az()
l.f+=2
l.aC()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.az()
o=B.j.b8(l.a_(),1)
l.aC()
n=l.f
l.cm()
k.m(0,o,new A.Q(n,l.f))
l.aC()}l.f=q+2
m=k.i(0,"Contents")
if(m!=null)s=k.F("ByteRange")||B.bH.M(0,l.aD(k.i(0,"Type")))
else s=!1
if(s)B.c.fv(l.e,new A.iF(m))
return k},
cm(){var s,r,q,p,o,n,m,l,k,j=this
j.aC()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gca()
else n=!0
if(n){m=o?j.eD():j.ez()
s=j.b
l=s==null?null:s.dK(m)
if(l!=null){s=j.f
q=o?A.pN(l):new Uint8Array(A.z(new A.a9(A.eD(l))))
B.c.v(j.e,new A.cB(r,s,q))}}else if(p===60)j.c5()
else if(p===91){++j.f
j.aC()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.cm()
j.aC()}j.f=r+1}else{if(j.a_().length===0)A.az()
if(p<48||p>57)return
k=j.f
if(j.a_()!=="0"||j.a_()!=="R")j.f=k}},
ez(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.aV(A.fj(s),16)
if(l==null)l=r
else{B.c.v(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.c.v(p,l<<4>>>0)
return new Uint8Array(A.z(p))},
eD(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.er(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.c.v(l,10)}else B.c.v(l,o)}m.f=s+1
return new Uint8Array(A.z(l))},
er(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.iG()
if(o.$1(p)){n=p-48
m=0
for(;;){if(m<2){r=l.f+1
if(!(r>=0&&r<q))return A.a(s,r)
r=o.$1(s[r])}else r=!1
if(!r)break
r=++l.f
if(!(r>=0&&r<q))return A.a(s,r)
n=n*8+s[r]-48;++m}B.c.v(a,n&255)}else if(p===13){r=l.f+1
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===10)l.f=r}else if(p!==10){switch(A.fj(p)){case"n":s=10
break
case"r":s=13
break
case"t":s=9
break
case"b":s=8
break
case"f":s=12
break
default:s=p
break}B.c.v(a,s)}},
a_(){var s,r,q,p,o=this
o.aC()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.bF.M(0,p)))break
p=++o.f}return A.e9(r,s,o.f)},
aC(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gca(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.iH.prototype={
$1(a){var s=this.b+2
return B.c.dH(this.a.e,0,new A.cB(s,s,new Uint8Array(A.z(new A.a9(a)))))},
$S:34}
A.iI.prototype={
$2(a,b){var s=t.eC
return B.a.aq(s.a(a).a,s.a(b).a)},
$S:73}
A.iF.prototype={
$1(a){return t.eC.a(a).a===this.a.a},
$S:63}
A.iG.prototype={
$1(a){return a>=48&&a<56},
$S:1}
A.fd.prototype={}
A.hJ.prototype={
$1(a){var s=this.b
B.f.b3(this.a.a9(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.h("0(c)")}}
A.hI.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.oG(B.f.gE(new Uint8Array(A.z(this.c.a9(a,q)))),0,B.a.a8(q,2))
r=B.v.bl(s,0)
return A.e9(s,0,r<0?s.length:r)},
$S:22}
A.fv.prototype={
j(a,b,c){var s,r,q,p,o
A.nX(c,t.n,"T","_call")
t.bj.a(b)
s=A.d7(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.a1)(b),++p)r.push(b[p])
o=A.ns(s[a].apply(s,r))
return c.a(o==null?null:A.j(o))},
bB(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(A.P("Out of memory"))
return s},
a9(a,b){return A.mC(t.e9.a(A.d7(this.a.memory).buffer),a,b)},
bR(a){var s,r=this,q=r.bB(512),p=r.a9(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
cH(a,b){var s,r,q,p,o=this,n=$.dg(),m=new A.d1(n)
n=new A.i1(o,m)
q=o.a
if(typeof n=="function")A.v(A.aw("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.qb,n)
p[$.fY()]=n
s=A.j(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.A(A.fe(o,A.b([1,s],t.t),new A.i0(o,a,r),t.S),0)?m.bp():null
return n}finally{q.removeFunction(s)}},
fo(a,b,c){var s,r,q=this,p=new A.i_(q,b),o=q.a
if(typeof p=="function")A.v(A.aw("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.qc,p)
r[$.fY()]=p
s=A.j(o.addFunction(r,"iiiii"))
try{p=A.fe(q,A.b([c,s,0],t.t),new A.hZ(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.i1.prototype={
$3(a,b,c){A.j(a)
this.b.v(0,this.a.a9(A.j(b),A.j(c)))
return 1},
$S:64}
A.i0.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:0}
A.i_.prototype={
$4(a,b,c,d){var s
A.j(a)
A.j(b)
A.j(c)
A.j(d)
s=this.a
B.f.b3(s.a9(c,d),0,s.a9(this.b+b,d))
return 1},
$S:31}
A.hZ.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:0}
A.l5.prototype={
$1(a){return this.a.v(0,B.r.a3(a))},
$S:34}
A.l4.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.c.v(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.v(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:65}
A.ll.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.b6)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.lC(a.cG(!0))
return new A.Q(r,s>=0?A.lC(a.az()):null)},
$S:66}
A.kh.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.Z(0,new A.kg(this.b,o,a),t.P)
return A.lC(a.az())},
$S:67}
A.kg.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.ag(s,s.r,s.e,A.f(s).h("ag<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.ce(r,m.b,new A.kf(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.v(B.x)},
$S:5}
A.kf.prototype={
$1(a){return this.a.fo(this.b,a,this.c.b.length)},
$S:0}
A.ki.prototype={
$2(a,b){var s,r
A.j(a)
A.j(b)
s=this.a.bu(b)
r=A.mw(this.c.i(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.aW(0,b,r,s)},
$S:68}
A.kb.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.ar(s,24,new A.kc(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.ar(s,8,new A.kd(s,a),t.bv)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.P(c))
if(l!==1000003||e.b.M(0,k))return
b=J.G(o)
s=b.gk(o)===4
j=d
i=d
h=d
if(s){g=b.i(o,0)
j=b.i(o,1)
i=b.i(o,2)
h=b.i(o,3)}else g=d
if(!s)throw A.e(A.P(c))
b=e.c
f=b.i(0,k)
if(f==null)f=new A.d5(0,0)
if(typeof g!=="number")return g.aa()
if(typeof j!=="number")return j.aa()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.aa()
if(typeof h!=="number")return h.aa()
b.m(0,k,new A.d5(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:33}
A.kc.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bI(f,a,4)
r=this.c
f=s.length
q=f===4
p=h
o=h
n=h
if(q){if(0>=f)return A.a(s,0)
m=s[0]
if(1>=f)return A.a(s,1)
p=s[1]
if(2>=f)return A.a(s,2)
o=s[2]
if(3>=f)return A.a(s,3)
n=s[3]}else m=h
if(!q)A.v(A.P(g))
f=J.G(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.i(r,0)
l=f.i(r,1)
k=f.i(r,2)
j=f.i(r,3)}else i=h
if(!q)A.v(A.P(g))
if(typeof m!=="number")return m.aa()
if(typeof i!=="number")return A.H(i)
if(typeof p!=="number")return p.aa()
if(typeof k!=="number")return A.H(k)
if(typeof l!=="number")return A.H(l)
if(typeof j!=="number")return A.H(j)
if(typeof o!=="number")return o.aa()
if(typeof n!=="number")return n.aa()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:6}
A.kd.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.oH(B.f.gE(new Uint8Array(A.z(s.a9(a,8)))))},
$S:69}
A.ka.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.Z(k,new A.k9(o,n,m),l)},
$S:14}
A.k9.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:5}
A.jO.prototype={
$1(a){var s,r=this.b.i(0,A.am(a))
if(r instanceof A.a5)r=this.a.i(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.F("FunctionType")
else s=!0
return s},
$S:70}
A.iJ.prototype={
cb(a){var s,r=this.c.i(0,"Filter")
if(r instanceof A.a5)r=this.a.i(0,r.a)
s=J.bV(r)
if(!s.N(r,a))s=t.j.b(r)&&s.M(r,a)
else s=!0
return s},
dn(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bu(a2),a4=t.N,a5=t.X,a6=A.C(a4,a5)
for(s=["Width","Height","BitsPerComponent","Filter","DecodeParms"],r=s.length,q=a.c,p=0;p<r;++p){o=s[p]
n=q.i(0,o)
if(n!=null)a6.m(0,o,n)}a6.m(0,"Type","/XObject")
a6.m(0,"Subtype","/Image")
a6.m(0,"Length",""+a3.length)
s=a.f
a6.m(0,a0,s?q.i(0,a0):"/DeviceRGB")
if(s){s=q.i(0,"Decode")
if(s!=null)a6.m(0,"Decode",s)}if(a7){s=q.i(0,"SMask")
if(s!=null)a6.m(0,"SMask",s)}s=t.S
m=A.mz([a2],s)
a1.dE(a6,m)
l=m.bo(0,B.a7)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.z(new A.a9("/P Do")))
s=A.C(s,t._)
g=new A.cN(s)
r=t.K
g.co(0,l,A.ah(["Type","/Catalog","Pages",new A.a5(k)],a4,r))
g.co(0,k,A.ah(["Type","/Pages","Count","1","Kids",A.b([new A.a5(j)],t.fz)],a4,r))
g.co(0,j,A.ah(["Type","/Page","Parent",new A.a5(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.a5(i),"Resources",A.ah(["XObject",A.ah(["P",new A.a5(a2)],a4,t.gr)],a4,t.dS)],a4,r))
g.aW(0,i,A.ah(["Length",""+h.length],a4,a4),h)
for(r=A.fE(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.i(0,d)
c.toString
b=a1.i(0,d)
b.toString
s.m(0,d,A.b([A.ay(n,c,b)],e))}}g.aW(0,a2,a6,a3)
return g.aK(A.ah(["Root",new A.a5(l)],a4,a5))},
e1(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.C(t.N,t.X)
k.m(0,"Type","/XObject")
k.m(0,"Subtype","/Image")
k.m(0,"Width",""+a)
k.m(0,"Height",""+b)
k.m(0,"BitsPerComponent","8")
s=m.f
k.m(0,l,s?"/DeviceRGB":m.c.i(0,l))
k.m(0,"Filter","/DCTDecode")
k.m(0,"Length",""+c.length)
if(!s){s=m.c.i(0,"Decode")
if(s!=null)k.m(0,"Decode",s)}for(s=["Intent","Interpolate","SMask","OC","StructParent","Metadata"],r=s.length,q=m.c,p=0;p<r;++p){o=s[p]
n=q.i(0,o)
if(n!=null)k.m(0,o,n)}return new A.ep(k,c)}}
A.iK.prototype={
$1(a){var s=this.b.i(0,a)
return s instanceof A.a5?this.a.i(0,s.a):s},
$S:71}
A.iL.prototype={
$1(a){var s=A.fi(A.D(this.a.$1(a)),null)
return s==null?0:s},
$S:72}
A.jI.prototype={
$1(a){return a.Z(0,new A.jH(this.a,this.b,this.c),t.C)},
$S:24}
A.jH.prototype={
$1(a){return A.nv(this.a,a,this.b,this.c)},
$S:17}
A.k8.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.Z(0,new A.k7(a,s.b,r,s.c,s.d),t.C)},
$S:24}
A.k7.prototype={
$1(a){var s=this
A.o7(s.a,a,s.b,B.bi)
return A.nv(s.c,a,s.d,s.e)},
$S:17}
A.jF.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=m.c,i=t.a,h=l.j("FPDFBitmap_CreateEx",A.b([k,j,4,a,k*4],i),t.S)
if(J.A(h,0))throw A.e(B.aj)
try{l.j("FPDF_RenderPageBitmap",A.b([A.j(h),m.d,0,0,k,j,0,0],i),t.n)}finally{l.j("FPDFBitmap_Destroy",A.b([A.j(h)],i),t.n)}i=m.e
s=new Uint8Array(A.z(l.a9(a,i)))
for(l=s.length,r=s.$flags|0,q=0;q<i;q+=4){if(!(q<l))return A.a(s,q)
p=s[q]
o=q+2
if(!(o<l))return A.a(s,o)
n=s[o]
r&2&&A.i(s)
s[q]=n
s[o]=p}return new A.bj(s,k,j)},
$S:17}
A.ke.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:1}
A.hM.prototype={
dK(a){var s,r,q=a.length,p=16-B.a.a5(q,16),o=A.fk(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.f.b3(r,0,o)
B.f.b3(r,16,a)
B.f.bj(r,q,s,p)
this.a.cu(r)
return r}}
A.hN.prototype={
$1(a){var s,r,q,p,o
t.L.a(a)
s=A.fk(8)
r=A.fk(8)
q=this.a
p=A.l(A.n3(q,s,a),t.S)
B.c.S(p,s)
B.c.S(p,r)
o=new Uint8Array(A.z(p))
q=A.lr(A.n3(q,r,a))
return new A.Q(o,A.n2(new A.dj(q),new Uint8Array(16),this.b))},
$0(){return this.$1(B.a1)},
$S:75}
A.hO.prototype={
$2(a,b){return A.j(a)+A.j(b)},
$S:4}
A.a5.prototype={}
A.aQ.prototype={
e3(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.G.bi(A.ay(j,i<64?0:i-64,k)),g=A.aV(B.c.gaG(B.j.dX(B.j.dP(B.j.b8(h,B.j.fm(h,"startxref")+9)),A.ak("\\s"))),k),f=new A.bQ(j,g)
f.W()
for(s=f.W(),j=l.b;s!=="trailer";s=f.W()){r=A.aV(s,k)
q=A.aV(f.W(),k)
for(p=0;p<q;++p){o=A.aV(f.W(),k)
f.W()
if(f.W()==="n")j.m(0,r+p,o)}}i=t.I
i=i.a(i.a(f.aJ()))
l.d!==$&&A.ln()
l.d=i
i=A.f(j).h("aF<1,2>")
n=A.l(new A.aF(j,i),i.h("d.E"))
B.c.bt(n,new A.hQ())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
i(a,b){return this.b.F(b)?this.d7(b).aJ():null},
bu(a){var s,r,q=this.d7(a)
q.aJ()
q.W()
s=q.b
r=this.c.i(0,a)
r.toString
return A.ay(this.a,s+2,r-21)},
dE(a,b){var s,r,q,p,o,n,m,l,k
t.cJ.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.a5){n=m.a
if(b.M(0,n))continue
if(p.F(n)){l=p.i(0,n)
l.toString
l=new A.bQ(o,l)
l.W()
l.W()
l.W()
k=l.aJ()}else k=null
if(q.b(k)&&B.c.M(B.bl,k.i(0,"Type")))continue
b.v(0,n)
s.push(k)}else if(q.b(m))B.c.S(s,m.gaw())
else if(r.b(m))B.c.S(s,m)}},
d7(a){var s=this.b.i(0,a)
s.toString
s=new A.bQ(this.a,s)
s.W()
s.W()
s.W()
return s}}
A.hQ.prototype={
$2(a,b){var s=t.gM
return B.a.aq(s.a(a).b,s.a(b).b)},
$S:76}
A.cN.prototype={
aW(a,b,c,d){var s=t.h,r=A.b([B.r.a3(""+b+" 0 obj\r\n"),B.r.a3(A.kp(c))],s)
if(d!=null)B.c.S(r,A.b([B.r.a3("stream\r\n"),d,B.r.a3("\r\nendstream")],s))
r.push(B.r.a3("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
co(a,b,c){return this.aW(0,b,c,null)},
aK(a){var s,r,q,p,o,n,m,l,k,j
t.I.a(a)
s=new A.ec(A.b([],t.h))
s.v(0,B.r.a3("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.f(r).h("af<1>")
p=A.l(new A.af(r,q),q.h("d.E"))
B.c.aS(p)
o=new A.bm("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.j.cE(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.i(0,p[n])
q.toString
B.c.a4(q,s.geZ(s))}j=s.gk(0)
r=A.mw(a,t.N,t.X)
r.m(0,"Size",""+(B.c.gaH(p)+1))
r="trailer\r\n"+A.kp(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.v(0,B.r.a3(o.q(0)))
return s.bp()}}
A.l6.prototype={
$1(a){return A.m2(a,this.a)},
$S:19}
A.l7.prototype={
$1(a){return A.m2(a,this.a)},
$S:19}
A.li.prototype={
$2(a,b){return new A.K(A.am(a),A.m3(b,this.a),t.b6)},
$S:78}
A.bQ.prototype={
by(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
W(){var s,r,q,p,o,n=this
n.by()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.pP(o)}else o=!1
if(!o)break;++r
n.b=r}return B.G.bi(A.ay(q,s,r))},
aJ(){var s,r,q,p,o,n,m,l,k=this,j=A.fj(k.by()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.C(t.N,t.X)
while(k.by()!==62)q.m(0,B.j.b8(k.W(),1),k.aJ())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.by()!==93)p.push(k.aJ());++k.b
return p}if(i){o=k.b
s=k.a
r=B.f.dG(s,62,o)+1
k.b=r
return B.G.bi(A.ay(s,o,r))}if("("===j)return k.eS()
n=k.W()
m=A.fi(n,null)
l=k.b
if(m==null)return n
if(k.W()==="0"&&k.W()==="R")return new A.a5(m)
k.b=l
return n},
eS(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.G.bi(A.ay(o,p,s))}}
A.l2.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.nZ(A.d7(a).data)
k.toString
s=t.cv.a(k)
r=J.J(s,"id")
try{k=J.J(s,"method")
k.toString
A.am(k)
m=J.J(s,"request")
m.toString
q=A.rM(this.a,k,t.f.a(m))
p=J.J(q,"value")
k=t.O
o=t.p.b(p)?A.b([A.d7(p.buffer)],k):A.b([],k)
v.G.postMessage(A.m0(A.ah(["id",r,"answer",q],t.N,t.X)),t.a6.a(o))}catch(l){n=A.bY(l)
v.G.postMessage(A.m0(A.ah(["id",r,"crash",A.D(n)],t.N,t.X)),A.b([],t.O))}},
$S:79};(function aliases(){var s=J.bF.prototype
s.e0=s.q
s=A.x.prototype
s.cK=s.a6
s=A.d.prototype
s.e_=s.aZ})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_1,o=hunkHelpers._static_0,n=hunkHelpers.installStaticTearOff
s(J,"qA","p9",80)
r(A.ec.prototype,"geZ","v",13)
r(A.b7.prototype,"gbH","M",9)
r(A.bd.prototype,"gbH","M",9)
q(A.aO.prototype,"gf1","F",9)
p(A,"rf","pB",11)
p(A,"rg","pC",11)
p(A,"rh","pD",11)
o(A,"nW","r6",2)
r(A.aT.prototype,"gbH","M",9)
p(A,"nY","pE",0)
n(A,"rI",2,null,["$1$2","$2"],["o9",function(a,b){return A.o9(a,b,t.q)}],82,0)
p(A,"rj","nC",83)
p(A,"ob","lR",62)
p(A,"rN","kp",56)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.m,null)
q(A.m,[A.lv,J.f2,A.e6,J.bZ,A.d1,A.ec,A.d,A.dn,A.E,A.at,A.U,A.x,A.hR,A.c8,A.c9,A.cu,A.dG,A.e7,A.dE,A.aD,A.au,A.bN,A.aI,A.cJ,A.br,A.bk,A.hV,A.hD,A.dF,A.er,A.hx,A.I,A.ag,A.dR,A.cQ,A.ek,A.fx,A.fq,A.fN,A.im,A.fS,A.aZ,A.fC,A.fP,A.iO,A.fy,A.cC,A.aN,A.fA,A.cv,A.ac,A.fz,A.fL,A.i2,A.eh,A.fD,A.cy,A.ej,A.a2,A.eG,A.dp,A.hm,A.iR,A.aB,A.io,A.fc,A.e8,A.ip,A.hj,A.K,A.a4,A.fO,A.fl,A.bm,A.hC,A.iC,A.eO,A.aC,A.dD,A.S,A.be,A.eQ,A.bA,A.cO,A.hf,A.iB,A.hn,A.hG,A.dj,A.eJ,A.bP,A.b_,A.e4,A.iN,A.dH,A.aR,A.ew,A.B,A.cc,A.T,A.bj,A.cb,A.iE,A.fd,A.iJ,A.hM,A.a5,A.aQ,A.cN,A.bQ])
q(J.f2,[J.f5,J.dP,J.dQ,J.cR,J.cS,J.c5,J.bD])
q(J.dQ,[J.bF,J.F,A.bG,A.dZ])
q(J.bF,[J.ff,J.bM,J.bf])
r(J.f4,A.e6)
r(J.hu,J.F)
q(J.c5,[J.dO,J.f6])
q(A.d,[A.bO,A.u,A.bh,A.al,A.ba,A.bl,A.c4,A.cx,A.fw,A.fM,A.bR,A.cs,A.dq,A.dr,A.ds,A.dt,A.du,A.dv,A.dw,A.dx,A.dy,A.dz,A.dA,A.dB,A.dC,A.dI,A.aq,A.cf,A.cg,A.ch,A.ci,A.cj,A.ck,A.cl,A.cm,A.cn,A.co,A.cp,A.cq,A.cX])
q(A.bO,[A.c_,A.ex])
r(A.ee,A.c_)
r(A.ed,A.ex)
r(A.b6,A.ed)
q(A.E,[A.c0,A.aO,A.eg])
q(A.at,[A.eI,A.h6,A.f1,A.eH,A.fr,A.kS,A.kU,A.ij,A.ii,A.jk,A.iy,A.iA,A.hz,A.l0,A.l8,A.l9,A.ky,A.h4,A.h1,A.h9,A.ha,A.lb,A.la,A.kr,A.ks,A.i4,A.ih,A.ia,A.i9,A.i6,A.i8,A.i5,A.ic,A.id,A.ib,A.ie,A.jY,A.jp,A.jo,A.jq,A.k2,A.k4,A.jd,A.jf,A.jg,A.jh,A.jj,A.jL,A.jN,A.jM,A.jt,A.jB,A.jC,A.jy,A.jA,A.jz,A.jv,A.jr,A.js,A.kn,A.km,A.jU,A.jG,A.jR,A.jQ,A.jS,A.k0,A.jZ,A.k_,A.jT,A.jW,A.k5,A.jP,A.hS,A.hT,A.j3,A.iZ,A.j0,A.j_,A.j2,A.iY,A.iT,A.iU,A.iW,A.iX,A.iV,A.kj,A.lg,A.le,A.ld,A.lf,A.lc,A.kF,A.jn,A.jm,A.j8,A.j9,A.ja,A.jb,A.jD,A.k1,A.jE,A.hF,A.lh,A.kY,A.kZ,A.hL,A.kX,A.kV,A.kW,A.kk,A.kl,A.kR,A.kN,A.kO,A.kJ,A.kK,A.kI,A.kL,A.kM,A.kG,A.kH,A.kD,A.lj,A.kB,A.kA,A.kC,A.kx,A.kv,A.lk,A.iH,A.iF,A.iG,A.hJ,A.hI,A.i1,A.i0,A.i_,A.hZ,A.l5,A.l4,A.ll,A.kh,A.kg,A.kf,A.kc,A.kd,A.ka,A.k9,A.jO,A.iK,A.iL,A.jI,A.jH,A.k8,A.k7,A.jF,A.ke,A.hN,A.l6,A.l7,A.l2])
q(A.eI,[A.h7,A.hd,A.hw,A.kT,A.jl,A.ko,A.iz,A.hA,A.hc,A.hb,A.kq,A.ig,A.i7,A.k3,A.ji,A.jJ,A.jK,A.jX,A.jw,A.jx,A.j4,A.j6,A.j5,A.j7,A.j1,A.kE,A.kw,A.iI,A.ki,A.kb,A.hO,A.hQ,A.li])
q(A.U,[A.bE,A.bp,A.f8,A.ft,A.fm,A.fB,A.eE,A.aW,A.ea,A.fs,A.ct,A.eK])
r(A.d0,A.x)
r(A.a9,A.d0)
q(A.u,[A.a3,A.b9,A.af,A.bg,A.aF,A.cw,A.ei])
q(A.a3,[A.bn,A.bi,A.ef])
r(A.c1,A.bh)
r(A.cM,A.bl)
r(A.cL,A.c4)
q(A.aI,[A.bs,A.d4])
q(A.bs,[A.Q,A.ep,A.cA,A.d5])
r(A.cB,A.d4)
q(A.cJ,[A.aY,A.bc])
q(A.bk,[A.cK,A.eq])
q(A.cK,[A.b7,A.bd])
r(A.cP,A.f1)
r(A.e2,A.bp)
q(A.fr,[A.fp,A.cI])
r(A.c6,A.aO)
r(A.cU,A.bG)
q(A.dZ,[A.dT,A.ai])
q(A.ai,[A.el,A.en])
r(A.em,A.el)
r(A.bH,A.em)
r(A.eo,A.en)
r(A.aG,A.eo)
q(A.bH,[A.dU,A.dV])
q(A.aG,[A.dW,A.dX,A.dY,A.e_,A.e0,A.e1,A.ca])
r(A.d6,A.fB)
q(A.eH,[A.ik,A.il,A.iP,A.iq,A.iu,A.it,A.is,A.ir,A.ix,A.iw,A.iv,A.i3,A.k6,A.eM,A.h3,A.je,A.ju,A.jc])
r(A.eb,A.fA)
r(A.d3,A.eg)
r(A.aT,A.eq)
q(A.a2,[A.fR,A.fQ,A.eS,A.fu,A.c3])
r(A.eN,A.dp)
r(A.f9,A.eN)
r(A.fb,A.fR)
r(A.fa,A.fQ)
q(A.aW,[A.cY,A.f_])
r(A.eR,A.eG)
q(A.c3,[A.fF,A.fI,A.fJ])
q(A.eR,[A.fH,A.fK])
r(A.fG,A.fH)
q(A.fK,[A.fn,A.fo])
q(A.io,[A.b3,A.ap,A.bC,A.f7,A.hl])
r(A.eL,A.dC)
r(A.eP,A.be)
r(A.bB,A.cO)
r(A.hv,A.hf)
q(A.aq,[A.eT,A.eU,A.eV,A.eW,A.eX,A.eY,A.dJ,A.dK,A.dL,A.eZ,A.dM,A.dN])
r(A.fv,A.fd)
s(A.d0,A.bN)
s(A.ex,A.x)
s(A.el,A.x)
s(A.em,A.au)
s(A.en,A.x)
s(A.eo,A.au)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",o:"double",n:"num",t:"String",y:"bool",a4:"Null",k:"List",m:"Object",L:"Map",W:"JSObject"},mangledNames:{},types:["c(c)","y(c)","~()","~(c)","c(c,c)","a4(c)","k<o>(c)","N(T)","~(b_)","y(m?)","cb(c)","~(~())","~(@)","~(k<c>)","a4(T)","c(o)","~(ew)","bj(c)","0&()","y(@)","o(o)","k<L<t,m?>>(T)","t(c)","a4()","bj(T)","~(c,b_)","o(o?,o)","~(T)","k<c>(T)","m?(m?)","c?(c)","c(c,c,c,c)","N(c)","~(c,k<o>)","~(t)","a4(@)","~(m?,m?)","~(c,bP)","c()","~(k<c>,~(T)?)","k<L<t,m?>>(c)","~(d<c>,~(k<c>))","~(d<c>)","a4(~())","@(@)","@(t)","y(K<c,c>)","y(cr)","o(c)","o?(c)","bP(c)","N(t)","a4(@,bL)","~(c,k<aR>)","y(o)","~(d<aR>{onTop!y})","t(m?)","L<t,m?>(T)","y(L<m?,m?>)","~(c,@)","N?(T)","~(t,t)","d<L<t,m?>>(m?)","y(+(c,c,N))","c(c,c,c)","~(t[N?])","+(aQ,aQ?)(T)","aQ(T)","~(c,c)","d_(c)","y(t)","m?(t)","c(t)","c(+(c,c,N),+(c,c,N))","~(~(c,b_))","+(N,N)([k<c>])","c(K<c,c>,K<c,c>)","a4(m,bL)","K<t,m?>(@,@)","~(W)","c(@,@)","N()","0^(0^,0^)<n>","y(k<o>)","@(@,t)","k<aR>()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.Q&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.ep&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.cA&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.d5&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cB&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.pY(v.typeUniverse,JSON.parse('{"bf":"bF","ff":"bF","bM":"bF","t_":"bG","f5":{"y":[],"M":[]},"dP":{"a4":[],"M":[]},"dQ":{"W":[]},"bF":{"W":[]},"F":{"k":["1"],"u":["1"],"W":[],"d":["1"],"ae":["1"]},"f4":{"e6":[]},"hu":{"F":["1"],"k":["1"],"u":["1"],"W":[],"d":["1"],"ae":["1"]},"bZ":{"p":["1"]},"c5":{"o":[],"n":[],"aX":["n"]},"dO":{"o":[],"c":[],"n":[],"aX":["n"],"M":[]},"f6":{"o":[],"n":[],"aX":["n"],"M":[]},"bD":{"t":[],"aX":["t"],"hH":[],"ae":["@"],"M":[]},"d1":{"lt":[]},"ec":{"lt":[]},"bO":{"d":["2"]},"dn":{"p":["2"]},"c_":{"bO":["1","2"],"d":["2"],"d.E":"2"},"ee":{"c_":["1","2"],"bO":["1","2"],"u":["2"],"d":["2"],"d.E":"2"},"ed":{"x":["2"],"k":["2"],"bO":["1","2"],"u":["2"],"d":["2"]},"b6":{"ed":["1","2"],"x":["2"],"k":["2"],"bO":["1","2"],"u":["2"],"d":["2"],"x.E":"2","d.E":"2"},"c0":{"E":["3","4"],"L":["3","4"],"E.K":"3","E.V":"4"},"bE":{"U":[]},"a9":{"x":["c"],"bN":["c"],"k":["c"],"u":["c"],"d":["c"],"x.E":"c","bN.E":"c"},"u":{"d":["1"]},"a3":{"u":["1"],"d":["1"]},"bn":{"a3":["1"],"u":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"c8":{"p":["1"]},"bh":{"d":["2"],"d.E":"2"},"c1":{"bh":["1","2"],"u":["2"],"d":["2"],"d.E":"2"},"c9":{"p":["2"]},"bi":{"a3":["2"],"u":["2"],"d":["2"],"d.E":"2","a3.E":"2"},"al":{"d":["1"],"d.E":"1"},"cu":{"p":["1"]},"ba":{"d":["2"],"d.E":"2"},"dG":{"p":["2"]},"bl":{"d":["1"],"d.E":"1"},"cM":{"bl":["1"],"u":["1"],"d":["1"],"d.E":"1"},"e7":{"p":["1"]},"b9":{"u":["1"],"d":["1"],"d.E":"1"},"dE":{"p":["1"]},"c4":{"d":["+(c,1)"],"d.E":"+(c,1)"},"cL":{"c4":["1"],"u":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"aD":{"p":["+(c,1)"]},"d0":{"x":["1"],"bN":["1"],"k":["1"],"u":["1"],"d":["1"]},"Q":{"bs":[],"aI":[]},"ep":{"bs":[],"aI":[]},"cA":{"bs":[],"aI":[]},"d5":{"bs":[],"aI":[]},"cB":{"d4":[],"aI":[]},"cJ":{"L":["1","2"]},"aY":{"cJ":["1","2"],"L":["1","2"]},"cx":{"d":["1"],"d.E":"1"},"br":{"p":["1"]},"bc":{"cJ":["1","2"],"L":["1","2"]},"cK":{"bk":["1"],"bK":["1"],"u":["1"],"d":["1"]},"b7":{"cK":["1"],"bk":["1"],"bK":["1"],"u":["1"],"d":["1"]},"bd":{"cK":["1"],"bk":["1"],"bK":["1"],"u":["1"],"d":["1"]},"f1":{"at":[],"bb":[]},"cP":{"at":[],"bb":[]},"e2":{"bp":[],"U":[]},"f8":{"U":[]},"ft":{"U":[]},"er":{"bL":[]},"at":{"bb":[]},"eH":{"at":[],"bb":[]},"eI":{"at":[],"bb":[]},"fr":{"at":[],"bb":[]},"fp":{"at":[],"bb":[]},"cI":{"at":[],"bb":[]},"fm":{"U":[]},"aO":{"E":["1","2"],"lx":["1","2"],"L":["1","2"],"E.K":"1","E.V":"2"},"af":{"u":["1"],"d":["1"],"d.E":"1"},"I":{"p":["1"]},"bg":{"u":["1"],"d":["1"],"d.E":"1"},"ag":{"p":["1"]},"aF":{"u":["K<1,2>"],"d":["K<1,2>"],"d.E":"K<1,2>"},"dR":{"p":["K<1,2>"]},"c6":{"aO":["1","2"],"E":["1","2"],"lx":["1","2"],"L":["1","2"],"E.K":"1","E.V":"2"},"bs":{"aI":[]},"d4":{"aI":[]},"cQ":{"pu":[],"hH":[]},"ek":{"cr":[],"cT":[]},"fw":{"d":["cr"],"d.E":"cr"},"fx":{"p":["cr"]},"fq":{"cT":[]},"fM":{"d":["cT"],"d.E":"cT"},"fN":{"p":["cT"]},"cU":{"bG":[],"W":[],"dl":[],"M":[]},"bG":{"W":[],"dl":[],"M":[]},"dZ":{"W":[]},"fS":{"dl":[]},"dT":{"ls":[],"W":[],"M":[]},"ai":{"aE":["1"],"W":[],"ae":["1"]},"bH":{"x":["o"],"ai":["o"],"k":["o"],"aE":["o"],"u":["o"],"W":[],"ae":["o"],"d":["o"],"au":["o"]},"aG":{"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"]},"dU":{"bH":[],"hh":[],"x":["o"],"ai":["o"],"k":["o"],"aE":["o"],"u":["o"],"W":[],"ae":["o"],"d":["o"],"au":["o"],"M":[],"x.E":"o"},"dV":{"bH":[],"hi":[],"x":["o"],"ai":["o"],"k":["o"],"aE":["o"],"u":["o"],"W":[],"ae":["o"],"d":["o"],"au":["o"],"M":[],"x.E":"o"},"dW":{"aG":[],"hp":[],"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"],"M":[],"x.E":"c"},"dX":{"aG":[],"hq":[],"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"],"M":[],"x.E":"c"},"dY":{"aG":[],"hr":[],"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"],"M":[],"x.E":"c"},"e_":{"aG":[],"hX":[],"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"],"M":[],"x.E":"c"},"e0":{"aG":[],"d_":[],"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"],"M":[],"x.E":"c"},"e1":{"aG":[],"hY":[],"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"],"M":[],"x.E":"c"},"ca":{"aG":[],"N":[],"x":["c"],"ai":["c"],"k":["c"],"aE":["c"],"u":["c"],"W":[],"ae":["c"],"d":["c"],"au":["c"],"M":[],"x.E":"c"},"fB":{"U":[]},"d6":{"bp":[],"U":[]},"cC":{"p":["1"]},"bR":{"d":["1"],"d.E":"1"},"aN":{"U":[]},"eb":{"fA":["1"]},"ac":{"c2":["1"]},"eg":{"E":["1","2"],"L":["1","2"]},"d3":{"eg":["1","2"],"E":["1","2"],"L":["1","2"],"E.K":"1","E.V":"2"},"cw":{"u":["1"],"d":["1"],"d.E":"1"},"eh":{"p":["1"]},"aT":{"bk":["1"],"mx":["1"],"bK":["1"],"u":["1"],"d":["1"]},"cy":{"p":["1"]},"x":{"k":["1"],"u":["1"],"d":["1"]},"E":{"L":["1","2"]},"ei":{"u":["2"],"d":["2"],"d.E":"2"},"ej":{"p":["2"]},"bk":{"bK":["1"],"u":["1"],"d":["1"]},"eq":{"bk":["1"],"bK":["1"],"u":["1"],"d":["1"]},"fR":{"a2":["t","k<c>"]},"fQ":{"a2":["k<c>","t"]},"eG":{"b4":["k<c>"]},"eN":{"dp":["t","k<c>"]},"eS":{"a2":["t","t"],"a2.T":"t"},"f9":{"dp":["t","k<c>"]},"fb":{"a2":["t","k<c>"],"a2.T":"k<c>"},"fa":{"a2":["k<c>","t"],"a2.T":"t"},"fu":{"a2":["t","k<c>"],"a2.T":"k<c>"},"aB":{"aX":["aB"]},"o":{"n":[],"aX":["n"]},"c":{"n":[],"aX":["n"]},"k":{"u":["1"],"d":["1"]},"n":{"aX":["n"]},"cr":{"cT":[]},"bK":{"u":["1"],"d":["1"]},"t":{"aX":["t"],"hH":[]},"eE":{"U":[]},"bp":{"U":[]},"aW":{"U":[]},"cY":{"U":[]},"f_":{"U":[]},"ea":{"U":[]},"fs":{"U":[]},"ct":{"U":[]},"eK":{"U":[]},"fc":{"U":[]},"e8":{"U":[]},"ef":{"a3":["1"],"u":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"fO":{"bL":[]},"cs":{"d":["c"],"d.E":"c"},"fl":{"p":["c"]},"hr":{"k":["c"],"u":["c"],"d":["c"]},"N":{"k":["c"],"u":["c"],"d":["c"]},"hY":{"k":["c"],"u":["c"],"d":["c"]},"hp":{"k":["c"],"u":["c"],"d":["c"]},"hX":{"k":["c"],"u":["c"],"d":["c"]},"hq":{"k":["c"],"u":["c"],"d":["c"]},"d_":{"k":["c"],"u":["c"],"d":["c"]},"hh":{"k":["o"],"u":["o"],"d":["o"]},"hi":{"k":["o"],"u":["o"],"d":["o"]},"dD":{"b4":["aC"]},"c3":{"a2":["k<c>","aC"]},"eR":{"b4":["k<c>"]},"fF":{"c3":[],"a2":["k<c>","aC"],"a2.T":"aC"},"fH":{"b4":["k<c>"]},"fG":{"b4":["k<c>"]},"fI":{"c3":[],"a2":["k<c>","aC"],"a2.T":"aC"},"fJ":{"c3":[],"a2":["k<c>","aC"],"a2.T":"aC"},"fK":{"b4":["k<c>"]},"fn":{"b4":["k<c>"]},"fo":{"b4":["k<c>"]},"S":{"p":["n"]},"dq":{"w":[],"d":["n"],"d.E":"n"},"dr":{"w":[],"d":["n"],"d.E":"n"},"ds":{"w":[],"d":["n"],"d.E":"n"},"dt":{"w":[],"d":["n"],"d.E":"n"},"du":{"w":[],"d":["n"],"d.E":"n"},"dv":{"w":[],"d":["n"],"d.E":"n"},"dw":{"w":[],"d":["n"],"d.E":"n"},"dx":{"w":[],"d":["n"],"d.E":"n"},"dy":{"w":[],"d":["n"],"d.E":"n"},"dz":{"w":[],"d":["n"],"d.E":"n"},"dA":{"w":[],"d":["n"],"d.E":"n"},"dB":{"w":[],"d":["n"],"d.E":"n"},"dC":{"w":[],"d":["n"],"d.E":"n"},"eL":{"w":[],"d":["n"],"d.E":"n"},"eP":{"be":[]},"bB":{"cO":[]},"dI":{"d":["q"],"d.E":"q"},"aq":{"d":["q"]},"eT":{"aq":[],"d":["q"],"d.E":"q"},"eU":{"aq":[],"d":["q"],"d.E":"q"},"eV":{"aq":[],"d":["q"],"d.E":"q"},"eW":{"aq":[],"d":["q"],"d.E":"q"},"eX":{"aq":[],"d":["q"],"d.E":"q"},"eY":{"aq":[],"d":["q"],"d.E":"q"},"dJ":{"aq":[],"d":["q"],"d.E":"q"},"dK":{"aq":[],"d":["q"],"d.E":"q"},"dL":{"aq":[],"d":["q"],"d.E":"q"},"eZ":{"aq":[],"d":["q"],"d.E":"q"},"dM":{"aq":[],"d":["q"],"d.E":"q"},"dN":{"aq":[],"d":["q"],"d.E":"q"},"cf":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cg":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"ch":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"ci":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cj":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"ck":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cl":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cm":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cn":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"co":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cp":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cq":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"cX":{"q":[],"w":[],"d":["n"],"p":["q"],"d.E":"n"},"fv":{"fd":[]},"q":{"w":[],"p":["q"],"d":["n"]}}'))
A.pX(v.typeUniverse,JSON.parse('{"d0":1,"ex":2,"ai":1,"eq":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",d:"This PDF uses a kind of protection that is not supported."}
var t=(function rtii(){var s=A.aL
return{v:s("aN"),dI:s("dl"),fd:s("ls"),G:s("w"),e8:s("aX<@>"),e:s("b7<t>"),dy:s("aB"),U:s("u<@>"),dJ:s("B"),Q:s("U"),hh:s("dH"),h4:s("hh"),gN:s("hi"),Z:s("bb"),D:s("bc<ap,c>"),gu:s("bc<c,t>"),eh:s("bd<c>"),b:s("bA"),r:s("cO"),dQ:s("hp"),an:s("hq"),cu:s("hr"),bp:s("d<L<t,m?>>"),eo:s("d<aR>"),bM:s("d<o>"),hf:s("d<@>"),Y:s("d<c>"),b1:s("F<dH>"),cd:s("F<dI>"),O:s("F<W>"),x:s("F<k<o>>"),A:s("F<L<t,m?>>"),e2:s("F<L<m?,m?>>"),fr:s("F<e4>"),aO:s("F<cc>"),au:s("F<+(c,k<o>)>"),bT:s("F<+(c,c,N)>"),fz:s("F<a5>"),eK:s("F<bK<c>>"),d:s("F<aR>"),s:s("F<t>"),h:s("F<N>"),u:s("F<o>"),gn:s("F<@>"),t:s("F<c>"),a6:s("F<m?>"),bN:s("F<c?>"),a:s("F<n>"),aP:s("ae<@>"),T:s("dP"),m:s("W"),cj:s("bf"),aU:s("aE<@>"),gj:s("k<k<o>>"),J:s("k<L<t,m?>>"),W:s("k<aR>"),_:s("k<N>"),H:s("k<o>"),j:s("k<@>"),L:s("k<c>"),bj:s("k<n>"),gM:s("K<c,c>"),b6:s("K<t,m?>"),dS:s("L<t,a5>"),f:s("L<@,@>"),bS:s("L<c,c>"),I:s("L<t,m?>"),cv:s("L<m?,m?>"),e9:s("cU"),d4:s("bH"),eB:s("aG"),bm:s("ca"),P:s("a4"),K:s("m"),eI:s("T"),e3:s("e4"),R:s("cb"),C:s("bj"),gT:s("t2"),bQ:s("+()"),eb:s("+dictionary,jpeg(L<t,m?>,N)"),dw:s("+(aQ,aQ?)"),fY:s("+height,width(o,o)"),k:s("+(c,c)"),ei:s("+(m?,m?)"),eC:s("+(c,c,N)"),gr:s("a5"),cz:s("cr"),al:s("cs"),eg:s("aQ"),cJ:s("bK<c>"),E:s("b4<aC>"),l:s("bL"),N:s("t"),dm:s("M"),bV:s("bp"),h7:s("hX"),bv:s("d_"),go:s("hY"),p:s("N"),ak:s("bM"),dD:s("al<c>"),c:s("ac<@>"),hg:s("d3<m?,m?>"),av:s("bP"),ea:s("bR<L<t,m?>>"),y:s("y"),bO:s("y(m)"),fT:s("y(c)"),i:s("o"),z:s("@"),fO:s("@()"),B:s("@(m)"),V:s("@(m,bL)"),S:s("c"),eH:s("c2<a4>?"),bX:s("W?"),X:s("m?"),dk:s("t?"),aD:s("N?"),F:s("cv<@,@>?"),g:s("fD?"),fQ:s("y?"),cD:s("o?"),w:s("c?"),n:s("n?"),f5:s("~(T)?"),q:s("n"),o:s("~"),M:s("~()"),f8:s("~(k<c>)"),eV:s("~(c,b_)"),as:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.ba=J.f2.prototype
B.c=J.F.prototype
B.a=J.dO.prototype
B.b=J.c5.prototype
B.j=J.bD.prototype
B.bb=J.bf.prototype
B.bc=J.dQ.prototype
B.bt=A.dT.prototype
B.u=A.dU.prototype
B.a3=A.dV.prototype
B.a4=A.dW.prototype
B.Q=A.dX.prototype
B.a5=A.dY.prototype
B.v=A.e_.prototype
B.p=A.e0.prototype
B.f=A.ca.prototype
B.aw=J.ff.prototype
B.a6=J.bM.prototype
B.a7=new A.cP(A.rI(),A.aL("cP<c>"))
B.a8=new A.dE(A.aL("dE<0&>"))
B.F=new A.eO()
B.X=new A.eO()
B.bU=new A.hm()
B.az=new A.eS()
B.a9=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aA=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.aF=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.aB=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aE=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.aD=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.aC=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.aa=function(hooks) { return hooks; }

B.G=new A.f9()
B.r=new A.fb()
B.aG=new A.fc()
B.w=new A.hR()
B.Y=new A.fu()
B.H=new A.i2()
B.ab=new A.fF()
B.aH=new A.fI()
B.aI=new A.fJ()
B.R=new A.fO()
B.Z=new A.b3(0,"rgba")
B.ac=new A.b3(1,"bgra")
B.ad=new A.b3(2,"abgr")
B.ae=new A.b3(3,"argb")
B.a_=new A.b3(4,"rgb")
B.af=new A.b3(5,"bgr")
B.ag=new A.b3(6,"grayAlpha")
B.ah=new A.b3(7,"red")
B.I=new A.eL(4294967295)
B.e=s([],t.s)
B.ai=new A.B("The pages of this kind of form cannot be changed.",null,B.e)
B.aJ=new A.B("This kind of form cannot be filled in here.",null,B.e)
B.aK=new A.B("A page is damaged and could not be copied.",null,B.e)
B.aL=new A.B("The text of this comment cannot be changed.",null,B.e)
B.aM=new A.B("The page size is not valid.",null,B.e)
B.aN=new A.B("This password is too long. Use 60 characters or fewer.",null,B.e)
B.aO=new A.B("The picture is too large.",null,B.e)
B.aP=new A.B("This file is empty.",null,B.e)
B.aj=new A.B("There is not enough memory.",null,B.e)
B.q=new A.B("The comment could not be added.",null,B.e)
B.x=new A.B("The page could not be changed.",null,B.e)
B.aQ=new A.B("A field to fill in is not in this PDF.",null,B.e)
B.ak=new A.B("The picture is not valid.",null,B.e)
B.S=new A.B("A comment to change is not in this PDF.",null,B.e)
B.aR=new A.B("Comments cannot be kept in this kind of form.",null,B.e)
B.aS=new A.B("The form in this PDF is of a kind that cannot be changed.",null,B.e)
B.aT=new A.B("A PDF needs at least one page.",null,B.e)
B.aU=new A.B("A page has no size.",null,B.e)
B.aV=new A.B("The author of this PDF limits what can be done with it, so its password cannot be changed. Ask the author for a copy without limits.",null,B.e)
B.aW=new A.B("Some PDF apps would not accept this password. Use letters from A to Z, numbers and common signs.",null,B.e)
B.aX=new A.B("The picture has no size on the page.",null,B.e)
B.aY=new A.B("Could not make a new PDF.",null,B.e)
B.T=new A.B("The changed PDF could not be written.",null,B.e)
B.aZ=new A.B("The comment could not be removed.",null,B.e)
B.b_=new A.B("This comment is locked and cannot be removed.",null,B.e)
B.al=new A.B("The form could not be copied.",null,B.e)
B.J=new A.B("The form in this PDF could not be opened.",null,B.e)
B.b0=new A.B("The pages could not be put in this order.",null,B.e)
B.b1=new A.B("A chosen page has no file.",null,B.e)
B.b2=new A.B("The comment has no place on the page.",null,B.e)
B.b3=new A.B("Type a password first.",null,B.e)
B.b4=new A.B("The comment has no size on the page.",null,B.e)
B.b5=new A.B("This PDF has no fields to fill in.",null,B.e)
B.b6=new A.B("The pictures in this kind of form cannot be made smaller.",null,B.e)
B.b7=new A.B("The text of this comment could not be changed.",null,B.e)
B.U=new A.B("The picture could not be added.",null,B.e)
B.b8=new A.B(u.d,null,B.e)
B.y=new A.ap(0,"uint1")
B.z=new A.ap(1,"uint2")
B.A=new A.ap(10,"float32")
B.B=new A.ap(11,"float64")
B.C=new A.ap(2,"uint4")
B.n=new A.ap(3,"uint8")
B.K=new A.ap(4,"uint16")
B.L=new A.ap(5,"uint32")
B.M=new A.ap(6,"int8")
B.N=new A.ap(7,"int16")
B.O=new A.ap(8,"int32")
B.D=new A.ap(9,"float16")
B.b9=new A.hl(2,"sequence")
B.d=new A.bC(0,"none")
B.i=new A.bC(2,"ascii")
B.h=new A.bC(3,"short")
B.l=new A.bC(4,"long")
B.o=new A.bC(5,"rational")
B.E=new A.bC(7,"undefined")
B.a0=new A.f7(0,"yuv444")
B.bd=new A.f7(1,"yuv420")
B.be=new A.fa(!1)
B.bf=s([16,8,0],t.t)
B.am=s([252,243,207,63],t.t)
B.an=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.ao=s([63,207,243,252],t.t)
B.bg=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.V=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.bh=s([8,16],t.t)
B.ap=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.aq=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.t=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.P=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.ar=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.m=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.bi=s([1,0,0,1,0,0],t.u)
B.as=s([254,253,251,247,239,223,191,127],t.t)
B.at=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.au=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.bj=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.bk=s([],t.A)
B.a1=s([],t.t)
B.bl=s(["/Page","/Pages"],t.s)
B.bm=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.av=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.k=new A.bc([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.gu)
B.a2=new A.bc([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.gu)
B.W={}
B.bn=new A.aY(B.W,[],A.aL("aY<t,+(c,c)>"))
B.bo=new A.aY(B.W,[],A.aL("aY<c,+dictionary,jpeg(L<t,m?>,N)>"))
B.bp=new A.aY(B.W,[],A.aL("aY<c,+height,width(o,o)>"))
B.bv={high:0,medium:1,low:2}
B.bC=new A.cA(200,85)
B.bB=new A.cA(150,75)
B.bA=new A.cA(100,60)
B.bq=new A.aY(B.bv,[B.bC,B.bB,B.bA],A.aL("aY<t,+dots,jpeg(c,c)>"))
B.br=new A.bc([B.y,1,B.z,3,B.C,15,B.n,255,B.K,65535,B.L,4294967295,B.M,127,B.N,32767,B.O,2147483647,B.D,1,B.A,1,B.B,1],t.D)
B.bs=new A.bc([B.y,1,B.z,1,B.C,1,B.n,1,B.K,2,B.L,4,B.M,1,B.N,2,B.O,4,B.D,2,B.A,4,B.B,8],t.D)
B.ax=new A.Q(0,0)
B.bx=new A.Q(11,11)
B.by=new A.Q(5,15)
B.bz=new A.Q(8,15)
B.ay=new A.bd([B.D,B.A,B.B],A.aL("bd<ap>"))
B.bu={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.bD=new A.b7(B.bu,8,t.e)
B.bE=new A.bd([3,4,5,6,7,8,11,13,14,17,18,28],t.eh)
B.bF=new A.bd([40,41,47,60,62,91,93],t.eh)
B.bG=new A.b7(B.W,0,A.aL("b7<c>"))
B.bw={"/Sig":0,"/DocTimeStamp":1}
B.bH=new A.b7(B.bw,2,t.e)
B.bI=A.b2("dl")
B.bJ=A.b2("ls")
B.bK=A.b2("hh")
B.bL=A.b2("hi")
B.bM=A.b2("hp")
B.bN=A.b2("hq")
B.bO=A.b2("hr")
B.bP=A.b2("m")
B.bQ=A.b2("hX")
B.bR=A.b2("d_")
B.bS=A.b2("hY")
B.bT=A.b2("N")})();(function staticFields(){$.iD=null
$.aK=A.b([],A.aL("F<m>"))
$.mS=null
$.mh=null
$.mg=null
$.o5=null
$.nV=null
$.od=null
$.kz=null
$.l_=null
$.lY=null
$.iM=A.b([],A.aL("F<k<m>?>"))
$.d8=null
$.eA=null
$.eB=null
$.lQ=!1
$.a_=B.H
$.aa=null
$.mm=A.n9()})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"rY","oi",()=>A.kP("_$dart_dartClosure"))
s($,"rX","fY",()=>A.kP("_$dart_dartClosure_dartJSInterop"))
s($,"tf","dg",()=>A.pn(0))
s($,"tl","oz",()=>A.b([new J.f4()],A.aL("F<e6>")))
s($,"t4","om",()=>A.bq(A.hW({
toString:function(){return"$receiver$"}})))
s($,"t5","on",()=>A.bq(A.hW({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"t6","oo",()=>A.bq(A.hW(null)))
s($,"t7","op",()=>A.bq(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"ta","os",()=>A.bq(A.hW(void 0)))
s($,"tb","ot",()=>A.bq(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"t9","or",()=>A.bq(A.n7(null)))
s($,"t8","oq",()=>A.bq(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"td","ov",()=>A.bq(A.n7(void 0)))
s($,"tc","ou",()=>A.bq(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"te","m5",()=>A.pA())
s($,"ti","fZ",()=>A.fX(B.bP))
s($,"t1","ol",()=>{var r=new A.iC(new DataView(new ArrayBuffer(A.qf(8))))
r.e4()
return r})
s($,"rZ","oj",()=>J.oD(B.v.gE(A.pk(A.b([1],t.t))),0,null).getInt8(0)===1?B.X:B.F)
s($,"tk","oy",()=>A.mB(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"tn","oA",()=>{var r=null,q="ISOSpeed"
return A.ah([11,A.h("ProcessingSoftware",B.i,r),254,A.h("SubfileType",B.l,1),255,A.h("OldSubfileType",B.l,1),256,A.h("ImageWidth",B.l,1),257,A.h("ImageLength",B.l,1),258,A.h("BitsPerSample",B.h,1),259,A.h("Compression",B.h,1),262,A.h("PhotometricInterpretation",B.h,1),263,A.h("Thresholding",B.h,1),264,A.h("CellWidth",B.h,1),265,A.h("CellLength",B.h,1),266,A.h("FillOrder",B.h,1),269,A.h("DocumentName",B.i,r),270,A.h("ImageDescription",B.i,r),271,A.h("Make",B.i,r),272,A.h("Model",B.i,r),273,A.h("StripOffsets",B.l,r),274,A.h("Orientation",B.h,1),277,A.h("SamplesPerPixel",B.h,1),278,A.h("RowsPerStrip",B.l,1),279,A.h("StripByteCounts",B.l,1),280,A.h("MinSampleValue",B.h,1),281,A.h("MaxSampleValue",B.h,1),282,A.h("XResolution",B.o,1),283,A.h("YResolution",B.o,1),284,A.h("PlanarConfiguration",B.h,1),285,A.h("PageName",B.i,r),286,A.h("XPosition",B.o,1),287,A.h("YPosition",B.o,1),290,A.h("GrayResponseUnit",B.h,1),291,A.h("GrayResponseCurve",B.d,r),292,A.h("T4Options",B.d,r),293,A.h("T6Options",B.d,r),296,A.h("ResolutionUnit",B.h,1),297,A.h("PageNumber",B.h,2),300,A.h("ColorResponseUnit",B.d,r),301,A.h("TransferFunction",B.h,768),305,A.h("Software",B.i,r),306,A.h("DateTime",B.i,r),315,A.h("Artist",B.i,r),316,A.h("HostComputer",B.i,r),317,A.h("Predictor",B.h,1),318,A.h("WhitePoint",B.o,2),319,A.h("PrimaryChromaticities",B.o,6),320,A.h("ColorMap",B.h,r),321,A.h("HalftoneHints",B.h,2),322,A.h("TileWidth",B.l,1),323,A.h("TileLength",B.l,1),324,A.h("TileOffsets",B.l,r),325,A.h("TileByteCounts",B.l,r),326,A.h("BadFaxLines",B.d,r),327,A.h("CleanFaxData",B.d,r),328,A.h("ConsecutiveBadFaxLines",B.d,r),332,A.h("InkSet",B.d,r),333,A.h("InkNames",B.d,r),334,A.h("NumberofInks",B.d,r),336,A.h("DotRange",B.d,r),337,A.h("TargetPrinter",B.i,r),338,A.h("ExtraSamples",B.h,r),339,A.h("SampleFormat",B.h,1),340,A.h("SMinSampleValue",B.d,r),341,A.h("SMaxSampleValue",B.d,r),342,A.h("TransferRange",B.d,r),343,A.h("ClipPath",B.d,r),512,A.h("JPEGProc",B.d,r),513,A.h("JPEGInterchangeFormat",B.d,r),514,A.h("JPEGInterchangeFormatLength",B.d,r),529,A.h("YCbCrCoefficients",B.o,3),530,A.h("YCbCrSubSampling",B.h,1),531,A.h("YCbCrPositioning",B.h,1),532,A.h("ReferenceBlackWhite",B.o,6),700,A.h("ApplicationNotes",B.h,1),18246,A.h("Rating",B.h,1),33421,A.h("CFARepeatPatternDim",B.d,r),33422,A.h("CFAPattern",B.d,r),33423,A.h("BatteryLevel",B.d,r),33432,A.h("Copyright",B.i,r),33434,A.h("ExposureTime",B.o,1),33437,A.h("FNumber",B.o,r),33723,A.h("IPTC-NAA",B.l,1),34665,A.h("ExifOffset",B.d,r),34675,A.h("InterColorProfile",B.d,r),34850,A.h("ExposureProgram",B.h,1),34852,A.h("SpectralSensitivity",B.i,r),34853,A.h("GPSOffset",B.d,r),34855,A.h(q,B.l,1),34856,A.h("OECF",B.d,r),34864,A.h("SensitivityType",B.h,1),34866,A.h("RecommendedExposureIndex",B.l,1),34867,A.h(q,B.l,1),36864,A.h("ExifVersion",B.E,r),36867,A.h("DateTimeOriginal",B.i,r),36868,A.h("DateTimeDigitized",B.i,r),36880,A.h("OffsetTime",B.i,r),36881,A.h("OffsetTimeOriginal",B.i,r),36882,A.h("OffsetTimeDigitized",B.i,r),37121,A.h("ComponentsConfiguration",B.E,r),37122,A.h("CompressedBitsPerPixel",B.d,r),37377,A.h("ShutterSpeedValue",B.d,r),37378,A.h("ApertureValue",B.d,r),37379,A.h("BrightnessValue",B.d,r),37380,A.h("ExposureBiasValue",B.d,r),37381,A.h("MaxApertureValue",B.d,r),37382,A.h("SubjectDistance",B.d,r),37383,A.h("MeteringMode",B.d,r),37384,A.h("LightSource",B.d,r),37385,A.h("Flash",B.d,r),37386,A.h("FocalLength",B.d,r),37396,A.h("SubjectArea",B.d,r),37500,A.h("MakerNote",B.E,r),37510,A.h("UserComment",B.E,r),37520,A.h("SubSecTime",B.d,r),37521,A.h("SubSecTimeOriginal",B.d,r),37522,A.h("SubSecTimeDigitized",B.d,r),40091,A.h("XPTitle",B.d,r),40092,A.h("XPComment",B.d,r),40093,A.h("XPAuthor",B.d,r),40094,A.h("XPKeywords",B.d,r),40095,A.h("XPSubject",B.d,r),40960,A.h("FlashPixVersion",B.d,r),40961,A.h("ColorSpace",B.h,1),40962,A.h("ExifImageWidth",B.h,1),40963,A.h("ExifImageLength",B.h,1),40964,A.h("RelatedSoundFile",B.d,r),40965,A.h("InteroperabilityOffset",B.d,r),41483,A.h("FlashEnergy",B.d,r),41484,A.h("SpatialFrequencyResponse",B.d,r),41486,A.h("FocalPlaneXResolution",B.d,r),41487,A.h("FocalPlaneYResolution",B.d,r),41488,A.h("FocalPlaneResolutionUnit",B.d,r),41492,A.h("SubjectLocation",B.d,r),41493,A.h("ExposureIndex",B.d,r),41495,A.h("SensingMethod",B.d,r),41728,A.h("FileSource",B.d,r),41729,A.h("SceneType",B.d,r),41730,A.h("CVAPattern",B.d,r),41985,A.h("CustomRendered",B.d,r),41986,A.h("ExposureMode",B.d,r),41987,A.h("WhiteBalance",B.d,r),41988,A.h("DigitalZoomRatio",B.d,r),41989,A.h("FocalLengthIn35mmFilm",B.d,r),41990,A.h("SceneCaptureType",B.d,r),41991,A.h("GainControl",B.d,r),41992,A.h("Contrast",B.d,r),41993,A.h("Saturation",B.d,r),41994,A.h("Sharpness",B.d,r),41995,A.h("DeviceSettingDescription",B.d,r),41996,A.h("SubjectDistanceRange",B.d,r),42016,A.h("ImageUniqueID",B.d,r),42032,A.h("CameraOwnerName",B.i,r),42033,A.h("BodySerialNumber",B.i,r),42034,A.h("LensSpecification",B.d,r),42035,A.h("LensMake",B.i,r),42036,A.h("LensModel",B.i,r),42037,A.h("LensSerialNumber",B.i,r),42240,A.h("Gamma",B.o,1),50341,A.h("PrintIM",B.d,r),59932,A.h("Padding",B.d,r),59933,A.h("OffsetSchema",B.d,r),65e3,A.h("OwnerName",B.i,r),65001,A.h("SerialNumber",B.i,r)],t.S,A.aL("eQ"))})
s($,"tg","m6",()=>A.pi(1))
s($,"th","ow",()=>A.pz(B.u.gE($.m6()),0,null))
s($,"rV","lo",()=>new A.h3().$0())
s($,"rW","oh",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aL("F<d_>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.lo(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.oO((A.me(k)<<24|k<<16|k<<8|A.me(k)^k)>>>0,m))}j.push(A.mB(p))}return j})
s($,"tj","ox",()=>A.ak("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"t0","ok",()=>$.ol())})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bG,ArrayBuffer:A.cU,ArrayBufferView:A.dZ,DataView:A.dT,Float32Array:A.dU,Float64Array:A.dV,Int16Array:A.dW,Int32Array:A.dX,Int8Array:A.dY,Uint16Array:A.e_,Uint32Array:A.e0,Uint8ClampedArray:A.e1,CanvasPixelArray:A.e1,Uint8Array:A.ca})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ai.$nativeSuperclassTag="ArrayBufferView"
A.el.$nativeSuperclassTag="ArrayBufferView"
A.em.$nativeSuperclassTag="ArrayBufferView"
A.bH.$nativeSuperclassTag="ArrayBufferView"
A.en.$nativeSuperclassTag="ArrayBufferView"
A.eo.$nativeSuperclassTag="ArrayBufferView"
A.aG.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$2$1=function(a){return this(a)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.l1
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()