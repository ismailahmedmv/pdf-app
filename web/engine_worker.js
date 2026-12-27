// Built by tool/build_engine_worker.dart. Source 525eb87a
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
if(a[b]!==s){A.tf(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.mb(b)
return new s(c,this)}:function(){if(s===null)s=A.mb(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.mb(a).prototype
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
mj(a,b,c,d){return{i:a,p:b,e:c,x:d}},
l0(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.me==null){A.rU()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.ns("Return interceptor for "+A.E(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.iM
if(o==null)o=$.iM=A.l_(n)
p=q[o]}if(p!=null)return p
p=A.t1(a)
if(p!=null)return p
if(typeof a=="function")return B.bj
s=Object.getPrototypeOf(a)
if(s==null)return B.aB
if(s===Object.prototype)return B.aB
if(typeof q=="function"){o=$.iM
if(o==null)o=$.iM=A.l_(n)
Object.defineProperty(q,o,{value:B.a7,enumerable:false,writable:true,configurable:true})
return B.a7}return B.a7},
mK(a,b){if(a<0||a>4294967295)throw A.e(A.aa(a,0,4294967295,"length",null))
return J.pm(new Array(a),b)},
hx(a,b){if(a<0)throw A.e(A.ax("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.h("F<0>"))},
hw(a,b){if(a<0)throw A.e(A.ax("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.h("F<0>"))},
pm(a,b){var s=A.b(a,b.h("F<0>"))
s.$flags=1
return s},
pn(a,b){var s=t.e8
return J.oX(s.a(a),s.a(b))},
mL(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
po(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.mL(r))break;++b}return b},
pp(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.mL(q))break}return b},
bZ(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dR.prototype
return J.fa.prototype}if(typeof a=="string")return J.bH.prototype
if(a==null)return J.dS.prototype
if(typeof a=="boolean")return J.f9.prototype
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bj.prototype
if(typeof a=="symbol")return J.cU.prototype
if(typeof a=="bigint")return J.cT.prototype
return a}if(a instanceof A.m)return a
return J.l0(a)},
H(a){if(typeof a=="string")return J.bH.prototype
if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bj.prototype
if(typeof a=="symbol")return J.cU.prototype
if(typeof a=="bigint")return J.cT.prototype
return a}if(a instanceof A.m)return a
return J.l0(a)},
as(a){if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bj.prototype
if(typeof a=="symbol")return J.cU.prototype
if(typeof a=="bigint")return J.cT.prototype
return a}if(a instanceof A.m)return a
return J.l0(a)},
rO(a){if(typeof a=="number")return J.c9.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.bQ.prototype
return a},
rP(a){if(typeof a=="number")return J.c9.prototype
if(typeof a=="string")return J.bH.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.bQ.prototype
return a},
rQ(a){if(typeof a=="string")return J.bH.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.bQ.prototype
return a},
c_(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bj.prototype
if(typeof a=="symbol")return J.cU.prototype
if(typeof a=="bigint")return J.cT.prototype
return a}if(a instanceof A.m)return a
return J.l0(a)},
C(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bZ(a).N(a,b)},
J(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.t0(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.H(a).i(a,b)},
c1(a,b,c){return J.as(a).m(a,b,c)},
cH(a,b){return J.as(a).v(a,b)},
oQ(a,b){return J.as(a).S(a,b)},
mr(a,b){return J.rQ(a).cq(a,b)},
oR(a,b){return J.as(a).af(a,b)},
h3(a){return J.c_(a).dn(a)},
oS(a,b,c){return J.c_(a).bC(a,b,c)},
oT(a){return J.c_(a).dr(a)},
oU(a,b,c){return J.c_(a).bD(a,b,c)},
oV(a,b,c){return J.c_(a).ds(a,b,c)},
oW(a){return J.c_(a).dt(a)},
lD(a,b,c){return J.c_(a).bE(a,b,c)},
b9(a){return J.c_(a).du(a)},
dk(a,b,c){return J.c_(a).bF(a,b,c)},
ms(a,b){return J.as(a).bG(a,b)},
oX(a,b){return J.rP(a).aq(a,b)},
mt(a,b){return J.H(a).M(a,b)},
h4(a,b){return J.as(a).Y(a,b)},
oY(a,b){return J.as(a).an(a,b)},
oZ(a,b,c){return J.as(a).bL(a,b,c)},
mu(a,b){return J.as(a).a2(a,b)},
mv(a){return J.as(a).gaG(a)},
aD(a){return J.bZ(a).gC(a)},
mw(a){return J.H(a).gH(a)},
P(a){return J.as(a).gp(a)},
mx(a){return J.as(a).gaH(a)},
a7(a){return J.H(a).gk(a)},
p_(a){return J.bZ(a).ga3(a)},
lE(a,b,c){return J.as(a).aP(a,b,c)},
p0(a,b,c,d,e){return J.as(a).a6(a,b,c,d,e)},
cI(a,b){return J.as(a).al(a,b)},
lF(a){return J.rO(a).t(a)},
bB(a){return J.bZ(a).q(a)},
f6:function f6(){},
f9:function f9(){},
dS:function dS(){},
dT:function dT(){},
bJ:function bJ(){},
fk:function fk(){},
bQ:function bQ(){},
bj:function bj(){},
cT:function cT(){},
cU:function cU(){},
F:function F(a){this.$ti=a},
f8:function f8(){},
hy:function hy(a){this.$ti=a},
c2:function c2(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c9:function c9(){},
dR:function dR(){},
fa:function fa(){},
bH:function bH(){}},A={lK:function lK(){},
dp(a,b,c){if(t.U.b(a))return new A.eh(a,b.h("@<0>").G(c).h("eh<1,2>"))
return new A.c3(a,b.h("@<0>").G(c).h("c3<1,2>"))},
mN(a){return new A.bI("Field '"+a+"' has been assigned during initialization.")},
mO(a){return new A.bI("Field '"+a+"' has not been initialized.")},
pr(a){return new A.bI("Field '"+a+"' has already been initialized.")},
bs(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
i2(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
kE(a,b,c){return a},
mg(a){var s,r
for(s=$.aM.length,r=0;r<s;++r)if(a===$.aM[r])return!0
return!1},
d1(a,b,c,d){A.al(b,"start")
if(c!=null){A.al(c,"end")
if(b>c)A.v(A.aa(b,0,c,"start",null))}return new A.br(a,b,c,d.h("br<0>"))},
hF(a,b,c,d){if(t.U.b(a))return new A.c5(a,b,c.h("@<0>").G(d).h("c5<1,2>"))
return new A.bl(a,b,c.h("@<0>").G(d).h("bl<1,2>"))},
np(a,b,c){var s="count"
if(t.U.b(a)){A.dm(b,s,t.S)
A.al(b,s)
return new A.cO(a,b,c.h("cO<0>"))}A.dm(b,s,t.S)
A.al(b,s)
return new A.bp(a,b,c.h("bp<0>"))},
hs(a,b,c){return new A.cN(a,b,c.h("cN<0>"))},
ay(){return new A.cv("No element")},
pj(){return new A.cv("Too many elements")},
mJ(){return new A.cv("Too few elements")},
d4:function d4(a){this.a=0
this.b=a},
ef:function ef(a){this.a=0
this.b=a},
bS:function bS(){},
dq:function dq(a,b){this.a=a
this.$ti=b},
c3:function c3(a,b){this.a=a
this.$ti=b},
eh:function eh(a,b){this.a=a
this.$ti=b},
eg:function eg(){},
ba:function ba(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b){this.a=a
this.$ti=b},
hb:function hb(a,b){this.a=a
this.b=b},
ha:function ha(a){this.a=a},
bI:function bI(a){this.a=a},
ae:function ae(a){this.a=a},
hY:function hY(){},
u:function u(){},
a3:function a3(){},
br:function br(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cb:function cb(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bl:function bl(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a,b,c){this.a=a
this.b=b
this.$ti=c},
cc:function cc(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bm:function bm(a,b,c){this.a=a
this.b=b
this.$ti=c},
an:function an(a,b,c){this.a=a
this.b=b
this.$ti=c},
cw:function cw(a,b,c){this.a=a
this.b=b
this.$ti=c},
be:function be(a,b,c){this.a=a
this.b=b
this.$ti=c},
dJ:function dJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bp:function bp(a,b,c){this.a=a
this.b=b
this.$ti=c},
cO:function cO(a,b,c){this.a=a
this.b=b
this.$ti=c},
e9:function e9(a,b,c){this.a=a
this.b=b
this.$ti=c},
bd:function bd(a){this.$ti=a},
dG:function dG(a){this.$ti=a},
c8:function c8(a,b,c){this.a=a
this.b=b
this.$ti=c},
cN:function cN(a,b,c){this.a=a
this.b=b
this.$ti=c},
aG:function aG(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
au:function au(){},
bR:function bR(){},
d3:function d3(){},
eB:function eB(){},
pa(){throw A.e(A.aT("Cannot modify unmodifiable Map"))},
pb(){throw A.e(A.aT("Cannot modify constant Set"))},
ow(a){var s=A.ov(a)
if(s!=null)return s
return"minified:"+a},
t0(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
E(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bB(a)
return s},
e7(a){var s,r=$.nb
if(r==null)r=$.nb=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
fn(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.e(A.aa(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
ni(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.j.dR(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
fm(a){var s,r,q,p
if(a instanceof A.m)return A.aw(A.ac(a),null)
s=J.bZ(a)
if(s===B.bi||s===B.bk||t.ak.b(a)){r=B.aa(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aw(A.ac(a),null)},
nj(a){var s,r,q
if(a==null||typeof a=="number"||A.k4(a))return J.bB(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.at)return a.q(0)
if(a instanceof A.aL)return a.di(!0)
s=$.oO()
for(r=0;r<1;++r){q=s[r].fK(a)
if(q!=null)return q}return"Instance of '"+A.fm(a)+"'"},
pC(){return Date.now()},
pE(){var s,r
if($.hS!==0)return
$.hS=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.hS=1e6
$.lQ=new A.hR(r)},
na(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
pG(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a2)(a),++r){q=a[r]
if(!A.cF(q))throw A.e(A.bY(q))
if(q<=65535)B.c.v(p,q)
else if(q<=1114111){B.c.v(p,55296+(B.a.u(q-65536,10)&1023))
B.c.v(p,56320+(q&1023))}else throw A.e(A.bY(q))}return A.na(p)},
pF(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.cF(q))throw A.e(A.bY(q))
if(q<0)throw A.e(A.bY(q))
if(q>65535)return A.pG(a)}return A.na(a)},
pH(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
fo(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.u(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.aa(a,0,1114111,null,null))},
nl(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.a.a5(h,1000)
g+=B.a.a8(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
aK(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
fl(a){return a.c?A.aK(a).getUTCFullYear()+0:A.aK(a).getFullYear()+0},
ng(a){return a.c?A.aK(a).getUTCMonth()+1:A.aK(a).getMonth()+1},
nc(a){return a.c?A.aK(a).getUTCDate()+0:A.aK(a).getDate()+0},
nd(a){return a.c?A.aK(a).getUTCHours()+0:A.aK(a).getHours()+0},
nf(a){return a.c?A.aK(a).getUTCMinutes()+0:A.aK(a).getMinutes()+0},
nh(a){return a.c?A.aK(a).getUTCSeconds()+0:A.aK(a).getSeconds()+0},
ne(a){return a.c?A.aK(a).getUTCMilliseconds()+0:A.aK(a).getMilliseconds()+0},
pD(a){var s=a.$thrownJsError
if(s==null)return null
return A.dg(s)},
nk(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a1(a,s)
a.$thrownJsError=s
s.stack=b.q(0)}},
I(a){throw A.e(A.bY(a))},
a(a,b){if(a==null)J.a7(a)
throw A.e(A.fY(a,b))},
fY(a,b){var s,r="index"
if(!A.cF(b))return new A.aX(!0,b,r,null)
s=A.j(J.a7(a))
if(b<0||b>=s)return A.f4(b,s,a,null,r)
return A.hW(b,r)},
rI(a,b,c){if(a>c)return A.aa(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aa(b,a,c,"end",null)
return new A.aX(!0,b,"end",null)},
bY(a){return new A.aX(!0,a,null,null)},
bz(a){return a},
e(a){return A.a1(a,new Error())},
a1(a,b){var s
if(a==null)a=new A.bt()
b.dartException=a
s=A.tg
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
tg(){return J.bB(this.dartException)},
v(a,b){throw A.a1(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.v(A.qy(a,b,c),s)},
qy(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.ec("'"+s+"': Cannot "+o+" "+l+k+n)},
a2(a){throw A.e(A.Y(a))},
bu(a){var s,r,q,p,o,n
a=A.ou(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.i3(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
i4(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
nr(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
lL(a,b){var s=b==null,r=s?null:b.method
return new A.fc(a,r,s?null:b.receiver)},
b8(a){var s
if(a==null)return new A.hH(a)
if(a instanceof A.dI){s=a.a
return A.c0(a,s==null?A.eC(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.c0(a,a.dartException)
return A.rv(a)},
c0(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
rv(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.u(r,16)&8191)===10)switch(q){case 438:return A.c0(a,A.lL(A.E(s)+" (Error "+q+")",null))
case 445:case 5007:A.E(s)
return A.c0(a,new A.e5())}}if(a instanceof TypeError){p=$.oC()
o=$.oD()
n=$.oE()
m=$.oF()
l=$.oI()
k=$.oJ()
j=$.oH()
$.oG()
i=$.oL()
h=$.oK()
g=p.ar(s)
if(g!=null)return A.c0(a,A.lL(A.ao(s),g))
else{g=o.ar(s)
if(g!=null){g.method="call"
return A.c0(a,A.lL(A.ao(s),g))}else if(n.ar(s)!=null||m.ar(s)!=null||l.ar(s)!=null||k.ar(s)!=null||j.ar(s)!=null||m.ar(s)!=null||i.ar(s)!=null||h.ar(s)!=null){A.ao(s)
return A.c0(a,new A.e5())}}return A.c0(a,new A.fy(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.ea()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.c0(a,new A.aX(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.ea()
return a},
dg(a){var s
if(a instanceof A.dI)return a.b
if(a==null)return new A.ev(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ev(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
h0(a){if(a==null)return J.aD(a)
if(typeof a=="object")return A.e7(a)
return J.aD(a)},
rE(a){if(typeof a=="number")return B.b.gC(a)
if(a instanceof A.fS)return A.e7(a)
if(a instanceof A.aL)return a.gC(a)
return A.h0(a)},
ol(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
rM(a,b){var s,r=a.length
for(s=0;s<r;++s)b.v(0,a[s])
return b},
qS(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.iy("Unsupported number of arguments for wrapped closure"))},
de(a,b){var s=a.$identity
if(!!s)return s
s=A.rF(a,b)
a.$identity=s
return s},
rF(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.qS)},
p8(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.fu().constructor.prototype):Object.create(new A.cK(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.mD(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.p4(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.mD(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
p4(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.p2)}throw A.e("Error in functionType of tearoff")},
p5(a,b,c,d){var s=A.mC
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
mD(a,b,c,d){if(c)return A.p7(a,b,d)
return A.p5(b.length,d,a,b)},
p6(a,b,c,d){var s=A.mC,r=A.p3
switch(b?-1:a){case 0:throw A.e(new A.fr("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
p7(a,b,c){var s,r
if($.mA==null)$.mA=A.mz("interceptor")
if($.mB==null)$.mB=A.mz("receiver")
s=b.length
r=A.p6(s,c,a,b)
return r},
mb(a){return A.p8(a)},
p2(a,b){return A.ez(v.typeUniverse,A.ac(a.a),b)},
mC(a){return a.a},
p3(a){return a.b},
mz(a){var s,r,q,p=new A.cK("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.ax("Field name "+a+" not found.",null))},
l_(a){return v.getIsolateTag(a)},
tK(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
t1(a){var s,r,q,p,o,n=A.ao($.on.$1(a)),m=$.kK[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lb[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.eD($.oc.$2(a,n))
if(q!=null){m=$.kK[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lb[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.lf(s)
$.kK[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.lb[n]=s
return s}if(p==="-"){o=A.lf(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.oq(a,s)
if(p==="*")throw A.e(A.ns(n))
if(v.leafTags[n]===true){o=A.lf(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.oq(a,s)},
oq(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.mj(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
lf(a){return J.mj(a,!1,null,!!a.$iaH)},
t2(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.lf(s)
else return J.mj(s,c,null,null)},
rU(){if(!0===$.me)return
$.me=!0
A.rV()},
rV(){var s,r,q,p,o,n,m,l
$.kK=Object.create(null)
$.lb=Object.create(null)
A.rT()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.ot.$1(o)
if(n!=null){m=A.t2(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
rT(){var s,r,q,p,o,n,m=B.aF()
m=A.dd(B.aG,A.dd(B.aH,A.dd(B.ab,A.dd(B.ab,A.dd(B.aI,A.dd(B.aJ,A.dd(B.aK(B.aa),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.on=new A.l2(p)
$.oc=new A.l3(o)
$.ot=new A.l4(n)},
dd(a,b){return a(b)||b},
rG(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
mM(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.ho("Illegal RegExp pattern ("+String(o)+")",a,null))},
tc(a,b,c){var s=a.indexOf(b,c)
return s>=0},
ok(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
ou(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aO(a,b,c){var s
if(typeof b=="string")return A.te(a,b,c)
if(b instanceof A.cS){s=b.gd5()
s.lastIndex=0
return a.replace(s,A.ok(c))}return A.td(a,b,c)},
td(a,b,c){var s,r,q,p
for(s=J.mr(b,a),s=s.gp(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gbZ())+c
r=p.gbJ()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
te(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ou(b),"g"),A.ok(c))},
R:function R(a,b){this.a=a
this.b=b},
et:function et(a,b){this.a=a
this.b=b},
cC:function cC(a,b){this.a=a
this.b=b},
d8:function d8(a,b){this.a=a
this.b=b},
cD:function cD(a,b,c){this.a=a
this.b=b
this.c=c},
cL:function cL(){},
hh:function hh(a,b,c){this.a=a
this.b=b
this.c=c},
aZ:function aZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
cz:function cz(a,b){this.a=a
this.$ti=b},
bv:function bv(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bg:function bg(a,b){this.a=a
this.$ti=b},
cM:function cM(){},
bb:function bb(a,b,c){this.a=a
this.b=b
this.$ti=c},
bh:function bh(a,b){this.a=a
this.$ti=b},
f5:function f5(){},
cR:function cR(a,b){this.a=a
this.$ti=b},
hR:function hR(a){this.a=a},
e8:function e8(){},
i3:function i3(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
e5:function e5(){},
fc:function fc(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a){this.a=a},
hH:function hH(a){this.a=a},
dI:function dI(a,b){this.a=a
this.b=b},
ev:function ev(a){this.a=a
this.b=null},
at:function at(){},
eL:function eL(){},
eM:function eM(){},
fw:function fw(){},
fu:function fu(){},
cK:function cK(a,b){this.a=a
this.b=b},
fr:function fr(a){this.a=a},
aR:function aR(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hA:function hA(a){this.a=a},
hB:function hB(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ag:function ag(a,b){this.a=a
this.$ti=b},
K:function K(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b_:function b_(a,b){this.a=a
this.$ti=b},
ah:function ah(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aI:function aI(a,b){this.a=a
this.$ti=b},
dU:function dU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ca:function ca(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
l2:function l2(a){this.a=a},
l3:function l3(a){this.a=a},
l4:function l4(a){this.a=a},
aL:function aL(){},
bw:function bw(){},
d7:function d7(){},
cS:function cS(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
eo:function eo(a){this.b=a},
fA:function fA(a,b,c){this.a=a
this.b=b
this.c=c},
fB:function fB(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fv:function fv(a,b){this.a=a
this.c=b},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
fQ:function fQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
tf(a){throw A.a1(A.mN(a),new Error())},
S(){throw A.a1(A.mO(""),new Error())},
lB(){throw A.a1(A.pr(""),new Error())},
lA(){throw A.a1(A.mN(""),new Error())},
nt(){var s=new A.iw()
return s.b=s},
iw:function iw(){this.b=null},
qv(a){return a},
by(a,b,c){},
B(a){var s,r,q
if(t.aP.b(a))return a
s=J.H(a)
r=A.dV(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.c.m(r,q,s.i(a,q))
return r},
pv(a,b,c){var s
A.by(a,b,c)
s=new DataView(a,b)
return s},
pw(a){return new Float32Array(a)},
px(a,b,c){A.by(a,b,c)
c=B.a.a8(a.byteLength-b,4)
return new Float32Array(a,b,c)},
py(a){return new Uint16Array(A.B(a))},
pz(a,b,c){A.by(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
mV(a){return new Uint32Array(A.B(a))},
pA(a,b,c){A.by(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
pB(a){return new Uint8Array(a)},
mW(a,b,c){A.by(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bx(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.fY(b,a))},
m0(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.rI(a,b,c))
if(b==null)return c
return b},
bK:function bK(){},
cW:function cW(){},
e1:function e1(){},
fV:function fV(a){this.a=a},
dW:function dW(){},
aj:function aj(){},
bL:function bL(){},
aJ:function aJ(){},
dX:function dX(){},
dY:function dY(){},
dZ:function dZ(){},
e_:function e_(){},
e0:function e0(){},
e2:function e2(){},
e3:function e3(){},
e4:function e4(){},
cd:function cd(){},
ep:function ep(){},
eq:function eq(){},
er:function er(){},
es:function es(){},
lR(a,b){var s=b.c
return s==null?b.c=A.ex(a,"c6",[b.x]):s},
no(a){var s=a.w
if(s===6||s===7)return A.no(a.x)
return s===11||s===12},
pL(a){return a.as},
aN(a){return A.iZ(v.typeUniverse,a,!1)},
t_(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.bX(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
bX(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bX(a1,s,a3,a4)
if(r===s)return a2
return A.nD(a1,r,!0)
case 7:s=a2.x
r=A.bX(a1,s,a3,a4)
if(r===s)return a2
return A.nC(a1,r,!0)
case 8:q=a2.y
p=A.dc(a1,q,a3,a4)
if(p===q)return a2
return A.ex(a1,a2.x,p)
case 9:o=a2.x
n=A.bX(a1,o,a3,a4)
m=a2.y
l=A.dc(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.lX(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dc(a1,j,a3,a4)
if(i===j)return a2
return A.nE(a1,k,i)
case 11:h=a2.x
g=A.bX(a1,h,a3,a4)
f=a2.y
e=A.rr(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.nB(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dc(a1,d,a3,a4)
o=a2.x
n=A.bX(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.lY(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.eJ("Attempted to substitute unexpected RTI kind "+a0))}},
dc(a,b,c,d){var s,r,q,p,o=b.length,n=A.j0(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bX(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
rs(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.j0(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bX(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
rr(a,b,c,d){var s,r=b.a,q=A.dc(a,r,c,d),p=b.b,o=A.dc(a,p,c,d),n=b.c,m=A.rs(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fG()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
kF(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.rS(s)
return a.$S()}return null},
rZ(a,b){var s
if(A.no(b))if(a instanceof A.at){s=A.kF(a)
if(s!=null)return s}return A.ac(a)},
ac(a){if(a instanceof A.m)return A.f(a)
if(Array.isArray(a))return A.W(a)
return A.m5(J.bZ(a))},
W(a){var s=a[v.arrayRti],r=t.gn
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
f(a){var s=a.$ti
return s!=null?s:A.m5(a)},
m5(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.qO(a,s)},
qO(a,b){var s=a instanceof A.at?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.qe(v.typeUniverse,s.name)
b.$ccache=r
return r},
rS(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.iZ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
rR(a){return A.bA(A.f(a))},
mc(a){var s=A.kF(a)
return A.bA(s==null?A.ac(a):s)},
m9(a){var s
if(a instanceof A.aL)return A.rK(a.$r,a.ca())
s=a instanceof A.at?A.kF(a):null
if(s!=null)return s
if(t.dm.b(a))return J.p_(a).a
if(Array.isArray(a))return A.W(a)
return A.ac(a)},
bA(a){var s=a.r
return s==null?a.r=new A.fS(a):s},
rK(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.ez(v.typeUniverse,A.m9(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.nG(v.typeUniverse,s,A.m9(q[r]))}return A.ez(v.typeUniverse,s,a)},
b4(a){return A.bA(A.iZ(v.typeUniverse,a,!1))},
qN(a){var s=this
s.b=A.ro(s)
return s.b(a)},
ro(a){var s,r,q,p,o
if(a===t.K)return A.qZ
if(A.cG(a))return A.r2
s=a.w
if(s===6)return A.qG
if(s===1)return A.nY
if(s===7)return A.qU
r=A.rn(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cG)){a.f="$i"+q
if(q==="k")return A.qX
if(a===t.m)return A.qW
return A.r1}}else if(s===10){p=A.rG(a.x,a.y)
o=p==null?A.nY:p
return o==null?A.eC(o):o}return A.qE},
rn(a){if(a.w===8){if(a===t.S)return A.cF
if(a===t.i||a===t.q)return A.qY
if(a===t.N)return A.r0
if(a===t.y)return A.k4}return null},
qM(a){var s=this,r=A.qD
if(A.cG(s))r=A.qk
else if(s===t.K)r=A.eC
else if(A.dh(s)){r=A.qF
if(s===t.w)r=A.qi
else if(s===t.dk)r=A.eD
else if(s===t.fQ)r=A.nK
else if(s===t.n)r=A.m_
else if(s===t.cD)r=A.nL
else if(s===t.bX)r=A.qj}else if(s===t.S)r=A.j
else if(s===t.N)r=A.ao
else if(s===t.y)r=A.lZ
else if(s===t.q)r=A.aC
else if(s===t.i)r=A.Z
else if(s===t.m)r=A.da
s.a=r
return s.a(a)},
qE(a){var s=this
if(a==null)return A.dh(s)
return A.oo(v.typeUniverse,A.rZ(a,s),s)},
qG(a){if(a==null)return!0
return this.x.b(a)},
r1(a){var s,r=this
if(a==null)return A.dh(r)
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.bZ(a)[s]},
qX(a){var s,r=this
if(a==null)return A.dh(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.bZ(a)[s]},
qW(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.m)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
nX(a){if(typeof a=="object"){if(a instanceof A.m)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
qD(a){var s=this
if(a==null){if(A.dh(s))return a}else if(s.b(a))return a
throw A.a1(A.nQ(a,s),new Error())},
qF(a){var s=this
if(a==null||s.b(a))return a
throw A.a1(A.nQ(a,s),new Error())},
nQ(a,b){return new A.d9("TypeError: "+A.nu(a,A.aw(b,null)))},
oe(a,b,c,d){if(A.oo(v.typeUniverse,a,b))return a
throw A.a1(A.q6("The type argument '"+A.aw(a,null)+"' is not a subtype of the type variable bound '"+A.aw(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
nu(a,b){return A.hk(a)+": type '"+A.aw(A.m9(a),null)+"' is not a subtype of type '"+b+"'"},
q6(a){return new A.d9("TypeError: "+a)},
aV(a,b){return new A.d9("TypeError: "+A.nu(a,b))},
qU(a){var s=this
return s.x.b(a)||A.lR(v.typeUniverse,s).b(a)},
qZ(a){return a!=null},
eC(a){if(a!=null)return a
throw A.a1(A.aV(a,"Object"),new Error())},
r2(a){return!0},
qk(a){return a},
nY(a){return!1},
k4(a){return!0===a||!1===a},
lZ(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.aV(a,"bool"),new Error())},
nK(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.aV(a,"bool?"),new Error())},
Z(a){if(typeof a=="number")return a
throw A.a1(A.aV(a,"double"),new Error())},
nL(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aV(a,"double?"),new Error())},
cF(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.aV(a,"int"),new Error())},
qi(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.aV(a,"int?"),new Error())},
qY(a){return typeof a=="number"},
aC(a){if(typeof a=="number")return a
throw A.a1(A.aV(a,"num"),new Error())},
m_(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aV(a,"num?"),new Error())},
r0(a){return typeof a=="string"},
ao(a){if(typeof a=="string")return a
throw A.a1(A.aV(a,"String"),new Error())},
eD(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.aV(a,"String?"),new Error())},
da(a){if(A.nX(a))return a
throw A.a1(A.aV(a,"JSObject"),new Error())},
qj(a){if(a==null)return a
if(A.nX(a))return a
throw A.a1(A.aV(a,"JSObject?"),new Error())},
o6(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aw(a[q],b)
return s},
rd(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.o6(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aw(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
nT(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aw(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aw(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aw(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aw(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aw(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aw(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aw(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aw(a.x,b)+">"
if(l===8){p=A.ru(a.x)
o=a.y
return o.length>0?p+("<"+A.o6(o,b)+">"):p}if(l===10)return A.rd(a,b)
if(l===11)return A.nT(a,b,null)
if(l===12)return A.nT(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
ru(a){var s=A.ov(a)
if(s!=null)return s
return"minified:"+a},
qf(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
qe(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.iZ(a,b,!1)
else if(typeof m=="number"){s=m
r=A.ey(a,5,"#")
q=A.j0(s)
for(p=0;p<s;++p)q[p]=r
o=A.ex(a,b,q)
n[b]=o
return o}else return m},
qd(a,b){return A.nH(a.tR,b)},
qc(a,b){return A.nH(a.eT,b)},
iZ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.nF(a,null,b,!1)
r.set(b,s)
return s},
ez(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.nF(a,b,c,!0)
q.set(c,r)
return r},
nG(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.lX(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
nF(a,b,c,d){return A.q0(A.pV(a,b,c,d))},
bW(a,b){b.a=A.qM
b.b=A.qN
return b},
ey(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b0(null,null)
s.w=b
s.as=c
r=A.bW(a,s)
a.eC.set(c,r)
return r},
nD(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.qa(a,b,r,c)
a.eC.set(r,s)
return s},
qa(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cG(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.dh(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.b0(null,null)
q.w=6
q.x=b
q.as=c
return A.bW(a,q)},
nC(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.q8(a,b,r,c)
a.eC.set(r,s)
return s},
q8(a,b,c,d){var s,r
if(d){s=b.w
if(A.cG(b)||b===t.K)return b
else if(s===1)return A.ex(a,"c6",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.b0(null,null)
r.w=7
r.x=b
r.as=c
return A.bW(a,r)},
qb(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b0(null,null)
s.w=13
s.x=b
s.as=q
r=A.bW(a,s)
a.eC.set(q,r)
return r},
ew(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
q7(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ex(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ew(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b0(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bW(a,r)
a.eC.set(p,q)
return q},
lX(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ew(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b0(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bW(a,o)
a.eC.set(q,n)
return n},
nE(a,b,c){var s,r,q="+"+(b+"("+A.ew(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b0(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bW(a,s)
a.eC.set(q,r)
return r},
nB(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ew(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ew(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.q7(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b0(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bW(a,p)
a.eC.set(r,o)
return o},
lY(a,b,c,d){var s,r=b.as+("<"+A.ew(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.q9(a,b,c,r,d)
a.eC.set(r,s)
return s},
q9(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.j0(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bX(a,b,r,0)
m=A.dc(a,c,r,0)
return A.lY(a,n,m,c!==m)}}l=new A.b0(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bW(a,l)},
pV(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
q0(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.pX(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.nx(a,r,l,k,!1)
else if(q===46)r=A.nx(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cB(a.u,a.e,k.pop()))
break
case 94:k.push(A.qb(a.u,k.pop()))
break
case 35:k.push(A.ey(a.u,5,"#"))
break
case 64:k.push(A.ey(a.u,2,"@"))
break
case 126:k.push(A.ey(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.pZ(a,k)
break
case 38:A.pY(a,k)
break
case 63:p=a.u
k.push(A.nD(p,A.cB(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.nC(p,A.cB(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.pW(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.ny(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.q1(a.u,a.e,o)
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
return A.cB(a.u,a.e,m)},
pX(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
nx(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.qf(s,o.x)[p]
if(n==null)A.v('No "'+p+'" in "'+A.pL(o)+'"')
d.push(A.ez(s,o,n))}else d.push(p)
return m},
pZ(a,b){var s,r=a.u,q=A.nw(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ex(r,p,q))
else{s=A.cB(r,a.e,p)
switch(s.w){case 11:b.push(A.lY(r,s,q,a.n))
break
default:b.push(A.lX(r,s,q))
break}}},
pW(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.nw(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cB(p,a.e,o)
q=new A.fG()
q.a=s
q.b=n
q.c=m
b.push(A.nB(p,r,q))
return
case-4:b.push(A.nE(p,b.pop(),s))
return
default:throw A.e(A.eJ("Unexpected state under `()`: "+A.E(o)))}},
pY(a,b){var s=b.pop()
if(0===s){b.push(A.ey(a.u,1,"0&"))
return}if(1===s){b.push(A.ey(a.u,4,"1&"))
return}throw A.e(A.eJ("Unexpected extended operation "+A.E(s)))},
nw(a,b){var s=b.splice(a.p)
A.ny(a.u,a.e,s)
a.p=b.pop()
return s},
cB(a,b,c){if(typeof c=="string")return A.ex(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.q_(a,b,c)}else return c},
ny(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cB(a,b,c[s])},
q1(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cB(a,b,c[s])},
q_(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.eJ("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.eJ("Bad index "+c+" for "+b.q(0)))},
oo(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a8(a,b,null,c,null)
r.set(c,s)}return s},
a8(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cG(d))return!0
s=b.w
if(s===4)return!0
if(A.cG(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a8(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.a8(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a8(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a8(a,b.x,c,d,e))return!1
return A.a8(a,A.lR(a,b),c,d,e)}if(s===6)return A.a8(a,p,c,d,e)&&A.a8(a,b.x,c,d,e)
if(q===7){if(A.a8(a,b,c,d.x,e))return!0
return A.a8(a,b,c,A.lR(a,d),e)}if(q===6)return A.a8(a,b,c,p,e)||A.a8(a,b,c,d.x,e)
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
if(!A.a8(a,j,c,i,e)||!A.a8(a,i,e,j,c))return!1}return A.nW(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.nW(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.qV(a,b,c,d,e)}if(o&&q===10)return A.r_(a,b,c,d,e)
return!1},
nW(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
qV(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ez(a,b,r[o])
return A.nJ(a,p,null,c,d.y,e)}return A.nJ(a,b.y,null,c,d.y,e)},
nJ(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a8(a,b[s],d,e[s],f))return!1
return!0},
r_(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a8(a,r[s],c,q[s],e))return!1
return!0},
dh(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.cG(a))if(s!==6)r=s===7&&A.dh(a.x)
return r},
cG(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
nH(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
j0(a){return a>0?new Array(a):v.typeUniverse.sEA},
b0:function b0(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fG:function fG(){this.c=this.b=this.a=null},
fS:function fS(a){this.a=a},
fF:function fF(){},
d9:function d9(a){this.a=a},
pQ(){var s,r,q
if(self.scheduleImmediate!=null)return A.rz()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.de(new A.it(s),1)).observe(r,{childList:true})
return new A.is(s,r,q)}else if(self.setImmediate!=null)return A.rA()
return A.rB()},
pR(a){self.scheduleImmediate(A.de(new A.iu(t.M.a(a)),0))},
pS(a){self.setImmediate(A.de(new A.iv(t.M.a(a)),0))},
pT(a){t.M.a(a)
A.q5(0,a)},
q5(a,b){var s=new A.iX()
s.e7(a,b)
return s},
r7(a){return new A.fC(new A.ab($.a0,a.h("ab<0>")),a.h("fC<0>"))},
qo(a,b){a.$2(0,null)
b.b=!0
return b.a},
ql(a,b){A.qp(a,b)},
qn(a,b){b.cs(a)},
qm(a,b){b.ct(A.b8(a),A.dg(a))},
qp(a,b){var s,r,q=new A.jt(b),p=new A.ju(b)
if(a instanceof A.ab)a.dh(q,p,t.z)
else{s=t.z
if(a instanceof A.ab)a.dQ(q,p,s)
else{r=new A.ab($.a0,t.c)
r.a=8
r.c=a
r.dh(q,p,s)}}},
rx(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.a0
return r.d9(r,t.as.a(new A.kz(s)),t.o,t.S,t.z)},
nA(a,b,c){return 0},
h9(a){var s
if(t.Q.b(a)){s=a.gb7()
if(s!=null)return s}return B.U},
qP(a,b){var s=$.a0
if(s===B.I)return null
s.eu(s,a,b)
return null},
qQ(a,b){if($.a0!==B.I)A.qP(a,b)
if(b==null)if(t.Q.b(a)){b=a.gb7()
if(b==null){A.nk(a,B.U)
b=B.U}}else b=B.U
else if(t.Q.b(a))A.nk(a,b)
return new A.aP(a,b)},
lT(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.pM()
b.c3(new A.aP(new A.aX(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.d7(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.bz()
b.bw(n.a)
A.d5(b,p)
return}b.a^=2
o=b.b
o.bf(o,new A.iC(n,b))},
d5(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.d2(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.d5(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.a0
if(h!==i)$.a0=i
else h=null
d=d.c
if((d&15)===8)new A.iG(q,e,n).$0()
else if(o){if((d&1)!==0)new A.iF(q,j).$0()}else if((d&2)!==0)new A.iE(e,q).$0()
if(h!=null)$.a0=h
d=q.c
if(d instanceof A.ab){p=q.a.$ti
p=p.h("c6<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bA(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.lT(d,g,!0)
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
re(a,b){var s=t.V
if(s.b(a))return b.d9(b,s.a(a),t.z,t.K,t.l)
s=t.A
if(s.b(a))return b.da(b,s.a(a),t.z,t.K)
throw A.e(A.cJ(a,"onError",u.c))},
r9(){var s,r
for(s=$.db;s!=null;s=$.db){$.eF=null
r=s.b
$.db=r
if(r==null)$.eE=null
s.a.$0()}},
rq(){$.m6=!0
try{A.r9()}finally{$.eF=null
$.m6=!1
if($.db!=null)$.mo().$1(A.od())}},
o7(a){var s=new A.fD(a),r=$.eE
if(r==null){$.db=$.eE=s
if(!$.m6)$.mo().$1(A.od())}else $.eE=r.b=s},
rk(a){var s,r,q,p=$.db
if(p==null){A.o7(a)
$.eF=$.eE
return}s=new A.fD(a)
r=$.eF
if(r==null){s.b=p
$.db=$.eF=s}else{q=r.b
s.b=q
$.eF=r.b=s
if(q==null)$.eE=s}},
tr(a,b){A.kE(a,"stream",t.K)
return new A.fO(b.h("fO<0>"))},
rh(a,b){A.rk(new A.kh(a,b))},
ri(a,b){if(B.I!==a)b=a.f2(b,t.o)
A.o7(b)},
it:function it(a){this.a=a},
is:function is(a,b,c){this.a=a
this.b=b
this.c=c},
iu:function iu(a){this.a=a},
iv:function iv(a){this.a=a},
iX:function iX(){},
iY:function iY(a,b){this.a=a
this.b=b},
fC:function fC(a,b){this.a=a
this.b=!1
this.$ti=b},
jt:function jt(a){this.a=a},
ju:function ju(a){this.a=a},
kz:function kz(a){this.a=a},
cE:function cE(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bV:function bV(a,b){this.a=a
this.$ti=b},
aP:function aP(a,b){this.a=a
this.b=b},
fE:function fE(){},
ee:function ee(a,b){this.a=a
this.$ti=b},
cx:function cx(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ab:function ab(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
iz:function iz(a,b){this.a=a
this.b=b},
iD:function iD(a,b){this.a=a
this.b=b},
iC:function iC(a,b){this.a=a
this.b=b},
iB:function iB(a,b){this.a=a
this.b=b},
iA:function iA(a,b){this.a=a
this.b=b},
iG:function iG(a,b,c){this.a=a
this.b=b
this.c=c},
iH:function iH(a,b){this.a=a
this.b=b},
iI:function iI(a){this.a=a},
iF:function iF(a,b){this.a=a
this.b=b},
iE:function iE(a,b){this.a=a
this.b=b},
fD:function fD(a){this.a=a
this.b=null},
fO:function fO(a){this.$ti=a},
ib:function ib(){},
ic:function ic(a,b,c){this.a=a
this.b=b
this.c=c},
kh:function kh(a,b){this.a=a
this.b=b},
nv(a,b){var s=a[b]
return s===a?null:s},
lV(a,b,c){if(c==null)a[b]=a
else a[b]=c},
lU(){var s=Object.create(null)
A.lV(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
mP(a,b){return new A.aR(a.h("@<0>").G(b).h("aR<1,2>"))},
ai(a,b,c){return b.h("@<0>").G(c).h("lM<1,2>").a(A.ol(a,new A.aR(b.h("@<0>").G(c).h("aR<1,2>"))))},
D(a,b){return new A.aR(a.h("@<0>").G(b).h("aR<1,2>"))},
mS(a){return new A.aU(a.h("aU<0>"))},
bk(a){return new A.aU(a.h("aU<0>"))},
mT(a,b){return b.h("mR<0>").a(A.rM(a,new A.aU(b.h("aU<0>"))))},
lW(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
el(a,b,c){var s=new A.cA(a,b,c.h("cA<0>"))
s.c=a.e
return s},
pk(a,b){var s=J.P(a.a)
if(new A.cw(s,a.b,a.$ti.h("cw<1>")).l())return s.gn()
return null},
mQ(a,b,c){var s=A.mP(b,c)
s.S(0,a)
return s},
lN(a,b){var s,r,q=A.mS(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a2)(a),++r)q.v(0,b.a(a[r]))
return q},
hC(a,b){var s=A.mS(b)
s.S(0,a)
return s},
lO(a){var s,r
if(A.mg(a))return"{...}"
s=new A.bq("")
try{r={}
B.c.v($.aM,a)
s.a+="{"
r.a=!0
a.a2(0,new A.hE(r,s))
s.a+="}"}finally{if(0>=$.aM.length)return A.a($.aM,-1)
$.aM.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
pu(a,b,c){var s,r,q,p,o,n=b.a,m=new A.K(n,n.r,n.e,b.$ti.h("K<1>"))
n=A.W(c)
s=new J.c2(c,c.length,n.h("c2<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.ax("Iterables do not have same length.",null))},
ej:function ej(){},
iJ:function iJ(a){this.a=a},
d6:function d6(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
cy:function cy(a,b){this.a=a
this.$ti=b},
ek:function ek(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aU:function aU(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fH:function fH(a){this.a=a
this.c=this.b=null},
cA:function cA(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
x:function x(){},
G:function G(){},
hD:function hD(a){this.a=a},
hE:function hE(a,b){this.a=a
this.b=b},
em:function em(a,b){this.a=a
this.$ti=b},
en:function en(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
bo:function bo(){},
eu:function eu(){},
fU:function fU(){},
fT:function fT(){},
eK:function eK(){},
dr:function dr(){},
a4:function a4(){},
eR:function eR(){},
hq:function hq(){},
eW:function eW(){},
fd:function fd(){},
ff:function ff(){},
fe:function fe(a){this.a=a},
fz:function fz(){},
j_:function j_(a){this.b=0
this.c=a},
aW(a,b){var s=A.fn(a,b)
if(s!=null)return s
throw A.e(A.ho(a,null,null))},
rJ(a){var s=A.ni(a)
if(s!=null)return s
throw A.e(A.ho("Invalid double",a,null))},
pf(a,b){a=A.a1(a,new Error())
if(a==null)a=A.eC(a)
a.stack=b.q(0)
throw a},
dV(a,b,c,d){var s,r=c?J.hx(a,d):J.mK(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
ps(a,b,c){var s,r,q=A.b([],c.h("F<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a2)(a),++r)B.c.v(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
pt(a,b,c){var s
if(b)s=A.l(a,c)
else{s=A.l(a,c)
s.$flags=1
s=s}return s},
l(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.h("F<0>"))
s=A.b([],b.h("F<0>"))
for(r=J.P(a);r.l();)B.c.v(s,r.gn())
return s},
eb(a,b,c){var s,r
A.al(b,"start")
s=c!=null
if(s){r=c-b
if(r<0)throw A.e(A.aa(c,b,null,"end",null))
if(r===0)return""}if(t.bm.b(a))return A.pO(a,b,c)
if(s)a=A.d1(a,0,A.kE(c,"count",t.S),A.ac(a).h("x.E"))
if(b>0)a=J.cI(a,b)
s=A.l(a,t.S)
return A.pF(s)},
pO(a,b,c){var s=a.length
if(b>=s)return""
return A.pH(a,b,c==null||c>s?s:c)},
am(a){return new A.cS(a,A.mM(a,!1,!0,!1,!1,""))},
nq(a,b,c){var s=J.P(b)
if(!s.l())return a
if(c.length===0){do a+=A.E(s.gn())
while(s.l())}else{a+=A.E(s.gn())
while(s.l())a=a+c+A.E(s.gn())}return a},
pM(){return A.dg(new Error())},
mF(a,b){var s="microsecond"
if(b>999)throw A.e(A.aa(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.aa(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.cJ(b,s,"Time including microseconds is outside valid range"))
return a},
pc(a,b,c,d,e,f){var s=A.nl(a,b,c,d,e,f,0,0,!1)
return new A.aE(s==null?new A.eQ(a,b,c,d,e,f,0,0).$0():s,0,!1)},
pd(a,b,c,d,e,f){var s=A.nl(a,b,c,d,e,f,0,0,!0)
return new A.aE(s==null?new A.eQ(a,b,c,d,e,f,0,0).$0():s,0,!0)},
mE(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
pe(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
hi(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bc(a){if(a>=10)return""+a
return"0"+a},
hk(a){if(typeof a=="number"||A.k4(a)||a==null)return J.bB(a)
if(typeof a=="string")return JSON.stringify(a)
return A.nj(a)},
pg(a,b){A.kE(a,"error",t.K)
A.kE(b,"stackTrace",t.l)
A.pf(a,b)},
eJ(a){return new A.eI(a)},
ax(a,b){return new A.aX(!1,null,b,a)},
cJ(a,b,c){return new A.aX(!0,a,b,c)},
dm(a,b,c){return a},
pJ(a){var s=null
return new A.d0(s,s,!1,s,s,a)},
hW(a,b){return new A.d0(null,null,!0,a,b,"Value not in range")},
aa(a,b,c,d,e){return new A.d0(b,c,!0,a,d,"Invalid value")},
bN(a,b,c){if(0>a||a>c)throw A.e(A.aa(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.aa(b,a,c,"end",null))
return b}return c},
al(a,b){if(a<0)throw A.e(A.aa(a,0,null,b,null))
return a},
f4(a,b,c,d,e){return new A.f3(b,!0,a,e,"Index out of range")},
aT(a){return new A.ec(a)},
ns(a){return new A.fx(a)},
Q(a){return new A.cv(a)},
Y(a){return new A.eO(a)},
ho(a,b,c){return new A.hn(a,b,c)},
f7(a,b){if(a<=0)return new A.bd(b.h("bd<0>"))
if(!b.h("0(c)").b(A.of()))throw A.e(A.ax("Generator must be supplied or element type must allow integers","generator"))
return new A.ei(a,A.of(),b.h("ei<0>"))},
pl(a,b,c){var s,r
if(A.mg(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.c.v($.aM,a)
try{A.r3(a,s)}finally{if(0>=$.aM.length)return A.a($.aM,-1)
$.aM.pop()}r=A.nq(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
lJ(a,b,c){var s,r
if(A.mg(a))return b+"..."+c
s=new A.bq(b)
B.c.v($.aM,a)
try{r=s
r.a=A.nq(r.a,a,", ")}finally{if(0>=$.aM.length)return A.a($.aM,-1)
$.aM.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
pU(a){return A.j(a)},
r3(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.E(l.gn())
B.c.v(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.c.v(b,A.E(p))
return}r=A.E(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.c.v(b,"...")
return}}q=A.E(p)
r=A.E(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.c.v(b,m)
B.c.v(b,q)
B.c.v(b,r)},
mU(a,b,c,d,e){return new A.c4(a,b.h("@<0>").G(c).G(d).G(e).h("c4<1,2,3,4>"))},
hI(a,b,c,d){var s
if(B.x===c){s=J.aD(a)
b=J.aD(b)
return A.i2(A.bs(A.bs($.h2(),s),b))}if(B.x===d){s=J.aD(a)
b=J.aD(b)
c=J.aD(c)
return A.i2(A.bs(A.bs(A.bs($.h2(),s),b),c))}s=J.aD(a)
b=J.aD(b)
c=J.aD(c)
d=J.aD(d)
d=A.i2(A.bs(A.bs(A.bs(A.bs($.h2(),s),b),c),d))
return d},
t(a){var s,r,q=$.h2()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a2)(a),++r)q=A.bs(q,J.aD(a[r]))
return A.i2(q)},
qw(a,b){return 65536+((a&1023)<<10)+(b&1023)},
eQ:function eQ(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aE:function aE(a,b,c){this.a=a
this.b=b
this.c=c},
ix:function ix(){},
V:function V(){},
eI:function eI(a){this.a=a},
bt:function bt(){},
aX:function aX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d0:function d0(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
f3:function f3(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ec:function ec(a){this.a=a},
fx:function fx(a){this.a=a},
cv:function cv(a){this.a=a},
eO:function eO(a){this.a=a},
fg:function fg(){},
ea:function ea(){},
iy:function iy(a){this.a=a},
hn:function hn(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
ei:function ei(a,b,c){this.a=a
this.b=b
this.$ti=c},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
a5:function a5(){},
m:function m(){},
fR:function fR(){},
i1:function i1(){this.b=this.a=0},
cu:function cu(a){this.a=a},
fq:function fq(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bq:function bq(a){this.a=a},
hG:function hG(a){this.a=a},
qq(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
qr(a,b,c,d,e){t.Z.a(a)
A.j(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
qs(a,b,c,d,e,f){t.Z.a(a)
A.j(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
o0(a){return a==null||A.k4(a)||typeof a=="number"||typeof a=="string"||t.cu.b(a)||t.p.b(a)||t.go.b(a)||t.dQ.b(a)||t.h7.b(a)||t.an.b(a)||t.bv.b(a)||t.h4.b(a)||t.gN.b(a)||t.dI.b(a)||t.fd.b(a)},
mi(a){if(A.o0(a))return a
return new A.lc(new A.d6(t.hg)).$1(a)},
os(a,b){var s=new A.ab($.a0,b.h("ab<0>")),r=new A.ee(s,b.h("ee<0>"))
a.then(A.de(new A.lm(r,b),1),A.de(new A.ln(r),1))
return s},
o_(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
og(a){if(A.o_(a))return a
return new A.kJ(new A.d6(t.hg)).$1(a)},
lc:function lc(a){this.a=a},
lm:function lm(a,b){this.a=a
this.b=b},
ln:function ln(a){this.a=a},
kJ:function kJ(a){this.a=a},
op(a,b,c){A.oe(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
iL:function iL(a){this.a=a},
aA(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bN(b,c,B.a.cM(a.byteLength,s))
return J.dk(B.f.gE(a),a.byteOffset+b*s,(c-b)*s)},
pP(a,b,c){return J.lD(a,b,c)},
eS:function eS(){},
qJ(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.eb(l,0,null)},
aF:function aF(a){this.a=a},
dF:function dF(){this.a=null},
c7:function c7(){},
eV:function eV(){},
fI:function fI(){},
fK:function fK(){},
fJ:function fJ(a,b,c,d,e,f,g,h){var _=this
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
fL:function fL(){},
fM:function fM(){},
fN:function fN(){},
fs:function fs(a,b,c,d,e,f,g,h,i){var _=this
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
ft:function ft(a,b,c,d,e,f,g,h,i){var _=this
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
U:function U(a){this.a=-1
this.b=a},
b5:function b5(a,b){this.a=a
this.b=b},
ds:function ds(a){this.a=a},
dt:function dt(a){this.a=a},
du:function du(a){this.a=a},
dv:function dv(a){this.a=a},
dw:function dw(a){this.a=a},
dx:function dx(a){this.a=a},
dy:function dy(a,b){this.a=a
this.b=b},
dz:function dz(a){this.a=a},
dA:function dA(a,b){this.a=a
this.b=b},
dB:function dB(a){this.a=a},
dC:function dC(a,b){this.a=a
this.b=b},
dD:function dD(a){this.a=a},
dE:function dE(a){this.a=a},
eP:function eP(a){this.a=a},
df(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.by.i(0,c)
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
aq:function aq(a,b){this.a=a
this.b=b},
eT:function eT(a){this.b=null
this.a=a},
h(a,b,c){return new A.eU(a,b)},
eU:function eU(a,b){this.a=a
this.b=b},
bi:function bi(a){this.a=a},
bE:function bE(a,b){this.a=a
this.b=b},
mH(a){var s=new Uint32Array(1)
s[0]=a
return new A.bF(s)},
bG:function bG(a,b){this.a=a
this.b=b},
cQ:function cQ(){},
bF:function bF(a){this.a=a},
hj:function hj(){},
pq(a,b){return a>0?a:a+B.a.ab(1,b)-1},
fb:function fb(a,b){this.a=a
this.b=b},
hz:function hz(a,b,c,d,e,f,g){var _=this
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
iK:function iK(a,b){this.a=a
this.b=b},
hp:function hp(a,b){this.a=a
this.b=b},
dL:function dL(){var _=this
_.e=_.c=_.a=null
_.x=$},
ar:function ar(){},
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
eZ:function eZ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f_:function f_(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f0:function f0(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f1:function f1(a,b,c,d){var _=this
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
dO:function dO(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
f2:function f2(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dP:function dP(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
dQ:function dQ(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
mZ(a){return new A.ch(-1,0,-a.c,a)},
ch:function ch(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n_(a){return new A.ci(-1,0,-a.c,a)},
ci:function ci(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n0(a){return new A.cj(-1,0,-a.c,a)},
cj:function cj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n1(a){return new A.ck(-1,0,-a.c,a)},
ck:function ck(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n2(a){return new A.cl(-1,0,-a.c,a)},
cl:function cl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n3(a){return new A.cm(-1,0,-a.c,a)},
cm:function cm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n4(a){return new A.cn(-1,0,0,-1,0,a)},
cn:function cn(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
n5(a){return new A.co(-1,0,-a.c,a)},
co:function co(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n6(a){return new A.cp(-1,0,0,-2,0,a)},
cp:function cp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
n7(a){return new A.cq(-1,0,-a.c,a)},
cq:function cq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n8(a){return new A.cr(-1,0,0,-(a.c<<2>>>0),a)},
cr:function cr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
n9(a){return new A.cs(-1,0,-a.c,a)},
cs:function cs(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d_:function d_(){},
mI(a){return new A.hr(a)},
hr:function hr(a){this.a=a},
mX(a){return new A.hM(a,new Uint8Array(8192))},
hM:function hM(a,b){this.a=0
this.b=a
this.c=b},
y:function y(a,b){this.a=a
this.b=b},
bC(a,b){var s,r,q,p,o=a.length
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
h6(a,b,c){var s,r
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
lG(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.cJ(l,"key length",null))
s=new A.h5()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.bC(a,o*4)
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
my(a){return(a<<1^B.a.u(a,7)*283)&255},
p1(a,b){return(B.a.bg(a,b)|B.a.ab(a,32-b))>>>0},
dl:function dl(a){this.a=a},
h8:function h8(a){this.a=a},
h5:function h5(){},
h7:function h7(){},
p9(a){var s=B.a.u(a,16),r=B.a.u(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.b.ah(s)<<16|B.b.ah(r*0.3)<<8|B.b.ah(q*0.3))>>>0},
hc(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.b.av((B.a.u(a,B.bn[s])&255)/255,3))
return B.c.b3(r," ")},
eN:function eN(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
hg:function hg(){},
hf:function hf(){},
hd:function hd(a){this.a=a},
he:function he(a){this.a=a},
t6(a,b){return A.ad(A.az(a,b),new A.lp(a),t.J)},
rC(a,b,c,d,e){return A.ad(A.az(a,b),new A.kC(c,e,d),t.p)},
o1(a){var s,r,q,p,o,n,m,l,k=A.b([],t.bN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.fn(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.cF(n)
if(m){o=n==null?A.j(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.cF(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.R(o,l==null?A.j(l):l)
break A}k=A.v(B.W)}return k},
fX(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.C(r,0))return!1
try{d.$1(new A.b1(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(r)],s),t.n)}return!0},
rb(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.br
s=A.di(a,b)
r=t.I
q=A.D(h,r)
p=A.D(h,h)
for(o=0;o<g;++o)A.fX(a,b,o,new A.k8(p,o,q,c,s))
for(n=q.$ti,m=new A.aI(q,n.h("aI<1,2>")).gp(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.mT([o],h)
i=p.i(0,o)
for(;;){if(!(i!=null&&!q.F(i)&&j.v(0,i)))break
i=p.i(0,i)}l=q.i(0,i)
l=l==null?null:l.i(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.l(new A.b_(q,n.h("b_<2>")),r)
return h},
qu(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.nt()
a.Z(b,new A.jy(r,a.a,s),t.P)
if(B.c.af(r.c,new A.jz())){r=s.b
if(r===s)A.v(new A.bI("Local '' has not been initialized."))
A.qB(a,b,r)}},
rf(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.eK)
for(s=0;s<l;++s)k.push(A.bk(m))
for(s=0;s<l;++s)A.fX(a,b,s,new A.kd(k,s))
r=A.hC(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].af(0,r.gbH(r)))r.v(0,s)}}while(r.a>q)
k=A.l(r,A.f(r).c)
B.c.bt(k,new A.ke())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.a2)(k),++p){o=k[p]
A.fX(a,b,o,new A.kf())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.aT)}},
qg(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.i(0,"kind")
c4.toString
s=A.ao(c4)
c4=c8.i(0,"color")
c4.toString
r=B.b.t(A.aC(c4))
q=A.m8(c8.i(0,"rect"))
c4=t.x
a0=A.b([],c4)
a1=c8.i(0,"lines")
a1.toString
a2=t.j
a1=J.P(a2.a(a1))
while(a1.l())a0.push(A.m8(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.i(0,"strokes")
a0.toString
a0=J.P(a2.a(a0))
while(a0.l()){a3=A.m8(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.i(0,"strokeWidth")
c4.toString
n=A.aC(c4)
a4=A.m_(c8.i(0,"changedAt"))
m=A.ob(a4==null?new A.aE(Date.now(),0,!1):new A.aE(A.mF(B.b.t(a4),0),0,!1))
switch(s){case"note":c4=A.nV(q)
break
case"drawing":if(J.a7(o)!==0){c4=n
if(typeof c4!=="number")return c4.dX()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.a7(p)!==0&&J.oY(p,A.rD())
break}if(!c4)throw A.e(B.b0)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.a3.ga0().ff(0,new A.jm(s),new A.jn())],c4),a0)
if(J.C(l,0))throw A.e(B.q)
try{k=new A.b1(c5,c6,l)
if(J.C(s,"note")){a1=J.J(q,0)
a2=J.J(q,1)
a3=c7.b_(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.eN(new A.ce(a5,a6,a5,a6,0),new A.bq(""),B.aC)}else a7=new A.eN(c7,new A.bq(""),B.aC)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.f9(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.fa(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.a2)(h),++a8){i=h[a8]
if(A.cg(c5,J.b9(B.v.gE(new Float32Array(A.B(A.o9(c7,i))))),new A.jo(c5,l,i),a0)===0)A.v(B.q)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.j(l),0,0,A.Z(n)],c4),a0)===0)A.v(B.q)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.C(s,c3)){a1=J.C(s,"underline")?0.92:0.56
j.f8(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.a2)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.a7(c)===4
if(b0){g=J.J(c,0)
f=J.J(c,1)
e=J.J(c,2)
d=J.J(c,3)}if(!b0){h=A.Q("Pattern matching error")
throw A.e(h)}b0=j
b0.bR(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.R()
if(typeof b2!=="number")return A.I(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.R()
if(typeof b4!=="number")return A.I(b4)
b0.bR(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.R()
if(typeof b1!=="number")return A.I(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.R()
if(typeof b7!=="number")return A.I(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.R()
if(typeof b9!=="number")return A.I(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.R()
if(typeof c1!=="number")return A.I(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.cg(c5,J.b9(B.v.gE(new Float32Array(A.B(A.o9(c7,b))))),new A.jp(c5,l),a0)===0)A.v(B.q)}}h=r
if(typeof h!=="number")return h.bY()
h=B.b.u(h,16)
a1=r
if(typeof a1!=="number")return a1.bY()
a1=B.b.u(a1,8)
a2=r
if(typeof a2!=="number")return a2.fM()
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
if(A.fi(c5,A.b([a1,a2,a9,h],t.u),new A.jq(c5,l),a0)===0)A.v(B.q)
h=c8.i(0,"text")
h.toString
A.ao(h)
a1=A.am("\\r\\n|\\n")
h=A.aO(h,a1,"\r")
a1=c8.i(0,"author")
a1.toString
a2=t.N
a=A.ai(["Contents",h,"T",A.ao(a1),"CreationDate",m,"M",m],a2,a2)
J.mu(a,new A.jr(k))
if(!J.C(s,c3))if(A.lP(c5,A.E(j),new A.js(c5,l),a0)===0)A.v(B.q)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.j(l)],c4),t.n)}},
m8(a){var s,r,q=A.b([],t.u)
a.toString
s=J.P(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.aC(r)
q.push(isFinite(r)?r:A.v(B.b_))}return q},
nV(a){var s
t.H.a(a)
s=J.H(a)
return s.i(a,2)>0&&s.i(a,3)>0},
o9(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.H(b),r=0;r<s.gk(b);r+=2){q=a.b_(s.i(b,r),s.i(b,r+1))
B.c.S(o,A.b([q.a,q.b],p))}return o},
qB(a,b,c){var s=t.S,r=A.D(s,s)
s=new A.jU(a,b,a.a)
s.$1(new A.jS(c,r))
A.eG(a,b,0,!1)
s.$1(new A.jT(r,c))},
ob(a){var s=B.j.aL(a.fJ().fI(),0,19),r=A.am("[-T:]")
return"D:"+A.aO(s,r,"")+"+00'00'"},
o3(a){var s,r,q,p,o,n,m,l,k,j=A.am("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").cw(a)
if(j==null)return null
s=new A.k7(j)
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
if(k)return A.pc(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.aa()
s=s.$2(10,0)
if(typeof s!=="number")return A.I(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.pd(r,q,p,o,n-(k*60+s)*l,m).a},
lp:function lp(a){this.a=a},
lo:function lo(a,b){this.a=a
this.b=b},
kC:function kC(a,b,c){this.a=a
this.b=b
this.c=c},
kD:function kD(a,b){this.a=a
this.b=b},
kB:function kB(a){this.a=a},
bT:function bT(a,b,c){this.a=a
this.b=b
this.c=c},
b1:function b1(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
id:function id(a){this.a=a},
ir:function ir(a){this.a=a},
iq:function iq(a,b){this.a=a
this.b=b},
ik:function ik(a,b){this.a=a
this.b=b},
ij:function ij(a,b){this.a=a
this.b=b},
ih:function ih(a){this.a=a},
ig:function ig(a){this.a=a},
ii:function ii(a){this.a=a},
ie:function ie(a,b,c){this.a=a
this.b=b
this.c=c},
im:function im(a,b){this.a=a
this.b=b},
io:function io(a,b,c){this.a=a
this.b=b
this.c=c},
il:function il(a){this.a=a},
ip:function ip(a){this.a=a},
k8:function k8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jy:function jy(a,b,c){this.a=a
this.b=b
this.c=c},
jx:function jx(a,b){this.a=a
this.b=b},
jz:function jz(){},
kd:function kd(a,b){this.a=a
this.b=b},
ke:function ke(){},
kf:function kf(){},
jm:function jm(a){this.a=a},
jn:function jn(){},
jo:function jo(a,b,c){this.a=a
this.b=b
this.c=c},
jp:function jp(a,b){this.a=a
this.b=b},
jq:function jq(a,b){this.a=a
this.b=b},
jr:function jr(a){this.a=a},
js:function js(a,b){this.a=a
this.b=b},
jU:function jU(a,b,c){this.a=a
this.b=b
this.c=c},
jW:function jW(a,b){this.a=a
this.b=b},
jV:function jV(a,b){this.a=a
this.b=b},
jS:function jS(a,b){this.a=a
this.b=b},
jT:function jT(a,b){this.a=a
this.b=b},
k7:function k7(a){this.a=a},
rN(a){var s,r,q,p,o,n,m=new A.i1()
$.mn()
s=$.lQ.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gfb()<2e5))break
if(!a.bN(n))s.push(n);++n}return s},
qT(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.h_(a,"xref",s)))q=116===r&&A.h_(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.h_(a,"endobj",s))return!0}return!1},
qI(a){var s,r,q,p=new A.k2(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
k2:function k2(a){this.a=a},
ry(a,b,c,d){var s,r,q,p,o,n,m,l=c.length
if(l===0)throw A.e(B.bd)
q=t.S
s=new A.iW(a,b,A.D(q,t.eI))
try{for(p=t.a,o=0;o<c.length;c.length===l||(0,A.a2)(c),++o){r=c[o]
n=J.J(s,r.a)
m=r.b
if(m<0||m>=n.a.j("FPDF_GetPageCount",A.b([n.b],p),q))A.v(A.dH("There is no page "+(m+1)+"."))}l=d?A.rc(s,c):A.nR(s,c)
return l}finally{s.aX()}},
m1(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.D(a1,t.bS),a3=t.S,a4=A.D(a1,a3)
for(a1=J.P(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.R(q,a4.fL(new A.R(q,p),new A.jC(),new A.jD()))
n=a2.i(0,o)
if(n==null){n=A.D(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aI(a2,a2.$ti.h("aI<1,2>")).gp(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.i(0,q)
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.qA(j,k.ga0()):B.cv
g=new A.jF(l,j,a8,a5,m)
f=A.bk(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.a2)(a6),++d){c=a6[d]
if(c.a===q)f.v(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.jG()
a=new A.jH(g,h,b)
if(!a9||f>=i){a.$1(l.a.ga0())
continue}a0=A.b([],a1)
b.$2(l.a.ga0(),new A.jE(j,a0,g))
a.$1(a0)}return m},
nS(a,b){var s
for(s=0;s<b;++s)A.om(a,s,null)},
rw(a,b){return A.ad(A.cX(a.a),new A.ky(a,b),t.L)},
nM(a){var s,r,q,p,o=a.az()
for(s=0,r=0;r<2;++r){q=B.bt[r]
for(p=A.fZ(o,q,0);p>=0;p=A.fZ(o,q,p+1))++s}return s},
fW(a,b,c){var s="FPDF_GetPageCount",r=c.a,q=c.b,p=t.a,o=t.S,n=r.j(s,A.b([q],p),o)
if(A.fj(r,b,new A.k3(r,c,a,b,n),o)===0||r.j(s,A.b([q],p),o)!==n+J.a7(b))throw A.e(B.bb)},
qA(a,b){var s,r,q,p=A.bk(t.S)
for(s=b.gp(b),r=t.P;s.l();){q=s.gn()
a.Z(q,new A.jP(a,p,q),r)}return p},
m3(a,b,c,d){return a.Z(b,new A.k_(a,c,d),t.o)},
nU(a,b){return a.Z(b,new A.k0(a),t.R)},
rc(a,b){return A.ad(A.az(a.a,B.c.gaG(a.b)),new A.kb(a,b),t.p)},
qH(a){var s=B.H.bi(a.az())
return A.am("/Type/Pages(?![A-Za-z])").cq(0,s).af(0,new A.k1(s))},
o2(a,b){var s,r,q,p,o,n,m=a.a,l=A.r6(b),k=A.lN(b,A.W(b).c).f7(l),j=A.l(k,A.f(k).c)
B.c.aS(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.a2)(j),++q){p=j[q]
o=B.c.bl(b,p)
B.c.fC(b,o)
n=p===0?0:B.c.bl(b,p-1)+1
B.c.dJ(b,n,p)
if(o===n)continue
if(A.cg(m,J.b9(B.S.gE(new Int32Array(A.B(A.b([o],s))))),new A.k6(m,a,n),r)===0)throw A.e(B.aR)}return A.lN(j,A.W(j).c)},
r6(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.dV(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.a.a8(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.c.m(h,s,k[r])}if(o===k.length)B.c.v(k,s)
else B.c.m(k,o,s)}l=A.bk(i)
s=k.length===0?-1:B.c.gaH(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.v(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
rg(a,b,c,d){var s=a.a,r=d.b,q=t.a,p=t.S,o=d.a.j("FPDF_GetPageCount",A.b([r],q),p),n=t.t
A.m1(a,b,A.b([c],n),d,!1)
A.fj(s,A.b([o],n),new A.kg(s,d,c),p)
s.j("FPDFPage_Delete",A.b([r,c+1],q),t.n)},
nR(a,b){return A.ad(A.cX(a.a),new A.jY(a,b),t.p)},
e6:function e6(a,b,c){this.a=a
this.b=b
this.c=c},
iW:function iW(a,b,c){this.a=a
this.b=b
this.c=c},
jC:function jC(){},
jD:function jD(){},
jF:function jF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jK:function jK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jL:function jL(a){this.a=a},
jG:function jG(){},
jH:function jH(a,b,c){this.a=a
this.b=b
this.c=c},
jJ:function jJ(a){this.a=a},
jI:function jI(a){this.a=a},
jE:function jE(a,b,c){this.a=a
this.b=b
this.c=c},
jA:function jA(a){this.a=a},
jB:function jB(a){this.a=a},
ky:function ky(a,b){this.a=a
this.b=b},
kx:function kx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k3:function k3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jP:function jP(a,b,c){this.a=a
this.b=b
this.c=c},
k_:function k_(a,b,c){this.a=a
this.b=b
this.c=c},
jZ:function jZ(a,b,c){this.a=a
this.b=b
this.c=c},
k0:function k0(a){this.a=a},
kb:function kb(a,b){this.a=a
this.b=b},
k9:function k9(){},
ka:function ka(a){this.a=a},
k1:function k1(a){this.a=a},
k6:function k6(a,b,c){this.a=a
this.b=b
this.c=c},
kg:function kg(a,b,c){this.a=a
this.b=b
this.c=c},
jY:function jY(a,b){this.a=a
this.b=b},
pN(a,b){var s,r=A.b([],t.h0)
for(s=J.P(b);s.l();)r.push(A.mY(s.gn()))
r=J.lE(a,new A.hZ(r),t.ac)
r=A.l(r,r.$ti.h("a3.E"))
return r},
m4(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bX()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.j(i)],l),k)
if(J.C(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.j(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.j(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.bS(g)
if(o===0)A.v(B.L)}r=new A.eA(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.k.F(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.j(s)],l),h)}}q=i
if(typeof q!=="number")return q.R()
i=q+1}},
ma(a,b,c){return a.Z(b,new A.ku(a,c),t.o)},
t7(a,b){return A.ad(A.az(a,b),new A.lu(a),t.J)},
rL(a,b,c,d){return A.ad(A.az(a,b),new A.kQ(c,d,a),t.p)},
qt(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.b6)
s=t.N
r=A.D(s,t.hh)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.a2)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.bk(t.w)
for(n=new A.K(r,r.r,r.e,r.$ti.h("K<1>"));n.l();)q.v(0,A.fn(B.c.gaG(n.d.split(":")),null))
m=A.D(s,t.dJ)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.M(0,j))continue
A.ma(a,j,new A.jw(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.b4)
if(m.a!==0)throw A.e(m.gaw().gaG(0).dv(A.pt(m.ga0(),!0,s)))},
qh(a,b,c,d){var s,r,q,p,o,n,m,l,k=a.Z(b,new A.jh(a),t.R)
for(s=J.P(c);s.l();){r=s.gn().b
q=!0
if(B.c.an(r,new A.ji())){p=r.length
if(2>=p)return A.a(r,2)
if(!(r[2]<=0)){if(3>=p)return A.a(r,3)
q=r[3]<=0}}if(q)throw A.e(B.b8)}s=new A.jj(a,b,k,d)
o=A.m2(a,b)
s.$2$onTop(c,!1)
n=A.qx(a,b,k,o,c)
m=n.a
if(m.length!==0){A.om(a,b,n.b)
s.$2$onTop(m,!1)}q=new A.jl(a,b,c,o,k)
l=q.$0()
if(J.a7(l)===0)return
s.$2$onTop(l,!0)
if(J.a7(q.$0())!==0)throw A.e(A.aQ(B.bR,null,null,B.e,null,b+1))},
m2(a,b){var s
a.bK()
s=A.eG(a,b,0,!0)
a.bK()
return s},
qx(a,b,c,d,e){var s=A.m2(a,b),r=A.b([],t.e),q=A.bk(t.S)
a.Z(b,new A.jM(e,a,c,d,s,r,q),t.P)
return new A.R(r,q)},
nI(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="Pattern matching error",a8=null,a9=null,b0=null,b1=null,b2=b7.length,b3=b2===4
if(b3){if(0>=b2)return A.a(b7,0)
a8=b7[0]
if(1>=b2)return A.a(b7,1)
a9=b7[1]
if(2>=b2)return A.a(b7,2)
b0=b7[2]
if(3>=b2)return A.a(b7,3)
b1=b7[3]}if(!b3)throw A.e(A.Q(a7))
s=A.b([],t.au)
r=0
b2=t.a
b3=t.S
b=t.n
a=t.u
a0=t.i
for(;;){a1=r
a2=b4.j("FPDFPage_GetAnnotCount",A.b([b5],b2),b3)
if(typeof a1!=="number")return a1.bX()
if(!(a1<a2))break
A:{q=b4.j("FPDFPage_GetAnnot",A.b([b5,A.j(r)],b2),b3)
if(J.C(q,0))break A
try{p=b4.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],b2),b3)
if(J.C(p,20)!==b8||J.C(p,2)||J.C(p,16))break A
if((b4.j("FPDFAnnot_GetFlags",A.b([A.j(q)],b2),b3)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.o4(b4,q)
a1=J.a7(k)===4
if(a1){o=J.J(k,0)
n=J.J(k,1)
m=J.J(k,2)
l=J.J(k,3)}if(!a1){a1=A.Q(a7)
throw A.e(a1)}j=null
i=null
h=null
g=null
f=b6.bI(o,l,m,n)
a1=J.a7(f)===4
if(a1){j=J.J(f,0)
i=J.J(f,1)
h=J.J(f,2)
g=J.J(f,3)}if(!a1){a1=A.Q(a7)
throw A.e(a1)}a1=a8
a2=j
a2=Math.max(A.bz(a1),A.bz(a2))
a1=a9
a3=i
e=A.b([a2,Math.max(A.bz(a1),A.bz(a3))],a)
a3=a8
a1=b0
if(typeof a3!=="number")return a3.R()
if(typeof a1!=="number")return A.I(a1)
a2=j
a4=h
if(typeof a2!=="number")return a2.R()
if(typeof a4!=="number")return A.I(a4)
a4=Math.min(a3+a1,a2+a4)
a2=J.J(e,0)
a1=a9
a3=b1
if(typeof a1!=="number")return a1.R()
if(typeof a3!=="number")return A.I(a3)
a5=i
a6=g
if(typeof a5!=="number")return a5.R()
if(typeof a6!=="number")return A.I(a6)
d=A.b([a4-a2,Math.min(a1+a3,a5+a6)-J.J(e,1)],a)
if(J.J(d,0)>0&&J.J(d,1)>0){a1=r
a2=A.l(e,a0)
c=a2
J.oQ(c,d)
J.cH(s,new A.R(a1,c))}}finally{b4.j("FPDFPage_CloseAnnot",A.b([A.j(q)],b2),b)}}a1=r
if(typeof a1!=="number")return a1.R()
r=a1+1}return s},
o4(a,b){return A.ak(a,16,new A.kc(a,b),t.H)},
nN(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=J.H(a1),f=g.gk(a1)===4,e=h,d=h,c=h
if(f){s=g.i(a1,0)
e=g.i(a1,1)
d=g.i(a1,2)
c=g.i(a1,3)}else s=h
if(!f)throw A.e(A.Q("Pattern matching error"))
r=600/a0.gdF()
q=600/a0.gdE()
p=new A.jN()
if(typeof s!=="number")return s.R()
if(typeof d!=="number")return A.I(d)
o=p.$1((s+d)*r+1)
if(typeof e!=="number")return e.R()
if(typeof c!=="number")return A.I(c)
n=p.$1((e+c)*q+1)
for(m=p.$1(e*q-1),g=s*r-1,f=a.length,l=b.length;m<n;++m){k=m*600
j=p.$1(g)
if(typeof j!=="number")return A.I(j)
i=(k+j)*4
k=(k+o)*4
for(;i<k;++i){if(i>>>0!==i||i>=f)return A.a(a,i)
j=a[i]
if(i>>>0!==i||i>=l)return A.a(b,i)
if(j!==b[i])return!0}}return!1},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
av:function av(a,b,c){this.a=a
this.b=b
this.c=c},
hZ:function hZ(a){this.a=a},
i_:function i_(a,b){this.a=a
this.b=b},
i0:function i0(a,b){this.a=a
this.b=b},
eA:function eA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
jd:function jd(a){this.a=a},
jf:function jf(a){this.a=a},
je:function je(a,b){this.a=a
this.b=b},
jg:function jg(a){this.a=a},
jc:function jc(a){this.a=a},
j7:function j7(a){this.a=a},
j9:function j9(a){this.a=a},
j8:function j8(a,b){this.a=a
this.b=b},
ja:function ja(a){this.a=a},
jb:function jb(a){this.a=a},
j6:function j6(){},
j1:function j1(a){this.a=a},
j2:function j2(a){this.a=a},
j4:function j4(a){this.a=a},
j5:function j5(a){this.a=a},
j3:function j3(a,b){this.a=a
this.b=b},
ku:function ku(a,b){this.a=a
this.b=b},
lu:function lu(a){this.a=a},
ls:function ls(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lr:function lr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lt:function lt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lq:function lq(a,b){this.a=a
this.b=b},
kQ:function kQ(a,b,c){this.a=a
this.b=b
this.c=c},
kP:function kP(a,b){this.a=a
this.b=b},
jw:function jw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jv:function jv(a,b,c){this.a=a
this.b=b
this.c=c},
jh:function jh(a){this.a=a},
ji:function ji(){},
jj:function jj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jk:function jk(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jl:function jl(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jM:function jM(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
kc:function kc(a,b){this.a=a
this.b=b},
jN:function jN(){},
aQ(a,b,c,d,e,f){return new A.z(a,f,c,e,d,b)},
dH(a){return new A.z(B.t,null,null,null,B.e,a)},
cf(a){var s
a.toString
t.f.a(a)
s=a.i(0,"bytes")
s.toString
return new A.bn(t.p.a(s),A.eD(a.i(0,"password")))},
cX(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.be)
return new A.T(a,s,0,null)},
az(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.e(B.aQ)
s=a.bB(k)
B.f.b4(a.a9(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.cZ(a,r,new A.hJ(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.bN:B.bY
break
case 5:k=B.aA
break
default:k=B.ch
break}throw A.e(A.aQ(k,m,m,B.e,m,m))}return new A.T(a,o,s,r)},
qL(a){var s,r,q,p,o,n,m
for(s=A.fZ(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.fZ(a,"/XFA",p)){p=s+4
if(p<r){o=new A.ae(" [<")
if(!(p<r))return A.a(a,p)
o=!o.M(o,a[p])}else o=!0
if(o)continue
n=A.r5(a," obj",s)
m=n<0?-1:A.fZ(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
fZ(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.h_(a,b,r))return r
return-1},
r5(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.h_(a,b,s))return s
return-1},
h_(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ad(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.aX()}},
di(a,b){return A.ak(a,16,new A.lv(a,b),t.R)},
k5(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
ra(a,b){var s
try{A.az(a,new A.bn(b.a,null)).aX()
return!1}catch(s){if(A.b8(s) instanceof A.z)return!0
else throw s}},
rY(a,b){return A.ad(A.az(a,b),new A.l9(a,b),t.I)},
z:function z(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bn:function bn(a,b){this.a=a
this.b=b},
T:function T(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
hJ:function hJ(a,b,c){this.a=a
this.b=b
this.c=c},
hL:function hL(a,b){this.a=a
this.b=b},
hK:function hK(a){this.a=a},
lv:function lv(a,b){this.a=a
this.b=b},
l9:function l9(a,b){this.a=a
this.b=b},
la:function la(a,b){this.a=a
this.b=b},
mY(a){var s,r,q
a.toString
t.f.a(a)
s=a.i(0,"pixels")
s.toString
t.p.a(s)
r=a.i(0,"width")
r.toString
r=B.b.t(A.aC(r))
q=a.i(0,"height")
q.toString
return new A.b6(s,r,B.b.t(A.aC(q)))},
mf(a,b,c,d){return A.oa(a,c,d,new A.l8(a,b))},
t4(a,b){return A.ad(A.cX(a.a),new A.lh(a,b),t.S)},
rW(a,b,c,d){var s=a.a,r=t.a,q=t.S,p=s.j("FPDF_NewFormObjectFromXObject",A.b([c],r),q)
A.fi(s,d,new A.l5(s,p),q)
s.j("FPDFPage_InsertObject",A.b([b,p],r),t.n)},
rX(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a6.a,a3=t.a,a4=t.S,a5=a2.j("FPDFPage_CreateAnnot",A.b([a7,13],a3),a4)
if(J.C(a5,0))throw A.e(B.K)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=a9
i=J.a7(m)===6
if(i){s=J.J(m,0)
r=J.J(m,1)
q=J.J(m,2)
p=J.J(m,3)
o=J.J(m,4)
n=J.J(m,5)}if(!i){a4=A.Q("Pattern matching error")
throw A.e(a4)}i=o
h=o
g=s
if(typeof h!=="number")return h.R()
if(typeof g!=="number")return A.I(g)
f=o
e=q
if(typeof f!=="number")return f.R()
if(typeof e!=="number")return A.I(e)
d=o
c=s
if(typeof d!=="number")return d.R()
if(typeof c!=="number")return A.I(c)
b=q
if(typeof b!=="number")return A.I(b)
a=t.u
a0=A.b([i,h+g,f+e,d+c+b],a)
B.c.aS(a0)
l=a0
b=n
c=n
d=r
if(typeof c!=="number")return c.R()
if(typeof d!=="number")return A.I(d)
e=n
f=p
if(typeof e!=="number")return e.R()
if(typeof f!=="number")return A.I(f)
g=n
h=r
if(typeof g!=="number")return g.R()
if(typeof h!=="number")return A.I(h)
i=p
if(typeof i!=="number")return A.I(i)
a1=A.b([b,c+d,e+f,g+h+i],a)
B.c.aS(a1)
k=a1
j=!J.C(A.fi(a2,A.b([J.mv(l),J.mx(k),J.mx(l),J.mv(k)],a),new A.l6(a2,a5),a4),0)&&a2.j("FPDFAnnot_SetFlags",A.b([A.j(a5),196],a3),a4)!==0
if(!j)throw A.e(B.K)
A.oa(a6,a8,a9,new A.l7(a2,a5))}finally{a2.j("FPDFPage_CloseAnnot",A.b([A.j(a5)],a3),t.n)}},
oa(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=b.a
k.c=p
o=k.b=b.b
n=k.a=b.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.e(B.am)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.ak(j,s,new A.kv(k,j,s,r),t.P)
A.fi(j,c,new A.kw(j,r),l)
q=d.$1(r)
if(!q)throw A.e(B.K)}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.j(r)],m),t.n)}},
mh(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.C(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(q)],s),t.n)}},
md(a,b){var s=t.S
return A.f7(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).af(0,new A.l1(a,b))},
o5(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
qK(a,b,c){var s,r,q,p,o,n,m
for(s=A.el(c,c.r,A.f(c).c),r=t.a,q=t.S,p=t.n,o=s.$ti.c;s.l();){n=s.d
m=a.j("FPDFPage_GetAnnot",A.b([b,n==null?o.a(n):n],r),q)
a.j("FPDFAnnot_SetFlags",A.b([m,(a.j("FPDFAnnot_GetFlags",A.b([m],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([m],r),p)}},
om(a,b,c){var s=a.a
if(!a.Z(b,new A.kY(s),t.y))return
A.ad(A.cX(s),new A.kZ(s,b,a,c),t.P)},
oi(a,b){a.Z(b,new A.kO(a.a),t.P)},
mm(a,b){var s=a.length
return s===b.length&&A.f7(s,t.S).an(0,new A.lx(a,b))},
eG(a,b,c,d){return a.Z(b,new A.kM(c,a,d),t.p)},
oh(a,b){var s=a.a
return A.ak(s,144e4,new A.kN(s,b),t.p)},
b6:function b6(a,b,c){this.a=a
this.b=b
this.c=c},
hQ:function hQ(a){this.a=a},
l8:function l8(a,b){this.a=a
this.b=b},
lh:function lh(a,b){this.a=a
this.b=b},
lg:function lg(a,b,c){this.a=a
this.b=b
this.c=c},
l5:function l5(a,b){this.a=a
this.b=b},
l6:function l6(a,b){this.a=a
this.b=b},
l7:function l7(a,b){this.a=a
this.b=b},
kv:function kv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kw:function kw(a,b){this.a=a
this.b=b},
l1:function l1(a,b){this.a=a
this.b=b},
kY:function kY(a){this.a=a},
kZ:function kZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kU:function kU(a,b,c){this.a=a
this.b=b
this.c=c},
kV:function kV(a,b){this.a=a
this.b=b},
kT:function kT(a,b,c){this.a=a
this.b=b
this.c=c},
kW:function kW(a){this.a=a},
kX:function kX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kR:function kR(a,b){this.a=a
this.b=b},
kS:function kS(a,b){this.a=a
this.b=b},
kO:function kO(a){this.a=a},
lx:function lx(a,b){this.a=a
this.b=b},
kM:function kM(a,b,c){this.a=a
this.b=b
this.c=c},
kL:function kL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kN:function kN(a,b){this.a=a
this.b=b},
rH(a,b,c){return A.ad(A.az(a,b),new A.kI(c,a),t.p)},
kI:function kI(a,b){this.a=a
this.b=b},
kH:function kH(a,b,c){this.a=a
this.b=b
this.c=c},
kG:function kG(a,b,c){this.a=a
this.b=b
this.c=c},
ce:function ce(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ta(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.v(B.b5)
s=$.mq()
if(!s.b.test(c))A.v(B.aZ)
if(B.T.a1(c).length>127)A.v(B.aW)}q.a=null
q.b=-4
r=A.ad(A.az(a,b),new A.ly(q,c,b,a),t.aD)
if(r==null)throw A.e(B.V)
q=p?null:A.pI(c,q.a,q.b)
p=$.dj()
s=t.S
return new A.iN(r,q,new A.d4(p),A.D(s,s),A.b([],t.bT)).fE()},
ly:function ly(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
q2(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.c.S(n,p)}n.push(41)
return new Uint8Array(A.B(n))},
nz(){return A.v(B.bc)},
aB(){return A.v(B.V)},
iN:function iN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
iQ:function iQ(a,b){this.a=a
this.b=b},
iR:function iR(){},
iO:function iO(a){this.a=a},
iP:function iP(){},
ak(a,b,c,d){var s,r=a.bB(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.j(r)],t.a),t.n)}},
cg(a,b,c,d){return A.ak(a,b.length,new A.hP(a,b,c,d),d)},
fj(a,b,c,d){return A.cg(a,J.b9(B.S.gE(new Int32Array(A.B(b)))),c,d)},
fi(a,b,c,d){return A.cg(a,J.b9(B.v.gE(new Float32Array(A.B(b)))),c,d)},
cZ(a,b,c,d){var s=A.l(B.T.a1(b),t.S)
s.push(0)
return A.cg(a,new Uint8Array(A.B(s)),c,d)},
lP(a,b,c,d){var s=A.l(new A.ae(b),t.S)
s.push(0)
return A.cg(a,J.b9(B.w.gE(new Uint16Array(A.B(s)))),c,d)},
bM(a,b,c){return B.v.aZ(J.oT(B.f.gE(new Uint8Array(A.B(a.a9(b,c*4))))))},
cY(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.ak(a,s,new A.hO(b,s,a),t.N)},
fh:function fh(){},
hP:function hP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hO:function hO(a,b,c){this.a=a
this.b=b
this.c=c},
ed:function ed(a,b){this.a=a
this.b=b},
ia:function ia(a,b){this.a=a
this.b=b},
i9:function i9(a,b,c){this.a=a
this.b=b
this.c=c},
i8:function i8(a,b){this.a=a
this.b=b},
i7:function i7(a,b){this.a=a
this.b=b},
t5(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.e(B.bf)
s=A.oj(a,B.a1,88)
r=B.r.a1("q "+(B.b.av(c,2)+" 0 0 "+B.b.av(b,2)+" 0 0")+" cm /P Do Q")
q=new A.d4($.dj())
p=A.b([],t.t)
o=new A.lj(q)
n=new A.li(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.b.av(c,2)+" "+B.b.av(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gk(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.a2)(p),++k)o.$1(B.j.cF(B.a.q(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.bp()},
oj(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.e(B.am)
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
r[o]=j}}s=new A.dL()
s.e4(e,B.f.gE(r),0,e,B.n,0,0,B.bh,b,e,0,3,e,e,B.n,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.hz(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.bx(B.ax,B.X)
q.f=q.bx(B.av,B.X)
q.r=q.bx(B.ao,B.ar)
q.w=q.bx(B.as,B.aw)
q.eE()
q.dY(a1)
return q.fc(s,a0)},
lj:function lj(a){this.a=a},
li:function li(a,b,c){this.a=a
this.b=b
this.c=c},
tb(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.bx.i(0,c)
h.toString
s=A.ad(A.az(a,b),new A.lz(a),t.dw)
r=s.a
q=s.b
p=A.D(t.S,t.eb)
for(o=A.rl(a,r).gaF(),o=o.gp(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.q3(r,l)
i=j==null?null:A.rm(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.o8(r,p):A.rt(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
o8(a,b){var s,r,q,p,o,n,m,l,k,j=A.D(t.S,t._),i=new A.cP(j)
for(s=a.b,r=new A.K(s,s.r,s.e,A.f(s).h("K<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.i(0,n)
if(m==null){l=s.i(0,n)
l.toString
k=p.i(0,n)
k.toString
j.m(0,n,A.b([A.aA(q,l,k)],o))}else i.aW(0,n,m.a,m.b)}j=a.d
j===$&&A.S()
return i.aK(j)},
rt(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.o8(c,B.bv)
s=A.ad(A.az(a,b),new A.ks(a,a0),t.eg)
r=c.b
q=A.f(r)
p=new A.ag(r,q.h("ag<1>")).bo(0,B.a8)
o=A.b([],t.t)
for(n=s.b,m=new A.K(n,n.r,n.e,A.f(n).h("K<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.F(j)){i=n.i(0,j)
i.toString
i=new A.bU(k,i)
i.W()
i.W()
i.W()
i=i.aJ()}else i=null
i=l.b(i)&&J.C(i.i(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.c.aS(o)
if(o.length!==a0.a)throw A.e(B.V)
n=t.S
h=A.mP(n,n)
A.pu(h,new A.ag(a0,A.f(a0).h("ag<1>")),o)
n=A.D(n,t._)
g=new A.cP(n)
for(q=new A.K(r,r.r,r.e,q.h("K<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.F(j))continue
if(r.F(j)){i=r.i(0,j)
i.toString
i=new A.bU(o,i)
i.W()
i.W()
i.W()
f=i.aJ()}else f=null
if(!A.mk(f,h)){i=r.i(0,j)
i.toString
e=m.i(0,j)
e.toString
n.m(0,j,A.b([A.aA(o,i,e)],k))}else{d=l.b(f)&&f.F("Length")
i=A.ml(f,h)
g.aW(0,j,i,d?c.bu(j):null)}}h.a2(0,new A.kt(s,g,a0))
r=c.d
r===$&&A.S()
return g.aK(r)},
rl(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.D(a,t._),a1=new A.cP(a0),a2=A.bk(a),a3=b.a=1
for(s=a5.b,r=new A.K(s,s.r,s.e,A.f(s).h("K<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.F(k)){j=s.i(0,k)
j.toString
j=new A.bU(q,j)
j.W()
j.W()
j.W()
i=j.aJ()}else i=null
if(n.b(i)&&J.C(i.i(0,"Subtype"),"/Image")){j=A.ai(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.E(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.aW(0,k,j,new Uint8Array(0))
l=!0}else{j=s.i(0,k)
j.toString
h=p.i(0,k)
h.toString
a0.m(0,k,A.b([A.aA(q,j,h)],o))}for(k=A.m7(i),j=k.$ti,k=new A.cE(k.a(),j.h("cE<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.qC(a5,h))return B.bw
for(h=h.gaF(),h=h.gp(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.cs.M(0,f))a5.dG(e,a2)
if(f==="UserUnit"){g=b.a
d=A.ni(A.E(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.D(a,t.fY)
if(!l)return c
a=a5.d
a===$&&A.S()
A.ad(A.az(a4,new A.bn(a1.aK(a),null)),new A.kl(b,a4,new A.km(a4,a2,c)),t.P)
return c},
qC(a,b){return!b.F("G")&&B.c.af(A.b(["TR","TR2"],t.s),new A.jX(a,b))},
m7(a){return new A.bV(A.r8(a),t.ea)},
r8(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$m7(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.I
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaw()
r=6
return b.dm(o.bL(o,A.or(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.dm(J.oZ(s,A.or(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
q3(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.i(0,a6)
a4.toString
t.I.a(a4)
s=new A.iT(a5,a4)
r=new A.iU(s)
if(J.C(s.$1("ImageMask"),"true")||a4.F("Mask")||a4.F("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.F("Matte")||!J.C(r.$1("SMaskInData"),0))return a3
o=s.$1("ColorSpace")
A:{n=!0
if("/DeviceGray"===o){p=n
break A}m=a3
l=a3
k=!1
if("/DeviceRGB"!==o){j=t.j.b(o)
i=!1
if(j){h=J.H(o)
m=h.gk(o)===2
if(m){l=h.i(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.a7(o)===2){f="/ICCBased"===(k?l:J.J(o,0))
if(f){g=J.J(o,1)
i=g instanceof A.a6}}if(i){i=f?g:J.J(o,1)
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
a2=new A.iS(a5,a6,a4,a0,a1,p)
if(a2.cc("/JPXDecode"))return a4.F("Decode")?a3:a2
return B.c.M(B.bp,r.$1("BitsPerComponent"))?a2:a3},
rm(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bu(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.b.ah(s*q)):s
n=p?Math.max(1,B.b.ah(r*q)):r
if((b.c.F("SMask")?s*r:o*n)>25e6)return j
m=A.qz(a,b,o,n)
if(m==null)return j
l=A.oj(m,p?B.bl:B.a1,e)
k=!b.cc("/DCTDecode")&&!b.cc("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.e3(o,n,l)},
qz(a,b,c,d){var s,r
if(b.c.F("SMask")){s=A.nP(a,b.dq(!0),b.d,b.e)
if(!A.nZ(s)){if(!A.rp(s))return null
return c===s.b&&d===s.c?s:A.rj(a,s,c,d)}}r=A.nP(a,b.dq(!1),c,d)
return A.nZ(r)?r:null},
nP(a,b,c,d){return A.ad(A.az(a,new A.bn(b,null)),new A.jR(a,c,d),t.C)},
rj(a,b,c,d){return A.ad(A.cX(a),new A.kj(a,b,c,d),t.C)},
nO(a,b,c,d){var s=c*d*4
return A.ak(a,s,new A.jO(a,c,d,b,s),t.C)},
nZ(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
rp(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bN(0,null,B.a.cM(s.byteLength,q))*q
if(B.a.a5(p,4)!==0)A.v(A.ax("The number of bytes to view must be a multiple of 4",null))
o=J.lD(B.f.gE(s),s.byteOffset+0*q,B.a.a8(p,4))
n=new A.kp(c)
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
lz:function lz(a){this.a=a},
ks:function ks(a,b){this.a=a
this.b=b},
kr:function kr(a,b,c){this.a=a
this.b=b
this.c=c},
kq:function kq(a,b,c){this.a=a
this.b=b
this.c=c},
kt:function kt(a,b,c){this.a=a
this.b=b
this.c=c},
km:function km(a,b,c){this.a=a
this.b=b
this.c=c},
kn:function kn(a,b,c){this.a=a
this.b=b
this.c=c},
ko:function ko(a,b){this.a=a
this.b=b},
kl:function kl(a,b,c){this.a=a
this.b=b
this.c=c},
kk:function kk(a,b,c){this.a=a
this.b=b
this.c=c},
jX:function jX(a,b){this.a=a
this.b=b},
iS:function iS(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
iT:function iT(a,b){this.a=a
this.b=b},
iU:function iU(a){this.a=a},
jR:function jR(a,b,c){this.a=a
this.b=b
this.c=c},
jQ:function jQ(a,b,c){this.a=a
this.b=b
this.c=c},
kj:function kj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ki:function ki(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jO:function jO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kp:function kp(a){this.a=a},
pI(a,b,c){var s,r,q,p,o,n=A.fp(32),m=new A.hU(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.dl(A.lG(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.a.u(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.c.S(e,new A.ae("Tadb"))
B.c.S(e,A.fp(4))
r=A.eH(k)
q=A.eH(j)
p=A.eH(h)
o=A.eH(g)
return new A.hT(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.eH(A.nm(f,new Uint8Array(16),e))+">>")},
nm(a,b,c){var s,r=A.l(b,t.S)
B.c.S(r,c)
s=new Uint8Array(A.B(r))
a.cv(s)
return B.f.c0(s,16)},
nn(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.l(a,f)
B.c.S(e,b)
B.c.S(e,c)
s=new Uint8Array(A.B(B.ac.a1(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.l(a,f)
B.c.S(p,s)
B.c.S(p,c)
o=A.lG(A.aA(s,0,16))
n=A.aA(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.c.S(m,p)
p=A.l(n,f)
B.c.S(p,m)
k=new Uint8Array(A.B(p))
new A.dl(o).cv(k)
j=new Uint8Array(k.subarray(16,A.m0(16,null,k.length)))
p=A.ac(j)
o=new A.br(j,0,16,p.h("br<x.E>"))
o.cN(j,0,16,p.h("x.E"))
i=B.a.a5(o.bo(0,new A.hV()),3)
o=[B.ac,B.aM,B.aN]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.dF()
g=o.b8(h)
if(g.w)A.v(A.Q("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.cQ(j,0,p)
g.aX()
s=new Uint8Array(A.B(h.a.a))
if(q>=64){if(p===0)A.v(A.ay())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.m0(0,32,s.length)))}},
fp(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.oA().fA(4294967296))
return J.b9(B.p.gE(new Uint32Array(A.B(r))))},
eH(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
hT:function hT(a,b){this.a=a
this.b=b},
hU:function hU(a){this.a=a},
hV:function hV(){},
lS(a){var s=t.S
s=new A.aS(a,A.D(s,s),A.D(s,s))
s.e5(a)
return s},
kA(a){var s,r,q,p
A:{if(a instanceof A.a6){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaF(),r=r.gp(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.E(p)+" "+A.kA(a))}s="<<"+B.c.fs(s)+">>"
break A}if(t.j.b(a)){s="["+J.lE(a,A.t9(),t.N).b3(0," ")+"]"
break A}s=A.E(a)
break A}return s},
mk(a,b){var s
A:{if(a instanceof A.a6){s=b.F(a.a)
break A}if(t.f.b(a)){s=a.gaw()
s=s.af(s,new A.lk(b))
break A}if(t.j.b(a)){s=J.oR(a,new A.ll(b))
break A}s=!1
break A}return s},
ml(a,b){var s,r,q
A:{if(a instanceof A.a6){s=a.a
r=b.i(0,s)
r=new A.a6(r==null?s:r)
break A}if(t.f.b(a)){r=a.dO(0,new A.lw(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.P(a);q.l();)r.push(A.ml(q.gn(),b))
break A}r=a
break A}return r},
q4(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
a6:function a6(a){this.a=a},
aS:function aS(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
hX:function hX(){},
cP:function cP(a){this.a=a},
lk:function lk(a){this.a=a},
ll:function ll(a){this.a=a},
lw:function lw(a){this.a=a},
bU:function bU(a,b){this.a=a
this.b=b},
ld(){var s=0,r=A.r7(t.o),q,p,o
var $async$ld=A.rx(function(a,b){if(a===1)return A.qm(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.ql(A.os(A.da(o.pdfAppStartPdfium()),t.X),$async$ld)
case 2:q=t.S
q=new A.le(new A.ed(A.da(o.pdfAppPdfium),A.D(q,q)))
if(typeof q=="function")A.v(A.ax("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.qq,q)
p[$.h1()]=q
o.onmessage=p
o.postMessage(A.mi(A.ai(["isReady",!0],t.N,t.y)),A.b([],t.O))
return A.qn(null,r)}})
return A.qo($async$ld,r)},
le:function le(a){this.a=a},
ov(a){return v.mangledGlobalNames[a]},
b2(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gJ(),l=a.gO(),k=l==null?null:l.gJ()
if(k==null)k=a.gJ()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.gV():a.i(0,0)
b.m(0,0,A.df(!B.aD.M(0,k)?B.b.aY(r):r,k,m))}else if(n===2){r=s>2?a.gV():a.i(0,0)
b.m(0,0,A.df(!B.aD.M(0,k)?B.b.aY(r):r,k,m))
b.m(0,1,A.df(s===2?a.i(0,1):a.gA(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.df(a.i(0,q),k,m))
else if(s===2){p=A.df(a.i(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.df(a.i(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.df(a.i(0,q),k,m))
o=s===1?b.i(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
b3(a,b,c,d){var s,r=null,q=a.gO(),p=q==null?r:q.gJ()
if(p==null)p=a.gJ()
if(c==null)c=a.gJ()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.X()
return q}switch(c.a){case 3:s=new A.dD(new Uint8Array(d))
return A.b2(a,s,0)
case 0:return A.b2(a,new A.dy(d,0),0)
case 1:return A.b2(a,new A.dA(d,0),0)
case 2:q=d<3?1:2
s=new A.dC(d,new Uint8Array(q))
return A.b2(a,s,0)
case 4:s=new A.dz(new Uint16Array(d))
return A.b2(a,s,0)
case 5:s=new A.dB(new Uint32Array(d))
return A.b2(a,s,0)
case 6:s=new A.dx(new Int8Array(d))
return A.b2(a,s,0)
case 7:s=new A.dv(new Int16Array(d))
return A.b2(a,s,0)
case 8:s=new A.dw(new Int32Array(d))
return A.b2(a,s,0)
case 9:s=new A.ds(new Uint16Array(d))
return A.b2(a,s,0)
case 10:s=new A.dt(new Float32Array(d))
return A.b2(a,s,0)
case 11:s=new A.du(new Float64Array(d))
return A.b2(a,s,0)}},
a_(a){return a.gk(a)<3?a.gD():0.299*a.gD()+0.587*a.gL()+0.114*a.gK()},
bD(a){var s,r,q,p=$.mp()
p.$flags&2&&A.i(p)
p[0]=a
p=$.oM()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.a9==null)A.ap()
r=s>>>23&511
p=$.mG.eJ()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.ph(s)},
ph(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.bY(o+(B.a.ab(1,s-1)-1)+(B.a.aB(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
ap(){var s,r,q,p,o,n=$.a9
if(n!=null)return n
s=new Uint32Array(65536)
$.a9=J.oU(B.p.gE(s),0,null)
n=new Uint16Array(512)
$.mG.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.pi(r)
n=$.a9
n.toString
return n},
pi(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
t8(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7="file",a8="password",a9="Pattern matching error"
try{s=null
switch(b1){case"inspect":s=A.rY(b0,A.cf(b2.i(0,a7)))
break
case"arrange":r=A.b([],t.aO)
n=b2.i(0,"sources")
n.toString
l=t.j
n=J.P(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
c=g.i(0,"bytes")
c.toString
J.cH(r,new A.bn(i.a(c),A.eD(g.i(0,a8))))}p=A.b([],t.fr)
n=b2.i(0,"pages")
n.toString
n=J.P(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
b=J.ms(l.a(i),j)
i=b.a
g=J.H(i)
c=g.gk(i)===3
a=a6
a0=a6
if(c){a1=b.$ti.y[1]
q=a1.a(g.i(i,0))
a=a1.a(g.i(i,1))
a0=a1.a(g.i(i,2))
a0=a0}else q=a6
if(!c)A.v(A.Q(a9))
J.cH(p,new A.e6(J.lF(q),J.lF(a),J.lF(a0)))}n=b2.i(0,"keepDocument")
n.toString
s=A.ry(b0,r,p,A.lZ(n))
break
case"pictureToPdf":r=A.mY(b2.i(0,"picture"))
p=b2.i(0,"width")
p.toString
A.aC(p)
n=b2.i(0,"height")
n.toString
s=A.t5(r,A.aC(n),p)
break
case"readFields":s=A.t7(b0,A.cf(b2.i(0,a7)))
break
case"fill":r=A.cf(b2.i(0,a7))
n=A.b([],t.b1)
p=b2.i(0,"values")
p.toString
l=t.j
p=J.P(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.H(j)
g=i.gk(j)===3
a2=a6
a3=a6
if(g){a4=i.i(j,0)
a2=i.i(j,1)
a3=i.i(j,2)}else a4=a6
if(!g)A.v(A.Q(a9))
a4.toString
J.cH(n,new A.dK(A.ao(a4),A.eD(a2),A.nK(a3)))}p=b2.i(0,"stamps")
p.toString
l.a(p)
j=b2.i(0,"pictures")
j.toString
s=A.rL(b0,r,n,A.pN(p,l.a(j)))
break
case"readComments":s=A.t6(b0,A.cf(b2.i(0,a7)))
break
case"changeComments":r=A.cf(b2.i(0,a7))
l=A.b([],t.e2)
p=b2.i(0,"added")
p.toString
n=t.j
p=J.P(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.cH(l,i.a(g))}p=b2.i(0,"texts")
p.toString
g=t.N
p=i.a(p).cr(0,g,g)
i=b2.i(0,"removed")
i.toString
j=A.hC(J.ms(n.a(i),g),g)
s=A.rC(b0,r,l,j,p)
break
case"shrink":r=A.cf(b2.i(0,a7))
p=b2.i(0,"quality")
p.toString
s=A.tb(b0,r,A.ao(p))
break
case"crop":r=A.cf(b2.i(0,a7))
i=A.D(t.S,t.H)
p=b2.i(0,"areas")
p.toString
n=t.j
p=J.P(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.J(n.a(j),0)
j.toString
j=B.b.t(A.aC(j))
g=A.b([],l)
c=J.J(h,1)
c.toString
c=J.P(n.a(c))
while(c.l()){f=c.gn()
a1=f
a1.toString
J.cH(g,A.aC(a1))}J.c1(i,j,g)}s=A.rH(b0,r,i)
break
case"setPassword":r=A.cf(b2.i(0,a7))
p=A.eD(b2.i(0,a8))
n=b2.i(0,"onlyForThisApp")
n.toString
s=A.ta(b0,r,p,A.lZ(n))
break
default:r=A.cJ(b1,"method",a6)
s=A.v(r)}e=s
s=A.ai(["value",e],t.N,t.X)
return s}catch(a5){s=A.b8(a5)
if(s instanceof A.z){d=s
s=d
return A.ai(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else throw a5}}},B={}
var w=[A,J,B]
var $={}
A.lK.prototype={}
J.f6.prototype={
N(a,b){return a===b},
gC(a){return A.e7(a)},
q(a){return"Instance of '"+A.fm(a)+"'"},
ga3(a){return A.bA(A.m5(this))}}
J.f9.prototype={
q(a){return String(a)},
gC(a){return a?519018:218159},
ga3(a){return A.bA(t.y)},
$iN:1,
$iA:1}
J.dS.prototype={
N(a,b){return null==b},
q(a){return"null"},
gC(a){return 0},
$iN:1,
$ia5:1}
J.dT.prototype={$iX:1}
J.bJ.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.fk.prototype={}
J.bQ.prototype={}
J.bj.prototype={
q(a){var s=a[$.oy()]
if(s==null)s=a[$.h1()]
if(s==null)return this.e2(a)
return"JavaScript function for "+J.bB(s)},
$ibf:1}
J.cT.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.cU.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.F.prototype={
bG(a,b){return new A.ba(a,A.W(a).h("@<1>").G(b).h("ba<1,2>"))},
v(a,b){A.W(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
fC(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.hW(b,null))
return a.splice(b,1)[0]},
dJ(a,b,c){A.W(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.hW(b,null))
a.splice(b,0,c)},
fD(a,b){A.W(a).h("A(1)").a(b)
a.$flags&1&&A.i(a,16)
this.eM(a,b,!0)},
eM(a,b,c){var s,r,q,p,o
A.W(a).h("A(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.Y(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
b0(a,b){var s=A.W(a)
return new A.an(a,s.h("A(1)").a(b),s.h("an<1>"))},
bL(a,b,c){var s=A.W(a)
return new A.be(a,s.G(c).h("d<1>(2)").a(b),s.h("@<1>").G(c).h("be<1,2>"))},
S(a,b){var s
A.W(a).h("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.e9(a,b)
return}for(s=J.P(b);s.l();)a.push(s.gn())},
e9(a,b){var s,r
t.gn.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.Y(a))
for(r=0;r<s;++r)a.push(b[r])},
bh(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a2(a,b){var s,r
A.W(a).h("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.Y(a))}},
aP(a,b,c){var s=A.W(a)
return new A.bm(a,s.G(c).h("1(2)").a(b),s.h("@<1>").G(c).h("bm<1,2>"))},
b3(a,b){var s,r=A.dV(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.E(a[s]))
return r.join(b)},
fs(a){return this.b3(a,"")},
al(a,b){return A.d1(a,b,null,A.W(a).c)},
Y(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
c0(a,b){var s=a.length
if(b>s)throw A.e(A.aa(b,0,s,"start",null))
if(b===s)return A.b([],A.W(a))
return A.b(a.slice(b,s),A.W(a))},
gaG(a){if(a.length>0)return a[0]
throw A.e(A.ay())},
gaH(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.ay())},
gcJ(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.ay())
throw A.e(A.pj())},
a6(a,b,c,d,e){var s,r,q,p
A.W(a).h("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bN(b,c,a.length)
s=c-b
if(s===0)return
A.al(e,"skipCount")
r=A.f(d)
r=A.dp(J.cI(d.a,e),r.c,r.y[1])
r=A.l(r,A.f(r).h("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.mJ())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
af(a,b){var s,r
A.W(a).h("A(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.Y(a))}return!1},
an(a,b){var s,r
A.W(a).h("A(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.Y(a))}return!0},
bt(a,b){var s,r,q,p,o,n=A.W(a)
n.h("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.qR()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.dX()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.de(b,2))
if(p>0)this.eN(a,p)},
aS(a){return this.bt(a,null)},
eN(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bl(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.C(a[s],b))return s}return-1},
M(a,b){var s
for(s=0;s<a.length;++s)if(J.C(a[s],b))return!0
return!1},
gH(a){return a.length===0},
q(a){return A.lJ(a,"[","]")},
gp(a){return new J.c2(a,a.length,A.W(a).h("c2<1>"))},
gC(a){return A.e7(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.aa(b,0,null,"newLength",null))
if(b>a.length)A.W(a).c.a(null)
a.length=b},
i(a,b){if(!(b>=0&&b<a.length))throw A.e(A.fY(a,b))
return a[b]},
m(a,b,c){A.W(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.fY(a,b))
a[b]=c},
$iaf:1,
$iu:1,
$id:1,
$ik:1}
J.f8.prototype={
fK(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fm(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.hy.prototype={}
J.c2.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a2(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iq:1}
J.c9.prototype={
aq(a,b){var s
A.aC(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gbQ(b)
if(this.gbQ(a)===s)return 0
if(this.gbQ(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbQ(a){return a===0?1/a<0:a<0},
t(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aT(""+a+".toInt()"))},
ap(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.aT(""+a+".ceil()"))},
aY(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.aT(""+a+".floor()"))},
ah(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aT(""+a+".round()"))},
P(a,b,c){if(this.aq(b,c)>0)throw A.e(A.bY(b))
if(this.aq(a,b)<0)return b
if(this.aq(a,c)>0)return c
return a},
av(a,b){var s
if(b>20)throw A.e(A.aa(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gbQ(a))return"-"+s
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
cM(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dg(a,b)},
a8(a,b){return(a|0)===a?a/b|0:this.dg(a,b)},
dg(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aT("Result of truncating division is "+A.E(s)+": "+A.E(a)+" ~/ "+b))},
ab(a,b){if(b<0)throw A.e(A.bY(b))
return b>31?0:a<<b>>>0},
eT(a,b){return b>31?0:a<<b>>>0},
bY(a,b){var s
if(b<0)throw A.e(A.bY(b))
if(a>0)s=this.bg(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
u(a,b){var s
if(a>0)s=this.bg(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aB(a,b){if(0>b)throw A.e(A.bY(b))
return this.bg(a,b)},
bg(a,b){return b>31?0:a>>>b},
ga3(a){return A.bA(t.q)},
$iaY:1,
$io:1,
$in:1}
J.dR.prototype={
gdw(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a8(q,4294967296)
s+=32}return s-Math.clz32(q)},
ga3(a){return A.bA(t.S)},
$iN:1,
$ic:1}
J.fa.prototype={
ga3(a){return A.bA(t.i)},
$iN:1}
J.bH.prototype={
cq(a,b){return new A.fP(b,a,0)},
fd(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.b9(a,r-s)},
dZ(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cS){s=b.e
s=!(s==null?b.e=b.el():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.er(a,b)}},
er(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.mr(b,a),s=s.gp(s),r=0,q=1;s.l();){p=s.gn()
o=p.gbZ()
n=p.gbJ()
q=n-o
if(q===0&&r===o)continue
B.c.v(m,this.aL(a,r,o))
r=n}if(r<a.length||q>0)B.c.v(m,this.b9(a,r))
return m},
aL(a,b,c){return a.substring(b,A.bN(b,c,a.length))},
b9(a,b){return this.aL(a,b,null)},
dR(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.po(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.pp(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aa(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.aL)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cF(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aa(c,s)+a},
dL(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.e(A.aa(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
ft(a,b){return this.dL(a,b,null)},
M(a,b){return A.tc(a,b,0)},
aq(a,b){var s
A.ao(b)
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
ga3(a){return A.bA(t.N)},
gk(a){return a.length},
i(a,b){if(b>=a.length)throw A.e(A.fY(a,b))
return a[b]},
$iaf:1,
$iN:1,
$iaY:1,
$ihN:1,
$ip:1}
A.d4.prototype={
v(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
t.L.a(b)
s=J.H(b)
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
if(r.a===0)return $.dj()
s=J.dk(B.f.gE(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dj()
return s},
gk(a){return this.a},
$ilI:1}
A.ef.prototype={
v(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.B(b))
B.c.v(this.b,s)
this.a=this.a+s.length},
bp(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dj()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.c.bh(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.a2)(s),++o,p=m){n=s[o]
m=p+n.length
B.f.ak(q,p,m,n)}l.a=0
B.c.bh(s)
return q},
gk(a){return this.a},
$ilI:1}
A.bS.prototype={
gp(a){return new A.dq(J.P(this.gaN()),A.f(this).h("dq<1,2>"))},
gk(a){return J.a7(this.gaN())},
gH(a){return J.mw(this.gaN())},
al(a,b){var s=A.f(this)
return A.dp(J.cI(this.gaN(),b),s.c,s.y[1])},
Y(a,b){return A.f(this).y[1].a(J.h4(this.gaN(),b))},
M(a,b){return J.mt(this.gaN(),b)},
q(a){return J.bB(this.gaN())}}
A.dq.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iq:1}
A.c3.prototype={
gaN(){return this.a}}
A.eh.prototype={$iu:1}
A.eg.prototype={
i(a,b){return this.$ti.y[1].a(J.J(this.a,b))},
m(a,b,c){var s=this.$ti
J.c1(this.a,b,s.c.a(s.y[1].a(c)))},
a6(a,b,c,d,e){var s=this.$ti
J.p0(this.a,b,c,A.dp(s.h("d<2>").a(d),s.y[1],s.c),e)},
ak(a,b,c,d){return this.a6(0,b,c,d,0)},
$iu:1,
$ik:1}
A.ba.prototype={
bG(a,b){return new A.ba(this.a,this.$ti.h("@<1>").G(b).h("ba<1,2>"))},
gaN(){return this.a}}
A.c4.prototype={
cr(a,b,c){return new A.c4(this.a,this.$ti.h("@<1,2>").G(b).G(c).h("c4<1,2,3,4>"))},
F(a){return this.a.F(a)},
i(a,b){return this.$ti.h("4?").a(this.a.i(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
a2(a,b){this.a.a2(0,new A.hb(this,this.$ti.h("~(3,4)").a(b)))},
ga0(){var s=this.$ti
return A.dp(this.a.ga0(),s.c,s.y[2])},
gaw(){var s=this.$ti
return A.dp(this.a.gaw(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
gaF(){var s=this.a.gaF(),r=this.$ti.h("L<3,4>"),q=A.f(s)
return A.hF(s,q.G(r).h("1(d.E)").a(new A.ha(this)),q.h("d.E"),r)}}
A.hb.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.ha.prototype={
$1(a){var s=this.a.$ti
s.h("L<1,2>").a(a)
return new A.L(s.y[2].a(a.a),s.y[3].a(a.b),s.h("L<3,4>"))},
$S(){return this.a.$ti.h("L<3,4>(L<1,2>)")}}
A.bI.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.ae.prototype={
gk(a){return this.a.length},
i(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.hY.prototype={}
A.u.prototype={}
A.a3.prototype={
gp(a){var s=this
return new A.cb(s,s.gk(s),A.f(s).h("cb<a3.E>"))},
gH(a){return this.gk(this)===0},
M(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.C(r.Y(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.Y(r))}return!1},
an(a,b){var s,r,q=this
A.f(q).h("A(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.Y(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.Y(q))}return!0},
af(a,b){var s,r,q=this
A.f(q).h("A(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.Y(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.Y(q))}return!1},
b3(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.E(p.Y(0,0))
if(o!==p.gk(p))throw A.e(A.Y(p))
for(r=s,q=1;q<o;++q){r=r+b+A.E(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.Y(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.E(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.Y(p))}return r.charCodeAt(0)==0?r:r}},
b0(a,b){return this.e1(0,A.f(this).h("A(a3.E)").a(b))},
aP(a,b,c){var s=A.f(this)
return new A.bm(this,s.G(c).h("1(a3.E)").a(b),s.h("@<a3.E>").G(c).h("bm<1,2>"))},
bo(a,b){var s,r,q,p=this
A.f(p).h("a3.E(a3.E,a3.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.ay())
r=p.Y(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.Y(0,q))
if(s!==p.gk(p))throw A.e(A.Y(p))}return r},
al(a,b){return A.d1(this,b,null,A.f(this).h("a3.E"))},
au(a,b){var s=A.l(this,A.f(this).h("a3.E"))
return s},
aZ(a){return this.au(0,!0)}}
A.br.prototype={
cN(a,b,c,d){var s,r=this.b
A.al(r,"start")
s=this.c
if(s!=null){A.al(s,"end")
if(r>s)throw A.e(A.aa(r,0,s,"start",null))}},
ges(){var s=J.a7(this.a),r=this.c
if(r==null||r>s)return s
return r},
geU(){var s=J.a7(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.a7(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
Y(a,b){var s=this,r=s.geU()+b
if(b<0||r>=s.ges())throw A.e(A.f4(b,s.gk(0),s,null,"index"))
return J.h4(s.a,r)},
al(a,b){var s,r,q=this
A.al(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bd(q.$ti.h("bd<1>"))
return A.d1(q.a,s,r,q.$ti.c)},
fF(a,b){var s,r,q,p=this
A.al(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.d1(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.d1(p.a,r,q,p.$ti.c)}},
au(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.H(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.hx(0,n):J.mK(0,n)}r=A.dV(s,m.Y(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.c.m(r,q,m.Y(n,o+q))
if(m.gk(n)<l)throw A.e(A.Y(p))}return r},
aZ(a){return this.au(0,!0)}}
A.cb.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.H(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.Y(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.Y(q,s);++r.c
return!0},
$iq:1}
A.bl.prototype={
gp(a){var s=this.a
return new A.cc(s.gp(s),this.b,A.f(this).h("cc<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
Y(a,b){var s=this.a
return this.b.$1(s.Y(s,b))}}
A.c5.prototype={$iu:1}
A.cc.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iq:1}
A.bm.prototype={
gk(a){return J.a7(this.a)},
Y(a,b){return this.b.$1(J.h4(this.a,b))}}
A.an.prototype={
gp(a){return new A.cw(J.P(this.a),this.b,this.$ti.h("cw<1>"))},
aP(a,b,c){var s=this.$ti
return new A.bl(this,s.G(c).h("1(2)").a(b),s.h("@<1>").G(c).h("bl<1,2>"))}}
A.cw.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iq:1}
A.be.prototype={
gp(a){return new A.dJ(J.P(this.a),this.b,B.a9,this.$ti.h("dJ<1,2>"))}}
A.dJ.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.P(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iq:1}
A.bp.prototype={
al(a,b){A.dm(b,"count",t.S)
A.al(b,"count")
return new A.bp(this.a,this.b+b,A.f(this).h("bp<1>"))},
gp(a){var s=this.a
return new A.e9(s.gp(s),this.b,A.f(this).h("e9<1>"))}}
A.cO.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
al(a,b){A.dm(b,"count",t.S)
A.al(b,"count")
return new A.cO(this.a,this.b+b,this.$ti)},
$iu:1}
A.e9.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iq:1}
A.bd.prototype={
gp(a){return B.a9},
gH(a){return!0},
gk(a){return 0},
Y(a,b){throw A.e(A.aa(b,0,0,"index",null))},
M(a,b){return!1},
an(a,b){this.$ti.h("A(1)").a(b)
return!0},
af(a,b){this.$ti.h("A(1)").a(b)
return!1},
b0(a,b){this.$ti.h("A(1)").a(b)
return this},
aP(a,b,c){this.$ti.G(c).h("1(2)").a(b)
return new A.bd(c.h("bd<0>"))},
al(a,b){A.al(b,"count")
return this},
au(a,b){var s=J.hx(0,this.$ti.c)
return s},
aZ(a){return this.au(0,!0)}}
A.dG.prototype={
l(){return!1},
gn(){throw A.e(A.ay())},
$iq:1}
A.c8.prototype={
gk(a){return J.a7(this.a)},
gH(a){return J.mw(this.a)},
Y(a,b){return new A.R(b+this.b,J.h4(this.a,b))},
M(a,b){var s,r,q,p=null,o=null,n=!1
if(t.ei.b(b)){s=b.a
if(A.cF(s)){A.j(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.c_()
n=J.cI(this.a,p-this.b)
q=n.gp(n)
return q.l()&&J.C(q.gn(),o)}return!1},
al(a,b){A.dm(b,"count",t.S)
A.al(b,"count")
return new A.c8(J.cI(this.a,b),b+this.b,A.f(this).h("c8<1>"))},
gp(a){return new A.aG(J.P(this.a),this.b,A.f(this).h("aG<1>"))}}
A.cN.prototype={
M(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.ei.b(b)){s=b.a
if(A.cF(s)){A.j(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.c_()
q=o-this.b
m=this.a
p=J.H(m)
return q<p.gk(m)&&J.C(p.Y(m,q),n)}return!1},
al(a,b){A.dm(b,"count",t.S)
A.al(b,"count")
return new A.cN(J.cI(this.a,b),this.b+b,this.$ti)},
$iu:1}
A.aG.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.R(this.b+s,this.a.gn()):A.v(A.ay())},
$iq:1}
A.au.prototype={}
A.bR.prototype={
m(a,b,c){A.f(this).h("bR.E").a(c)
throw A.e(A.aT("Cannot modify an unmodifiable list"))},
a6(a,b,c,d,e){A.f(this).h("d<bR.E>").a(d)
throw A.e(A.aT("Cannot modify an unmodifiable list"))},
ak(a,b,c,d){return this.a6(0,b,c,d,0)}}
A.d3.prototype={}
A.eB.prototype={}
A.R.prototype={$r:"+(1,2)",$s:1}
A.et.prototype={$r:"+dictionary,jpeg(1,2)",$s:2}
A.cC.prototype={$r:"+dots,jpeg(1,2)",$s:3}
A.d8.prototype={$r:"+height,width(1,2)",$s:4}
A.cD.prototype={$r:"+(1,2,3)",$s:5}
A.cL.prototype={
cr(a,b,c){var s=A.f(this)
return A.mU(this,s.c,s.y[1],b,c)},
gH(a){return this.gk(this)===0},
q(a){return A.lO(this)},
m(a,b,c){var s=A.f(this)
s.c.a(b)
s.y[1].a(c)
A.pa()},
gaF(){return new A.bV(this.fe(),A.f(this).h("bV<L<1,2>>"))},
fe(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaF(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga0(),o=o.gp(o),n=A.f(s),m=n.y[1],n=n.h("L<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.i(0,l)
r=4
return a.b=new A.L(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
dO(a,b,c,d){var s=A.D(c,d)
this.a2(0,new A.hh(this,A.f(this).G(c).G(d).h("L<1,2>(3,4)").a(b),s))
return s},
$iM:1}
A.hh.prototype={
$2(a,b){var s=A.f(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.f(this.a).h("~(1,2)")}}
A.aZ.prototype={
gk(a){return this.b.length},
gd3(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
F(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.F(b))return null
return this.b[this.a[b]]},
a2(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gd3()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga0(){return new A.cz(this.gd3(),this.$ti.h("cz<1>"))},
gaw(){return new A.cz(this.b,this.$ti.h("cz<2>"))}}
A.cz.prototype={
gk(a){return this.a.length},
gH(a){return 0===this.a.length},
gp(a){var s=this.a
return new A.bv(s,s.length,this.$ti.h("bv<1>"))}}
A.bv.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iq:1}
A.bg.prototype={
aM(){var s=this,r=s.$map
if(r==null){r=new A.ca(s.$ti.h("ca<1,2>"))
A.ol(s.a,r)
s.$map=r}return r},
F(a){return this.aM().F(a)},
i(a,b){return this.aM().i(0,b)},
a2(a,b){this.$ti.h("~(1,2)").a(b)
this.aM().a2(0,b)},
ga0(){var s=this.aM()
return new A.ag(s,A.f(s).h("ag<1>"))},
gaw(){var s=this.aM()
return new A.b_(s,A.f(s).h("b_<2>"))},
gk(a){return this.aM().a}}
A.cM.prototype={
v(a,b){A.f(this).c.a(b)
A.pb()}}
A.bb.prototype={
gk(a){return this.b},
gH(a){return this.b===0},
gp(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bv(s,s.length,r.$ti.h("bv<1>"))},
M(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bh.prototype={
gk(a){return this.a.length},
gH(a){return this.a.length===0},
gp(a){var s=this.a
return new A.bv(s,s.length,this.$ti.h("bv<1>"))},
aM(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.ca(o.$ti.h("ca<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.a2)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
M(a,b){return this.aM().F(b)}}
A.f5.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.cR&&this.a.N(0,b.a)&&A.mc(this)===A.mc(b)},
gC(a){return A.hI(this.a,A.mc(this),B.x,B.x)},
q(a){var s=B.c.b3([A.bA(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+s+">")}}
A.cR.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.t_(A.kF(this.a),this.$ti)}}
A.hR.prototype={
$0(){return B.b.aY(1000*this.a.now())},
$S:12}
A.e8.prototype={}
A.i3.prototype={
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
A.e5.prototype={
q(a){return"Null check operator used on a null value"}}
A.fc.prototype={
q(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fy.prototype={
q(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.hH.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dI.prototype={}
A.ev.prototype={
q(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibP:1}
A.at.prototype={
q(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.ow(r==null?"unknown":r)+"'"},
$ibf:1,
gfN(){return this},
$C:"$1",
$R:1,
$D:null}
A.eL.prototype={$C:"$0",$R:0}
A.eM.prototype={$C:"$2",$R:2}
A.fw.prototype={}
A.fu.prototype={
q(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.ow(s)+"'"}}
A.cK.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cK))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.h0(this.a)^A.e7(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fm(this.a)+"'")}}
A.fr.prototype={
q(a){return"RuntimeError: "+this.a}}
A.aR.prototype={
gk(a){return this.a},
gH(a){return this.a===0},
ga0(){return new A.ag(this,A.f(this).h("ag<1>"))},
gaw(){return new A.b_(this,A.f(this).h("b_<2>"))},
gaF(){return new A.aI(this,A.f(this).h("aI<1,2>"))},
F(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.fl(a)},
fl(a){var s=this.d
if(s==null)return!1
return this.bm(this.cP(s,a),a)>=0},
S(a,b){A.f(this).h("M<1,2>").a(b).a2(0,new A.hA(this))},
i(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.fm(b)},
fm(a){var s,r,q=this.d
if(q==null)return null
s=this.cP(q,a)
r=this.bm(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.f(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.cO(s==null?q.b=q.cd():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.cO(r==null?q.c=q.cd():r,b,c)}else q.fo(b,c)},
fo(a,b){var s,r,q,p,o=this,n=A.f(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.cd()
r=o.bP(a)
q=s[r]
if(q==null)s[r]=[o.ce(a,b)]
else{p=o.bm(q,a)
if(p>=0)q[p].b=b
else q.push(o.ce(a,b))}},
aQ(a,b){var s=this
if(typeof b=="string")return s.dc(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.dc(s.c,b)
else return s.fn(b)},
fn(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bP(a)
r=n[s]
q=o.bm(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.dj(p)
if(r.length===0)delete n[s]
return p.b},
a2(a,b){var s,r,q=this
A.f(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.Y(q))
s=s.c}},
cO(a,b,c){var s,r=A.f(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ce(b,c)
else s.b=c},
dc(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.dj(s)
delete a[b]
return s.b},
d4(){this.r=this.r+1&1073741823},
ce(a,b){var s=this,r=A.f(s),q=new A.hB(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.d4()
return q},
dj(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.d4()},
bP(a){return J.aD(a)&1073741823},
cP(a,b){return a[this.bP(b)]},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.C(a[r].a,b))return r
return-1},
q(a){return A.lO(this)},
cd(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ilM:1}
A.hA.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.f(this.a).h("~(1,2)")}}
A.hB.prototype={}
A.ag.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.K(s,s.r,s.e,this.$ti.h("K<1>"))},
M(a,b){return this.a.F(b)}}
A.K.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.Y(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iq:1}
A.b_.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.ah(s,s.r,s.e,this.$ti.h("ah<1>"))},
a2(a,b){var s,r,q
this.$ti.h("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.e(A.Y(s))
r=r.c}}}
A.ah.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.Y(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iq:1}
A.aI.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.dU(s,s.r,s.e,this.$ti.h("dU<1,2>"))}}
A.dU.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.Y(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.L(s.a,s.b,r.$ti.h("L<1,2>"))
r.c=s.c
return!0}},
$iq:1}
A.ca.prototype={
bP(a){return A.rE(a)&1073741823},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.C(a[r].a,b))return r
return-1}}
A.l2.prototype={
$1(a){return this.a(a)},
$S:60}
A.l3.prototype={
$2(a,b){return this.a(a,b)},
$S:86}
A.l4.prototype={
$1(a){return this.a(A.ao(a))},
$S:40}
A.aL.prototype={
q(a){return this.di(!1)},
di(a){var s,r,q,p,o,n=this.ey(),m=this.ca(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.nj(o):l+A.E(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
ey(){var s,r=this.$s
while($.iV.length<=r)B.c.v($.iV,null)
s=$.iV[r]
if(s==null){s=this.ek()
B.c.m($.iV,r,s)}return s},
ek(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.hw(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.c.m(j,q,r[s])}}j=A.ps(j,!1,k)
j.$flags=3
return j}}
A.bw.prototype={
ca(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.bw&&this.$s===b.$s&&J.C(this.a,b.a)&&J.C(this.b,b.b)},
gC(a){return A.hI(this.$s,this.a,this.b,B.x)}}
A.d7.prototype={
ca(){return[this.a,this.b,this.c]},
N(a,b){var s=this
if(b==null)return!1
return b instanceof A.d7&&s.$s===b.$s&&J.C(s.a,b.a)&&J.C(s.b,b.b)&&J.C(s.c,b.c)},
gC(a){var s=this
return A.hI(s.$s,s.a,s.b,s.c)}}
A.cS.prototype={
q(a){return"RegExp/"+this.a+"/"+this.b.flags},
gd5(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.mM(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
el(){var s,r=this.a
if(!B.j.M(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cw(a){var s=this.b.exec(a)
if(s==null)return null
return new A.eo(s)},
cq(a,b){return new A.fA(this,b,0)},
ew(a,b){var s,r=this.gd5()
if(r==null)r=A.eC(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.eo(s)},
$ihN:1,
$ipK:1}
A.eo.prototype={
gbZ(){return this.b.index},
gbJ(){var s=this.b
return s.index+s[0].length},
i(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$icV:1,
$ict:1}
A.fA.prototype={
gp(a){return new A.fB(this.a,this.b,this.c)}}
A.fB.prototype={
gn(){var s=this.d
return s==null?t.cz.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.ew(l,s)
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
$iq:1}
A.fv.prototype={
gbJ(){return this.a+this.c.length},
i(a,b){if(b!==0)throw A.e(A.hW(b,null))
return this.c},
$icV:1,
gbZ(){return this.a}}
A.fP.prototype={
gp(a){return new A.fQ(this.a,this.b,this.c)}}
A.fQ.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fv(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iq:1}
A.iw.prototype={
eJ(){var s=this.b
if(s===this)throw A.e(A.mO(""))
return s}}
A.bK.prototype={
ga3(a){return B.cx},
bF(a,b,c){A.by(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
du(a){return this.bF(a,0,null)},
ds(a,b,c){A.by(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
bE(a,b,c){A.by(a,b,c)
if(c==null)c=B.a.a8(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dt(a){return this.bE(a,0,null)},
bD(a,b,c){A.by(a,b,c)
c=B.a.a8(a.byteLength-b,4)
return new Float32Array(a,b,c)},
dr(a){return this.bD(a,0,null)},
bC(a,b,c){var s
A.by(a,b,c)
s=new DataView(a,b)
return s},
dn(a){return this.bC(a,0,null)},
$iN:1,
$ibK:1,
$idn:1}
A.cW.prototype={$icW:1}
A.e1.prototype={
gE(a){if(((a.$flags|0)&2)!==0)return new A.fV(a.buffer)
else return a.buffer},
eF(a,b,c,d){var s=A.aa(b,0,c,d,null)
throw A.e(s)},
cV(a,b,c,d){if(b>>>0!==b||b>c)this.eF(a,b,c,d)}}
A.fV.prototype={
bF(a,b,c){var s=A.mW(this.a,b,c)
s.$flags=3
return s},
du(a){return this.bF(0,0,null)},
ds(a,b,c){var s=A.pz(this.a,b,c)
s.$flags=3
return s},
bE(a,b,c){var s=A.pA(this.a,b,c)
s.$flags=3
return s},
dt(a){return this.bE(0,0,null)},
bD(a,b,c){var s=A.px(this.a,b,c)
s.$flags=3
return s},
dr(a){return this.bD(0,0,null)},
bC(a,b,c){var s=A.pv(this.a,b,c)
s.$flags=3
return s},
dn(a){return this.bC(0,0,null)},
$idn:1}
A.dW.prototype={
ga3(a){return B.cy},
$iN:1,
$ilH:1}
A.aj.prototype={
gk(a){return a.length},
de(a,b,c,d,e){var s,r,q=a.length
this.cV(a,b,q,"start")
this.cV(a,c,q,"end")
if(b>c)throw A.e(A.aa(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.ax(e,null))
r=d.length
if(r-e<s)throw A.e(A.Q("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaf:1,
$iaH:1}
A.bL.prototype={
i(a,b){A.bx(b,a,a.length)
return a[b]},
m(a,b,c){A.Z(c)
a.$flags&2&&A.i(a)
A.bx(b,a,a.length)
a[b]=c},
a6(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.i(a,5)
if(t.d4.b(d)){this.de(a,b,c,d,e)
return}this.cL(a,b,c,d,e)},
ak(a,b,c,d){return this.a6(a,b,c,d,0)},
$iu:1,
$id:1,
$ik:1}
A.aJ.prototype={
m(a,b,c){A.j(c)
a.$flags&2&&A.i(a)
A.bx(b,a,a.length)
a[b]=c},
a6(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.eB.b(d)){this.de(a,b,c,d,e)
return}this.cL(a,b,c,d,e)},
ak(a,b,c,d){return this.a6(a,b,c,d,0)},
$iu:1,
$id:1,
$ik:1}
A.dX.prototype={
ga3(a){return B.cz},
$iN:1,
$ihl:1}
A.dY.prototype={
ga3(a){return B.cA},
$iN:1,
$ihm:1}
A.dZ.prototype={
ga3(a){return B.cB},
i(a,b){A.bx(b,a,a.length)
return a[b]},
$iN:1,
$iht:1}
A.e_.prototype={
ga3(a){return B.cC},
i(a,b){A.bx(b,a,a.length)
return a[b]},
$iN:1,
$ihu:1}
A.e0.prototype={
ga3(a){return B.cD},
i(a,b){A.bx(b,a,a.length)
return a[b]},
$iN:1,
$ihv:1}
A.e2.prototype={
ga3(a){return B.cF},
i(a,b){A.bx(b,a,a.length)
return a[b]},
$iN:1,
$ii5:1}
A.e3.prototype={
ga3(a){return B.cG},
i(a,b){A.bx(b,a,a.length)
return a[b]},
$iN:1,
$id2:1}
A.e4.prototype={
ga3(a){return B.cH},
gk(a){return a.length},
i(a,b){A.bx(b,a,a.length)
return a[b]},
$iN:1,
$ii6:1}
A.cd.prototype={
ga3(a){return B.cI},
gk(a){return a.length},
i(a,b){A.bx(b,a,a.length)
return a[b]},
cK(a,b,c){return new Uint8Array(a.subarray(b,A.m0(b,c,a.length)))},
c0(a,b){return this.cK(a,b,null)},
$iN:1,
$icd:1,
$iO:1}
A.ep.prototype={}
A.eq.prototype={}
A.er.prototype={}
A.es.prototype={}
A.b0.prototype={
h(a){return A.ez(v.typeUniverse,this,a)},
G(a){return A.nG(v.typeUniverse,this,a)}}
A.fG.prototype={}
A.fS.prototype={
q(a){return A.aw(this.a,null)}}
A.fF.prototype={
q(a){return this.a}}
A.d9.prototype={$ibt:1}
A.it.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:28}
A.is.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:76}
A.iu.prototype={
$0(){this.a.$0()},
$S:24}
A.iv.prototype={
$0(){this.a.$0()},
$S:24}
A.iX.prototype={
e7(a,b){if(self.setTimeout!=null)self.setTimeout(A.de(new A.iY(this,b),0),a)
else throw A.e(A.aT("`setTimeout()` not found."))}}
A.iY.prototype={
$0(){this.b.$0()},
$S:3}
A.fC.prototype={
cs(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.cT(a)
else{s=r.a
if(q.h("c6<1>").b(a))s.cU(a)
else s.cW(a)}},
ct(a,b){var s
if(b==null)b=A.h9(a)
s=this.a
if(this.b)s.c5(new A.aP(a,b))
else s.c3(new A.aP(a,b))}}
A.jt.prototype={
$1(a){return this.a.$2(0,a)},
$S:13}
A.ju.prototype={
$2(a,b){this.a.$2(1,new A.dI(a,t.l.a(b)))},
$S:51}
A.kz.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:45}
A.cE.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
eO(a,b){var s,r,q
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
o.d=null}q=o.eO(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.nA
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
o.a=A.nA
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.Q("sync*"))}return!1},
dm(a){var s,r,q=this
if(a instanceof A.bV){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.c.v(r,q.a)
q.a=s
return 2}else{q.d=J.P(a)
return 2}},
$iq:1}
A.bV.prototype={
gp(a){return new A.cE(this.a(),this.$ti.h("cE<1>"))}}
A.aP.prototype={
q(a){return A.E(this.a)},
$iV:1,
gb7(){return this.b}}
A.fE.prototype={
ct(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.Q("Future already completed"))
s.c3(A.qQ(a,b))},
dC(a){return this.ct(a,null)}}
A.ee.prototype={
cs(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.Q("Future already completed"))
s.cT(r.h("1/").a(a))}}
A.cx.prototype={
fz(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.cl(s,t.bO.a(this.d),a.a,t.y,t.K)},
fi(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.V.b(q))p=l.eP(l,q,m,a.b,o,n,t.l)
else p=l.cl(l,t.A.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.bV.b(A.b8(s))){if((r.c&1)!==0)throw A.e(A.ax("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.ax("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ab.prototype={
dQ(a,b,c){var s,r,q,p=this.$ti
p.G(c).h("1/(2)").a(a)
s=$.a0
if(s===B.I){if(b!=null&&!t.V.b(b)&&!t.A.b(b))throw A.e(A.cJ(b,"onError",u.c))}else{r=p.c
a=s.da(s,c.h("@<0/>").G(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.re(b,s)}q=new A.ab(s,c.h("ab<0>"))
r=b==null?1:3
this.c2(new A.cx(q,r,a,b,p.h("@<1>").G(c).h("cx<1,2>")))
return q},
dh(a,b,c){var s,r=this.$ti
r.G(c).h("1/(2)").a(a)
s=new A.ab($.a0,c.h("ab<0>"))
this.c2(new A.cx(s,19,a,b,r.h("@<1>").G(c).h("cx<1,2>")))
return s},
eS(a){this.a=this.a&1|16
this.c=a},
bw(a){this.a=a.a&30|this.a&1
this.c=a.c},
c2(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.c2(a)
return}r.bw(s)}q=r.b
q.bf(q,new A.iz(r,a))}},
d7(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.d7(a)
return}m.bw(n)}l.a=m.bA(a)
s=m.b
s.bf(s,new A.iD(l,m))}},
bz(){var s=t.F.a(this.c)
this.c=null
return this.bA(s)},
bA(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
cW(a){var s,r=this
r.$ti.c.a(a)
s=r.bz()
r.a=8
r.c=a
A.d5(r,s)},
ej(a){var s=this.bz()
this.bw(a)
A.d5(this,s)},
c5(a){var s=this.bz()
this.eS(a)
A.d5(this,s)},
cT(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("c6<1>").b(a)){this.cU(a)
return}this.ea(a)},
ea(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bf(s,new A.iB(r,a))},
cU(a){A.lT(this.$ti.h("c6<1>").a(a),this,!1)
return},
c3(a){var s
this.a^=2
s=this.b
s.bf(s,new A.iA(this,a))},
$ic6:1}
A.iz.prototype={
$0(){A.d5(this.a,this.b)},
$S:3}
A.iD.prototype={
$0(){A.d5(this.b,this.a.a)},
$S:3}
A.iC.prototype={
$0(){A.lT(this.a.a,this.b,!0)},
$S:3}
A.iB.prototype={
$0(){this.a.cW(this.b)},
$S:3}
A.iA.prototype={
$0(){this.a.c5(this.b)},
$S:3}
A.iG.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dd(p,t.fO.a(q.d),t.z)}catch(o){s=A.b8(o)
r=A.dg(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.h9(q)
n=k.a
n.c=new A.aP(q,p)
q=n}q.b=!0
return}if(j instanceof A.ab&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.ab){m=k.b.a
l=new A.ab(m.b,m.$ti)
j.dQ(new A.iH(l,m),new A.iI(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:3}
A.iH.prototype={
$1(a){this.a.ej(this.b)},
$S:28}
A.iI.prototype={
$2(a,b){A.eC(a)
t.l.a(b)
this.a.c5(new A.aP(a,b))},
$S:38}
A.iF.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.cl(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.b8(k)
r=A.dg(k)
q=s
p=r
if(p==null)p=A.h9(q)
o=this.a
o.c=new A.aP(q,p)
o.b=!0}},
$S:3}
A.iE.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.fz(s)&&p.a.e!=null){p.c=p.a.fi(s)
p.b=!1}}catch(o){r=A.b8(o)
q=A.dg(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.h9(p)
m=l.b
m.c=new A.aP(p,n)
p=m}p.b=!0}},
$S:3}
A.fD.prototype={}
A.fO.prototype={}
A.ib.prototype={
f2(a,b){return new A.ic(this,this.eL(this,b.h("0()").a(a),b),b)},
i(a,b){var s,r
while(!1){s=null.gfU(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
d2(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.rh(b,c)
return}r=s.gcG()
q=r.gfR()
p=$.a0
try{$.a0=q
s.fh(r,r.gcf(),a,b,c)
$.a0=p}catch(m){o=A.b8(m)
n=A.dg(m)
$.a0=p
l=b===o?c:n
q.d2(r,o,l)}},
dd(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.a0
if(r===a)return b.$0()
s=r
$.a0=a
try{r=b.$0()
return r}finally{$.a0=s}q=null.gcG()
return null.fS(q,q.gcf(),a,b)},
cl(a,b,c,d,e){var s,r,q
d.h("@<0>").G(e).h("1(2)").a(b)
e.a(c)
r=$.a0
if(r===a)return b.$1(c)
s=r
$.a0=a
try{r=b.$1(c)
return r}finally{$.a0=s}q=null.gcG()
return null.fh(q,q.gcf(),a,b,c)},
eP(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").G(f).G(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.a0
if(r===a)return b.$2(c,d)
s=r
$.a0=a
try{r=b.$2(c,d)
return r}finally{$.a0=s}q=null.gcG()
return null.fT(q,q.gcf(),a,b,c,d)},
eL(a,b,c){c.h("0()").a(b)
return b},
da(a,b,c,d){c.h("@<0>").G(d).h("1(2)").a(b)
return b},
d9(a,b,c,d,e){c.h("@<0>").G(d).G(e).h("1(2,3)").a(b)
return b},
eu(a,b,c){return null},
bf(a,b){A.ri(a,t.M.a(b))
return}}
A.ic.prototype={
$0(){var s=this.a
return s.dd(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.kh.prototype={
$0(){A.pg(this.a,this.b)},
$S:3}
A.ej.prototype={
gk(a){return this.a},
gH(a){return this.a===0},
ga0(){return new A.cy(this,this.$ti.h("cy<1>"))},
gaw(){var s=this.$ti
return A.hF(new A.cy(this,s.h("cy<1>")),new A.iJ(this),s.c,s.y[1])},
F(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.en(a)},
en(a){var s=this.d
if(s==null)return!1
return this.b2(this.d1(s,a),a)>=0},
i(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.nv(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.nv(q,b)
return r}else return this.eA(b)},
eA(a){var s,r,q=this.d
if(q==null)return null
s=this.d1(q,a)
r=this.b2(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.cS(s==null?m.b=A.lU():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.cS(r==null?m.c=A.lU():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.lU()
p=A.h0(b)&1073741823
o=q[p]
if(o==null){A.lV(q,p,[b,c]);++m.a
m.e=null}else{n=m.b2(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
a2(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.h("~(1,2)").a(b)
s=m.cY()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.i(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.Y(m))}},
cY(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.dV(i.a,null,!1,t.z)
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
cS(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.lV(a,b,c)},
d1(a,b){return a[A.h0(b)&1073741823]}}
A.iJ.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.i(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.h("2(1)")}}
A.d6.prototype={
b2(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.cy.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.ek(s,s.cY(),this.$ti.h("ek<1>"))},
M(a,b){return this.a.F(b)}}
A.ek.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.Y(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iq:1}
A.aU.prototype={
eH(){return new A.aU(A.f(this).h("aU<1>"))},
gp(a){var s=this,r=new A.cA(s,s.r,A.f(s).h("cA<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gH(a){return this.a===0},
M(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.em(b)},
em(a){var s=this.d
if(s==null)return!1
return this.b2(s[this.cX(a)],a)>=0},
v(a,b){var s,r,q=this
A.f(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cR(s==null?q.b=A.lW():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cR(r==null?q.c=A.lW():r,b)}else return q.e8(b)},
e8(a){var s,r,q,p=this
A.f(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.lW()
r=p.cX(a)
q=s[r]
if(q==null)s[r]=[p.c4(a)]
else{if(p.b2(q,a)>=0)return!1
q.push(p.c4(a))}return!0},
cR(a,b){A.f(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.c4(b)
return!0},
eg(){this.r=this.r+1&1073741823},
c4(a){var s,r=this,q=new A.fH(A.f(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.eg()
return q},
cX(a){return J.aD(a)&1073741823},
b2(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.C(a[r].a,b))return r
return-1},
$imR:1}
A.fH.prototype={}
A.cA.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.Y(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iq:1}
A.x.prototype={
gp(a){return new A.cb(a,this.gk(a),A.ac(a).h("cb<x.E>"))},
Y(a,b){return this.i(a,b)},
gH(a){return this.gk(a)===0},
M(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.C(this.i(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.Y(a))}return!1},
af(a,b){var s,r
A.ac(a).h("A(x.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.i(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.Y(a))}return!1},
b0(a,b){var s=A.ac(a)
return new A.an(a,s.h("A(x.E)").a(b),s.h("an<x.E>"))},
aP(a,b,c){var s=A.ac(a)
return new A.bm(a,s.G(c).h("1(x.E)").a(b),s.h("@<x.E>").G(c).h("bm<1,2>"))},
bL(a,b,c){var s=A.ac(a)
return new A.be(a,s.G(c).h("d<1>(x.E)").a(b),s.h("@<x.E>").G(c).h("be<1,2>"))},
al(a,b){return A.d1(a,b,null,A.ac(a).h("x.E"))},
au(a,b){var s,r,q,p,o=this
if(o.gH(a)){s=J.hx(0,A.ac(a).h("x.E"))
return s}r=o.i(a,0)
q=A.dV(o.gk(a),r,!0,A.ac(a).h("x.E"))
for(p=1;p<o.gk(a);++p)B.c.m(q,p,o.i(a,p))
return q},
aZ(a){return this.au(a,!0)},
bG(a,b){return new A.ba(a,A.ac(a).h("@<x.E>").G(b).h("ba<1,2>"))},
bj(a,b,c,d){var s,r,q=A.ac(a)
q.h("x.E?").a(d)
s=d==null?q.h("x.E").a(d):d
A.bN(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
a6(a,b,c,d,e){var s,r,q,p,o
A.ac(a).h("d<x.E>").a(d)
A.bN(b,c,this.gk(a))
s=c-b
if(s===0)return
A.al(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.cI(d,e).au(0,!1)
r=0}p=J.H(q)
if(r+s>p.gk(q))throw A.e(A.mJ())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.i(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.i(q,r+o))},
ak(a,b,c,d){return this.a6(a,b,c,d,0)},
dI(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.C(this.i(a,s),b))return s
return-1},
bl(a,b){return this.dI(a,b,0)},
b4(a,b,c){A.ac(a).h("d<x.E>").a(c)
this.ak(a,b,b+c.length,c)},
q(a){return A.lJ(a,"[","]")},
$iu:1,
$id:1,
$ik:1}
A.G.prototype={
cr(a,b,c){var s=A.f(this)
return A.mU(this,s.h("G.K"),s.h("G.V"),b,c)},
a2(a,b){var s,r,q,p=A.f(this)
p.h("~(G.K,G.V)").a(b)
for(s=this.ga0(),s=s.gp(s),p=p.h("G.V");s.l();){r=s.gn()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
fL(a,b,c){var s,r=this,q=A.f(r)
q.h("G.K").a(a)
q.h("G.V(G.V)").a(b)
q.h("G.V()?").a(c)
if(r.F(a)){s=r.i(0,a)
q=b.$1(s==null?q.h("G.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.cJ(a,"key","Key not in map."))},
gaF(){var s=this.ga0(),r=A.f(this).h("L<G.K,G.V>"),q=A.f(s)
return A.hF(s,q.G(r).h("1(d.E)").a(new A.hD(this)),q.h("d.E"),r)},
dO(a,b,c,d){var s,r,q,p,o,n=A.f(this)
n.G(c).G(d).h("L<1,2>(G.K,G.V)").a(b)
s=A.D(c,d)
for(r=this.ga0(),r=r.gp(r),n=n.h("G.V");r.l();){q=r.gn()
p=this.i(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
F(a){return this.ga0().M(0,a)},
gk(a){var s=this.ga0()
return s.gk(s)},
gH(a){var s=this.ga0()
return s.gH(s)},
gaw(){return new A.em(this,A.f(this).h("em<G.K,G.V>"))},
q(a){return A.lO(this)},
$iM:1}
A.hD.prototype={
$1(a){var s=this.a,r=A.f(s)
r.h("G.K").a(a)
s=s.i(0,a)
if(s==null)s=r.h("G.V").a(s)
return new A.L(a,s,r.h("L<G.K,G.V>"))},
$S(){return A.f(this.a).h("L<G.K,G.V>(G.K)")}}
A.hE.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.E(a)
r.a=(r.a+=s)+": "
s=A.E(b)
r.a+=s},
$S:43}
A.em.prototype={
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
gp(a){var s=this.a,r=s.ga0()
return new A.en(r.gp(r),s,this.$ti.h("en<1,2>"))}}
A.en.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.i(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iq:1}
A.bo.prototype={
gH(a){return this.gk(this)===0},
S(a,b){var s
for(s=J.P(A.f(this).h("d<1>").a(b));s.l();)this.v(0,s.gn())},
aP(a,b,c){var s=A.f(this)
return new A.c5(this,s.G(c).h("1(2)").a(b),s.h("@<1>").G(c).h("c5<1,2>"))},
q(a){return A.lJ(this,"{","}")},
b0(a,b){var s=A.f(this)
return new A.an(this,s.h("A(1)").a(b),s.h("an<1>"))},
bo(a,b){var s,r
A.f(this).h("1(1,1)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.ay())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
an(a,b){var s
A.f(this).h("A(1)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
af(a,b){var s
A.f(this).h("A(1)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
al(a,b){return A.np(this,b,A.f(this).c)},
Y(a,b){var s,r
A.al(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.f4(b,b-r,this,null,"index"))},
$iu:1,
$id:1,
$ibO:1}
A.eu.prototype={
f7(a){var s,r,q,p=this,o=p.eH()
for(s=A.el(p,p.r,A.f(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.M(0,q))o.v(0,q)}return o}}
A.fU.prototype={
a1(a){var s,r,q=a.length,p=A.bN(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.cJ(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.fT.prototype={
a1(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bN(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.ho("Invalid value in input: "+p,null,null))
return this.ep(a,0,r)}}return A.eb(a,0,r)},
ep(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.fo((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.eK.prototype={$ib7:1}
A.dr.prototype={}
A.a4.prototype={
b8(a){A.f(this).h("b7<a4.T>").a(a)
throw A.e(A.aT("This converter does not support chunked conversions: "+this.q(0)))}}
A.eR.prototype={}
A.hq.prototype={
q(a){return"element"}}
A.eW.prototype={
eo(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.bq("")
if(r>b)q.a+=B.j.aL(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.j.aL(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.fd.prototype={
bi(a){var s
t.L.a(a)
s=B.bm.a1(a)
return s}}
A.ff.prototype={}
A.fe.prototype={}
A.fz.prototype={
a1(a){var s,r,q,p=a.length,o=A.bN(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.j_(s)
if(r.ez(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.co()}return B.f.cK(s,0,r.b)}}
A.j_.prototype={
co(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
f0(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.co()
return!1}},
ez(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.f0(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.co()}else if(n<=2047){m=k.b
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
A.eQ.prototype={
$0(){var s=this
return A.v(A.ax("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:34}
A.aE.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.aE&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gC(a){return A.hI(this.a,this.b,B.x,B.x)},
aq(a,b){var s
t.dy.a(b)
s=B.a.aq(this.a,b.a)
if(s!==0)return s
return B.a.aq(this.b,b.b)},
fJ(){var s=this
if(s.c)return s
return new A.aE(s.a,s.b,!0)},
q(a){var s=this,r=A.mE(A.fl(s)),q=A.bc(A.ng(s)),p=A.bc(A.nc(s)),o=A.bc(A.nd(s)),n=A.bc(A.nf(s)),m=A.bc(A.nh(s)),l=A.hi(A.ne(s)),k=s.b,j=k===0?"":A.hi(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
fI(){var s=this,r=A.fl(s)>=-9999&&A.fl(s)<=9999?A.mE(A.fl(s)):A.pe(A.fl(s)),q=A.bc(A.ng(s)),p=A.bc(A.nc(s)),o=A.bc(A.nd(s)),n=A.bc(A.nf(s)),m=A.bc(A.nh(s)),l=A.hi(A.ne(s)),k=s.b,j=k===0?"":A.hi(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$iaY:1}
A.ix.prototype={
q(a){return this.b1()}}
A.V.prototype={
gb7(){return A.pD(this)}}
A.eI.prototype={
q(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.hk(s)
return"Assertion failed"}}
A.bt.prototype={}
A.aX.prototype={
gc8(){return"Invalid argument"+(!this.a?"(s)":"")},
gc7(){return""},
q(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.E(p),n=s.gc8()+q+o
if(!s.a)return n
return n+s.gc7()+": "+A.hk(s.gcz())},
gcz(){return this.b}}
A.d0.prototype={
gcz(){return A.m_(this.b)},
gc8(){return"RangeError"},
gc7(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.E(q):""
else if(q==null)s=": Not greater than or equal to "+A.E(r)
else if(q>r)s=": Not in inclusive range "+A.E(r)+".."+A.E(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.E(r)
return s}}
A.f3.prototype={
gcz(){return A.j(this.b)},
gc8(){return"RangeError"},
gc7(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.ec.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.fx.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.cv.prototype={
q(a){return"Bad state: "+this.a}}
A.eO.prototype={
q(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.hk(s)+"."}}
A.fg.prototype={
q(a){return"Out of Memory"},
gb7(){return null},
$iV:1}
A.ea.prototype={
q(a){return"Stack Overflow"},
gb7(){return null},
$iV:1}
A.iy.prototype={
q(a){return"Exception: "+this.a}}
A.hn.prototype={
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
k=""}return g+l+B.j.aL(e,i,j)+k+"\n"+B.j.aa(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.E(f)+")"):g}}
A.d.prototype={
bG(a,b){return A.dp(this,A.f(this).h("d.E"),b)},
aP(a,b,c){var s=A.f(this)
return A.hF(this,s.G(c).h("1(d.E)").a(b),s.h("d.E"),c)},
b0(a,b){var s=A.f(this)
return new A.an(this,s.h("A(d.E)").a(b),s.h("an<d.E>"))},
bL(a,b,c){var s=A.f(this)
return new A.be(this,s.G(c).h("d<1>(d.E)").a(b),s.h("@<d.E>").G(c).h("be<1,2>"))},
M(a,b){var s
for(s=this.gp(this);s.l();)if(J.C(s.gn(),b))return!0
return!1},
bo(a,b){var s,r
A.f(this).h("d.E(d.E,d.E)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.ay())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
an(a,b){var s
A.f(this).h("A(d.E)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
b3(a,b){var s,r,q=this.gp(this)
if(!q.l())return""
s=J.bB(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.bB(q.gn())
while(q.l())}else{r=s
do r=r+b+J.bB(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
af(a,b){var s
A.f(this).h("A(d.E)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
au(a,b){var s=A.f(this).h("d.E")
if(b)s=A.l(this,s)
else{s=A.l(this,s)
s.$flags=1
s=s}return s},
aZ(a){return this.au(0,!0)},
gk(a){var s,r=this.gp(this)
for(s=0;r.l();)++s
return s},
gH(a){return!this.gp(this).l()},
al(a,b){return A.np(this,b,A.f(this).h("d.E"))},
gaG(a){var s=this.gp(this)
if(!s.l())throw A.e(A.ay())
return s.gn()},
gaH(a){var s,r=this.gp(this)
if(!r.l())throw A.e(A.ay())
do s=r.gn()
while(r.l())
return s},
ff(a,b,c){var s,r=A.f(this)
r.h("A(d.E)").a(b)
r.h("d.E()?").a(c)
for(r=this.gp(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
Y(a,b){var s,r
A.al(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.f4(b,b-r,this,null,"index"))},
q(a){return A.pl(this,"(",")")}}
A.ei.prototype={
Y(a,b){var s=this.a
if(0>b||b>=s)A.v(A.f4(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.L.prototype={
q(a){return"MapEntry("+A.E(this.a)+": "+A.E(this.b)+")"}}
A.a5.prototype={
gC(a){return A.m.prototype.gC.call(this,0)},
q(a){return"null"}}
A.m.prototype={$im:1,
N(a,b){return this===b},
gC(a){return A.e7(this)},
q(a){return"Instance of '"+A.fm(this)+"'"},
ga3(a){return A.rR(this)},
toString(){return this.q(this)}}
A.fR.prototype={
q(a){return""},
$ibP:1}
A.i1.prototype={
gfb(){var s,r=this.b
if(r==null)r=$.lQ.$0()
s=r-this.a
if($.mn()===1e6)return s
return s*1000}}
A.cu.prototype={
gp(a){return new A.fq(this.a)}}
A.fq.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.qw(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iq:1}
A.bq.prototype={
gk(a){return this.a.length},
q(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hG.prototype={
q(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.lc.prototype={
$1(a){var s,r,q,p
if(A.o0(a))return a
s=this.a
if(s.F(a))return s.i(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga0(),s=s.gp(s);s.l();){q=s.gn()
r[q]=this.$1(a.i(0,q))}return r}else if(t.hf.b(a)){p=[]
s.m(0,a,p)
B.c.S(p,J.lE(a,this,t.z))
return p}else return a},
$S:33}
A.lm.prototype={
$1(a){return this.a.cs(this.b.h("0/?").a(a))},
$S:13}
A.ln.prototype={
$1(a){if(a==null)return this.a.dC(new A.hG(a===undefined))
return this.a.dC(a)},
$S:13}
A.kJ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.o_(a))return a
s=this.a
a.toString
if(s.F(a))return s.i(0,a)
if(a instanceof Date)return new A.aE(A.mF(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.ax("structured clone of RegExp",null))
if(a instanceof Promise)return A.os(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.D(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.as(o),q=s.gp(o);q.l();)n.push(A.og(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.i(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.j(a.length)
for(s=J.H(j),m=0;m<i;++m)p.push(this.$1(s.i(j,m)))
return p}return a},
$S:33}
A.iL.prototype={
e6(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aT("No source of cryptographically secure random numbers available."))},
fA(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.pJ("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.j(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.dk(B.bA.gE(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.eS.prototype={}
A.aF.prototype={
N(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.aF){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gC(a){return A.t(this.a)},
q(a){return A.qJ(this.a)}}
A.dF.prototype={$ib7:1}
A.c7.prototype={
a1(a){var s,r,q,p
t.L.a(a)
s=new A.dF()
r=this.b8(s)
if(r.w)A.v(A.Q("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.cQ(a,0,p)
r.aX()
p=s.a
p.toString
return p}}
A.eV.prototype={
cQ(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.f.a6(r,s,o,a,p)
n.e=o
return}B.f.a6(r,s,q,a,p)
p+=q-s
n.ck()}},
ck(){var s,r=this,q=r.f,p=r.c,o=B.Z===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.i(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.dS(q)},
aX(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.v(A.aT("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.i(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.f.bj(s,q,p,0)
j.ck()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.f.bj(s,r,n,0)
m=B.a.a8(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.Z===s
p=n+4
k=r.$flags|0
if(s===B.G){k&2&&A.i(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.i(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.ck()
j.e=0
s=j.a
r=j.eb()
if(s.a!=null)A.v(A.Q("add may only be called once."))
s.a=new A.aF(r)},
eb(){var s,r,q,p,o,n,m
if(this.b===$.oz())return J.b9(B.p.gE(this.gcu()))
s=this.gcu()
r=s.byteLength
q=new Uint8Array(r)
p=J.h3(B.f.gE(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.fI.prototype={
b8(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.B(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.fJ(s,r,a,B.G,J.h3(B.f.gE(q)),q,p,8)}}
A.fK.prototype={
dS(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
A.fJ.prototype={
gcu(){return this.y}}
A.fL.prototype={
b8(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.B(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.fs(s,r,q,a,B.G,J.h3(B.f.gE(p)),p,o,16)}}
A.fM.prototype={
b8(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.B(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.ft(s,r,q,a,B.G,J.h3(B.f.gE(p)),p,o,16)}}
A.fN.prototype={
gcu(){return J.lD(B.p.gE(this.y),0,this.gdD())},
dS(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
i=$.oN()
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
A.fs.prototype={
gdD(){return 12}}
A.ft.prototype={
gdD(){return 16}}
A.U.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.i(0,this.a)},
$iq:1}
A.b5.prototype={
b1(){return"ChannelOrder."+this.b}}
A.ds.prototype={
X(){return new A.ds(new Uint16Array(A.B(this.a)))},
gJ(){return B.E},
gk(a){return this.a.length},
gI(){return 1},
gO(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.bD(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gD(){var s,r=this.a
if(!B.w.gH(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.a9
s=s!=null?s:A.ap()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gK(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gT(){return this.gA()/1},
gV(){return this.a.length===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dt.prototype={
X(){return new A.dt(new Float32Array(A.B(this.a)))},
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
s=s[1]}else s=r>3?s[3]:1
return s},
gT(){return this.gA()/1},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.v.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.du.prototype={
X(){return new A.du(new Float64Array(A.B(this.a)))},
gJ(){return B.C},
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
s=s[1]}else s=r>3?s[3]:1
return s},
gT(){return this.gA()/1},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.a4.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dv.prototype={
X(){return new A.dv(new Int16Array(A.B(this.a)))},
gJ(){return B.P},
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
gT(){return this.gA()/32767},
gV(){var s=this.a,r=s.length
if(r===2)if(!B.a5.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dw.prototype={
X(){return new A.dw(new Int32Array(A.B(this.a)))},
gJ(){return B.Q},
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
if(!B.S.gH(s)){if(0>=s.length)return A.a(s,0)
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
if(r===2)if(!B.S.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dx.prototype={
X(){return new A.dx(new Int8Array(A.B(this.a)))},
gJ(){return B.O},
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
if(!B.a6.gH(s)){if(0>=s.length)return A.a(s,0)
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
if(r===2)if(!B.a6.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dy.prototype={
X(){var s=this.b
s===$&&A.S()
return new A.dy(this.a,s)},
gJ(){return B.z},
gI(){return 1},
gO(){return null},
aT(a){var s
if(a<this.a){s=this.b
s===$&&A.S()
s=B.a.aB(s,7-a)&1}else s=0
return s},
eh(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.S()
this.b=b!==0?(s|B.a.ab(1,a))>>>0:(s&~(B.a.ab(1,a)&255))>>>0},
i(a,b){return this.aT(b)},
m(a,b,c){return this.eh(b,c)},
gD(){return this.aT(0)},
gL(){return this.aT(this.a===2?0:1)},
gK(){return this.aT(this.a===2?0:2)},
gA(){return this.aT(this.a===2?1:3)},
gT(){return this.aT(this.a===2?1:3)/1},
gV(){return this.a===2?this.aT(0):A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1,
gk(a){return this.a}}
A.dz.prototype={
X(){return new A.dz(new Uint16Array(A.B(this.a)))},
gJ(){return B.M},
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
if(!B.w.gH(s)){if(0>=s.length)return A.a(s,0)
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
if(r===2)if(!B.w.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dA.prototype={
X(){var s=this.b
s===$&&A.S()
return new A.dA(this.a,s)},
gJ(){return B.A},
gI(){return 3},
gO(){return null},
aU(a){var s
if(a<this.a){s=this.b
s===$&&A.S()
s=B.a.aB(s,6-(a<<1>>>0))&3}else s=0
return s},
ei(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.ap,a)
s=B.ap[a]
r=B.b.t(b)
q=this.b
q===$&&A.S()
this.b=(q&s|B.a.ab(r&3,6-(a<<1>>>0)))>>>0},
i(a,b){return this.aU(b)},
m(a,b,c){return this.ei(b,c)},
gD(){return this.aU(0)},
gL(){return this.aU(this.a===2?0:1)},
gK(){return this.aU(this.a===2?0:2)},
gA(){return this.aU(this.a===2?1:3)},
gT(){return this.aU(this.a===2?1:3)/3},
gV(){return this.a===2?this.aU(0):A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1,
gk(a){return this.a}}
A.dB.prototype={
X(){return new A.dB(new Uint32Array(A.B(this.a)))},
gJ(){return B.N},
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
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dC.prototype={
X(){return new A.dC(this.a,new Uint8Array(A.B(this.b)))},
gJ(){return B.D},
gI(){return 15},
gO(){return null},
aV(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.aB(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.aB(s[1],4-((a&1)<<2))&15}}return s},
eQ(a,b){var s,r,q,p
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
m(a,b,c){return this.eQ(b,c)},
gD(){return this.aV(0)},
gL(){return this.aV(this.a===2?0:1)},
gK(){return this.aV(this.a===2?0:2)},
gA(){return this.aV(this.a===2?1:3)},
gT(){return this.aV(this.a===2?1:3)/15},
gV(){return this.a===2?this.aV(0):A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1,
gk(a){return this.a}}
A.dD.prototype={
X(){return new A.dD(new Uint8Array(A.B(this.a)))},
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
else s=A.a_(this)
return s},
gp(a){return new A.U(this)},
N(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gC(b)
r=A.l(this,A.f(this).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.dE.prototype={
X(){return new A.dE(this.a)},
gJ(){return B.n},
gk(a){return 4},
gI(){return 255},
gO(){return null},
i(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.bg((this.a&B.a.eT(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gD(){return this.i(0,0)},
gL(){return this.i(0,1)},
gK(){return this.i(0,2)},
gA(){return this.i(0,3)},
gT(){return this.gA()/255},
gV(){return A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===q.gk(q)){s=b.gC(b)
r=A.l(q,A.f(q).h("d.E"))
s=s===A.t(r)}return s},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
$iw:1}
A.eP.prototype={
gA(){return 255},
gT(){return 1},
gk(a){return 3}}
A.aq.prototype={
b1(){return"Format."+this.b}}
A.eT.prototype={
bs(a){var s=$.oP()
if(!s.F(a))return"<unknown>"
return s.i(0,a).a},
q(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.K(s,s.r,s.e,A.f(s).h("K<1>")),q=t.S,p=t.r,o=t.N,n=t.b,m="";r.l();){l=r.d
m+=l+"\n"
k=s.i(0,l)
for(l=k.a,l=new A.K(l,l.r,l.e,A.f(l).h("K<1>"));l.l();){j=l.d
i=k.i(0,j)
m=i==null?m+("\t"+e.bs(j)+"\n"):m+("\t"+e.bs(j)+": "+i.q(0)+"\n")}for(l=k.b.a,j=new A.K(l,l.r,l.e,A.f(l).h("K<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.F(h))l.m(0,h,new A.bE(A.D(q,p),new A.bi(A.D(o,n))))
g=l.i(0,h)
for(h=g.a,h=new A.K(h,h.r,h.e,A.f(h).h("K<1>"));h.l();){f=h.d
i=g.i(0,f)
m=i==null?m+("\t"+e.bs(f)+"\n"):m+("\t"+e.bs(f)+": "+i.q(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aK(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.a7(19789)
a8.a7(42)
a8.aR(8)
s=a6.a
if(s.i(0,"ifd0")==null)s.m(0,"ifd0",new A.bE(A.D(t.S,t.r),new A.bi(A.D(t.N,t.b))))
r=s.i(0,"ifd1")
q=a6.b
p=q!=null&&!B.f.gH(q)&&r!=null
if(p){r.m(0,513,A.mH(0))
r.m(0,514,A.mH(q.length))}else if(r!=null){o=r.a
o.aQ(0,513)
o.aQ(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.K(s,s.r,s.e,A.f(s).h("K<1>"));o.l();){m=o.d
if(m!=="ifd0")B.c.v(n,m)}o=t.N
m=t.S
l=A.D(o,m)
for(k=n.length,j=t.r,i=t.b,h=8,g=0;g<n.length;n.length===k||(0,A.a2)(n),++g){f=n[g]
e=s.i(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.F("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.bF(c))}else e.a.aQ(0,34665)
if(d.F("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.bF(c))}else e.a.aQ(0,40965)
if(d.F("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.bF(c))}else e.a.aQ(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.ah(e,e.r,e.e,A.f(e).h("ah<2>"));e.l();){c=e.d
b=c.gaI().a
if(!(b<14))return A.a(B.u,b)
a=B.u[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.K(d,d.r,d.e,A.f(d).h("K<1>")),c=f+".";e.l();){b=e.d
if(!d.F(b))d.m(0,b,new A.bE(A.D(m,j),new A.bi(A.D(o,i))))
a0=d.i(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.ah(a0,a0.r,a0.e,A.f(a0).h("ah<2>"));b.l();){a0=b.d
a2=a0.gaI().a
if(!(a2<14))return A.a(B.u,a2)
a=B.u[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.i(0,513).b5(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.i(0,f)
e=a5.b.a
if(e.F("exif")){d=a5.i(0,34665)
d.toString
c=l.i(0,f+".exif")
c.toString
d.b5(c)}if(e.F("interop")){d=a5.i(0,40965)
d.toString
c=l.i(0,f+".interop")
c.toString
d.b5(c)}if(e.F("gps")){d=a5.i(0,34853)
d.toString
c=l.i(0,f+".gps")
c.toString
d.b5(c)}d=l.i(0,f)
d.toString
a6.dk(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.aR(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.i(0,n[d])
d.toString
a8.aR(d)}a6.dl(a8,a5)
for(d=new A.K(e,e.r,e.e,A.f(e).h("K<1>")),c=f+".";d.l();){b=d.d
if(!e.F(b))e.m(0,b,new A.bE(A.D(m,j),new A.bi(A.D(o,i))))
a0=e.i(0,b)
a0.toString
b=l.i(0,c+b)
b.toString
a6.dk(a8,a0,b+2+12*a0.a.a+4)
a8.aR(0)
a6.dl(a8,a0)}}if(p)a8.dT(q)
a8.b=a7},
dk(a,b,c){var s,r,q,p,o,n,m=b.a
a.a7(m.a)
for(m=new A.K(m,m.r,m.e,A.f(m).h("K<1>"));m.l();){s=m.d
r=b.i(0,s)
r.toString
q=s===273
p=q&&r.gaI()===B.F?B.l:r.gaI()
o=q&&r.gaI()===B.F?1:r.gk(r)
a.a7(s)
a.a7(p.a)
a.aR(o)
s=r.gaI().a
if(!(s<14))return A.a(B.u,s)
n=B.u[s]*r.gk(r)
if(n<=4){r.aK(a)
while(n<4){a.B(0);++n}}else{a.aR(c)
c+=n}}return c},
dl(a,b){var s,r,q
for(s=b.a,s=new A.ah(s,s.r,s.e,A.f(s).h("ah<2>"));s.l();){r=s.d
q=r.gaI().a
if(!(q<14))return A.a(B.u,q)
if(B.u[q]*r.gk(r)>4)r.aK(a)}}}
A.eU.prototype={}
A.bi.prototype={
gH(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.ah(r,r.r,r.e,A.f(r).h("ah<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gH(0)))return!1}return!0},
i(a,b){var s
A.ao(b)
s=this.a
if(!s.F(b))s.m(0,b,new A.bE(A.D(t.S,t.r),new A.bi(A.D(t.N,t.b))))
s=s.i(0,b)
s.toString
return s}}
A.bE.prototype={
i(a,b){var s=this.a.i(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.bG.prototype={
b1(){return"IfdValueType."+this.b}}
A.cQ.prototype={
q(a){return""},
N(a,b){var s=this
if(b==null)return!1
return b instanceof A.cQ&&s.gaI()===b.gaI()&&s.gk(s)===b.gk(b)&&s.gC(s)===b.gC(b)},
gC(a){return 0},
b5(a){}}
A.bF.prototype={
gaI(){return B.l},
gk(a){return this.a.length},
N(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bF){s=this.a
r=b.a
s=s.length===r.length&&A.t(s)===A.t(r)}else s=!1
return s},
gC(a){return A.t(this.a)},
b5(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aK(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.aR(r[s])},
q(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.E(s)
return s}}
A.hj.prototype={}
A.fb.prototype={
b1(){return"JpegChroma."+this.b}}
A.hz.prototype={
dY(a){a=B.a.t(B.a.P(a,1,100))
if(this.Q===a)return
this.eD(a<50?B.b.aY(5000/a):B.a.aY(200-a*2))
this.Q=a},
fc(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gbW()<1||b3.gbO()<1||b3.a==null)A.v(A.mI("Cannot encode an empty image"))
s=A.mX(!0)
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
b2.eZ(s,r==null?b3.e=new A.eT(A.D(t.N,t.b)):r)
b2.eY(s)
r=b3.gbW()
q=b3.gbO()
b2.aO(s,192)
s.a7(17)
s.B(8)
s.a7(q)
s.a7(r)
s.B(3)
s.B(1)
r=b4===B.a1
s.B(r?17:34)
s.B(0)
s.B(2)
s.B(17)
s.B(1)
s.B(3)
s.B(17)
s.B(1)
b2.eX(s)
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
p=b3.gbW()
o=b3.gbO()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.ba(b3,g,h,p,o,n,m,l,B.J)
f=b2.e
f===$&&A.S()
e=b2.r
e===$&&A.S()
k=b2.aA(s,n,r,k,f,e)
e=b2.f
e===$&&A.S()
f=b2.w
f===$&&A.S()
j=b2.aA(s,m,q,j,e,f)
i=b2.aA(s,l,q,i,b2.f,b2.w)}}else{r=t.h4
n=J.hw(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.hw(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.hw(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.ba(b3,g,h,p,o,e,a,a0,B.J)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.ba(b3,a1,h,p,o,a2,a3,a4,B.J)
a5=n[2]
a6=m[2]
a7=l[2]
b2.ba(b3,g,f,p,o,a5,a6,a7,B.J)
a8=n[3]
a9=m[3]
b0=l[3]
b2.ba(b3,a1,f,p,o,a8,a9,b0,B.J)
b2.d_(c,a,a3,a6,a9)
b2.d_(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.S()
a7=b2.r
a7===$&&A.S()
k=b2.aA(s,a8,r,b2.aA(s,a5,r,b2.aA(s,a2,r,b2.aA(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.S()
b0=b2.w
b0===$&&A.S()
j=b2.aA(s,c,q,j,a7,b0)
i=b2.aA(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.aE(s,B.a.ab(1,b1)-1,b1)
b2.aO(s,217)
return J.dk(B.f.gE(s.c),0,s.a)},
ba(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gJ()===B.n){s=a.a
s=(s==null?c:s.gO())==null&&a.gcD()>=3}else s=!1
if(s){s=a.a
this.ec(J.b9(s.gE(s)),a.a.gai(),a.gcD(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aj(m,n,q)
if(q==null)q=new A.d_()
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
ec(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.i(0,0),a2=b4.i(0,1),a3=b4.i(0,2)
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
d_(a,b,c,d,e){var s,r,q,p,o,n,m,l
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
eD(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.aY((B.bq[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.R[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.aY((B.bo[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.R[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.R,i)
f=B.R[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aq[h]
c=B.aq[g]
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
s[m]=o;++p;++q}q*=2}return new A.iK(l,s)},
eE(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
ex(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
eZ(a,b){var s,r
if(b.gH(0))return
s=A.mX(!1)
b.aK(s)
r=J.dk(B.f.gE(s.c),0,s.a)
this.aO(a,225)
a.a7(r.length+8)
a.aR(1165519206)
a.a7(0)
a.dT(r)},
eY(a){var s,r,q
this.aO(a,219)
a.a7(132)
a.B(0)
for(s=this.a,r=0;r<64;++r)a.B(s[r])
a.B(1)
for(s=this.b,q=0;q<64;++q)a.B(s[q])},
eX(a){var s,r,q,p,o,n,m,l
this.aO(a,196)
a.a7(418)
a.B(0)
for(s=0;s<16;){++s
a.B(B.ax[s])}for(r=0;r<=11;++r)a.B(B.X[r])
a.B(16)
for(q=0;q<16;){++q
a.B(B.ao[q])}for(p=0;p<=161;++p)a.B(B.ar[p])
a.B(1)
for(o=0;o<16;){++o
a.B(B.av[o])}for(n=0;n<=11;++n)a.B(B.X[n])
a.B(17)
for(m=0;m<16;){++m
a.B(B.as[m])}for(l=0;l<=161;++l)a.B(B.aw[l])},
aA(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.ex(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.R[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.aE(a,a2.a[0],a2.b[0])
else{n=B.a.gdw(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.aE(a,q[n],a2.b[n])
e.aE(a,A.pq(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.aE(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.u(j,4)
for(h=1;h<=i;++h)e.aE(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.gdw(g<0?-g:g)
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
A.iK.prototype={
gk(a){return this.b}}
A.hp.prototype={
b1(){return"FrameType."+this.b}}
A.dL.prototype={
e4(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.c.v(d===$?e.x=A.b([],t.cd):d,e)
if(a8>4)throw A.e(A.mI("An Image can only have 1-4 channels."))
if(a8===3)a9=B.a0
else if(a8===4)a9=B.a_
else{s=a8===1?B.ai:B.ah
a9=s}if(a8===1)a9=B.ai
else if(a8===2)a9=B.ah
else if(a8===3){if(a9!==B.a0&&a9!==B.ag)a9=B.a0}else if(a8===4)if(a9!==B.ad&&a9!==B.a_&&a9!==B.ae&&a9!==B.af)a9=B.a_
if(b4<0||a5<0)A.v(A.ax("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.eq(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.b9(s.gE(s))
q=J.dk(b,c,null)
if(a1===B.z)b2=B.b.ap(b4*a8/8)
else if(a1===B.A){s=B.b.ap(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.D)s=B.b.ap(s/2)
else{p=B.bz.i(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gai()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.f.ak(r,m,m+n,A.aA(q,l,l+n))
if(a8===3&&a9===B.ag)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
j.sD(j.gK())
j.sK(i)}else{s=a8===4
if(s&&a9===B.ae)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
h=j.gL()
g=j.gK()
j.sD(j.gA())
j.sL(g)
j.sK(h)
j.sA(i)}else if(s&&a9===B.af)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
h=j.gL()
g=j.gK()
j.sD(j.gA())
j.sL(i)
j.sK(h)
j.sA(g)}else if(s&&a9===B.ad)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gD()
h=j.gL()
g=j.gK()
f=j.gA()
j.sD(g)
j.sL(h)
j.sK(i)
j.sA(f)}}},
eq(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.ap(a*d/8)
r=new A.dM(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/8)
r=new A.dM(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.ap(a*(d<<1>>>0)/8)
r=new A.dO(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/4)
r=new A.dO(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.ap(a*1.5):B.b.ap(a/2)
r=new A.dP(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/2)
r=new A.dP(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.dQ(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.dQ(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.dN(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.dN(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.f2(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.f1(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.f_(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.f0(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.eX(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.eY(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.eZ(new Float64Array(a*b*4*d),a,b,d)
break}},
q(a){var s=this
return"Image("+s.gbW()+", "+s.gbO()+", "+s.gJ().b+", "+s.gcD()+")"},
gbW(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gbO(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gJ(){var s=this.a
s=s==null?null:s.gJ()
return s==null?B.n:s},
gp(a){var s=this.a
return s.gp(s)},
gcD(){var s=this.a
s=s==null?null:s.gO()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.ar.prototype={
gO(){return null}}
A.eX.prototype={
gJ(){return B.E},
gE(a){return B.w.gE(this.d)},
gai(){return this.a*this.c*2},
gp(a){return A.mZ(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.ch)||c.d!==this)c=A.mZ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.eY.prototype={
gJ(){return B.B},
gE(a){return B.v.gE(this.d)},
gp(a){return A.n_(this)},
gk(a){return this.d.byteLength},
gai(){return this.a*this.c*4},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.ci)||c.d!==this)c=A.n_(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.eZ.prototype={
gJ(){return B.C},
gE(a){return B.a4.gE(this.d)},
gk(a){return this.d.byteLength},
gp(a){return A.n0(this)},
gai(){return this.a*this.c*8},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cj)||c.d!==this)c=A.n0(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.f_.prototype={
gJ(){return B.P},
gE(a){return B.a5.gE(this.d)},
gp(a){return A.n1(this)},
gk(a){return this.d.byteLength},
gai(){return this.a*this.c*2},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.ck)||c.d!==this)c=A.n1(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.f0.prototype={
gJ(){return B.Q},
gE(a){return B.S.gE(this.d)},
gai(){return this.a*this.c*4},
gp(a){return A.n2(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cl)||c.d!==this)c=A.n2(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.f1.prototype={
gJ(){return B.O},
gE(a){return B.a6.gE(this.d)},
gai(){return this.a*this.c},
gp(a){return A.n3(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cm)||c.d!==this)c=A.n3(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.dM.prototype={
fO(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.lB()
this.d=s},
gJ(){return B.z},
gk(a){var s=this.d
s===$&&A.S()
return s.byteLength},
gI(){var s=this.f
s=s==null?null:s.gI()
return s==null?1:s},
gE(a){var s=this.d
s===$&&A.S()
return B.f.gE(s)},
gp(a){return A.n4(this)},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cn)||c.f!==this)c=A.n4(this)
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
A.dN.prototype={
gJ(){return B.M},
gE(a){return B.w.gE(this.d)},
gI(){var s=this.e
s=s==null?null:s.gI()
return s==null?65535:s},
gai(){return this.a*this.c*2},
gp(a){return A.n5(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.co)||c.d!==this)c=A.n5(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gO(){return this.e}}
A.dO.prototype={
fP(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.lB()
this.d=s},
gJ(){return B.A},
gE(a){var s=this.d
s===$&&A.S()
return B.f.gE(s)},
gp(a){return A.n6(this)},
gk(a){var s=this.d
s===$&&A.S()
return s.byteLength},
gI(){var s=this.f
s=s==null?null:s.gI()
return s==null?3:s},
aj(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cp)||c.f!==this)c=A.n6(this)
c.a=a
c.b=b
s=c.gdz()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.a.u(q,3)
c.d=q&7
return c},
q(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gai(){return this.e},
gO(){return this.f}}
A.f2.prototype={
gJ(){return B.N},
gE(a){return B.p.gE(this.d)},
gai(){return this.a*this.c*4},
gp(a){return A.n7(this)},
gk(a){return this.d.byteLength},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cq)||c.d!==this)c=A.n7(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.dP.prototype={
fQ(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.lB()
this.d=s},
gJ(){return B.D},
gE(a){var s=this.d
s===$&&A.S()
return B.f.gE(s)},
gp(a){return A.n8(this)},
gk(a){var s=this.d
s===$&&A.S()
return s.byteLength},
gI(){var s=this.f
s=s==null?null:s.gI()
return s==null?15:s},
aj(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cr)||c.e!==this)c=A.n8(this)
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
A.dQ.prototype={
gJ(){return B.n},
gE(a){return B.f.gE(this.d)},
gai(){return this.a*this.c},
gp(a){return A.n9(this)},
gk(a){return this.d.byteLength},
gI(){var s=this.e
s=s==null?null:s.gI()
return s==null?255:s},
aj(a,b,c){var s,r
if(c==null||!(c instanceof A.cs)||c.d!==this)c=A.n9(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gO(){return this.e}}
A.ch.prototype={
X(){var s=this
return new A.ch(s.a,s.b,s.c,s.d)},
gJ(){return B.E},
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
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.bD(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gD(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.a9
r=r!=null?r:A.ap()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sD(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.bD(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.a9
s=s!=null?s:A.ap()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.a9
s=s!=null?s:A.ap()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bD(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.bD(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gK(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.a9
s=s!=null?s:A.ap()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.a9
s=s!=null?s:A.ap()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sK(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bD(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.bD(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.a9
s=s!=null?s:A.ap()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.a9
s=s!=null?s:A.ap()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.bD(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.bD(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gT(){return this.gA()/1},
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ch){s=A.l(n,A.f(n).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.H(b)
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
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.ci.prototype={
X(){var s=this
return new A.ci(s.a,s.b,s.c,s.d)},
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ci){s=A.l(n,A.f(n).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.H(b)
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
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cj.prototype={
X(){var s=this
return new A.cj(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 1},
gJ(){return B.C},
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cj){s=A.l(n,A.f(n).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.H(b)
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
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.ck.prototype={
X(){var s=this
return new A.ck(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 32767},
gJ(){return B.P},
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ck){s=A.l(n,A.f(n).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.H(b)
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
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cl.prototype={
X(){var s=this
return new A.cl(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 2147483647},
gJ(){return B.Q},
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cl){s=A.l(n,A.f(n).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.H(b)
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
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cm.prototype={
X(){var s=this
return new A.cm(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 127},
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cm){s=A.l(n,A.f(n).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.H(b)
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
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cn.prototype={
X(){var s=this
return new A.cn(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gI(){var s=this.f.f
s=s==null?null:s.gI()
return s==null?1:s},
gJ(){return B.z},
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
p===$&&A.S()
return q<p.byteLength},
cg(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.S()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.aB(s[q],p)&1},
ac(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.cg(a):0
else s=r.bq(this.cg(0),a)
return s},
bc(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.S()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.P(B.b.t(b),0,1)
if(!(r>=0&&r<8))return A.a(B.au,r)
o=B.au[r]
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
if(q!=null)r=q.br(s.cg(0))
else{q=r.c
if(q===2)r=s.ac(1)
else r=q<4?r.gI():s.ac(3)}return r},
sA(a){this.bc(this.f.c===2?1:3,a)},
gT(){return this.gA()/this.f.gI()},
gV(){return this.f.c===2?this.ac(0):A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cn){s=A.l(p,A.f(p).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.H(b)
if(s.gk(b)!==q)return!1
if(p.ac(0)!==s.i(b,0))return!1
if(q>1){if(p.ac(1)!==s.i(b,1))return!1
if(q>2){if(p.ac(2)!==s.i(b,2))return!1
if(q>3)if(p.ac(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.co.prototype={
X(){var s=this
return new A.co(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gI(){var s=this.d.e
s=s==null?null:s.gI()
return s==null?65535:s},
gJ(){return B.M},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
am(a){var s,r=this.d,q=r.e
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
i(a,b){return this.am(b)},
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
s=q.dW(r[s])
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
s=p.dV(q[s])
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
s=p.dU(q[s])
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.co){s=A.l(p,A.f(p).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.H(b)
if(s.gk(b)!==q)return!1
if(p.am(0)!==s.i(b,0))return!1
if(q>1){if(p.am(1)!==s.i(b,1))return!1
if(q>2){if(p.am(2)!==s.i(b,2))return!1
if(q>3)if(p.am(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cp.prototype={
X(){var s=this
return new A.cp(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gI(){var s=this.f.f
s=s==null?null:s.gI()
return s==null?3:s},
gJ(){return B.A},
gdz(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gdz()
s.d=r&7
s.c=s.e+B.a.u(r,3)}r=s.c
q=q.d
q===$&&A.S()
return r<q.length},
ci(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.S()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aB(s[r],q)&3},
ad(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.ci(a):0
else s=r.bq(this.ci(0),a)
return s},
bd(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.S()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.P(B.b.t(b),0,3)
o=B.a.u(r,1)
if(!(o<4))return A.a(B.an,o)
n=B.an[o]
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
if(q!=null)r=q.br(s.ci(0))
else{q=r.c
if(q===2)r=s.ad(1)
else r=q<4?r.gI():s.ad(3)}return r},
sA(a){this.bd(this.f.c===2?1:3,a)},
gT(){return this.gA()/this.f.gI()},
gV(){return this.f.c===2?this.ad(0):A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cp){s=A.l(p,A.f(p).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.H(b)
if(s.gk(b)!==q)return!1
if(p.ad(0)!==s.i(b,0))return!1
if(q>1){if(p.ad(1)!==s.i(b,1))return!1
if(q>2){if(p.ad(2)!==s.i(b,2))return!1
if(q>3)if(p.ad(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cq.prototype={
X(){var s=this
return new A.cq(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gO(){return null},
gI(){return 4294967295},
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cq){s=A.l(n,A.f(n).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.H(b)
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
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cr.prototype={
X(){var s=this
return new A.cr(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.e.f},
gI(){var s=this.e.f
s=s==null?null:s.gI()
return s==null?15:s},
gJ(){return B.D},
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
o===$&&A.S()
return s<o.length},
cj(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.S()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aB(s[r],q)&15},
ae(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.cj(a):0
else s=r.bq(this.cj(0),a)
return s},
be(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.S()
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
if(q!=null)r=q.br(s.cj(0))
else{q=r.c
if(q===2)r=s.ae(1)
else r=q<4?r.gI():s.ae(3)}return r},
sA(a){this.be(this.e.c===2?1:3,a)},
gT(){return this.gA()/this.e.gI()},
gV(){return this.e.c===2?this.ae(0):A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cr){s=A.l(p,A.f(p).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){q=p.e.c
s=J.H(b)
if(s.gk(b)!==q)return!1
if(p.ae(0)!==s.i(b,0))return!1
if(q>1){if(p.ae(1)!==s.i(b,1))return!1
if(q>2){if(p.ae(2)!==s.i(b,2))return!1
if(q>3)if(p.ae(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.cs.prototype={
X(){var s=this
return new A.cs(s.a,s.b,s.c,s.d)},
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
am(a){var s,r=this.d,q=r.e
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
i(a,b){return this.am(b)},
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
s=q.dW(r[s])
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
s=p.dV(q[s])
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
s=p.dU(q[s])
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
gV(){return this.d.c===2?this.gD():A.a_(this)},
gp(a){return new A.U(this)},
N(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cs){s=A.l(p,A.f(p).h("d.E"))
s=A.t(s)
r=A.l(b,A.f(b).h("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.H(b)
if(s.gk(b)!==q)return!1
if(p.am(0)!==s.i(b,0))return!1
if(q>1){if(p.am(1)!==s.i(b,1))return!1
if(q>2){if(p.am(2)!==s.i(b,2))return!1
if(q>3)if(p.am(3)!==s.i(b,3))return!1}}return!0}return!1},
gC(a){var s=A.l(this,A.f(this).h("d.E"))
return A.t(s)},
ag(a){return A.b3(this,null,a,null)},
$iq:1,
$iw:1,
$ir:1}
A.d_.prototype={
X(){return new A.d_()},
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
return b instanceof A.d_},
gC(a){return 0},
gp(a){return new A.U(this)},
ag(a){return this},
$iq:1,
$iw:1,
$ir:1}
A.hr.prototype={
q(a){return"ImageException: "+this.a}}
A.hM.prototype={
B(a){var s,r=this,q=r.a
if(q===r.c.length)r.d0(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
dT(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.d0(r)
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
d0(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.f.ak(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.y.prototype={
b1(){return"PdfEditReason."+this.b}}
A.dl.prototype={
cv(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.lC(),b0=$.ox(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.e(A.Q("Pattern matching error"))
r=A.bC(b6,0)
q=A.bC(b6,4)
p=A.bC(b6,8)
o=A.bC(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.bC(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.bC(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.bC(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.bC(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.h8(a9)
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
A.h6(b6,k,a2)
A.h6(b6,j,a3)
A.h6(b6,i,a4)
A.h6(b6,h,o)}}}
A.h8.prototype={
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
$S:25}
A.h5.prototype={
$1(a){var s,r,q,p=$.lC(),o=a>>>24,n=p.length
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
A.h7.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:83}
A.eN.prototype={
q(a){return this.b.q(0)},
dN(a,b,c){var s=this,r=s.a.b_(a,b),q=r.a,p=r.b,o=new A.hg(),n=new A.hf()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
bR(a,b){return this.dN(a,b,0)},
fa(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.gj.a(a)
s=e.b
r=A.hc(b)+" RG "+B.b.av(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.a2)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.dN(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.a4(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.c.c0(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.Q("Pattern matching error"))
if(typeof f!=="number")return f.R()
if(typeof h!=="number")return A.I(h)
if(typeof i!=="number")return i.R()
if(typeof g!=="number")return A.I(g)
e.bb(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.a4(o[l],B.c.gaH(o),"l")
s.a+="S\n"}},
f8(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.gj.a(a)
s=this.b
r=A.hc(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.a2)(a),++q){p=a[q]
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
if(!n)throw A.e(A.Q("Pattern matching error"))
if(typeof k!=="number")return k.aa()
p=B.b.av(B.b.P(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.R()
p=m+k*c
A.Z(j)
this.a4(j,p,"m")
if(typeof l!=="number")return A.I(l)
this.a4(j+l,p,"l")
s.a+="S\n"}},
f9(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.e(A.Q("Pattern matching error"))
n=new A.hd(f)
m=new A.he(f)
h.bR(s,q)
h.bR(f.d+f.b,f.c+f.a)
s=h.b
r=A.hc(b)+" rg "+A.hc(A.p9(b))+" RG "+B.b.av(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.a4(A.Z(r),A.Z(q),"m")
q=n.$1(16)
r=m.$1(1)
h.a4(A.Z(q),A.Z(r),g)
h.bb(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.a4(A.Z(r),A.Z(q),g)
h.bb(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.a4(A.Z(q),A.Z(r),g)
r=n.$1(5)
q=m.$1(19)
h.a4(A.Z(r),A.Z(q),g)
q=n.$1(5)
r=m.$1(15)
h.a4(A.Z(q),A.Z(r),g)
r=n.$1(4)
q=m.$1(15)
h.a4(A.Z(r),A.Z(q),g)
h.bb(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.a4(A.Z(q),A.Z(r),g)
h.bb(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.cn,B.co,B.cm],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.a4(A.Z(j),A.Z(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.a4(A.Z(p),A.Z(i),g)}s.a+="S\n"},
bb(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.a4(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.a4(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.a4(c,d,"c")},
a4(a,b,c){var s,r,q
this.c=new A.R(a,b)
s=this.a.b_(a,b)
r=this.b
q=B.b.av(s.a,3)+" "+B.b.av(s.b,3)+" "+c+"\n"
r.a+=q}}
A.hg.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:36}
A.hf.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:36}
A.hd.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:21}
A.he.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:21}
A.lp.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.d)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bp,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.bN(m))B.c.S(l,a.Z(m,new A.lo(o,m),n))
return l},
$S:22}
A.lo.prototype={
$1(a){return A.rb(this.a,a,this.b)},
$S:79}
A.kC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.ba)
s=A.D(h,t.av)
r=new A.kD(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.a2)(h),++p){o=h[p]
n=o.i(0,"page")
n.toString
B.c.v(r.$1(B.b.t(A.aC(n))).a,o)}for(h=this.b.gaF(),q=h.a,n=A.f(h),h=new A.cc(q.gp(q),h.b,n.h("cc<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.o1(l)
if(!q.M(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.el(q,q.r,A.f(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.o1(n==null?q.a(n):n)
r.$1(i.a).c.v(0,i.b)}s.a2(0,new A.kB(a))
return a.az()},
$S:7}
A.kD.prototype={
$1(a){var s,r
this.a.dB(a)
s=this.b
r=s.i(0,a)
if(r==null){r=t.S
r=new A.bT(A.b([],t.e2),A.D(r,t.N),A.bk(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:63}
A.kB.prototype={
$2(a,b){return A.qu(this.a,A.j(a),t.av.a(b))},
$S:61}
A.bT.prototype={}
A.b1.prototype={
gc1(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.lA()
r.d=s
q=s}return q},
gbn(){var s=this.gc1(),r=B.a3.i(0,s)
if(r==null)s=B.ct.M(0,s)?"other":null
else s=r
return s},
gdA(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gc1()!==3&&!s.bM("Cap")},
bM(a){return!J.C(A.cZ(this.a,a,new A.id(this),t.S),0)},
bT(a){return A.cZ(this.a,a,new A.ir(this),t.N)},
b6(a,b){return!J.C(A.cZ(this.a,a,new A.ik(this,b),t.S),0)},
gdH(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gfw(){return A.cY(this.a,new A.ih(this))},
cC(a){var s,r=this.a,q=t.S,p=A.cZ(r,a,new A.ig(this),q)
if(J.C(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.j(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bX()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.j(p)],t.a),t.n)}},
fB(a){var s,r,q=null,p=this.a,o=A.ak(p,16,new A.ii(this),t.H),n=J.H(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.i(o,0)
l=n.i(o,1)
k=n.i(o,2)
j=n.i(o,3)}else s=q
if(!m)throw A.e(A.Q("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bI(s,l,k,j)
r=a.bU(Math.min(A.bz(s),A.bz(k)),Math.max(A.bz(l),A.bz(j)))
if(typeof s!=="number")return s.c_()
if(typeof k!=="number")return A.I(k)
if(typeof l!=="number")return l.c_()
if(typeof j!=="number")return A.I(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
fu(a){var s,r,q,p,o,n,m=A.b([],t.x)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.ak(s,32,new A.ie(this,n,a),o))
return m},
e0(a){var s,r,q,p,o,n,m,l=new A.im(this,a),k=A.b([],t.x)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.a7(n)
if(m!==0)k.push(n)}return k},
ge_(){return A.ak(this.a,12,new A.il(this),t.i)},
fG(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.ak(s,16,new A.ip(this),r)},
bh(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.bM(p))o.b6(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.id.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:0}
A.ir.prototype={
$1(a){var s=this.a
return A.cY(s.a,new A.iq(s,a))},
$S:23}
A.iq.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:5}
A.ik.prototype={
$1(a){var s=this.a
return A.lP(s.a,this.b,new A.ij(s,a),t.S)},
$S:0}
A.ij.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:0}
A.ih.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:5}
A.ig.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:0}
A.ii.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bM(r,a,4)},
$S:6}
A.ie.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bM(f,a,8)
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
if(!f)throw A.e(A.Q("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.c.aS(j)
i=A.b([r,p,n,l],g)
B.c.aS(i)
return this.c.bI(B.c.gaG(j),B.c.gaG(i),B.c.gaH(j),B.c.gaH(i))},
$S:6}
A.im.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.ak(n,m*8,new A.io(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.H(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.bU(s.i(l,q),s.i(l,q+1))
B.c.S(n,A.b([p.a,p.b],o))}return n},
$S:6}
A.io.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bM(r,a,q*2)},
$S:6}
A.il.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.c.gaH(A.bM(q,a,3))
r=A.am("(?:^|\\s)(\\d*\\.?\\d+)\\s+w\\s").cw(r.gfw())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.rJ(s)},
$S:58}
A.ip.prototype={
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
A.k8.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gbn()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.bM("IRT")
r=a.cC("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.bT("Contents")
p=A.am("\\r\\n|\\r")
o=A.aO(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.fB(n)
l=a.fu(n)
n=a.e0(n)
k=e==="drawing"?a.ge_():1
j=a.fG()
i=a.bT("T")
h=A.o3(a.bT("M"))
if(h==null)h=A.o3(a.bT("CreationDate"))
g.c.m(0,q,A.ai(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gdA(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:8}
A.jy.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.hC(new A.ag(r,A.f(r).h("ag<1>")),j),r.S(0,s.a),r=A.el(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.W)
if(!A.fX(l,a,p,new A.jx(s,p)))throw A.e(B.W)}r=s.a
if(r.a!==0)A.rf(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.v(new A.bI("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.di(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.a2)(k),++n)A.qg(l,a,o,k[n])},
$S:4}
A.jx.prototype={
$1(a){var s,r,q,p
if(a.gbn()==null)throw A.e(B.W)
s=this.a.b.i(0,this.b)
if(s!=null){if(!a.gdA())A.v(B.b7)
r=A.am("\\r\\n|\\n")
q=!1
if(a.b6("Contents",A.aO(s,r,"\r")))if(a.b6("M",A.ob(new A.aE(Date.now(),0,!1)))){if(a.bM("RC")){p=B.aE.eo(s,0,s.length)
r=p==null?s:p
r=a.b6("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.aO(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.v(B.b1)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.aS)},
$S:8}
A.jz.prototype={
$1(a){return J.C(t.cv.a(a).i(0,"kind"),"highlight")},
$S:49}
A.kd.prototype={
$1(a){var s,r,q,p=this,o=a.cC(a.gc1()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].v(0,o)}q=a.cC("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].v(0,p.b)}},
$S:8}
A.ke.prototype={
$2(a,b){A.j(a)
return A.j(b)-a},
$S:5}
A.kf.prototype={
$1(a){return a.bh(0)},
$S:8}
A.jm.prototype={
$1(a){return B.a3.i(0,A.j(a))===this.a},
$S:1}
A.jn.prototype={
$0(){return A.v(B.q)},
$S:34}
A.jo.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.a.a8(J.a7(this.c),2)],t.a),t.S)+1},
$S:0}
A.jp.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:0}
A.jq.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:0}
A.jr.prototype={
$2(a,b){A.ao(a)
A.ao(b)
if(b.length!==0&&!this.a.b6(a,b))throw A.e(B.q)},
$S:44}
A.js.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:0}
A.jU.prototype={
$1(a){return this.a.Z(this.b,new A.jW(this.c,t.eV.a(a)),t.o)},
$S:42}
A.jW.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.fX(s,a,o,new A.jV(p,o))},
$S:2}
A.jV.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:8}
A.jS.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gbn()==null||b.gdH())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:37}
A.jT.prototype={
$2(a,b){var s=this.a.i(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gdH())throw A.e(B.q)},
$S:37}
A.k7.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.aW(s==null?""+b:s,null)},
$S:5}
A.k2.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:1}
A.e6.prototype={}
A.iW.prototype={
i(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.aU)
s=q.c
r=s.i(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.az(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
aX(){var s,r,q,p,o,n,m
for(s=this.c,s=new A.ah(s,s.r,s.e,A.f(s).h("ah<2>")),r=t.a,q=t.n;s.l();){p=s.d
o=p.e
if(o!==0){n=p.a
n.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
m=n.b.aQ(0,o)
if(m!=null)n.j("free",A.b([m],r),q)}p.e=0
o=p.a
o.j("FPDF_CloseDocument",A.b([p.b],r),q)
p=p.c
if(p!==0)o.j("free",A.b([p],r),q)}}}
A.jC.prototype={
$1(a){return A.j(a)+1},
$S:0}
A.jD.prototype={
$0(){return 0},
$S:12}
A.jF.prototype={
$2(a,b){var s,r,q,p=this
t.L.a(a)
t.f5.a(b)
s=J.H(a)
if(s.gH(a))return
r=p.b
q=p.c
if(b==null)A.fW(r,a,q)
else A.ad(A.cX(p.d.a),new A.jK(r,a,b,q),t.P)
B.c.S(p.e,s.aP(a,new A.jL(p.a),t.S))},
$S:39}
A.jK.prototype={
$1(a){var s,r,q,p=this,o=p.b
A.fW(p.a,o,a)
p.c.$1(a)
s=A.b([],t.t)
for(r=J.H(o),q=0;q<r.gk(o);++q)s.push(q)
A.fW(a,s,p.d)},
$S:15}
A.jL.prototype={
$1(a){var s
A.j(a)
s=this.a.a.i(0,a)
s.toString
return s},
$S:0}
A.jG.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.f8.a(b)
s=a.aZ(a)
for(r=A.W(s),q=r.c,r=r.h("br<1>"),p=0;p<s.length;p+=20){o=new A.br(s,p,null,r)
o.cN(s,p,null,q)
b.$1(o.fF(0,20).aZ(0))}},
$S:41}
A.jH.prototype={
$1(a){var s,r,q,p,o,n
t.Y.a(a)
s=this.a
r=A.b([],t.t)
for(q=J.as(a),p=q.gp(a),o=this.b;p.l();){n=p.gn()
if(!o.M(0,n))r.push(n)}s.$2(r,null)
this.c.$2(q.b0(a,o.gbH(o)),new A.jJ(s))},
$S:53}
A.jJ.prototype={
$1(a){t.L.a(a)
this.a.$2(a,new A.jI(a))},
$S:14}
A.jI.prototype={
$1(a){return A.nS(a,this.a.length)},
$S:19}
A.jE.prototype={
$1(a){var s,r
t.L.a(a)
s=A.rw(this.a,a)
r=A.W(a)
B.c.S(this.b,new A.an(a,r.h("A(1)").a(new A.jA(s)),r.h("an<1>")))
this.c.$2(s,new A.jB(s))},
$S:14}
A.jA.prototype={
$1(a){return!J.mt(this.a,A.j(a))},
$S:1}
A.jB.prototype={
$1(a){var s,r,q
for(s=this.a,r=J.H(s),q=0;q<r.gk(s);++q)A.oi(a,q)
A.nS(a,r.gk(s))},
$S:19}
A.ky.prototype={
$1(a){var s,r,q=this.a,p=this.b
A.fW(q,p,a)
s=A.nM(a)
if(s===0)return B.a2
for(r=0;r<p.length;++r)A.oi(a,r)
return A.ad(A.cX(q.a),new A.kx(a,p,s,q),t.L)},
$S:35}
A.kx.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.fW(m.a,k,a)
if(A.nM(a)===m.c)return B.a2
l=A.b([],l)
for(k=A.hs(s,0,t.S),s=J.P(k.a),q=k.b,k=new A.aG(s,q,A.f(k).h("aG<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.R(q+o,s.gn()):A.v(A.ay())
n=o.b
if(A.mm(A.eG(a,o.a,0,!1),A.eG(p,n,0,!1)))l.push(n)}return l},
$S:35}
A.k3.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.a7(s.d),s.e],t.a),t.S)},
$S:0}
A.jP.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.md(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)
this.b.v(0,this.c)},
$S:4}
A.k_.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.ak(q,16,new A.jZ(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.a.a5(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.jZ.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:4}
A.k0.prototype={
$1(a){return A.di(this.a.a,a)},
$S:10}
A.kb.prototype={
$1(b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=b0.a,a7=b0.b,a8=t.a,a9=t.S
if(a6.j("FPDF_GetFormType",A.b([a7],a8),a9)===2)throw A.e(B.al)
s=this.a
r=s.a
q=a6.j("FPDF_GetPageCount",A.b([a7],a8),a9)
p=A.D(a9,a9)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.e3,k=A.hs(m,0,l),j=J.P(k.a),i=k.b,k=new A.aG(j,i,A.f(k).h("aG<1>"));k.l();){h=k.c
h=h>=0?new A.R(i+h,j.gn()):A.v(A.ay())
g=h.a
f=h.b
if(f.a===0&&!p.F(f.b))p.m(0,f.b,g)
else B.c.v(n,g)}if(!(m.length===q&&new A.aI(p,p.$ti.h("aI<1,2>")).an(0,new A.k9()))){k=A.b([],o)
for(e=0;e<q;++e)if(!b0.f3(e))k.push(e)
d=A.pk(new A.an(k,t.fT.a(p.gf6()),t.dD),a9)
if(d!=null)throw A.e(A.aQ(B.c6,a5,a5,B.e,a5,d+1))
if(k.length!==0&&a6.j("FPDF_GetSecurityHandlerRevision",A.b([a7],a8),a9)>=0)throw A.e(A.aQ(B.c7,a5,a5,B.e,a5,B.c.gaG(k)+1))
if(k.length!==0)return A.nR(s,m)}c=A.m1(s,m,n,b0,!1)
for(e=q-1,a6=t.n;e>=0;--e)if(!p.F(e))r.j("FPDFPage_Delete",A.b([a7,e],a8),a6)
a6=A.b([],o)
for(e=0;e<q;++e){a7=p.i(0,e)
if(a7!=null)a6.push(a7)}B.c.S(a6,c)
b=!A.f7(a6.length,a9).an(0,new A.ka(a6))&&A.qH(b0)
a=A.o2(b0,a6)
a0=A.lN(n,a9)
for(a6=A.hs(m,0,l),a7=J.P(a6.a),a8=a6.b,a6=new A.aG(a7,a8,A.f(a6).h("aG<1>")),a9=!b;a6.l();){o=a6.c
o=o>=0?new A.R(a8+o,a7.gn()):A.v(A.ay())
a1=o.a
f=o.b
e=f.b
a2=f.c
o=!a0.M(0,a1)
if(o&&!a.M(0,a1)&&B.a.a5(a2,4)===0)continue
a3=s.i(0,f.a)
a4=A.nU(a3,e)
A.m3(b0,a1,a4,a2)
if(!o||!a.M(0,a1)||a9)continue
if(!A.mm(A.eG(b0,a1,a2,!1),A.eG(a3,e,0,!1))){A.rg(s,m,a1,b0)
A.m3(b0,a1,a4,a2)}}return b0.az()},
$S:7}
A.k9.prototype={
$1(a){t.gM.a(a)
return a.a===a.b},
$S:46}
A.ka.prototype={
$1(a){var s
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]===a},
$S:1}
A.k1.prototype={
$1(a){var s=this.a,r=t.cz.a(a).b.index,q=B.j.aL(s,B.j.dL(s," obj",r),r)
return B.j.M(q,"/Parent")&&B.j.M(q,"/Resources")},
$S:47}
A.k6.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.kg.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.jY.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.o2(a,A.m1(o,n,A.f7(n.length,t.S),a,!0))
for(n=A.hs(n,0,t.e3),s=J.P(n.a),r=n.b,n=new A.aG(s,r,A.f(n).h("aG<1>"));n.l();){q=n.c
q=q>=0?new A.R(r+q,s.gn()):A.v(A.ay())
p=q.b
A.m3(a,q.a,A.nU(o.i(0,p.a),p.b),p.c)}return a.az()},
$S:7}
A.dK.prototype={}
A.av.prototype={
fj(a){var s,r,q,p,o,n,m,l,k,j,i,h,g={}
t.H.a(a)
g.a=g.b=null
s=this.c
r=s.a
g.b=s.b
g.a=s.c
q=new A.i_(g,this)
p=new A.i0(g,this)
o=J.H(a)
n=q.$1(o.i(a,0))
m=q.$1(o.i(a,0)+o.i(a,2))
l=p.$1(o.i(a,1))
k=r.length
for(;;){j=p.$1(o.i(a,1)+o.i(a,3))
if(typeof j!=="number")return A.I(j)
if(!(l<j))break
for(j=l*g.b,i=n;i<m;++i){h=(j+i)*4+3
if(!(h>=0&&h<k))return A.a(r,h)
if(r[h]>127)return!0}++l}return!1}}
A.hZ.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.H(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.i(a,0)
p=r.i(a,1)
o=r.i(a,2)}else n=null
if(!q)throw A.e(A.Q("Pattern matching error"))
n.toString
r=B.b.t(A.aC(n))
q=A.b([],t.u)
p.toString
s=J.P(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.aC(m))}s=this.a
o.toString
l=B.b.t(A.aC(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.av(r,q,s[l])},
$S:48}
A.i_.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
r=r[2]
q=this.a.b
return B.a.P(B.b.ah((a-s)/r*q),0,q)},
$S:16}
A.i0.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
r=r[3]
q=this.a.a
return B.a.P(B.b.ah((a-s)/r*q),0,q)},
$S:16}
A.eA.prototype={
gfk(){return""+this.c+":"+this.d},
gbn(){var s=B.k.i(0,this.f)
s.toString
return s},
gfp(){var s=this.f,r=B.k.i(0,s)
r.toString
if(r!=="comboBox"){s=B.k.i(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gbk(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gU(),q.e],t.a),t.S)
q.r!==$&&A.lA()
q.r=r
p=r}return p},
gcB(){return(this.gbk()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gdK(){var s=B.k.i(0,this.f)
s.toString
return s==="text"&&(this.gbk()&4096)!==0},
gcA(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gU(),this.e],t.a),t.S)!==0},
gao(){var s,r=this,q=r.w
if(q===$){s=A.cY(r.a.a,new A.jd(r))
r.w!==$&&A.lA()
r.w=s
q=s}return q},
gfH(){var s=this.f,r=B.k.i(0,s)
r.toString
if(r!=="checkBox"){s=B.k.i(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.cY(this.a.a,new A.jf(this)):""},
gcE(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
for(;;){k=r.e
if(k===0){k=r.e=q.bS(m)
if(k===0)A.v(B.L)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.cY(q,new A.je(i,l)));++l}j=s}else j=B.e
i.x!==$&&A.lA()
h=i.x=j}return h},
gbV(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gcE(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.bS(n)
if(k===0)A.v(B.L)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.k.i(0,s)
r.toString
if(r!=="checkBox"){s=B.k.i(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.cY(o,new A.jg(j))},
gfg(){return A.ak(this.a.a,4,new A.jc(this),t.cD)},
eB(a){return!J.C(A.cZ(this.a.a,a,new A.j7(this),t.S),0)},
gd6(){return A.cZ(this.a.a,"MaxLen",new A.j9(this),t.w)},
eI(){var s,r,q,p=this
if(p.gcB()||(p.gbk()&8388608)!==0)return null
p.cm(B.j.aa("i",5000))
s=p.a
r=s.a
q=A.cY(r,new A.ja(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return q>0&&q<5000?q:null},
c9(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gU(),this.e],t.a),t.S)===0)throw A.e(A.aQ(B.bK,null,this.gao(),B.e,null,null))},
cm(a){var s,r,q=this
q.c9()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gU(),q.b],t.a),t.S)
A.lP(r,a,new A.jb(q),t.o)},
eR(a){var s,r,q,p,o=this
if(o.gcA()===a)return
o.c9()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gU(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gU()],q),p)
if(o.gcA()===a)return
s=o.gbn()==="radioButton"&&!a?B.bM:B.ay
throw A.e(A.aQ(s,null,o.gao(),B.e,null,null))},
ef(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gcE(),h=B.c.bl(i,a)
if(h<0){i=B.k.i(0,k.f)
i.toString
if(i!=="comboBox"||(k.gbk()&262144)===0)throw A.e(A.dH('"'+a+'" is not one of the choices of "'+k.gao()+'".'))
return k.df(a)}k.c9()
if((k.gbk()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.bS(n)
if(l===0)A.v(B.L)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gU(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gU()],r),q)
if(k.gbV()!==a)throw A.e(A.aQ(B.ay,null,k.gao(),B.e,null,null))},
df(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.am("[\u2018\u2019\u201a\u2032]")
l=A.aO(a,l,"'")
s=A.am("[\u201c\u201d\u201e\u2033]")
l=A.aO(l,s,'"')
s=A.am("[\u2010-\u2015\u2212]")
l=A.aO(l,s,"-")
s=A.am("[\xa0\u2000-\u200a\u202f]")
l=A.aO(l,s," ")
s=A.am("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
l=A.aO(l,s,"")
l=A.aO(l,"\u2026","...")
s=A.am(m)
r=o.gdK()?"\r":" "
q=A.aO(l,s,r)
if(o.gbV()===q)return
if(!o.ed(q)){l=o.gfp()?B.bO:B.az
throw A.e(A.aQ(l,n,o.gao(),B.e,n,n))}p=o.gd6()
if(p!=null&&new A.cu(q).gk(0)>p)throw A.e(A.aQ(B.bP,n,o.gao(),B.e,p,n))
o.cm(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gU()],t.a),t.S)
l=o.gbV()
s=A.am(m)
l=A.aO(l,s,"\n")
s=A.am(m)
if(l!==A.aO(q,s,"\n"))throw A.e(A.aQ(B.bQ,n,o.gao(),B.e,n,n))},
ed(a){var s,r,q,p=new A.j6()
if(new A.cu(a).af(0,new A.j1(p)))return!1
s=t.al
r=s.h("an<d.E>")
q=A.hC(new A.an(new A.cu(a),s.h("A(d.E)").a(new A.j2(p)),r),r.h("d.E"))
if(q.a===0)return!0
p=new A.j4(this)
return q.an(0,new A.j3(p.$1(" "),p))}}
A.jd.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jf.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.je.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gU(),s.e,this.b,a,b],t.a),t.S)},
$S:5}
A.jg.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jc.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gU(),r.e,a],t.a),t.S)===0)return null
s=B.c.gcJ(A.bM(p,a,1))
return s>0?s:null},
$S:50}
A.j7.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:0}
A.j9.prototype={
$1(a){var s=this.a
return A.ak(s.a.a,4,new A.j8(s,a),t.w)},
$S:32}
A.j8.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.b.t(B.c.gcJ(A.bM(q,a,1)))
return s>0?s:null},
$S:32}
A.ja.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gU(),s.b,a,b],t.a),t.S)},
$S:5}
A.jb.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gU(),s.b,a],t.a),t.n)},
$S:2}
A.j6.prototype={
$1(a){return a<127},
$S:1}
A.j1.prototype={
$1(a){var s
A.j(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:1}
A.j2.prototype={
$1(a){return!this.a.$1(A.j(a))},
$S:1}
A.j4.prototype={
$1(a){var s,r=this.a
r.cm(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return A.oh(s,new A.j5(r))},
$S:52}
A.j5.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gU(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.j3.prototype={
$1(a){return!A.mm(this.a,this.b.$1(A.fo(A.j(a))))},
$S:1}
A.ku.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.md(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gU()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)}},
$S:2}
A.lu.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.d),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.bN(r))continue
A.ma(a,r,new A.ls(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.C(o[s].i(0,"page"),r))break A
A.ma(a,r,new A.lt(p,a,r,o))}++r}return o},
$S:22}
A.ls.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.m4(s.b,a,q,new A.lr(r,s.d,q,A.di(r,a)))},
$S:2}
A.lr.prototype={
$1(a){var s,r,q,p,o,n=this,m=null,l=A.o4(n.a,a.e),k=J.H(l),j=k.gk(l)===4,i=m,h=m,g=m
if(j){s=k.i(l,0)
i=k.i(l,1)
h=k.i(l,2)
g=k.i(l,3)}else s=m
if(!j)throw A.e(A.Q("Pattern matching error"))
k=a.gao()
j=a.f
r=B.k.i(0,j)
r.toString
q=n.d.bI(s,g,h,i)
p=a.gbV()
o=B.k.i(0,j)
o.toString
if(o!=="checkBox"){j=B.k.i(0,j)
j.toString
j=j==="radioButton"}else j=!0
j=j&&a.gcA()
B.c.v(n.b,A.ai(["id",""+a.c+":"+a.d,"name",k,"kind",r,"page",n.c,"rect",q,"value",p,"isChecked",j,"tickValue",a.gfH(),"options",a.gcE(),"isReadOnly",a.gcB(),"isMultiline",a.gdK(),"fontSize",a.gfg()],t.N,t.X))},
$S:17}
A.lt.prototype={
$1(a){var s=this
A.m4(s.b,a,s.c,new A.lq(s.a,s.d))},
$S:2}
A.lq.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.k.i(0,a.f)
s.toString
if(s==="text"){s=a.gd6()
if(s==null)s=a.eB("T")?null:a.eI()}else s=null
r.m(0,"maxLength",s)
return s},
$S:17}
A.kQ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.a,e=a.b,d=t.a,c=t.S
if(f.j("FPDF_GetFormType",A.b([e],d),c)===2)throw A.e(B.b3)
o=this.a
if(o.length!==0)A.qt(a,o)
a.bK()
s=A.D(c,t.W)
o=t.C
n=A.bk(o)
r=A.bk(o)
for(m=this.b,l=m.length,k=t.e,j=0;j<m.length;m.length===l||(0,A.a2)(m),++j){i=m[j]
h=i.a
if(h<0||h>=f.j("FPDF_GetPageCount",A.b([e],d),c))A.v(A.dH("There is no page "+(h+1)+"."))
g=J.J(s,h)
if(g==null){g=A.b([],k)
J.c1(s,h,g)
h=g}else h=g
B.c.v(h,i)
h=i.c
if(!n.v(0,h))J.cH(r,h)}q=A.D(o,c)
try{for(f=r,f=A.el(f,f.r,A.f(f).c),e=f.$ti.c;f.l();){d=f.d
p=d==null?e.a(d):d
J.c1(q,p,A.t4(a,p))}J.mu(s,new A.kP(a,q))}finally{f=q
new A.b_(f,A.f(f).h("b_<2>")).a2(0,this.c.gf4())}return a.az()},
$S:7}
A.kP.prototype={
$2(a,b){return A.qh(this.a,A.j(a),t.W.a(b),this.b)},
$S:54}
A.jw.prototype={
$1(a){var s=this
A.m4(s.a,a,s.b,new A.jv(s.c,s.d,s.e))},
$S:2}
A.jv.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.i(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gcB())A.v(A.aQ(B.bL,null,a.gao(),B.e,null,null))
q=r.b
p=r.c
r=a.f
o=B.k.i(0,r)
o.toString
if(o!=="checkBox"){o=B.k.i(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.v(A.dH('"'+a.gao()+'" can only be ticked or not.'))
a.eR(p)}else{if(q==null)A.v(A.dH('"'+a.gao()+'" needs text.'))
o=B.k.i(0,r)
o.toString
if(o!=="comboBox"){r=B.k.i(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.ef(q)
else a.df(q)}}catch(n){r=A.b8(n)
if(r instanceof A.z){s=r
if(s.a!==B.az)throw A.e(s.dv(A.b([a.gfk()],t.s)))
this.c.m(0,l,s)}else throw n}m.aQ(0,l)},
$S:17}
A.jh.prototype={
$1(a){return A.di(this.a.a,a)},
$S:10}
A.ji.prototype={
$1(a){return isFinite(A.Z(a))},
$S:55}
A.jj.prototype={
$2$onTop(a,b){var s=this,r=s.a
return r.Z(s.b,new A.jk(t.eo.a(a),s.c,b,r,s.d),t.o)},
$S:56}
A.jk.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=null
for(s=J.P(c.a),r=c.d,q=c.e,p=!c.c,o=c.b,n=r.a;s.l();){m=s.gn()
l=m.b
k=m.c
m=l.length
j=m===4
i=b
h=b
g=b
if(j){if(0>=m)return A.a(l,0)
f=l[0]
if(1>=m)return A.a(l,1)
i=l[1]
if(2>=m)return A.a(l,2)
h=l[2]
if(3>=m)return A.a(l,3)
g=l[3]}else f=b
if(!j)throw A.e(A.Q("Pattern matching error"))
e=o.dP(f,i,h,g)
if(!p||A.nI(n,a,o,l,!1).length!==0)A.rX(r,a,k,e)
else{d=q.i(0,k)
if(d!=null)A.rW(r,a,d,e)
else A.mf(r,a,k,e)}}if(n.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.v(B.y)},
$S:2}
A.jl.prototype={
$0(){var s,r,q,p,o=this,n=A.m2(o.a,o.b),m=A.b([],t.e)
for(s=J.P(o.c),r=o.d,q=o.e;s.l();){p=s.gn()
if(!p.c.gfq()&&!A.nN(r,n,q,p.b))m.push(p)}return m},
$S:87}
A.jM.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(s=J.P(d.a),r=d.r,q=d.b.a,p=d.c,o=d.d,n=d.e,m=t.t,l=d.f;s.l();){k=s.gn()
j=A.b([],m)
for(i=A.nI(q,a,p,k.b,!0),h=i.length,g=0;g<i.length;i.length===h||(0,A.a2)(i),++g){f=i[g]
e=f.b
if(k.fj(e)&&!A.nN(o,n,p,e))j.push(f.a)}if(j.length!==0)B.c.v(l,k)
r.S(0,j)}},
$S:4}
A.kc.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bM(s,a,4)},
$S:6}
A.jN.prototype={
$1(a){return B.b.t(B.b.P(a,0,600))},
$S:16}
A.z.prototype={
dv(a){var s=this
return new A.z(s.a,s.b,s.c,s.d,t.df.a(a),s.f)},
q(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.E(r==null?"":r)}}
A.bn.prototype={}
A.T.prototype={
gU(){var s,r,q,p,o=this,n=o.e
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
o.e=q
if(p)throw A.e(B.L)
n=q}return n},
bK(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.aQ(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
dB(a){if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.dH("There is no page "+(a+1)+"."))},
Z(a,b,c){var s,r,q,p
c.h("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.C(s,0))throw A.e(A.aQ(B.ci,null,null,B.e,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.j(s)],q),t.n)}},
bN(a){return A.ak(this.a,8,new A.hL(this,a),t.y)},
f3(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
cH(a){var s,r,q=this.a,p=this.b,o=q.cI(p,a)
if(o==null)throw A.e(B.V)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.qL(o))throw A.e(B.aO)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.ee(o)
return o},
az(){return this.cH(!1)},
ee(a){var s,r=this,q=null
try{q=A.ad(A.az(r.a,new A.bn(a,r.d)),new A.hK(r),t.w)}catch(s){if(!(A.b8(s) instanceof A.z))throw s}if(J.C(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.e(B.b9)},
aX(){var s,r,q,p,o=this
o.bK()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.hJ.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:0}
A.hL.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:1}
A.hK.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:30}
A.lv.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.b2)
s=A.bM(k,a,4)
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
if(!q)throw A.e(A.Q("Pattern matching error"))
return new A.ce(m,n,o,p,B.a.a5(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:10}
A.l9.prototype={
$1(a){var s="FPDF_GetDocPermissions",r=this.a,q=a.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.la(m,r.j(s,A.b([q],p),o)),k=a.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.a.P(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(g?288:32),d=l.$1(4),c=l.$1(16),b=A.k5(a,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.k5(a,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.ra(r,q)}else r=!1
q=A.rN(a)
p=this.b.a
p=A.qT(p)||A.qI(p)
return A.ai(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsFilling",e,"allowsPrinting",d,"allowsCopying",c,"allowsNewPassword",!b,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:59}
A.la.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:1}
A.b6.prototype={
gfq(){return A.f7(this.b*this.c,t.S).an(0,new A.hQ(this))}}
A.hQ.prototype={
$1(a){var s=this.a.a,r=A.j(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:1}
A.l8.prototype={
$1(a){this.a.a.j("FPDFPage_InsertObject",A.b([this.b,a],t.a),t.n)
return!0},
$S:1}
A.lh.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.Z(0,new A.lg(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.e(B.K)
return s},
$S:30}
A.lg.prototype={
$1(a){A.mf(this.a,a,this.b,B.at)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.v(B.y)},
$S:4}
A.l5.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.l6.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:0}
A.l7.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendObject",A.b([this.b,a],t.a),t.S)!==0},
$S:1}
A.kv.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.a9(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bX()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.R()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.c1(k,r,q[p])
p=i
if(typeof p!=="number")return p.R()
q=h.c
r=i
if(typeof r!=="number")return r.R();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.c1(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.R()
J.c1(k,r+2,B.f.i(h.c,i))
r=i
if(typeof r!=="number")return r.R()
q=h.c
p=i
if(typeof p!=="number")return p.R()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.c1(k,r+3,q[p])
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
if(J.C(s,0))throw A.e(B.aX)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.j(s)],q),p)===0)throw A.e(B.K)}finally{m.j("FPDFBitmap_Destroy",A.b([A.j(s)],q),t.n)}},
$S:4}
A.kw.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.l1.prototype={
$1(a){return A.mh(this.a,this.b,A.j(a))},
$S:1}
A.kY.prototype={
$1(a){return A.md(this.a,a)},
$S:1}
A.kZ.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.fj(m,A.b([l],t.t),new A.kU(m,a,k),j)
q=n.d
p=t.P
a.Z(0,new A.kV(m,q),p)
s=a.Z(0,new A.kW(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.C(r,0))throw A.e(B.aj)
try{k.Z(l,new A.kX(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.j(r)],o),t.n)}},
$S:15}
A.kU.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:0}
A.kV.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.o5(n,a,new A.kT(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.v(B.y)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.aj)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:4}
A.kT.prototype={
$1(a){var s=this.a
return s==null?!A.mh(this.b,this.c,a):!s.M(0,a)},
$S:1}
A.kW.prototype={
$1(a){return A.di(this.a,a)},
$S:10}
A.kX.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.o5(n,a,new A.kR(n,a))
else A.qK(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.fi(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.kS(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.j(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.v(B.y)},
$S:4}
A.kR.prototype={
$1(a){return A.mh(this.a,this.b,a)},
$S:1}
A.kS.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.kO.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.v(B.y)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.v(B.y)},
$S:4}
A.lx.prototype={
$1(a){var s,r
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:1}
A.kM.prototype={
$1(a){var s=this.b
return A.oh(s,new A.kL(s,a,B.a.a5(-this.a,4),this.c))},
$S:29}
A.kL.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gU()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gU(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gU()],n),m)}},
$S:2}
A.kN.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.f.bj(p.a9(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.C(s,0))throw A.e(B.ak)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.j(s)],r),t.n)}return new Uint8Array(A.B(p.a9(a,q)))},
$S:29}
A.kI.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.al)
s=this.a
s.a2(0,new A.kH(a,s,this.b))
return a.az()},
$S:7}
A.kH.prototype={
$2(a,b){var s
A.j(a)
t.H.a(b)
s=this.a
s.dB(a)
if(this.b.a>1&&!s.bN(a))return
s.Z(a,new A.kG(this.c,a,b),t.o)},
$S:26}
A.kG.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.di(c,a5),a0=J.H(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.i(b,0)
a2=a0.i(b,1)
a3=a0.i(b,2)
a4=a0.i(b,3)}else s=e
if(!a1)A.v(A.Q(d))
r=Math.max(A.bz(s),0)
q=Math.max(A.bz(a2),0)
if(typeof s!=="number")return s.R()
if(typeof a3!=="number")return A.I(a3)
p=Math.min(s+a3,a.gdF())
if(typeof a2!=="number")return a2.R()
if(typeof a4!=="number")return A.I(a4)
o=Math.min(a2+a4,a.gdE())
a0=p-r
if(!(a0>=3&&o-q>=3))A.v(A.aQ(B.c9,e,e,B.e,e,this.b+1))
n=a.dP(r,q,a0,o-q)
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
if(!a1)A.v(A.Q(d))
if(typeof j!=="number")return j.R()
if(typeof h!=="number")return A.I(h)
if(typeof l!=="number")return A.I(l)
g=j+h+l
if(typeof i!=="number")return i.R()
if(typeof m!=="number")return A.I(m)
if(typeof k!=="number")return A.I(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.ce.prototype={
b_(a,b){var s,r=this
switch(B.a.a5(r.e,4)){case 0:s=new A.R(r.a+a,r.d-b)
break
case 1:s=new A.R(r.a+b,r.b+a)
break
case 2:s=new A.R(r.c-a,r.b+b)
break
default:s=new A.R(r.c-b,r.d-a)
break}return s},
bU(a,b){var s,r=this
switch(B.a.a5(r.e,4)){case 0:s=new A.R(a-r.a,r.d-b)
break
case 1:s=new A.R(b-r.b,a-r.a)
break
case 2:s=new A.R(r.c-a,b-r.b)
break
default:s=new A.R(r.d-b,r.c-a)
break}return s},
gdF(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gdE(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bI(a,b,c,d){var s=this.bU(a,b),r=s.a,q=s.b,p=this.bU(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
dP(a,b,c,d){var s=b+d,r=this.b_(a,s),q=r.a,p=r.b,o=this.b_(a+c,s),n=this.b_(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.ly.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.k5(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.e(B.aY)
s=n.b
if(s!=null&&A.k5(a,l.j(m,A.b([k],j),i))){r=n.c.b
r.toString
q=n.a
q.a=r
p=l.j(m,A.b([k],j),i)
o=p&3388
if(l.j("FPDF_GetSecurityHandlerRevision",A.b([k],j),i)<3){o&=60
if((p&32)!==0)o|=256
if((p&8)!==0)o|=1024
if((p&4)!==0)o|=2048}l=o|4294963904
q.b=(l&2147483647)-((l&2147483648)>>>0)
q=q.a
q.toString
if(q===s)A.v(B.bg)
l=$.mq()
if(!l.b.test(q)||B.T.a1(q).length>127)A.v(B.aP)}return n.d.cI(k,!0)},
$S:62}
A.iN.prototype={
fE(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.eK(),g=i.aD(h.i(0,"Root")),f=i.aD(h.i(0,"Info")),e=i.aD(h.i(0,"ID"))
if(g.length===0||e.length===0)A.aB()
s=t.S
r=A.D(s,s)
s=i.c
s.v(0,new Uint8Array(A.B(new A.ae("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.K(q,q.r,q.e,A.f(q).h("K<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.f_(p,g===A.E(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.ag(r,r.$ti.h("ag<1>")).gaH(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bq(p)
for(k=0;k<m;++k){o=r.i(0,k)
p=o==null?"0000000000 65535 f\r\n":B.j.cF(A.E(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.j.fd(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.v(0,new Uint8Array(A.B(new A.ae(l.q(0)))))
return s.bp()},
eK(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.eb(l,k<100?0:k-100,m)
l=A.am("startxref\\s+(\\d+)\\s+%%EOF\\s*$").cw(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.aB()
n.f=A.aW(s,m)
if(n.a_()!=="xref")A.aB()
for(r=n.a_(),l=n.d;r!=="trailer";r=n.a_()){q=A.aW(r,m)
for(k=q+A.aW(n.a_(),m),p=q;p<k;++p){o=A.aW(n.a_(),m)
n.a_()
if(n.a_()==="n")l.m(0,p,o)}}return n.c6()},
f_(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.c.bh(d)
s=e.d.i(0,a)
s.toString
e.f=s
s=""+a
if(e.a_()!==s)A.aB()
if(e.a_()!=="0")A.aB()
if(e.a_()!=="obj")A.aB()
e.aC()
r=e.f
q=e.gcb()
p=q?e.c6():B.bu
if(!q)e.cn()
o=e.f
n=e.a_()==="stream"
m=e.aD(p.i(0,"Type"))
l=e.aD(p.i(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.F("U")){if(p.F("EFF")&&e.aD(p.i(0,"EFF"))!==e.aD(p.i(0,"StmF")))A.nz()
return!1}k=new A.iQ(e,r)
if(b&&e.b!=null&&!p.F("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.v(0,new Uint8Array(A.B(new A.ae(s+" 0 obj\r\n"))))
e.cZ(r,o)
d.v(0,new Uint8Array(A.B(new A.ae("\r\nendobj\r\n"))))
return!0}if(B.j.M(l,"/Crypt"))A.nz()
j=e.f+2
i=p.i(0,"Length")
if(i==null)A.aB()
h=A.aA(e.a,j,j+e.eW(i))
g=h.length
e.f=j+g
if(e.a_()!=="endstream")A.aB()
if(m==="/Metadata"&&l.length===0&&!B.f.gH(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.dM(h)
h=f==null?h:f
B.c.v(d,new A.cD(i.a,i.b,new Uint8Array(A.B(new A.ae(""+h.length)))))
B.c.bt(d,new A.iR())
d=e.c
d.v(0,new Uint8Array(A.B(new A.ae(s+" 0 obj\r\n"))))
e.cZ(r,o)
d.v(0,new Uint8Array(A.B(new A.ae("stream\r\n"))))
d.v(0,h)
d.v(0,new Uint8Array(A.B(new A.ae("\r\nendstream\r\nendobj\r\n"))))
return!0},
cZ(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.a2)(s),++n,o=l){m=s[n]
l=m.b
q.v(0,A.aA(p,o,m.a))
q.v(0,m.c)}q.v(0,A.aA(p,o,b))},
eW(a){var s,r,q,p,o=this,n=o.aD(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.aW(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.i(0,A.aW(r,null))
o.f=q==null?A.aB():q
if(0>=m)return A.a(n,0)
if(o.a_()!==r)A.aB()
if(o.a_()!=="0")A.aB()
if(o.a_()!=="obj")A.aB()
p=A.aW(o.a_(),null)
o.f=s
return p},
aD(a){return a==null?"":A.eb(this.a,a.a,a.b)},
c6(){var s,r,q,p,o,n,m,l=this,k=A.D(t.N,t.k)
l.aC()
if(!l.gcb())A.aB()
l.f+=2
l.aC()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.aB()
o=B.j.b9(l.a_(),1)
l.aC()
n=l.f
l.cn()
k.m(0,o,new A.R(n,l.f))
l.aC()}l.f=q+2
m=k.i(0,"Contents")
if(m!=null)s=k.F("ByteRange")||B.cw.M(0,l.aD(k.i(0,"Type")))
else s=!1
if(s)B.c.fD(l.e,new A.iO(m))
return k},
cn(){var s,r,q,p,o,n,m,l,k,j=this
j.aC()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gcb()
else n=!0
if(n){m=o?j.eG():j.eC()
s=j.b
l=s==null?null:s.dM(m)
if(l!=null){s=j.f
q=o?A.q2(l):new Uint8Array(A.B(new A.ae(A.eH(l))))
B.c.v(j.e,new A.cD(r,s,q))}}else if(p===60)j.c6()
else if(p===91){++j.f
j.aC()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.cn()
j.aC()}j.f=r+1}else{if(j.a_().length===0)A.aB()
if(p<48||p>57)return
k=j.f
if(j.a_()!=="0"||j.a_()!=="R")j.f=k}},
eC(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.aW(A.fo(s),16)
if(l==null)l=r
else{B.c.v(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.c.v(p,l<<4>>>0)
return new Uint8Array(A.B(p))},
eG(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.ev(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.c.v(l,10)}else B.c.v(l,o)}m.f=s+1
return new Uint8Array(A.B(l))},
ev(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.iP()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.fo(p)){case"n":s=10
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
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.cu.M(0,p)))break
p=++o.f}return A.eb(r,s,o.f)},
aC(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gcb(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.iQ.prototype={
$1(a){var s=this.b+2
return B.c.dJ(this.a.e,0,new A.cD(s,s,new Uint8Array(A.B(new A.ae(a)))))},
$S:31}
A.iR.prototype={
$2(a,b){var s=t.eC
return B.a.aq(s.a(a).a,s.a(b).a)},
$S:75}
A.iO.prototype={
$1(a){return t.eC.a(a).a===this.a.a},
$S:65}
A.iP.prototype={
$1(a){return a>=48&&a<56},
$S:1}
A.fh.prototype={}
A.hP.prototype={
$1(a){var s=this.b
B.f.b4(this.a.a9(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.h("0(c)")}}
A.hO.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.oV(B.f.gE(new Uint8Array(A.B(this.c.a9(a,q)))),0,B.a.a8(q,2))
r=B.w.bl(s,0)
return A.eb(s,0,r<0?s.length:r)},
$S:23}
A.ed.prototype={
j(a,b,c){var s,r,q,p,o
A.oe(c,t.n,"T","_call")
t.bj.a(b)
s=A.da(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.a2)(b),++p)r.push(b[p])
o=A.nL(s[a].apply(s,r))
return c.a(o==null?null:A.j(o))},
bB(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(A.Q("Out of memory"))
return s},
a9(a,b){return A.mW(t.e9.a(A.da(this.a.memory).buffer),a,b)},
bS(a){var s,r=this,q=r.bB(512),p=r.a9(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
cI(a,b){var s,r,q,p,o=this,n=$.dj(),m=new A.d4(n)
n=new A.ia(o,m)
q=o.a
if(typeof n=="function")A.v(A.ax("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.qr,n)
p[$.h1()]=n
s=A.j(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.C(A.fj(o,A.b([1,s],t.t),new A.i9(o,a,r),t.S),0)?m.bp():null
return n}finally{q.removeFunction(s)}},
f5(a){return this.j("FPDF_CloseXObject",A.b([A.j(a)],t.a),t.n)},
fv(a,b,c){var s,r,q=this,p=new A.i8(q,b),o=q.a
if(typeof p=="function")A.v(A.ax("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.qs,p)
r[$.h1()]=p
s=A.j(o.addFunction(r,"iiiii"))
try{p=A.fj(q,A.b([c,s,0],t.t),new A.i7(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.ia.prototype={
$3(a,b,c){A.j(a)
this.b.v(0,this.a.a9(A.j(b),A.j(c)))
return 1},
$S:66}
A.i9.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:0}
A.i8.prototype={
$4(a,b,c,d){var s
A.j(a)
A.j(b)
A.j(c)
A.j(d)
s=this.a
B.f.b4(s.a9(c,d),0,s.a9(this.b+b,d))
return 1},
$S:25}
A.i7.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:0}
A.lj.prototype={
$1(a){return this.a.v(0,B.r.a1(a))},
$S:31}
A.li.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.c.v(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.v(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:67}
A.lz.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.aV)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.lS(a.cH(!0))
return new A.R(r,s>=0?A.lS(a.az()):null)},
$S:68}
A.ks.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.Z(0,new A.kr(this.b,o,a),t.P)
return A.lS(a.az())},
$S:69}
A.kr.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.ah(s,s.r,s.e,A.f(s).h("ah<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.cg(r,m.b,new A.kq(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.v(B.y)},
$S:4}
A.kq.prototype={
$1(a){return this.a.fv(this.b,a,this.c.b.length)},
$S:0}
A.kt.prototype={
$2(a,b){var s,r
A.j(a)
A.j(b)
s=this.a.bu(b)
r=A.mQ(this.c.i(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.aW(0,b,r,s)},
$S:70}
A.km.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.ak(s,24,new A.kn(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.ak(s,8,new A.ko(s,a),t.bv)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.Q(c))
if(l!==1000003||e.b.M(0,k))return
b=J.H(o)
s=b.gk(o)===4
j=d
i=d
h=d
if(s){g=b.i(o,0)
j=b.i(o,1)
i=b.i(o,2)
h=b.i(o,3)}else g=d
if(!s)throw A.e(A.Q(c))
b=e.c
f=b.i(0,k)
if(f==null)f=new A.d8(0,0)
if(typeof g!=="number")return g.aa()
if(typeof j!=="number")return j.aa()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.aa()
if(typeof h!=="number")return h.aa()
b.m(0,k,new A.d8(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:26}
A.kn.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bM(f,a,4)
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
if(!q)A.v(A.Q(g))
f=J.H(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.i(r,0)
l=f.i(r,1)
k=f.i(r,2)
j=f.i(r,3)}else i=h
if(!q)A.v(A.Q(g))
if(typeof m!=="number")return m.aa()
if(typeof i!=="number")return A.I(i)
if(typeof p!=="number")return p.aa()
if(typeof k!=="number")return A.I(k)
if(typeof l!=="number")return A.I(l)
if(typeof j!=="number")return A.I(j)
if(typeof o!=="number")return o.aa()
if(typeof n!=="number")return n.aa()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:6}
A.ko.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.oW(B.f.gE(new Uint8Array(A.B(s.a9(a,8)))))},
$S:71}
A.kl.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.Z(k,new A.kk(o,n,m),l)},
$S:15}
A.kk.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:4}
A.jX.prototype={
$1(a){var s,r=this.b.i(0,A.ao(a))
if(r instanceof A.a6)r=this.a.i(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.F("FunctionType")
else s=!0
return s},
$S:72}
A.iS.prototype={
cc(a){var s,r=this.c.i(0,"Filter")
if(r instanceof A.a6)r=this.a.i(0,r.a)
s=J.bZ(r)
if(!s.N(r,a))s=t.j.b(r)&&s.M(r,a)
else s=!0
return s},
dq(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bu(a2),a4=t.N,a5=t.X,a6=A.D(a4,a5)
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
m=A.mT([a2],s)
a1.dG(a6,m)
l=m.bo(0,B.a8)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.B(new A.ae("/P Do")))
s=A.D(s,t._)
g=new A.cP(s)
r=t.K
g.cp(0,l,A.ai(["Type","/Catalog","Pages",new A.a6(k)],a4,r))
g.cp(0,k,A.ai(["Type","/Pages","Count","1","Kids",A.b([new A.a6(j)],t.fz)],a4,r))
g.cp(0,j,A.ai(["Type","/Page","Parent",new A.a6(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.a6(i),"Resources",A.ai(["XObject",A.ai(["P",new A.a6(a2)],a4,t.gr)],a4,t.dS)],a4,r))
g.aW(0,i,A.ai(["Length",""+h.length],a4,a4),h)
for(r=A.el(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.i(0,d)
c.toString
b=a1.i(0,d)
b.toString
s.m(0,d,A.b([A.aA(n,c,b)],e))}}g.aW(0,a2,a6,a3)
return g.aK(A.ai(["Root",new A.a6(l)],a4,a5))},
e3(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.D(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.et(k,c)}}
A.iT.prototype={
$1(a){var s=this.b.i(0,a)
return s instanceof A.a6?this.a.i(0,s.a):s},
$S:73}
A.iU.prototype={
$1(a){var s=A.fn(A.E(this.a.$1(a)),null)
return s==null?0:s},
$S:74}
A.jR.prototype={
$1(a){return a.Z(0,new A.jQ(this.a,this.b,this.c),t.C)},
$S:20}
A.jQ.prototype={
$1(a){return A.nO(this.a,a,this.b,this.c)},
$S:18}
A.kj.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.Z(0,new A.ki(a,s.b,r,s.c,s.d),t.C)},
$S:20}
A.ki.prototype={
$1(a){var s=this
A.mf(s.a,a,s.b,B.at)
return A.nO(s.c,a,s.d,s.e)},
$S:18}
A.jO.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=m.c,i=t.a,h=l.j("FPDFBitmap_CreateEx",A.b([k,j,4,a,k*4],i),t.S)
if(J.C(h,0))throw A.e(B.ak)
try{l.j("FPDF_RenderPageBitmap",A.b([A.j(h),m.d,0,0,k,j,0,0],i),t.n)}finally{l.j("FPDFBitmap_Destroy",A.b([A.j(h)],i),t.n)}i=m.e
s=new Uint8Array(A.B(l.a9(a,i)))
for(l=s.length,r=s.$flags|0,q=0;q<i;q+=4){if(!(q<l))return A.a(s,q)
p=s[q]
o=q+2
if(!(o<l))return A.a(s,o)
n=s[o]
r&2&&A.i(s)
s[q]=n
s[o]=p}return new A.b6(s,k,j)},
$S:18}
A.kp.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:1}
A.hT.prototype={
dM(a){var s,r,q=a.length,p=16-B.a.a5(q,16),o=A.fp(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.f.b4(r,0,o)
B.f.b4(r,16,a)
B.f.bj(r,q,s,p)
this.a.cv(r)
return r}}
A.hU.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.T.a1(a)
r=A.fp(8)
q=A.fp(8)
p=A.l(A.nn(s,r,b),t.S)
B.c.S(p,r)
B.c.S(p,q)
o=new Uint8Array(A.B(p))
p=A.lG(A.nn(s,q,b))
return new A.R(o,A.nm(new A.dl(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.a2)},
$S:77}
A.hV.prototype={
$2(a,b){return A.j(a)+A.j(b)},
$S:5}
A.a6.prototype={}
A.aS.prototype={
e5(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.H.bi(A.aA(j,i<64?0:i-64,k)),g=A.aW(B.c.gaG(B.j.dZ(B.j.dR(B.j.b9(h,B.j.ft(h,"startxref")+9)),A.am("\\s"))),k),f=new A.bU(j,g)
f.W()
for(s=f.W(),j=l.b;s!=="trailer";s=f.W()){r=A.aW(s,k)
q=A.aW(f.W(),k)
for(p=0;p<q;++p){o=A.aW(f.W(),k)
f.W()
if(f.W()==="n")j.m(0,r+p,o)}}i=t.I
i=i.a(i.a(f.aJ()))
l.d!==$&&A.lB()
l.d=i
i=A.f(j).h("aI<1,2>")
n=A.l(new A.aI(j,i),i.h("d.E"))
B.c.bt(n,new A.hX())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
i(a,b){return this.b.F(b)?this.d8(b).aJ():null},
bu(a){var s,r,q=this.d8(a)
q.aJ()
q.W()
s=q.b
r=this.c.i(0,a)
r.toString
return A.aA(this.a,s+2,r-21)},
dG(a,b){var s,r,q,p,o,n,m,l,k
t.cJ.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.a6){n=m.a
if(b.M(0,n))continue
if(p.F(n)){l=p.i(0,n)
l.toString
l=new A.bU(o,l)
l.W()
l.W()
l.W()
k=l.aJ()}else k=null
if(q.b(k)&&B.c.M(B.bs,k.i(0,"Type")))continue
b.v(0,n)
s.push(k)}else if(q.b(m))B.c.S(s,m.gaw())
else if(r.b(m))B.c.S(s,m)}},
d8(a){var s=this.b.i(0,a)
s.toString
s=new A.bU(this.a,s)
s.W()
s.W()
s.W()
return s}}
A.hX.prototype={
$2(a,b){var s=t.gM
return B.a.aq(s.a(a).b,s.a(b).b)},
$S:78}
A.cP.prototype={
aW(a,b,c,d){var s=t.h,r=A.b([B.r.a1(""+b+" 0 obj\r\n"),B.r.a1(A.kA(c))],s)
if(d!=null)B.c.S(r,A.b([B.r.a1("stream\r\n"),d,B.r.a1("\r\nendstream")],s))
r.push(B.r.a1("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
cp(a,b,c){return this.aW(0,b,c,null)},
aK(a){var s,r,q,p,o,n,m,l,k,j
t.I.a(a)
s=new A.ef(A.b([],t.h))
s.v(0,B.r.a1("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.f(r).h("ag<1>")
p=A.l(new A.ag(r,q),q.h("d.E"))
B.c.aS(p)
o=new A.bq("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.j.cF(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.i(0,p[n])
q.toString
B.c.a2(q,s.gf1(s))}j=s.gk(0)
r=A.mQ(a,t.N,t.X)
r.m(0,"Size",""+(B.c.gaH(p)+1))
r="trailer\r\n"+A.kA(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.v(0,B.r.a1(o.q(0)))
return s.bp()}}
A.lk.prototype={
$1(a){return A.mk(a,this.a)},
$S:27}
A.ll.prototype={
$1(a){return A.mk(a,this.a)},
$S:27}
A.lw.prototype={
$2(a,b){return new A.L(A.ao(a),A.ml(b,this.a),t.b6)},
$S:80}
A.bU.prototype={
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
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.q4(o)}else o=!1
if(!o)break;++r
n.b=r}return B.H.bi(A.aA(q,s,r))},
aJ(){var s,r,q,p,o,n,m,l,k=this,j=A.fo(k.by()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.D(t.N,t.X)
while(k.by()!==62)q.m(0,B.j.b9(k.W(),1),k.aJ())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.by()!==93)p.push(k.aJ());++k.b
return p}if(i){o=k.b
s=k.a
r=B.f.dI(s,62,o)+1
k.b=r
return B.H.bi(A.aA(s,o,r))}if("("===j)return k.eV()
n=k.W()
m=A.fn(n,null)
l=k.b
if(m==null)return n
if(k.W()==="0"&&k.W()==="R")return new A.a6(m)
k.b=l
return n},
eV(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.H.bi(A.aA(o,p,s))}}
A.le.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.og(A.da(a).data)
k.toString
s=t.cv.a(k)
r=J.J(s,"id")
try{k=J.J(s,"method")
k.toString
A.ao(k)
m=J.J(s,"request")
m.toString
q=A.t8(this.a,k,t.f.a(m))
p=J.J(q,"value")
k=t.O
o=t.p.b(p)?A.b([A.da(p.buffer)],k):A.b([],k)
v.G.postMessage(A.mi(A.ai(["id",r,"answer",q],t.N,t.X)),t.a6.a(o))}catch(l){n=A.b8(l)
v.G.postMessage(A.mi(A.ai(["id",r,"crash",A.E(n)],t.N,t.X)),A.b([],t.O))}},
$S:81};(function aliases(){var s=J.bJ.prototype
s.e2=s.q
s=A.x.prototype
s.cL=s.a6
s=A.d.prototype
s.e1=s.b0})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_0,p=hunkHelpers._instance_1u,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff
s(J,"qR","pn",82)
r(A.ef.prototype,"gf1","v",14)
q(A,"r4","pC",12)
r(A.bb.prototype,"gbH","M",9)
r(A.bh.prototype,"gbH","M",9)
p(A.aR.prototype,"gf6","F",9)
o(A,"rz","pR",11)
o(A,"rA","pS",11)
o(A,"rB","pT",11)
q(A,"od","rq",3)
r(A.aU.prototype,"gbH","M",9)
o(A,"of","pU",0)
n(A,"t3",2,null,["$1$2","$2"],["op",function(a,b){return A.op(a,b,t.q)}],84,0)
o(A,"rD","nV",85)
p(A.ed.prototype,"gf4","f5",2)
o(A,"or","m7",64)
o(A,"t9","kA",57)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.m,null)
q(A.m,[A.lK,J.f6,A.e8,J.c2,A.d4,A.ef,A.d,A.dq,A.G,A.at,A.V,A.x,A.hY,A.cb,A.cc,A.cw,A.dJ,A.e9,A.dG,A.aG,A.au,A.bR,A.aL,A.cL,A.bv,A.bo,A.i3,A.hH,A.dI,A.ev,A.hB,A.K,A.ah,A.dU,A.cS,A.eo,A.fB,A.fv,A.fQ,A.iw,A.fV,A.b0,A.fG,A.fS,A.iX,A.fC,A.cE,A.aP,A.fE,A.cx,A.ab,A.fD,A.fO,A.ib,A.ek,A.fH,A.cA,A.en,A.a4,A.eK,A.dr,A.hq,A.j_,A.aE,A.ix,A.fg,A.ea,A.iy,A.hn,A.L,A.a5,A.fR,A.i1,A.fq,A.bq,A.hG,A.iL,A.eS,A.aF,A.dF,A.U,A.bi,A.eU,A.bE,A.cQ,A.hj,A.iK,A.hr,A.hM,A.dl,A.eN,A.bT,A.b1,A.e6,A.iW,A.dK,A.av,A.eA,A.z,A.bn,A.T,A.b6,A.ce,A.iN,A.fh,A.iS,A.hT,A.a6,A.aS,A.cP,A.bU])
q(J.f6,[J.f9,J.dS,J.dT,J.cT,J.cU,J.c9,J.bH])
q(J.dT,[J.bJ,J.F,A.bK,A.e1])
q(J.bJ,[J.fk,J.bQ,J.bj])
r(J.f8,A.e8)
r(J.hy,J.F)
q(J.c9,[J.dR,J.fa])
q(A.d,[A.bS,A.u,A.bl,A.an,A.be,A.bp,A.c8,A.cz,A.fA,A.fP,A.bV,A.cu,A.ds,A.dt,A.du,A.dv,A.dw,A.dx,A.dy,A.dz,A.dA,A.dB,A.dC,A.dD,A.dE,A.dL,A.ar,A.ch,A.ci,A.cj,A.ck,A.cl,A.cm,A.cn,A.co,A.cp,A.cq,A.cr,A.cs,A.d_])
q(A.bS,[A.c3,A.eB])
r(A.eh,A.c3)
r(A.eg,A.eB)
r(A.ba,A.eg)
q(A.G,[A.c4,A.aR,A.ej])
q(A.at,[A.eM,A.ha,A.f5,A.eL,A.fw,A.l2,A.l4,A.it,A.is,A.jt,A.iH,A.iJ,A.hD,A.lc,A.lm,A.ln,A.kJ,A.h8,A.h5,A.hd,A.he,A.lp,A.lo,A.kC,A.kD,A.id,A.ir,A.ik,A.ij,A.ig,A.ii,A.ie,A.im,A.io,A.il,A.ip,A.k8,A.jy,A.jx,A.jz,A.kd,A.kf,A.jm,A.jo,A.jp,A.jq,A.js,A.jU,A.jW,A.jV,A.k2,A.jC,A.jK,A.jL,A.jH,A.jJ,A.jI,A.jE,A.jA,A.jB,A.ky,A.kx,A.k3,A.jP,A.k_,A.jZ,A.k0,A.kb,A.k9,A.ka,A.k1,A.k6,A.kg,A.jY,A.hZ,A.i_,A.i0,A.jc,A.j7,A.j9,A.j8,A.jb,A.j6,A.j1,A.j2,A.j4,A.j5,A.j3,A.ku,A.lu,A.ls,A.lr,A.lt,A.lq,A.kQ,A.jw,A.jv,A.jh,A.ji,A.jj,A.jk,A.jM,A.kc,A.jN,A.hJ,A.hL,A.hK,A.lv,A.l9,A.la,A.hQ,A.l8,A.lh,A.lg,A.l5,A.l6,A.l7,A.kv,A.kw,A.l1,A.kY,A.kZ,A.kU,A.kV,A.kT,A.kW,A.kX,A.kR,A.kS,A.kO,A.lx,A.kM,A.kL,A.kN,A.kI,A.kG,A.ly,A.iQ,A.iO,A.iP,A.hP,A.hO,A.ia,A.i9,A.i8,A.i7,A.lj,A.li,A.lz,A.ks,A.kr,A.kq,A.kn,A.ko,A.kl,A.kk,A.jX,A.iT,A.iU,A.jR,A.jQ,A.kj,A.ki,A.jO,A.kp,A.hU,A.lk,A.ll,A.le])
q(A.eM,[A.hb,A.hh,A.hA,A.l3,A.ju,A.kz,A.iI,A.hE,A.hg,A.hf,A.kB,A.iq,A.ih,A.ke,A.jr,A.jS,A.jT,A.k7,A.jF,A.jG,A.jd,A.jf,A.je,A.jg,A.ja,A.kP,A.kH,A.iR,A.kt,A.km,A.hV,A.hX,A.lw])
q(A.V,[A.bI,A.bt,A.fc,A.fy,A.fr,A.fF,A.eI,A.aX,A.ec,A.fx,A.cv,A.eO])
r(A.d3,A.x)
r(A.ae,A.d3)
q(A.u,[A.a3,A.bd,A.ag,A.b_,A.aI,A.cy,A.em])
q(A.a3,[A.br,A.bm,A.ei])
r(A.c5,A.bl)
r(A.cO,A.bp)
r(A.cN,A.c8)
q(A.aL,[A.bw,A.d7])
q(A.bw,[A.R,A.et,A.cC,A.d8])
r(A.cD,A.d7)
q(A.cL,[A.aZ,A.bg])
q(A.bo,[A.cM,A.eu])
q(A.cM,[A.bb,A.bh])
r(A.cR,A.f5)
q(A.eL,[A.hR,A.iu,A.iv,A.iY,A.iz,A.iD,A.iC,A.iB,A.iA,A.iG,A.iF,A.iE,A.ic,A.kh,A.eQ,A.h7,A.jn,A.jD,A.jl])
r(A.e5,A.bt)
q(A.fw,[A.fu,A.cK])
r(A.ca,A.aR)
r(A.cW,A.bK)
q(A.e1,[A.dW,A.aj])
q(A.aj,[A.ep,A.er])
r(A.eq,A.ep)
r(A.bL,A.eq)
r(A.es,A.er)
r(A.aJ,A.es)
q(A.bL,[A.dX,A.dY])
q(A.aJ,[A.dZ,A.e_,A.e0,A.e2,A.e3,A.e4,A.cd])
r(A.d9,A.fF)
r(A.ee,A.fE)
r(A.d6,A.ej)
r(A.aU,A.eu)
q(A.a4,[A.fU,A.fT,A.eW,A.fz,A.c7])
r(A.eR,A.dr)
r(A.fd,A.eR)
r(A.ff,A.fU)
r(A.fe,A.fT)
q(A.aX,[A.d0,A.f3])
r(A.eV,A.eK)
q(A.c7,[A.fI,A.fL,A.fM])
q(A.eV,[A.fK,A.fN])
r(A.fJ,A.fK)
q(A.fN,[A.fs,A.ft])
q(A.ix,[A.b5,A.aq,A.bG,A.fb,A.hp,A.y])
r(A.eP,A.dE)
r(A.eT,A.bi)
r(A.bF,A.cQ)
r(A.hz,A.hj)
q(A.ar,[A.eX,A.eY,A.eZ,A.f_,A.f0,A.f1,A.dM,A.dN,A.dO,A.f2,A.dP,A.dQ])
r(A.ed,A.fh)
s(A.d3,A.bR)
s(A.eB,A.x)
s(A.ep,A.x)
s(A.eq,A.au)
s(A.er,A.x)
s(A.es,A.au)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",o:"double",n:"num",p:"String",A:"bool",a5:"Null",k:"List",m:"Object",M:"Map",X:"JSObject"},mangledNames:{},types:["c(c)","A(c)","~(c)","~()","a5(c)","c(c,c)","k<o>(c)","O(T)","~(b1)","A(m?)","ce(c)","~(~())","c()","~(@)","~(k<c>)","a5(T)","c(o)","~(eA)","b6(c)","~(T)","b6(T)","o(o)","k<M<p,m?>>(T)","p(c)","a5()","c(c,c,c,c)","~(c,k<o>)","A(@)","a5(@)","O(c)","c(T)","~(p)","c?(c)","m?(m?)","0&()","k<c>(T)","o(o?,o)","~(c,b1)","a5(m,bP)","~(k<c>,~(T)?)","@(p)","~(d<c>,~(k<c>))","~(~(c,b1))","~(m?,m?)","~(p,p)","~(c,@)","A(L<c,c>)","A(ct)","av(m?)","A(M<m?,m?>)","o?(c)","a5(@,bP)","O(p)","~(d<c>)","~(c,k<av>)","A(o)","~(d<av>{onTop!A})","p(m?)","o(c)","M<p,m?>(T)","@(@)","~(c,bT)","O?(T)","bT(c)","d<M<p,m?>>(m?)","A(+(c,c,O))","c(c,c,c)","~(p[O?])","+(aS,aS?)(T)","aS(T)","~(c,c)","d2(c)","A(p)","m?(p)","c(p)","c(+(c,c,O),+(c,c,O))","a5(~())","+(O,O)(p[k<c>])","c(L<c,c>,L<c,c>)","k<M<p,m?>>(c)","L<p,m?>(@,@)","~(X)","c(@,@)","O()","0^(0^,0^)<n>","A(k<o>)","@(@,p)","k<av>()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.R&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.et&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.cC&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.d8&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.qd(v.typeUniverse,JSON.parse('{"bj":"bJ","fk":"bJ","bQ":"bJ","tm":"bK","f9":{"A":[],"N":[]},"dS":{"a5":[],"N":[]},"dT":{"X":[]},"bJ":{"X":[]},"F":{"k":["1"],"u":["1"],"X":[],"d":["1"],"af":["1"]},"f8":{"e8":[]},"hy":{"F":["1"],"k":["1"],"u":["1"],"X":[],"d":["1"],"af":["1"]},"c2":{"q":["1"]},"c9":{"o":[],"n":[],"aY":["n"]},"dR":{"o":[],"c":[],"n":[],"aY":["n"],"N":[]},"fa":{"o":[],"n":[],"aY":["n"],"N":[]},"bH":{"p":[],"aY":["p"],"hN":[],"af":["@"],"N":[]},"d4":{"lI":[]},"ef":{"lI":[]},"bS":{"d":["2"]},"dq":{"q":["2"]},"c3":{"bS":["1","2"],"d":["2"],"d.E":"2"},"eh":{"c3":["1","2"],"bS":["1","2"],"u":["2"],"d":["2"],"d.E":"2"},"eg":{"x":["2"],"k":["2"],"bS":["1","2"],"u":["2"],"d":["2"]},"ba":{"eg":["1","2"],"x":["2"],"k":["2"],"bS":["1","2"],"u":["2"],"d":["2"],"x.E":"2","d.E":"2"},"c4":{"G":["3","4"],"M":["3","4"],"G.K":"3","G.V":"4"},"bI":{"V":[]},"ae":{"x":["c"],"bR":["c"],"k":["c"],"u":["c"],"d":["c"],"x.E":"c","bR.E":"c"},"u":{"d":["1"]},"a3":{"u":["1"],"d":["1"]},"br":{"a3":["1"],"u":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"cb":{"q":["1"]},"bl":{"d":["2"],"d.E":"2"},"c5":{"bl":["1","2"],"u":["2"],"d":["2"],"d.E":"2"},"cc":{"q":["2"]},"bm":{"a3":["2"],"u":["2"],"d":["2"],"d.E":"2","a3.E":"2"},"an":{"d":["1"],"d.E":"1"},"cw":{"q":["1"]},"be":{"d":["2"],"d.E":"2"},"dJ":{"q":["2"]},"bp":{"d":["1"],"d.E":"1"},"cO":{"bp":["1"],"u":["1"],"d":["1"],"d.E":"1"},"e9":{"q":["1"]},"bd":{"u":["1"],"d":["1"],"d.E":"1"},"dG":{"q":["1"]},"c8":{"d":["+(c,1)"],"d.E":"+(c,1)"},"cN":{"c8":["1"],"u":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"aG":{"q":["+(c,1)"]},"d3":{"x":["1"],"bR":["1"],"k":["1"],"u":["1"],"d":["1"]},"R":{"bw":[],"aL":[]},"et":{"bw":[],"aL":[]},"cC":{"bw":[],"aL":[]},"d8":{"bw":[],"aL":[]},"cD":{"d7":[],"aL":[]},"cL":{"M":["1","2"]},"aZ":{"cL":["1","2"],"M":["1","2"]},"cz":{"d":["1"],"d.E":"1"},"bv":{"q":["1"]},"bg":{"cL":["1","2"],"M":["1","2"]},"cM":{"bo":["1"],"bO":["1"],"u":["1"],"d":["1"]},"bb":{"cM":["1"],"bo":["1"],"bO":["1"],"u":["1"],"d":["1"]},"bh":{"cM":["1"],"bo":["1"],"bO":["1"],"u":["1"],"d":["1"]},"f5":{"at":[],"bf":[]},"cR":{"at":[],"bf":[]},"e5":{"bt":[],"V":[]},"fc":{"V":[]},"fy":{"V":[]},"ev":{"bP":[]},"at":{"bf":[]},"eL":{"at":[],"bf":[]},"eM":{"at":[],"bf":[]},"fw":{"at":[],"bf":[]},"fu":{"at":[],"bf":[]},"cK":{"at":[],"bf":[]},"fr":{"V":[]},"aR":{"G":["1","2"],"lM":["1","2"],"M":["1","2"],"G.K":"1","G.V":"2"},"ag":{"u":["1"],"d":["1"],"d.E":"1"},"K":{"q":["1"]},"b_":{"u":["1"],"d":["1"],"d.E":"1"},"ah":{"q":["1"]},"aI":{"u":["L<1,2>"],"d":["L<1,2>"],"d.E":"L<1,2>"},"dU":{"q":["L<1,2>"]},"ca":{"aR":["1","2"],"G":["1","2"],"lM":["1","2"],"M":["1","2"],"G.K":"1","G.V":"2"},"bw":{"aL":[]},"d7":{"aL":[]},"cS":{"pK":[],"hN":[]},"eo":{"ct":[],"cV":[]},"fA":{"d":["ct"],"d.E":"ct"},"fB":{"q":["ct"]},"fv":{"cV":[]},"fP":{"d":["cV"],"d.E":"cV"},"fQ":{"q":["cV"]},"cW":{"bK":[],"X":[],"dn":[],"N":[]},"bK":{"X":[],"dn":[],"N":[]},"e1":{"X":[]},"fV":{"dn":[]},"dW":{"lH":[],"X":[],"N":[]},"aj":{"aH":["1"],"X":[],"af":["1"]},"bL":{"x":["o"],"aj":["o"],"k":["o"],"aH":["o"],"u":["o"],"X":[],"af":["o"],"d":["o"],"au":["o"]},"aJ":{"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"]},"dX":{"bL":[],"hl":[],"x":["o"],"aj":["o"],"k":["o"],"aH":["o"],"u":["o"],"X":[],"af":["o"],"d":["o"],"au":["o"],"N":[],"x.E":"o"},"dY":{"bL":[],"hm":[],"x":["o"],"aj":["o"],"k":["o"],"aH":["o"],"u":["o"],"X":[],"af":["o"],"d":["o"],"au":["o"],"N":[],"x.E":"o"},"dZ":{"aJ":[],"ht":[],"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"],"N":[],"x.E":"c"},"e_":{"aJ":[],"hu":[],"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"],"N":[],"x.E":"c"},"e0":{"aJ":[],"hv":[],"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"],"N":[],"x.E":"c"},"e2":{"aJ":[],"i5":[],"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"],"N":[],"x.E":"c"},"e3":{"aJ":[],"d2":[],"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"],"N":[],"x.E":"c"},"e4":{"aJ":[],"i6":[],"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"],"N":[],"x.E":"c"},"cd":{"aJ":[],"O":[],"x":["c"],"aj":["c"],"k":["c"],"aH":["c"],"u":["c"],"X":[],"af":["c"],"d":["c"],"au":["c"],"N":[],"x.E":"c"},"fF":{"V":[]},"d9":{"bt":[],"V":[]},"cE":{"q":["1"]},"bV":{"d":["1"],"d.E":"1"},"aP":{"V":[]},"ee":{"fE":["1"]},"ab":{"c6":["1"]},"ej":{"G":["1","2"],"M":["1","2"]},"d6":{"ej":["1","2"],"G":["1","2"],"M":["1","2"],"G.K":"1","G.V":"2"},"cy":{"u":["1"],"d":["1"],"d.E":"1"},"ek":{"q":["1"]},"aU":{"bo":["1"],"mR":["1"],"bO":["1"],"u":["1"],"d":["1"]},"cA":{"q":["1"]},"x":{"k":["1"],"u":["1"],"d":["1"]},"G":{"M":["1","2"]},"em":{"u":["2"],"d":["2"],"d.E":"2"},"en":{"q":["2"]},"bo":{"bO":["1"],"u":["1"],"d":["1"]},"eu":{"bo":["1"],"bO":["1"],"u":["1"],"d":["1"]},"fU":{"a4":["p","k<c>"]},"fT":{"a4":["k<c>","p"]},"eK":{"b7":["k<c>"]},"eR":{"dr":["p","k<c>"]},"eW":{"a4":["p","p"],"a4.T":"p"},"fd":{"dr":["p","k<c>"]},"ff":{"a4":["p","k<c>"],"a4.T":"k<c>"},"fe":{"a4":["k<c>","p"],"a4.T":"p"},"fz":{"a4":["p","k<c>"],"a4.T":"k<c>"},"aE":{"aY":["aE"]},"o":{"n":[],"aY":["n"]},"c":{"n":[],"aY":["n"]},"k":{"u":["1"],"d":["1"]},"n":{"aY":["n"]},"ct":{"cV":[]},"bO":{"u":["1"],"d":["1"]},"p":{"aY":["p"],"hN":[]},"eI":{"V":[]},"bt":{"V":[]},"aX":{"V":[]},"d0":{"V":[]},"f3":{"V":[]},"ec":{"V":[]},"fx":{"V":[]},"cv":{"V":[]},"eO":{"V":[]},"fg":{"V":[]},"ea":{"V":[]},"ei":{"a3":["1"],"u":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"fR":{"bP":[]},"cu":{"d":["c"],"d.E":"c"},"fq":{"q":["c"]},"hv":{"k":["c"],"u":["c"],"d":["c"]},"O":{"k":["c"],"u":["c"],"d":["c"]},"i6":{"k":["c"],"u":["c"],"d":["c"]},"ht":{"k":["c"],"u":["c"],"d":["c"]},"i5":{"k":["c"],"u":["c"],"d":["c"]},"hu":{"k":["c"],"u":["c"],"d":["c"]},"d2":{"k":["c"],"u":["c"],"d":["c"]},"hl":{"k":["o"],"u":["o"],"d":["o"]},"hm":{"k":["o"],"u":["o"],"d":["o"]},"dF":{"b7":["aF"]},"c7":{"a4":["k<c>","aF"]},"eV":{"b7":["k<c>"]},"fI":{"c7":[],"a4":["k<c>","aF"],"a4.T":"aF"},"fK":{"b7":["k<c>"]},"fJ":{"b7":["k<c>"]},"fL":{"c7":[],"a4":["k<c>","aF"],"a4.T":"aF"},"fM":{"c7":[],"a4":["k<c>","aF"],"a4.T":"aF"},"fN":{"b7":["k<c>"]},"fs":{"b7":["k<c>"]},"ft":{"b7":["k<c>"]},"U":{"q":["n"]},"ds":{"w":[],"d":["n"],"d.E":"n"},"dt":{"w":[],"d":["n"],"d.E":"n"},"du":{"w":[],"d":["n"],"d.E":"n"},"dv":{"w":[],"d":["n"],"d.E":"n"},"dw":{"w":[],"d":["n"],"d.E":"n"},"dx":{"w":[],"d":["n"],"d.E":"n"},"dy":{"w":[],"d":["n"],"d.E":"n"},"dz":{"w":[],"d":["n"],"d.E":"n"},"dA":{"w":[],"d":["n"],"d.E":"n"},"dB":{"w":[],"d":["n"],"d.E":"n"},"dC":{"w":[],"d":["n"],"d.E":"n"},"dD":{"w":[],"d":["n"],"d.E":"n"},"dE":{"w":[],"d":["n"],"d.E":"n"},"eP":{"w":[],"d":["n"],"d.E":"n"},"eT":{"bi":[]},"bF":{"cQ":[]},"dL":{"d":["r"],"d.E":"r"},"ar":{"d":["r"]},"eX":{"ar":[],"d":["r"],"d.E":"r"},"eY":{"ar":[],"d":["r"],"d.E":"r"},"eZ":{"ar":[],"d":["r"],"d.E":"r"},"f_":{"ar":[],"d":["r"],"d.E":"r"},"f0":{"ar":[],"d":["r"],"d.E":"r"},"f1":{"ar":[],"d":["r"],"d.E":"r"},"dM":{"ar":[],"d":["r"],"d.E":"r"},"dN":{"ar":[],"d":["r"],"d.E":"r"},"dO":{"ar":[],"d":["r"],"d.E":"r"},"f2":{"ar":[],"d":["r"],"d.E":"r"},"dP":{"ar":[],"d":["r"],"d.E":"r"},"dQ":{"ar":[],"d":["r"],"d.E":"r"},"ch":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"ci":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cj":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"ck":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cl":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cm":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cn":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"co":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cp":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cq":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cr":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"cs":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"d_":{"r":[],"w":[],"d":["n"],"q":["r"],"d.E":"n"},"ed":{"fh":[]},"r":{"w":[],"q":["r"],"d":["n"]}}'))
A.qc(v.typeUniverse,JSON.parse('{"d3":1,"eB":2,"aj":1,"eu":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aN
return{v:s("aP"),dI:s("dn"),fd:s("lH"),G:s("w"),e8:s("aY<@>"),B:s("bb<p>"),dy:s("aE"),U:s("u<@>"),dJ:s("z"),Q:s("V"),hh:s("dK"),h4:s("hl"),gN:s("hm"),Z:s("bf"),D:s("bg<aq,c>"),gu:s("bg<c,p>"),eh:s("bh<c>"),b:s("bE"),r:s("cQ"),dQ:s("ht"),an:s("hu"),cu:s("hv"),bp:s("d<M<p,m?>>"),eo:s("d<av>"),bM:s("d<o>"),hf:s("d<@>"),Y:s("d<c>"),b1:s("F<dK>"),cd:s("F<dL>"),O:s("F<X>"),x:s("F<k<o>>"),d:s("F<M<p,m?>>"),e2:s("F<M<m?,m?>>"),fr:s("F<e6>"),aO:s("F<bn>"),h0:s("F<b6>"),au:s("F<+(c,k<o>)>"),bT:s("F<+(c,c,O)>"),fz:s("F<a6>"),eK:s("F<bO<c>>"),e:s("F<av>"),s:s("F<p>"),h:s("F<O>"),u:s("F<o>"),gn:s("F<@>"),t:s("F<c>"),a6:s("F<m?>"),bN:s("F<c?>"),a:s("F<n>"),aP:s("af<@>"),T:s("dS"),m:s("X"),cj:s("bj"),aU:s("aH<@>"),gj:s("k<k<o>>"),J:s("k<M<p,m?>>"),W:s("k<av>"),df:s("k<p>"),_:s("k<O>"),H:s("k<o>"),j:s("k<@>"),L:s("k<c>"),bj:s("k<n>"),gM:s("L<c,c>"),b6:s("L<p,m?>"),dS:s("M<p,a6>"),f:s("M<@,@>"),bS:s("M<c,c>"),I:s("M<p,m?>"),cv:s("M<m?,m?>"),e9:s("cW"),d4:s("bL"),eB:s("aJ"),bm:s("cd"),P:s("a5"),K:s("m"),eI:s("T"),e3:s("e6"),R:s("ce"),C:s("b6"),gT:s("tp"),bQ:s("+()"),eb:s("+dictionary,jpeg(M<p,m?>,O)"),dw:s("+(aS,aS?)"),fY:s("+height,width(o,o)"),k:s("+(c,c)"),ei:s("+(m?,m?)"),eC:s("+(c,c,O)"),gr:s("a6"),cz:s("ct"),al:s("cu"),eg:s("aS"),cJ:s("bO<c>"),E:s("b7<aF>"),l:s("bP"),ac:s("av"),N:s("p"),dm:s("N"),bV:s("bt"),h7:s("i5"),bv:s("d2"),go:s("i6"),p:s("O"),ak:s("bQ"),dD:s("an<c>"),c:s("ab<@>"),hg:s("d6<m?,m?>"),av:s("bT"),ea:s("bV<M<p,m?>>"),y:s("A"),bO:s("A(m)"),fT:s("A(c)"),i:s("o"),z:s("@"),fO:s("@()"),A:s("@(m)"),V:s("@(m,bP)"),S:s("c"),eH:s("c6<a5>?"),bX:s("X?"),X:s("m?"),dk:s("p?"),aD:s("O?"),F:s("cx<@,@>?"),g:s("fH?"),fQ:s("A?"),cD:s("o?"),w:s("c?"),n:s("n?"),f5:s("~(T)?"),q:s("n"),o:s("~"),M:s("~()"),f8:s("~(k<c>)"),eV:s("~(c,b1)"),as:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bi=J.f6.prototype
B.c=J.F.prototype
B.a=J.dR.prototype
B.b=J.c9.prototype
B.j=J.bH.prototype
B.bj=J.bj.prototype
B.bk=J.dT.prototype
B.bA=A.dW.prototype
B.v=A.dX.prototype
B.a4=A.dY.prototype
B.a5=A.dZ.prototype
B.S=A.e_.prototype
B.a6=A.e0.prototype
B.w=A.e2.prototype
B.p=A.e3.prototype
B.f=A.cd.prototype
B.aB=J.fk.prototype
B.a7=J.bQ.prototype
B.a8=new A.cR(A.t3(),A.aN("cR<c>"))
B.a9=new A.dG(A.aN("dG<0&>"))
B.G=new A.eS()
B.Z=new A.eS()
B.cJ=new A.hq()
B.aE=new A.eW()
B.aa=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aF=function() {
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
B.aK=function(getTagFallback) {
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
B.aG=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aJ=function(hooks) {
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
B.aI=function(hooks) {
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
B.aH=function(hooks) {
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
B.ab=function(hooks) { return hooks; }

B.H=new A.fd()
B.r=new A.ff()
B.aL=new A.fg()
B.x=new A.hY()
B.T=new A.fz()
B.I=new A.ib()
B.ac=new A.fI()
B.aM=new A.fL()
B.aN=new A.fM()
B.U=new A.fR()
B.a_=new A.b5(0,"rgba")
B.ad=new A.b5(1,"bgra")
B.ae=new A.b5(2,"abgr")
B.af=new A.b5(3,"argb")
B.a0=new A.b5(4,"rgb")
B.ag=new A.b5(5,"bgr")
B.ah=new A.b5(6,"grayAlpha")
B.ai=new A.b5(7,"red")
B.J=new A.eP(4294967295)
B.c2=new A.y(34,"commentNotAdded")
B.e=s([],t.s)
B.q=new A.z(B.c2,null,null,null,B.e,null)
B.bF=new A.y(10,"formUnchangeable")
B.aO=new A.z(B.bF,null,null,null,B.e,null)
B.bS=new A.y(24,"pictureNotAdded")
B.K=new A.z(B.bS,null,null,null,B.e,null)
B.cc=new A.y(44,"limitsWouldGetLost")
B.aP=new A.z(B.cc,null,null,null,B.e,null)
B.bE=new A.y(1,"emptyFile")
B.aQ=new A.z(B.bE,null,null,null,B.e,null)
B.c8=new A.y(40,"orderFailed")
B.aR=new A.z(B.c8,null,null,null,B.e,null)
B.bZ=new A.y(30,"commentLocked")
B.aS=new A.z(B.bZ,null,null,null,B.e,null)
B.c1=new A.y(33,"commentNotRemoved")
B.aT=new A.z(B.c1,null,null,null,B.e,null)
B.t=new A.y(0,"unexpected")
B.aU=new A.z(B.t,null,null,null,B.e,"A chosen page has no file.")
B.bV=new A.y(27,"formNotCopied")
B.aj=new A.z(B.bV,null,null,null,B.e,null)
B.ca=new A.y(42,"formPicturesFixed")
B.aV=new A.z(B.ca,null,null,null,B.e,null)
B.cg=new A.y(48,"passwordTooLong")
B.aW=new A.z(B.cg,null,null,null,B.e,null)
B.bT=new A.y(25,"pictureTooLarge")
B.aX=new A.z(B.bT,null,null,null,B.e,null)
B.cb=new A.y(43,"limits")
B.aY=new A.z(B.cb,null,null,null,B.e,null)
B.bG=new A.y(11,"noMemory")
B.ak=new A.z(B.bG,null,null,null,B.e,null)
B.ck=new A.y(8,"notWritten")
B.V=new A.z(B.ck,null,null,null,B.e,null)
B.cf=new A.y(47,"passwordLetters")
B.aZ=new A.z(B.cf,null,null,null,B.e,null)
B.b_=new A.z(B.t,null,null,null,B.e,"The comment has no place on the page.")
B.b0=new A.z(B.t,null,null,null,B.e,"The comment has no size on the page.")
B.c0=new A.y(32,"commentTextFailed")
B.b1=new A.z(B.c0,null,null,null,B.e,null)
B.cj=new A.y(7,"pageWithoutSize")
B.b2=new A.z(B.cj,null,null,null,B.e,null)
B.c5=new A.y(37,"formPagesFixed")
B.al=new A.z(B.c5,null,null,null,B.e,null)
B.bI=new A.y(13,"formNotFillable")
B.b3=new A.z(B.bI,null,null,null,B.e,null)
B.b4=new A.z(B.t,null,null,null,B.e,"A field to fill in is not in this PDF.")
B.ce=new A.y(46,"passwordMissing")
B.b5=new A.z(B.ce,null,null,null,B.e,null)
B.bU=new A.y(26,"pageUnchangeable")
B.y=new A.z(B.bU,null,null,null,B.e,null)
B.bJ=new A.y(14,"noFields")
B.b6=new A.z(B.bJ,null,null,null,B.e,null)
B.am=new A.z(B.t,null,null,null,B.e,"The picture is not valid.")
B.c_=new A.y(31,"commentTextLocked")
B.b7=new A.z(B.c_,null,null,null,B.e,null)
B.b8=new A.z(B.t,null,null,null,B.e,"The picture has no size on the page.")
B.cl=new A.y(9,"unusualLock")
B.b9=new A.z(B.cl,null,null,null,B.e,null)
B.bW=new A.y(28,"noCommentsInForm")
B.ba=new A.z(B.bW,null,null,null,B.e,null)
B.c4=new A.y(36,"pageNotCopied")
B.bb=new A.z(B.c4,null,null,null,B.e,null)
B.bX=new A.y(29,"commentMissing")
B.W=new A.z(B.bX,null,null,null,B.e,null)
B.aA=new A.y(4,"unknownProtection")
B.bc=new A.z(B.aA,null,null,null,B.e,null)
B.c3=new A.y(35,"noPages")
B.bd=new A.z(B.c3,null,null,null,B.e,null)
B.be=new A.z(B.t,null,null,null,B.e,"Could not make a new PDF.")
B.bf=new A.z(B.t,null,null,null,B.e,"The page size is not valid.")
B.cd=new A.y(45,"isOwnerPassword")
B.bg=new A.z(B.cd,null,null,null,B.e,null)
B.bH=new A.y(12,"formNotOpened")
B.L=new A.z(B.bH,null,null,null,B.e,null)
B.z=new A.aq(0,"uint1")
B.A=new A.aq(1,"uint2")
B.B=new A.aq(10,"float32")
B.C=new A.aq(11,"float64")
B.D=new A.aq(2,"uint4")
B.n=new A.aq(3,"uint8")
B.M=new A.aq(4,"uint16")
B.N=new A.aq(5,"uint32")
B.O=new A.aq(6,"int8")
B.P=new A.aq(7,"int16")
B.Q=new A.aq(8,"int32")
B.E=new A.aq(9,"float16")
B.bh=new A.hp(2,"sequence")
B.d=new A.bG(0,"none")
B.i=new A.bG(2,"ascii")
B.h=new A.bG(3,"short")
B.l=new A.bG(4,"long")
B.o=new A.bG(5,"rational")
B.F=new A.bG(7,"undefined")
B.a1=new A.fb(0,"yuv444")
B.bl=new A.fb(1,"yuv420")
B.bm=new A.fe(!1)
B.bn=s([16,8,0],t.t)
B.an=s([252,243,207,63],t.t)
B.ao=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.ap=s([63,207,243,252],t.t)
B.bo=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.X=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.bp=s([8,16],t.t)
B.aq=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.ar=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.u=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.R=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.as=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.m=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.at=s([1,0,0,1,0,0],t.u)
B.au=s([254,253,251,247,239,223,191,127],t.t)
B.av=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.aw=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.bq=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.br=s([],t.d)
B.a2=s([],t.t)
B.bs=s(["/Page","/Pages"],t.s)
B.bt=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.ax=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.k=new A.bg([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.gu)
B.a3=new A.bg([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.gu)
B.Y={}
B.bu=new A.aZ(B.Y,[],A.aN("aZ<p,+(c,c)>"))
B.bv=new A.aZ(B.Y,[],A.aN("aZ<c,+dictionary,jpeg(M<p,m?>,O)>"))
B.bw=new A.aZ(B.Y,[],A.aN("aZ<c,+height,width(o,o)>"))
B.bC={high:0,medium:1,low:2}
B.cr=new A.cC(200,85)
B.cq=new A.cC(150,75)
B.cp=new A.cC(100,60)
B.bx=new A.aZ(B.bC,[B.cr,B.cq,B.cp],A.aN("aZ<p,+dots,jpeg(c,c)>"))
B.by=new A.bg([B.z,1,B.A,3,B.D,15,B.n,255,B.M,65535,B.N,4294967295,B.O,127,B.P,32767,B.Q,2147483647,B.E,1,B.B,1,B.C,1],t.D)
B.bz=new A.bg([B.z,1,B.A,1,B.D,1,B.n,1,B.M,2,B.N,4,B.O,1,B.P,2,B.Q,4,B.E,2,B.B,4,B.C,8],t.D)
B.bK=new A.y(15,"fieldNotFillable")
B.bL=new A.y(16,"fieldReadOnly")
B.ay=new A.y(17,"fieldUnchangeable")
B.bM=new A.y(18,"choiceStays")
B.az=new A.y(19,"letters")
B.bN=new A.y(2,"needsPassword")
B.bO=new A.y(20,"choiceLetters")
B.bP=new A.y(21,"tooManyLetters")
B.bQ=new A.y(22,"textTooLong")
B.bR=new A.y(23,"stampHidden")
B.bY=new A.y(3,"wrongPassword")
B.c6=new A.y(38,"deleteDamagedPageToo")
B.c7=new A.y(39,"pagesFixedByDamage")
B.c9=new A.y(41,"cropTooSmall")
B.ch=new A.y(5,"notPdf")
B.ci=new A.y(6,"pageDamaged")
B.aC=new A.R(0,0)
B.cm=new A.R(11,11)
B.cn=new A.R(5,15)
B.co=new A.R(8,15)
B.aD=new A.bh([B.E,B.B,B.C],A.aN("bh<aq>"))
B.bB={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.cs=new A.bb(B.bB,8,t.B)
B.ct=new A.bh([3,4,5,6,7,8,11,13,14,17,18,28],t.eh)
B.cu=new A.bh([40,41,47,60,62,91,93],t.eh)
B.cv=new A.bb(B.Y,0,A.aN("bb<c>"))
B.bD={"/Sig":0,"/DocTimeStamp":1}
B.cw=new A.bb(B.bD,2,t.B)
B.cx=A.b4("dn")
B.cy=A.b4("lH")
B.cz=A.b4("hl")
B.cA=A.b4("hm")
B.cB=A.b4("ht")
B.cC=A.b4("hu")
B.cD=A.b4("hv")
B.cE=A.b4("m")
B.cF=A.b4("i5")
B.cG=A.b4("d2")
B.cH=A.b4("i6")
B.cI=A.b4("O")})();(function staticFields(){$.iM=null
$.aM=A.b([],A.aN("F<m>"))
$.nb=null
$.hS=0
$.lQ=A.r4()
$.mB=null
$.mA=null
$.on=null
$.oc=null
$.ot=null
$.kK=null
$.lb=null
$.me=null
$.iV=A.b([],A.aN("F<k<m>?>"))
$.db=null
$.eE=null
$.eF=null
$.m6=!1
$.a0=B.I
$.a9=null
$.mG=A.nt()})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"tk","oy",()=>A.l_("_$dart_dartClosure"))
s($,"tj","h1",()=>A.l_("_$dart_dartClosure_dartJSInterop"))
s($,"tD","dj",()=>A.pB(0))
s($,"tJ","oO",()=>A.b([new J.f8()],A.aN("F<e8>")))
s($,"ts","oC",()=>A.bu(A.i4({
toString:function(){return"$receiver$"}})))
s($,"tt","oD",()=>A.bu(A.i4({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"tu","oE",()=>A.bu(A.i4(null)))
s($,"tv","oF",()=>A.bu(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"ty","oI",()=>A.bu(A.i4(void 0)))
s($,"tz","oJ",()=>A.bu(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"tx","oH",()=>A.bu(A.nr(null)))
s($,"tw","oG",()=>A.bu(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"tB","oL",()=>A.bu(A.nr(void 0)))
s($,"tA","oK",()=>A.bu(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"tC","mo",()=>A.pQ())
s($,"tG","h2",()=>A.h0(B.cE))
s($,"tq","mn",()=>{A.pE()
return $.hS})
s($,"to","oB",()=>{var r=new A.iL(new DataView(new ArrayBuffer(A.qv(8))))
r.e6()
return r})
s($,"tl","oz",()=>J.oS(B.w.gE(A.py(A.b([1],t.t))),0,null).getInt8(0)===1?B.Z:B.G)
s($,"tI","oN",()=>A.mV(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"tL","oP",()=>{var r=null,q="ISOSpeed"
return A.ai([11,A.h("ProcessingSoftware",B.i,r),254,A.h("SubfileType",B.l,1),255,A.h("OldSubfileType",B.l,1),256,A.h("ImageWidth",B.l,1),257,A.h("ImageLength",B.l,1),258,A.h("BitsPerSample",B.h,1),259,A.h("Compression",B.h,1),262,A.h("PhotometricInterpretation",B.h,1),263,A.h("Thresholding",B.h,1),264,A.h("CellWidth",B.h,1),265,A.h("CellLength",B.h,1),266,A.h("FillOrder",B.h,1),269,A.h("DocumentName",B.i,r),270,A.h("ImageDescription",B.i,r),271,A.h("Make",B.i,r),272,A.h("Model",B.i,r),273,A.h("StripOffsets",B.l,r),274,A.h("Orientation",B.h,1),277,A.h("SamplesPerPixel",B.h,1),278,A.h("RowsPerStrip",B.l,1),279,A.h("StripByteCounts",B.l,1),280,A.h("MinSampleValue",B.h,1),281,A.h("MaxSampleValue",B.h,1),282,A.h("XResolution",B.o,1),283,A.h("YResolution",B.o,1),284,A.h("PlanarConfiguration",B.h,1),285,A.h("PageName",B.i,r),286,A.h("XPosition",B.o,1),287,A.h("YPosition",B.o,1),290,A.h("GrayResponseUnit",B.h,1),291,A.h("GrayResponseCurve",B.d,r),292,A.h("T4Options",B.d,r),293,A.h("T6Options",B.d,r),296,A.h("ResolutionUnit",B.h,1),297,A.h("PageNumber",B.h,2),300,A.h("ColorResponseUnit",B.d,r),301,A.h("TransferFunction",B.h,768),305,A.h("Software",B.i,r),306,A.h("DateTime",B.i,r),315,A.h("Artist",B.i,r),316,A.h("HostComputer",B.i,r),317,A.h("Predictor",B.h,1),318,A.h("WhitePoint",B.o,2),319,A.h("PrimaryChromaticities",B.o,6),320,A.h("ColorMap",B.h,r),321,A.h("HalftoneHints",B.h,2),322,A.h("TileWidth",B.l,1),323,A.h("TileLength",B.l,1),324,A.h("TileOffsets",B.l,r),325,A.h("TileByteCounts",B.l,r),326,A.h("BadFaxLines",B.d,r),327,A.h("CleanFaxData",B.d,r),328,A.h("ConsecutiveBadFaxLines",B.d,r),332,A.h("InkSet",B.d,r),333,A.h("InkNames",B.d,r),334,A.h("NumberofInks",B.d,r),336,A.h("DotRange",B.d,r),337,A.h("TargetPrinter",B.i,r),338,A.h("ExtraSamples",B.h,r),339,A.h("SampleFormat",B.h,1),340,A.h("SMinSampleValue",B.d,r),341,A.h("SMaxSampleValue",B.d,r),342,A.h("TransferRange",B.d,r),343,A.h("ClipPath",B.d,r),512,A.h("JPEGProc",B.d,r),513,A.h("JPEGInterchangeFormat",B.d,r),514,A.h("JPEGInterchangeFormatLength",B.d,r),529,A.h("YCbCrCoefficients",B.o,3),530,A.h("YCbCrSubSampling",B.h,1),531,A.h("YCbCrPositioning",B.h,1),532,A.h("ReferenceBlackWhite",B.o,6),700,A.h("ApplicationNotes",B.h,1),18246,A.h("Rating",B.h,1),33421,A.h("CFARepeatPatternDim",B.d,r),33422,A.h("CFAPattern",B.d,r),33423,A.h("BatteryLevel",B.d,r),33432,A.h("Copyright",B.i,r),33434,A.h("ExposureTime",B.o,1),33437,A.h("FNumber",B.o,r),33723,A.h("IPTC-NAA",B.l,1),34665,A.h("ExifOffset",B.d,r),34675,A.h("InterColorProfile",B.d,r),34850,A.h("ExposureProgram",B.h,1),34852,A.h("SpectralSensitivity",B.i,r),34853,A.h("GPSOffset",B.d,r),34855,A.h(q,B.l,1),34856,A.h("OECF",B.d,r),34864,A.h("SensitivityType",B.h,1),34866,A.h("RecommendedExposureIndex",B.l,1),34867,A.h(q,B.l,1),36864,A.h("ExifVersion",B.F,r),36867,A.h("DateTimeOriginal",B.i,r),36868,A.h("DateTimeDigitized",B.i,r),36880,A.h("OffsetTime",B.i,r),36881,A.h("OffsetTimeOriginal",B.i,r),36882,A.h("OffsetTimeDigitized",B.i,r),37121,A.h("ComponentsConfiguration",B.F,r),37122,A.h("CompressedBitsPerPixel",B.d,r),37377,A.h("ShutterSpeedValue",B.d,r),37378,A.h("ApertureValue",B.d,r),37379,A.h("BrightnessValue",B.d,r),37380,A.h("ExposureBiasValue",B.d,r),37381,A.h("MaxApertureValue",B.d,r),37382,A.h("SubjectDistance",B.d,r),37383,A.h("MeteringMode",B.d,r),37384,A.h("LightSource",B.d,r),37385,A.h("Flash",B.d,r),37386,A.h("FocalLength",B.d,r),37396,A.h("SubjectArea",B.d,r),37500,A.h("MakerNote",B.F,r),37510,A.h("UserComment",B.F,r),37520,A.h("SubSecTime",B.d,r),37521,A.h("SubSecTimeOriginal",B.d,r),37522,A.h("SubSecTimeDigitized",B.d,r),40091,A.h("XPTitle",B.d,r),40092,A.h("XPComment",B.d,r),40093,A.h("XPAuthor",B.d,r),40094,A.h("XPKeywords",B.d,r),40095,A.h("XPSubject",B.d,r),40960,A.h("FlashPixVersion",B.d,r),40961,A.h("ColorSpace",B.h,1),40962,A.h("ExifImageWidth",B.h,1),40963,A.h("ExifImageLength",B.h,1),40964,A.h("RelatedSoundFile",B.d,r),40965,A.h("InteroperabilityOffset",B.d,r),41483,A.h("FlashEnergy",B.d,r),41484,A.h("SpatialFrequencyResponse",B.d,r),41486,A.h("FocalPlaneXResolution",B.d,r),41487,A.h("FocalPlaneYResolution",B.d,r),41488,A.h("FocalPlaneResolutionUnit",B.d,r),41492,A.h("SubjectLocation",B.d,r),41493,A.h("ExposureIndex",B.d,r),41495,A.h("SensingMethod",B.d,r),41728,A.h("FileSource",B.d,r),41729,A.h("SceneType",B.d,r),41730,A.h("CVAPattern",B.d,r),41985,A.h("CustomRendered",B.d,r),41986,A.h("ExposureMode",B.d,r),41987,A.h("WhiteBalance",B.d,r),41988,A.h("DigitalZoomRatio",B.d,r),41989,A.h("FocalLengthIn35mmFilm",B.d,r),41990,A.h("SceneCaptureType",B.d,r),41991,A.h("GainControl",B.d,r),41992,A.h("Contrast",B.d,r),41993,A.h("Saturation",B.d,r),41994,A.h("Sharpness",B.d,r),41995,A.h("DeviceSettingDescription",B.d,r),41996,A.h("SubjectDistanceRange",B.d,r),42016,A.h("ImageUniqueID",B.d,r),42032,A.h("CameraOwnerName",B.i,r),42033,A.h("BodySerialNumber",B.i,r),42034,A.h("LensSpecification",B.d,r),42035,A.h("LensMake",B.i,r),42036,A.h("LensModel",B.i,r),42037,A.h("LensSerialNumber",B.i,r),42240,A.h("Gamma",B.o,1),50341,A.h("PrintIM",B.d,r),59932,A.h("Padding",B.d,r),59933,A.h("OffsetSchema",B.d,r),65e3,A.h("OwnerName",B.i,r),65001,A.h("SerialNumber",B.i,r)],t.S,A.aN("eU"))})
s($,"tE","mp",()=>A.pw(1))
s($,"tF","oM",()=>A.pP(B.v.gE($.mp()),0,null))
s($,"th","lC",()=>new A.h7().$0())
s($,"ti","ox",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aN("F<d2>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.lC(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.p1((A.my(k)<<24|k<<16|k<<8|A.my(k)^k)>>>0,m))}j.push(A.mV(p))}return j})
s($,"tH","mq",()=>A.am("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"tn","oA",()=>$.oB())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bK,ArrayBuffer:A.cW,ArrayBufferView:A.e1,DataView:A.dW,Float32Array:A.dX,Float64Array:A.dY,Int16Array:A.dZ,Int32Array:A.e_,Int8Array:A.e0,Uint16Array:A.e2,Uint32Array:A.e3,Uint8ClampedArray:A.e4,CanvasPixelArray:A.e4,Uint8Array:A.cd})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aj.$nativeSuperclassTag="ArrayBufferView"
A.ep.$nativeSuperclassTag="ArrayBufferView"
A.eq.$nativeSuperclassTag="ArrayBufferView"
A.bL.$nativeSuperclassTag="ArrayBufferView"
A.er.$nativeSuperclassTag="ArrayBufferView"
A.es.$nativeSuperclassTag="ArrayBufferView"
A.aJ.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.ld
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()