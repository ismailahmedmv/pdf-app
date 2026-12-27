// Built by tool/build_engine_worker.dart. Source 884fc497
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
if(a[b]!==s){A.tM(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.mz(b)
return new s(c,this)}:function(){if(s===null)s=A.mz(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.mz(a).prototype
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
mH(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ll(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.mE==null){A.tq()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.nS("Return interceptor for "+A.H(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.iT
if(o==null)o=$.iT=A.lk(n)
p=q[o]}if(p!=null)return p
p=A.ty(a)
if(p!=null)return p
if(typeof a=="function")return B.bk
s=Object.getPrototypeOf(a)
if(s==null)return B.aC
if(s===Object.prototype)return B.aC
if(typeof q=="function"){o=$.iT
if(o==null)o=$.iT=A.lk(n)
Object.defineProperty(q,o,{value:B.a8,enumerable:false,writable:true,configurable:true})
return B.a8}return B.a8},
nb(a,b){if(a<0||a>4294967295)throw A.e(A.ac(a,0,4294967295,"length",null))
return J.pO(new Array(a),b)},
hC(a,b){if(a<0)throw A.e(A.aA("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("G<0>"))},
hB(a,b){if(a<0)throw A.e(A.aA("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("G<0>"))},
pO(a,b){var s=A.b(a,b.i("G<0>"))
s.$flags=1
return s},
pP(a,b){var s=t.e8
return J.pp(s.a(a),s.a(b))},
nc(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
pQ(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.nc(r))break;++b}return b},
pR(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.nc(q))break}return b},
c1(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cT.prototype
return J.dV.prototype}if(typeof a=="string")return J.bN.prototype
if(a==null)return J.dU.prototype
if(typeof a=="boolean")return J.fc.prototype
if(Array.isArray(a))return J.G.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cW.prototype
if(typeof a=="bigint")return J.cV.prototype
return a}if(a instanceof A.l)return a
return J.ll(a)},
L(a){if(typeof a=="string")return J.bN.prototype
if(a==null)return a
if(Array.isArray(a))return J.G.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cW.prototype
if(typeof a=="bigint")return J.cV.prototype
return a}if(a instanceof A.l)return a
return J.ll(a)},
ar(a){if(a==null)return a
if(Array.isArray(a))return J.G.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cW.prototype
if(typeof a=="bigint")return J.cV.prototype
return a}if(a instanceof A.l)return a
return J.ll(a)},
tk(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cT.prototype
return J.dV.prototype}if(a==null)return a
if(!(a instanceof A.l))return J.bA.prototype
return a},
mB(a){if(typeof a=="number")return J.cb.prototype
if(a==null)return a
if(!(a instanceof A.l))return J.bA.prototype
return a},
tl(a){if(typeof a=="number")return J.cb.prototype
if(typeof a=="string")return J.bN.prototype
if(a==null)return a
if(!(a instanceof A.l))return J.bA.prototype
return a},
tm(a){if(typeof a=="string")return J.bN.prototype
if(a==null)return a
if(!(a instanceof A.l))return J.bA.prototype
return a},
c2(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bq.prototype
if(typeof a=="symbol")return J.cW.prototype
if(typeof a=="bigint")return J.cV.prototype
return a}if(a instanceof A.l)return a
return J.ll(a)},
D(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.c1(a).O(a,b)},
mP(a){if(typeof a=="number")return-a
return J.tk(a).e2(a)},
T(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.tv(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.L(a).h(a,b)},
dm(a,b,c){return J.ar(a).m(a,b,c)},
dn(a,b){return J.ar(a).v(a,b)},
pi(a,b){return J.ar(a).P(a,b)},
mQ(a,b){return J.tm(a).cs(a,b)},
pj(a,b){return J.ar(a).ab(a,b)},
h8(a){return J.c2(a).dw(a)},
pk(a,b,c){return J.c2(a).bG(a,b,c)},
pl(a){return J.c2(a).dA(a)},
pm(a,b,c){return J.c2(a).bH(a,b,c)},
pn(a,b,c){return J.c2(a).dB(a,b,c)},
po(a){return J.c2(a).dC(a)},
lZ(a,b,c){return J.c2(a).bI(a,b,c)},
bi(a){return J.c2(a).dD(a)},
dp(a,b,c){return J.c2(a).bJ(a,b,c)},
mR(a,b){return J.ar(a).bK(a,b)},
mS(a){return J.mB(a).ap(a)},
pp(a,b){return J.tl(a).au(a,b)},
mT(a,b){return J.L(a).N(a,b)},
h9(a,b){return J.ar(a).Y(a,b)},
pq(a,b){return J.ar(a).ad(a,b)},
pr(a,b,c){return J.ar(a).bM(a,b,c)},
mU(a){return J.mB(a).aP(a)},
mV(a,b){return J.ar(a).a_(a,b)},
mW(a){return J.ar(a).gaI(a)},
aH(a){return J.c1(a).gD(a)},
mX(a){return J.L(a).gH(a)},
Q(a){return J.ar(a).gp(a)},
mY(a){return J.ar(a).gaJ(a)},
ag(a){return J.L(a).gk(a)},
ps(a){return J.c1(a).ga3(a)},
m_(a,b,c){return J.ar(a).aQ(a,b,c)},
pt(a,b,c,d,e){return J.ar(a).a8(a,b,c,d,e)},
cJ(a,b){return J.ar(a).am(a,b)},
m0(a){return J.mB(a).t(a)},
bH(a){return J.c1(a).q(a)},
fa:function fa(){},
fc:function fc(){},
dU:function dU(){},
dW:function dW(){},
bP:function bP(){},
fm:function fm(){},
bA:function bA(){},
bq:function bq(){},
cV:function cV(){},
cW:function cW(){},
G:function G(a){this.$ti=a},
fb:function fb(){},
hD:function hD(a){this.$ti=a},
c4:function c4(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cb:function cb(){},
cT:function cT(){},
dV:function dV(){},
bN:function bN(){}},A={m5:function m5(){},
dt(a,b,c){if(t.V.b(a))return new A.el(a,b.i("@<0>").I(c).i("el<1,2>"))
return new A.c5(a,b.i("@<0>").I(c).i("c5<1,2>"))},
ne(a){return new A.bO("Field '"+a+"' has been assigned during initialization.")},
nf(a){return new A.bO("Field '"+a+"' has not been initialized.")},
pT(a){return new A.bO("Field '"+a+"' has already been initialized.")},
bx(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
i8(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
kJ(a,b,c){return a},
mF(a){var s,r
for(s=$.aQ.length,r=0;r<s;++r)if(a===$.aQ[r])return!0
return!1},
d3(a,b,c,d){A.an(b,"start")
if(c!=null){A.an(c,"end")
if(b>c)A.v(A.ac(b,0,c,"start",null))}return new A.bw(a,b,c,d.i("bw<0>"))},
hL(a,b,c,d){if(t.V.b(a))return new A.c6(a,b,c.i("@<0>").I(d).i("c6<1,2>"))
return new A.br(a,b,c.i("@<0>").I(d).i("br<1,2>"))},
nP(a,b,c){var s="count"
if(t.V.b(a)){A.dr(b,s,t.S)
A.an(b,s)
return new A.cP(a,b,c.i("cP<0>"))}A.dr(b,s,t.S)
A.an(b,s)
return new A.bu(a,b,c.i("bu<0>"))},
hx(a,b,c){return new A.cO(a,b,c.i("cO<0>"))},
aC(){return new A.cx("No element")},
pL(){return new A.cx("Too many elements")},
na(){return new A.cx("Too few elements")},
d6:function d6(a){this.a=0
this.b=a},
ej:function ej(a){this.a=0
this.b=a},
bW:function bW(){},
du:function du(a,b){this.a=a
this.$ti=b},
c5:function c5(a,b){this.a=a
this.$ti=b},
el:function el(a,b){this.a=a
this.$ti=b},
ek:function ek(){},
bj:function bj(a,b){this.a=a
this.$ti=b},
b9:function b9(a,b){this.a=a
this.$ti=b},
hg:function hg(a,b){this.a=a
this.b=b},
hf:function hf(a){this.a=a},
bO:function bO(a){this.a=a},
ah:function ah(a){this.a=a},
i3:function i3(){},
u:function u(){},
a5:function a5(){},
bw:function bw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cd:function cd(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
c6:function c6(a,b,c){this.a=a
this.b=b
this.$ti=c},
ce:function ce(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bs:function bs(a,b,c){this.a=a
this.b=b
this.$ti=c},
a8:function a8(a,b,c){this.a=a
this.b=b
this.$ti=c},
cy:function cy(a,b,c){this.a=a
this.b=b
this.$ti=c},
bm:function bm(a,b,c){this.a=a
this.b=b
this.$ti=c},
dM:function dM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bu:function bu(a,b,c){this.a=a
this.b=b
this.$ti=c},
cP:function cP(a,b,c){this.a=a
this.b=b
this.$ti=c},
ed:function ed(a,b,c){this.a=a
this.b=b
this.$ti=c},
bl:function bl(a){this.$ti=a},
dK:function dK(a){this.$ti=a},
ca:function ca(a,b,c){this.a=a
this.b=b
this.$ti=c},
cO:function cO(a,b,c){this.a=a
this.b=b
this.$ti=c},
aK:function aK(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
ax:function ax(){},
bV:function bV(){},
d5:function d5(){},
eD:function eD(){},
n4(){throw A.e(A.aX("Cannot modify unmodifiable Map"))},
pD(){throw A.e(A.aX("Cannot modify constant Set"))},
oZ(a){var s=A.oY(a)
if(s!=null)return s
return"minified:"+a},
tv(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
H(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bH(a)
return s},
eb(a){var s,r=$.nB
if(r==null)r=$.nB=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
fp(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.e(A.ac(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
nI(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.j.dW(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
fo(a){var s,r,q,p
if(a instanceof A.l)return A.az(A.ae(a),null)
s=J.c1(a)
if(s===B.bj||s===B.bl||t.ak.b(a)){r=B.ab(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.az(A.ae(a),null)},
nJ(a){var s,r,q
if(a==null||typeof a=="number"||A.ka(a))return J.bH(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aw)return a.q(0)
if(a instanceof A.aP)return a.dr(!0)
s=$.pg()
for(r=0;r<1;++r){q=s[r].fQ(a)
if(q!=null)return q}return"Instance of '"+A.fo(a)+"'"},
q3(){return Date.now()},
q5(){var s,r
if($.hY!==0)return
$.hY=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.hY=1e6
$.mc=new A.hX(r)},
nA(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
q7(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.X)(a),++r){q=a[r]
if(!A.cH(q))throw A.e(A.c0(q))
if(q<=65535)B.c.v(p,q)
else if(q<=1114111){B.c.v(p,55296+(B.a.u(q-65536,10)&1023))
B.c.v(p,56320+(q&1023))}else throw A.e(A.c0(q))}return A.nA(p)},
q6(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.cH(q))throw A.e(A.c0(q))
if(q<0)throw A.e(A.c0(q))
if(q>65535)return A.q7(a)}return A.nA(a)},
q8(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
fq(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.u(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.ac(a,0,1114111,null,null))},
nL(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.a.a7(h,1000)
g+=B.a.a5(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
aO(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
fn(a){return a.c?A.aO(a).getUTCFullYear()+0:A.aO(a).getFullYear()+0},
nG(a){return a.c?A.aO(a).getUTCMonth()+1:A.aO(a).getMonth()+1},
nC(a){return a.c?A.aO(a).getUTCDate()+0:A.aO(a).getDate()+0},
nD(a){return a.c?A.aO(a).getUTCHours()+0:A.aO(a).getHours()+0},
nF(a){return a.c?A.aO(a).getUTCMinutes()+0:A.aO(a).getMinutes()+0},
nH(a){return a.c?A.aO(a).getUTCSeconds()+0:A.aO(a).getSeconds()+0},
nE(a){return a.c?A.aO(a).getUTCMilliseconds()+0:A.aO(a).getMilliseconds()+0},
q4(a){var s=a.$thrownJsError
if(s==null)return null
return A.dj(s)},
nK(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a4(a,s)
a.$thrownJsError=s
s.stack=b.q(0)}},
N(a){throw A.e(A.c0(a))},
a(a,b){if(a==null)J.ag(a)
throw A.e(A.h1(a,b))},
h1(a,b){var s,r="index"
if(!A.cH(b))return new A.b0(!0,b,r,null)
s=A.j(J.ag(a))
if(b<0||b>=s)return A.f8(b,s,a,null,r)
return A.i1(b,r)},
te(a,b,c){if(a>c)return A.ac(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ac(b,a,c,"end",null)
return new A.b0(!0,b,"end",null)},
c0(a){return new A.b0(!0,a,null,null)},
b6(a){return a},
e(a){return A.a4(a,new Error())},
a4(a,b){var s
if(a==null)a=new A.by()
b.dartException=a
s=A.tN
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
tN(){return J.bH(this.dartException)},
v(a,b){throw A.a4(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.v(A.r1(a,b,c),s)},
r1(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.eg("'"+s+"': Cannot "+o+" "+l+k+n)},
X(a){throw A.e(A.a_(a))},
bz(a){var s,r,q,p,o,n
a=A.oX(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.i9(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
ia(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
nR(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
m6(a,b){var s=b==null,r=s?null:b.method
return new A.fe(a,r,s?null:b.receiver)},
bh(a){var s
if(a==null)return new A.hN(a)
if(a instanceof A.dL){s=a.a
return A.c3(a,s==null?A.eE(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.c3(a,a.dartException)
return A.t_(a)},
c3(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
t_(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.u(r,16)&8191)===10)switch(q){case 438:return A.c3(a,A.m6(A.H(s)+" (Error "+q+")",null))
case 445:case 5007:A.H(s)
return A.c3(a,new A.e9())}}if(a instanceof TypeError){p=$.p4()
o=$.p5()
n=$.p6()
m=$.p7()
l=$.pa()
k=$.pb()
j=$.p9()
$.p8()
i=$.pd()
h=$.pc()
g=p.av(s)
if(g!=null)return A.c3(a,A.m6(A.aq(s),g))
else{g=o.av(s)
if(g!=null){g.method="call"
return A.c3(a,A.m6(A.aq(s),g))}else if(n.av(s)!=null||m.av(s)!=null||l.av(s)!=null||k.av(s)!=null||j.av(s)!=null||m.av(s)!=null||i.av(s)!=null||h.av(s)!=null){A.aq(s)
return A.c3(a,new A.e9())}}return A.c3(a,new A.fB(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.ee()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.c3(a,new A.b0(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.ee()
return a},
dj(a){var s
if(a instanceof A.dL)return a.b
if(a==null)return new A.ex(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ex(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
h4(a){if(a==null)return J.aH(a)
if(typeof a=="object")return A.eb(a)
return J.aH(a)},
t9(a){if(typeof a=="number")return B.b.gD(a)
if(a instanceof A.fW)return A.eb(a)
if(a instanceof A.aP)return a.gD(a)
return A.h4(a)},
oL(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
ti(a,b){var s,r=a.length
for(s=0;s<r;++s)b.v(0,a[s])
return b},
rk(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.iE("Unsupported number of arguments for wrapped closure"))},
dh(a,b){var s=a.$identity
if(!!s)return s
s=A.ta(a,b)
a.$identity=s
return s},
ta(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.rk)},
pB(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.fx().constructor.prototype):Object.create(new A.cL(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.n3(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.px(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.n3(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
px(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.pv)}throw A.e("Error in functionType of tearoff")},
py(a,b,c,d){var s=A.n2
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
n3(a,b,c,d){if(c)return A.pA(a,b,d)
return A.py(b.length,d,a,b)},
pz(a,b,c,d){var s=A.n2,r=A.pw
switch(b?-1:a){case 0:throw A.e(new A.ft("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
pA(a,b,c){var s,r
if($.n0==null)$.n0=A.n_("interceptor")
if($.n1==null)$.n1=A.n_("receiver")
s=b.length
r=A.pz(s,c,a,b)
return r},
mz(a){return A.pB(a)},
pv(a,b){return A.eB(v.typeUniverse,A.ae(a.a),b)},
n2(a){return a.a},
pw(a){return a.b},
n_(a){var s,r,q,p=new A.cL("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aA("Field name "+a+" not found.",null))},
lk(a){return v.getIsolateTag(a)},
ug(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
ty(a){var s,r,q,p,o,n=A.aq($.oN.$1(a)),m=$.kT[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lv[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.eF($.oB.$2(a,n))
if(q!=null){m=$.kT[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lv[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.lB(s)
$.kT[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.lv[n]=s
return s}if(p==="-"){o=A.lB(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.oT(a,s)
if(p==="*")throw A.e(A.nS(n))
if(v.leafTags[n]===true){o=A.lB(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.oT(a,s)},
oT(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.mH(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
lB(a){return J.mH(a,!1,null,!!a.$iaL)},
tz(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.lB(s)
else return J.mH(s,c,null,null)},
tq(){if(!0===$.mE)return
$.mE=!0
A.tr()},
tr(){var s,r,q,p,o,n,m,l
$.kT=Object.create(null)
$.lv=Object.create(null)
A.tp()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.oW.$1(o)
if(n!=null){m=A.tz(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
tp(){var s,r,q,p,o,n,m=B.aG()
m=A.dg(B.aH,A.dg(B.aI,A.dg(B.ac,A.dg(B.ac,A.dg(B.aJ,A.dg(B.aK,A.dg(B.aL(B.ab),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.oN=new A.ln(p)
$.oB=new A.lo(o)
$.oW=new A.lp(n)},
dg(a,b){return a(b)||b},
tc(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
nd(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.ht("Illegal RegExp pattern ("+String(o)+")",a,null))},
tJ(a,b,c){var s=a.indexOf(b,c)
return s>=0},
oK(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
oX(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aR(a,b,c){var s
if(typeof b=="string")return A.tL(a,b,c)
if(b instanceof A.cU){s=b.gdd()
s.lastIndex=0
return a.replace(s,A.oK(c))}return A.tK(a,b,c)},
tK(a,b,c){var s,r,q,p
for(s=J.mQ(b,a),s=s.gp(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gc1())+c
r=p.gbL()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
tL(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.oX(b),"g"),A.oK(c))},
M:function M(a,b){this.a=a
this.b=b},
ev:function ev(a,b){this.a=a
this.b=b},
cE:function cE(a,b){this.a=a
this.b=b},
db:function db(a,b){this.a=a
this.b=b},
cF:function cF(a,b,c){this.a=a
this.b=b
this.c=c},
cM:function cM(){},
hm:function hm(a,b,c){this.a=a
this.b=b
this.c=c},
aB:function aB(a,b,c){this.a=a
this.b=b
this.$ti=c},
cB:function cB(a,b){this.a=a
this.$ti=b},
bB:function bB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bc:function bc(a,b){this.a=a
this.$ti=b},
cN:function cN(){},
bb:function bb(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(a,b){this.a=a
this.$ti=b},
f9:function f9(){},
cR:function cR(a,b){this.a=a
this.$ti=b},
hX:function hX(a){this.a=a},
ec:function ec(){},
i9:function i9(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
e9:function e9(){},
fe:function fe(a,b,c){this.a=a
this.b=b
this.c=c},
fB:function fB(a){this.a=a},
hN:function hN(a){this.a=a},
dL:function dL(a,b){this.a=a
this.b=b},
ex:function ex(a){this.a=a
this.b=null},
aw:function aw(){},
eO:function eO(){},
eP:function eP(){},
fz:function fz(){},
fx:function fx(){},
cL:function cL(a,b){this.a=a
this.b=b},
ft:function ft(a){this.a=a},
aU:function aU(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hF:function hF(a){this.a=a},
hG:function hG(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
Z:function Z(a,b){this.a=a
this.$ti=b},
I:function I(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b2:function b2(a,b){this.a=a
this.$ti=b},
aj:function aj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aM:function aM(a,b){this.a=a
this.$ti=b},
dX:function dX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cc:function cc(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ln:function ln(a){this.a=a},
lo:function lo(a){this.a=a},
lp:function lp(a){this.a=a},
aP:function aP(){},
bC:function bC(){},
da:function da(){},
cU:function cU(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
eq:function eq(a){this.b=a},
fD:function fD(a,b,c){this.a=a
this.b=b
this.c=c},
fE:function fE(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fy:function fy(a,b){this.a=a
this.c=b},
fT:function fT(a,b,c){this.a=a
this.b=b
this.c=c},
fU:function fU(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
tM(a){throw A.a4(A.ne(a),new Error())},
P(){throw A.a4(A.nf(""),new Error())},
h5(){throw A.a4(A.pT(""),new Error())},
lX(){throw A.a4(A.ne(""),new Error())},
nT(){var s=new A.iC()
return s.b=s},
iC:function iC(){this.b=null},
qZ(a){return a},
bE(a,b,c){},
F(a){var s,r,q
if(t.aP.b(a))return a
s=J.L(a)
r=A.dZ(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.c.m(r,q,s.h(a,q))
return r},
pX(a,b,c){var s
A.bE(a,b,c)
s=new DataView(a,b)
return s},
pY(a){return new Float32Array(a)},
pZ(a,b,c){A.bE(a,b,c)
c=B.a.a5(a.byteLength-b,4)
return new Float32Array(a,b,c)},
q_(a){return new Uint16Array(A.F(a))},
q0(a,b,c){A.bE(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
nk(a){return new Uint32Array(A.F(a))},
q1(a,b,c){A.bE(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
q2(a){return new Uint8Array(a)},
nl(a,b,c){A.bE(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bD(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.h1(b,a))},
mm(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.te(a,b,c))
if(b==null)return c
return b},
bQ:function bQ(){},
cY:function cY(){},
e5:function e5(){},
fZ:function fZ(a){this.a=a},
e_:function e_(){},
al:function al(){},
bR:function bR(){},
aN:function aN(){},
e0:function e0(){},
e1:function e1(){},
e2:function e2(){},
e3:function e3(){},
e4:function e4(){},
e6:function e6(){},
e7:function e7(){},
e8:function e8(){},
cf:function cf(){},
er:function er(){},
es:function es(){},
et:function et(){},
eu:function eu(){},
md(a,b){var s=b.c
return s==null?b.c=A.ez(a,"c8",[b.x]):s},
nO(a){var s=a.w
if(s===6||s===7)return A.nO(a.x)
return s===11||s===12},
qc(a){return a.as},
aG(a){return A.j7(v.typeUniverse,a,!1)},
tu(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.c_(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
c_(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.c_(a1,s,a3,a4)
if(r===s)return a2
return A.o2(a1,r,!0)
case 7:s=a2.x
r=A.c_(a1,s,a3,a4)
if(r===s)return a2
return A.o1(a1,r,!0)
case 8:q=a2.y
p=A.df(a1,q,a3,a4)
if(p===q)return a2
return A.ez(a1,a2.x,p)
case 9:o=a2.x
n=A.c_(a1,o,a3,a4)
m=a2.y
l=A.df(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.mi(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.df(a1,j,a3,a4)
if(i===j)return a2
return A.o3(a1,k,i)
case 11:h=a2.x
g=A.c_(a1,h,a3,a4)
f=a2.y
e=A.rW(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.o0(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.df(a1,d,a3,a4)
o=a2.x
n=A.c_(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.mj(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.eM("Attempted to substitute unexpected RTI kind "+a0))}},
df(a,b,c,d){var s,r,q,p,o=b.length,n=A.j9(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.c_(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
rX(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.j9(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.c_(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
rW(a,b,c,d){var s,r=b.a,q=A.df(a,r,c,d),p=b.b,o=A.df(a,p,c,d),n=b.c,m=A.rX(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fJ()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
kK(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.to(s)
return a.$S()}return null},
tt(a,b){var s
if(A.nO(b))if(a instanceof A.aw){s=A.kK(a)
if(s!=null)return s}return A.ae(a)},
ae(a){if(a instanceof A.l)return A.f(a)
if(Array.isArray(a))return A.W(a)
return A.mq(J.c1(a))},
W(a){var s=a[v.arrayRti],r=t.gn
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
f(a){var s=a.$ti
return s!=null?s:A.mq(a)},
mq(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.rg(a,s)},
rg(a,b){var s=a instanceof A.aw?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.qH(v.typeUniverse,s.name)
b.$ccache=r
return r},
to(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.j7(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
tn(a){return A.bF(A.f(a))},
mC(a){var s=A.kK(a)
return A.bF(s==null?A.ae(a):s)},
mw(a){var s
if(a instanceof A.aP)return A.tg(a.$r,a.cd())
s=a instanceof A.aw?A.kK(a):null
if(s!=null)return s
if(t.dm.b(a))return J.ps(a).a
if(Array.isArray(a))return A.W(a)
return A.ae(a)},
bF(a){var s=a.r
return s==null?a.r=new A.fW(a):s},
tg(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.eB(v.typeUniverse,A.mw(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.o5(v.typeUniverse,s,A.mw(q[r]))}return A.eB(v.typeUniverse,s,a)},
b8(a){return A.bF(A.j7(v.typeUniverse,a,!1))},
rf(a){var s=this
s.b=A.rT(s)
return s.b(a)},
rT(a){var s,r,q,p,o
if(a===t.K)return A.rr
if(A.cI(a))return A.rw
s=a.w
if(s===6)return A.r9
if(s===1)return A.on
if(s===7)return A.rm
r=A.rS(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cI)){a.f="$i"+q
if(q==="k")return A.rp
if(a===t.m)return A.ro
return A.rv}}else if(s===10){p=A.tc(a.x,a.y)
o=p==null?A.on:p
return o==null?A.eE(o):o}return A.r7},
rS(a){if(a.w===8){if(a===t.S)return A.cH
if(a===t.i||a===t.r)return A.rq
if(a===t.N)return A.ru
if(a===t.y)return A.ka}return null},
re(a){var s=this,r=A.r6
if(A.cI(s))r=A.qO
else if(s===t.K)r=A.eE
else if(A.dk(s)){r=A.r8
if(s===t.I)r=A.qM
else if(s===t.dk)r=A.eF
else if(s===t.fQ)r=A.o9
else if(s===t.n)r=A.ml
else if(s===t.cD)r=A.oa
else if(s===t.bX)r=A.qN}else if(s===t.S)r=A.j
else if(s===t.N)r=A.aq
else if(s===t.y)r=A.mk
else if(s===t.r)r=A.aF
else if(s===t.i)r=A.a1
else if(s===t.m)r=A.dd
s.a=r
return s.a(a)},
r7(a){var s=this
if(a==null)return A.dk(s)
return A.oQ(v.typeUniverse,A.tt(a,s),s)},
r9(a){if(a==null)return!0
return this.x.b(a)},
rv(a){var s,r=this
if(a==null)return A.dk(r)
s=r.f
if(a instanceof A.l)return!!a[s]
return!!J.c1(a)[s]},
rp(a){var s,r=this
if(a==null)return A.dk(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.l)return!!a[s]
return!!J.c1(a)[s]},
ro(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.l)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
om(a){if(typeof a=="object"){if(a instanceof A.l)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
r6(a){var s=this
if(a==null){if(A.dk(s))return a}else if(s.b(a))return a
throw A.a4(A.oe(a,s),new Error())},
r8(a){var s=this
if(a==null||s.b(a))return a
throw A.a4(A.oe(a,s),new Error())},
oe(a,b){return new A.dc("TypeError: "+A.nU(a,A.az(b,null)))},
oD(a,b,c,d){if(A.oQ(v.typeUniverse,a,b))return a
throw A.a4(A.qz("The type argument '"+A.az(a,null)+"' is not a subtype of the type variable bound '"+A.az(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
nU(a,b){return A.hp(a)+": type '"+A.az(A.mw(a),null)+"' is not a subtype of type '"+b+"'"},
qz(a){return new A.dc("TypeError: "+a)},
aZ(a,b){return new A.dc("TypeError: "+A.nU(a,b))},
rm(a){var s=this
return s.x.b(a)||A.md(v.typeUniverse,s).b(a)},
rr(a){return a!=null},
eE(a){if(a!=null)return a
throw A.a4(A.aZ(a,"Object"),new Error())},
rw(a){return!0},
qO(a){return a},
on(a){return!1},
ka(a){return!0===a||!1===a},
mk(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a4(A.aZ(a,"bool"),new Error())},
o9(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a4(A.aZ(a,"bool?"),new Error())},
a1(a){if(typeof a=="number")return a
throw A.a4(A.aZ(a,"double"),new Error())},
oa(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a4(A.aZ(a,"double?"),new Error())},
cH(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a4(A.aZ(a,"int"),new Error())},
qM(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a4(A.aZ(a,"int?"),new Error())},
rq(a){return typeof a=="number"},
aF(a){if(typeof a=="number")return a
throw A.a4(A.aZ(a,"num"),new Error())},
ml(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a4(A.aZ(a,"num?"),new Error())},
ru(a){return typeof a=="string"},
aq(a){if(typeof a=="string")return a
throw A.a4(A.aZ(a,"String"),new Error())},
eF(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a4(A.aZ(a,"String?"),new Error())},
dd(a){if(A.om(a))return a
throw A.a4(A.aZ(a,"JSObject"),new Error())},
qN(a){if(a==null)return a
if(A.om(a))return a
throw A.a4(A.aZ(a,"JSObject?"),new Error())},
ow(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.az(a[q],b)
return s},
rI(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.ow(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.az(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
oh(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.az(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.az(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.az(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.az(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.az(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
az(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.az(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.az(a.x,b)+">"
if(l===8){p=A.rZ(a.x)
o=a.y
return o.length>0?p+("<"+A.ow(o,b)+">"):p}if(l===10)return A.rI(a,b)
if(l===11)return A.oh(a,b,null)
if(l===12)return A.oh(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
rZ(a){var s=A.oY(a)
if(s!=null)return s
return"minified:"+a},
qI(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
qH(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.j7(a,b,!1)
else if(typeof m=="number"){s=m
r=A.eA(a,5,"#")
q=A.j9(s)
for(p=0;p<s;++p)q[p]=r
o=A.ez(a,b,q)
n[b]=o
return o}else return m},
qG(a,b){return A.o6(a.tR,b)},
qF(a,b){return A.o6(a.eT,b)},
j7(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.o4(a,null,b,!1)
r.set(b,s)
return s},
eB(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.o4(a,b,c,!0)
q.set(c,r)
return r},
o5(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.mi(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
o4(a,b,c,d){return A.qt(A.qn(a,b,c,d))},
bZ(a,b){b.a=A.re
b.b=A.rf
return b},
eA(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b3(null,null)
s.w=b
s.as=c
r=A.bZ(a,s)
a.eC.set(c,r)
return r},
o2(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.qD(a,b,r,c)
a.eC.set(r,s)
return s},
qD(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cI(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.dk(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.b3(null,null)
q.w=6
q.x=b
q.as=c
return A.bZ(a,q)},
o1(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.qB(a,b,r,c)
a.eC.set(r,s)
return s},
qB(a,b,c,d){var s,r
if(d){s=b.w
if(A.cI(b)||b===t.K)return b
else if(s===1)return A.ez(a,"c8",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.b3(null,null)
r.w=7
r.x=b
r.as=c
return A.bZ(a,r)},
qE(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b3(null,null)
s.w=13
s.x=b
s.as=q
r=A.bZ(a,s)
a.eC.set(q,r)
return r},
ey(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
qA(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ez(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ey(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b3(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bZ(a,r)
a.eC.set(p,q)
return q},
mi(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ey(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b3(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bZ(a,o)
a.eC.set(q,n)
return n},
o3(a,b,c){var s,r,q="+"+(b+"("+A.ey(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b3(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bZ(a,s)
a.eC.set(q,r)
return r},
o0(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ey(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ey(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.qA(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b3(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bZ(a,p)
a.eC.set(r,o)
return o},
mj(a,b,c,d){var s,r=b.as+("<"+A.ey(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.qC(a,b,c,r,d)
a.eC.set(r,s)
return s},
qC(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.j9(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.c_(a,b,r,0)
m=A.df(a,c,r,0)
return A.mj(a,n,m,c!==m)}}l=new A.b3(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bZ(a,l)},
qn(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
qt(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.qp(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.nX(a,r,l,k,!1)
else if(q===46)r=A.nX(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cD(a.u,a.e,k.pop()))
break
case 94:k.push(A.qE(a.u,k.pop()))
break
case 35:k.push(A.eA(a.u,5,"#"))
break
case 64:k.push(A.eA(a.u,2,"@"))
break
case 126:k.push(A.eA(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.qr(a,k)
break
case 38:A.qq(a,k)
break
case 63:p=a.u
k.push(A.o2(p,A.cD(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.o1(p,A.cD(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.qo(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.nY(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.qu(a.u,a.e,o)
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
return A.cD(a.u,a.e,m)},
qp(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
nX(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.qI(s,o.x)[p]
if(n==null)A.v('No "'+p+'" in "'+A.qc(o)+'"')
d.push(A.eB(s,o,n))}else d.push(p)
return m},
qr(a,b){var s,r=a.u,q=A.nW(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ez(r,p,q))
else{s=A.cD(r,a.e,p)
switch(s.w){case 11:b.push(A.mj(r,s,q,a.n))
break
default:b.push(A.mi(r,s,q))
break}}},
qo(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.nW(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cD(p,a.e,o)
q=new A.fJ()
q.a=s
q.b=n
q.c=m
b.push(A.o0(p,r,q))
return
case-4:b.push(A.o3(p,b.pop(),s))
return
default:throw A.e(A.eM("Unexpected state under `()`: "+A.H(o)))}},
qq(a,b){var s=b.pop()
if(0===s){b.push(A.eA(a.u,1,"0&"))
return}if(1===s){b.push(A.eA(a.u,4,"1&"))
return}throw A.e(A.eM("Unexpected extended operation "+A.H(s)))},
nW(a,b){var s=b.splice(a.p)
A.nY(a.u,a.e,s)
a.p=b.pop()
return s},
cD(a,b,c){if(typeof c=="string")return A.ez(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.qs(a,b,c)}else return c},
nY(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cD(a,b,c[s])},
qu(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cD(a,b,c[s])},
qs(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.eM("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.eM("Bad index "+c+" for "+b.q(0)))},
oQ(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a9(a,b,null,c,null)
r.set(c,s)}return s},
a9(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cI(d))return!0
s=b.w
if(s===4)return!0
if(A.cI(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a9(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.a9(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a9(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a9(a,b.x,c,d,e))return!1
return A.a9(a,A.md(a,b),c,d,e)}if(s===6)return A.a9(a,p,c,d,e)&&A.a9(a,b.x,c,d,e)
if(q===7){if(A.a9(a,b,c,d.x,e))return!0
return A.a9(a,b,c,A.md(a,d),e)}if(q===6)return A.a9(a,b,c,p,e)||A.a9(a,b,c,d.x,e)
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
if(!A.a9(a,j,c,i,e)||!A.a9(a,i,e,j,c))return!1}return A.ol(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.ol(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.rn(a,b,c,d,e)}if(o&&q===10)return A.rs(a,b,c,d,e)
return!1},
ol(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a9(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.a9(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a9(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a9(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.a9(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
rn(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.eB(a,b,r[o])
return A.o8(a,p,null,c,d.y,e)}return A.o8(a,b.y,null,c,d.y,e)},
o8(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a9(a,b[s],d,e[s],f))return!1
return!0},
rs(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a9(a,r[s],c,q[s],e))return!1
return!0},
dk(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.cI(a))if(s!==6)r=s===7&&A.dk(a.x)
return r},
cI(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
o6(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
j9(a){return a>0?new Array(a):v.typeUniverse.sEA},
b3:function b3(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fJ:function fJ(){this.c=this.b=this.a=null},
fW:function fW(a){this.a=a},
fI:function fI(){},
dc:function dc(a){this.a=a},
qh(){var s,r,q
if(self.scheduleImmediate!=null)return A.t4()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.dh(new A.iz(s),1)).observe(r,{childList:true})
return new A.iy(s,r,q)}else if(self.setImmediate!=null)return A.t5()
return A.t6()},
qi(a){self.scheduleImmediate(A.dh(new A.iA(t.M.a(a)),0))},
qj(a){self.setImmediate(A.dh(new A.iB(t.M.a(a)),0))},
qk(a){t.M.a(a)
A.qy(0,a)},
qy(a,b){var s=new A.j5()
s.ee(a,b)
return s},
rC(a){return new A.fF(new A.ad($.a3,a.i("ad<0>")),a.i("fF<0>"))},
qS(a,b){a.$2(0,null)
b.b=!0
return b.a},
qP(a,b){A.qT(a,b)},
qR(a,b){b.cv(a)},
qQ(a,b){b.cw(A.bh(a),A.dj(a))},
qT(a,b){var s,r,q=new A.jz(b),p=new A.jA(b)
if(a instanceof A.ad)a.dq(q,p,t.z)
else{s=t.z
if(a instanceof A.ad)a.dV(q,p,s)
else{r=new A.ad($.a3,t.c)
r.a=8
r.c=a
r.dq(q,p,s)}}},
t2(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.a3
return r.dh(r,t.as.a(new A.kE(s)),t.q,t.S,t.z)},
o_(a,b,c){return 0},
he(a){var s
if(t.Q.b(a)){s=a.gba()
if(s!=null)return s}return B.V},
rh(a,b){var s=$.a3
if(s===B.I)return null
s.eB(s,a,b)
return null},
ri(a,b){if($.a3!==B.I)A.rh(a,b)
if(b==null)if(t.Q.b(a)){b=a.gba()
if(b==null){A.nK(a,B.V)
b=B.V}}else b=B.V
else if(t.Q.b(a))A.nK(a,b)
return new A.aS(a,b)},
me(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.qd()
b.c6(new A.aS(new A.b0(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.df(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.bC()
b.bz(n.a)
A.d7(b,p)
return}b.a^=2
o=b.b
o.bi(o,new A.iI(n,b))},
d7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.d9(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.d7(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.a3
if(h!==i)$.a3=i
else h=null
d=d.c
if((d&15)===8)new A.iM(q,e,n).$0()
else if(o){if((d&1)!==0)new A.iL(q,j).$0()}else if((d&2)!==0)new A.iK(e,q).$0()
if(h!=null)$.a3=h
d=q.c
if(d instanceof A.ad){p=q.a.$ti
p=p.i("c8<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bD(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.me(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bD(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
rJ(a,b){var s=t.A
if(s.b(a))return b.dh(b,s.a(a),t.z,t.K,t.l)
s=t.x
if(s.b(a))return b.di(b,s.a(a),t.z,t.K)
throw A.e(A.cK(a,"onError",u.c))},
rE(){var s,r
for(s=$.de;s!=null;s=$.de){$.eH=null
r=s.b
$.de=r
if(r==null)$.eG=null
s.a.$0()}},
rV(){$.mr=!0
try{A.rE()}finally{$.eH=null
$.mr=!1
if($.de!=null)$.mM().$1(A.oC())}},
ox(a){var s=new A.fG(a),r=$.eG
if(r==null){$.de=$.eG=s
if(!$.mr)$.mM().$1(A.oC())}else $.eG=r.b=s},
rP(a){var s,r,q,p=$.de
if(p==null){A.ox(a)
$.eH=$.eG
return}s=new A.fG(a)
r=$.eH
if(r==null){s.b=p
$.de=$.eH=s}else{q=r.b
s.b=q
$.eH=r.b=s
if(q==null)$.eG=s}},
tY(a,b){A.kJ(a,"stream",t.K)
return new A.fS(b.i("fS<0>"))},
rM(a,b){A.rP(new A.kn(a,b))},
rN(a,b){if(B.I!==a)b=a.fa(b,t.q)
A.ox(b)},
iz:function iz(a){this.a=a},
iy:function iy(a,b,c){this.a=a
this.b=b
this.c=c},
iA:function iA(a){this.a=a},
iB:function iB(a){this.a=a},
j5:function j5(){},
j6:function j6(a,b){this.a=a
this.b=b},
fF:function fF(a,b){this.a=a
this.b=!1
this.$ti=b},
jz:function jz(a){this.a=a},
jA:function jA(a){this.a=a},
kE:function kE(a){this.a=a},
cG:function cG(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bY:function bY(a,b){this.a=a
this.$ti=b},
aS:function aS(a,b){this.a=a
this.b=b},
fH:function fH(){},
ei:function ei(a,b){this.a=a
this.$ti=b},
cz:function cz(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ad:function ad(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
iF:function iF(a,b){this.a=a
this.b=b},
iJ:function iJ(a,b){this.a=a
this.b=b},
iI:function iI(a,b){this.a=a
this.b=b},
iH:function iH(a,b){this.a=a
this.b=b},
iG:function iG(a,b){this.a=a
this.b=b},
iM:function iM(a,b,c){this.a=a
this.b=b
this.c=c},
iN:function iN(a,b){this.a=a
this.b=b},
iO:function iO(a){this.a=a},
iL:function iL(a,b){this.a=a
this.b=b},
iK:function iK(a,b){this.a=a
this.b=b},
fG:function fG(a){this.a=a
this.b=null},
fS:function fS(a){this.$ti=a},
ii:function ii(){},
ij:function ij(a,b,c){this.a=a
this.b=b
this.c=c},
kn:function kn(a,b){this.a=a
this.b=b},
nV(a,b){var s=a[b]
return s===a?null:s},
mg(a,b,c){if(c==null)a[b]=a
else a[b]=c},
mf(){var s=Object.create(null)
A.mg(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
hH(a,b){return new A.aU(a.i("@<0>").I(b).i("aU<1,2>"))},
ak(a,b,c){return b.i("@<0>").I(c).i("m7<1,2>").a(A.oL(a,new A.aU(b.i("@<0>").I(c).i("aU<1,2>"))))},
E(a,b){return new A.aU(a.i("@<0>").I(b).i("aU<1,2>"))},
nh(a){return new A.aY(a.i("aY<0>"))},
bd(a){return new A.aY(a.i("aY<0>"))},
ni(a,b){return b.i("ng<0>").a(A.ti(a,new A.aY(b.i("aY<0>"))))},
mh(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
fL(a,b,c){var s=new A.cC(a,b,c.i("cC<0>"))
s.c=a.e
return s},
pM(a,b){var s=J.Q(a.a)
if(new A.cy(s,a.b,a.$ti.i("cy<1>")).l())return s.gn()
return null},
m8(a,b,c){var s=A.hH(b,c)
s.P(0,a)
return s},
m9(a,b){var s,r,q=A.nh(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.X)(a),++r)q.v(0,b.a(a[r]))
return q},
dY(a,b){var s=A.nh(b)
s.P(0,a)
return s},
ma(a){var s,r
if(A.mF(a))return"{...}"
s=new A.bv("")
try{r={}
B.c.v($.aQ,a)
s.a+="{"
r.a=!0
a.a_(0,new A.hK(r,s))
s.a+="}"}finally{if(0>=$.aQ.length)return A.a($.aQ,-1)
$.aQ.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
pW(a,b,c){var s,r,q,p,o,n=b.a,m=new A.I(n,n.r,n.e,b.$ti.i("I<1>"))
n=A.W(c)
s=new J.c4(c,c.length,n.i("c4<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.aA("Iterables do not have same length.",null))},
d8:function d8(){},
iQ:function iQ(a){this.a=a},
iP:function iP(a){this.a=a},
d9:function d9(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
cA:function cA(a,b){this.a=a
this.$ti=b},
en:function en(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aY:function aY(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fK:function fK(a){this.a=a
this.c=this.b=null},
cC:function cC(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
y:function y(){},
C:function C(){},
hI:function hI(a){this.a=a},
hJ:function hJ(a){this.a=a},
hK:function hK(a,b){this.a=a
this.b=b},
eo:function eo(a,b){this.a=a
this.$ti=b},
ep:function ep(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
bt:function bt(){},
ew:function ew(){},
fY:function fY(){},
fX:function fX(){},
eN:function eN(){},
dv:function dv(){},
a6:function a6(){},
eU:function eU(){},
hv:function hv(){},
f_:function f_(){},
ff:function ff(){},
fh:function fh(){},
fg:function fg(a){this.a=a},
fC:function fC(){},
j8:function j8(a){this.b=0
this.c=a},
b_(a,b){var s=A.fp(a,b)
if(s!=null)return s
throw A.e(A.ht(a,null,null))},
tf(a){var s=A.nI(a)
if(s!=null)return s
throw A.e(A.ht("Invalid double",a,null))},
pH(a,b){a=A.a4(a,new Error())
if(a==null)a=A.eE(a)
a.stack=b.q(0)
throw a},
dZ(a,b,c,d){var s,r=c?J.hC(a,d):J.nb(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
pU(a,b,c){var s,r,q=A.b([],c.i("G<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.X)(a),++r)B.c.v(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
pV(a,b,c){var s
if(b)s=A.m(a,c)
else{s=A.m(a,c)
s.$flags=1
s=s}return s},
m(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("G<0>"))
s=A.b([],b.i("G<0>"))
for(r=J.Q(a);r.l();)B.c.v(s,r.gn())
return s},
ef(a,b,c){var s,r
A.an(b,"start")
s=c!=null
if(s){r=c-b
if(r<0)throw A.e(A.ac(c,b,null,"end",null))
if(r===0)return""}if(t.bm.b(a))return A.qf(a,b,c)
if(s)a=A.d3(a,0,A.kJ(c,"count",t.S),A.ae(a).i("y.E"))
if(b>0)a=J.cJ(a,b)
s=A.m(a,t.S)
return A.q6(s)},
qf(a,b,c){var s=a.length
if(b>=s)return""
return A.q8(a,b,c==null||c>s?s:c)},
ao(a){return new A.cU(a,A.nd(a,!1,!0,!1,!1,""))},
nQ(a,b,c){var s=J.Q(b)
if(!s.l())return a
if(c.length===0){do a+=A.H(s.gn())
while(s.l())}else{a+=A.H(s.gn())
while(s.l())a=a+c+A.H(s.gn())}return a},
qd(){return A.dj(new Error())},
n6(a,b){var s="microsecond"
if(b>999)throw A.e(A.ac(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.ac(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.cK(b,s,"Time including microseconds is outside valid range"))
return a},
pE(a,b,c,d,e,f){var s=A.nL(a,b,c,d,e,f,0,0,!1)
return new A.aI(s==null?new A.eT(a,b,c,d,e,f,0,0).$0():s,0,!1)},
pF(a,b,c,d,e,f){var s=A.nL(a,b,c,d,e,f,0,0,!0)
return new A.aI(s==null?new A.eT(a,b,c,d,e,f,0,0).$0():s,0,!0)},
n5(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
pG(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
hn(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bk(a){if(a>=10)return""+a
return"0"+a},
hp(a){if(typeof a=="number"||A.ka(a)||a==null)return J.bH(a)
if(typeof a=="string")return JSON.stringify(a)
return A.nJ(a)},
pI(a,b){A.kJ(a,"error",t.K)
A.kJ(b,"stackTrace",t.l)
A.pH(a,b)},
eM(a){return new A.eL(a)},
aA(a,b){return new A.b0(!1,null,b,a)},
cK(a,b,c){return new A.b0(!0,a,b,c)},
dr(a,b,c){return a},
qa(a){var s=null
return new A.d2(s,s,!1,s,s,a)},
i1(a,b){return new A.d2(null,null,!0,a,b,"Value not in range")},
ac(a,b,c,d,e){return new A.d2(b,c,!0,a,d,"Invalid value")},
bT(a,b,c){if(0>a||a>c)throw A.e(A.ac(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.ac(b,a,c,"end",null))
return b}return c},
an(a,b){if(a<0)throw A.e(A.ac(a,0,null,b,null))
return a},
f8(a,b,c,d,e){return new A.f7(b,!0,a,e,"Index out of range")},
aX(a){return new A.eg(a)},
nS(a){return new A.fA(a)},
R(a){return new A.cx(a)},
a_(a){return new A.eR(a)},
ht(a,b,c){return new A.hs(a,b,c)},
cS(a,b){if(a<=0)return new A.bl(b.i("bl<0>"))
if(!b.i("0(c)").b(A.oE()))throw A.e(A.aA("Generator must be supplied or element type must allow integers","generator"))
return new A.em(a,A.oE(),b.i("em<0>"))},
pN(a,b,c){var s,r
if(A.mF(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.c.v($.aQ,a)
try{A.rx(a,s)}finally{if(0>=$.aQ.length)return A.a($.aQ,-1)
$.aQ.pop()}r=A.nQ(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
m4(a,b,c){var s,r
if(A.mF(a))return b+"..."+c
s=new A.bv(b)
B.c.v($.aQ,a)
try{r=s
r.a=A.nQ(r.a,a,", ")}finally{if(0>=$.aQ.length)return A.a($.aQ,-1)
$.aQ.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
ql(a){return A.j(a)},
rx(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.H(l.gn())
B.c.v(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.c.v(b,A.H(p))
return}r=A.H(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.c.v(b,"...")
return}}q=A.H(p)
r=A.H(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.c.v(b,m)
B.c.v(b,q)
B.c.v(b,r)},
nj(a,b,c,d,e){return new A.b9(a,b.i("@<0>").I(c).I(d).I(e).i("b9<1,2,3,4>"))},
hO(a,b,c,d){var s
if(B.x===c){s=J.aH(a)
b=J.aH(b)
return A.i8(A.bx(A.bx($.h7(),s),b))}if(B.x===d){s=J.aH(a)
b=J.aH(b)
c=J.aH(c)
return A.i8(A.bx(A.bx(A.bx($.h7(),s),b),c))}s=J.aH(a)
b=J.aH(b)
c=J.aH(c)
d=J.aH(d)
d=A.i8(A.bx(A.bx(A.bx(A.bx($.h7(),s),b),c),d))
return d},
t(a){var s,r,q=$.h7()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.X)(a),++r)q=A.bx(q,J.aH(a[r]))
return A.i8(q)},
r_(a,b){return 65536+((a&1023)<<10)+(b&1023)},
eT:function eT(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aI:function aI(a,b,c){this.a=a
this.b=b
this.c=c},
iD:function iD(){},
Y:function Y(){},
eL:function eL(a){this.a=a},
by:function by(){},
b0:function b0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d2:function d2(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
f7:function f7(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
eg:function eg(a){this.a=a},
fA:function fA(a){this.a=a},
cx:function cx(a){this.a=a},
eR:function eR(a){this.a=a},
fi:function fi(){},
ee:function ee(){},
iE:function iE(a){this.a=a},
hs:function hs(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
em:function em(a,b,c){this.a=a
this.b=b
this.$ti=c},
O:function O(a,b,c){this.a=a
this.b=b
this.$ti=c},
a7:function a7(){},
l:function l(){},
fV:function fV(){},
i7:function i7(){this.b=this.a=0},
cw:function cw(a){this.a=a},
fs:function fs(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bv:function bv(a){this.a=a},
hM:function hM(a){this.a=a},
qU(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
qV(a,b,c,d,e){t.Z.a(a)
A.j(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
qW(a,b,c,d,e,f){t.Z.a(a)
A.j(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
or(a){return a==null||A.ka(a)||typeof a=="number"||typeof a=="string"||t.cu.b(a)||t.p.b(a)||t.go.b(a)||t.eJ.b(a)||t.h7.b(a)||t.an.b(a)||t.bv.b(a)||t.B.b(a)||t.gN.b(a)||t.dI.b(a)||t.fd.b(a)},
mG(a){if(A.or(a))return a
return new A.ly(new A.d9(t.hg)).$1(a)},
oV(a,b){var s=new A.ad($.a3,b.i("ad<0>")),r=new A.ei(s,b.i("ei<0>"))
a.then(A.dh(new A.lI(r,b),1),A.dh(new A.lJ(r),1))
return s},
oq(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
oF(a){if(A.oq(a))return a
return new A.kS(new A.d9(t.hg)).$1(a)},
ly:function ly(a){this.a=a},
lI:function lI(a,b){this.a=a
this.b=b},
lJ:function lJ(a){this.a=a},
kS:function kS(a){this.a=a},
oR(a,b,c){A.oD(c,t.r,"T","max")
return Math.max(c.a(a),c.a(b))},
iS:function iS(a){this.a=a},
av(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bT(b,c,B.a.cT(a.byteLength,s))
return J.dp(B.f.gG(a),a.byteOffset+b*s,(c-b)*s)},
qg(a,b,c){return J.lZ(a,b,c)},
eV:function eV(){},
rc(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.ef(l,0,null)},
aJ:function aJ(a){this.a=a},
dJ:function dJ(){this.a=null},
c9:function c9(){},
eZ:function eZ(){},
fM:function fM(){},
fO:function fO(){},
fN:function fN(a,b,c,d,e,f,g,h){var _=this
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
fP:function fP(){},
fQ:function fQ(){},
fR:function fR(){},
fv:function fv(a,b,c,d,e,f,g,h,i){var _=this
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
fw:function fw(a,b,c,d,e,f,g,h,i){var _=this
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
ba:function ba(a,b){this.a=a
this.b=b},
dw:function dw(a){this.a=a},
dx:function dx(a){this.a=a},
dy:function dy(a){this.a=a},
dz:function dz(a){this.a=a},
dA:function dA(a){this.a=a},
dB:function dB(a){this.a=a},
dC:function dC(a,b){this.a=a
this.b=b},
dD:function dD(a){this.a=a},
dE:function dE(a,b){this.a=a
this.b=b},
dF:function dF(a){this.a=a},
dG:function dG(a,b){this.a=a
this.b=b},
dH:function dH(a){this.a=a},
dI:function dI(a){this.a=a},
eS:function eS(a){this.a=a},
di(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.bA.h(0,c)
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
case 1:return B.b.t(B.b.S(a,0,1)*3)
case 2:return B.b.t(B.b.S(a,0,1)*15)
case 3:return B.b.t(B.b.S(a,0,1)*255)
case 4:return B.b.t(B.b.S(a,0,1)*65535)
case 5:return B.b.t(B.b.S(a,0,1)*4294967295)
case 6:return B.b.t(a<0?B.b.S(a,-1,1)*128:B.b.S(a,-1,1)*127)
case 7:return B.b.t(a<0?B.b.S(a,-1,1)*32768:B.b.S(a,-1,1)*32767)
case 8:return B.b.t(a<0?B.b.S(a,-1,1)*2147483648:B.b.S(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
at:function at(a,b){this.a=a
this.b=b},
eX:function eX(a){this.b=null
this.a=a},
h(a,b,c){return new A.eY(a,b)},
eY:function eY(a,b){this.a=a
this.b=b},
bp:function bp(a){this.a=a},
bK:function bK(a,b){this.a=a
this.b=b},
n8(a){var s=new Uint32Array(1)
s[0]=a
return new A.bL(s)},
bM:function bM(a,b){this.a=a
this.b=b},
cQ:function cQ(){},
bL:function bL(a){this.a=a},
ho:function ho(){},
pS(a,b){return a>0?a:a+B.a.ae(1,b)-1},
fd:function fd(a,b){this.a=a
this.b=b},
hE:function hE(a,b,c,d,e,f,g){var _=this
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
iR:function iR(a,b){this.a=a
this.b=b},
hu:function hu(a,b){this.a=a
this.b=b},
dO:function dO(){var _=this
_.e=_.c=_.a=null
_.x=$},
au:function au(){},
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
f2:function f2(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f3:function f3(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f4:function f4(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f5:function f5(a,b,c,d){var _=this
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
dR:function dR(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
f6:function f6(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dS:function dS(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
dT:function dT(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
no(a){return new A.cj(-1,0,-a.c,a)},
cj:function cj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
np(a){return new A.ck(-1,0,-a.c,a)},
ck:function ck(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nq(a){return new A.cl(-1,0,-a.c,a)},
cl:function cl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nr(a){return new A.cm(-1,0,-a.c,a)},
cm:function cm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ns(a){return new A.cn(-1,0,-a.c,a)},
cn:function cn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nt(a){return new A.co(-1,0,-a.c,a)},
co:function co(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nu(a){return new A.cp(-1,0,0,-1,0,a)},
cp:function cp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nv(a){return new A.cq(-1,0,-a.c,a)},
cq:function cq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nw(a){return new A.cr(-1,0,0,-2,0,a)},
cr:function cr(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nx(a){return new A.cs(-1,0,-a.c,a)},
cs:function cs(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ny(a){return new A.ct(-1,0,0,-(a.c<<2>>>0),a)},
ct:function ct(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nz(a){return new A.cu(-1,0,-a.c,a)},
cu:function cu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d1:function d1(){},
n9(a){return new A.hw(a)},
hw:function hw(a){this.a=a},
nm(a){return new A.hS(a,new Uint8Array(8192))},
hS:function hS(a,b){this.a=0
this.b=a
this.c=b},
z:function z(a,b){this.a=a
this.b=b},
bI(a,b){var s,r,q,p,o=a.length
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
hb(a,b,c){var s,r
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
m1(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.cK(l,"key length",null))
s=new A.ha()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.bI(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.a.a7(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.by()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.a.a7(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
mZ(a){return(a<<1^B.a.u(a,7)*283)&255},
pu(a,b){return(B.a.bj(a,b)|B.a.ae(a,32-b))>>>0},
dq:function dq(a){this.a=a},
hd:function hd(a){this.a=a},
ha:function ha(){},
hc:function hc(){},
pC(a){var s=B.a.u(a,16),r=B.a.u(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.b.an(s)<<16|B.b.an(r*0.3)<<8|B.b.an(q*0.3))>>>0},
hh(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.b.az((B.a.u(a,B.bo[s])&255)/255,3))
return B.c.b5(r," ")},
eQ:function eQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
hl:function hl(){},
hk:function hk(){},
hi:function hi(a){this.a=a},
hj:function hj(a){this.a=a},
tC(a,b){return A.aa(A.ay(a,b),new A.lL(a),t.aS)},
t7(a,b,c,d,e){return A.aa(A.ay(a,b),new A.kH(c,e,d),t.p)},
os(a){var s,r,q,p,o,n,m,l,k=A.b([],t.bN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.fp(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.cH(n)
if(m){o=n==null?A.j(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.cH(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.M(o,l==null?A.j(l):l)
break A}k=A.v(B.X)}return k},
h0(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.D(r,0))return!1
try{d.$1(new A.b4(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(r)],s),t.n)}return!0},
rG(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.bs
s=A.bG(a,b)
r=t.H
q=A.E(h,r)
p=A.E(h,h)
for(o=0;o<g;++o)A.h0(a,b,o,new A.kf(p,o,q,c,s))
for(n=q.$ti,m=new A.aM(q,n.i("aM<1,2>")).gp(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.ni([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.B(i)&&j.v(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.m(new A.b2(q,n.i("b2<2>")),r)
return h},
qY(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.nT()
a.Z(b,new A.jE(r,a.a,s),t.P)
if(B.c.ab(r.c,new A.jF())){r=s.b
if(r===s)A.v(new A.bO("Local '' has not been initialized."))
A.r4(a,b,r)}},
rK(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.eK)
for(s=0;s<l;++s)k.push(A.bd(m))
for(s=0;s<l;++s)A.h0(a,b,s,new A.kj(k,s))
r=A.dY(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].ab(0,r.gbl(r)))r.v(0,s)}}while(r.a>q)
k=A.m(r,A.f(r).c)
B.c.bw(k,new A.kk())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.X)(k),++p){o=k[p]
A.h0(a,b,o,new A.kl())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.aU)}},
qJ(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.aq(c4)
c4=c8.h(0,"color")
c4.toString
r=B.b.t(A.aF(c4))
q=A.mu(c8.h(0,"rect"))
c4=t.w
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.Q(a2.a(a1))
while(a1.l())a0.push(A.mu(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.Q(a2.a(a0))
while(a0.l()){a3=A.mu(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.aF(c4)
a4=A.ml(c8.h(0,"changedAt"))
m=A.oA(a4==null?new A.aI(Date.now(),0,!1):new A.aI(A.n6(B.b.t(a4),0),0,!1))
switch(s){case"note":c4=A.ok(q)
break
case"drawing":if(J.ag(o)!==0){c4=n
if(typeof c4!=="number")return c4.e1()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.ag(p)!==0&&J.pq(p,A.t8())
break}if(!c4)throw A.e(B.b1)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.a3.ga0().fm(0,new A.js(s),new A.jt())],c4),a0)
if(J.D(l,0))throw A.e(B.q)
try{k=new A.b4(c5,c6,l)
if(J.D(s,"note")){a1=J.T(q,0)
a2=J.T(q,1)
a3=c7.b0(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.eQ(new A.cg(a5,a6,a5,a6,0),new A.bv(""),B.aD)}else a7=new A.eQ(c7,new A.bv(""),B.aD)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.fg(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.fh(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.X)(h),++a8){i=h[a8]
if(A.ci(c5,J.bi(B.v.gG(new Float32Array(A.F(A.oz(c7,i))))),new A.ju(c5,l,i),a0)===0)A.v(B.q)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.j(l),0,0,A.a1(n)],c4),a0)===0)A.v(B.q)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.D(s,c3)){a1=J.D(s,"underline")?0.92:0.56
j.ff(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.X)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.ag(c)===4
if(b0){g=J.T(c,0)
f=J.T(c,1)
e=J.T(c,2)
d=J.T(c,3)}if(!b0){h=A.R("Pattern matching error")
throw A.e(h)}b0=j
b0.bU(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.T()
if(typeof b2!=="number")return A.N(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.T()
if(typeof b4!=="number")return A.N(b4)
b0.bU(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.T()
if(typeof b1!=="number")return A.N(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.T()
if(typeof b7!=="number")return A.N(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.T()
if(typeof b9!=="number")return A.N(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.T()
if(typeof c1!=="number")return A.N(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.ci(c5,J.bi(B.v.gG(new Float32Array(A.F(A.oz(c7,b))))),new A.jv(c5,l),a0)===0)A.v(B.q)}}h=r
if(typeof h!=="number")return h.c0()
h=B.b.u(h,16)
a1=r
if(typeof a1!=="number")return a1.c0()
a1=B.b.u(a1,8)
a2=r
if(typeof a2!=="number")return a2.fS()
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
if(A.fk(c5,A.b([a1,a2,a9,h],t.u),new A.jw(c5,l),a0)===0)A.v(B.q)
h=c8.h(0,"text")
h.toString
A.aq(h)
a1=A.ao("\\r\\n|\\n")
h=A.aR(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ak(["Contents",h,"T",A.aq(a1),"CreationDate",m,"M",m],a2,a2)
J.mV(a,new A.jx(k))
if(!J.D(s,c3))if(A.mb(c5,A.H(j),new A.jy(c5,l),a0)===0)A.v(B.q)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.j(l)],c4),t.n)}},
mu(a){var s,r,q=A.b([],t.u)
a.toString
s=J.Q(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.aF(r)
q.push(isFinite(r)?r:A.v(B.b0))}return q},
ok(a){var s
t.o.a(a)
s=J.L(a)
return s.h(a,2)>0&&s.h(a,3)>0},
oz(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.L(b),r=0;r<s.gk(b);r+=2){q=a.b0(s.h(b,r),s.h(b,r+1))
B.c.P(o,A.b([q.a,q.b],p))}return o},
r4(a,b,c){var s=t.S,r=A.E(s,s)
s=new A.k_(a,b,a.a)
s.$1(new A.jY(c,r))
A.eJ(a,b,0,!1)
s.$1(new A.jZ(r,c))},
oA(a){var s=B.j.aL(a.fP().fO(),0,19),r=A.ao("[-T:]")
return"D:"+A.aR(s,r,"")+"+00'00'"},
ou(a){var s,r,q,p,o,n,m,l,k,j=A.ao("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").cF(a)
if(j==null)return null
s=new A.ke(j)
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
if(k)return A.pE(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.aa()
s=s.$2(10,0)
if(typeof s!=="number")return A.N(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.pF(r,q,p,o,n-(k*60+s)*l,m).a},
lL:function lL(a){this.a=a},
lK:function lK(a,b){this.a=a
this.b=b},
kH:function kH(a,b,c){this.a=a
this.b=b
this.c=c},
kI:function kI(a,b){this.a=a
this.b=b},
kG:function kG(a){this.a=a},
bX:function bX(a,b,c){this.a=a
this.b=b
this.c=c},
b4:function b4(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
ik:function ik(a){this.a=a},
ix:function ix(a){this.a=a},
iw:function iw(a,b){this.a=a
this.b=b},
ir:function ir(a,b){this.a=a
this.b=b},
iq:function iq(a,b){this.a=a
this.b=b},
io:function io(a){this.a=a},
im:function im(a){this.a=a},
ip:function ip(a){this.a=a},
il:function il(a,b,c){this.a=a
this.b=b
this.c=c},
it:function it(a,b){this.a=a
this.b=b},
iu:function iu(a,b,c){this.a=a
this.b=b
this.c=c},
is:function is(a){this.a=a},
iv:function iv(a){this.a=a},
kf:function kf(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jE:function jE(a,b,c){this.a=a
this.b=b
this.c=c},
jD:function jD(a,b){this.a=a
this.b=b},
jF:function jF(){},
kj:function kj(a,b){this.a=a
this.b=b},
kk:function kk(){},
kl:function kl(){},
js:function js(a){this.a=a},
jt:function jt(){},
ju:function ju(a,b,c){this.a=a
this.b=b
this.c=c},
jv:function jv(a,b){this.a=a
this.b=b},
jw:function jw(a,b){this.a=a
this.b=b},
jx:function jx(a){this.a=a},
jy:function jy(a,b){this.a=a
this.b=b},
k_:function k_(a,b,c){this.a=a
this.b=b
this.c=c},
k1:function k1(a,b){this.a=a
this.b=b},
k0:function k0(a,b){this.a=a
this.b=b},
jY:function jY(a,b){this.a=a
this.b=b},
jZ:function jZ(a,b){this.a=a
this.b=b},
ke:function ke(a){this.a=a},
tj(a){var s,r,q,p,o,n,m=new A.i7()
$.mL()
s=$.mc.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gfi()<2e5))break
if(!a.bP(n))s.push(n);++n}return s},
rl(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.h3(a,"xref",s)))q=116===r&&A.h3(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.h3(a,"endobj",s))return!0}return!1},
rb(a){var s,r,q,p=new A.k8(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
k8:function k8(a){this.a=a},
t3(a,b,c,d){var s,r,q,p,o,n,m,l=c.length
if(l===0)throw A.e(B.be)
q=t.S
s=new A.j4(a,b,A.E(q,t.eI))
try{for(p=t.a,o=0;o<c.length;c.length===l||(0,A.X)(c),++o){r=c[o]
n=J.T(s,r.a)
m=r.b
if(m<0||m>=n.a.j("FPDF_GetPageCount",A.b([n.b],p),q))A.v(A.eW("There is no page "+(m+1)+"."))}l=d?A.rH(s,c):A.of(s,c)
return l}finally{s.aY()}},
mn(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.E(a1,t.bS),a3=t.S,a4=A.E(a1,a3)
for(a1=J.Q(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.M(q,a4.fR(new A.M(q,p),new A.jI(),new A.jJ()))
n=a2.h(0,o)
if(n==null){n=A.E(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aM(a2,a2.$ti.i("aM<1,2>")).gp(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.r3(j,k.ga0()):B.a7
g=new A.jL(l,j,a8,a5,m)
f=A.bd(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.X)(a6),++d){c=a6[d]
if(c.a===q)f.v(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.jM()
a=new A.jN(g,h,b)
if(!a9||f>=i){a.$1(l.a.ga0())
continue}a0=A.b([],a1)
b.$2(l.a.ga0(),new A.jK(j,a0,g))
a.$1(a0)}return m},
og(a,b){var s
for(s=0;s<b;++s)A.oM(a,s,null)},
t1(a,b){return A.aa(A.cZ(a.a),new A.kD(a,b),t.L)},
ob(a){var s,r,q,p,o=a.ar()
for(s=0,r=0;r<2;++r){q=B.bu[r]
for(p=A.h2(o,q,0);p>=0;p=A.h2(o,q,p+1))++s}return s},
h_(a,b,c){var s="FPDF_GetPageCount",r=c.a,q=c.b,p=t.a,o=t.S,n=r.j(s,A.b([q],p),o)
if(A.fl(r,b,new A.k9(r,c,a,b,n),o)===0||r.j(s,A.b([q],p),o)!==n+J.ag(b))throw A.e(B.bc)},
r3(a,b){var s,r,q,p=A.bd(t.S)
for(s=b.gp(b),r=t.P;s.l();){q=s.gn()
a.Z(q,new A.jV(a,p,q),r)}return p},
mo(a,b,c,d){return a.Z(b,new A.k5(a,c,d),t.q)},
oi(a,b){return a.Z(b,new A.k6(a),t.R)},
rH(a,b){return A.aa(A.ay(a.a,B.c.gaI(a.b)),new A.ki(a,b),t.p)},
ra(a){var s=B.H.bm(a.ar())
return A.ao("/Type/Pages(?![A-Za-z])").cs(0,s).ab(0,new A.k7(s))},
ot(a,b){var s,r,q,p,o,n,m=a.a,l=A.rA(b),k=A.m9(b,A.W(b).c).dJ(l),j=A.m(k,A.f(k).c)
B.c.aT(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.X)(j),++q){p=j[q]
o=B.c.bo(b,p)
B.c.fI(b,o)
n=p===0?0:B.c.bo(b,p-1)+1
B.c.dO(b,n,p)
if(o===n)continue
if(A.ci(m,J.bi(B.S.gG(new Int32Array(A.F(A.b([o],s))))),new A.kd(m,a,n),r)===0)throw A.e(B.aS)}return A.m9(j,A.W(j).c)},
rA(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.dZ(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.a.a5(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.c.m(h,s,k[r])}if(o===k.length)B.c.v(k,s)
else B.c.m(k,o,s)}l=A.bd(i)
s=k.length===0?-1:B.c.gaJ(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.v(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
rL(a,b,c,d){var s=a.a,r=d.b,q=t.a,p=t.S,o=d.a.j("FPDF_GetPageCount",A.b([r],q),p),n=t.t
A.mn(a,b,A.b([c],n),d,!1)
A.fl(s,A.b([o],n),new A.km(s,d,c),p)
s.j("FPDFPage_Delete",A.b([r,c+1],q),t.n)},
of(a,b){return A.aa(A.cZ(a.a),new A.k3(a,b),t.p)},
ea:function ea(a,b,c){this.a=a
this.b=b
this.c=c},
j4:function j4(a,b,c){this.a=a
this.b=b
this.c=c},
jI:function jI(){},
jJ:function jJ(){},
jL:function jL(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jQ:function jQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jR:function jR(a){this.a=a},
jM:function jM(){},
jN:function jN(a,b,c){this.a=a
this.b=b
this.c=c},
jP:function jP(a){this.a=a},
jO:function jO(a){this.a=a},
jK:function jK(a,b,c){this.a=a
this.b=b
this.c=c},
jG:function jG(a){this.a=a},
jH:function jH(a){this.a=a},
kD:function kD(a,b){this.a=a
this.b=b},
kC:function kC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k9:function k9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jV:function jV(a,b,c){this.a=a
this.b=b
this.c=c},
k5:function k5(a,b,c){this.a=a
this.b=b
this.c=c},
k4:function k4(a,b,c){this.a=a
this.b=b
this.c=c},
k6:function k6(a){this.a=a},
ki:function ki(a,b){this.a=a
this.b=b},
kg:function kg(){},
kh:function kh(a){this.a=a},
k7:function k7(a){this.a=a},
kd:function kd(a,b,c){this.a=a
this.b=b
this.c=c},
km:function km(a,b,c){this.a=a
this.b=b
this.c=c},
k3:function k3(a,b){this.a=a
this.b=b},
qe(a,b){var s,r=A.b([],t.h0)
for(s=J.Q(b);s.l();)r.push(A.nn(s.gn()))
r=J.m_(a,new A.i4(r),t.ac)
r=A.m(r,r.$ti.i("a5.E"))
return r},
mp(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.b6()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.j(i)],l),k)
if(J.D(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.j(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.j(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.bV(g)
if(o===0)A.v(B.L)}r=new A.eC(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.k.B(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.j(s)],l),h)}}q=i
if(typeof q!=="number")return q.T()
i=q+1}},
mx(a,b,c){return a.Z(b,new A.kB(a,c),t.q)},
tD(a,b){return A.aa(A.ay(a,b),new A.lQ(a),t.aS)},
th(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.E(t.S,t.W)
for(s=a1.length,r=t.eG,q=0;q<a1.length;a1.length===s||(0,A.X)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.c.ad(o,new A.kZ())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.e(B.b9)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.c.v(o,p)}s=new A.l1(a,b,a0,c)
r=new A.l4(c)
o=new A.l7(s,r,c,a1)
n=new A.l5(a,b,r)
d.a=null
l=o.$1$onTop(B.a7)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("Z<1>")
j=new A.l3(d,n.$2(k,new A.Z(c,m)),c)
i=m.i("a8<d.E>")
h=A.m(new A.a8(new A.Z(c,m),m.i("A(d.E)").a(j),i),i.i("d.E"))
if(h.length===0)return k
d.a.P(0,s.$1$1(new A.l_(r,h),t.dc))
s=A.W(h)
r=s.i("a8<1>")
g=A.dY(new A.a8(h,s.i("A(1)").a(j),r),r.i("d.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.mV(n.$2(e,g),new A.l0(d,c))
return e},
qm(a,b,c){var s=new A.af(A.b([],t.t))
s.ed(a,b,c)
return s},
qK(a,b,c){var s,r=A.E(t.C,t.S)
try{b.a_(0,new A.jq(r,a,c))}finally{s=r
new A.b2(s,A.f(s).i("b2<2>")).a_(0,a.a.gfd())}},
qX(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.b7)
s=t.N
r=A.E(s,t.hh)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.X)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.bd(t.I)
for(n=new A.I(r,r.r,r.e,r.$ti.i("I<1>"));n.l();)q.v(0,A.fp(B.c.gaI(n.d.split(":")),null))
m=A.E(s,t.dJ)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.N(0,j))continue
A.mx(a,j,new A.jC(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.b5)
if(m.a!==0)throw A.e(m.gaA().gaI(0).dE(A.pV(m.ga0(),!0,s)))},
qL(a,b,c,d,e){var s=A.r0(a,b,c,d)
if(s.gbT(s))if(e)A.tb(a,b,a,b,s)
else A.oM(a,b,s)
a.Z(b,new A.jr(a,c,e,d),t.P)},
r0(a,b,c,d){return a.Z(b,new A.jT(a,c,d),t.J)},
o7(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.e(A.R(a2))
s=A.b([],t.au)
r=0
a7=t.a
a8=t.S
g=t.n
f=t.u
e=t.i
for(;;){d=r
c=a9.j("FPDFPage_GetAnnotCount",A.b([b0],a7),a8)
if(typeof d!=="number")return d.b6()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.j(r)],a7),a8)
if(J.D(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],a7),a8)
if(J.D(p,20)!==b3||J.D(p,2)||J.D(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.j(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.my(a9,q,b1)
d=J.ag(k)===4
if(d){o=J.T(k,0)
n=J.T(k,1)
m=J.T(k,2)
l=J.T(k,3)}if(!d){d=A.R(a2)
throw A.e(d)}d=a3
c=o
c=Math.max(A.b6(d),A.b6(c))
d=a4
b=n
j=A.b([c,Math.max(A.b6(d),A.b6(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.T()
if(typeof d!=="number")return A.N(d)
c=o
a=m
if(typeof c!=="number")return c.T()
if(typeof a!=="number")return A.N(a)
a=Math.min(b+d,c+a)
c=J.T(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.T()
if(typeof b!=="number")return A.N(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.T()
if(typeof a1!=="number")return A.N(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.T(j,1)],f)
if(J.T(i,0)>0&&J.T(i,1)>0){d=r
c=A.m(j,e)
h=c
J.pi(h,i)
J.dn(s,new A.M(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.j(q)],a7),g)}}d=r
if(typeof d!=="number")return d.T()
r=d+1}return s},
mv(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.L(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.e(A.R("Pattern matching error"))
r=600/a.gcC()
q=600/a.gcA()
p=new A.ko()
if(typeof s!=="number")return s.aa()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.N(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.aa()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.N(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.ce)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.M((h+o)*4,(h+n)*4))}return i},
rt(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
dN:function dN(a,b,c){this.a=a
this.b=b
this.c=c},
bg:function bg(a,b,c){this.a=a
this.b=b
this.c=c},
i4:function i4(a){this.a=a},
i5:function i5(a,b){this.a=a
this.b=b},
i6:function i6(a,b){this.a=a
this.b=b},
eC:function eC(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
jm:function jm(a){this.a=a},
jo:function jo(a){this.a=a},
jn:function jn(a,b){this.a=a
this.b=b},
jp:function jp(a){this.a=a},
jl:function jl(a){this.a=a},
jg:function jg(a){this.a=a},
ji:function ji(a){this.a=a},
jh:function jh(a,b){this.a=a
this.b=b},
jj:function jj(a){this.a=a},
jk:function jk(a){this.a=a},
jf:function jf(){},
ja:function ja(a){this.a=a},
jb:function jb(a){this.a=a},
jd:function jd(a){this.a=a},
je:function je(a){this.a=a},
jc:function jc(a,b){this.a=a
this.b=b},
kB:function kB(a,b){this.a=a
this.b=b},
lQ:function lQ(a){this.a=a},
lO:function lO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lN:function lN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lP:function lP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lM:function lM(a,b){this.a=a
this.b=b},
kZ:function kZ(){},
l1:function l1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
l2:function l2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
l4:function l4(a){this.a=a},
l7:function l7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
l9:function l9(a,b,c){this.a=a
this.b=b
this.c=c},
la:function la(a){this.a=a},
l8:function l8(){},
l5:function l5(a,b,c){this.a=a
this.b=b
this.c=c},
l6:function l6(a,b){this.a=a
this.b=b},
l3:function l3(a,b,c){this.a=a
this.b=b
this.c=c},
l_:function l_(a,b){this.a=a
this.b=b},
l0:function l0(a,b){this.a=a
this.b=b},
af:function af(a){this.a=a
this.b=$},
iU:function iU(a){this.a=a},
iV:function iV(a,b,c){this.a=a
this.b=b
this.c=c},
jq:function jq(a,b,c){this.a=a
this.b=b
this.c=c},
jC:function jC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jB:function jB(a,b,c){this.a=a
this.b=b
this.c=c},
jr:function jr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jT:function jT(a,b,c){this.a=a
this.b=b
this.c=c},
jS:function jS(a,b){this.a=a
this.b=b},
ko:function ko(){},
aT(a,b,c,d,e,f){return new A.B(a,f,c,e,d,b)},
eW(a){return new A.B(B.t,null,null,null,B.e,a)},
ch(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.be(t.p.a(s),A.eF(a.h(0,"password")))},
cZ(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.bf)
return new A.J(a,s,0,null)},
ay(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.e(B.aR)
s=a.bF(k)
B.f.b7(a.ac(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.d0(a,r,new A.hP(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.bQ:B.c0
break
case 5:k=B.aB
break
default:k=B.ck
break}throw A.e(A.aT(k,m,m,B.e,m,m))}return new A.J(a,o,s,r)},
rd(a){var s,r,q,p,o,n,m
for(s=A.h2(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.h2(a,"/XFA",p)){p=s+4
if(p<r){o=new A.ah(" [<")
if(!(p<r))return A.a(a,p)
o=!o.N(o,a[p])}else o=!0
if(o)continue
n=A.rz(a," obj",s)
m=n<0?-1:A.h2(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
h2(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.h3(a,b,r))return r
return-1},
rz(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.h3(a,b,s))return s
return-1},
h3(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
aa(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.aY()}},
bG(a,b){return A.am(a,16,new A.lR(a,b),t.R)},
kb(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
rF(a,b){var s
try{A.ay(a,new A.be(b.a,null)).aY()
return!1}catch(s){if(A.bh(s) instanceof A.B)return!0
else throw s}},
ts(a,b){return A.aa(A.ay(a,b),new A.lt(a,b),t.H)},
B:function B(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
be:function be(a,b){this.a=a
this.b=b},
J:function J(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
hP:function hP(a,b,c){this.a=a
this.b=b
this.c=c},
hR:function hR(a,b){this.a=a
this.b=b},
hQ:function hQ(a){this.a=a},
lR:function lR(a,b){this.a=a
this.b=b},
lt:function lt(a,b){this.a=a
this.b=b},
lu:function lu(a,b){this.a=a
this.b=b},
nn(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.b.t(A.aF(r))
q=a.h(0,"height")
q.toString
return new A.aD(s,r,B.b.t(A.aF(q)))},
oP(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.e(B.an)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.am(j,s,new A.lr(k,j,s,r),t.P)
A.fk(j,d,new A.ls(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.j(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.j(r)],m),t.n)}},
oS(a,b){return A.aa(A.cZ(a.a),new A.lD(a,b),t.S)},
mt(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.fk(a,c,new A.kc(a,r),s)
return r},
oO(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.D(a6,0))throw A.e(B.K)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.ag(m)===6
if(h){s=J.T(m,0)
r=J.T(m,1)
q=J.T(m,2)
p=J.T(m,3)
o=J.T(m,4)
n=J.T(m,5)}if(!h){a5=A.R("Pattern matching error")
throw A.e(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.T()
if(typeof f!=="number")return A.N(f)
e=o
d=q
if(typeof e!=="number")return e.T()
if(typeof d!=="number")return A.N(d)
c=o
b=s
if(typeof c!=="number")return c.T()
if(typeof b!=="number")return A.N(b)
a=q
if(typeof a!=="number")return A.N(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.c.aT(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.T()
if(typeof c!=="number")return A.N(c)
d=n
e=p
if(typeof d!=="number")return d.T()
if(typeof e!=="number")return A.N(e)
f=n
g=r
if(typeof f!=="number")return f.T()
if(typeof g!=="number")return A.N(g)
h=p
if(typeof h!=="number")return A.N(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.c.aT(a2)
k=a2
j=!J.D(A.fk(a3,A.b([J.mW(l),J.mY(k),J.mY(l),J.mW(k)],a0),new A.lq(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.j(a6),196],a4),a5)!==0
if(!j)throw A.e(B.K)
i=A.mt(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.j(a6),A.j(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.j(i)],a4),t.n)
throw A.e(B.K)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.j(a6)],a4),t.n)}},
lx(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.D(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(q)],s),t.n)}},
my(a,b,c){var s,r=null,q=A.am(a,16,new A.kF(a,b),t.o),p=J.L(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.e(A.R("Pattern matching error"))
return c.cB(s,l,m,n)},
mD(a,b){var s=t.S
return A.cS(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).ab(0,new A.lm(a,b))},
ov(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
oj(a,b,c){var s,r,q,p,o
for(s=c.gp(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
oM(a,b,c){var s=a.a
if(!a.Z(b,new A.li(s),t.y))return
A.aa(A.cZ(s),new A.lj(s,b,a,c),t.P)},
tb(a,b,c,d,e){var s=c.a
c.Z(d,new A.kM(e,s,a.Z(b,new A.kN(s,a,e),t.f2),c),t.P)},
oI(a,b){a.Z(b,new A.kY(a.a),t.P)},
mK(a,b){var s=a.length
return s===b.length&&A.cS(s,t.S).ad(0,new A.lU(a,b))},
oG(a,b,c,d){var s=b*c*4
return A.am(a,s,new A.kU(a,b,c,d,s),t.C)},
tx(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
for(s=a.length,r=0;r<600;++r)for(q=r*600,p=0;p<600;++p){o=(q+p)*4
n=B.a.a5(r,6)*100+B.a.a5(p,6)
if(!(n<1e4))return A.a(i,n)
m=i[n]
if(!(o<s))return A.a(a,o)
l=a[o]
k=o+1
if(!(k<s))return A.a(a,k)
k=a[k]
j=o+2
if(!(j<s))return A.a(a,j)
j=a[j]
if(!(n<1e4))return A.a(i,n)
i[n]=m+(l+k+j)}return i},
tw(a,b){return A.cS(1e4,t.S).ad(0,new A.lw(a,b))},
eJ(a,b,c,d){return a.Z(b,new A.kW(a,c,d),t.p)},
mA(a,b,c,d){return A.oH(a,new A.kV(a,b,B.a.a7(-c,4),d))},
oH(a,b){var s=a.a
return A.am(s,144e4,new A.kX(s,b),t.p)},
aD:function aD(a,b,c){this.a=a
this.b=b
this.c=c},
hW:function hW(a){this.a=a},
lr:function lr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ls:function ls(a,b){this.a=a
this.b=b},
lD:function lD(a,b){this.a=a
this.b=b},
lC:function lC(a,b,c){this.a=a
this.b=b
this.c=c},
kc:function kc(a,b){this.a=a
this.b=b},
lq:function lq(a,b){this.a=a
this.b=b},
kF:function kF(a,b){this.a=a
this.b=b},
lm:function lm(a,b){this.a=a
this.b=b},
li:function li(a){this.a=a},
lj:function lj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
le:function le(a,b,c){this.a=a
this.b=b
this.c=c},
lf:function lf(a,b){this.a=a
this.b=b},
ld:function ld(a,b,c){this.a=a
this.b=b
this.c=c},
lg:function lg(a){this.a=a},
lh:function lh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lb:function lb(a,b){this.a=a
this.b=b},
lc:function lc(a,b){this.a=a
this.b=b},
kN:function kN(a,b,c){this.a=a
this.b=b
this.c=c},
kO:function kO(a){this.a=a},
kL:function kL(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kM:function kM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kY:function kY(a){this.a=a},
lU:function lU(a,b){this.a=a
this.b=b},
kU:function kU(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lw:function lw(a,b){this.a=a
this.b=b},
kW:function kW(a,b,c){this.a=a
this.b=b
this.c=c},
kV:function kV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kX:function kX(a,b){this.a=a
this.b=b},
td(a,b,c){return A.aa(A.ay(a,b),new A.kR(c,a),t.p)},
kR:function kR(a,b){this.a=a
this.b=b},
kQ:function kQ(a,b,c){this.a=a
this.b=b
this.c=c},
kP:function kP(a,b,c){this.a=a
this.b=b
this.c=c},
cg:function cg(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
tE(a,b){var s,r,q,p,o,n,m,l,k=A.fu(a),j=A.bd(t.S)
for(s=k.b,r=new A.I(s,s.r,s.e,A.f(s).i("I<1>")),q=t.H,p=k.a;r.l();){o=r.d
if(s.B(o)){n=s.h(0,o)
n.toString
n=new A.ap(p,n)
n.F()
n.F()
n.F()
m=n.a4()}else m=null
if(q.b(m)&&B.cv.N(0,m.h(0,"Subtype"))&&!m.B("Resources"))j.v(0,o)}if(j.a===0)return a
l=A.fu(b.$0())
return A.t0(k,l,new A.lT(k,j,!1,l))},
t0(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.E(d,c),a=A.bd(d)
for(s=a0.b,r=A.f(s),q=new A.I(s,s.r,s.e,r.i("I<1>")),p=t.N,o=t.H,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.B(k)){j=s.h(0,k)
j.toString
j=new A.ap(m,j)
j.F()
j.F()
j.F()
i=j.a4()}else i=null
if(n.B(k)){j=n.h(0,k)
j.toString
j=new A.ap(l,j)
j.F()
j.F()
j.F()
h=j.a4()}else h=null
if(!o.b(i)||!J.D(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.op(a0,i)
f=a2.$3(i,g,A.op(a1,h))
if(A.eI(f)===A.eI(g))continue
j=A.hH(p,c)
j.P(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.bN(f,a)}if(b.a===0)return m
d=A.E(d,t._)
e=new A.c7(d)
e.f9(0,a0,b)
for(c=r.i("Z<1>"),c=a.dJ(A.dY(new A.Z(s,c),c.i("d.E"))),c=A.fL(c,c.r,A.f(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.B(p)){o=n.h(0,p)
o.toString
o=new A.ap(l,o)
o.F()
o.F()
o.F()
o=o.a4()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.m(0,p,A.b([A.av(l,o,m)],q))}}d=a0.d
d===$&&A.P()
return e.aB(d)},
op(a,b){var s,r,q=t.H,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.V){r=s.a
if(o.B(r)){r=o.h(0,r)
r.toString
r=new A.ap(n,r)
r.F()
r.F()
r.F()
r=r.a4()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.V){r=m.a
if(o.B(r)){r=o.h(0,r)
r.toString
r=new A.ap(n,r)
r.F()
r.F()
r.F()
r=r.a4()
m=r}else m=null}++l}return B.by},
rB(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.V)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.Q(k),r=t.H,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.V){n=o.a
if(q.B(n)){n=q.h(0,n)
n.toString
n=new A.ap(p,n)
n.F()
n.F()
n.F()
n=n.a4()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
lT:function lT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tH(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.v(B.b6)
s=$.mO()
if(!s.b.test(c))A.v(B.b_)
if(B.U.a2(c).length>127)A.v(B.aX)}q.a=null
q.b=-4
r=A.aa(A.ay(a,b),new A.lV(q,c,b,a),t.aD)
if(r==null)throw A.e(B.W)
q=p?null:A.q9(c,q.a,q.b)
p=$.dl()
s=t.S
return new A.iW(r,q,new A.d6(p),A.E(s,s),A.b([],t.bT)).fK()},
lV:function lV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qv(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.c.P(n,p)}n.push(41)
return new Uint8Array(A.F(n))},
nZ(){return A.v(B.bd)},
aE(){return A.v(B.W)},
iW:function iW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
iZ:function iZ(a,b){this.a=a
this.b=b},
j_:function j_(){},
iX:function iX(a){this.a=a},
iY:function iY(){},
am(a,b,c,d){var s,r=a.bF(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.j(r)],t.a),t.n)}},
ci(a,b,c,d){return A.am(a,b.length,new A.hV(a,b,c,d),d)},
fl(a,b,c,d){return A.ci(a,J.bi(B.S.gG(new Int32Array(A.F(b)))),c,d)},
fk(a,b,c,d){return A.ci(a,J.bi(B.v.gG(new Float32Array(A.F(b)))),c,d)},
d0(a,b,c,d){var s=A.m(B.U.a2(b),t.S)
s.push(0)
return A.ci(a,new Uint8Array(A.F(s)),c,d)},
mb(a,b,c,d){var s=A.m(new A.ah(b),t.S)
s.push(0)
return A.ci(a,J.bi(B.w.gG(new Uint16Array(A.F(s)))),c,d)},
bS(a,b,c){return B.v.b_(J.pl(B.f.gG(new Uint8Array(A.F(a.ac(b,c*4))))))},
d_(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.am(a,s,new A.hU(b,s,a),t.N)},
fj:function fj(){},
hV:function hV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hU:function hU(a,b,c){this.a=a
this.b=b
this.c=c},
eh:function eh(a,b){this.a=a
this.b=b},
ih:function ih(a,b){this.a=a
this.b=b},
ig:function ig(a,b,c){this.a=a
this.b=b
this.c=c},
ie:function ie(a,b){this.a=a
this.b=b},
id:function id(a,b){this.a=a
this.b=b},
tB(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.e(B.bg)
s=A.oJ(a,B.a1,88)
r=B.r.a2("q "+(B.b.az(c,2)+" 0 0 "+B.b.az(b,2)+" 0 0")+" cm /P Do Q")
q=new A.d6($.dl())
p=A.b([],t.t)
o=new A.lF(q)
n=new A.lE(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.b.az(c,2)+" "+B.b.az(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gk(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.X)(p),++k)o.$1(B.j.cM(B.a.q(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.bs()},
oJ(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.e(B.an)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.a.a5(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.dO()
s.ea(e,B.f.gG(r),0,e,B.n,0,0,B.bi,b,e,0,3,e,e,B.n,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.hE(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.bA(B.ay,B.Y)
q.f=q.bA(B.aw,B.Y)
q.r=q.bA(B.ap,B.as)
q.w=q.bA(B.at,B.ax)
q.eL()
q.e3(a1)
return q.fj(s,a0)},
lF:function lF(a){this.a=a},
lE:function lE(a,b,c){this.a=a
this.b=b
this.c=c},
tI(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.bz.h(0,c)
h.toString
s=A.aa(A.ay(a,b),new A.lW(a),t.dw)
r=s.a
q=s.b
p=A.E(t.S,t.eb)
for(o=A.rQ(a,r).gaH(),o=o.gp(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.qw(r,l)
i=j==null?null:A.rR(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.oy(r,p):A.rY(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
oy(a,b){var s,r,q,p,o,n,m,l,k,j=A.E(t.S,t._),i=new A.c7(j)
for(s=a.b,r=new A.I(s,s.r,s.e,A.f(s).i("I<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.av(q,l,k)],o))}else i.aX(0,n,m.a,m.b)}j=a.d
j===$&&A.P()
return i.aB(j)},
rY(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.oy(c,B.bw)
s=A.aa(A.ay(a,b),new A.kz(a,a0),t.eg)
r=c.b
q=A.f(r)
p=new A.Z(r,q.i("Z<1>")).br(0,B.a9)
o=A.b([],t.t)
for(n=s.b,m=new A.I(n,n.r,n.e,A.f(n).i("I<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.B(j)){i=n.h(0,j)
i.toString
i=new A.ap(k,i)
i.F()
i.F()
i.F()
i=i.a4()}else i=null
i=l.b(i)&&J.D(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.c.aT(o)
if(o.length!==a0.a)throw A.e(B.W)
n=t.S
h=A.hH(n,n)
A.pW(h,new A.Z(a0,A.f(a0).i("Z<1>")),o)
n=A.E(n,t._)
g=new A.c7(n)
for(q=new A.I(r,r.r,r.e,q.i("I<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.B(j))continue
if(r.B(j)){i=r.h(0,j)
i.toString
i=new A.ap(o,i)
i.F()
i.F()
i.F()
f=i.a4()}else f=null
if(!A.mI(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.av(o,i,e)],k))}else{d=l.b(f)&&f.B("Length")
i=A.mJ(f,h)
g.aX(0,j,i,d?c.bx(j):null)}}h.a_(0,new A.kA(s,g,a0))
r=c.d
r===$&&A.P()
return g.aB(r)},
rQ(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.E(a,t._),a1=new A.c7(a0),a2=A.bd(a),a3=b.a=1
for(s=a5.b,r=new A.I(s,s.r,s.e,A.f(s).i("I<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.B(k)){j=s.h(0,k)
j.toString
j=new A.ap(q,j)
j.F()
j.F()
j.F()
i=j.a4()}else i=null
if(n.b(i)&&J.D(i.h(0,"Subtype"),"/Image")){j=A.ak(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.H(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.aX(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.av(q,j,h)],o))}for(k=A.ms(i),j=k.$ti,k=new A.cG(k.a(),j.i("cG<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.r5(a5,h))return B.bx
for(h=h.gaH(),h=h.gp(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.cw.N(0,f))a5.bN(e,a2)
if(f==="UserUnit"){g=b.a
d=A.nI(A.H(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.E(a,t.fY)
if(!l)return c
a=a5.d
a===$&&A.P()
A.aa(A.ay(a4,new A.be(a1.aB(a),null)),new A.ks(b,a4,new A.kt(a4,a2,c)),t.P)
return c},
r5(a,b){return!b.B("G")&&B.c.ab(A.b(["TR","TR2"],t.s),new A.k2(a,b))},
ms(a){return new A.bY(A.rD(a),t.ea)},
rD(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$ms(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.H
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaA()
r=6
return b.dv(o.bM(o,A.oU(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.dv(J.pr(s,A.oU(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
qw(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.H.a(a4)
s=new A.j1(a5,a4)
r=new A.j2(s)
if(J.D(s.$1("ImageMask"),"true")||a4.B("Mask")||a4.B("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.B("Matte")||!J.D(r.$1("SMaskInData"),0))return a3
o=s.$1("ColorSpace")
A:{n=!0
if("/DeviceGray"===o){p=n
break A}m=a3
l=a3
k=!1
if("/DeviceRGB"!==o){j=t.j.b(o)
i=!1
if(j){h=J.L(o)
m=h.gk(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.ag(o)===2){f="/ICCBased"===(k?l:J.T(o,0))
if(f){g=J.T(o,1)
i=g instanceof A.V}}if(i){i=f?g:J.T(o,1)
e=a5.h(0,t.gr.a(i).a)
B:{d=p.b(e)
c=a3
p=!1
if(d){b=e.h(0,"N")
a=b==null
if(a){c=e.B("N")
i=c}else i=!0
if(i)p="1"===b}else{b=a3
a=!1}if(p){p=n
break B}p=!1
if(d){if(b==null)n=a?c:e.B("N")
else n=!0
if(n)p="3"===b}if(p){p=!1
break B}p=a3
break B}break A}p=a3
break A}a0=r.$1("Width")
a1=r.$1("Height")
if(p==null||a0<=0||a1<=0||a0*a1>6e7)return a3
a2=new A.j0(a5,a6,a4,a0,a1,p)
if(a2.cf("/JPXDecode"))return a4.B("Decode")?a3:a2
return B.c.N(B.bq,r.$1("BitsPerComponent"))?a2:a3},
rR(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bx(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.b.an(s*q)):s
n=p?Math.max(1,B.b.an(r*q)):r
if((b.c.B("SMask")?s*r:o*n)>25e6)return j
m=A.r2(a,b,o,n)
if(m==null)return j
l=A.oJ(m,p?B.bm:B.a1,e)
k=!b.cf("/DCTDecode")&&!b.cf("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.e9(o,n,l)},
r2(a,b,c,d){var s,r
if(b.c.B("SMask")){s=A.od(a,b.dz(!0),b.d,b.e)
if(!A.oo(s)){if(!A.rU(s))return null
return c===s.b&&d===s.c?s:A.rO(a,s,c,d)}}r=A.od(a,b.dz(!1),c,d)
return A.oo(r)?r:null},
od(a,b,c,d){return A.aa(A.ay(a,new A.be(b,null)),new A.jX(a,c,d),t.C)},
rO(a,b,c,d){return A.aa(A.cZ(a),new A.kq(a,b,c,d),t.C)},
oc(a,b,c,d){return A.oG(a,c,d,new A.jU(a,b,c,d))},
oo(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
rU(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bT(0,null,B.a.cT(s.byteLength,q))*q
if(B.a.a7(p,4)!==0)A.v(A.aA("The number of bytes to view must be a multiple of 4",null))
o=J.lZ(B.f.gG(s),s.byteOffset+0*q,B.a.a5(p,4))
n=new A.kw(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.p.a8(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.p.b4(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.i(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.p.a8(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.i(m)
m[g]=255}return k!=null},
lW:function lW(a){this.a=a},
kz:function kz(a,b){this.a=a
this.b=b},
ky:function ky(a,b,c){this.a=a
this.b=b
this.c=c},
kx:function kx(a,b,c){this.a=a
this.b=b
this.c=c},
kA:function kA(a,b,c){this.a=a
this.b=b
this.c=c},
kt:function kt(a,b,c){this.a=a
this.b=b
this.c=c},
ku:function ku(a,b,c){this.a=a
this.b=b
this.c=c},
kv:function kv(a,b){this.a=a
this.b=b},
ks:function ks(a,b,c){this.a=a
this.b=b
this.c=c},
kr:function kr(a,b,c){this.a=a
this.b=b
this.c=c},
k2:function k2(a,b){this.a=a
this.b=b},
j0:function j0(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
j1:function j1(a,b){this.a=a
this.b=b},
j2:function j2(a){this.a=a},
jX:function jX(a,b,c){this.a=a
this.b=b
this.c=c},
jW:function jW(a,b,c){this.a=a
this.b=b
this.c=c},
kq:function kq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kp:function kp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jU:function jU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kw:function kw(a){this.a=a},
q9(a,b,c){var s,r,q,p,o,n=A.fr(32),m=new A.i_(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.dq(A.m1(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.a.u(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.c.P(e,new A.ah("Tadb"))
B.c.P(e,A.fr(4))
r=A.eK(k)
q=A.eK(j)
p=A.eK(h)
o=A.eK(g)
return new A.hZ(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.eK(A.nM(f,new Uint8Array(16),e))+">>")},
nM(a,b,c){var s,r=A.m(b,t.S)
B.c.P(r,c)
s=new Uint8Array(A.F(r))
a.cD(s)
return B.f.c3(s,16)},
nN(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.m(a,f)
B.c.P(e,b)
B.c.P(e,c)
s=new Uint8Array(A.F(B.ad.a2(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.m(a,f)
B.c.P(p,s)
B.c.P(p,c)
o=A.m1(A.av(s,0,16))
n=A.av(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.c.P(m,p)
p=A.m(n,f)
B.c.P(p,m)
k=new Uint8Array(A.F(p))
new A.dq(o).cD(k)
j=new Uint8Array(k.subarray(16,A.mm(16,null,k.length)))
p=A.ae(j)
o=new A.bw(j,0,16,p.i("bw<y.E>"))
o.cU(j,0,16,p.i("y.E"))
i=B.a.a7(o.br(0,new A.i0()),3)
o=[B.ad,B.aN,B.aO]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.dJ()
g=o.bb(h)
if(g.w)A.v(A.R("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.cX(j,0,p)
g.aY()
s=new Uint8Array(A.F(h.a.a))
if(q>=64){if(p===0)A.v(A.aC())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.mm(0,32,s.length)))}},
fr(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.p2().fG(4294967296))
return J.bi(B.p.gG(new Uint32Array(A.F(r))))},
eK(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
hZ:function hZ(a,b){this.a=a
this.b=b},
i_:function i_(a){this.a=a},
i0:function i0(){},
fu(a){var s=t.S
s=new A.aV(a,A.E(s,s),A.E(s,s))
s.eb(a)
return s},
eI(a){var s,r,q,p
A:{if(a instanceof A.V){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaH(),r=r.gp(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.H(p)+" "+A.eI(a))}s="<<"+B.c.fA(s)+">>"
break A}if(t.j.b(a)){s="["+J.m_(a,A.tG(),t.N).b5(0," ")+"]"
break A}s=A.H(a)
break A}return s},
mI(a,b){var s
A:{if(a instanceof A.V){s=b.B(a.a)
break A}if(t.f.b(a)){s=a.gaA()
s=s.ab(s,new A.lG(b))
break A}if(t.j.b(a)){s=J.pj(a,new A.lH(b))
break A}s=!1
break A}return s},
mJ(a,b){var s,r,q
A:{if(a instanceof A.V){s=a.a
r=b.h(0,s)
r=new A.V(r==null?s:r)
break A}if(t.f.b(a)){r=a.dU(0,new A.lS(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.Q(a);q.l();)r.push(A.mJ(q.gn(),b))
break A}r=a
break A}return r},
qx(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
V:function V(a){this.a=a},
aV:function aV(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
i2:function i2(){},
c7:function c7(a){this.a=a},
lG:function lG(a){this.a=a},
lH:function lH(a){this.a=a},
lS:function lS(a){this.a=a},
ap:function ap(a,b){this.a=a
this.b=b},
lz(){var s=0,r=A.rC(t.q),q,p,o
var $async$lz=A.t2(function(a,b){if(a===1)return A.qQ(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.qP(A.oV(A.dd(o.pdfAppStartPdfium()),t.X),$async$lz)
case 2:q=t.S
q=new A.lA(new A.eh(A.dd(o.pdfAppPdfium),A.E(q,q)))
if(typeof q=="function")A.v(A.aA("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.qU,q)
p[$.h6()]=q
o.onmessage=p
o.postMessage(A.mG(A.ak(["isReady",!0],t.N,t.y)),A.b([],t.e))
return A.qR(null,r)}})
return A.qS($async$lz,r)},
lA:function lA(a){this.a=a},
oY(a){return v.mangledGlobalNames[a]},
b5(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gK(),l=a.gR(),k=l==null?null:l.gK()
if(k==null)k=a.gK()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.gW():a.h(0,0)
b.m(0,0,A.di(!B.aE.N(0,k)?B.b.aP(r):r,k,m))}else if(n===2){r=s>2?a.gW():a.h(0,0)
b.m(0,0,A.di(!B.aE.N(0,k)?B.b.aP(r):r,k,m))
b.m(0,1,A.di(s===2?a.h(0,1):a.gA(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.di(a.h(0,q),k,m))
else if(s===2){p=A.di(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.di(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.di(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
b7(a,b,c,d){var s,r=null,q=a.gR(),p=q==null?r:q.gK()
if(p==null)p=a.gK()
if(c==null)c=a.gK()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.X()
return q}switch(c.a){case 3:s=new A.dH(new Uint8Array(d))
return A.b5(a,s,0)
case 0:return A.b5(a,new A.dC(d,0),0)
case 1:return A.b5(a,new A.dE(d,0),0)
case 2:q=d<3?1:2
s=new A.dG(d,new Uint8Array(q))
return A.b5(a,s,0)
case 4:s=new A.dD(new Uint16Array(d))
return A.b5(a,s,0)
case 5:s=new A.dF(new Uint32Array(d))
return A.b5(a,s,0)
case 6:s=new A.dB(new Int8Array(d))
return A.b5(a,s,0)
case 7:s=new A.dz(new Int16Array(d))
return A.b5(a,s,0)
case 8:s=new A.dA(new Int32Array(d))
return A.b5(a,s,0)
case 9:s=new A.dw(new Uint16Array(d))
return A.b5(a,s,0)
case 10:s=new A.dx(new Float32Array(d))
return A.b5(a,s,0)
case 11:s=new A.dy(new Float64Array(d))
return A.b5(a,s,0)}},
a2(a){return a.gk(a)<3?a.gE():0.299*a.gE()+0.587*a.gM()+0.114*a.gL()},
bJ(a){var s,r,q,p=$.mN()
p.$flags&2&&A.i(p)
p[0]=a
p=$.pe()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.ab==null)A.as()
r=s>>>23&511
p=$.n7.eQ()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.pJ(s)},
pJ(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.c0(o+(B.a.ae(1,s-1)-1)+(B.a.aD(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
as(){var s,r,q,p,o,n=$.ab
if(n!=null)return n
s=new Uint32Array(65536)
$.ab=J.pm(B.p.gG(s),0,null)
n=new Uint16Array(512)
$.n7.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.pK(r)
n=$.ab
n.toString
return n},
pK(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
tF(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7="file",a8="password",a9="Pattern matching error"
try{s=null
switch(b1){case"inspect":s=A.ts(b0,A.ch(b2.h(0,a7)))
break
case"arrange":r=A.b([],t.aO)
n=b2.h(0,"sources")
n.toString
l=t.j
n=J.Q(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
c=g.h(0,"bytes")
c.toString
J.dn(r,new A.be(i.a(c),A.eF(g.h(0,a8))))}p=A.b([],t.fr)
n=b2.h(0,"pages")
n.toString
n=J.Q(l.a(n))
j=t.r
while(n.l()){o=n.gn()
i=o
i.toString
b=J.mR(l.a(i),j)
i=b.a
g=J.L(i)
c=g.gk(i)===3
a=a6
a0=a6
if(c){a1=b.$ti.y[1]
q=a1.a(g.h(i,0))
a=a1.a(g.h(i,1))
a0=a1.a(g.h(i,2))
a0=a0}else q=a6
if(!c)A.v(A.R(a9))
J.dn(p,new A.ea(J.m0(q),J.m0(a),J.m0(a0)))}n=b2.h(0,"keepDocument")
n.toString
s=A.t3(b0,r,p,A.mk(n))
break
case"pictureToPdf":r=A.nn(b2.h(0,"picture"))
p=b2.h(0,"width")
p.toString
A.aF(p)
n=b2.h(0,"height")
n.toString
s=A.tB(r,A.aF(n),p)
break
case"readFields":s=A.tD(b0,A.ch(b2.h(0,a7)))
break
case"fill":r=A.ch(b2.h(0,a7))
n=A.b([],t.b1)
p=b2.h(0,"values")
p.toString
l=t.j
p=J.Q(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.L(j)
g=i.gk(j)===3
a2=a6
a3=a6
if(g){a4=i.h(j,0)
a2=i.h(j,1)
a3=i.h(j,2)}else a4=a6
if(!g)A.v(A.R(a9))
a4.toString
J.dn(n,new A.dN(A.aq(a4),A.eF(a2),A.o9(a3)))}p=b2.h(0,"stamps")
p.toString
l.a(p)
j=b2.h(0,"pictures")
j.toString
s=A.th(b0,r,n,A.qe(p,l.a(j)))
break
case"readComments":s=A.tC(b0,A.ch(b2.h(0,a7)))
break
case"changeComments":r=A.ch(b2.h(0,a7))
l=A.b([],t.e2)
p=b2.h(0,"added")
p.toString
n=t.j
p=J.Q(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.dn(l,i.a(g))}p=b2.h(0,"texts")
p.toString
g=t.N
p=i.a(p).ct(0,g,g)
i=b2.h(0,"removed")
i.toString
j=A.dY(J.mR(n.a(i),g),g)
s=A.t7(b0,r,l,j,p)
break
case"shrink":r=A.ch(b2.h(0,a7))
p=b2.h(0,"quality")
p.toString
s=A.tI(b0,r,A.aq(p))
break
case"crop":r=A.ch(b2.h(0,a7))
i=A.E(t.S,t.o)
p=b2.h(0,"areas")
p.toString
n=t.j
p=J.Q(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.T(n.a(j),0)
j.toString
j=B.b.t(A.aF(j))
g=A.b([],l)
c=J.T(h,1)
c.toString
c=J.Q(n.a(c))
while(c.l()){f=c.gn()
a1=f
a1.toString
J.dn(g,A.aF(a1))}J.dm(i,j,g)}s=A.td(b0,r,i)
break
case"setPassword":r=A.ch(b2.h(0,a7))
p=A.eF(b2.h(0,a8))
n=b2.h(0,"onlyForThisApp")
n.toString
s=A.tH(b0,r,p,A.mk(n))
break
default:r=A.cK(b1,"method",a6)
s=A.v(r)}e=s
s=A.ak(["value",e],t.N,t.X)
return s}catch(a5){s=A.bh(a5)
if(s instanceof A.B){d=s
s=d
return A.ak(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else throw a5}}},B={}
var w=[A,J,B]
var $={}
A.m5.prototype={}
J.fa.prototype={
O(a,b){return a===b},
gD(a){return A.eb(a)},
q(a){return"Instance of '"+A.fo(a)+"'"},
ga3(a){return A.bF(A.mq(this))}}
J.fc.prototype={
q(a){return String(a)},
gD(a){return a?519018:218159},
ga3(a){return A.bF(t.y)},
$iS:1,
$iA:1}
J.dU.prototype={
O(a,b){return null==b},
q(a){return"null"},
gD(a){return 0},
$iS:1,
$ia7:1}
J.dW.prototype={$ia0:1}
J.bP.prototype={
gD(a){return 0},
q(a){return String(a)}}
J.fm.prototype={}
J.bA.prototype={}
J.bq.prototype={
q(a){var s=a[$.p0()]
if(s==null)s=a[$.h6()]
if(s==null)return this.e8(a)
return"JavaScript function for "+J.bH(s)},
$ibn:1}
J.cV.prototype={
gD(a){return 0},
q(a){return String(a)}}
J.cW.prototype={
gD(a){return 0},
q(a){return String(a)}}
J.G.prototype={
bK(a,b){return new A.bj(a,A.W(a).i("@<1>").I(b).i("bj<1,2>"))},
v(a,b){A.W(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
fI(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.i1(b,null))
return a.splice(b,1)[0]},
dO(a,b,c){A.W(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.i1(b,null))
a.splice(b,0,c)},
fJ(a,b){A.W(a).i("A(1)").a(b)
a.$flags&1&&A.i(a,16)
this.eT(a,b,!0)},
eT(a,b,c){var s,r,q,p,o
A.W(a).i("A(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.a_(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
b1(a,b){var s=A.W(a)
return new A.a8(a,s.i("A(1)").a(b),s.i("a8<1>"))},
bM(a,b,c){var s=A.W(a)
return new A.bm(a,s.I(c).i("d<1>(2)").a(b),s.i("@<1>").I(c).i("bm<1,2>"))},
P(a,b){var s
A.W(a).i("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.eg(a,b)
return}for(s=J.Q(b);s.l();)a.push(s.gn())},
eg(a,b){var s,r
t.gn.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.a_(a))
for(r=0;r<s;++r)a.push(b[r])},
bk(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a_(a,b){var s,r
A.W(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.a_(a))}},
aQ(a,b,c){var s=A.W(a)
return new A.bs(a,s.I(c).i("1(2)").a(b),s.i("@<1>").I(c).i("bs<1,2>"))},
b5(a,b){var s,r=A.dZ(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.H(a[s]))
return r.join(b)},
fA(a){return this.b5(a,"")},
am(a,b){return A.d3(a,b,null,A.W(a).c)},
Y(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
c3(a,b){var s=a.length
if(b>s)throw A.e(A.ac(b,0,s,"start",null))
if(b===s)return A.b([],A.W(a))
return A.b(a.slice(b,s),A.W(a))},
gaI(a){if(a.length>0)return a[0]
throw A.e(A.aC())},
gaJ(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.aC())},
gcQ(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.aC())
throw A.e(A.pL())},
a8(a,b,c,d,e){var s,r,q,p
A.W(a).i("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bT(b,c,a.length)
s=c-b
if(s===0)return
A.an(e,"skipCount")
r=A.f(d)
r=A.dt(J.cJ(d.a,e),r.c,r.y[1])
r=A.m(r,A.f(r).i("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.na())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
ab(a,b){var s,r
A.W(a).i("A(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.a_(a))}return!1},
ad(a,b){var s,r
A.W(a).i("A(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.a_(a))}return!0},
bw(a,b){var s,r,q,p,o,n=A.W(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.rj()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.e1()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.dh(b,2))
if(p>0)this.eU(a,p)},
aT(a){return this.bw(a,null)},
eU(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bo(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.D(a[s],b))return s}return-1},
N(a,b){var s
for(s=0;s<a.length;++s)if(J.D(a[s],b))return!0
return!1},
gH(a){return a.length===0},
q(a){return A.m4(a,"[","]")},
gp(a){return new J.c4(a,a.length,A.W(a).i("c4<1>"))},
gD(a){return A.eb(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.ac(b,0,null,"newLength",null))
if(b>a.length)A.W(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.e(A.h1(a,b))
return a[b]},
m(a,b,c){A.W(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.h1(a,b))
a[b]=c},
$iai:1,
$iu:1,
$id:1,
$ik:1}
J.fb.prototype={
fQ(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fo(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.hD.prototype={}
J.c4.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.X(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iq:1}
J.cb.prototype={
au(a,b){var s
A.aF(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gbS(b)
if(this.gbS(a)===s)return 0
if(this.gbS(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbS(a){return a===0?1/a<0:a<0},
t(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aX(""+a+".toInt()"))},
ap(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.aX(""+a+".ceil()"))},
aP(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.aX(""+a+".floor()"))},
an(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aX(""+a+".round()"))},
S(a,b,c){if(this.au(b,c)>0)throw A.e(A.c0(b))
if(this.au(a,b)<0)return b
if(this.au(a,c)>0)return c
return a},
az(a,b){var s
if(b>20)throw A.e(A.ac(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gbS(a))return"-"+s
return s},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a7(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
cT(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dn(a,b)},
a5(a,b){return(a|0)===a?a/b|0:this.dn(a,b)},
dn(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aX("Result of truncating division is "+A.H(s)+": "+A.H(a)+" ~/ "+b))},
ae(a,b){if(b<0)throw A.e(A.c0(b))
return b>31?0:a<<b>>>0},
f_(a,b){return b>31?0:a<<b>>>0},
c0(a,b){var s
if(b<0)throw A.e(A.c0(b))
if(a>0)s=this.bj(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
u(a,b){var s
if(a>0)s=this.bj(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aD(a,b){if(0>b)throw A.e(A.c0(b))
return this.bj(a,b)},
bj(a,b){return b>31?0:a>>>b},
ga3(a){return A.bF(t.r)},
$ib1:1,
$io:1,
$ip:1}
J.cT.prototype={
e2(a){return-a},
gdF(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a5(q,4294967296)
s+=32}return s-Math.clz32(q)},
ga3(a){return A.bF(t.S)},
$iS:1,
$ic:1}
J.dV.prototype={
ga3(a){return A.bF(t.i)},
$iS:1}
J.bN.prototype={
cs(a,b){return new A.fT(b,a,0)},
fk(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.bc(a,r-s)},
e4(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cU){s=b.e
s=!(s==null?b.e=b.es():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.ez(a,b)}},
ez(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.mQ(b,a),s=s.gp(s),r=0,q=1;s.l();){p=s.gn()
o=p.gc1()
n=p.gbL()
q=n-o
if(q===0&&r===o)continue
B.c.v(m,this.aL(a,r,o))
r=n}if(r<a.length||q>0)B.c.v(m,this.bc(a,r))
return m},
aL(a,b,c){return a.substring(b,A.bT(b,c,a.length))},
bc(a,b){return this.aL(a,b,null)},
dW(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.pQ(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.pR(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aa(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.aM)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cM(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aa(c,s)+a},
dR(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.e(A.ac(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
fB(a,b){return this.dR(a,b,null)},
N(a,b){return A.tJ(a,b,0)},
au(a,b){var s
A.aq(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
q(a){return a},
gD(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga3(a){return A.bF(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.e(A.h1(a,b))
return a[b]},
$iai:1,
$iS:1,
$ib1:1,
$ihT:1,
$in:1}
A.d6.prototype={
v(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
t.L.a(b)
s=J.L(b)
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
B.f.al(l,0,o,p)
i.b=l
p=l}if(t.p.b(b))B.f.al(p,i.a,q,b)
else for(k=0;k<r;++k){p=i.b
o=i.a+k
j=s.h(b,k)
p.$flags&2&&A.i(p)
if(!(o>=0&&o<p.length))return A.a(p,o)
p[o]=j}i.a=q},
bs(){var s,r=this
if(r.a===0)return $.dl()
s=J.dp(B.f.gG(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dl()
return s},
gk(a){return this.a},
$im3:1}
A.ej.prototype={
v(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.F(b))
B.c.v(this.b,s)
this.a=this.a+s.length},
bs(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dl()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.c.bk(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.X)(s),++o,p=m){n=s[o]
m=p+n.length
B.f.al(q,p,m,n)}l.a=0
B.c.bk(s)
return q},
gk(a){return this.a},
$im3:1}
A.bW.prototype={
gp(a){return new A.du(J.Q(this.gaN()),A.f(this).i("du<1,2>"))},
gk(a){return J.ag(this.gaN())},
gH(a){return J.mX(this.gaN())},
am(a,b){var s=A.f(this)
return A.dt(J.cJ(this.gaN(),b),s.c,s.y[1])},
Y(a,b){return A.f(this).y[1].a(J.h9(this.gaN(),b))},
N(a,b){return J.mT(this.gaN(),b)},
q(a){return J.bH(this.gaN())}}
A.du.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iq:1}
A.c5.prototype={
gaN(){return this.a}}
A.el.prototype={$iu:1}
A.ek.prototype={
h(a,b){return this.$ti.y[1].a(J.T(this.a,b))},
m(a,b,c){var s=this.$ti
J.dm(this.a,b,s.c.a(s.y[1].a(c)))},
a8(a,b,c,d,e){var s=this.$ti
J.pt(this.a,b,c,A.dt(s.i("d<2>").a(d),s.y[1],s.c),e)},
al(a,b,c,d){return this.a8(0,b,c,d,0)},
$iu:1,
$ik:1}
A.bj.prototype={
bK(a,b){return new A.bj(this.a,this.$ti.i("@<1>").I(b).i("bj<1,2>"))},
gaN(){return this.a}}
A.b9.prototype={
ct(a,b,c){return new A.b9(this.a,this.$ti.i("@<1,2>").I(b).I(c).i("b9<1,2,3,4>"))},
B(a){return this.a.B(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
P(a,b){var s=this.$ti
this.a.P(0,new A.b9(s.i("w<3,4>").a(b),s.i("b9<3,4,1,2>")))},
a_(a,b){this.a.a_(0,new A.hg(this,this.$ti.i("~(3,4)").a(b)))},
ga0(){var s=this.$ti
return A.dt(this.a.ga0(),s.c,s.y[2])},
gaA(){var s=this.$ti
return A.dt(this.a.gaA(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
gaH(){var s=this.a.gaH(),r=this.$ti.i("O<3,4>"),q=A.f(s)
return A.hL(s,q.I(r).i("1(d.E)").a(new A.hf(this)),q.i("d.E"),r)}}
A.hg.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.hf.prototype={
$1(a){var s=this.a.$ti
s.i("O<1,2>").a(a)
return new A.O(s.y[2].a(a.a),s.y[3].a(a.b),s.i("O<3,4>"))},
$S(){return this.a.$ti.i("O<3,4>(O<1,2>)")}}
A.bO.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.ah.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.i3.prototype={}
A.u.prototype={}
A.a5.prototype={
gp(a){var s=this
return new A.cd(s,s.gk(s),A.f(s).i("cd<a5.E>"))},
gH(a){return this.gk(this)===0},
N(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.D(r.Y(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.a_(r))}return!1},
ad(a,b){var s,r,q=this
A.f(q).i("A(a5.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.Y(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.a_(q))}return!0},
ab(a,b){var s,r,q=this
A.f(q).i("A(a5.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.Y(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.a_(q))}return!1},
b5(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.H(p.Y(0,0))
if(o!==p.gk(p))throw A.e(A.a_(p))
for(r=s,q=1;q<o;++q){r=r+b+A.H(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.a_(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.H(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.a_(p))}return r.charCodeAt(0)==0?r:r}},
b1(a,b){return this.e7(0,A.f(this).i("A(a5.E)").a(b))},
aQ(a,b,c){var s=A.f(this)
return new A.bs(this,s.I(c).i("1(a5.E)").a(b),s.i("@<a5.E>").I(c).i("bs<1,2>"))},
br(a,b){var s,r,q,p=this
A.f(p).i("a5.E(a5.E,a5.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.aC())
r=p.Y(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.Y(0,q))
if(s!==p.gk(p))throw A.e(A.a_(p))}return r},
am(a,b){return A.d3(this,b,null,A.f(this).i("a5.E"))},
aw(a,b){var s=A.m(this,A.f(this).i("a5.E"))
return s},
b_(a){return this.aw(0,!0)}}
A.bw.prototype={
cU(a,b,c,d){var s,r=this.b
A.an(r,"start")
s=this.c
if(s!=null){A.an(s,"end")
if(r>s)throw A.e(A.ac(r,0,s,"start",null))}},
geA(){var s=J.ag(this.a),r=this.c
if(r==null||r>s)return s
return r},
gf0(){var s=J.ag(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.ag(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
Y(a,b){var s=this,r=s.gf0()+b
if(b<0||r>=s.geA())throw A.e(A.f8(b,s.gk(0),s,null,"index"))
return J.h9(s.a,r)},
am(a,b){var s,r,q=this
A.an(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bl(q.$ti.i("bl<1>"))
return A.d3(q.a,s,r,q.$ti.c)},
fL(a,b){var s,r,q,p=this
A.an(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.d3(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.d3(p.a,r,q,p.$ti.c)}},
aw(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.L(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.hC(0,n):J.nb(0,n)}r=A.dZ(s,m.Y(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.c.m(r,q,m.Y(n,o+q))
if(m.gk(n)<l)throw A.e(A.a_(p))}return r},
b_(a){return this.aw(0,!0)}}
A.cd.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.L(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.a_(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.Y(q,s);++r.c
return!0},
$iq:1}
A.br.prototype={
gp(a){var s=this.a
return new A.ce(s.gp(s),this.b,A.f(this).i("ce<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
Y(a,b){var s=this.a
return this.b.$1(s.Y(s,b))}}
A.c6.prototype={$iu:1}
A.ce.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iq:1}
A.bs.prototype={
gk(a){return J.ag(this.a)},
Y(a,b){return this.b.$1(J.h9(this.a,b))}}
A.a8.prototype={
gp(a){return new A.cy(J.Q(this.a),this.b,this.$ti.i("cy<1>"))},
aQ(a,b,c){var s=this.$ti
return new A.br(this,s.I(c).i("1(2)").a(b),s.i("@<1>").I(c).i("br<1,2>"))}}
A.cy.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iq:1}
A.bm.prototype={
gp(a){return new A.dM(J.Q(this.a),this.b,B.aa,this.$ti.i("dM<1,2>"))}}
A.dM.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.Q(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iq:1}
A.bu.prototype={
am(a,b){A.dr(b,"count",t.S)
A.an(b,"count")
return new A.bu(this.a,this.b+b,A.f(this).i("bu<1>"))},
gp(a){var s=this.a
return new A.ed(s.gp(s),this.b,A.f(this).i("ed<1>"))}}
A.cP.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
am(a,b){A.dr(b,"count",t.S)
A.an(b,"count")
return new A.cP(this.a,this.b+b,this.$ti)},
$iu:1}
A.ed.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iq:1}
A.bl.prototype={
gp(a){return B.aa},
gH(a){return!0},
gk(a){return 0},
Y(a,b){throw A.e(A.ac(b,0,0,"index",null))},
N(a,b){return!1},
ad(a,b){this.$ti.i("A(1)").a(b)
return!0},
ab(a,b){this.$ti.i("A(1)").a(b)
return!1},
b1(a,b){this.$ti.i("A(1)").a(b)
return this},
aQ(a,b,c){this.$ti.I(c).i("1(2)").a(b)
return new A.bl(c.i("bl<0>"))},
am(a,b){A.an(b,"count")
return this},
aw(a,b){var s=J.hC(0,this.$ti.c)
return s},
b_(a){return this.aw(0,!0)}}
A.dK.prototype={
l(){return!1},
gn(){throw A.e(A.aC())},
$iq:1}
A.ca.prototype={
gk(a){return J.ag(this.a)},
gH(a){return J.mX(this.a)},
Y(a,b){return new A.M(b+this.b,J.h9(this.a,b))},
N(a,b){var s,r,q,p=null,o=null,n=!1
if(t.ei.b(b)){s=b.a
if(A.cH(s)){A.j(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.c2()
n=J.cJ(this.a,p-this.b)
q=n.gp(n)
return q.l()&&J.D(q.gn(),o)}return!1},
am(a,b){A.dr(b,"count",t.S)
A.an(b,"count")
return new A.ca(J.cJ(this.a,b),b+this.b,A.f(this).i("ca<1>"))},
gp(a){return new A.aK(J.Q(this.a),this.b,A.f(this).i("aK<1>"))}}
A.cO.prototype={
N(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.ei.b(b)){s=b.a
if(A.cH(s)){A.j(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.c2()
q=o-this.b
m=this.a
p=J.L(m)
return q<p.gk(m)&&J.D(p.Y(m,q),n)}return!1},
am(a,b){A.dr(b,"count",t.S)
A.an(b,"count")
return new A.cO(J.cJ(this.a,b),this.b+b,this.$ti)},
$iu:1}
A.aK.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.M(this.b+s,this.a.gn()):A.v(A.aC())},
$iq:1}
A.ax.prototype={}
A.bV.prototype={
m(a,b,c){A.f(this).i("bV.E").a(c)
throw A.e(A.aX("Cannot modify an unmodifiable list"))},
a8(a,b,c,d,e){A.f(this).i("d<bV.E>").a(d)
throw A.e(A.aX("Cannot modify an unmodifiable list"))},
al(a,b,c,d){return this.a8(0,b,c,d,0)}}
A.d5.prototype={}
A.eD.prototype={}
A.M.prototype={$r:"+(1,2)",$s:1}
A.ev.prototype={$r:"+dictionary,jpeg(1,2)",$s:2}
A.cE.prototype={$r:"+dots,jpeg(1,2)",$s:3}
A.db.prototype={$r:"+height,width(1,2)",$s:4}
A.cF.prototype={$r:"+(1,2,3)",$s:5}
A.cM.prototype={
ct(a,b,c){var s=A.f(this)
return A.nj(this,s.c,s.y[1],b,c)},
gH(a){return this.gk(this)===0},
q(a){return A.ma(this)},
m(a,b,c){var s=A.f(this)
s.c.a(b)
s.y[1].a(c)
A.n4()},
P(a,b){A.f(this).i("w<1,2>").a(b)
A.n4()},
gaH(){return new A.bY(this.fl(),A.f(this).i("bY<O<1,2>>"))},
fl(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaH(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga0(),o=o.gp(o),n=A.f(s),m=n.y[1],n=n.i("O<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.O(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
dU(a,b,c,d){var s=A.E(c,d)
this.a_(0,new A.hm(this,A.f(this).I(c).I(d).i("O<1,2>(3,4)").a(b),s))
return s},
$iw:1}
A.hm.prototype={
$2(a,b){var s=A.f(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.f(this.a).i("~(1,2)")}}
A.aB.prototype={
gk(a){return this.b.length},
gda(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
B(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.B(b))return null
return this.b[this.a[b]]},
a_(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.gda()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga0(){return new A.cB(this.gda(),this.$ti.i("cB<1>"))},
gaA(){return new A.cB(this.b,this.$ti.i("cB<2>"))}}
A.cB.prototype={
gk(a){return this.a.length},
gH(a){return 0===this.a.length},
gp(a){var s=this.a
return new A.bB(s,s.length,this.$ti.i("bB<1>"))}}
A.bB.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iq:1}
A.bc.prototype={
aM(){var s=this,r=s.$map
if(r==null){r=new A.cc(s.$ti.i("cc<1,2>"))
A.oL(s.a,r)
s.$map=r}return r},
B(a){return this.aM().B(a)},
h(a,b){return this.aM().h(0,b)},
a_(a,b){this.$ti.i("~(1,2)").a(b)
this.aM().a_(0,b)},
ga0(){var s=this.aM()
return new A.Z(s,A.f(s).i("Z<1>"))},
gaA(){var s=this.aM()
return new A.b2(s,A.f(s).i("b2<2>"))},
gk(a){return this.aM().a}}
A.cN.prototype={
v(a,b){A.f(this).c.a(b)
A.pD()}}
A.bb.prototype={
gk(a){return this.b},
gH(a){return this.b===0},
gbT(a){return this.b!==0},
gp(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bB(s,s.length,r.$ti.i("bB<1>"))},
N(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bo.prototype={
gk(a){return this.a.length},
gH(a){return this.a.length===0},
gbT(a){return this.a.length!==0},
gp(a){var s=this.a
return new A.bB(s,s.length,this.$ti.i("bB<1>"))},
aM(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cc(o.$ti.i("cc<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.X)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
N(a,b){return this.aM().B(b)}}
A.f9.prototype={
O(a,b){if(b==null)return!1
return b instanceof A.cR&&this.a.O(0,b.a)&&A.mC(this)===A.mC(b)},
gD(a){return A.hO(this.a,A.mC(this),B.x,B.x)},
q(a){var s=B.c.b5([A.bF(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+s+">")}}
A.cR.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.tu(A.kK(this.a),this.$ti)}}
A.hX.prototype={
$0(){return B.b.aP(1000*this.a.now())},
$S:13}
A.ec.prototype={}
A.i9.prototype={
av(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.e9.prototype={
q(a){return"Null check operator used on a null value"}}
A.fe.prototype={
q(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fB.prototype={
q(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.hN.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dL.prototype={}
A.ex.prototype={
q(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibU:1}
A.aw.prototype={
q(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.oZ(r==null?"unknown":r)+"'"},
$ibn:1,
gfT(){return this},
$C:"$1",
$R:1,
$D:null}
A.eO.prototype={$C:"$0",$R:0}
A.eP.prototype={$C:"$2",$R:2}
A.fz.prototype={}
A.fx.prototype={
q(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.oZ(s)+"'"}}
A.cL.prototype={
O(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cL))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.h4(this.a)^A.eb(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fo(this.a)+"'")}}
A.ft.prototype={
q(a){return"RuntimeError: "+this.a}}
A.aU.prototype={
gk(a){return this.a},
gH(a){return this.a===0},
ga0(){return new A.Z(this,A.f(this).i("Z<1>"))},
gaA(){return new A.b2(this,A.f(this).i("b2<2>"))},
gaH(){return new A.aM(this,A.f(this).i("aM<1,2>"))},
B(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.ft(a)},
ft(a){var s=this.d
if(s==null)return!1
return this.bp(this.cW(s,a),a)>=0},
P(a,b){A.f(this).i("w<1,2>").a(b).a_(0,new A.hF(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.fu(b)},
fu(a){var s,r,q=this.d
if(q==null)return null
s=this.cW(q,a)
r=this.bp(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.f(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.cV(s==null?q.b=q.cg():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.cV(r==null?q.c=q.cg():r,b,c)}else q.fw(b,c)},
fw(a,b){var s,r,q,p,o=this,n=A.f(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.cg()
r=o.bR(a)
q=s[r]
if(q==null)s[r]=[o.ci(a,b)]
else{p=o.bp(q,a)
if(p>=0)q[p].b=b
else q.push(o.ci(a,b))}},
aR(a,b){var s=this
if(typeof b=="string")return s.dj(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.dj(s.c,b)
else return s.fv(b)},
fv(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bR(a)
r=n[s]
q=o.bp(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.ds(p)
if(r.length===0)delete n[s]
return p.b},
a_(a,b){var s,r,q=this
A.f(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.a_(q))
s=s.c}},
cV(a,b,c){var s,r=A.f(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ci(b,c)
else s.b=c},
dj(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.ds(s)
delete a[b]
return s.b},
dc(){this.r=this.r+1&1073741823},
ci(a,b){var s=this,r=A.f(s),q=new A.hG(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.dc()
return q},
ds(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.dc()},
bR(a){return J.aH(a)&1073741823},
cW(a,b){return a[this.bR(b)]},
bp(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
q(a){return A.ma(this)},
cg(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$im7:1}
A.hF.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.f(this.a).i("~(1,2)")}}
A.hG.prototype={}
A.Z.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.I(s,s.r,s.e,this.$ti.i("I<1>"))},
N(a,b){return this.a.B(b)},
a_(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.e(A.a_(s))
r=r.c}}}
A.I.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a_(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iq:1}
A.b2.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.aj(s,s.r,s.e,this.$ti.i("aj<1>"))},
a_(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.e(A.a_(s))
r=r.c}}}
A.aj.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a_(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iq:1}
A.aM.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.dX(s,s.r,s.e,this.$ti.i("dX<1,2>"))}}
A.dX.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a_(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.O(s.a,s.b,r.$ti.i("O<1,2>"))
r.c=s.c
return!0}},
$iq:1}
A.cc.prototype={
bR(a){return A.t9(a)&1073741823},
bp(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1}}
A.ln.prototype={
$1(a){return this.a(a)},
$S:44}
A.lo.prototype={
$2(a,b){return this.a(a,b)},
$S:45}
A.lp.prototype={
$1(a){return this.a(A.aq(a))},
$S:40}
A.aP.prototype={
q(a){return this.dr(!1)},
dr(a){var s,r,q,p,o,n=this.eF(),m=this.cd(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.nJ(o):l+A.H(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
eF(){var s,r=this.$s
while($.j3.length<=r)B.c.v($.j3,null)
s=$.j3[r]
if(s==null){s=this.er()
B.c.m($.j3,r,s)}return s},
er(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.hB(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.c.m(j,q,r[s])}}j=A.pU(j,!1,k)
j.$flags=3
return j}}
A.bC.prototype={
cd(){return[this.a,this.b]},
O(a,b){if(b==null)return!1
return b instanceof A.bC&&this.$s===b.$s&&J.D(this.a,b.a)&&J.D(this.b,b.b)},
gD(a){return A.hO(this.$s,this.a,this.b,B.x)}}
A.da.prototype={
cd(){return[this.a,this.b,this.c]},
O(a,b){var s=this
if(b==null)return!1
return b instanceof A.da&&s.$s===b.$s&&J.D(s.a,b.a)&&J.D(s.b,b.b)&&J.D(s.c,b.c)},
gD(a){var s=this
return A.hO(s.$s,s.a,s.b,s.c)}}
A.cU.prototype={
q(a){return"RegExp/"+this.a+"/"+this.b.flags},
gdd(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.nd(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
es(){var s,r=this.a
if(!B.j.N(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cF(a){var s=this.b.exec(a)
if(s==null)return null
return new A.eq(s)},
cs(a,b){return new A.fD(this,b,0)},
eD(a,b){var s,r=this.gdd()
if(r==null)r=A.eE(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.eq(s)},
$ihT:1,
$iqb:1}
A.eq.prototype={
gc1(){return this.b.index},
gbL(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$icX:1,
$icv:1}
A.fD.prototype={
gp(a){return new A.fE(this.a,this.b,this.c)}}
A.fE.prototype={
gn(){var s=this.d
return s==null?t.cz.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.eD(l,s)
if(p!=null){m.d=p
o=p.gbL()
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
A.fy.prototype={
gbL(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.e(A.i1(b,null))
return this.c},
$icX:1,
gc1(){return this.a}}
A.fT.prototype={
gp(a){return new A.fU(this.a,this.b,this.c)}}
A.fU.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fy(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iq:1}
A.iC.prototype={
eQ(){var s=this.b
if(s===this)throw A.e(A.nf(""))
return s}}
A.bQ.prototype={
ga3(a){return B.cA},
bJ(a,b,c){A.bE(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dD(a){return this.bJ(a,0,null)},
dB(a,b,c){A.bE(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
bI(a,b,c){A.bE(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dC(a){return this.bI(a,0,null)},
bH(a,b,c){A.bE(a,b,c)
c=B.a.a5(a.byteLength-b,4)
return new Float32Array(a,b,c)},
dA(a){return this.bH(a,0,null)},
bG(a,b,c){var s
A.bE(a,b,c)
s=new DataView(a,b)
return s},
dw(a){return this.bG(a,0,null)},
$iS:1,
$ibQ:1,
$ids:1}
A.cY.prototype={$icY:1}
A.e5.prototype={
gG(a){if(((a.$flags|0)&2)!==0)return new A.fZ(a.buffer)
else return a.buffer},
eM(a,b,c,d){var s=A.ac(b,0,c,d,null)
throw A.e(s)},
d1(a,b,c,d){if(b>>>0!==b||b>c)this.eM(a,b,c,d)}}
A.fZ.prototype={
bJ(a,b,c){var s=A.nl(this.a,b,c)
s.$flags=3
return s},
dD(a){return this.bJ(0,0,null)},
dB(a,b,c){var s=A.q0(this.a,b,c)
s.$flags=3
return s},
bI(a,b,c){var s=A.q1(this.a,b,c)
s.$flags=3
return s},
dC(a){return this.bI(0,0,null)},
bH(a,b,c){var s=A.pZ(this.a,b,c)
s.$flags=3
return s},
dA(a){return this.bH(0,0,null)},
bG(a,b,c){var s=A.pX(this.a,b,c)
s.$flags=3
return s},
dw(a){return this.bG(0,0,null)},
$ids:1}
A.e_.prototype={
ga3(a){return B.cB},
$iS:1,
$im2:1}
A.al.prototype={
gk(a){return a.length},
dl(a,b,c,d,e){var s,r,q=a.length
this.d1(a,b,q,"start")
this.d1(a,c,q,"end")
if(b>c)throw A.e(A.ac(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.aA(e,null))
r=d.length
if(r-e<s)throw A.e(A.R("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iai:1,
$iaL:1}
A.bR.prototype={
h(a,b){A.bD(b,a,a.length)
return a[b]},
m(a,b,c){A.a1(c)
a.$flags&2&&A.i(a)
A.bD(b,a,a.length)
a[b]=c},
a8(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.i(a,5)
if(t.d4.b(d)){this.dl(a,b,c,d,e)
return}this.cS(a,b,c,d,e)},
al(a,b,c,d){return this.a8(a,b,c,d,0)},
$iu:1,
$id:1,
$ik:1}
A.aN.prototype={
m(a,b,c){A.j(c)
a.$flags&2&&A.i(a)
A.bD(b,a,a.length)
a[b]=c},
a8(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.eB.b(d)){this.dl(a,b,c,d,e)
return}this.cS(a,b,c,d,e)},
al(a,b,c,d){return this.a8(a,b,c,d,0)},
$iu:1,
$id:1,
$ik:1}
A.e0.prototype={
ga3(a){return B.cC},
$iS:1,
$ihq:1}
A.e1.prototype={
ga3(a){return B.cD},
$iS:1,
$ihr:1}
A.e2.prototype={
ga3(a){return B.cE},
h(a,b){A.bD(b,a,a.length)
return a[b]},
$iS:1,
$ihy:1}
A.e3.prototype={
ga3(a){return B.cF},
h(a,b){A.bD(b,a,a.length)
return a[b]},
$iS:1,
$ihz:1}
A.e4.prototype={
ga3(a){return B.cG},
h(a,b){A.bD(b,a,a.length)
return a[b]},
$iS:1,
$ihA:1}
A.e6.prototype={
ga3(a){return B.cI},
h(a,b){A.bD(b,a,a.length)
return a[b]},
$iS:1,
$iib:1}
A.e7.prototype={
ga3(a){return B.cJ},
h(a,b){A.bD(b,a,a.length)
return a[b]},
$iS:1,
$id4:1}
A.e8.prototype={
ga3(a){return B.cK},
gk(a){return a.length},
h(a,b){A.bD(b,a,a.length)
return a[b]},
$iS:1,
$iic:1}
A.cf.prototype={
ga3(a){return B.cL},
gk(a){return a.length},
h(a,b){A.bD(b,a,a.length)
return a[b]},
cR(a,b,c){return new Uint8Array(a.subarray(b,A.mm(b,c,a.length)))},
c3(a,b){return this.cR(a,b,null)},
$iS:1,
$icf:1,
$iK:1}
A.er.prototype={}
A.es.prototype={}
A.et.prototype={}
A.eu.prototype={}
A.b3.prototype={
i(a){return A.eB(v.typeUniverse,this,a)},
I(a){return A.o5(v.typeUniverse,this,a)}}
A.fJ.prototype={}
A.fW.prototype={
q(a){return A.az(this.a,null)}}
A.fI.prototype={
q(a){return this.a}}
A.dc.prototype={$iby:1}
A.iz.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:35}
A.iy.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:52}
A.iA.prototype={
$0(){this.a.$0()},
$S:22}
A.iB.prototype={
$0(){this.a.$0()},
$S:22}
A.j5.prototype={
ee(a,b){if(self.setTimeout!=null)self.setTimeout(A.dh(new A.j6(this,b),0),a)
else throw A.e(A.aX("`setTimeout()` not found."))}}
A.j6.prototype={
$0(){this.b.$0()},
$S:4}
A.fF.prototype={
cv(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.d_(a)
else{s=r.a
if(q.i("c8<1>").b(a))s.d0(a)
else s.d2(a)}},
cw(a,b){var s
if(b==null)b=A.he(a)
s=this.a
if(this.b)s.c8(new A.aS(a,b))
else s.c6(new A.aS(a,b))}}
A.jz.prototype={
$1(a){return this.a.$2(0,a)},
$S:14}
A.jA.prototype={
$2(a,b){this.a.$2(1,new A.dL(a,t.l.a(b)))},
$S:50}
A.kE.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:95}
A.cG.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
eV(a,b){var s,r,q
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
o.d=null}q=o.eV(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.o_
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
o.a=A.o_
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.R("sync*"))}return!1},
dv(a){var s,r,q=this
if(a instanceof A.bY){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.c.v(r,q.a)
q.a=s
return 2}else{q.d=J.Q(a)
return 2}},
$iq:1}
A.bY.prototype={
gp(a){return new A.cG(this.a(),this.$ti.i("cG<1>"))}}
A.aS.prototype={
q(a){return A.H(this.a)},
$iY:1,
gba(){return this.b}}
A.fH.prototype={
cw(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.R("Future already completed"))
s.c6(A.ri(a,b))},
dI(a){return this.cw(a,null)}}
A.ei.prototype={
cv(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.R("Future already completed"))
s.d_(r.i("1/").a(a))}}
A.cz.prototype={
fF(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.co(s,t.bO.a(this.d),a.a,t.y,t.K)},
fp(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.A.b(q))p=l.eW(l,q,m,a.b,o,n,t.l)
else p=l.co(l,t.x.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.bV.b(A.bh(s))){if((r.c&1)!==0)throw A.e(A.aA("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aA("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ad.prototype={
dV(a,b,c){var s,r,q,p=this.$ti
p.I(c).i("1/(2)").a(a)
s=$.a3
if(s===B.I){if(b!=null&&!t.A.b(b)&&!t.x.b(b))throw A.e(A.cK(b,"onError",u.c))}else{r=p.c
a=s.di(s,c.i("@<0/>").I(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.rJ(b,s)}q=new A.ad(s,c.i("ad<0>"))
r=b==null?1:3
this.c5(new A.cz(q,r,a,b,p.i("@<1>").I(c).i("cz<1,2>")))
return q},
dq(a,b,c){var s,r=this.$ti
r.I(c).i("1/(2)").a(a)
s=new A.ad($.a3,c.i("ad<0>"))
this.c5(new A.cz(s,19,a,b,r.i("@<1>").I(c).i("cz<1,2>")))
return s},
eZ(a){this.a=this.a&1|16
this.c=a},
bz(a){this.a=a.a&30|this.a&1
this.c=a.c},
c5(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.c5(a)
return}r.bz(s)}q=r.b
q.bi(q,new A.iF(r,a))}},
df(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.df(a)
return}m.bz(n)}l.a=m.bD(a)
s=m.b
s.bi(s,new A.iJ(l,m))}},
bC(){var s=t.F.a(this.c)
this.c=null
return this.bD(s)},
bD(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
d2(a){var s,r=this
r.$ti.c.a(a)
s=r.bC()
r.a=8
r.c=a
A.d7(r,s)},
eq(a){var s=this.bC()
this.bz(a)
A.d7(this,s)},
c8(a){var s=this.bC()
this.eZ(a)
A.d7(this,s)},
d_(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("c8<1>").b(a)){this.d0(a)
return}this.eh(a)},
eh(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bi(s,new A.iH(r,a))},
d0(a){A.me(this.$ti.i("c8<1>").a(a),this,!1)
return},
c6(a){var s
this.a^=2
s=this.b
s.bi(s,new A.iG(this,a))},
$ic8:1}
A.iF.prototype={
$0(){A.d7(this.a,this.b)},
$S:4}
A.iJ.prototype={
$0(){A.d7(this.b,this.a.a)},
$S:4}
A.iI.prototype={
$0(){A.me(this.a.a,this.b,!0)},
$S:4}
A.iH.prototype={
$0(){this.a.d2(this.b)},
$S:4}
A.iG.prototype={
$0(){this.a.c8(this.b)},
$S:4}
A.iM.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dk(p,t.fO.a(q.d),t.z)}catch(o){s=A.bh(o)
r=A.dj(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.he(q)
n=k.a
n.c=new A.aS(q,p)
q=n}q.b=!0
return}if(j instanceof A.ad&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.ad){m=k.b.a
l=new A.ad(m.b,m.$ti)
j.dV(new A.iN(l,m),new A.iO(l),t.q)
q=k.a
q.c=l
q.b=!1}},
$S:4}
A.iN.prototype={
$1(a){this.a.eq(this.b)},
$S:35}
A.iO.prototype={
$2(a,b){A.eE(a)
t.l.a(b)
this.a.c8(new A.aS(a,b))},
$S:65}
A.iL.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.co(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.bh(k)
r=A.dj(k)
q=s
p=r
if(p==null)p=A.he(q)
o=this.a
o.c=new A.aS(q,p)
o.b=!0}},
$S:4}
A.iK.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.fF(s)&&p.a.e!=null){p.c=p.a.fp(s)
p.b=!1}}catch(o){r=A.bh(o)
q=A.dj(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.he(p)
m=l.b
m.c=new A.aS(p,n)
p=m}p.b=!0}},
$S:4}
A.fG.prototype={}
A.fS.prototype={}
A.ii.prototype={
fa(a,b){return new A.ij(this,this.eS(this,b.i("0()").a(a),b),b)},
h(a,b){var s,r
while(!1){s=null.gh_(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
d9(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.rM(b,c)
return}r=s.gcN()
q=r.gfX()
p=$.a3
try{$.a3=q
s.fo(r,r.gcj(),a,b,c)
$.a3=p}catch(m){o=A.bh(m)
n=A.dj(m)
$.a3=p
l=b===o?c:n
q.d9(r,o,l)}},
dk(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.a3
if(r===a)return b.$0()
s=r
$.a3=a
try{r=b.$0()
return r}finally{$.a3=s}q=null.gcN()
return null.fY(q,q.gcj(),a,b)},
co(a,b,c,d,e){var s,r,q
d.i("@<0>").I(e).i("1(2)").a(b)
e.a(c)
r=$.a3
if(r===a)return b.$1(c)
s=r
$.a3=a
try{r=b.$1(c)
return r}finally{$.a3=s}q=null.gcN()
return null.fo(q,q.gcj(),a,b,c)},
eW(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").I(f).I(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.a3
if(r===a)return b.$2(c,d)
s=r
$.a3=a
try{r=b.$2(c,d)
return r}finally{$.a3=s}q=null.gcN()
return null.fZ(q,q.gcj(),a,b,c,d)},
eS(a,b,c){c.i("0()").a(b)
return b},
di(a,b,c,d){c.i("@<0>").I(d).i("1(2)").a(b)
return b},
dh(a,b,c,d,e){c.i("@<0>").I(d).I(e).i("1(2,3)").a(b)
return b},
eB(a,b,c){return null},
bi(a,b){A.rN(a,t.M.a(b))
return}}
A.ij.prototype={
$0(){var s=this.a
return s.dk(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.kn.prototype={
$0(){A.pI(this.a,this.b)},
$S:4}
A.d8.prototype={
gk(a){return this.a},
gH(a){return this.a===0},
ga0(){return new A.cA(this,this.$ti.i("cA<1>"))},
gaA(){var s=this.$ti
return A.hL(new A.cA(this,s.i("cA<1>")),new A.iQ(this),s.c,s.y[1])},
B(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.ev(a)},
ev(a){var s=this.d
if(s==null)return!1
return this.b3(this.d8(s,a),a)>=0},
P(a,b){this.$ti.i("w<1,2>").a(b).a_(0,new A.iP(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.nV(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.nV(q,b)
return r}else return this.eH(b)},
eH(a){var s,r,q=this.d
if(q==null)return null
s=this.d8(q,a)
r=this.b3(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.cZ(s==null?m.b=A.mf():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.cZ(r==null?m.c=A.mf():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.mf()
p=A.h4(b)&1073741823
o=q[p]
if(o==null){A.mg(q,p,[b,c]);++m.a
m.e=null}else{n=m.b3(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
a_(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.d4()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.a_(m))}},
d4(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.dZ(i.a,null,!1,t.z)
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
cZ(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.mg(a,b,c)},
d8(a,b){return a[A.h4(b)&1073741823]}}
A.iQ.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.iP.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.d9.prototype={
b3(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.cA.prototype={
gk(a){return this.a.a},
gH(a){return this.a.a===0},
gp(a){var s=this.a
return new A.en(s,s.d4(),this.$ti.i("en<1>"))},
N(a,b){return this.a.B(b)}}
A.en.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.a_(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iq:1}
A.aY.prototype={
eO(){return new A.aY(A.f(this).i("aY<1>"))},
gp(a){var s=this,r=new A.cC(s,s.r,A.f(s).i("cC<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gH(a){return this.a===0},
gbT(a){return this.a!==0},
N(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.eu(b)},
eu(a){var s=this.d
if(s==null)return!1
return this.b3(s[this.d3(a)],a)>=0},
v(a,b){var s,r,q=this
A.f(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cY(s==null?q.b=A.mh():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cY(r==null?q.c=A.mh():r,b)}else return q.ef(b)},
ef(a){var s,r,q,p=this
A.f(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.mh()
r=p.d3(a)
q=s[r]
if(q==null)s[r]=[p.c7(a)]
else{if(p.b3(q,a)>=0)return!1
q.push(p.c7(a))}return!0},
cY(a,b){A.f(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.c7(b)
return!0},
en(){this.r=this.r+1&1073741823},
c7(a){var s,r=this,q=new A.fK(A.f(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.en()
return q},
d3(a){return J.aH(a)&1073741823},
b3(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
$ing:1}
A.fK.prototype={}
A.cC.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.a_(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iq:1}
A.y.prototype={
gp(a){return new A.cd(a,this.gk(a),A.ae(a).i("cd<y.E>"))},
Y(a,b){return this.h(a,b)},
gH(a){return this.gk(a)===0},
N(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.D(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.a_(a))}return!1},
ab(a,b){var s,r
A.ae(a).i("A(y.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.a_(a))}return!1},
b1(a,b){var s=A.ae(a)
return new A.a8(a,s.i("A(y.E)").a(b),s.i("a8<y.E>"))},
aQ(a,b,c){var s=A.ae(a)
return new A.bs(a,s.I(c).i("1(y.E)").a(b),s.i("@<y.E>").I(c).i("bs<1,2>"))},
bM(a,b,c){var s=A.ae(a)
return new A.bm(a,s.I(c).i("d<1>(y.E)").a(b),s.i("@<y.E>").I(c).i("bm<1,2>"))},
am(a,b){return A.d3(a,b,null,A.ae(a).i("y.E"))},
aw(a,b){var s,r,q,p,o=this
if(o.gH(a)){s=J.hC(0,A.ae(a).i("y.E"))
return s}r=o.h(a,0)
q=A.dZ(o.gk(a),r,!0,A.ae(a).i("y.E"))
for(p=1;p<o.gk(a);++p)B.c.m(q,p,o.h(a,p))
return q},
b_(a){return this.aw(a,!0)},
bK(a,b){return new A.bj(a,A.ae(a).i("@<y.E>").I(b).i("bj<1,2>"))},
b4(a,b,c,d){var s,r,q=A.ae(a)
q.i("y.E?").a(d)
s=d==null?q.i("y.E").a(d):d
A.bT(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
a8(a,b,c,d,e){var s,r,q,p,o
A.ae(a).i("d<y.E>").a(d)
A.bT(b,c,this.gk(a))
s=c-b
if(s===0)return
A.an(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.cJ(d,e).aw(0,!1)
r=0}p=J.L(q)
if(r+s>p.gk(q))throw A.e(A.na())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
al(a,b,c,d){return this.a8(a,b,c,d,0)},
dN(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.D(this.h(a,s),b))return s
return-1},
bo(a,b){return this.dN(a,b,0)},
b7(a,b,c){A.ae(a).i("d<y.E>").a(c)
this.al(a,b,b+c.length,c)},
q(a){return A.m4(a,"[","]")},
$iu:1,
$id:1,
$ik:1}
A.C.prototype={
ct(a,b,c){var s=A.f(this)
return A.nj(this,s.i("C.K"),s.i("C.V"),b,c)},
a_(a,b){var s,r,q,p=A.f(this)
p.i("~(C.K,C.V)").a(b)
for(s=this.ga0(),s=s.gp(s),p=p.i("C.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
P(a,b){A.f(this).i("w<C.K,C.V>").a(b).a_(0,new A.hI(this))},
fR(a,b,c){var s,r=this,q=A.f(r)
q.i("C.K").a(a)
q.i("C.V(C.V)").a(b)
q.i("C.V()?").a(c)
if(r.B(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("C.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.cK(a,"key","Key not in map."))},
gaH(){var s=this.ga0(),r=A.f(this).i("O<C.K,C.V>"),q=A.f(s)
return A.hL(s,q.I(r).i("1(d.E)").a(new A.hJ(this)),q.i("d.E"),r)},
dU(a,b,c,d){var s,r,q,p,o,n=A.f(this)
n.I(c).I(d).i("O<1,2>(C.K,C.V)").a(b)
s=A.E(c,d)
for(r=this.ga0(),r=r.gp(r),n=n.i("C.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
B(a){return this.ga0().N(0,a)},
gk(a){var s=this.ga0()
return s.gk(s)},
gH(a){var s=this.ga0()
return s.gH(s)},
gaA(){return new A.eo(this,A.f(this).i("eo<C.K,C.V>"))},
q(a){return A.ma(this)},
$iw:1}
A.hI.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.i("C.K").a(a),r.i("C.V").a(b))},
$S(){return A.f(this.a).i("~(C.K,C.V)")}}
A.hJ.prototype={
$1(a){var s=this.a,r=A.f(s)
r.i("C.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("C.V").a(s)
return new A.O(a,s,r.i("O<C.K,C.V>"))},
$S(){return A.f(this.a).i("O<C.K,C.V>(C.K)")}}
A.hK.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.H(a)
r.a=(r.a+=s)+": "
s=A.H(b)
r.a+=s},
$S:73}
A.eo.prototype={
gk(a){var s=this.a
return s.gk(s)},
gH(a){var s=this.a
return s.gH(s)},
gp(a){var s=this.a,r=s.ga0()
return new A.ep(r.gp(r),s,this.$ti.i("ep<1,2>"))}}
A.ep.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iq:1}
A.bt.prototype={
gH(a){return this.gk(this)===0},
gbT(a){return this.gk(this)!==0},
P(a,b){var s
A.f(this).i("d<1>").a(b)
for(s=b.gp(b);s.l();)this.v(0,s.gn())},
aQ(a,b,c){var s=A.f(this)
return new A.c6(this,s.I(c).i("1(2)").a(b),s.i("@<1>").I(c).i("c6<1,2>"))},
q(a){return A.m4(this,"{","}")},
b1(a,b){var s=A.f(this)
return new A.a8(this,s.i("A(1)").a(b),s.i("a8<1>"))},
br(a,b){var s,r
A.f(this).i("1(1,1)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.aC())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
ad(a,b){var s
A.f(this).i("A(1)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
ab(a,b){var s
A.f(this).i("A(1)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
am(a,b){return A.nP(this,b,A.f(this).c)},
Y(a,b){var s,r
A.an(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.f8(b,b-r,this,null,"index"))},
$iu:1,
$id:1,
$iaW:1}
A.ew.prototype={
dJ(a){var s,r,q,p=this,o=p.eO()
for(s=A.fL(p,p.r,A.f(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.N(0,q))o.v(0,q)}return o}}
A.fY.prototype={
a2(a){var s,r,q=a.length,p=A.bT(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.cK(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.fX.prototype={
a2(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bT(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.ht("Invalid value in input: "+p,null,null))
return this.ex(a,0,r)}}return A.ef(a,0,r)},
ex(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.fq((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.eN.prototype={$ibf:1}
A.dv.prototype={}
A.a6.prototype={
bb(a){A.f(this).i("bf<a6.T>").a(a)
throw A.e(A.aX("This converter does not support chunked conversions: "+this.q(0)))}}
A.eU.prototype={}
A.hv.prototype={
q(a){return"element"}}
A.f_.prototype={
ew(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.bv("")
if(r>b)q.a+=B.j.aL(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.j.aL(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.ff.prototype={
bm(a){var s
t.L.a(a)
s=B.bn.a2(a)
return s}}
A.fh.prototype={}
A.fg.prototype={}
A.fC.prototype={
a2(a){var s,r,q,p=a.length,o=A.bT(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.j8(s)
if(r.eG(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.cr()}return B.f.cR(s,0,r.b)}}
A.j8.prototype={
cr(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
f7(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.cr()
return!1}},
eG(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.f7(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cr()}else if(n<=2047){m=k.b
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
A.eT.prototype={
$0(){var s=this
return A.v(A.aA("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:26}
A.aI.prototype={
O(a,b){if(b==null)return!1
return b instanceof A.aI&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gD(a){return A.hO(this.a,this.b,B.x,B.x)},
au(a,b){var s
t.dy.a(b)
s=B.a.au(this.a,b.a)
if(s!==0)return s
return B.a.au(this.b,b.b)},
fP(){var s=this
if(s.c)return s
return new A.aI(s.a,s.b,!0)},
q(a){var s=this,r=A.n5(A.fn(s)),q=A.bk(A.nG(s)),p=A.bk(A.nC(s)),o=A.bk(A.nD(s)),n=A.bk(A.nF(s)),m=A.bk(A.nH(s)),l=A.hn(A.nE(s)),k=s.b,j=k===0?"":A.hn(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
fO(){var s=this,r=A.fn(s)>=-9999&&A.fn(s)<=9999?A.n5(A.fn(s)):A.pG(A.fn(s)),q=A.bk(A.nG(s)),p=A.bk(A.nC(s)),o=A.bk(A.nD(s)),n=A.bk(A.nF(s)),m=A.bk(A.nH(s)),l=A.hn(A.nE(s)),k=s.b,j=k===0?"":A.hn(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ib1:1}
A.iD.prototype={
q(a){return this.b2()}}
A.Y.prototype={
gba(){return A.q4(this)}}
A.eL.prototype={
q(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.hp(s)
return"Assertion failed"}}
A.by.prototype={}
A.b0.prototype={
gcb(){return"Invalid argument"+(!this.a?"(s)":"")},
gca(){return""},
q(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.H(p),n=s.gcb()+q+o
if(!s.a)return n
return n+s.gca()+": "+A.hp(s.gcG())},
gcG(){return this.b}}
A.d2.prototype={
gcG(){return A.ml(this.b)},
gcb(){return"RangeError"},
gca(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.H(q):""
else if(q==null)s=": Not greater than or equal to "+A.H(r)
else if(q>r)s=": Not in inclusive range "+A.H(r)+".."+A.H(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.H(r)
return s}}
A.f7.prototype={
gcG(){return A.j(this.b)},
gcb(){return"RangeError"},
gca(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.eg.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.fA.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.cx.prototype={
q(a){return"Bad state: "+this.a}}
A.eR.prototype={
q(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.hp(s)+"."}}
A.fi.prototype={
q(a){return"Out of Memory"},
gba(){return null},
$iY:1}
A.ee.prototype={
q(a){return"Stack Overflow"},
gba(){return null},
$iY:1}
A.iE.prototype={
q(a){return"Exception: "+this.a}}
A.hs.prototype={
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
k=""}return g+l+B.j.aL(e,i,j)+k+"\n"+B.j.aa(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.H(f)+")"):g}}
A.d.prototype={
bK(a,b){return A.dt(this,A.f(this).i("d.E"),b)},
aQ(a,b,c){var s=A.f(this)
return A.hL(this,s.I(c).i("1(d.E)").a(b),s.i("d.E"),c)},
b1(a,b){var s=A.f(this)
return new A.a8(this,s.i("A(d.E)").a(b),s.i("a8<d.E>"))},
bM(a,b,c){var s=A.f(this)
return new A.bm(this,s.I(c).i("d<1>(d.E)").a(b),s.i("@<d.E>").I(c).i("bm<1,2>"))},
N(a,b){var s
for(s=this.gp(this);s.l();)if(J.D(s.gn(),b))return!0
return!1},
br(a,b){var s,r
A.f(this).i("d.E(d.E,d.E)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.aC())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
ad(a,b){var s
A.f(this).i("A(d.E)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
b5(a,b){var s,r,q=this.gp(this)
if(!q.l())return""
s=J.bH(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.bH(q.gn())
while(q.l())}else{r=s
do r=r+b+J.bH(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
ab(a,b){var s
A.f(this).i("A(d.E)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aw(a,b){var s=A.f(this).i("d.E")
if(b)s=A.m(this,s)
else{s=A.m(this,s)
s.$flags=1
s=s}return s},
b_(a){return this.aw(0,!0)},
gk(a){var s,r=this.gp(this)
for(s=0;r.l();)++s
return s},
gH(a){return!this.gp(this).l()},
am(a,b){return A.nP(this,b,A.f(this).i("d.E"))},
gaI(a){var s=this.gp(this)
if(!s.l())throw A.e(A.aC())
return s.gn()},
gaJ(a){var s,r=this.gp(this)
if(!r.l())throw A.e(A.aC())
do s=r.gn()
while(r.l())
return s},
fm(a,b,c){var s,r=A.f(this)
r.i("A(d.E)").a(b)
r.i("d.E()?").a(c)
for(r=this.gp(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
Y(a,b){var s,r
A.an(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.f8(b,b-r,this,null,"index"))},
q(a){return A.pN(this,"(",")")}}
A.em.prototype={
Y(a,b){var s=this.a
if(0>b||b>=s)A.v(A.f8(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.O.prototype={
q(a){return"MapEntry("+A.H(this.a)+": "+A.H(this.b)+")"}}
A.a7.prototype={
gD(a){return A.l.prototype.gD.call(this,0)},
q(a){return"null"}}
A.l.prototype={$il:1,
O(a,b){return this===b},
gD(a){return A.eb(this)},
q(a){return"Instance of '"+A.fo(this)+"'"},
ga3(a){return A.tn(this)},
toString(){return this.q(this)}}
A.fV.prototype={
q(a){return""},
$ibU:1}
A.i7.prototype={
gfi(){var s,r=this.b
if(r==null)r=$.mc.$0()
s=r-this.a
if($.mL()===1e6)return s
return s*1000}}
A.cw.prototype={
gp(a){return new A.fs(this.a)}}
A.fs.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.r_(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iq:1}
A.bv.prototype={
gk(a){return this.a.length},
q(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hM.prototype={
q(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.ly.prototype={
$1(a){var s,r,q,p
if(A.or(a))return a
s=this.a
if(s.B(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga0(),s=s.gp(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.hf.b(a)){p=[]
s.m(0,a,p)
B.c.P(p,J.m_(a,this,t.z))
return p}else return a},
$S:19}
A.lI.prototype={
$1(a){return this.a.cv(this.b.i("0/?").a(a))},
$S:14}
A.lJ.prototype={
$1(a){if(a==null)return this.a.dI(new A.hM(a===undefined))
return this.a.dI(a)},
$S:14}
A.kS.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.oq(a))return a
s=this.a
a.toString
if(s.B(a))return s.h(0,a)
if(a instanceof Date)return new A.aI(A.n6(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.aA("structured clone of RegExp",null))
if(a instanceof Promise)return A.oV(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.E(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.ar(o),q=s.gp(o);q.l();)n.push(A.oF(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.j(a.length)
for(s=J.L(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:19}
A.iS.prototype={
ec(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aX("No source of cryptographically secure random numbers available."))},
fG(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.qa("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.j(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.dp(B.bC.gG(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.eV.prototype={}
A.aJ.prototype={
O(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.aJ){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gD(a){return A.t(this.a)},
q(a){return A.rc(this.a)}}
A.dJ.prototype={$ibf:1}
A.c9.prototype={
a2(a){var s,r,q,p
t.L.a(a)
s=new A.dJ()
r=this.bb(s)
if(r.w)A.v(A.R("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.cX(a,0,p)
r.aY()
p=s.a
p.toString
return p}}
A.eZ.prototype={
cX(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.f.a8(r,s,o,a,p)
n.e=o
return}B.f.a8(r,s,q,a,p)
p+=q-s
n.cn()}},
cn(){var s,r=this,q=r.f,p=r.c,o=B.Z===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.i(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.dX(q)},
aY(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.v(A.aX("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.i(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.f.b4(s,q,p,0)
j.cn()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.f.b4(s,r,n,0)
m=B.a.a5(o,4294967296)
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
r.setUint32(p,m,q)}j.cn()
j.e=0
s=j.a
r=j.ei()
if(s.a!=null)A.v(A.R("add may only be called once."))
s.a=new A.aJ(r)},
ei(){var s,r,q,p,o,n,m
if(this.b===$.p1())return J.bi(B.p.gG(this.gcz()))
s=this.gcz()
r=s.byteLength
q=new Uint8Array(r)
p=J.h8(B.f.gG(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.fM.prototype={
bb(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.F(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.fN(s,r,a,B.G,J.h8(B.f.gG(q)),q,p,8)}}
A.fO.prototype={
dX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
A.fN.prototype={
gcz(){return this.y}}
A.fP.prototype={
bb(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.F(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.fv(s,r,q,a,B.G,J.h8(B.f.gG(p)),p,o,16)}}
A.fQ.prototype={
bb(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.F(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.fw(s,r,q,a,B.G,J.h8(B.f.gG(p)),p,o,16)}}
A.fR.prototype={
gcz(){return J.lZ(B.p.gG(this.y),0,this.gdK())},
dX(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
B.p.al(r,12,28,q)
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
i=$.pf()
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
A.fv.prototype={
gdK(){return 12}}
A.fw.prototype={
gdK(){return 16}}
A.U.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iq:1}
A.ba.prototype={
b2(){return"ChannelOrder."+this.b}}
A.dw.prototype={
X(){return new A.dw(new Uint16Array(A.F(this.a)))},
gK(){return B.E},
gk(a){return this.a.length},
gJ(){return 1},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.bJ(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gE(){var s,r=this.a
if(!B.w.gH(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.ab
s=s!=null?s:A.as()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gV(){return this.gA()/1},
gW(){return this.a.length===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dx.prototype={
X(){return new A.dx(new Float32Array(A.F(this.a)))},
gK(){return B.B},
gk(a){return this.a.length},
gJ(){return 1},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gE(){var s=this.a
if(!B.v.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gV(){return this.gA()/1},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.v.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dy.prototype={
X(){return new A.dy(new Float64Array(A.F(this.a)))},
gK(){return B.C},
gk(a){return this.a.length},
gJ(){return 1},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gE(){var s=this.a
if(!B.a4.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gV(){return this.gA()/1},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.a4.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dz.prototype={
X(){return new A.dz(new Int16Array(A.F(this.a)))},
gK(){return B.P},
gk(a){return this.a.length},
gJ(){return 32767},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gE(){var s=this.a
if(!B.a5.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gA()/32767},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.a5.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dA.prototype={
X(){return new A.dA(new Int32Array(A.F(this.a)))},
gK(){return B.Q},
gk(a){return this.a.length},
gJ(){return 2147483647},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gE(){var s=this.a
if(!B.S.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gA()/2147483647},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.S.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dB.prototype={
X(){return new A.dB(new Int8Array(A.F(this.a)))},
gK(){return B.O},
gk(a){return this.a.length},
gJ(){return 127},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gE(){var s=this.a
if(!B.a6.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gA()/127},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.a6.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dC.prototype={
X(){var s=this.b
s===$&&A.P()
return new A.dC(this.a,s)},
gK(){return B.z},
gJ(){return 1},
gR(){return null},
aU(a){var s
if(a<this.a){s=this.b
s===$&&A.P()
s=B.a.aD(s,7-a)&1}else s=0
return s},
eo(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.P()
this.b=b!==0?(s|B.a.ae(1,a))>>>0:(s&~(B.a.ae(1,a)&255))>>>0},
h(a,b){return this.aU(b)},
m(a,b,c){return this.eo(b,c)},
gE(){return this.aU(0)},
gM(){return this.aU(this.a===2?0:1)},
gL(){return this.aU(this.a===2?0:2)},
gA(){return this.aU(this.a===2?1:3)},
gV(){return this.aU(this.a===2?1:3)/1},
gW(){return this.a===2?this.aU(0):A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1,
gk(a){return this.a}}
A.dD.prototype={
X(){return new A.dD(new Uint16Array(A.F(this.a)))},
gK(){return B.M},
gk(a){return this.a.length},
gJ(){return 65535},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gE(){var s=this.a
if(!B.w.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gA()/65535},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.w.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dE.prototype={
X(){var s=this.b
s===$&&A.P()
return new A.dE(this.a,s)},
gK(){return B.A},
gJ(){return 3},
gR(){return null},
aV(a){var s
if(a<this.a){s=this.b
s===$&&A.P()
s=B.a.aD(s,6-(a<<1>>>0))&3}else s=0
return s},
ep(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aq,a)
s=B.aq[a]
r=B.b.t(b)
q=this.b
q===$&&A.P()
this.b=(q&s|B.a.ae(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.aV(b)},
m(a,b,c){return this.ep(b,c)},
gE(){return this.aV(0)},
gM(){return this.aV(this.a===2?0:1)},
gL(){return this.aV(this.a===2?0:2)},
gA(){return this.aV(this.a===2?1:3)},
gV(){return this.aV(this.a===2?1:3)/3},
gW(){return this.a===2?this.aV(0):A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1,
gk(a){return this.a}}
A.dF.prototype={
X(){return new A.dF(new Uint32Array(A.F(this.a)))},
gK(){return B.N},
gk(a){return this.a.length},
gJ(){return 4294967295},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gE(){var s=this.a
if(!B.p.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gA()/4294967295},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.p.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dG.prototype={
X(){return new A.dG(this.a,new Uint8Array(A.F(this.b)))},
gK(){return B.D},
gJ(){return 15},
gR(){return null},
aW(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.aD(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.aD(s[1],4-((a&1)<<2))&15}}return s},
eX(a,b){var s,r,q,p
if(a>=this.a)return
s=B.a.S(B.b.t(b),0,15)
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
h(a,b){return this.aW(b)},
m(a,b,c){return this.eX(b,c)},
gE(){return this.aW(0)},
gM(){return this.aW(this.a===2?0:1)},
gL(){return this.aW(this.a===2?0:2)},
gA(){return this.aW(this.a===2?1:3)},
gV(){return this.aW(this.a===2?1:3)/15},
gW(){return this.a===2?this.aW(0):A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1,
gk(a){return this.a}}
A.dH.prototype={
X(){return new A.dH(new Uint8Array(A.F(this.a)))},
gK(){return B.n},
gk(a){return this.a.length},
gJ(){return 255},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.t(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gE(){var s=this.a
if(!B.f.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
gV(){return this.gA()/255},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.f.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a2(this)
return s},
gp(a){return new A.U(this)},
O(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===this.a.length){s=b.gD(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.dI.prototype={
X(){return new A.dI(this.a)},
gK(){return B.n},
gk(a){return 4},
gJ(){return 255},
gR(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.bj((this.a&B.a.f_(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gE(){return this.h(0,0)},
gM(){return this.h(0,1)},
gL(){return this.h(0,2)},
gA(){return this.h(0,3)},
gV(){return this.gA()/255},
gW(){return A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gk(b)===q.gk(q)){s=b.gD(b)
r=A.m(q,A.f(q).i("d.E"))
s=s===A.t(r)}return s},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
$ix:1}
A.eS.prototype={
gA(){return 255},
gV(){return 1},
gk(a){return 3}}
A.at.prototype={
b2(){return"Format."+this.b}}
A.eX.prototype={
bv(a){var s=$.ph()
if(!s.B(a))return"<unknown>"
return s.h(0,a).a},
q(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.I(s,s.r,s.e,A.f(s).i("I<1>")),q=t.S,p=t.O,o=t.N,n=t.b,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.I(l,l.r,l.e,A.f(l).i("I<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.bv(j)+"\n"):m+("\t"+e.bv(j)+": "+i.q(0)+"\n")}for(l=k.b.a,j=new A.I(l,l.r,l.e,A.f(l).i("I<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.B(h))l.m(0,h,new A.bK(A.E(q,p),new A.bp(A.E(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.I(h,h.r,h.e,A.f(h).i("I<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.bv(f)+"\n"):m+("\t"+e.bv(f)+": "+i.q(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aB(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.a9(19789)
a8.a9(42)
a8.aS(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.bK(A.E(t.S,t.O),new A.bp(A.E(t.N,t.b))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.f.gH(q)&&r!=null
if(p){r.m(0,513,A.n8(0))
r.m(0,514,A.n8(q.length))}else if(r!=null){o=r.a
o.aR(0,513)
o.aR(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.I(s,s.r,s.e,A.f(s).i("I<1>"));o.l();){m=o.d
if(m!=="ifd0")B.c.v(n,m)}o=t.N
m=t.S
l=A.E(o,m)
for(k=n.length,j=t.O,i=t.b,h=8,g=0;g<n.length;n.length===k||(0,A.X)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.B("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.bL(c))}else e.a.aR(0,34665)
if(d.B("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.bL(c))}else e.a.aR(0,40965)
if(d.B("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.bL(c))}else e.a.aR(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aj(e,e.r,e.e,A.f(e).i("aj<2>"));e.l();){c=e.d
b=c.gaK().a
if(!(b<14))return A.a(B.u,b)
a=B.u[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.I(d,d.r,d.e,A.f(d).i("I<1>")),c=f+".";e.l();){b=e.d
if(!d.B(b))d.m(0,b,new A.bK(A.E(m,j),new A.bp(A.E(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aj(a0,a0.r,a0.e,A.f(a0).i("aj<2>"));b.l();){a0=b.d
a2=a0.gaK().a
if(!(a2<14))return A.a(B.u,a2)
a=B.u[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).b8(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.B("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.b8(c)}if(e.B("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.b8(c)}if(e.B("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.b8(c)}d=l.h(0,f)
d.toString
a6.dt(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.aS(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.aS(d)}a6.du(a8,a5)
for(d=new A.I(e,e.r,e.e,A.f(e).i("I<1>")),c=f+".";d.l();){b=d.d
if(!e.B(b))e.m(0,b,new A.bK(A.E(m,j),new A.bp(A.E(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.dt(a8,a0,b+2+12*a0.a.a+4)
a8.aS(0)
a6.du(a8,a0)}}if(p)a8.dY(q)
a8.b=a7},
dt(a,b,c){var s,r,q,p,o,n,m=b.a
a.a9(m.a)
for(m=new A.I(m,m.r,m.e,A.f(m).i("I<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gaK()===B.F?B.l:r.gaK()
o=q&&r.gaK()===B.F?1:r.gk(r)
a.a9(s)
a.a9(p.a)
a.aS(o)
s=r.gaK().a
if(!(s<14))return A.a(B.u,s)
n=B.u[s]*r.gk(r)
if(n<=4){r.aB(a)
while(n<4){a.C(0);++n}}else{a.aS(c)
c+=n}}return c},
du(a,b){var s,r,q
for(s=b.a,s=new A.aj(s,s.r,s.e,A.f(s).i("aj<2>"));s.l();){r=s.d
q=r.gaK().a
if(!(q<14))return A.a(B.u,q)
if(B.u[q]*r.gk(r)>4)r.aB(a)}}}
A.eY.prototype={}
A.bp.prototype={
gH(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aj(r,r.r,r.e,A.f(r).i("aj<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gH(0)))return!1}return!0},
h(a,b){var s
A.aq(b)
s=this.a
if(!s.B(b))s.m(0,b,new A.bK(A.E(t.S,t.O),new A.bp(A.E(t.N,t.b))))
s=s.h(0,b)
s.toString
return s}}
A.bK.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.bM.prototype={
b2(){return"IfdValueType."+this.b}}
A.cQ.prototype={
q(a){return""},
O(a,b){var s=this
if(b==null)return!1
return b instanceof A.cQ&&s.gaK()===b.gaK()&&s.gk(s)===b.gk(b)&&s.gD(s)===b.gD(b)},
gD(a){return 0},
b8(a){}}
A.bL.prototype={
gaK(){return B.l},
gk(a){return this.a.length},
O(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bL){s=this.a
r=b.a
s=s.length===r.length&&A.t(s)===A.t(r)}else s=!1
return s},
gD(a){return A.t(this.a)},
b8(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aB(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.aS(r[s])},
q(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.H(s)
return s}}
A.ho.prototype={}
A.fd.prototype={
b2(){return"JpegChroma."+this.b}}
A.hE.prototype={
e3(a){a=B.a.t(B.a.S(a,1,100))
if(this.Q===a)return
this.eK(a<50?B.b.aP(5000/a):B.a.aP(200-a*2))
this.Q=a},
fj(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gc_()<1||b3.gbQ()<1||b3.a==null)A.v(A.n9("Cannot encode an empty image"))
s=A.nm(!0)
b2.aO(s,216)
b2.aO(s,224)
s.a9(16)
s.C(74)
s.C(70)
s.C(73)
s.C(70)
s.C(0)
s.C(1)
s.C(1)
s.C(0)
s.a9(1)
s.a9(1)
s.C(0)
s.C(0)
r=b3.e
b2.f5(s,r==null?b3.e=new A.eX(A.E(t.N,t.b)):r)
b2.f4(s)
r=b3.gc_()
q=b3.gbQ()
b2.aO(s,192)
s.a9(17)
s.C(8)
s.a9(q)
s.a9(r)
s.C(3)
s.C(1)
r=b4===B.a1
s.C(r?17:34)
s.C(0)
s.C(2)
s.C(17)
s.C(1)
s.C(3)
s.C(17)
s.C(1)
b2.f3(s)
b2.aO(s,218)
s.a9(12)
s.C(3)
s.C(1)
s.C(0)
s.C(2)
s.C(17)
s.C(3)
s.C(17)
s.C(0)
s.C(63)
s.C(0)
b2.at=b2.as=0
p=b3.gc_()
o=b3.gbQ()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.bd(b3,g,h,p,o,n,m,l,B.J)
f=b2.e
f===$&&A.P()
e=b2.r
e===$&&A.P()
k=b2.aC(s,n,r,k,f,e)
e=b2.f
e===$&&A.P()
f=b2.w
f===$&&A.P()
j=b2.aC(s,m,q,j,e,f)
i=b2.aC(s,l,q,i,b2.f,b2.w)}}else{r=t.B
n=J.hB(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.hB(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.hB(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.bd(b3,g,h,p,o,e,a,a0,B.J)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.bd(b3,a1,h,p,o,a2,a3,a4,B.J)
a5=n[2]
a6=m[2]
a7=l[2]
b2.bd(b3,g,f,p,o,a5,a6,a7,B.J)
a8=n[3]
a9=m[3]
b0=l[3]
b2.bd(b3,a1,f,p,o,a8,a9,b0,B.J)
b2.d6(c,a,a3,a6,a9)
b2.d6(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.P()
a7=b2.r
a7===$&&A.P()
k=b2.aC(s,a8,r,b2.aC(s,a5,r,b2.aC(s,a2,r,b2.aC(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.P()
b0=b2.w
b0===$&&A.P()
j=b2.aC(s,c,q,j,a7,b0)
i=b2.aC(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.aG(s,B.a.ae(1,b1)-1,b1)
b2.aO(s,217)
return J.dp(B.f.gG(s.c),0,s.a)},
bd(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gK()===B.n){s=a.a
s=(s==null?c:s.gR())==null&&a.gcK()>=3}else s=!1
if(s){s=a.a
this.ej(J.bi(s.gG(s)),a.a.gaj(),a.gcK(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.ak(m,n,q)
if(q==null)q=new A.d1()
l=q.gR()
l=l==null?c:l.gK()
k=(l==null?q.gK():l)!==B.n?q.ai(B.n):q
j=B.b.t(k.gE())
i=k.gk(k)<3?j:B.b.t(k.gM())
h=k.gk(k)<3?j:B.b.t(k.gL())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.h(0,1)/k.gJ():k.gV()
f=1-g
j=B.a.S(B.b.an(j*g+a6.h(0,0)*f),0,255)
i=B.a.S(B.b.an(i*g+a6.h(0,1)*f),0,255)
h=B.a.S(B.b.an(h*g+a6.h(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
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
ej(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
h=B.a.S(B.b.an(h*d+a1*c),0,255)
f=B.a.S(B.b.an(f*d+a2*c),0,255)
e=B.a.S(B.b.an(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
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
d6(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.a.a7(r,8)<4?b:c
else q=B.a.a7(r,8)<4?d:e
p=(B.a.a5(B.a.a7(r,32),8)<<4>>>0)+(B.a.a7(r,4)<<1>>>0)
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
aO(a,b){a.C(255)
a.C(b&255)},
eK(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.aP((B.br[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.R[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.aP((B.bp[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.R[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.R,i)
f=B.R[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.ar[h]
c=B.ar[g]
l&2&&A.i(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.i(k)
k[i]=1/(f*d*c*8);++i}},
bA(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.iR(l,s)},
eL(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
eE(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
f5(a,b){var s,r
if(b.gH(0))return
s=A.nm(!1)
b.aB(s)
r=J.dp(B.f.gG(s.c),0,s.a)
this.aO(a,225)
a.a9(r.length+8)
a.aS(1165519206)
a.a9(0)
a.dY(r)},
f4(a){var s,r,q
this.aO(a,219)
a.a9(132)
a.C(0)
for(s=this.a,r=0;r<64;++r)a.C(s[r])
a.C(1)
for(s=this.b,q=0;q<64;++q)a.C(s[q])},
f3(a){var s,r,q,p,o,n,m,l
this.aO(a,196)
a.a9(418)
a.C(0)
for(s=0;s<16;){++s
a.C(B.ay[s])}for(r=0;r<=11;++r)a.C(B.Y[r])
a.C(16)
for(q=0;q<16;){++q
a.C(B.ap[q])}for(p=0;p<=161;++p)a.C(B.as[p])
a.C(1)
for(o=0;o<16;){++o
a.C(B.aw[o])}for(n=0;n<=11;++n)a.C(B.Y[n])
a.C(17)
for(m=0;m<16;){++m
a.C(B.at[m])}for(l=0;l<=161;++l)a.C(B.ax[l])},
aC(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.eE(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.R[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.aG(a,a2.a[0],a2.b[0])
else{n=B.a.gdF(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.aG(a,q[n],a2.b[n])
e.aG(a,A.pS(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.aG(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.u(j,4)
for(h=1;h<=i;++h)e.aG(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.gdF(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.aG(a,q[f],p[f])
e.aG(a,g>0?g:g+B.a.ae(1,n)-1,n)
l=k+1}if(m!==63)e.aG(a,q[0],p[0])
return s},
aG(a,b,c){var s,r,q=this
q.as=(B.a.ae(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.aD(q.as,s)&255
a.C(r)
if(r===255)a.C(0)}q.as=(q.as&B.a.ae(1,s)-1)>>>0}}
A.iR.prototype={
gk(a){return this.b}}
A.hu.prototype={
b2(){return"FrameType."+this.b}}
A.dO.prototype={
ea(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.c.v(d===$?e.x=A.b([],t.cd):d,e)
if(a8>4)throw A.e(A.n9("An Image can only have 1-4 channels."))
if(a8===3)a9=B.a0
else if(a8===4)a9=B.a_
else{s=a8===1?B.aj:B.ai
a9=s}if(a8===1)a9=B.aj
else if(a8===2)a9=B.ai
else if(a8===3){if(a9!==B.a0&&a9!==B.ah)a9=B.a0}else if(a8===4)if(a9!==B.ae&&a9!==B.a_&&a9!==B.af&&a9!==B.ag)a9=B.a_
if(b4<0||a5<0)A.v(A.aA("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.ey(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bi(s.gG(s))
q=J.dp(b,c,null)
if(a1===B.z)b2=B.b.ap(b4*a8/8)
else if(a1===B.A){s=B.b.ap(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.D)s=B.b.ap(s/2)
else{p=B.bB.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaj()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.f.al(r,m,m+n,A.av(q,l,l+n))
if(a8===3&&a9===B.ah)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gE()
j.sE(j.gL())
j.sL(i)}else{s=a8===4
if(s&&a9===B.af)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gE()
h=j.gM()
g=j.gL()
j.sE(j.gA())
j.sM(g)
j.sL(h)
j.sA(i)}else if(s&&a9===B.ag)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gE()
h=j.gM()
g=j.gL()
j.sE(j.gA())
j.sM(i)
j.sL(h)
j.sA(g)}else if(s&&a9===B.ae)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gE()
h=j.gM()
g=j.gL()
f=j.gA()
j.sE(g)
j.sM(h)
j.sL(i)
j.sA(f)}}},
ey(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.ap(a*d/8)
r=new A.dP(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/8)
r=new A.dP(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.ap(a*(d<<1>>>0)/8)
r=new A.dR(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/4)
r=new A.dR(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.ap(a*1.5):B.b.ap(a/2)
r=new A.dS(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/2)
r=new A.dS(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.dT(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.dT(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.dQ(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.dQ(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.f6(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.f5(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.f3(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.f4(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.f0(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.f1(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.f2(new Float64Array(a*b*4*d),a,b,d)
break}},
q(a){var s=this
return"Image("+s.gc_()+", "+s.gbQ()+", "+s.gK().b+", "+s.gcK()+")"},
gc_(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gbQ(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gK(){var s=this.a
s=s==null?null:s.gK()
return s==null?B.n:s},
gp(a){var s=this.a
return s.gp(s)},
gcK(){var s=this.a
s=s==null?null:s.gR()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.au.prototype={
gR(){return null}}
A.f0.prototype={
gK(){return B.E},
gG(a){return B.w.gG(this.d)},
gaj(){return this.a*this.c*2},
gp(a){return A.no(this)},
gk(a){return this.d.byteLength},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cj)||c.d!==this)c=A.no(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.f1.prototype={
gK(){return B.B},
gG(a){return B.v.gG(this.d)},
gp(a){return A.np(this)},
gk(a){return this.d.byteLength},
gaj(){return this.a*this.c*4},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.ck)||c.d!==this)c=A.np(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.f2.prototype={
gK(){return B.C},
gG(a){return B.a4.gG(this.d)},
gk(a){return this.d.byteLength},
gp(a){return A.nq(this)},
gaj(){return this.a*this.c*8},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cl)||c.d!==this)c=A.nq(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.f3.prototype={
gK(){return B.P},
gG(a){return B.a5.gG(this.d)},
gp(a){return A.nr(this)},
gk(a){return this.d.byteLength},
gaj(){return this.a*this.c*2},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cm)||c.d!==this)c=A.nr(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.f4.prototype={
gK(){return B.Q},
gG(a){return B.S.gG(this.d)},
gaj(){return this.a*this.c*4},
gp(a){return A.ns(this)},
gk(a){return this.d.byteLength},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cn)||c.d!==this)c=A.ns(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.f5.prototype={
gK(){return B.O},
gG(a){return B.a6.gG(this.d)},
gaj(){return this.a*this.c},
gp(a){return A.nt(this)},
gk(a){return this.d.byteLength},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.co)||c.d!==this)c=A.nt(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.dP.prototype={
fU(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.h5()
this.d=s},
gK(){return B.z},
gk(a){var s=this.d
s===$&&A.P()
return s.byteLength},
gJ(){var s=this.f
s=s==null?null:s.gJ()
return s==null?1:s},
gG(a){var s=this.d
s===$&&A.P()
return B.f.gG(s)},
gp(a){return A.nu(this)},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cp)||c.f!==this)c=A.nu(this)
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
gaj(){return this.e},
gR(){return this.f}}
A.dQ.prototype={
gK(){return B.M},
gG(a){return B.w.gG(this.d)},
gJ(){var s=this.e
s=s==null?null:s.gJ()
return s==null?65535:s},
gaj(){return this.a*this.c*2},
gp(a){return A.nv(this)},
gk(a){return this.d.byteLength},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cq)||c.d!==this)c=A.nv(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gR(){return this.e}}
A.dR.prototype={
fV(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.h5()
this.d=s},
gK(){return B.A},
gG(a){var s=this.d
s===$&&A.P()
return B.f.gG(s)},
gp(a){return A.nw(this)},
gk(a){var s=this.d
s===$&&A.P()
return s.byteLength},
gJ(){var s=this.f
s=s==null?null:s.gJ()
return s==null?3:s},
ak(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cr)||c.f!==this)c=A.nw(this)
c.a=a
c.b=b
s=c.gdG()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.a.u(q,3)
c.d=q&7
return c},
q(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaj(){return this.e},
gR(){return this.f}}
A.f6.prototype={
gK(){return B.N},
gG(a){return B.p.gG(this.d)},
gaj(){return this.a*this.c*4},
gp(a){return A.nx(this)},
gk(a){return this.d.byteLength},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cs)||c.d!==this)c=A.nx(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.dS.prototype={
fW(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.h5()
this.d=s},
gK(){return B.D},
gG(a){var s=this.d
s===$&&A.P()
return B.f.gG(s)},
gp(a){return A.ny(this)},
gk(a){var s=this.d
s===$&&A.P()
return s.byteLength},
gJ(){var s=this.f
s=s==null?null:s.gJ()
return s==null?15:s},
ak(a,b,c){var s,r,q
if(c==null||!(c instanceof A.ct)||c.e!==this)c=A.ny(this)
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
gaj(){return this.e},
gR(){return this.f}}
A.dT.prototype={
gK(){return B.n},
gG(a){return B.f.gG(this.d)},
gaj(){return this.a*this.c},
gp(a){return A.nz(this)},
gk(a){return this.d.byteLength},
gJ(){var s=this.e
s=s==null?null:s.gJ()
return s==null?255:s},
ak(a,b,c){var s,r
if(c==null||!(c instanceof A.cu)||c.d!==this)c=A.nz(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gR(){return this.e}}
A.cj.prototype={
X(){var s=this
return new A.cj(s.a,s.b,s.c,s.d)},
gK(){return B.E},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 1},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.bJ(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gE(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.ab
r=r!=null?r:A.as()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sE(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.bJ(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ab
s=s!=null?s:A.as()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ab
s=s!=null?s:A.as()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sM(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bJ(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.bJ(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ab
s=s!=null?s:A.as()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ab
s=s!=null?s:A.as()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bJ(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.bJ(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ab
s=s!=null?s:A.as()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ab
s=s!=null?s:A.as()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.bJ(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.bJ(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gV(){return this.gA()/1},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cj){s=A.m(n,A.f(n).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.L(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.h(b,3))return!1}}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.ck.prototype={
X(){var s=this
return new A.ck(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 1},
gK(){return B.B},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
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
gE(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sE(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gM(){var s=this.d,r=s.c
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
sM(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gL(){var s=this.d,r=s.c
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
sL(a){var s=this.d,r=s.c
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
gV(){return this.gA()/1},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ck){s=A.m(n,A.f(n).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.L(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.h(b,3))return!1}}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cl.prototype={
X(){var s=this
return new A.cl(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 1},
gK(){return B.C},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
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
gE(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sE(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gM(){var s=this.d,r=s.c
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
sM(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gL(){var s=this.d,r=s.c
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
sL(a){var s=this.d,r=s.c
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
gV(){return this.gA()/1},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cl){s=A.m(n,A.f(n).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.L(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.h(b,3))return!1}}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cm.prototype={
X(){var s=this
return new A.cm(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 32767},
gK(){return B.P},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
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
gE(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sE(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s=this.d,r=s.c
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
sM(a){var s,r=this.d,q=r.c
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
gL(){var s=this.d,r=s.c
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
sL(a){var s,r=this.d,q=r.c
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
gV(){return this.gA()/32767},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cm){s=A.m(n,A.f(n).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.L(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.h(b,3))return!1}}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cn.prototype={
X(){var s=this
return new A.cn(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 2147483647},
gK(){return B.Q},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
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
gE(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sE(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s=this.d,r=s.c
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
sM(a){var s,r=this.d,q=r.c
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
gL(){var s=this.d,r=s.c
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
sL(a){var s,r=this.d,q=r.c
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
gV(){return this.gA()/2147483647},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cn){s=A.m(n,A.f(n).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.L(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.h(b,3))return!1}}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.co.prototype={
X(){var s=this
return new A.co(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 127},
gK(){return B.O},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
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
gE(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sE(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s=this.d,r=s.c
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
sM(a){var s,r=this.d,q=r.c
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
gL(){var s=this.d,r=s.c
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
sL(a){var s,r=this.d,q=r.c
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
gV(){return this.gA()/127},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.co){s=A.m(n,A.f(n).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.L(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.h(b,3))return!1}}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cp.prototype={
X(){var s=this
return new A.cp(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.f.f},
gJ(){var s=this.f.f
s=s==null?null:s.gJ()
return s==null?1:s},
gK(){return B.z},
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
p===$&&A.P()
return q<p.byteLength},
ck(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.P()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.aD(s[q],p)&1},
af(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.ck(a):0
else s=r.bt(this.ck(0),a)
return s},
bf(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.P()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.S(B.b.t(b),0,1)
if(!(r>=0&&r<8))return A.a(B.av,r)
o=B.av[r]
n=B.a.ae(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.af(b)},
m(a,b,c){return this.bf(b,c)},
gE(){return this.af(0)},
sE(a){this.bf(0,a)},
gM(){return this.f.c===2?this.af(0):this.af(1)},
sM(a){this.bf(this.f.c===2?0:1,a)},
gL(){return this.f.c===2?this.af(0):this.af(2)},
sL(a){this.bf(this.f.c===2?0:2,a)},
gA(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.bu(s.ck(0))
else{q=r.c
if(q===2)r=s.af(1)
else r=q<4?r.gJ():s.af(3)}return r},
sA(a){this.bf(this.f.c===2?1:3,a)},
gV(){return this.gA()/this.f.gJ()},
gW(){return this.f.c===2?this.af(0):A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cp){s=A.m(p,A.f(p).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.af(0)!==s.h(b,0))return!1
if(q>1){if(p.af(1)!==s.h(b,1))return!1
if(q>2){if(p.af(2)!==s.h(b,2))return!1
if(q>3)if(p.af(3)!==s.h(b,3))return!1}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cq.prototype={
X(){var s=this
return new A.cq(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.d.e},
gJ(){var s=this.d.e
s=s==null?null:s.gJ()
return s==null?65535:s},
gK(){return B.M},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
ao(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.bt(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.ao(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gE(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.e0(r[s])
r=s}return r},
sE(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this,q=r.d,p=q.e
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
s=p.e_(q[s])
q=s}return q},
sM(a){var s,r=this.d,q=r.c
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
gL(){var s,r=this,q=r.d,p=q.e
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
s=p.dZ(q[s])
q=s}return q},
sL(a){var s,r=this.d,q=r.c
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
q=p}else q=q.gJ()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.bu(q[s])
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
gV(){return this.gA()/this.d.gJ()},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cq){s=A.m(p,A.f(p).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ao(0)!==s.h(b,0))return!1
if(q>1){if(p.ao(1)!==s.h(b,1))return!1
if(q>2){if(p.ao(2)!==s.h(b,2))return!1
if(q>3)if(p.ao(3)!==s.h(b,3))return!1}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cr.prototype={
X(){var s=this
return new A.cr(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.f.f},
gJ(){var s=this.f.f
s=s==null?null:s.gJ()
return s==null?3:s},
gK(){return B.A},
gdG(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gdG()
s.d=r&7
s.c=s.e+B.a.u(r,3)}r=s.c
q=q.d
q===$&&A.P()
return r<q.length},
cl(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.P()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aD(s[r],q)&3},
ag(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.cl(a):0
else s=r.bt(this.cl(0),a)
return s},
bg(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.P()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.S(B.b.t(b),0,3)
o=B.a.u(r,1)
if(!(o<4))return A.a(B.ao,o)
n=B.ao[o]
o=B.a.ae(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.ag(b)},
m(a,b,c){return this.bg(b,c)},
gE(){return this.ag(0)},
sE(a){this.bg(0,a)},
gM(){return this.f.c===2?this.ag(0):this.ag(1)},
sM(a){this.bg(this.f.c===2?0:1,a)},
gL(){return this.f.c===2?this.ag(0):this.ag(2)},
sL(a){this.bg(this.f.c===2?0:2,a)},
gA(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.bu(s.cl(0))
else{q=r.c
if(q===2)r=s.ag(1)
else r=q<4?r.gJ():s.ag(3)}return r},
sA(a){this.bg(this.f.c===2?1:3,a)},
gV(){return this.gA()/this.f.gJ()},
gW(){return this.f.c===2?this.ag(0):A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cr){s=A.m(p,A.f(p).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ag(0)!==s.h(b,0))return!1
if(q>1){if(p.ag(1)!==s.h(b,1))return!1
if(q>2){if(p.ag(2)!==s.h(b,2))return!1
if(q>3)if(p.ag(3)!==s.h(b,3))return!1}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cs.prototype={
X(){var s=this
return new A.cs(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 4294967295},
gK(){return B.N},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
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
gE(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sE(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s=this.d,r=s.c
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
sM(a){var s,r=this.d,q=r.c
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
gL(){var s=this.d,r=s.c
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
sL(a){var s,r=this.d,q=r.c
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
gV(){return this.gA()/4294967295},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cs){s=A.m(n,A.f(n).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=J.L(b)
r=n.d
q=r.c
if(s.gk(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.h(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.h(b,3))return!1}}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.ct.prototype={
X(){var s=this
return new A.ct(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.e.f},
gJ(){var s=this.e.f
s=s==null?null:s.gJ()
return s==null?15:s},
gK(){return B.D},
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
o===$&&A.P()
return s<o.length},
cm(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.P()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aD(s[r],q)&15},
ah(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.cm(a):0
else s=r.bt(this.cm(0),a)
return s},
bh(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.P()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.S(B.b.t(b),0,15)
o=r===4?15:240
n=B.a.ae(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.ah(b)},
m(a,b,c){return this.bh(b,c)},
gE(){return this.ah(0)},
sE(a){this.bh(0,a)},
gM(){return this.e.c===2?this.ah(0):this.ah(1)},
sM(a){this.bh(this.e.c===2?0:1,a)},
gL(){return this.e.c===2?this.ah(0):this.ah(2)},
sL(a){this.bh(this.e.c===2?0:2,a)},
gA(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.bu(s.cm(0))
else{q=r.c
if(q===2)r=s.ah(1)
else r=q<4?r.gJ():s.ah(3)}return r},
sA(a){this.bh(this.e.c===2?1:3,a)},
gV(){return this.gA()/this.e.gJ()},
gW(){return this.e.c===2?this.ah(0):A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.ct){s=A.m(p,A.f(p).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){q=p.e.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ah(0)!==s.h(b,0))return!1
if(q>1){if(p.ah(1)!==s.h(b,1))return!1
if(q>2){if(p.ah(2)!==s.h(b,2))return!1
if(q>3)if(p.ah(3)!==s.h(b,3))return!1}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.cu.prototype={
X(){var s=this
return new A.cu(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.d.e},
gJ(){var s=this.d.e
s=s==null?null:s.gJ()
return s==null?255:s},
gK(){return B.n},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
ao(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.bt(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.ao(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.t(B.b.S(c,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gE(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.e0(r[s])
r=s}return r},
sE(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.t(B.b.S(a,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this,q=r.d,p=q.e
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
s=p.e_(q[s])
q=s}return q},
sM(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(B.b.S(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.t(B.b.S(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gL(){var s,r=this,q=r.d,p=q.e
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
s=p.dZ(q[s])
q=s}return q},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.t(B.b.S(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.t(B.b.S(a,0,255))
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
s=p.bu(q[s])
q=s}return q},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.t(B.b.S(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.t(B.b.S(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gV(){return this.gA()/this.d.gJ()},
gW(){return this.d.c===2?this.gE():A.a2(this)},
gp(a){return new A.U(this)},
O(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cu){s=A.m(p,A.f(p).i("d.E"))
s=A.t(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.t(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ao(0)!==s.h(b,0))return!1
if(q>1){if(p.ao(1)!==s.h(b,1))return!1
if(q>2){if(p.ao(2)!==s.h(b,2))return!1
if(q>3)if(p.ao(3)!==s.h(b,3))return!1}}return!0}return!1},
gD(a){var s=A.m(this,A.f(this).i("d.E"))
return A.t(s)},
ai(a){return A.b7(this,null,a,null)},
$iq:1,
$ix:1,
$ir:1}
A.d1.prototype={
X(){return new A.d1()},
gk(a){return 0},
gJ(){return 0},
gK(){return B.n},
gR(){return null},
h(a,b){return 0},
m(a,b,c){},
gE(){return 0},
sE(a){},
gM(){return 0},
sM(a){},
gL(){return 0},
sL(a){},
gA(){return 0},
sA(a){},
gV(){return 0},
gW(){return 0},
gn(){return this},
l(){return!1},
O(a,b){if(b==null)return!1
return b instanceof A.d1},
gD(a){return 0},
gp(a){return new A.U(this)},
ai(a){return this},
$iq:1,
$ix:1,
$ir:1}
A.hw.prototype={
q(a){return"ImageException: "+this.a}}
A.hS.prototype={
C(a){var s,r=this,q=r.a
if(q===r.c.length)r.d7(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
dY(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.d7(r)
r=p.c
q=p.a
B.f.al(r,q,q+s,a)
p.a+=s},
a9(a){var s=this
if(s.b){s.C(B.a.u(a,8)&255)
s.C(a&255)
return}s.C(a&255)
s.C(B.a.u(a,8)&255)},
aS(a){var s=this
if(s.b){s.C(B.a.u(a,24)&255)
s.C(B.a.u(a,16)&255)
s.C(B.a.u(a,8)&255)
s.C(a&255)
return}s.C(a&255)
s.C(B.a.u(a,8)&255)
s.C(B.a.u(a,16)&255)
s.C(B.a.u(a,24)&255)},
d7(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.f.al(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.z.prototype={
b2(){return"PdfEditReason."+this.b}}
A.dq.prototype={
cD(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.lY(),b0=$.p_(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.e(A.R("Pattern matching error"))
r=A.bI(b6,0)
q=A.bI(b6,4)
p=A.bI(b6,8)
o=A.bI(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.bI(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.bI(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.bI(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.bI(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.hd(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.by()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.by()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.by()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.by()
o=(g^d)>>>0
A.hb(b6,k,a2)
A.hb(b6,j,a3)
A.hb(b6,i,a4)
A.hb(b6,h,o)}}}
A.hd.prototype={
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
$S:32}
A.ha.prototype={
$1(a){var s,r,q,p=$.lY(),o=a>>>24,n=p.length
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
A.hc.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:20}
A.eQ.prototype={
q(a){return this.b.q(0)},
dT(a,b,c){var s=this,r=s.a.b0(a,b),q=r.a,p=r.b,o=new A.hl(),n=new A.hk()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
bU(a,b){return this.dT(a,b,0)},
fh(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.gj.a(a)
s=e.b
r=A.hh(b)+" RG "+B.b.az(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.X)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.dT(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.a6(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.c.c3(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.R("Pattern matching error"))
if(typeof f!=="number")return f.T()
if(typeof h!=="number")return A.N(h)
if(typeof i!=="number")return i.T()
if(typeof g!=="number")return A.N(g)
e.be(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.a6(o[l],B.c.gaJ(o),"l")
s.a+="S\n"}},
ff(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.gj.a(a)
s=this.b
r=A.hh(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.X)(a),++q){p=a[q]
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
if(!n)throw A.e(A.R("Pattern matching error"))
if(typeof k!=="number")return k.aa()
p=B.b.az(B.b.S(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.T()
p=m+k*c
A.a1(j)
this.a6(j,p,"m")
if(typeof l!=="number")return A.N(l)
this.a6(j+l,p,"l")
s.a+="S\n"}},
fg(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
t.o.a(a)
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
if(!r)throw A.e(A.R("Pattern matching error"))
n=new A.hi(f)
m=new A.hj(f)
h.bU(s,q)
h.bU(f.d+f.b,f.c+f.a)
s=h.b
r=A.hh(b)+" rg "+A.hh(A.pC(b))+" RG "+B.b.az(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.a6(A.a1(r),A.a1(q),"m")
q=n.$1(16)
r=m.$1(1)
h.a6(A.a1(q),A.a1(r),g)
h.be(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.a6(A.a1(r),A.a1(q),g)
h.be(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.a6(A.a1(q),A.a1(r),g)
r=n.$1(5)
q=m.$1(19)
h.a6(A.a1(r),A.a1(q),g)
q=n.$1(5)
r=m.$1(15)
h.a6(A.a1(q),A.a1(r),g)
r=n.$1(4)
q=m.$1(15)
h.a6(A.a1(r),A.a1(q),g)
h.be(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.a6(A.a1(q),A.a1(r),g)
h.be(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.cq,B.cr,B.cp],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.a6(A.a1(j),A.a1(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.a6(A.a1(p),A.a1(i),g)}s.a+="S\n"},
be(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.a6(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.a6(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.a6(c,d,"c")},
a6(a,b,c){var s,r,q
this.c=new A.M(a,b)
s=this.a.b0(a,b)
r=this.b
q=B.b.az(s.a,3)+" "+B.b.az(s.b,3)+" "+c+"\n"
r.a+=q}}
A.hl.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:29}
A.hk.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:29}
A.hi.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:10}
A.hj.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:10}
A.lL.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.d)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bp,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.bP(m))B.c.P(l,a.Z(m,new A.lK(o,m),n))
return l},
$S:21}
A.lK.prototype={
$1(a){return A.rG(this.a,a,this.b)},
$S:43}
A.kH.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.bb)
s=A.E(h,t.av)
r=new A.kI(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.X)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.c.v(r.$1(B.b.t(A.aF(n))).a,o)}for(h=this.b.gaH(),q=h.a,n=A.f(h),h=new A.ce(q.gp(q),h.b,n.i("ce<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.os(l)
if(!q.N(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.fL(q,q.r,A.f(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.os(n==null?q.a(n):n)
r.$1(i.a).c.v(0,i.b)}s.a_(0,new A.kG(a))
return a.ar()},
$S:8}
A.kI.prototype={
$1(a){var s,r
this.a.cu(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.bX(A.b([],t.e2),A.E(r,t.N),A.bd(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:85}
A.kG.prototype={
$2(a,b){return A.qY(this.a,A.j(a),t.av.a(b))},
$S:92}
A.bX.prototype={}
A.b4.prototype={
gc4(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.lX()
r.d=s
q=s}return q},
gbq(){var s=this.gc4(),r=B.a3.h(0,s)
if(r==null)s=B.cx.N(0,s)?"other":null
else s=r
return s},
gdH(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gc4()!==3&&!s.bO("Cap")},
bO(a){return!J.D(A.d0(this.a,a,new A.ik(this),t.S),0)},
bX(a){return A.d0(this.a,a,new A.ix(this),t.N)},
b9(a,b){return!J.D(A.d0(this.a,a,new A.ir(this,b),t.S),0)},
gdL(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gfE(){return A.d_(this.a,new A.io(this))},
cJ(a){var s,r=this.a,q=t.S,p=A.d0(r,a,new A.im(this),q)
if(J.D(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.j(p)],t.a),q)
q=s
if(typeof q!=="number")return q.b6()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.j(p)],t.a),t.n)}},
fH(a){var s,r,q=null,p=this.a,o=A.am(p,16,new A.ip(this),t.o),n=J.L(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.e(A.R("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.cB(s,l,k,j)
r=a.bY(Math.min(A.b6(s),A.b6(k)),Math.max(A.b6(l),A.b6(j)))
if(typeof s!=="number")return s.c2()
if(typeof k!=="number")return A.N(k)
if(typeof l!=="number")return l.c2()
if(typeof j!=="number")return A.N(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
fC(a){var s,r,q,p,o,n,m=A.b([],t.w)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.o,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.am(s,32,new A.il(this,n,a),o))
return m},
e6(a){var s,r,q,p,o,n,m,l=new A.it(this,a),k=A.b([],t.w)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.ag(n)
if(m!==0)k.push(n)}return k},
ge5(){return A.am(this.a,12,new A.is(this),t.i)},
fM(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.am(s,16,new A.iv(this),r)},
bk(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.bO(p))o.b9(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.ik.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:0}
A.ix.prototype={
$1(a){var s=this.a
return A.d_(s.a,new A.iw(s,a))},
$S:23}
A.iw.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:5}
A.ir.prototype={
$1(a){var s=this.a
return A.mb(s.a,this.b,new A.iq(s,a),t.S)},
$S:0}
A.iq.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:0}
A.io.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:5}
A.im.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:0}
A.ip.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bS(r,a,4)},
$S:7}
A.il.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bS(f,a,8)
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
if(!f)throw A.e(A.R("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.c.aT(j)
i=A.b([r,p,n,l],g)
B.c.aT(i)
return this.c.cB(B.c.gaI(j),B.c.gaI(i),B.c.gaJ(j),B.c.gaJ(i))},
$S:7}
A.it.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.am(n,m*8,new A.iu(o,a,m),t.o)
o=t.u
n=A.b([],o)
for(s=J.L(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.bY(s.h(l,q),s.h(l,q+1))
B.c.P(n,A.b([p.a,p.b],o))}return n},
$S:7}
A.iu.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bS(r,a,q*2)},
$S:7}
A.is.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.c.gaJ(A.bS(q,a,3))
r=A.ao("(?:^|\\s)(\\d*\\.?\\d+)\\s+w\\s").cF(r.gfE())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.tf(s)},
$S:48}
A.iv.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.ac(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:0}
A.kf.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gbq()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.bO("IRT")
r=a.cJ("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.bX("Contents")
p=A.ao("\\r\\n|\\r")
o=A.aR(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.fH(n)
l=a.fC(n)
n=a.e6(n)
k=e==="drawing"?a.ge5():1
j=a.fM()
i=a.bX("T")
h=A.ou(a.bX("M"))
if(h==null)h=A.ou(a.bX("CreationDate"))
g.c.m(0,q,A.ak(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gdH(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:9}
A.jE.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.dY(new A.Z(r,A.f(r).i("Z<1>")),j),r.P(0,s.a),r=A.fL(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.X)
if(!A.h0(l,a,p,new A.jD(s,p)))throw A.e(B.X)}r=s.a
if(r.a!==0)A.rK(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.v(new A.bO("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.bG(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.X)(k),++n)A.qJ(l,a,o,k[n])},
$S:3}
A.jD.prototype={
$1(a){var s,r,q,p
if(a.gbq()==null)throw A.e(B.X)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gdH())A.v(B.b8)
r=A.ao("\\r\\n|\\n")
q=!1
if(a.b9("Contents",A.aR(s,r,"\r")))if(a.b9("M",A.oA(new A.aI(Date.now(),0,!1)))){if(a.bO("RC")){p=B.aF.ew(s,0,s.length)
r=p==null?s:p
r=a.b9("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.aR(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.v(B.b2)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.aT)},
$S:9}
A.jF.prototype={
$1(a){return J.D(t.cv.a(a).h(0,"kind"),"highlight")},
$S:59}
A.kj.prototype={
$1(a){var s,r,q,p=this,o=a.cJ(a.gc4()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].v(0,o)}q=a.cJ("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].v(0,p.b)}},
$S:9}
A.kk.prototype={
$2(a,b){A.j(a)
return A.j(b)-a},
$S:5}
A.kl.prototype={
$1(a){return a.bk(0)},
$S:9}
A.js.prototype={
$1(a){return B.a3.h(0,A.j(a))===this.a},
$S:1}
A.jt.prototype={
$0(){return A.v(B.q)},
$S:26}
A.ju.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.a.a5(J.ag(this.c),2)],t.a),t.S)+1},
$S:0}
A.jv.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:0}
A.jw.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:0}
A.jx.prototype={
$2(a,b){A.aq(a)
A.aq(b)
if(b.length!==0&&!this.a.b9(a,b))throw A.e(B.q)},
$S:68}
A.jy.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:0}
A.k_.prototype={
$1(a){return this.a.Z(this.b,new A.k1(this.c,t.eV.a(a)),t.q)},
$S:70}
A.k1.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.h0(s,a,o,new A.k0(p,o))},
$S:2}
A.k0.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:9}
A.jY.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gbq()==null||b.gdL())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:25}
A.jZ.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gdL())throw A.e(B.q)},
$S:25}
A.ke.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.b_(s==null?""+b:s,null)},
$S:5}
A.k8.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:1}
A.ea.prototype={}
A.j4.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.aV)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.ay(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
aY(){var s,r,q,p,o,n,m
for(s=this.c,s=new A.aj(s,s.r,s.e,A.f(s).i("aj<2>")),r=t.a,q=t.n;s.l();){p=s.d
o=p.e
if(o!==0){n=p.a
n.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
m=n.b.aR(0,o)
if(m!=null)n.j("free",A.b([m],r),q)}p.e=0
o=p.a
o.j("FPDF_CloseDocument",A.b([p.b],r),q)
p=p.c
if(p!==0)o.j("free",A.b([p],r),q)}}}
A.jI.prototype={
$1(a){return A.j(a)+1},
$S:0}
A.jJ.prototype={
$0(){return 0},
$S:13}
A.jL.prototype={
$2(a,b){var s,r,q,p=this
t.L.a(a)
t.f5.a(b)
s=J.L(a)
if(s.gH(a))return
r=p.b
q=p.c
if(b==null)A.h_(r,a,q)
else A.aa(A.cZ(p.d.a),new A.jQ(r,a,b,q),t.P)
B.c.P(p.e,s.aQ(a,new A.jR(p.a),t.S))},
$S:88}
A.jQ.prototype={
$1(a){var s,r,q,p=this,o=p.b
A.h_(p.a,o,a)
p.c.$1(a)
s=A.b([],t.t)
for(r=J.L(o),q=0;q<r.gk(o);++q)s.push(q)
A.h_(a,s,p.d)},
$S:16}
A.jR.prototype={
$1(a){var s
A.j(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:0}
A.jM.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.f8.a(b)
s=a.b_(a)
for(r=A.W(s),q=r.c,r=r.i("bw<1>"),p=0;p<s.length;p+=20){o=new A.bw(s,p,null,r)
o.cU(s,p,null,q)
b.$1(o.fL(0,20).b_(0))}},
$S:41}
A.jN.prototype={
$1(a){var s,r,q,p,o,n
t.Y.a(a)
s=this.a
r=A.b([],t.t)
for(q=J.ar(a),p=q.gp(a),o=this.b;p.l();){n=p.gn()
if(!o.N(0,n))r.push(n)}s.$2(r,null)
this.c.$2(q.b1(a,o.gbl(o)),new A.jP(s))},
$S:42}
A.jP.prototype={
$1(a){t.L.a(a)
this.a.$2(a,new A.jO(a))},
$S:15}
A.jO.prototype={
$1(a){return A.og(a,this.a.length)},
$S:27}
A.jK.prototype={
$1(a){var s,r
t.L.a(a)
s=A.t1(this.a,a)
r=A.W(a)
B.c.P(this.b,new A.a8(a,r.i("A(1)").a(new A.jG(s)),r.i("a8<1>")))
this.c.$2(s,new A.jH(s))},
$S:15}
A.jG.prototype={
$1(a){return!J.mT(this.a,A.j(a))},
$S:1}
A.jH.prototype={
$1(a){var s,r,q
for(s=this.a,r=J.L(s),q=0;q<r.gk(s);++q)A.oI(a,q)
A.og(a,r.gk(s))},
$S:27}
A.kD.prototype={
$1(a){var s,r,q=this.a,p=this.b
A.h_(q,p,a)
s=A.ob(a)
if(s===0)return B.a2
for(r=0;r<p.length;++r)A.oI(a,r)
return A.aa(A.cZ(q.a),new A.kC(a,p,s,q),t.L)},
$S:28}
A.kC.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.h_(m.a,k,a)
if(A.ob(a)===m.c)return B.a2
l=A.b([],l)
for(k=A.hx(s,0,t.S),s=J.Q(k.a),q=k.b,k=new A.aK(s,q,A.f(k).i("aK<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.M(q+o,s.gn()):A.v(A.aC())
n=o.b
if(A.mK(A.eJ(a,o.a,0,!1),A.eJ(p,n,0,!1)))l.push(n)}return l},
$S:28}
A.k9.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.ag(s.d),s.e],t.a),t.S)},
$S:0}
A.jV.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.mD(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)
this.b.v(0,this.c)},
$S:3}
A.k5.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.am(q,16,new A.k4(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.a.a7(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.k4.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:3}
A.k6.prototype={
$1(a){return A.bG(this.a.a,a)},
$S:11}
A.ki.prototype={
$1(b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=b0.a,a7=b0.b,a8=t.a,a9=t.S
if(a6.j("FPDF_GetFormType",A.b([a7],a8),a9)===2)throw A.e(B.am)
s=this.a
r=s.a
q=a6.j("FPDF_GetPageCount",A.b([a7],a8),a9)
p=A.E(a9,a9)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.e3,k=A.hx(m,0,l),j=J.Q(k.a),i=k.b,k=new A.aK(j,i,A.f(k).i("aK<1>"));k.l();){h=k.c
h=h>=0?new A.M(i+h,j.gn()):A.v(A.aC())
g=h.a
f=h.b
if(f.a===0&&!p.B(f.b))p.m(0,f.b,g)
else B.c.v(n,g)}if(!(m.length===q&&new A.aM(p,p.$ti.i("aM<1,2>")).ad(0,new A.kg()))){k=A.b([],o)
for(e=0;e<q;++e)if(!b0.fb(e))k.push(e)
d=A.pM(new A.a8(k,t.fT.a(p.gaZ()),t.dD),a9)
if(d!=null)throw A.e(A.aT(B.c9,a5,a5,B.e,a5,d+1))
if(k.length!==0&&a6.j("FPDF_GetSecurityHandlerRevision",A.b([a7],a8),a9)>=0)throw A.e(A.aT(B.ca,a5,a5,B.e,a5,B.c.gaI(k)+1))
if(k.length!==0)return A.of(s,m)}c=A.mn(s,m,n,b0,!1)
for(e=q-1,a6=t.n;e>=0;--e)if(!p.B(e))r.j("FPDFPage_Delete",A.b([a7,e],a8),a6)
a6=A.b([],o)
for(e=0;e<q;++e){a7=p.h(0,e)
if(a7!=null)a6.push(a7)}B.c.P(a6,c)
b=!A.cS(a6.length,a9).ad(0,new A.kh(a6))&&A.ra(b0)
a=A.ot(b0,a6)
a0=A.m9(n,a9)
for(a6=A.hx(m,0,l),a7=J.Q(a6.a),a8=a6.b,a6=new A.aK(a7,a8,A.f(a6).i("aK<1>")),a9=!b;a6.l();){o=a6.c
o=o>=0?new A.M(a8+o,a7.gn()):A.v(A.aC())
a1=o.a
f=o.b
e=f.b
a2=f.c
o=!a0.N(0,a1)
if(o&&!a.N(0,a1)&&B.a.a7(a2,4)===0)continue
a3=s.h(0,f.a)
a4=A.oi(a3,e)
A.mo(b0,a1,a4,a2)
if(!o||!a.N(0,a1)||a9)continue
if(!A.mK(A.eJ(b0,a1,a2,!1),A.eJ(a3,e,0,!1))){A.rL(s,m,a1,b0)
A.mo(b0,a1,a4,a2)}}return b0.ar()},
$S:8}
A.kg.prototype={
$1(a){t.gM.a(a)
return a.a===a.b},
$S:46}
A.kh.prototype={
$1(a){var s
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]===a},
$S:1}
A.k7.prototype={
$1(a){var s=this.a,r=t.cz.a(a).b.index,q=B.j.aL(s,B.j.dR(s," obj",r),r)
return B.j.N(q,"/Parent")&&B.j.N(q,"/Resources")},
$S:47}
A.kd.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.km.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.k3.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.ot(a,A.mn(o,n,A.cS(n.length,t.S),a,!0))
for(n=A.hx(n,0,t.e3),s=J.Q(n.a),r=n.b,n=new A.aK(s,r,A.f(n).i("aK<1>"));n.l();){q=n.c
q=q>=0?new A.M(r+q,s.gn()):A.v(A.aC())
p=q.b
A.mo(a,q.a,A.oi(o.h(0,p.a),p.b),p.c)}return a.ar()},
$S:8}
A.dN.prototype={}
A.bg.prototype={
fq(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.o.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.i5(e,this)
p=new A.i6(e,this)
o=J.L(a)
n=Math.max(J.mU(q.$1(o.h(a,0))),0)
m=Math.min(J.mS(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.mU(p.$1(o.h(a,1))),0)
k=Math.min(J.mS(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.i4.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.L(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.e(A.R("Pattern matching error"))
n.toString
r=B.b.t(A.aF(n))
q=A.b([],t.u)
p.toString
s=J.Q(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.aF(m))}s=this.a
o.toString
l=B.b.t(A.aF(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bg(r,q,s[l])},
$S:96}
A.i5.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:10}
A.i6.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:10}
A.eC.prototype={
gfs(){return""+this.c+":"+this.d},
gbq(){var s=B.k.h(0,this.f)
s.toString
return s},
gfz(){var s=this.f,r=B.k.h(0,s)
r.toString
if(r!=="comboBox"){s=B.k.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gbn(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gU(),q.e],t.a),t.S)
q.r!==$&&A.lX()
q.r=r
p=r}return p},
gcI(){return(this.gbn()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gdQ(){var s=B.k.h(0,this.f)
s.toString
return s==="text"&&(this.gbn()&4096)!==0},
gcH(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gU(),this.e],t.a),t.S)!==0},
gaq(){var s,r=this,q=r.w
if(q===$){s=A.d_(r.a.a,new A.jm(r))
r.w!==$&&A.lX()
r.w=s
q=s}return q},
gfN(){var s=this.f,r=B.k.h(0,s)
r.toString
if(r!=="checkBox"){s=B.k.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.d_(this.a.a,new A.jo(this)):""},
gcL(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h===$){s=i.f
r=B.k.h(0,s)
r.toString
if(r!=="comboBox"){s=B.k.h(0,s)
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
if(k===0){k=r.e=q.bV(m)
if(k===0)A.v(B.L)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.d_(q,new A.jn(i,l)));++l}j=s}else j=B.e
i.x!==$&&A.lX()
h=i.x=j}return h},
gbZ(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gcL(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.bV(n)
if(k===0)A.v(B.L)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.k.h(0,s)
r.toString
if(r!=="checkBox"){s=B.k.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.d_(o,new A.jp(j))},
gfn(){return A.am(this.a.a,4,new A.jl(this),t.cD)},
eI(a){return!J.D(A.d0(this.a.a,a,new A.jg(this),t.S),0)},
gde(){return A.d0(this.a.a,"MaxLen",new A.ji(this),t.I)},
eP(){var s,r,q,p=this
if(p.gcI()||(p.gbn()&8388608)!==0)return null
p.cp(B.j.aa("i",5000))
s=p.a
r=s.a
q=A.d_(r,new A.jj(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return q>0&&q<5000?q:null},
cc(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gU(),this.e],t.a),t.S)===0)throw A.e(A.aT(B.bN,null,this.gaq(),B.e,null,null))},
cp(a){var s,r,q=this
q.cc()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gU(),q.b],t.a),t.S)
A.mb(r,a,new A.jk(q),t.q)},
eY(a){var s,r,q,p,o=this
if(o.gcH()===a)return
o.cc()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gU(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gU()],q),p)
if(o.gcH()===a)return
s=o.gbq()==="radioButton"&&!a?B.bP:B.az
throw A.e(A.aT(s,null,o.gaq(),B.e,null,null))},
em(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gcL(),h=B.c.bo(i,a)
if(h<0){i=B.k.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gbn()&262144)===0)throw A.e(A.eW('"'+a+'" is not one of the choices of "'+k.gaq()+'".'))
return k.dm(a)}k.cc()
if((k.gbn()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.bV(n)
if(l===0)A.v(B.L)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gU(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gU()],r),q)
if(k.gbZ()!==a)throw A.e(A.aT(B.az,null,k.gaq(),B.e,null,null))},
dm(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ao("[\u2018\u2019\u201a\u2032]")
l=A.aR(a,l,"'")
s=A.ao("[\u201c\u201d\u201e\u2033]")
l=A.aR(l,s,'"')
s=A.ao("[\u2010-\u2015\u2212]")
l=A.aR(l,s,"-")
s=A.ao("[\xa0\u2000-\u200a\u202f]")
l=A.aR(l,s," ")
s=A.ao("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
l=A.aR(l,s,"")
l=A.aR(l,"\u2026","...")
s=A.ao(m)
r=o.gdQ()?"\r":" "
q=A.aR(l,s,r)
if(o.gbZ()===q)return
if(!o.ek(q)){l=o.gfz()?B.bR:B.aA
throw A.e(A.aT(l,n,o.gaq(),B.e,n,n))}p=o.gde()
if(p!=null&&new A.cw(q).gk(0)>p)throw A.e(A.aT(B.bS,n,o.gaq(),B.e,p,n))
o.cp(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gU()],t.a),t.S)
l=o.gbZ()
s=A.ao(m)
l=A.aR(l,s,"\n")
s=A.ao(m)
if(l!==A.aR(q,s,"\n"))throw A.e(A.aT(B.bT,n,o.gaq(),B.e,n,n))},
ek(a){var s,r,q,p=new A.jf()
if(new A.cw(a).ab(0,new A.ja(p)))return!1
s=t.al
r=s.i("a8<d.E>")
q=A.dY(new A.a8(new A.cw(a),s.i("A(d.E)").a(new A.jb(p)),r),r.i("d.E"))
if(q.a===0)return!0
p=new A.jd(this)
return q.ad(0,new A.jc(p.$1(" "),p))}}
A.jm.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jo.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jn.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gU(),s.e,this.b,a,b],t.a),t.S)},
$S:5}
A.jp.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jl.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gU(),r.e,a],t.a),t.S)===0)return null
s=B.c.gcQ(A.bS(p,a,1))
return s>0?s:null},
$S:49}
A.jg.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:0}
A.ji.prototype={
$1(a){var s=this.a
return A.am(s.a.a,4,new A.jh(s,a),t.I)},
$S:31}
A.jh.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.b.t(B.c.gcQ(A.bS(q,a,1)))
return s>0?s:null},
$S:31}
A.jj.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gU(),s.b,a,b],t.a),t.S)},
$S:5}
A.jk.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gU(),s.b,a],t.a),t.n)},
$S:2}
A.jf.prototype={
$1(a){return a<127},
$S:1}
A.ja.prototype={
$1(a){var s
A.j(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:1}
A.jb.prototype={
$1(a){return!this.a.$1(A.j(a))},
$S:1}
A.jd.prototype={
$1(a){var s,r=this.a
r.cp(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return A.oH(s,new A.je(r))},
$S:51}
A.je.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gU(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.jc.prototype={
$1(a){return!A.mK(this.a,this.b.$1(A.fq(A.j(a))))},
$S:1}
A.kB.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.mD(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gU()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)}},
$S:2}
A.lQ.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.d),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.bP(r))continue
A.mx(a,r,new A.lO(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.D(o[s].h(0,"page"),r))break A
A.mx(a,r,new A.lP(p,a,r,o))}++r}return o},
$S:21}
A.lO.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.mp(s.b,a,q,new A.lN(s.d,q,r,A.bG(r,a)))},
$S:2}
A.lN.prototype={
$1(a){var s,r,q,p=this,o=a.gaq(),n=a.f,m=B.k.h(0,n)
m.toString
s=A.my(p.c,a.e,p.d)
r=a.gbZ()
q=B.k.h(0,n)
q.toString
if(q!=="checkBox"){n=B.k.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.gcH()
B.c.v(p.a,A.ak(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gfN(),"options",a.gcL(),"isReadOnly",a.gcI(),"isMultiline",a.gdQ(),"fontSize",a.gfn()],t.N,t.X))},
$S:17}
A.lP.prototype={
$1(a){var s=this
A.mp(s.b,a,s.c,new A.lM(s.a,s.d))},
$S:2}
A.lM.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.k.h(0,a.f)
s.toString
if(s==="text"){s=a.gde()
if(s==null)s=a.eI("T")?null:a.eP()}else s=null
r.m(0,"maxLength",s)
return s},
$S:17}
A.kZ.prototype={
$1(a){return isFinite(A.a1(a))},
$S:53}
A.l1.prototype={
$1$1(a,b){var s=this
b.i("0(J)").a(a)
return A.aa(A.ay(s.a,s.b),new A.l2(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:54}
A.l2.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.b4)
s=this.a
if(s.length!==0)A.qX(a,s)
a.cE()
s=this.b
new A.Z(s,A.f(s).i("Z<1>")).a_(0,a.gfc())
return this.c.$1(a)},
$S(){return this.d.i("0(J)")}}
A.l4.prototype={
$2(a,b){var s,r,q,p,o=A.E(t.S,t.dQ)
for(s=J.Q(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.qm(a,q,p))}return o},
$S:55}
A.l7.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.l9(s.b,t.J.a(a),s.c),t.ha),p=q.a,o=q.b
return new A.M(s.d.length===0?p:A.tE(p,new A.la(r)),o)},
$S:56}
A.l9.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gH(p)){s=q.c
s=new A.Z(s,A.f(s).i("Z<1>"))}else s=p
r=q.a.$2(a,s)
A.qK(a,q.c,p)
a.cE()
return new A.M(a.ar(),r)},
$S:57}
A.la.prototype={
$0(){return this.a.$1$1(new A.l8(),t.p)},
$S:20}
A.l8.prototype={
$1(a){return a.ar()},
$S:8}
A.l5.prototype={
$2(a,b){t.Y.a(b)
return A.aa(A.ay(this.a,new A.be(a,this.b.b)),new A.l6(this.c,b),t.dc)},
$S:58}
A.l6.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:33}
A.l3.prototype={
$1(a){var s,r,q,p
A.j(a)
s=this.b
r=s.h(0,a)
r.toString
q=this.a
p=q.a.h(0,a)
p.toString
r=r.b
r===$&&A.P()
p=p.b
p===$&&A.P()
if(A.tw(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.dM(r,q)
s=q}else s=!0
return s},
$S:1}
A.l_.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:33}
A.l0.prototype={
$2(a,b){var s,r
A.j(a)
t.dQ.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.dM(s,r))throw A.e(A.aT(B.bU,null,null,B.e,null,a+1))},
$S:60}
A.af.prototype={
ed(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.Z(b,new A.iU(a),t.R),f=A.eJ(a,b,0,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.X)(c),++p){for(o=A.mv(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.c.v(r,m)}for(p=0;p<c.length;c.length===o||(0,A.X)(c),++p)for(s=A.mv(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.X)(s),++l){q=s[l]
B.f.b4(f,q.a,q.b,0)}s=A.tx(f)
this.b!==$&&A.h5()
this.b=s},
dM(a,b){t.W.a(a)
return A.cS(a.length,t.S).ab(0,new A.iV(this,a,b))}}
A.iU.prototype={
$1(a){return A.bG(this.a.a,a)},
$S:11}
A.iV.prototype={
$1(a){var s,r
A.j(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.gdP()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:1}
A.jq.prototype={
$2(a,b){var s,r,q,p,o,n
A.j(a)
t.W.a(b)
for(p=J.Q(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.oS(n,r))}A.qL(n,a,b,o,this.c.N(0,a))},
$S:61}
A.jC.prototype={
$1(a){var s=this
A.mp(s.a,a,s.b,new A.jB(s.c,s.d,s.e))},
$S:2}
A.jB.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gcI())A.v(A.aT(B.bO,null,a.gaq(),B.e,null,null))
q=r.b
p=r.c
r=a.f
o=B.k.h(0,r)
o.toString
if(o!=="checkBox"){o=B.k.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.v(A.eW('"'+a.gaq()+'" can only be ticked or not.'))
a.eY(p)}else{if(q==null)A.v(A.eW('"'+a.gaq()+'" needs text.'))
o=B.k.h(0,r)
o.toString
if(o!=="comboBox"){r=B.k.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.em(q)
else a.dm(q)}}catch(n){r=A.bh(n)
if(r instanceof A.B){s=r
if(s.a!==B.aA)throw A.e(s.dE(A.b([a.gfs()],t.s)))
this.c.m(0,l,s)}else throw n}m.aR(0,l)},
$S:17}
A.jr.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.bG(a,a1)
for(s=J.Q(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.l();){m=s.gn()
l=m.b
k=m.c
m=l.length
j=m===4
i=c
h=c
g=c
if(j){if(0>=m)return A.a(l,0)
f=l[0]
if(1>=m)return A.a(l,1)
i=l[1]
if(2>=m)return A.a(l,2)
h=l[2]
if(3>=m)return A.a(l,3)
g=l[3]}else f=c
if(!j)throw A.e(A.R("Pattern matching error"))
e=a0.bW(f,i,h,g)
if(!o||A.o7(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.oO(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.mt(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.v(B.y)},
$S:3}
A.jT.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.bG(a1,a4),a3=A.b([],t.au)
for(s=this.b,r=J.ar(s),q=r.gp(s);q.l();){p=q.gn()
for(o=A.o7(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.X)(o),++m){l=o[m]
k=l.b
if(p.fq(k))a3.push(new A.M(l.a,k))}}if(a3.length===0)return B.a7
j=A.mA(a0,a4,0,!0)
for(s=r.gp(s),r=this.c,q=t.a,p=t.n;s.l();){o=s.gn()
i=o.b
h=o.c
o=i.length
n=o===4
g=a
f=a
e=a
if(n){if(0>=o)return A.a(i,0)
d=i[0]
if(1>=o)return A.a(i,1)
g=i[1]
if(2>=o)return A.a(i,2)
f=i[2]
if(3>=o)return A.a(i,3)
e=i[3]}else d=a
if(!n)throw A.e(A.R("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.mt(a1,o,a2.bW(d,g,f,e))],q),p)}c=A.mA(a0,a4,0,!0)
a0=A.bd(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.X)(a3),++m){s=a3[m]
b=A.mv(a2,s.b,-1)
if(b.length!==0&&B.c.ad(b,new A.jS(j,c)))a0.v(0,s.a)}return a0},
$S:62}
A.jS.prototype={
$1(a){return A.rt(this.a,this.b,t.k.a(a))},
$S:63}
A.ko.prototype={
$1(a){return B.b.t(B.b.S(a,0,600))},
$S:30}
A.B.prototype={
dE(a){var s=this
return new A.B(s.a,s.b,s.c,s.d,t.df.a(a),s.f)},
q(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.H(r==null?"":r)}}
A.be.prototype={}
A.J.prototype={
gU(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.bF(512)
r=n.ac(s,4)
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
cE(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.aR(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
cu(a){A.j(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.eW("There is no page "+(a+1)+"."))},
Z(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.D(s,0))throw A.e(A.aT(B.cl,null,null,B.e,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.j(s)],q),t.n)}},
bP(a){return A.am(this.a,8,new A.hR(this,a),t.y)},
fb(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
cO(a){var s,r,q=this.a,p=this.b,o=q.cP(p,a)
if(o==null)throw A.e(B.W)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.rd(o))throw A.e(B.aP)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.el(o)
return o},
ar(){return this.cO(!1)},
el(a){var s,r=this,q=null
try{q=A.aa(A.ay(r.a,new A.be(a,r.d)),new A.hQ(r),t.I)}catch(s){if(!(A.bh(s) instanceof A.B))throw s}if(J.D(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.e(B.ba)},
aY(){var s,r,q,p,o=this
o.cE()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.hP.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:0}
A.hR.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:1}
A.hQ.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:34}
A.lR.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.b3)
s=A.bS(k,a,4)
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
if(!q)throw A.e(A.R("Pattern matching error"))
return new A.cg(m,n,o,p,B.a.a7(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:11}
A.lt.prototype={
$1(a){var s="FPDF_GetDocPermissions",r=this.a,q=a.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.lu(m,r.j(s,A.b([q],p),o)),k=a.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.a.S(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(g?288:32),d=l.$1(4),c=l.$1(16),b=A.kb(a,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.kb(a,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.rF(r,q)}else r=!1
q=A.tj(a)
p=this.b.a
p=A.rl(p)||A.rb(p)
return A.ak(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsFilling",e,"allowsPrinting",d,"allowsCopying",c,"allowsNewPassword",!b,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:66}
A.lu.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:1}
A.aD.prototype={
gdP(){return A.cS(this.b*this.c,t.S).ad(0,new A.hW(this))}}
A.hW.prototype={
$1(a){var s=this.a.a,r=A.j(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:1}
A.lr.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.ac(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.b6()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.T()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dm(k,r,q[p])
p=i
if(typeof p!=="number")return p.T()
q=h.c
r=i
if(typeof r!=="number")return r.T();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.dm(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.T()
J.dm(k,r+2,B.f.h(h.c,i))
r=i
if(typeof r!=="number")return r.T()
q=h.c
p=i
if(typeof p!=="number")return p.T()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dm(k,r+3,q[p])
if(j){r=h.c
q=i
if(typeof q!=="number")return q.T()
q+=3
if(q>>>0!==q||q>=r.length)return A.a(r,q)
o=r[q]===255}else o=!1
j=o
r=i
if(typeof r!=="number")return r.T()
i=r+4}l=h.b
h=h.a
r=j?3:4
q=t.a
p=t.S
s=m.j("FPDFBitmap_CreateEx",A.b([l,h,r,a,l*4],q),p)
if(J.D(s,0))throw A.e(B.aY)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.j(s)],q),p)===0)throw A.e(B.K)}finally{m.j("FPDFBitmap_Destroy",A.b([A.j(s)],q),t.n)}},
$S:3}
A.ls.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.lD.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.Z(0,new A.lC(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.e(B.K)
return s},
$S:34}
A.lC.prototype={
$1(a){A.oP(this.a,a,this.b,B.au)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.v(B.y)},
$S:3}
A.kc.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.lq.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:0}
A.kF.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bS(s,a,4)},
$S:7}
A.lm.prototype={
$1(a){return A.lx(this.a,this.b,A.j(a))},
$S:1}
A.li.prototype={
$1(a){return A.mD(this.a,a)},
$S:1}
A.lj.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.fl(m,A.b([l],t.t),new A.le(m,a,k),j)
q=n.d
p=t.P
a.Z(0,new A.lf(m,q),p)
s=a.Z(0,new A.lg(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.D(r,0))throw A.e(B.ak)
try{k.Z(l,new A.lh(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.j(r)],o),t.n)}},
$S:16}
A.le.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:0}
A.lf.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.ov(n,a,new A.ld(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.v(B.y)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.ak)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:3}
A.ld.prototype={
$1(a){var s=this.a
return s==null?!A.lx(this.b,this.c,a):!s.N(0,a)},
$S:1}
A.lg.prototype={
$1(a){return A.bG(this.a,a)},
$S:11}
A.lh.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.ov(n,a,new A.lb(n,a))
else A.oj(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.fk(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.lc(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.j(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.v(B.y)},
$S:3}
A.lb.prototype={
$1(a){return A.lx(this.a,this.b,a)},
$S:1}
A.lc.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:0}
A.kN.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.bG(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gU()],d),c)
s=A.b([],t.fp)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.lx(g,a,p)){n=q.N(0,p)
n=!n}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.my(g,m,f)
n=l.length
k=n===4
j=null
i=null
if(k){if(0>=n)return A.a(l,0)
o.b=l[0]
if(1>=n)return A.a(l,1)
o.a=l[1]
if(2>=n)return A.a(l,2)
j=l[2]
if(3>=n)return A.a(l,3)
i=l[3]}if(!k)throw A.e(A.R("Pattern matching error"))
g.j("FPDFPage_CloseAnnot",A.b([m],d),c)
n=new A.kO(Math.min(4,4000/Math.max(A.b6(j),A.b6(i))))
k=n.$1(j)
if(typeof k!=="number")return k.b6()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.b6()
k=k<1}else k=!0
if(k)continue
h=A.oG(g,n.$1(j),n.$1(i),new A.kL(o,n,f,g,e,a))
if(!h.gdP())B.c.v(s,new A.M(h,f.bW(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gU()],d),c)
return s},
$S:67}
A.kO.prototype={
$1(a){return B.b.an(a*this.a)},
$S:30}
A.kL.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gcC()),o=r.$1(q.gcA())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gU(),a,s.f,J.mP(r.$1(q.b)),J.mP(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.kM.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this,j=k.b
A.oj(j,a,k.a)
for(q=J.Q(k.c),p=t.a,o=t.n,n=k.d;q.l();){m=q.gn()
s=null
l=m.a
s=m.b
r=A.oS(n,l)
try{A.oO(n,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.j(r)],p),o)}}},
$S:3}
A.kY.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.v(B.y)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.v(B.y)},
$S:3}
A.lU.prototype={
$1(a){var s,r
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:1}
A.kU.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=m.c,i=t.a,h=l.j("FPDFBitmap_CreateEx",A.b([k,j,4,a,k*4],i),t.S)
if(J.D(h,0))throw A.e(B.al)
try{m.d.$1(h)}finally{l.j("FPDFBitmap_Destroy",A.b([A.j(h)],i),t.n)}i=m.e
s=new Uint8Array(A.F(l.ac(a,i)))
for(l=s.length,r=s.$flags|0,q=0;q<i;q+=4){if(!(q<l))return A.a(s,q)
p=s[q]
o=q+2
if(!(o<l))return A.a(s,o)
n=s[o]
r&2&&A.i(s)
s[q]=n
s[o]=p}return new A.aD(s,k,j)},
$S:18}
A.lw.prototype={
$1(a){var s
A.j(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:1}
A.kW.prototype={
$1(a){return A.mA(this.a,a,this.b,this.c)},
$S:24}
A.kV.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gU()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gU(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gU()],n),m)}},
$S:2}
A.kX.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.f.b4(p.ac(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.D(s,0))throw A.e(B.al)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.j(s)],r),t.n)}return new Uint8Array(A.F(p.ac(a,q)))},
$S:24}
A.kR.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.am)
s=this.a
s.a_(0,new A.kQ(a,s,this.b))
return a.ar()},
$S:8}
A.kQ.prototype={
$2(a,b){var s
A.j(a)
t.o.a(b)
s=this.a
s.cu(a)
if(this.b.a>1&&!s.bP(a))return
s.Z(a,new A.kP(this.c,a,b),t.q)},
$S:36}
A.kP.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.bG(c,a5),a0=J.L(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.v(A.R(d))
r=Math.max(A.b6(s),0)
q=Math.max(A.b6(a2),0)
if(typeof s!=="number")return s.T()
if(typeof a3!=="number")return A.N(a3)
p=Math.min(s+a3,a.gcC())
if(typeof a2!=="number")return a2.T()
if(typeof a4!=="number")return A.N(a4)
o=Math.min(a2+a4,a.gcA())
a0=p-r
if(!(a0>=3&&o-q>=3))A.v(A.aT(B.cc,e,e,B.e,e,this.b+1))
n=a.bW(r,q,a0,o-q)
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
if(!a1)A.v(A.R(d))
if(typeof j!=="number")return j.T()
if(typeof h!=="number")return A.N(h)
if(typeof l!=="number")return A.N(l)
g=j+h+l
if(typeof i!=="number")return i.T()
if(typeof m!=="number")return A.N(m)
if(typeof k!=="number")return A.N(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.cg.prototype={
b0(a,b){var s,r=this
switch(B.a.a7(r.e,4)){case 0:s=new A.M(r.a+a,r.d-b)
break
case 1:s=new A.M(r.a+b,r.b+a)
break
case 2:s=new A.M(r.c-a,r.b+b)
break
default:s=new A.M(r.c-b,r.d-a)
break}return s},
bY(a,b){var s,r=this
switch(B.a.a7(r.e,4)){case 0:s=new A.M(a-r.a,r.d-b)
break
case 1:s=new A.M(b-r.b,a-r.a)
break
case 2:s=new A.M(r.c-a,b-r.b)
break
default:s=new A.M(r.d-b,r.c-a)
break}return s},
gcC(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gcA(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
cB(a,b,c,d){var s=this.bY(a,b),r=s.a,q=s.b,p=this.bY(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bW(a,b,c,d){var s=b+d,r=this.b0(a,s),q=r.a,p=r.b,o=this.b0(a+c,s),n=this.b0(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.lT.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.H
f.a(a)
f.a(b)
f.a(c)
s=A.bd(t.S)
r=this.a
q=[b]
B.c.P(q,A.rB(r,a))
r.bN(q,s)
q=this.b
if(!s.ab(0,q.gbl(q)))return b
q=t.N
p=t.X
o=A.m8(b,q,p)
n=c.ga0()
n=J.Q(n)
m=this.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.l()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.V){h=i.a
if(l.B(h)){h=l.h(0,h)
h.toString
h=new A.ap(m,h)
h.F()
h.F()
h.F()
h=h.a4()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.V){h=g.a
if(k.B(h)){h=k.h(0,h)
h.toString
h=new A.ap(r,h)
h.F()
h.F()
h.F()
h=h.a4()
g=h}else g=null}if(f.b(i))h=!f.b(g)||!i.ga0().ad(0,g.gaZ())
else h=!1
if(h){h=A.hH(q,p)
h.P(0,i)
if(f.b(g))h.P(0,g)
o.m(0,j,h)}}return o},
$S:71}
A.lV.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.kb(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.e(B.aZ)
s=n.b
if(s!=null&&A.kb(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.v(B.bh)
l=$.mO()
if(!l.b.test(q)||B.U.a2(q).length>127)A.v(B.aQ)}return n.d.cP(k,!0)},
$S:72}
A.iW.prototype={
fK(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.eR(),g=i.aF(h.h(0,"Root")),f=i.aF(h.h(0,"Info")),e=i.aF(h.h(0,"ID"))
if(g.length===0||e.length===0)A.aE()
s=t.S
r=A.E(s,s)
s=i.c
s.v(0,new Uint8Array(A.F(new A.ah("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.I(q,q.r,q.e,A.f(q).i("I<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.f6(p,g===A.H(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.Z(r,r.$ti.i("Z<1>")).gaJ(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bv(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.j.cM(A.H(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.j.fk(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.v(0,new Uint8Array(A.F(new A.ah(l.q(0)))))
return s.bs()},
eR(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.ef(l,k<100?0:k-100,m)
l=A.ao("startxref\\s+(\\d+)\\s+%%EOF\\s*$").cF(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.aE()
n.f=A.b_(s,m)
if(n.a1()!=="xref")A.aE()
for(r=n.a1(),l=n.d;r!=="trailer";r=n.a1()){q=A.b_(r,m)
for(k=q+A.b_(n.a1(),m),p=q;p<k;++p){o=A.b_(n.a1(),m)
n.a1()
if(n.a1()==="n")l.m(0,p,o)}}return n.c9()},
f6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.c.bk(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.a1()!==s)A.aE()
if(e.a1()!=="0")A.aE()
if(e.a1()!=="obj")A.aE()
e.aE()
r=e.f
q=e.gce()
p=q?e.c9():B.bv
if(!q)e.cq()
o=e.f
n=e.a1()==="stream"
m=e.aF(p.h(0,"Type"))
l=e.aF(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.B("U")){if(p.B("EFF")&&e.aF(p.h(0,"EFF"))!==e.aF(p.h(0,"StmF")))A.nZ()
return!1}k=new A.iZ(e,r)
if(b&&e.b!=null&&!p.B("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.v(0,new Uint8Array(A.F(new A.ah(s+" 0 obj\r\n"))))
e.d5(r,o)
d.v(0,new Uint8Array(A.F(new A.ah("\r\nendobj\r\n"))))
return!0}if(B.j.N(l,"/Crypt"))A.nZ()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.aE()
h=A.av(e.a,j,j+e.f2(i))
g=h.length
e.f=j+g
if(e.a1()!=="endstream")A.aE()
if(m==="/Metadata"&&l.length===0&&!B.f.gH(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.dS(h)
h=f==null?h:f
B.c.v(d,new A.cF(i.a,i.b,new Uint8Array(A.F(new A.ah(""+h.length)))))
B.c.bw(d,new A.j_())
d=e.c
d.v(0,new Uint8Array(A.F(new A.ah(s+" 0 obj\r\n"))))
e.d5(r,o)
d.v(0,new Uint8Array(A.F(new A.ah("stream\r\n"))))
d.v(0,h)
d.v(0,new Uint8Array(A.F(new A.ah("\r\nendstream\r\nendobj\r\n"))))
return!0},
d5(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.X)(s),++n,o=l){m=s[n]
l=m.b
q.v(0,A.av(p,o,m.a))
q.v(0,m.c)}q.v(0,A.av(p,o,b))},
f2(a){var s,r,q,p,o=this,n=o.aF(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.b_(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.b_(r,null))
o.f=q==null?A.aE():q
if(0>=m)return A.a(n,0)
if(o.a1()!==r)A.aE()
if(o.a1()!=="0")A.aE()
if(o.a1()!=="obj")A.aE()
p=A.b_(o.a1(),null)
o.f=s
return p},
aF(a){return a==null?"":A.ef(this.a,a.a,a.b)},
c9(){var s,r,q,p,o,n,m,l=this,k=A.E(t.N,t.k)
l.aE()
if(!l.gce())A.aE()
l.f+=2
l.aE()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.aE()
o=B.j.bc(l.a1(),1)
l.aE()
n=l.f
l.cq()
k.m(0,o,new A.M(n,l.f))
l.aE()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.B("ByteRange")||B.cz.N(0,l.aF(k.h(0,"Type")))
else s=!1
if(s)B.c.fJ(l.e,new A.iX(m))
return k},
cq(){var s,r,q,p,o,n,m,l,k,j=this
j.aE()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gce()
else n=!0
if(n){m=o?j.eN():j.eJ()
s=j.b
l=s==null?null:s.dS(m)
if(l!=null){s=j.f
q=o?A.qv(l):new Uint8Array(A.F(new A.ah(A.eK(l))))
B.c.v(j.e,new A.cF(r,s,q))}}else if(p===60)j.c9()
else if(p===91){++j.f
j.aE()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.cq()
j.aE()}j.f=r+1}else{if(j.a1().length===0)A.aE()
if(p<48||p>57)return
k=j.f
if(j.a1()!=="0"||j.a1()!=="R")j.f=k}},
eJ(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.b_(A.fq(s),16)
if(l==null)l=r
else{B.c.v(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.c.v(p,l<<4>>>0)
return new Uint8Array(A.F(p))},
eN(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.eC(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.c.v(l,10)}else B.c.v(l,o)}m.f=s+1
return new Uint8Array(A.F(l))},
eC(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.iY()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.fq(p)){case"n":s=10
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
a1(){var s,r,q,p,o=this
o.aE()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.cy.N(0,p)))break
p=++o.f}return A.ef(r,s,o.f)},
aE(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gce(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.iZ.prototype={
$1(a){var s=this.b+2
return B.c.dO(this.a.e,0,new A.cF(s,s,new Uint8Array(A.F(new A.ah(a)))))},
$S:37}
A.j_.prototype={
$2(a,b){var s=t.eC
return B.a.au(s.a(a).a,s.a(b).a)},
$S:74}
A.iX.prototype={
$1(a){return t.eC.a(a).a===this.a.a},
$S:75}
A.iY.prototype={
$1(a){return a>=48&&a<56},
$S:1}
A.fj.prototype={}
A.hV.prototype={
$1(a){var s=this.b
B.f.b7(this.a.ac(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.hU.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.pn(B.f.gG(new Uint8Array(A.F(this.c.ac(a,q)))),0,B.a.a5(q,2))
r=B.w.bo(s,0)
return A.ef(s,0,r<0?s.length:r)},
$S:23}
A.eh.prototype={
j(a,b,c){var s,r,q,p,o
A.oD(c,t.n,"T","_call")
t.bj.a(b)
s=A.dd(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.X)(b),++p)r.push(b[p])
o=A.oa(s[a].apply(s,r))
return c.a(o==null?null:A.j(o))},
bF(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(A.R("Out of memory"))
return s},
ac(a,b){return A.nl(t.e9.a(A.dd(this.a.memory).buffer),a,b)},
bV(a){var s,r=this,q=r.bF(512),p=r.ac(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
cP(a,b){var s,r,q,p,o=this,n=$.dl(),m=new A.d6(n)
n=new A.ih(o,m)
q=o.a
if(typeof n=="function")A.v(A.aA("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.qV,n)
p[$.h6()]=n
s=A.j(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.D(A.fl(o,A.b([1,s],t.t),new A.ig(o,a,r),t.S),0)?m.bs():null
return n}finally{q.removeFunction(s)}},
fe(a){return this.j("FPDF_CloseXObject",A.b([A.j(a)],t.a),t.n)},
fD(a,b,c){var s,r,q=this,p=new A.ie(q,b),o=q.a
if(typeof p=="function")A.v(A.aA("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.qW,p)
r[$.h6()]=p
s=A.j(o.addFunction(r,"iiiii"))
try{p=A.fl(q,A.b([c,s,0],t.t),new A.id(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.ih.prototype={
$3(a,b,c){A.j(a)
this.b.v(0,this.a.ac(A.j(b),A.j(c)))
return 1},
$S:76}
A.ig.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:0}
A.ie.prototype={
$4(a,b,c,d){var s
A.j(a)
A.j(b)
A.j(c)
A.j(d)
s=this.a
B.f.b7(s.ac(c,d),0,s.ac(this.b+b,d))
return 1},
$S:32}
A.id.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:0}
A.lF.prototype={
$1(a){return this.a.v(0,B.r.a2(a))},
$S:37}
A.lE.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.c.v(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.v(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:77}
A.lW.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.aW)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.fu(a.cO(!0))
return new A.M(r,s>=0?A.fu(a.ar()):null)},
$S:78}
A.kz.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.Z(0,new A.ky(this.b,o,a),t.P)
return A.fu(a.ar())},
$S:79}
A.ky.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aj(s,s.r,s.e,A.f(s).i("aj<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.ci(r,m.b,new A.kx(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.v(B.y)},
$S:3}
A.kx.prototype={
$1(a){return this.a.fD(this.b,a,this.c.b.length)},
$S:0}
A.kA.prototype={
$2(a,b){var s,r
A.j(a)
A.j(b)
s=this.a.bx(b)
r=A.m8(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.aX(0,b,r,s)},
$S:80}
A.kt.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.o
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.am(s,24,new A.ku(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.am(s,8,new A.kv(s,a),t.bv)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.R(c))
if(l!==1000003||e.b.N(0,k))return
b=J.L(o)
s=b.gk(o)===4
j=d
i=d
h=d
if(s){g=b.h(o,0)
j=b.h(o,1)
i=b.h(o,2)
h=b.h(o,3)}else g=d
if(!s)throw A.e(A.R(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.db(0,0)
if(typeof g!=="number")return g.aa()
if(typeof j!=="number")return j.aa()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.aa()
if(typeof h!=="number")return h.aa()
b.m(0,k,new A.db(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:36}
A.ku.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bS(f,a,4)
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
if(!q)A.v(A.R(g))
f=J.L(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.v(A.R(g))
if(typeof m!=="number")return m.aa()
if(typeof i!=="number")return A.N(i)
if(typeof p!=="number")return p.aa()
if(typeof k!=="number")return A.N(k)
if(typeof l!=="number")return A.N(l)
if(typeof j!=="number")return A.N(j)
if(typeof o!=="number")return o.aa()
if(typeof n!=="number")return n.aa()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:7}
A.kv.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.po(B.f.gG(new Uint8Array(A.F(s.ac(a,8)))))},
$S:81}
A.ks.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.Z(k,new A.kr(o,n,m),l)},
$S:16}
A.kr.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:3}
A.k2.prototype={
$1(a){var s,r=this.b.h(0,A.aq(a))
if(r instanceof A.V)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.B("FunctionType")
else s=!0
return s},
$S:82}
A.j0.prototype={
cf(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.V)r=this.a.h(0,r.a)
s=J.c1(r)
if(!s.O(r,a))s=t.j.b(r)&&s.N(r,a)
else s=!0
return s},
dz(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bx(a2),a4=t.N,a5=t.X,a6=A.E(a4,a5)
for(s=["Width","Height","BitsPerComponent","Filter","DecodeParms"],r=s.length,q=a.c,p=0;p<r;++p){o=s[p]
n=q.h(0,o)
if(n!=null)a6.m(0,o,n)}a6.m(0,"Type","/XObject")
a6.m(0,"Subtype","/Image")
a6.m(0,"Length",""+a3.length)
s=a.f
a6.m(0,a0,s?q.h(0,a0):"/DeviceRGB")
if(s){s=q.h(0,"Decode")
if(s!=null)a6.m(0,"Decode",s)}if(a7){s=q.h(0,"SMask")
if(s!=null)a6.m(0,"SMask",s)}s=t.S
m=A.ni([a2],s)
a1.bN(a6,m)
l=m.br(0,B.a9)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.F(new A.ah("/P Do")))
s=A.E(s,t._)
g=new A.c7(s)
r=t.K
g.bE(0,l,A.ak(["Type","/Catalog","Pages",new A.V(k)],a4,r))
g.bE(0,k,A.ak(["Type","/Pages","Count","1","Kids",A.b([new A.V(j)],t.fz)],a4,r))
g.bE(0,j,A.ak(["Type","/Page","Parent",new A.V(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.V(i),"Resources",A.ak(["XObject",A.ak(["P",new A.V(a2)],a4,t.gr)],a4,t.dS)],a4,r))
g.aX(0,i,A.ak(["Length",""+h.length],a4,a4),h)
for(r=A.fL(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.av(n,c,b)],e))}}g.aX(0,a2,a6,a3)
return g.aB(A.ak(["Root",new A.V(l)],a4,a5))},
e9(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.E(t.N,t.X)
k.m(0,"Type","/XObject")
k.m(0,"Subtype","/Image")
k.m(0,"Width",""+a)
k.m(0,"Height",""+b)
k.m(0,"BitsPerComponent","8")
s=m.f
k.m(0,l,s?"/DeviceRGB":m.c.h(0,l))
k.m(0,"Filter","/DCTDecode")
k.m(0,"Length",""+c.length)
if(!s){s=m.c.h(0,"Decode")
if(s!=null)k.m(0,"Decode",s)}for(s=["Intent","Interpolate","SMask","OC","StructParent","Metadata"],r=s.length,q=m.c,p=0;p<r;++p){o=s[p]
n=q.h(0,o)
if(n!=null)k.m(0,o,n)}return new A.ev(k,c)}}
A.j1.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.V?this.a.h(0,s.a):s},
$S:83}
A.j2.prototype={
$1(a){var s=A.fp(A.H(this.a.$1(a)),null)
return s==null?0:s},
$S:84}
A.jX.prototype={
$1(a){return a.Z(0,new A.jW(this.a,this.b,this.c),t.C)},
$S:38}
A.jW.prototype={
$1(a){return A.oc(this.a,a,this.b,this.c)},
$S:18}
A.kq.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.Z(0,new A.kp(a,s.b,r,s.c,s.d),t.C)},
$S:38}
A.kp.prototype={
$1(a){var s=this
A.oP(s.a,a,s.b,B.au)
return A.oc(s.c,a,s.d,s.e)},
$S:18}
A.jU.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.kw.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:1}
A.hZ.prototype={
dS(a){var s,r,q=a.length,p=16-B.a.a7(q,16),o=A.fr(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.f.b7(r,0,o)
B.f.b7(r,16,a)
B.f.b4(r,q,s,p)
this.a.cD(r)
return r}}
A.i_.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.U.a2(a)
r=A.fr(8)
q=A.fr(8)
p=A.m(A.nN(s,r,b),t.S)
B.c.P(p,r)
B.c.P(p,q)
o=new Uint8Array(A.F(p))
p=A.m1(A.nN(s,q,b))
return new A.M(o,A.nM(new A.dq(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.a2)},
$S:86}
A.i0.prototype={
$2(a,b){return A.j(a)+A.j(b)},
$S:5}
A.V.prototype={}
A.aV.prototype={
eb(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.H.bm(A.av(j,i<64?0:i-64,k)),g=A.b_(B.c.gaI(B.j.e4(B.j.dW(B.j.bc(h,B.j.fB(h,"startxref")+9)),A.ao("\\s"))),k),f=new A.ap(j,g)
f.F()
for(s=f.F(),j=l.b;s!=="trailer";s=f.F()){r=A.b_(s,k)
q=A.b_(f.F(),k)
for(p=0;p<q;++p){o=A.b_(f.F(),k)
f.F()
if(f.F()==="n")j.m(0,r+p,o)}}i=t.H
i=i.a(i.a(f.a4()))
l.d!==$&&A.h5()
l.d=i
i=A.f(j).i("aM<1,2>")
n=A.m(new A.aM(j,i),i.i("d.E"))
B.c.bw(n,new A.i2())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.B(b)?this.dg(b).a4():null},
bx(a){var s,r,q=this.dg(a)
q.a4()
q.F()
s=q.b
r=this.c.h(0,a)
r.toString
return A.av(this.a,s+2,r-21)},
bN(a,b){var s,r,q,p,o,n,m,l,k
t.J.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.V){n=m.a
if(b.N(0,n))continue
if(p.B(n)){l=p.h(0,n)
l.toString
l=new A.ap(o,l)
l.F()
l.F()
l.F()
k=l.a4()}else k=null
if(q.b(k)&&B.c.N(B.bt,k.h(0,"Type")))continue
b.v(0,n)
s.push(k)}else if(q.b(m))B.c.P(s,m.gaA())
else if(r.b(m))B.c.P(s,m)}},
dg(a){var s=this.b.h(0,a)
s.toString
s=new A.ap(this.a,s)
s.F()
s.F()
s.F()
return s}}
A.i2.prototype={
$2(a,b){var s=t.gM
return B.a.au(s.a(a).b,s.a(b).b)},
$S:87}
A.c7.prototype={
aX(a,b,c,d){var s=t.h,r=A.b([B.r.a2(""+b+" 0 obj\r\n"),B.r.a2(A.eI(c))],s)
if(d!=null)B.c.P(r,A.b([B.r.a2("stream\r\n"),d,B.r.a2("\r\nendstream")],s))
r.push(B.r.a2("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
bE(a,b,c){return this.aX(0,b,c,null)},
f9(a,b,c){var s,r,q,p,o,n,m,l,k
t.fL.a(c)
for(s=b.b,r=new A.I(s,s.r,s.e,A.f(s).i("I<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.B(m))this.bE(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.av(q,l,k)],n))}}},
aB(a){var s,r,q,p,o,n,m,l,k,j
t.H.a(a)
s=new A.ej(A.b([],t.h))
s.v(0,B.r.a2("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.f(r).i("Z<1>")
p=A.m(new A.Z(r,q),q.i("d.E"))
B.c.aT(p)
o=new A.bv("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.j.cM(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.c.a_(q,s.gf8(s))}j=s.gk(0)
r=A.m8(a,t.N,t.X)
r.m(0,"Size",""+(B.c.gaJ(p)+1))
r="trailer\r\n"+A.eI(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.v(0,B.r.a2(o.q(0)))
return s.bs()}}
A.lG.prototype={
$1(a){return A.mI(a,this.a)},
$S:39}
A.lH.prototype={
$1(a){return A.mI(a,this.a)},
$S:39}
A.lS.prototype={
$2(a,b){return new A.O(A.aq(a),A.mJ(b,this.a),t.b6)},
$S:89}
A.ap.prototype={
bB(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
F(){var s,r,q,p,o,n=this
n.bB()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.qx(o)}else o=!1
if(!o)break;++r
n.b=r}return B.H.bm(A.av(q,s,r))},
a4(){var s,r,q,p,o,n,m,l,k=this,j=A.fq(k.bB()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.E(t.N,t.X)
while(k.bB()!==62)q.m(0,B.j.bc(k.F(),1),k.a4())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.bB()!==93)p.push(k.a4());++k.b
return p}if(i){o=k.b
s=k.a
r=B.f.dN(s,62,o)+1
k.b=r
return B.H.bm(A.av(s,o,r))}if("("===j)return k.f1()
n=k.F()
m=A.fp(n,null)
l=k.b
if(m==null)return n
if(k.F()==="0"&&k.F()==="R")return new A.V(m)
k.b=l
return n},
f1(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.H.bm(A.av(o,p,s))}}
A.lA.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.oF(A.dd(a).data)
k.toString
s=t.cv.a(k)
r=J.T(s,"id")
try{k=J.T(s,"method")
k.toString
A.aq(k)
m=J.T(s,"request")
m.toString
q=A.tF(this.a,k,t.f.a(m))
p=J.T(q,"value")
k=t.e
o=t.p.b(p)?A.b([A.dd(p.buffer)],k):A.b([],k)
v.G.postMessage(A.mG(A.ak(["id",r,"answer",q],t.N,t.X)),t.a6.a(o))}catch(l){n=A.bh(l)
v.G.postMessage(A.mG(A.ak(["id",r,"crash",A.H(n)],t.N,t.X)),A.b([],t.e))}},
$S:90};(function aliases(){var s=J.bP.prototype
s.e8=s.q
s=A.y.prototype
s.cS=s.a8
s=A.d.prototype
s.e7=s.b1})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff
s(J,"rj","pP",91)
r(A.ej.prototype,"gf8","v",15)
q(A.b9.prototype,"gaZ","B",6)
p(A,"ry","q3",13)
q(A.aB.prototype,"gaZ","B",6)
q(A.bc.prototype,"gaZ","B",6)
r(A.bb.prototype,"gbl","N",6)
r(A.bo.prototype,"gbl","N",6)
q(A.aU.prototype,"gaZ","B",6)
o(A,"t4","qi",12)
o(A,"t5","qj",12)
o(A,"t6","qk",12)
p(A,"oC","rV",4)
q(A.d8.prototype,"gaZ","B",6)
r(A.aY.prototype,"gbl","N",6)
q(A.C.prototype,"gaZ","B",6)
o(A,"oE","ql",0)
n(A,"tA",2,null,["$1$2","$2"],["oR",function(a,b){return A.oR(a,b,t.r)}],93,0)
o(A,"t8","ok",94)
q(A.J.prototype,"gfc","cu",2)
q(A.eh.prototype,"gfd","fe",2)
o(A,"oU","ms",69)
o(A,"tG","eI",64)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.l,null)
q(A.l,[A.m5,J.fa,A.ec,J.c4,A.d6,A.ej,A.d,A.du,A.C,A.aw,A.Y,A.y,A.i3,A.cd,A.ce,A.cy,A.dM,A.ed,A.dK,A.aK,A.ax,A.bV,A.aP,A.cM,A.bB,A.bt,A.i9,A.hN,A.dL,A.ex,A.hG,A.I,A.aj,A.dX,A.cU,A.eq,A.fE,A.fy,A.fU,A.iC,A.fZ,A.b3,A.fJ,A.fW,A.j5,A.fF,A.cG,A.aS,A.fH,A.cz,A.ad,A.fG,A.fS,A.ii,A.en,A.fK,A.cC,A.ep,A.a6,A.eN,A.dv,A.hv,A.j8,A.aI,A.iD,A.fi,A.ee,A.iE,A.hs,A.O,A.a7,A.fV,A.i7,A.fs,A.bv,A.hM,A.iS,A.eV,A.aJ,A.dJ,A.U,A.bp,A.eY,A.bK,A.cQ,A.ho,A.iR,A.hw,A.hS,A.dq,A.eQ,A.bX,A.b4,A.ea,A.j4,A.dN,A.bg,A.eC,A.af,A.B,A.be,A.J,A.aD,A.cg,A.iW,A.fj,A.j0,A.hZ,A.V,A.aV,A.c7,A.ap])
q(J.fa,[J.fc,J.dU,J.dW,J.cV,J.cW,J.cb,J.bN])
q(J.dW,[J.bP,J.G,A.bQ,A.e5])
q(J.bP,[J.fm,J.bA,J.bq])
r(J.fb,A.ec)
r(J.hD,J.G)
q(J.cb,[J.cT,J.dV])
q(A.d,[A.bW,A.u,A.br,A.a8,A.bm,A.bu,A.ca,A.cB,A.fD,A.fT,A.bY,A.cw,A.dw,A.dx,A.dy,A.dz,A.dA,A.dB,A.dC,A.dD,A.dE,A.dF,A.dG,A.dH,A.dI,A.dO,A.au,A.cj,A.ck,A.cl,A.cm,A.cn,A.co,A.cp,A.cq,A.cr,A.cs,A.ct,A.cu,A.d1])
q(A.bW,[A.c5,A.eD])
r(A.el,A.c5)
r(A.ek,A.eD)
r(A.bj,A.ek)
q(A.C,[A.b9,A.aU,A.d8])
q(A.aw,[A.eP,A.hf,A.f9,A.eO,A.fz,A.ln,A.lp,A.iz,A.iy,A.jz,A.iN,A.iQ,A.hJ,A.ly,A.lI,A.lJ,A.kS,A.hd,A.ha,A.hi,A.hj,A.lL,A.lK,A.kH,A.kI,A.ik,A.ix,A.ir,A.iq,A.im,A.ip,A.il,A.it,A.iu,A.is,A.iv,A.kf,A.jE,A.jD,A.jF,A.kj,A.kl,A.js,A.ju,A.jv,A.jw,A.jy,A.k_,A.k1,A.k0,A.k8,A.jI,A.jQ,A.jR,A.jN,A.jP,A.jO,A.jK,A.jG,A.jH,A.kD,A.kC,A.k9,A.jV,A.k5,A.k4,A.k6,A.ki,A.kg,A.kh,A.k7,A.kd,A.km,A.k3,A.i4,A.i5,A.i6,A.jl,A.jg,A.ji,A.jh,A.jk,A.jf,A.ja,A.jb,A.jd,A.je,A.jc,A.kB,A.lQ,A.lO,A.lN,A.lP,A.lM,A.kZ,A.l1,A.l2,A.l7,A.l9,A.l8,A.l6,A.l3,A.l_,A.iU,A.iV,A.jC,A.jB,A.jr,A.jT,A.jS,A.ko,A.hP,A.hR,A.hQ,A.lR,A.lt,A.lu,A.hW,A.lr,A.ls,A.lD,A.lC,A.kc,A.lq,A.kF,A.lm,A.li,A.lj,A.le,A.lf,A.ld,A.lg,A.lh,A.lb,A.lc,A.kN,A.kO,A.kL,A.kM,A.kY,A.lU,A.kU,A.lw,A.kW,A.kV,A.kX,A.kR,A.kP,A.lT,A.lV,A.iZ,A.iX,A.iY,A.hV,A.hU,A.ih,A.ig,A.ie,A.id,A.lF,A.lE,A.lW,A.kz,A.ky,A.kx,A.ku,A.kv,A.ks,A.kr,A.k2,A.j1,A.j2,A.jX,A.jW,A.kq,A.kp,A.jU,A.kw,A.i_,A.lG,A.lH,A.lA])
q(A.eP,[A.hg,A.hm,A.hF,A.lo,A.jA,A.kE,A.iO,A.iP,A.hI,A.hK,A.hl,A.hk,A.kG,A.iw,A.io,A.kk,A.jx,A.jY,A.jZ,A.ke,A.jL,A.jM,A.jm,A.jo,A.jn,A.jp,A.jj,A.l4,A.l5,A.l0,A.jq,A.kQ,A.j_,A.kA,A.kt,A.i0,A.i2,A.lS])
q(A.Y,[A.bO,A.by,A.fe,A.fB,A.ft,A.fI,A.eL,A.b0,A.eg,A.fA,A.cx,A.eR])
r(A.d5,A.y)
r(A.ah,A.d5)
q(A.u,[A.a5,A.bl,A.Z,A.b2,A.aM,A.cA,A.eo])
q(A.a5,[A.bw,A.bs,A.em])
r(A.c6,A.br)
r(A.cP,A.bu)
r(A.cO,A.ca)
q(A.aP,[A.bC,A.da])
q(A.bC,[A.M,A.ev,A.cE,A.db])
r(A.cF,A.da)
q(A.cM,[A.aB,A.bc])
q(A.bt,[A.cN,A.ew])
q(A.cN,[A.bb,A.bo])
r(A.cR,A.f9)
q(A.eO,[A.hX,A.iA,A.iB,A.j6,A.iF,A.iJ,A.iI,A.iH,A.iG,A.iM,A.iL,A.iK,A.ij,A.kn,A.eT,A.hc,A.jt,A.jJ,A.la])
r(A.e9,A.by)
q(A.fz,[A.fx,A.cL])
r(A.cc,A.aU)
r(A.cY,A.bQ)
q(A.e5,[A.e_,A.al])
q(A.al,[A.er,A.et])
r(A.es,A.er)
r(A.bR,A.es)
r(A.eu,A.et)
r(A.aN,A.eu)
q(A.bR,[A.e0,A.e1])
q(A.aN,[A.e2,A.e3,A.e4,A.e6,A.e7,A.e8,A.cf])
r(A.dc,A.fI)
r(A.ei,A.fH)
r(A.d9,A.d8)
r(A.aY,A.ew)
q(A.a6,[A.fY,A.fX,A.f_,A.fC,A.c9])
r(A.eU,A.dv)
r(A.ff,A.eU)
r(A.fh,A.fY)
r(A.fg,A.fX)
q(A.b0,[A.d2,A.f7])
r(A.eZ,A.eN)
q(A.c9,[A.fM,A.fP,A.fQ])
q(A.eZ,[A.fO,A.fR])
r(A.fN,A.fO)
q(A.fR,[A.fv,A.fw])
q(A.iD,[A.ba,A.at,A.bM,A.fd,A.hu,A.z])
r(A.eS,A.dI)
r(A.eX,A.bp)
r(A.bL,A.cQ)
r(A.hE,A.ho)
q(A.au,[A.f0,A.f1,A.f2,A.f3,A.f4,A.f5,A.dP,A.dQ,A.dR,A.f6,A.dS,A.dT])
r(A.eh,A.fj)
s(A.d5,A.bV)
s(A.eD,A.y)
s(A.er,A.y)
s(A.es,A.ax)
s(A.et,A.y)
s(A.eu,A.ax)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",o:"double",p:"num",n:"String",A:"bool",a7:"Null",k:"List",l:"Object",w:"Map",a0:"JSObject"},mangledNames:{},types:["c(c)","A(c)","~(c)","a7(c)","~()","c(c,c)","A(l?)","k<o>(c)","K(J)","~(b4)","o(o)","cg(c)","~(~())","c()","~(@)","~(k<c>)","a7(J)","~(eC)","aD(c)","l?(l?)","K()","k<w<n,l?>>(J)","a7()","n(c)","K(c)","~(c,b4)","0&()","~(J)","k<c>(J)","o(o?,o)","c(o)","c?(c)","c(c,c,c,c)","w<c,af>(J)","c(J)","a7(@)","~(c,k<o>)","~(n)","aD(J)","A(@)","@(n)","~(d<c>,~(k<c>))","~(d<c>)","k<w<n,l?>>(c)","@(@)","@(@,n)","A(O<c,c>)","A(cv)","o(c)","o?(c)","a7(@,bU)","K(n)","a7(~())","A(o)","0^(0^(J))<l?>","w<c,af>(J,d<c>)","+(K,w<c,af>)({onTop!aW<c>})","+(K,w<c,af>)(J)","w<c,af>(K,d<c>)","A(w<l?,l?>)","~(c,af)","~(c,k<bg>)","aW<c>(c)","A(+(c,c))","n(l?)","a7(l,bU)","w<n,l?>(J)","k<+(aD,k<o>)>(c)","~(n,n)","d<w<n,l?>>(l?)","~(~(c,b4))","w<n,l?>(w<n,l?>,w<n,l?>,w<n,l?>)","K?(J)","~(l?,l?)","c(+(c,c,K),+(c,c,K))","A(+(c,c,K))","c(c,c,c)","~(n[K?])","+(aV,aV?)(J)","aV(J)","~(c,c)","d4(c)","A(n)","l?(n)","c(n)","bX(c)","+(K,K)(n[k<c>])","c(O<c,c>,O<c,c>)","~(k<c>,~(J)?)","O<n,l?>(@,@)","~(a0)","c(@,@)","~(c,bX)","0^(0^,0^)<p>","A(k<o>)","~(c,@)","bg(l?)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.M&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.ev&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.cE&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.db&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.qG(v.typeUniverse,JSON.parse('{"bq":"bP","fm":"bP","bA":"bP","tT":"bQ","fc":{"A":[],"S":[]},"dU":{"a7":[],"S":[]},"dW":{"a0":[]},"bP":{"a0":[]},"G":{"k":["1"],"u":["1"],"a0":[],"d":["1"],"ai":["1"]},"fb":{"ec":[]},"hD":{"G":["1"],"k":["1"],"u":["1"],"a0":[],"d":["1"],"ai":["1"]},"c4":{"q":["1"]},"cb":{"o":[],"p":[],"b1":["p"]},"cT":{"o":[],"c":[],"p":[],"b1":["p"],"S":[]},"dV":{"o":[],"p":[],"b1":["p"],"S":[]},"bN":{"n":[],"b1":["n"],"hT":[],"ai":["@"],"S":[]},"d6":{"m3":[]},"ej":{"m3":[]},"bW":{"d":["2"]},"du":{"q":["2"]},"c5":{"bW":["1","2"],"d":["2"],"d.E":"2"},"el":{"c5":["1","2"],"bW":["1","2"],"u":["2"],"d":["2"],"d.E":"2"},"ek":{"y":["2"],"k":["2"],"bW":["1","2"],"u":["2"],"d":["2"]},"bj":{"ek":["1","2"],"y":["2"],"k":["2"],"bW":["1","2"],"u":["2"],"d":["2"],"y.E":"2","d.E":"2"},"b9":{"C":["3","4"],"w":["3","4"],"C.K":"3","C.V":"4"},"bO":{"Y":[]},"ah":{"y":["c"],"bV":["c"],"k":["c"],"u":["c"],"d":["c"],"y.E":"c","bV.E":"c"},"u":{"d":["1"]},"a5":{"u":["1"],"d":["1"]},"bw":{"a5":["1"],"u":["1"],"d":["1"],"d.E":"1","a5.E":"1"},"cd":{"q":["1"]},"br":{"d":["2"],"d.E":"2"},"c6":{"br":["1","2"],"u":["2"],"d":["2"],"d.E":"2"},"ce":{"q":["2"]},"bs":{"a5":["2"],"u":["2"],"d":["2"],"d.E":"2","a5.E":"2"},"a8":{"d":["1"],"d.E":"1"},"cy":{"q":["1"]},"bm":{"d":["2"],"d.E":"2"},"dM":{"q":["2"]},"bu":{"d":["1"],"d.E":"1"},"cP":{"bu":["1"],"u":["1"],"d":["1"],"d.E":"1"},"ed":{"q":["1"]},"bl":{"u":["1"],"d":["1"],"d.E":"1"},"dK":{"q":["1"]},"ca":{"d":["+(c,1)"],"d.E":"+(c,1)"},"cO":{"ca":["1"],"u":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"aK":{"q":["+(c,1)"]},"d5":{"y":["1"],"bV":["1"],"k":["1"],"u":["1"],"d":["1"]},"M":{"bC":[],"aP":[]},"ev":{"bC":[],"aP":[]},"cE":{"bC":[],"aP":[]},"db":{"bC":[],"aP":[]},"cF":{"da":[],"aP":[]},"cM":{"w":["1","2"]},"aB":{"cM":["1","2"],"w":["1","2"]},"cB":{"d":["1"],"d.E":"1"},"bB":{"q":["1"]},"bc":{"cM":["1","2"],"w":["1","2"]},"cN":{"bt":["1"],"aW":["1"],"u":["1"],"d":["1"]},"bb":{"cN":["1"],"bt":["1"],"aW":["1"],"u":["1"],"d":["1"]},"bo":{"cN":["1"],"bt":["1"],"aW":["1"],"u":["1"],"d":["1"]},"f9":{"aw":[],"bn":[]},"cR":{"aw":[],"bn":[]},"e9":{"by":[],"Y":[]},"fe":{"Y":[]},"fB":{"Y":[]},"ex":{"bU":[]},"aw":{"bn":[]},"eO":{"aw":[],"bn":[]},"eP":{"aw":[],"bn":[]},"fz":{"aw":[],"bn":[]},"fx":{"aw":[],"bn":[]},"cL":{"aw":[],"bn":[]},"ft":{"Y":[]},"aU":{"C":["1","2"],"m7":["1","2"],"w":["1","2"],"C.K":"1","C.V":"2"},"Z":{"u":["1"],"d":["1"],"d.E":"1"},"I":{"q":["1"]},"b2":{"u":["1"],"d":["1"],"d.E":"1"},"aj":{"q":["1"]},"aM":{"u":["O<1,2>"],"d":["O<1,2>"],"d.E":"O<1,2>"},"dX":{"q":["O<1,2>"]},"cc":{"aU":["1","2"],"C":["1","2"],"m7":["1","2"],"w":["1","2"],"C.K":"1","C.V":"2"},"bC":{"aP":[]},"da":{"aP":[]},"cU":{"qb":[],"hT":[]},"eq":{"cv":[],"cX":[]},"fD":{"d":["cv"],"d.E":"cv"},"fE":{"q":["cv"]},"fy":{"cX":[]},"fT":{"d":["cX"],"d.E":"cX"},"fU":{"q":["cX"]},"cY":{"bQ":[],"a0":[],"ds":[],"S":[]},"bQ":{"a0":[],"ds":[],"S":[]},"e5":{"a0":[]},"fZ":{"ds":[]},"e_":{"m2":[],"a0":[],"S":[]},"al":{"aL":["1"],"a0":[],"ai":["1"]},"bR":{"y":["o"],"al":["o"],"k":["o"],"aL":["o"],"u":["o"],"a0":[],"ai":["o"],"d":["o"],"ax":["o"]},"aN":{"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"]},"e0":{"bR":[],"hq":[],"y":["o"],"al":["o"],"k":["o"],"aL":["o"],"u":["o"],"a0":[],"ai":["o"],"d":["o"],"ax":["o"],"S":[],"y.E":"o"},"e1":{"bR":[],"hr":[],"y":["o"],"al":["o"],"k":["o"],"aL":["o"],"u":["o"],"a0":[],"ai":["o"],"d":["o"],"ax":["o"],"S":[],"y.E":"o"},"e2":{"aN":[],"hy":[],"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"],"S":[],"y.E":"c"},"e3":{"aN":[],"hz":[],"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"],"S":[],"y.E":"c"},"e4":{"aN":[],"hA":[],"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"],"S":[],"y.E":"c"},"e6":{"aN":[],"ib":[],"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"],"S":[],"y.E":"c"},"e7":{"aN":[],"d4":[],"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"],"S":[],"y.E":"c"},"e8":{"aN":[],"ic":[],"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"],"S":[],"y.E":"c"},"cf":{"aN":[],"K":[],"y":["c"],"al":["c"],"k":["c"],"aL":["c"],"u":["c"],"a0":[],"ai":["c"],"d":["c"],"ax":["c"],"S":[],"y.E":"c"},"fI":{"Y":[]},"dc":{"by":[],"Y":[]},"cG":{"q":["1"]},"bY":{"d":["1"],"d.E":"1"},"aS":{"Y":[]},"ei":{"fH":["1"]},"ad":{"c8":["1"]},"d8":{"C":["1","2"],"w":["1","2"]},"d9":{"d8":["1","2"],"C":["1","2"],"w":["1","2"],"C.K":"1","C.V":"2"},"cA":{"u":["1"],"d":["1"],"d.E":"1"},"en":{"q":["1"]},"aY":{"bt":["1"],"ng":["1"],"aW":["1"],"u":["1"],"d":["1"]},"cC":{"q":["1"]},"y":{"k":["1"],"u":["1"],"d":["1"]},"C":{"w":["1","2"]},"eo":{"u":["2"],"d":["2"],"d.E":"2"},"ep":{"q":["2"]},"bt":{"aW":["1"],"u":["1"],"d":["1"]},"ew":{"bt":["1"],"aW":["1"],"u":["1"],"d":["1"]},"fY":{"a6":["n","k<c>"]},"fX":{"a6":["k<c>","n"]},"eN":{"bf":["k<c>"]},"eU":{"dv":["n","k<c>"]},"f_":{"a6":["n","n"],"a6.T":"n"},"ff":{"dv":["n","k<c>"]},"fh":{"a6":["n","k<c>"],"a6.T":"k<c>"},"fg":{"a6":["k<c>","n"],"a6.T":"n"},"fC":{"a6":["n","k<c>"],"a6.T":"k<c>"},"aI":{"b1":["aI"]},"o":{"p":[],"b1":["p"]},"c":{"p":[],"b1":["p"]},"k":{"u":["1"],"d":["1"]},"p":{"b1":["p"]},"cv":{"cX":[]},"aW":{"u":["1"],"d":["1"]},"n":{"b1":["n"],"hT":[]},"eL":{"Y":[]},"by":{"Y":[]},"b0":{"Y":[]},"d2":{"Y":[]},"f7":{"Y":[]},"eg":{"Y":[]},"fA":{"Y":[]},"cx":{"Y":[]},"eR":{"Y":[]},"fi":{"Y":[]},"ee":{"Y":[]},"em":{"a5":["1"],"u":["1"],"d":["1"],"d.E":"1","a5.E":"1"},"fV":{"bU":[]},"cw":{"d":["c"],"d.E":"c"},"fs":{"q":["c"]},"hA":{"k":["c"],"u":["c"],"d":["c"]},"K":{"k":["c"],"u":["c"],"d":["c"]},"ic":{"k":["c"],"u":["c"],"d":["c"]},"hy":{"k":["c"],"u":["c"],"d":["c"]},"ib":{"k":["c"],"u":["c"],"d":["c"]},"hz":{"k":["c"],"u":["c"],"d":["c"]},"d4":{"k":["c"],"u":["c"],"d":["c"]},"hq":{"k":["o"],"u":["o"],"d":["o"]},"hr":{"k":["o"],"u":["o"],"d":["o"]},"dJ":{"bf":["aJ"]},"c9":{"a6":["k<c>","aJ"]},"eZ":{"bf":["k<c>"]},"fM":{"c9":[],"a6":["k<c>","aJ"],"a6.T":"aJ"},"fO":{"bf":["k<c>"]},"fN":{"bf":["k<c>"]},"fP":{"c9":[],"a6":["k<c>","aJ"],"a6.T":"aJ"},"fQ":{"c9":[],"a6":["k<c>","aJ"],"a6.T":"aJ"},"fR":{"bf":["k<c>"]},"fv":{"bf":["k<c>"]},"fw":{"bf":["k<c>"]},"U":{"q":["p"]},"dw":{"x":[],"d":["p"],"d.E":"p"},"dx":{"x":[],"d":["p"],"d.E":"p"},"dy":{"x":[],"d":["p"],"d.E":"p"},"dz":{"x":[],"d":["p"],"d.E":"p"},"dA":{"x":[],"d":["p"],"d.E":"p"},"dB":{"x":[],"d":["p"],"d.E":"p"},"dC":{"x":[],"d":["p"],"d.E":"p"},"dD":{"x":[],"d":["p"],"d.E":"p"},"dE":{"x":[],"d":["p"],"d.E":"p"},"dF":{"x":[],"d":["p"],"d.E":"p"},"dG":{"x":[],"d":["p"],"d.E":"p"},"dH":{"x":[],"d":["p"],"d.E":"p"},"dI":{"x":[],"d":["p"],"d.E":"p"},"eS":{"x":[],"d":["p"],"d.E":"p"},"eX":{"bp":[]},"bL":{"cQ":[]},"dO":{"d":["r"],"d.E":"r"},"au":{"d":["r"]},"f0":{"au":[],"d":["r"],"d.E":"r"},"f1":{"au":[],"d":["r"],"d.E":"r"},"f2":{"au":[],"d":["r"],"d.E":"r"},"f3":{"au":[],"d":["r"],"d.E":"r"},"f4":{"au":[],"d":["r"],"d.E":"r"},"f5":{"au":[],"d":["r"],"d.E":"r"},"dP":{"au":[],"d":["r"],"d.E":"r"},"dQ":{"au":[],"d":["r"],"d.E":"r"},"dR":{"au":[],"d":["r"],"d.E":"r"},"f6":{"au":[],"d":["r"],"d.E":"r"},"dS":{"au":[],"d":["r"],"d.E":"r"},"dT":{"au":[],"d":["r"],"d.E":"r"},"cj":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"ck":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cl":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cm":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cn":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"co":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cp":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cq":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cr":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cs":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"ct":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"cu":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"d1":{"r":[],"x":[],"d":["p"],"q":["r"],"d.E":"p"},"eh":{"fj":[]},"r":{"x":[],"q":["r"],"d":["p"]}}'))
A.qF(v.typeUniverse,JSON.parse('{"d5":1,"eD":2,"al":1,"ew":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aG
return{v:s("aS"),dI:s("ds"),fd:s("m2"),G:s("x"),e8:s("b1<@>"),U:s("bb<n>"),dy:s("aI"),V:s("u<@>"),dJ:s("B"),Q:s("Y"),hh:s("dN"),B:s("hq"),gN:s("hr"),Z:s("bn"),D:s("bc<at,c>"),gu:s("bc<c,n>"),eh:s("bo<c>"),b:s("bK"),O:s("cQ"),eJ:s("hy"),an:s("hz"),cu:s("hA"),bp:s("d<w<n,l?>>"),bM:s("d<o>"),hf:s("d<@>"),Y:s("d<c>"),b1:s("G<dN>"),cd:s("G<dO>"),e:s("G<a0>"),w:s("G<k<o>>"),d:s("G<w<n,l?>>"),e2:s("G<w<l?,l?>>"),fr:s("G<ea>"),aO:s("G<be>"),h0:s("G<aD>"),fp:s("G<+(aD,k<o>)>"),au:s("G<+(c,k<o>)>"),ce:s("G<+(c,c)>"),bT:s("G<+(c,c,K)>"),fz:s("G<V>"),eK:s("G<aW<c>>"),eG:s("G<bg>"),s:s("G<n>"),h:s("G<K>"),u:s("G<o>"),gn:s("G<@>"),t:s("G<c>"),a6:s("G<l?>"),bN:s("G<c?>"),a:s("G<p>"),aP:s("ai<@>"),T:s("dU"),m:s("a0"),cj:s("bq"),aU:s("aL<@>"),gj:s("k<k<o>>"),aS:s("k<w<n,l?>>"),f2:s("k<+(aD,k<o>)>"),W:s("k<bg>"),df:s("k<n>"),_:s("k<K>"),o:s("k<o>"),j:s("k<@>"),L:s("k<c>"),bj:s("k<p>"),gM:s("O<c,c>"),b6:s("O<n,l?>"),dS:s("w<n,V>"),f:s("w<@,@>"),dc:s("w<c,af>"),bS:s("w<c,c>"),H:s("w<n,l?>"),fL:s("w<c,l?>"),cv:s("w<l?,l?>"),e9:s("cY"),d4:s("bR"),eB:s("aN"),bm:s("cf"),P:s("a7"),K:s("l"),eI:s("J"),e3:s("ea"),R:s("cg"),C:s("aD"),gT:s("tW"),bQ:s("+()"),eb:s("+dictionary,jpeg(w<n,l?>,K)"),dw:s("+(aV,aV?)"),ha:s("+(K,w<c,af>)"),fY:s("+height,width(o,o)"),k:s("+(c,c)"),ei:s("+(l?,l?)"),eC:s("+(c,c,K)"),gr:s("V"),cz:s("cv"),al:s("cw"),eg:s("aV"),J:s("aW<c>"),E:s("bf<aJ>"),l:s("bU"),ac:s("bg"),N:s("n"),dm:s("S"),bV:s("by"),h7:s("ib"),bv:s("d4"),go:s("ic"),p:s("K"),ak:s("bA"),dD:s("a8<c>"),c:s("ad<@>"),hg:s("d9<l?,l?>"),dQ:s("af"),av:s("bX"),ea:s("bY<w<n,l?>>"),y:s("A"),bO:s("A(l)"),fT:s("A(c)"),i:s("o"),z:s("@"),fO:s("@()"),x:s("@(l)"),A:s("@(l,bU)"),S:s("c"),eH:s("c8<a7>?"),bX:s("a0?"),X:s("l?"),dk:s("n?"),aD:s("K?"),F:s("cz<@,@>?"),g:s("fK?"),fQ:s("A?"),cD:s("o?"),I:s("c?"),n:s("p?"),f5:s("~(J)?"),r:s("p"),q:s("~"),M:s("~()"),f8:s("~(k<c>)"),eV:s("~(c,b4)"),as:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bj=J.fa.prototype
B.c=J.G.prototype
B.a=J.cT.prototype
B.b=J.cb.prototype
B.j=J.bN.prototype
B.bk=J.bq.prototype
B.bl=J.dW.prototype
B.bC=A.e_.prototype
B.v=A.e0.prototype
B.a4=A.e1.prototype
B.a5=A.e2.prototype
B.S=A.e3.prototype
B.a6=A.e4.prototype
B.w=A.e6.prototype
B.p=A.e7.prototype
B.f=A.cf.prototype
B.aC=J.fm.prototype
B.a8=J.bA.prototype
B.a9=new A.cR(A.tA(),A.aG("cR<c>"))
B.aa=new A.dK(A.aG("dK<0&>"))
B.G=new A.eV()
B.Z=new A.eV()
B.cM=new A.hv()
B.aF=new A.f_()
B.ab=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aG=function() {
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
B.aL=function(getTagFallback) {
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
B.aH=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aK=function(hooks) {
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
B.aJ=function(hooks) {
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
B.aI=function(hooks) {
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
B.ac=function(hooks) { return hooks; }

B.H=new A.ff()
B.r=new A.fh()
B.aM=new A.fi()
B.x=new A.i3()
B.U=new A.fC()
B.I=new A.ii()
B.ad=new A.fM()
B.aN=new A.fP()
B.aO=new A.fQ()
B.V=new A.fV()
B.a_=new A.ba(0,"rgba")
B.ae=new A.ba(1,"bgra")
B.af=new A.ba(2,"abgr")
B.ag=new A.ba(3,"argb")
B.a0=new A.ba(4,"rgb")
B.ah=new A.ba(5,"bgr")
B.ai=new A.ba(6,"grayAlpha")
B.aj=new A.ba(7,"red")
B.J=new A.eS(4294967295)
B.c5=new A.z(34,"commentNotAdded")
B.e=s([],t.s)
B.q=new A.B(B.c5,null,null,null,B.e,null)
B.bI=new A.z(10,"formUnchangeable")
B.aP=new A.B(B.bI,null,null,null,B.e,null)
B.bV=new A.z(24,"pictureNotAdded")
B.K=new A.B(B.bV,null,null,null,B.e,null)
B.cf=new A.z(44,"limitsWouldGetLost")
B.aQ=new A.B(B.cf,null,null,null,B.e,null)
B.bH=new A.z(1,"emptyFile")
B.aR=new A.B(B.bH,null,null,null,B.e,null)
B.cb=new A.z(40,"orderFailed")
B.aS=new A.B(B.cb,null,null,null,B.e,null)
B.c1=new A.z(30,"commentLocked")
B.aT=new A.B(B.c1,null,null,null,B.e,null)
B.c4=new A.z(33,"commentNotRemoved")
B.aU=new A.B(B.c4,null,null,null,B.e,null)
B.t=new A.z(0,"unexpected")
B.aV=new A.B(B.t,null,null,null,B.e,"A chosen page has no file.")
B.bY=new A.z(27,"formNotCopied")
B.ak=new A.B(B.bY,null,null,null,B.e,null)
B.cd=new A.z(42,"formPicturesFixed")
B.aW=new A.B(B.cd,null,null,null,B.e,null)
B.cj=new A.z(48,"passwordTooLong")
B.aX=new A.B(B.cj,null,null,null,B.e,null)
B.bW=new A.z(25,"pictureTooLarge")
B.aY=new A.B(B.bW,null,null,null,B.e,null)
B.ce=new A.z(43,"limits")
B.aZ=new A.B(B.ce,null,null,null,B.e,null)
B.bJ=new A.z(11,"noMemory")
B.al=new A.B(B.bJ,null,null,null,B.e,null)
B.cn=new A.z(8,"notWritten")
B.W=new A.B(B.cn,null,null,null,B.e,null)
B.ci=new A.z(47,"passwordLetters")
B.b_=new A.B(B.ci,null,null,null,B.e,null)
B.b0=new A.B(B.t,null,null,null,B.e,"The comment has no place on the page.")
B.b1=new A.B(B.t,null,null,null,B.e,"The comment has no size on the page.")
B.c3=new A.z(32,"commentTextFailed")
B.b2=new A.B(B.c3,null,null,null,B.e,null)
B.cm=new A.z(7,"pageWithoutSize")
B.b3=new A.B(B.cm,null,null,null,B.e,null)
B.c8=new A.z(37,"formPagesFixed")
B.am=new A.B(B.c8,null,null,null,B.e,null)
B.bL=new A.z(13,"formNotFillable")
B.b4=new A.B(B.bL,null,null,null,B.e,null)
B.b5=new A.B(B.t,null,null,null,B.e,"A field to fill in is not in this PDF.")
B.ch=new A.z(46,"passwordMissing")
B.b6=new A.B(B.ch,null,null,null,B.e,null)
B.bX=new A.z(26,"pageUnchangeable")
B.y=new A.B(B.bX,null,null,null,B.e,null)
B.bM=new A.z(14,"noFields")
B.b7=new A.B(B.bM,null,null,null,B.e,null)
B.an=new A.B(B.t,null,null,null,B.e,"The picture is not valid.")
B.c2=new A.z(31,"commentTextLocked")
B.b8=new A.B(B.c2,null,null,null,B.e,null)
B.b9=new A.B(B.t,null,null,null,B.e,"The picture has no size on the page.")
B.co=new A.z(9,"unusualLock")
B.ba=new A.B(B.co,null,null,null,B.e,null)
B.bZ=new A.z(28,"noCommentsInForm")
B.bb=new A.B(B.bZ,null,null,null,B.e,null)
B.c7=new A.z(36,"pageNotCopied")
B.bc=new A.B(B.c7,null,null,null,B.e,null)
B.c_=new A.z(29,"commentMissing")
B.X=new A.B(B.c_,null,null,null,B.e,null)
B.aB=new A.z(4,"unknownProtection")
B.bd=new A.B(B.aB,null,null,null,B.e,null)
B.c6=new A.z(35,"noPages")
B.be=new A.B(B.c6,null,null,null,B.e,null)
B.bf=new A.B(B.t,null,null,null,B.e,"Could not make a new PDF.")
B.bg=new A.B(B.t,null,null,null,B.e,"The page size is not valid.")
B.cg=new A.z(45,"isOwnerPassword")
B.bh=new A.B(B.cg,null,null,null,B.e,null)
B.bK=new A.z(12,"formNotOpened")
B.L=new A.B(B.bK,null,null,null,B.e,null)
B.z=new A.at(0,"uint1")
B.A=new A.at(1,"uint2")
B.B=new A.at(10,"float32")
B.C=new A.at(11,"float64")
B.D=new A.at(2,"uint4")
B.n=new A.at(3,"uint8")
B.M=new A.at(4,"uint16")
B.N=new A.at(5,"uint32")
B.O=new A.at(6,"int8")
B.P=new A.at(7,"int16")
B.Q=new A.at(8,"int32")
B.E=new A.at(9,"float16")
B.bi=new A.hu(2,"sequence")
B.d=new A.bM(0,"none")
B.i=new A.bM(2,"ascii")
B.h=new A.bM(3,"short")
B.l=new A.bM(4,"long")
B.o=new A.bM(5,"rational")
B.F=new A.bM(7,"undefined")
B.a1=new A.fd(0,"yuv444")
B.bm=new A.fd(1,"yuv420")
B.bn=new A.fg(!1)
B.bo=s([16,8,0],t.t)
B.ao=s([252,243,207,63],t.t)
B.ap=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.aq=s([63,207,243,252],t.t)
B.bp=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.Y=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.bq=s([8,16],t.t)
B.ar=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.as=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.u=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.R=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.at=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.m=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.au=s([1,0,0,1,0,0],t.u)
B.av=s([254,253,251,247,239,223,191,127],t.t)
B.aw=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.ax=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.br=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.bs=s([],t.d)
B.a2=s([],t.t)
B.bt=s(["/Page","/Pages"],t.s)
B.bu=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.ay=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.k=new A.bc([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.gu)
B.a3=new A.bc([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.gu)
B.T={}
B.by=new A.aB(B.T,[],A.aG("aB<n,l?>"))
B.bv=new A.aB(B.T,[],A.aG("aB<n,+(c,c)>"))
B.bw=new A.aB(B.T,[],A.aG("aB<c,+dictionary,jpeg(w<n,l?>,K)>"))
B.bx=new A.aB(B.T,[],A.aG("aB<c,+height,width(o,o)>"))
B.bF={high:0,medium:1,low:2}
B.cu=new A.cE(200,85)
B.ct=new A.cE(150,75)
B.cs=new A.cE(100,60)
B.bz=new A.aB(B.bF,[B.cu,B.ct,B.cs],A.aG("aB<n,+dots,jpeg(c,c)>"))
B.bA=new A.bc([B.z,1,B.A,3,B.D,15,B.n,255,B.M,65535,B.N,4294967295,B.O,127,B.P,32767,B.Q,2147483647,B.E,1,B.B,1,B.C,1],t.D)
B.bB=new A.bc([B.z,1,B.A,1,B.D,1,B.n,1,B.M,2,B.N,4,B.O,1,B.P,2,B.Q,4,B.E,2,B.B,4,B.C,8],t.D)
B.bN=new A.z(15,"fieldNotFillable")
B.bO=new A.z(16,"fieldReadOnly")
B.az=new A.z(17,"fieldUnchangeable")
B.bP=new A.z(18,"choiceStays")
B.aA=new A.z(19,"letters")
B.bQ=new A.z(2,"needsPassword")
B.bR=new A.z(20,"choiceLetters")
B.bS=new A.z(21,"tooManyLetters")
B.bT=new A.z(22,"textTooLong")
B.bU=new A.z(23,"stampHidden")
B.c0=new A.z(3,"wrongPassword")
B.c9=new A.z(38,"deleteDamagedPageToo")
B.ca=new A.z(39,"pagesFixedByDamage")
B.cc=new A.z(41,"cropTooSmall")
B.ck=new A.z(5,"notPdf")
B.cl=new A.z(6,"pageDamaged")
B.aD=new A.M(0,0)
B.cp=new A.M(11,11)
B.cq=new A.M(5,15)
B.cr=new A.M(8,15)
B.bD={"/Form":0,"/Type3":1}
B.cv=new A.bb(B.bD,2,t.U)
B.aE=new A.bo([B.E,B.B,B.C],A.aG("bo<at>"))
B.bE={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.cw=new A.bb(B.bE,8,t.U)
B.cx=new A.bo([3,4,5,6,7,8,11,13,14,17,18,28],t.eh)
B.cy=new A.bo([40,41,47,60,62,91,93],t.eh)
B.a7=new A.bb(B.T,0,A.aG("bb<c>"))
B.bG={"/Sig":0,"/DocTimeStamp":1}
B.cz=new A.bb(B.bG,2,t.U)
B.cA=A.b8("ds")
B.cB=A.b8("m2")
B.cC=A.b8("hq")
B.cD=A.b8("hr")
B.cE=A.b8("hy")
B.cF=A.b8("hz")
B.cG=A.b8("hA")
B.cH=A.b8("l")
B.cI=A.b8("ib")
B.cJ=A.b8("d4")
B.cK=A.b8("ic")
B.cL=A.b8("K")})();(function staticFields(){$.iT=null
$.aQ=A.b([],A.aG("G<l>"))
$.nB=null
$.hY=0
$.mc=A.ry()
$.n1=null
$.n0=null
$.oN=null
$.oB=null
$.oW=null
$.kT=null
$.lv=null
$.mE=null
$.j3=A.b([],A.aG("G<k<l>?>"))
$.de=null
$.eG=null
$.eH=null
$.mr=!1
$.a3=B.I
$.ab=null
$.n7=A.nT()})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"tR","p0",()=>A.lk("_$dart_dartClosure"))
s($,"tQ","h6",()=>A.lk("_$dart_dartClosure_dartJSInterop"))
s($,"u9","dl",()=>A.q2(0))
s($,"uf","pg",()=>A.b([new J.fb()],A.aG("G<ec>")))
s($,"tZ","p4",()=>A.bz(A.ia({
toString:function(){return"$receiver$"}})))
s($,"u_","p5",()=>A.bz(A.ia({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"u0","p6",()=>A.bz(A.ia(null)))
s($,"u1","p7",()=>A.bz(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"u4","pa",()=>A.bz(A.ia(void 0)))
s($,"u5","pb",()=>A.bz(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"u3","p9",()=>A.bz(A.nR(null)))
s($,"u2","p8",()=>A.bz(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"u7","pd",()=>A.bz(A.nR(void 0)))
s($,"u6","pc",()=>A.bz(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"u8","mM",()=>A.qh())
s($,"uc","h7",()=>A.h4(B.cH))
s($,"tX","mL",()=>{A.q5()
return $.hY})
s($,"tV","p3",()=>{var r=new A.iS(new DataView(new ArrayBuffer(A.qZ(8))))
r.ec()
return r})
s($,"tS","p1",()=>J.pk(B.w.gG(A.q_(A.b([1],t.t))),0,null).getInt8(0)===1?B.Z:B.G)
s($,"ue","pf",()=>A.nk(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"uh","ph",()=>{var r=null,q="ISOSpeed"
return A.ak([11,A.h("ProcessingSoftware",B.i,r),254,A.h("SubfileType",B.l,1),255,A.h("OldSubfileType",B.l,1),256,A.h("ImageWidth",B.l,1),257,A.h("ImageLength",B.l,1),258,A.h("BitsPerSample",B.h,1),259,A.h("Compression",B.h,1),262,A.h("PhotometricInterpretation",B.h,1),263,A.h("Thresholding",B.h,1),264,A.h("CellWidth",B.h,1),265,A.h("CellLength",B.h,1),266,A.h("FillOrder",B.h,1),269,A.h("DocumentName",B.i,r),270,A.h("ImageDescription",B.i,r),271,A.h("Make",B.i,r),272,A.h("Model",B.i,r),273,A.h("StripOffsets",B.l,r),274,A.h("Orientation",B.h,1),277,A.h("SamplesPerPixel",B.h,1),278,A.h("RowsPerStrip",B.l,1),279,A.h("StripByteCounts",B.l,1),280,A.h("MinSampleValue",B.h,1),281,A.h("MaxSampleValue",B.h,1),282,A.h("XResolution",B.o,1),283,A.h("YResolution",B.o,1),284,A.h("PlanarConfiguration",B.h,1),285,A.h("PageName",B.i,r),286,A.h("XPosition",B.o,1),287,A.h("YPosition",B.o,1),290,A.h("GrayResponseUnit",B.h,1),291,A.h("GrayResponseCurve",B.d,r),292,A.h("T4Options",B.d,r),293,A.h("T6Options",B.d,r),296,A.h("ResolutionUnit",B.h,1),297,A.h("PageNumber",B.h,2),300,A.h("ColorResponseUnit",B.d,r),301,A.h("TransferFunction",B.h,768),305,A.h("Software",B.i,r),306,A.h("DateTime",B.i,r),315,A.h("Artist",B.i,r),316,A.h("HostComputer",B.i,r),317,A.h("Predictor",B.h,1),318,A.h("WhitePoint",B.o,2),319,A.h("PrimaryChromaticities",B.o,6),320,A.h("ColorMap",B.h,r),321,A.h("HalftoneHints",B.h,2),322,A.h("TileWidth",B.l,1),323,A.h("TileLength",B.l,1),324,A.h("TileOffsets",B.l,r),325,A.h("TileByteCounts",B.l,r),326,A.h("BadFaxLines",B.d,r),327,A.h("CleanFaxData",B.d,r),328,A.h("ConsecutiveBadFaxLines",B.d,r),332,A.h("InkSet",B.d,r),333,A.h("InkNames",B.d,r),334,A.h("NumberofInks",B.d,r),336,A.h("DotRange",B.d,r),337,A.h("TargetPrinter",B.i,r),338,A.h("ExtraSamples",B.h,r),339,A.h("SampleFormat",B.h,1),340,A.h("SMinSampleValue",B.d,r),341,A.h("SMaxSampleValue",B.d,r),342,A.h("TransferRange",B.d,r),343,A.h("ClipPath",B.d,r),512,A.h("JPEGProc",B.d,r),513,A.h("JPEGInterchangeFormat",B.d,r),514,A.h("JPEGInterchangeFormatLength",B.d,r),529,A.h("YCbCrCoefficients",B.o,3),530,A.h("YCbCrSubSampling",B.h,1),531,A.h("YCbCrPositioning",B.h,1),532,A.h("ReferenceBlackWhite",B.o,6),700,A.h("ApplicationNotes",B.h,1),18246,A.h("Rating",B.h,1),33421,A.h("CFARepeatPatternDim",B.d,r),33422,A.h("CFAPattern",B.d,r),33423,A.h("BatteryLevel",B.d,r),33432,A.h("Copyright",B.i,r),33434,A.h("ExposureTime",B.o,1),33437,A.h("FNumber",B.o,r),33723,A.h("IPTC-NAA",B.l,1),34665,A.h("ExifOffset",B.d,r),34675,A.h("InterColorProfile",B.d,r),34850,A.h("ExposureProgram",B.h,1),34852,A.h("SpectralSensitivity",B.i,r),34853,A.h("GPSOffset",B.d,r),34855,A.h(q,B.l,1),34856,A.h("OECF",B.d,r),34864,A.h("SensitivityType",B.h,1),34866,A.h("RecommendedExposureIndex",B.l,1),34867,A.h(q,B.l,1),36864,A.h("ExifVersion",B.F,r),36867,A.h("DateTimeOriginal",B.i,r),36868,A.h("DateTimeDigitized",B.i,r),36880,A.h("OffsetTime",B.i,r),36881,A.h("OffsetTimeOriginal",B.i,r),36882,A.h("OffsetTimeDigitized",B.i,r),37121,A.h("ComponentsConfiguration",B.F,r),37122,A.h("CompressedBitsPerPixel",B.d,r),37377,A.h("ShutterSpeedValue",B.d,r),37378,A.h("ApertureValue",B.d,r),37379,A.h("BrightnessValue",B.d,r),37380,A.h("ExposureBiasValue",B.d,r),37381,A.h("MaxApertureValue",B.d,r),37382,A.h("SubjectDistance",B.d,r),37383,A.h("MeteringMode",B.d,r),37384,A.h("LightSource",B.d,r),37385,A.h("Flash",B.d,r),37386,A.h("FocalLength",B.d,r),37396,A.h("SubjectArea",B.d,r),37500,A.h("MakerNote",B.F,r),37510,A.h("UserComment",B.F,r),37520,A.h("SubSecTime",B.d,r),37521,A.h("SubSecTimeOriginal",B.d,r),37522,A.h("SubSecTimeDigitized",B.d,r),40091,A.h("XPTitle",B.d,r),40092,A.h("XPComment",B.d,r),40093,A.h("XPAuthor",B.d,r),40094,A.h("XPKeywords",B.d,r),40095,A.h("XPSubject",B.d,r),40960,A.h("FlashPixVersion",B.d,r),40961,A.h("ColorSpace",B.h,1),40962,A.h("ExifImageWidth",B.h,1),40963,A.h("ExifImageLength",B.h,1),40964,A.h("RelatedSoundFile",B.d,r),40965,A.h("InteroperabilityOffset",B.d,r),41483,A.h("FlashEnergy",B.d,r),41484,A.h("SpatialFrequencyResponse",B.d,r),41486,A.h("FocalPlaneXResolution",B.d,r),41487,A.h("FocalPlaneYResolution",B.d,r),41488,A.h("FocalPlaneResolutionUnit",B.d,r),41492,A.h("SubjectLocation",B.d,r),41493,A.h("ExposureIndex",B.d,r),41495,A.h("SensingMethod",B.d,r),41728,A.h("FileSource",B.d,r),41729,A.h("SceneType",B.d,r),41730,A.h("CVAPattern",B.d,r),41985,A.h("CustomRendered",B.d,r),41986,A.h("ExposureMode",B.d,r),41987,A.h("WhiteBalance",B.d,r),41988,A.h("DigitalZoomRatio",B.d,r),41989,A.h("FocalLengthIn35mmFilm",B.d,r),41990,A.h("SceneCaptureType",B.d,r),41991,A.h("GainControl",B.d,r),41992,A.h("Contrast",B.d,r),41993,A.h("Saturation",B.d,r),41994,A.h("Sharpness",B.d,r),41995,A.h("DeviceSettingDescription",B.d,r),41996,A.h("SubjectDistanceRange",B.d,r),42016,A.h("ImageUniqueID",B.d,r),42032,A.h("CameraOwnerName",B.i,r),42033,A.h("BodySerialNumber",B.i,r),42034,A.h("LensSpecification",B.d,r),42035,A.h("LensMake",B.i,r),42036,A.h("LensModel",B.i,r),42037,A.h("LensSerialNumber",B.i,r),42240,A.h("Gamma",B.o,1),50341,A.h("PrintIM",B.d,r),59932,A.h("Padding",B.d,r),59933,A.h("OffsetSchema",B.d,r),65e3,A.h("OwnerName",B.i,r),65001,A.h("SerialNumber",B.i,r)],t.S,A.aG("eY"))})
s($,"ua","mN",()=>A.pY(1))
s($,"ub","pe",()=>A.qg(B.v.gG($.mN()),0,null))
s($,"tO","lY",()=>new A.hc().$0())
s($,"tP","p_",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aG("G<d4>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.lY(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.pu((A.mZ(k)<<24|k<<16|k<<8|A.mZ(k)^k)>>>0,m))}j.push(A.nk(p))}return j})
s($,"ud","mO",()=>A.ao("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"tU","p2",()=>$.p3())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bQ,ArrayBuffer:A.cY,ArrayBufferView:A.e5,DataView:A.e_,Float32Array:A.e0,Float64Array:A.e1,Int16Array:A.e2,Int32Array:A.e3,Int8Array:A.e4,Uint16Array:A.e6,Uint32Array:A.e7,Uint8ClampedArray:A.e8,CanvasPixelArray:A.e8,Uint8Array:A.cf})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.al.$nativeSuperclassTag="ArrayBufferView"
A.er.$nativeSuperclassTag="ArrayBufferView"
A.es.$nativeSuperclassTag="ArrayBufferView"
A.bR.$nativeSuperclassTag="ArrayBufferView"
A.et.$nativeSuperclassTag="ArrayBufferView"
A.eu.$nativeSuperclassTag="ArrayBufferView"
A.aN.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.lz
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()