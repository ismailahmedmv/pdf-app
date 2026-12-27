// Built by tool/build_engine_worker.dart. Source d5b3e872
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
if(a[b]!==s){A.u2(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.mM(b)
return new s(c,this)}:function(){if(s===null)s=A.mM(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.mM(a).prototype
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
mU(a,b,c,d){return{i:a,p:b,e:c,x:d}},
lw(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.mQ==null){A.tJ()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.o4("Return interceptor for "+A.I(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.iT
if(o==null)o=$.iT=A.lv(n)
p=q[o]}if(p!=null)return p
p=A.tP(a)
if(p!=null)return p
if(typeof a=="function")return B.bl
s=Object.getPrototypeOf(a)
if(s==null)return B.aE
if(s===Object.prototype)return B.aE
if(typeof q=="function"){o=$.iT
if(o==null)o=$.iT=A.lv(n)
Object.defineProperty(q,o,{value:B.aa,enumerable:false,writable:true,configurable:true})
return B.aa}return B.aa},
nn(a,b){if(a<0||a>4294967295)throw A.e(A.af(a,0,4294967295,"length",null))
return J.q8(new Array(a),b)},
hB(a,b){if(a<0)throw A.e(A.aD("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("H<0>"))},
hA(a,b){if(a<0)throw A.e(A.aD("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("H<0>"))},
q8(a,b){var s=A.b(a,b.i("H<0>"))
s.$flags=1
return s},
q9(a,b){var s=t.e8
return J.pJ(s.a(a),s.a(b))},
no(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
qa(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.no(r))break;++b}return b},
qb(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.no(q))break}return b},
c6(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cV.prototype
return J.dW.prototype}if(typeof a=="string")return J.bR.prototype
if(a==null)return J.dV.prototype
if(typeof a=="boolean")return J.fg.prototype
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bt.prototype
if(typeof a=="symbol")return J.cY.prototype
if(typeof a=="bigint")return J.cX.prototype
return a}if(a instanceof A.k)return a
return J.lw(a)},
L(a){if(typeof a=="string")return J.bR.prototype
if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bt.prototype
if(typeof a=="symbol")return J.cY.prototype
if(typeof a=="bigint")return J.cX.prototype
return a}if(a instanceof A.k)return a
return J.lw(a)},
at(a){if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bt.prototype
if(typeof a=="symbol")return J.cY.prototype
if(typeof a=="bigint")return J.cX.prototype
return a}if(a instanceof A.k)return a
return J.lw(a)},
tD(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cV.prototype
return J.dW.prototype}if(a==null)return a
if(!(a instanceof A.k))return J.bD.prototype
return a},
mO(a){if(typeof a=="number")return J.cf.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.bD.prototype
return a},
tE(a){if(typeof a=="number")return J.cf.prototype
if(typeof a=="string")return J.bR.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.bD.prototype
return a},
tF(a){if(typeof a=="string")return J.bR.prototype
if(a==null)return a
if(!(a instanceof A.k))return J.bD.prototype
return a},
c7(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bt.prototype
if(typeof a=="symbol")return J.cY.prototype
if(typeof a=="bigint")return J.cX.prototype
return a}if(a instanceof A.k)return a
return J.lw(a)},
A(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.c6(a).P(a,b)},
n0(a){if(typeof a=="number")return-a
return J.tD(a).e3(a)},
U(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.tO(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.L(a).h(a,b)},
dm(a,b,c){return J.at(a).m(a,b,c)},
dn(a,b){return J.at(a).u(a,b)},
pC(a,b){return J.at(a).O(a,b)},
n1(a,b){return J.tF(a).dA(a,b)},
pD(a,b){return J.at(a).ab(a,b)},
h8(a){return J.c7(a).dB(a)},
pE(a,b,c){return J.c7(a).bG(a,b,c)},
pF(a){return J.c7(a).dD(a)},
pG(a,b,c){return J.c7(a).bH(a,b,c)},
pH(a,b,c){return J.c7(a).dE(a,b,c)},
pI(a){return J.c7(a).dF(a)},
mg(a,b,c){return J.c7(a).bI(a,b,c)},
bl(a){return J.c7(a).dG(a)},
eO(a,b,c){return J.c7(a).bJ(a,b,c)},
n2(a,b){return J.at(a).bK(a,b)},
n3(a){return J.mO(a).ap(a)},
pJ(a,b){return J.tE(a).av(a,b)},
n4(a,b){return J.L(a).N(a,b)},
h9(a,b){return J.at(a).Z(a,b)},
pK(a,b){return J.at(a).aj(a,b)},
pL(a,b,c){return J.at(a).bO(a,b,c)},
n5(a){return J.mO(a).aO(a)},
n6(a,b){return J.at(a).a_(a,b)},
n7(a){return J.at(a).gaw(a)},
aJ(a){return J.c6(a).gE(a)},
n8(a){return J.L(a).gG(a)},
M(a){return J.at(a).gp(a)},
n9(a){return J.at(a).gaJ(a)},
ah(a){return J.L(a).gk(a)},
pM(a){return J.c6(a).ga4(a)},
mh(a,b,c){return J.at(a).aP(a,b,c)},
pN(a,b,c,d,e){return J.at(a).a8(a,b,c,d,e)},
cM(a,b){return J.at(a).am(a,b)},
mi(a){return J.mO(a).t(a)},
bK(a){return J.c6(a).q(a)},
fe:function fe(){},
fg:function fg(){},
dV:function dV(){},
dX:function dX(){},
bT:function bT(){},
fp:function fp(){},
bD:function bD(){},
bt:function bt(){},
cX:function cX(){},
cY:function cY(){},
H:function H(a){this.$ti=a},
ff:function ff(){},
hC:function hC(a){this.$ti=a},
c9:function c9(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cf:function cf(){},
cV:function cV(){},
dW:function dW(){},
bR:function bR(){}},A={mm:function mm(){},
ds(a,b,c){if(t.e.b(a))return new A.em(a,b.i("@<0>").H(c).i("em<1,2>"))
return new A.ca(a,b.i("@<0>").H(c).i("ca<1,2>"))},
nq(a){return new A.bS("Field '"+a+"' has been assigned during initialization.")},
nr(a){return new A.bS("Field '"+a+"' has not been initialized.")},
qd(a){return new A.bS("Field '"+a+"' has already been initialized.")},
bA(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
i8(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
kT(a,b,c){return a},
mR(a){var s,r
for(s=$.aS.length,r=0;r<s;++r)if(a===$.aS[r])return!0
return!1},
d5(a,b,c,d){A.ar(b,"start")
if(c!=null){A.ar(c,"end")
if(b>c)A.t(A.af(b,0,c,"start",null))}return new A.bz(a,b,c,d.i("bz<0>"))},
hK(a,b,c,d){if(t.e.b(a))return new A.cb(a,b,c.i("@<0>").H(d).i("cb<1,2>"))
return new A.bu(a,b,c.i("@<0>").H(d).i("bu<1,2>"))},
o1(a,b,c){var s="count"
if(t.e.b(a)){A.dq(b,s,t.S)
A.ar(b,s)
return new A.cS(a,b,c.i("cS<0>"))}A.dq(b,s,t.S)
A.ar(b,s)
return new A.bx(a,b,c.i("bx<0>"))},
dT(a,b,c){return new A.cR(a,b,c.i("cR<0>"))},
ax(){return new A.cA("No element")},
q5(){return new A.cA("Too many elements")},
nm(){return new A.cA("Too few elements")},
c_:function c_(a){this.a=0
this.b=a},
c0:function c0(){},
dt:function dt(a,b){this.a=a
this.$ti=b},
ca:function ca(a,b){this.a=a
this.$ti=b},
em:function em(a,b){this.a=a
this.$ti=b},
el:function el(){},
bm:function bm(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b){this.a=a
this.$ti=b},
hg:function hg(a,b){this.a=a
this.b=b},
hf:function hf(a){this.a=a},
bS:function bS(a){this.a=a},
ai:function ai(a){this.a=a},
i3:function i3(){},
v:function v(){},
a6:function a6(){},
bz:function bz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
ci:function ci(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bu:function bu(a,b,c){this.a=a
this.b=b
this.$ti=c},
cb:function cb(a,b,c){this.a=a
this.b=b
this.$ti=c},
cj:function cj(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
b4:function b4(a,b,c){this.a=a
this.b=b
this.$ti=c},
Y:function Y(a,b,c){this.a=a
this.b=b
this.$ti=c},
bE:function bE(a,b,c){this.a=a
this.b=b
this.$ti=c},
bp:function bp(a,b,c){this.a=a
this.b=b
this.$ti=c},
dL:function dL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bx:function bx(a,b,c){this.a=a
this.b=b
this.$ti=c},
cS:function cS(a,b,c){this.a=a
this.b=b
this.$ti=c},
ef:function ef(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(a){this.$ti=a},
dJ:function dJ(a){this.$ti=a},
ce:function ce(a,b,c){this.a=a
this.b=b
this.$ti=c},
cR:function cR(a,b,c){this.a=a
this.b=b
this.$ti=c},
aj:function aj(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aB:function aB(){},
bZ:function bZ(){},
d7:function d7(){},
eF:function eF(){},
ng(){throw A.e(A.aZ("Cannot modify unmodifiable Map"))},
pY(){throw A.e(A.aZ("Cannot modify constant Set"))},
pg(a){var s=A.pf(a)
if(s!=null)return s
return"minified:"+a},
tO(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
I(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bK(a)
return s},
ec(a){var s,r=$.nO
if(r==null)r=$.nO=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
fs(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.e(A.af(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
nV(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.j.dX(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
fr(a){var s,r,q,p
if(a instanceof A.k)return A.aC(A.ae(a),null)
s=J.c6(a)
if(s===B.bk||s===B.bm||t.ak.b(a)){r=B.ad(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aC(A.ae(a),null)},
nW(a){var s,r,q
if(a==null||typeof a=="number"||A.k8(a))return J.bK(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aA)return a.q(0)
if(a instanceof A.aR)return a.ds(!0)
s=$.pA()
for(r=0;r<1;++r){q=s[r].fQ(a)
if(q!=null)return q}return"Instance of '"+A.fr(a)+"'"},
qo(){return Date.now()},
qq(){var s,r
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
$.mr=new A.hX(r)},
nN(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
qs(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.Z)(a),++r){q=a[r]
if(!A.cJ(q))throw A.e(A.c5(q))
if(q<=65535)B.c.u(p,q)
else if(q<=1114111){B.c.u(p,55296+(B.a.v(q-65536,10)&1023))
B.c.u(p,56320+(q&1023))}else throw A.e(A.c5(q))}return A.nN(p)},
qr(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.cJ(q))throw A.e(A.c5(q))
if(q<0)throw A.e(A.c5(q))
if(q>65535)return A.qs(a)}return A.nN(a)},
qt(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
ft(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.v(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.af(a,0,1114111,null,null))},
nY(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.a.a7(h,1000)
g+=B.a.a5(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
aQ(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
fq(a){return a.c?A.aQ(a).getUTCFullYear()+0:A.aQ(a).getFullYear()+0},
nT(a){return a.c?A.aQ(a).getUTCMonth()+1:A.aQ(a).getMonth()+1},
nP(a){return a.c?A.aQ(a).getUTCDate()+0:A.aQ(a).getDate()+0},
nQ(a){return a.c?A.aQ(a).getUTCHours()+0:A.aQ(a).getHours()+0},
nS(a){return a.c?A.aQ(a).getUTCMinutes()+0:A.aQ(a).getMinutes()+0},
nU(a){return a.c?A.aQ(a).getUTCSeconds()+0:A.aQ(a).getSeconds()+0},
nR(a){return a.c?A.aQ(a).getUTCMilliseconds()+0:A.aQ(a).getMilliseconds()+0},
qp(a){var s=a.$thrownJsError
if(s==null)return null
return A.dk(s)},
nX(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a5(a,s)
a.$thrownJsError=s
s.stack=b.q(0)}},
Q(a){throw A.e(A.c5(a))},
a(a,b){if(a==null)J.ah(a)
throw A.e(A.h1(a,b))},
h1(a,b){var s,r="index"
if(!A.cJ(b))return new A.b2(!0,b,r,null)
s=A.j(J.ah(a))
if(b<0||b>=s)return A.fc(b,s,a,null,r)
return A.i1(b,r)},
tx(a,b,c){if(a>c)return A.af(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.af(b,a,c,"end",null)
return new A.b2(!0,b,"end",null)},
c5(a){return new A.b2(!0,a,null,null)},
b9(a){return a},
e(a){return A.a5(a,new Error())},
a5(a,b){var s
if(a==null)a=new A.bB()
b.dartException=a
s=A.u3
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
u3(){return J.bK(this.dartException)},
t(a,b){throw A.a5(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.t(A.rm(a,b,c),s)},
rm(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.ei("'"+s+"': Cannot "+o+" "+l+k+n)},
Z(a){throw A.e(A.a0(a))},
bC(a){var s,r,q,p,o,n
a=A.pc(a.replace(String({}),"$receiver$"))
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
o3(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
mn(a,b){var s=b==null,r=s?null:b.method
return new A.fi(a,r,s?null:b.receiver)},
bk(a){var s
if(a==null)return new A.hM(a)
if(a instanceof A.dK){s=a.a
return A.c8(a,s==null?A.eG(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.c8(a,a.dartException)
return A.tj(a)},
c8(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
tj(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.v(r,16)&8191)===10)switch(q){case 438:return A.c8(a,A.mn(A.I(s)+" (Error "+q+")",null))
case 445:case 5007:A.I(s)
return A.c8(a,new A.ea())}}if(a instanceof TypeError){p=$.pn()
o=$.po()
n=$.pp()
m=$.pq()
l=$.pt()
k=$.pu()
j=$.ps()
$.pr()
i=$.pw()
h=$.pv()
g=p.az(s)
if(g!=null)return A.c8(a,A.mn(A.as(s),g))
else{g=o.az(s)
if(g!=null){g.method="call"
return A.c8(a,A.mn(A.as(s),g))}else if(n.az(s)!=null||m.az(s)!=null||l.az(s)!=null||k.az(s)!=null||j.az(s)!=null||m.az(s)!=null||i.az(s)!=null||h.az(s)!=null){A.as(s)
return A.c8(a,new A.ea())}}return A.c8(a,new A.fD(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.eg()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.c8(a,new A.b2(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.eg()
return a},
dk(a){var s
if(a instanceof A.dK)return a.b
if(a==null)return new A.ez(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ez(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
h4(a){if(a==null)return J.aJ(a)
if(typeof a=="object")return A.ec(a)
return J.aJ(a)},
tt(a){if(typeof a=="number")return B.b.gE(a)
if(a instanceof A.fX)return A.ec(a)
if(a instanceof A.aR)return a.gE(a)
return A.h4(a)},
p_(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
tB(a,b){var s,r=a.length
for(s=0;s<r;++s)b.u(0,a[s])
return b},
rE(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.iE("Unsupported number of arguments for wrapped closure"))},
di(a,b){var s=a.$identity
if(!!s)return s
s=A.tu(a,b)
a.$identity=s
return s},
tu(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.rE)},
pW(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.fz().constructor.prototype):Object.create(new A.cO(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.nf(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.pS(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.nf(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
pS(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.pP)}throw A.e("Error in functionType of tearoff")},
pT(a,b,c,d){var s=A.ne
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
nf(a,b,c,d){if(c)return A.pV(a,b,d)
return A.pT(b.length,d,a,b)},
pU(a,b,c,d){var s=A.ne,r=A.pQ
switch(b?-1:a){case 0:throw A.e(new A.fw("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
pV(a,b,c){var s,r
if($.nc==null)$.nc=A.nb("interceptor")
if($.nd==null)$.nd=A.nb("receiver")
s=b.length
r=A.pU(s,c,a,b)
return r},
mM(a){return A.pW(a)},
pP(a,b){return A.eD(v.typeUniverse,A.ae(a.a),b)},
ne(a){return a.a},
pQ(a){return a.b},
nb(a){var s,r,q,p=new A.cO("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aD("Field name "+a+" not found.",null))},
lv(a){return v.getIsolateTag(a)},
ux(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
tP(a){var s,r,q,p,o,n=A.as($.p1.$1(a)),m=$.l3[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lH[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.eH($.oP.$2(a,n))
if(q!=null){m=$.l3[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lH[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.lM(s)
$.l3[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.lH[n]=s
return s}if(p==="-"){o=A.lM(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.p8(a,s)
if(p==="*")throw A.e(A.o4(n))
if(v.leafTags[n]===true){o=A.lM(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.p8(a,s)},
p8(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.mU(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
lM(a){return J.mU(a,!1,null,!!a.$iaM)},
tQ(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.lM(s)
else return J.mU(s,c,null,null)},
tJ(){if(!0===$.mQ)return
$.mQ=!0
A.tK()},
tK(){var s,r,q,p,o,n,m,l
$.l3=Object.create(null)
$.lH=Object.create(null)
A.tI()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.pb.$1(o)
if(n!=null){m=A.tQ(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
tI(){var s,r,q,p,o,n,m=B.aI()
m=A.dh(B.aJ,A.dh(B.aK,A.dh(B.ae,A.dh(B.ae,A.dh(B.aL,A.dh(B.aM,A.dh(B.aN(B.ad),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.p1=new A.lz(p)
$.oP=new A.lA(o)
$.pb=new A.lB(n)},
dh(a,b){return a(b)||b},
tv(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
np(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.ht("Illegal RegExp pattern ("+String(o)+")",a,null))},
u_(a,b,c){var s=a.indexOf(b,c)
return s>=0},
oZ(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
pc(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aT(a,b,c){var s
if(typeof b=="string")return A.u1(a,b,c)
if(b instanceof A.cW){s=b.gde()
s.lastIndex=0
return a.replace(s,A.oZ(c))}return A.u0(a,b,c)},
u0(a,b,c){var s,r,q,p
for(s=J.n1(b,a),s=s.gp(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gc4())+c
r=p.gbN()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
u1(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.pc(b),"g"),A.oZ(c))},
N:function N(a,b){this.a=a
this.b=b},
ex:function ex(a,b){this.a=a
this.b=b},
cG:function cG(a,b){this.a=a
this.b=b},
dc:function dc(a,b){this.a=a
this.b=b},
cH:function cH(a,b,c){this.a=a
this.b=b
this.c=c},
cP:function cP(){},
hm:function hm(a,b,c){this.a=a
this.b=b
this.c=c},
aE:function aE(a,b,c){this.a=a
this.b=b
this.$ti=c},
cD:function cD(a,b){this.a=a
this.$ti=b},
bF:function bF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bf:function bf(a,b){this.a=a
this.$ti=b},
cQ:function cQ(){},
be:function be(a,b,c){this.a=a
this.b=b
this.$ti=c},
br:function br(a,b){this.a=a
this.$ti=b},
fd:function fd(){},
cU:function cU(a,b){this.a=a
this.$ti=b},
hX:function hX(a){this.a=a},
ee:function ee(){},
i9:function i9(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ea:function ea(){},
fi:function fi(a,b,c){this.a=a
this.b=b
this.c=c},
fD:function fD(a){this.a=a},
hM:function hM(a){this.a=a},
dK:function dK(a,b){this.a=a
this.b=b},
ez:function ez(a){this.a=a
this.b=null},
aA:function aA(){},
eS:function eS(){},
eT:function eT(){},
fB:function fB(){},
fz:function fz(){},
cO:function cO(a,b){this.a=a
this.b=b},
fw:function fw(a){this.a=a},
aW:function aW(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hE:function hE(a){this.a=a},
hF:function hF(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
V:function V(a,b){this.a=a
this.$ti=b},
J:function J(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
am:function am(a,b){this.a=a
this.$ti=b},
al:function al(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aN:function aN(a,b){this.a=a
this.$ti=b},
dY:function dY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cg:function cg(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
lz:function lz(a){this.a=a},
lA:function lA(a){this.a=a},
lB:function lB(a){this.a=a},
aR:function aR(){},
bG:function bG(){},
db:function db(){},
cW:function cW(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
es:function es(a){this.b=a},
fF:function fF(a,b,c){this.a=a
this.b=b
this.c=c},
fG:function fG(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fA:function fA(a,b){this.a=a
this.c=b},
fU:function fU(a,b,c){this.a=a
this.b=b
this.c=c},
fV:function fV(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
u2(a){throw A.a5(A.nq(a),new Error())},
P(){throw A.a5(A.nr(""),new Error())},
h5(){throw A.a5(A.qd(""),new Error())},
m9(){throw A.a5(A.nq(""),new Error())},
o5(){var s=new A.iC()
return s.b=s},
iC:function iC(){this.b=null},
rj(a){return a},
bI(a,b,c){},
F(a){var s,r,q
if(t.aP.b(a))return a
s=J.L(a)
r=A.e_(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.c.m(r,q,s.h(a,q))
return r},
qh(a,b,c){var s
A.bI(a,b,c)
s=new DataView(a,b)
return s},
qi(a){return new Float32Array(a)},
qj(a,b,c){A.bI(a,b,c)
c=B.a.a5(a.byteLength-b,4)
return new Float32Array(a,b,c)},
qk(a){return new Uint16Array(A.F(a))},
ql(a,b,c){A.bI(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
nx(a){return new Uint32Array(A.F(a))},
qm(a,b,c){A.bI(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
qn(a){return new Uint8Array(a)},
ny(a,b,c){A.bI(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bH(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.h1(b,a))},
mB(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.tx(a,b,c))
if(b==null)return c
return b},
bU:function bU(){},
d_:function d_(){},
e6:function e6(){},
h_:function h_(a){this.a=a},
e0:function e0(){},
ao:function ao(){},
bV:function bV(){},
aP:function aP(){},
e1:function e1(){},
e2:function e2(){},
e3:function e3(){},
e4:function e4(){},
e5:function e5(){},
e7:function e7(){},
e8:function e8(){},
e9:function e9(){},
ck:function ck(){},
et:function et(){},
eu:function eu(){},
ev:function ev(){},
ew:function ew(){},
ms(a,b){var s=b.c
return s==null?b.c=A.eB(a,"cc",[b.x]):s},
o0(a){var s=a.w
if(s===6||s===7)return A.o0(a.x)
return s===11||s===12},
qx(a){return a.as},
aI(a){return A.j8(v.typeUniverse,a,!1)},
tN(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.c4(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
c4(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.c4(a1,s,a3,a4)
if(r===s)return a2
return A.of(a1,r,!0)
case 7:s=a2.x
r=A.c4(a1,s,a3,a4)
if(r===s)return a2
return A.oe(a1,r,!0)
case 8:q=a2.y
p=A.dg(a1,q,a3,a4)
if(p===q)return a2
return A.eB(a1,a2.x,p)
case 9:o=a2.x
n=A.c4(a1,o,a3,a4)
m=a2.y
l=A.dg(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.mx(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dg(a1,j,a3,a4)
if(i===j)return a2
return A.og(a1,k,i)
case 11:h=a2.x
g=A.c4(a1,h,a3,a4)
f=a2.y
e=A.tf(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.od(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dg(a1,d,a3,a4)
o=a2.x
n=A.c4(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.my(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.eQ("Attempted to substitute unexpected RTI kind "+a0))}},
dg(a,b,c,d){var s,r,q,p,o=b.length,n=A.ja(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.c4(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
tg(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.ja(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.c4(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
tf(a,b,c,d){var s,r=b.a,q=A.dg(a,r,c,d),p=b.b,o=A.dg(a,p,c,d),n=b.c,m=A.tg(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fL()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
kU(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.tH(s)
return a.$S()}return null},
tM(a,b){var s
if(A.o0(b))if(a instanceof A.aA){s=A.kU(a)
if(s!=null)return s}return A.ae(a)},
ae(a){if(a instanceof A.k)return A.f(a)
if(Array.isArray(a))return A.X(a)
return A.mD(J.c6(a))},
X(a){var s=a[v.arrayRti],r=t.gn
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
f(a){var s=a.$ti
return s!=null?s:A.mD(a)},
mD(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.rA(a,s)},
rA(a,b){var s=a instanceof A.aA?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.r1(v.typeUniverse,s.name)
b.$ccache=r
return r},
tH(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.j8(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
tG(a){return A.bJ(A.f(a))},
mP(a){var s=A.kU(a)
return A.bJ(s==null?A.ae(a):s)},
mJ(a){var s
if(a instanceof A.aR)return A.tz(a.$r,a.cg())
s=a instanceof A.aA?A.kU(a):null
if(s!=null)return s
if(t.dm.b(a))return J.pM(a).a
if(Array.isArray(a))return A.X(a)
return A.ae(a)},
bJ(a){var s=a.r
return s==null?a.r=new A.fX(a):s},
tz(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.eD(v.typeUniverse,A.mJ(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.oi(v.typeUniverse,s,A.mJ(q[r]))}return A.eD(v.typeUniverse,s,a)},
bb(a){return A.bJ(A.j8(v.typeUniverse,a,!1))},
rz(a){var s=this
s.b=A.tc(s)
return s.b(a)},
tc(a){var s,r,q,p,o
if(a===t.K)return A.rL
if(A.cL(a))return A.rQ
s=a.w
if(s===6)return A.ru
if(s===1)return A.oA
if(s===7)return A.rG
r=A.tb(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cL)){a.f="$i"+q
if(q==="l")return A.rJ
if(a===t.m)return A.rI
return A.rP}}else if(s===10){p=A.tv(a.x,a.y)
o=p==null?A.oA:p
return o==null?A.eG(o):o}return A.rs},
tb(a){if(a.w===8){if(a===t.S)return A.cJ
if(a===t.V||a===t.q)return A.rK
if(a===t.N)return A.rO
if(a===t.y)return A.k8}return null},
ry(a){var s=this,r=A.rr
if(A.cL(s))r=A.r8
else if(s===t.K)r=A.eG
else if(A.dl(s)){r=A.rt
if(s===t.I)r=A.r6
else if(s===t.dk)r=A.eH
else if(s===t.a7)r=A.om
else if(s===t.n)r=A.mA
else if(s===t.cD)r=A.on
else if(s===t.bX)r=A.r7}else if(s===t.S)r=A.j
else if(s===t.N)r=A.as
else if(s===t.y)r=A.mz
else if(s===t.q)r=A.aH
else if(s===t.V)r=A.a2
else if(s===t.m)r=A.de
s.a=r
return s.a(a)},
rs(a){var s=this
if(a==null)return A.dl(s)
return A.p5(v.typeUniverse,A.tM(a,s),s)},
ru(a){if(a==null)return!0
return this.x.b(a)},
rP(a){var s,r=this
if(a==null)return A.dl(r)
s=r.f
if(a instanceof A.k)return!!a[s]
return!!J.c6(a)[s]},
rJ(a){var s,r=this
if(a==null)return A.dl(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.k)return!!a[s]
return!!J.c6(a)[s]},
rI(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.k)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
oz(a){if(typeof a=="object"){if(a instanceof A.k)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
rr(a){var s=this
if(a==null){if(A.dl(s))return a}else if(s.b(a))return a
throw A.a5(A.os(a,s),new Error())},
rt(a){var s=this
if(a==null||s.b(a))return a
throw A.a5(A.os(a,s),new Error())},
os(a,b){return new A.dd("TypeError: "+A.o6(a,A.aC(b,null)))},
oR(a,b,c,d){if(A.p5(v.typeUniverse,a,b))return a
throw A.a5(A.qU("The type argument '"+A.aC(a,null)+"' is not a subtype of the type variable bound '"+A.aC(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
o6(a,b){return A.hp(a)+": type '"+A.aC(A.mJ(a),null)+"' is not a subtype of type '"+b+"'"},
qU(a){return new A.dd("TypeError: "+a)},
b0(a,b){return new A.dd("TypeError: "+A.o6(a,b))},
rG(a){var s=this
return s.x.b(a)||A.ms(v.typeUniverse,s).b(a)},
rL(a){return a!=null},
eG(a){if(a!=null)return a
throw A.a5(A.b0(a,"Object"),new Error())},
rQ(a){return!0},
r8(a){return a},
oA(a){return!1},
k8(a){return!0===a||!1===a},
mz(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a5(A.b0(a,"bool"),new Error())},
om(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a5(A.b0(a,"bool?"),new Error())},
a2(a){if(typeof a=="number")return a
throw A.a5(A.b0(a,"double"),new Error())},
on(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a5(A.b0(a,"double?"),new Error())},
cJ(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a5(A.b0(a,"int"),new Error())},
r6(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a5(A.b0(a,"int?"),new Error())},
rK(a){return typeof a=="number"},
aH(a){if(typeof a=="number")return a
throw A.a5(A.b0(a,"num"),new Error())},
mA(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a5(A.b0(a,"num?"),new Error())},
rO(a){return typeof a=="string"},
as(a){if(typeof a=="string")return a
throw A.a5(A.b0(a,"String"),new Error())},
eH(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a5(A.b0(a,"String?"),new Error())},
de(a){if(A.oz(a))return a
throw A.a5(A.b0(a,"JSObject"),new Error())},
r7(a){if(a==null)return a
if(A.oz(a))return a
throw A.a5(A.b0(a,"JSObject?"),new Error())},
oJ(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aC(a[q],b)
return s},
t1(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.oJ(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aC(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ov(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.b([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.c.u(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aC(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aC(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aC(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aC(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aC(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aC(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aC(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aC(a.x,b)+">"
if(l===8){p=A.ti(a.x)
o=a.y
return o.length>0?p+("<"+A.oJ(o,b)+">"):p}if(l===10)return A.t1(a,b)
if(l===11)return A.ov(a,b,null)
if(l===12)return A.ov(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
ti(a){var s=A.pf(a)
if(s!=null)return s
return"minified:"+a},
r2(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
r1(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.j8(a,b,!1)
else if(typeof m=="number"){s=m
r=A.eC(a,5,"#")
q=A.ja(s)
for(p=0;p<s;++p)q[p]=r
o=A.eB(a,b,q)
n[b]=o
return o}else return m},
r0(a,b){return A.oj(a.tR,b)},
r_(a,b){return A.oj(a.eT,b)},
j8(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.oh(a,null,b,!1)
r.set(b,s)
return s},
eD(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.oh(a,b,c,!0)
q.set(c,r)
return r},
oi(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.mx(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
oh(a,b,c,d){return A.qO(A.qI(a,b,c,d))},
c3(a,b){b.a=A.ry
b.b=A.rz
return b},
eC(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b6(null,null)
s.w=b
s.as=c
r=A.c3(a,s)
a.eC.set(c,r)
return r},
of(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.qY(a,b,r,c)
a.eC.set(r,s)
return s},
qY(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cL(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.dl(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.b6(null,null)
q.w=6
q.x=b
q.as=c
return A.c3(a,q)},
oe(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.qW(a,b,r,c)
a.eC.set(r,s)
return s},
qW(a,b,c,d){var s,r
if(d){s=b.w
if(A.cL(b)||b===t.K)return b
else if(s===1)return A.eB(a,"cc",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.b6(null,null)
r.w=7
r.x=b
r.as=c
return A.c3(a,r)},
qZ(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b6(null,null)
s.w=13
s.x=b
s.as=q
r=A.c3(a,s)
a.eC.set(q,r)
return r},
eA(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
qV(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
eB(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.eA(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b6(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.c3(a,r)
a.eC.set(p,q)
return q},
mx(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.eA(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b6(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.c3(a,o)
a.eC.set(q,n)
return n},
og(a,b,c){var s,r,q="+"+(b+"("+A.eA(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b6(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.c3(a,s)
a.eC.set(q,r)
return r},
od(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.eA(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.eA(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.qV(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b6(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.c3(a,p)
a.eC.set(r,o)
return o},
my(a,b,c,d){var s,r=b.as+("<"+A.eA(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.qX(a,b,c,r,d)
a.eC.set(r,s)
return s},
qX(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.ja(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.c4(a,b,r,0)
m=A.dg(a,c,r,0)
return A.my(a,n,m,c!==m)}}l=new A.b6(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.c3(a,l)},
qI(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
qO(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.qK(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.o9(a,r,l,k,!1)
else if(q===46)r=A.o9(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cF(a.u,a.e,k.pop()))
break
case 94:k.push(A.qZ(a.u,k.pop()))
break
case 35:k.push(A.eC(a.u,5,"#"))
break
case 64:k.push(A.eC(a.u,2,"@"))
break
case 126:k.push(A.eC(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.qM(a,k)
break
case 38:A.qL(a,k)
break
case 63:p=a.u
k.push(A.of(p,A.cF(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.oe(p,A.cF(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.qJ(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.oa(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.qP(a.u,a.e,o)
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
return A.cF(a.u,a.e,m)},
qK(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
o9(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.r2(s,o.x)[p]
if(n==null)A.t('No "'+p+'" in "'+A.qx(o)+'"')
d.push(A.eD(s,o,n))}else d.push(p)
return m},
qM(a,b){var s,r=a.u,q=A.o8(a,b),p=b.pop()
if(typeof p=="string")b.push(A.eB(r,p,q))
else{s=A.cF(r,a.e,p)
switch(s.w){case 11:b.push(A.my(r,s,q,a.n))
break
default:b.push(A.mx(r,s,q))
break}}},
qJ(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.o8(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cF(p,a.e,o)
q=new A.fL()
q.a=s
q.b=n
q.c=m
b.push(A.od(p,r,q))
return
case-4:b.push(A.og(p,b.pop(),s))
return
default:throw A.e(A.eQ("Unexpected state under `()`: "+A.I(o)))}},
qL(a,b){var s=b.pop()
if(0===s){b.push(A.eC(a.u,1,"0&"))
return}if(1===s){b.push(A.eC(a.u,4,"1&"))
return}throw A.e(A.eQ("Unexpected extended operation "+A.I(s)))},
o8(a,b){var s=b.splice(a.p)
A.oa(a.u,a.e,s)
a.p=b.pop()
return s},
cF(a,b,c){if(typeof c=="string")return A.eB(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.qN(a,b,c)}else return c},
oa(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cF(a,b,c[s])},
qP(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cF(a,b,c[s])},
qN(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.eQ("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.eQ("Bad index "+c+" for "+b.q(0)))},
p5(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ab(a,b,null,c,null)
r.set(c,s)}return s},
ab(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cL(d))return!0
s=b.w
if(s===4)return!0
if(A.cL(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ab(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.ab(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ab(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ab(a,b.x,c,d,e))return!1
return A.ab(a,A.ms(a,b),c,d,e)}if(s===6)return A.ab(a,p,c,d,e)&&A.ab(a,b.x,c,d,e)
if(q===7){if(A.ab(a,b,c,d.x,e))return!0
return A.ab(a,b,c,A.ms(a,d),e)}if(q===6)return A.ab(a,b,c,p,e)||A.ab(a,b,c,d.x,e)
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
if(!A.ab(a,j,c,i,e)||!A.ab(a,i,e,j,c))return!1}return A.oy(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.oy(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.rH(a,b,c,d,e)}if(o&&q===10)return A.rM(a,b,c,d,e)
return!1},
oy(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ab(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ab(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ab(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ab(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ab(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
rH(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.eD(a,b,r[o])
return A.ol(a,p,null,c,d.y,e)}return A.ol(a,b.y,null,c,d.y,e)},
ol(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ab(a,b[s],d,e[s],f))return!1
return!0},
rM(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ab(a,r[s],c,q[s],e))return!1
return!0},
dl(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.cL(a))if(s!==6)r=s===7&&A.dl(a.x)
return r},
cL(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
oj(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
ja(a){return a>0?new Array(a):v.typeUniverse.sEA},
b6:function b6(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fL:function fL(){this.c=this.b=this.a=null},
fX:function fX(a){this.a=a},
fK:function fK(){},
dd:function dd(a){this.a=a},
qC(){var s,r,q
if(self.scheduleImmediate!=null)return A.to()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.di(new A.iz(s),1)).observe(r,{childList:true})
return new A.iy(s,r,q)}else if(self.setImmediate!=null)return A.tp()
return A.tq()},
qD(a){self.scheduleImmediate(A.di(new A.iA(t.M.a(a)),0))},
qE(a){self.setImmediate(A.di(new A.iB(t.M.a(a)),0))},
qF(a){t.M.a(a)
A.qT(0,a)},
qT(a,b){var s=new A.j6()
s.ef(a,b)
return s},
rW(a){return new A.fH(new A.ad($.a4,a.i("ad<0>")),a.i("fH<0>"))},
rc(a,b){a.$2(0,null)
b.b=!0
return b.a},
r9(a,b){A.rd(a,b)},
rb(a,b){b.cz(a)},
ra(a,b){b.cA(A.bk(a),A.dk(a))},
rd(a,b){var s,r,q=new A.jA(b),p=new A.jB(b)
if(a instanceof A.ad)a.dr(q,p,t.z)
else{s=t.z
if(a instanceof A.ad)a.dW(q,p,s)
else{r=new A.ad($.a4,t.c)
r.a=8
r.c=a
r.dr(q,p,s)}}},
tm(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.a4
return r.di(r,t.as.a(new A.kO(s)),t.H,t.S,t.z)},
oc(a,b,c){return 0},
he(a){var s
if(t.Q.b(a)){s=a.gba()
if(s!=null)return s}return B.W},
rB(a,b){var s=$.a4
if(s===B.I)return null
s.eC(s,a,b)
return null},
rC(a,b){if($.a4!==B.I)A.rB(a,b)
if(b==null)if(t.Q.b(a)){b=a.gba()
if(b==null){A.nX(a,B.W)
b=B.W}}else b=B.W
else if(t.Q.b(a))A.nX(a,b)
return new A.aU(a,b)},
mt(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.qy()
b.c9(new A.aU(new A.b2(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.dg(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.bC()
b.bz(n.a)
A.d8(b,p)
return}b.a^=2
o=b.b
o.bi(o,new A.iI(n,b))},
d8(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.da(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.d8(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.a4
if(h!==i)$.a4=i
else h=null
d=d.c
if((d&15)===8)new A.iM(q,e,n).$0()
else if(o){if((d&1)!==0)new A.iL(q,j).$0()}else if((d&2)!==0)new A.iK(e,q).$0()
if(h!=null)$.a4=h
d=q.c
if(d instanceof A.ad){p=q.a.$ti
p=p.i("cc<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bD(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.mt(d,g,!0)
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
t2(a,b){var s=t.B
if(s.b(a))return b.di(b,s.a(a),t.z,t.K,t.l)
s=t.A
if(s.b(a))return b.dj(b,s.a(a),t.z,t.K)
throw A.e(A.cN(a,"onError",u.c))},
rY(){var s,r
for(s=$.df;s!=null;s=$.df){$.eK=null
r=s.b
$.df=r
if(r==null)$.eJ=null
s.a.$0()}},
te(){$.mE=!0
try{A.rY()}finally{$.eK=null
$.mE=!1
if($.df!=null)$.mY().$1(A.oQ())}},
oK(a){var s=new A.fI(a),r=$.eJ
if(r==null){$.df=$.eJ=s
if(!$.mE)$.mY().$1(A.oQ())}else $.eJ=r.b=s},
t8(a){var s,r,q,p=$.df
if(p==null){A.oK(a)
$.eK=$.eJ
return}s=new A.fI(a)
r=$.eK
if(r==null){s.b=p
$.df=$.eK=s}else{q=r.b
s.b=q
$.eK=r.b=s
if(q==null)$.eJ=s}},
ue(a,b){A.kT(a,"stream",t.K)
return new A.fT(b.i("fT<0>"))},
t5(a,b){A.t8(new A.kq(a,b))},
t6(a,b){if(B.I!==a)b=a.fa(b,t.H)
A.oK(b)},
iz:function iz(a){this.a=a},
iy:function iy(a,b,c){this.a=a
this.b=b
this.c=c},
iA:function iA(a){this.a=a},
iB:function iB(a){this.a=a},
j6:function j6(){},
j7:function j7(a,b){this.a=a
this.b=b},
fH:function fH(a,b){this.a=a
this.b=!1
this.$ti=b},
jA:function jA(a){this.a=a},
jB:function jB(a){this.a=a},
kO:function kO(a){this.a=a},
cI:function cI(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
c2:function c2(a,b){this.a=a
this.$ti=b},
aU:function aU(a,b){this.a=a
this.b=b},
fJ:function fJ(){},
ek:function ek(a,b){this.a=a
this.$ti=b},
cB:function cB(a,b,c,d,e){var _=this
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
fI:function fI(a){this.a=a
this.b=null},
fT:function fT(a){this.$ti=a},
ii:function ii(){},
ij:function ij(a,b,c){this.a=a
this.b=b
this.c=c},
kq:function kq(a,b){this.a=a
this.b=b},
o7(a,b){var s=a[b]
return s===a?null:s},
mv(a,b,c){if(c==null)a[b]=a
else a[b]=c},
mu(){var s=Object.create(null)
A.mv(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
hG(a,b){return new A.aW(a.i("@<0>").H(b).i("aW<1,2>"))},
an(a,b,c){return b.i("@<0>").H(c).i("mo<1,2>").a(A.p_(a,new A.aW(b.i("@<0>").H(c).i("aW<1,2>"))))},
D(a,b){return new A.aW(a.i("@<0>").H(b).i("aW<1,2>"))},
nt(a){return new A.b_(a.i("b_<0>"))},
aO(a){return new A.b_(a.i("b_<0>"))},
nu(a,b){return b.i("ns<0>").a(A.tB(a,new A.b_(b.i("b_<0>"))))},
mw(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
ep(a,b,c){var s=new A.cE(a,b,c.i("cE<0>"))
s.c=a.e
return s},
q6(a,b){var s=J.M(a.a)
if(new A.bE(s,a.b,a.$ti.i("bE<1>")).l())return s.gn()
return null},
dZ(a,b,c){var s=A.hG(b,c)
s.O(0,a)
return s},
nv(a,b){var s,r,q=A.nt(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.Z)(a),++r)q.u(0,b.a(a[r]))
return q},
ch(a,b){var s=A.nt(b)
s.O(0,a)
return s},
mp(a){var s,r
if(A.mR(a))return"{...}"
s=new A.by("")
try{r={}
B.c.u($.aS,a)
s.a+="{"
r.a=!0
a.a_(0,new A.hJ(r,s))
s.a+="}"}finally{if(0>=$.aS.length)return A.a($.aS,-1)
$.aS.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
qg(a,b,c){var s,r,q,p,o,n=b.a,m=new A.J(n,n.r,n.e,b.$ti.i("J<1>"))
n=A.X(c)
s=new J.c9(c,c.length,n.i("c9<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.aD("Iterables do not have same length.",null))},
d9:function d9(){},
iQ:function iQ(a){this.a=a},
iP:function iP(a){this.a=a},
da:function da(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
cC:function cC(a,b){this.a=a
this.$ti=b},
eo:function eo(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b_:function b_(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fM:function fM(a){this.a=a
this.c=this.b=null},
cE:function cE(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
z:function z(){},
E:function E(){},
hH:function hH(a){this.a=a},
hI:function hI(a){this.a=a},
hJ:function hJ(a,b){this.a=a
this.b=b},
eq:function eq(a,b){this.a=a
this.$ti=b},
er:function er(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
bw:function bw(){},
ey:function ey(){},
fZ:function fZ(){},
fY:function fY(){},
eR:function eR(){},
du:function du(){},
a7:function a7(){},
eY:function eY(){},
hv:function hv(){},
f3:function f3(){},
fj:function fj(){},
fl:function fl(){},
fk:function fk(a){this.a=a},
fE:function fE(){},
j9:function j9(a){this.b=0
this.c=a},
b1(a,b){var s=A.fs(a,b)
if(s!=null)return s
throw A.e(A.ht(a,null,null))},
ty(a){var s=A.nV(a)
if(s!=null)return s
throw A.e(A.ht("Invalid double",a,null))},
q1(a,b){a=A.a5(a,new Error())
if(a==null)a=A.eG(a)
a.stack=b.q(0)
throw a},
e_(a,b,c,d){var s,r=c?J.hB(a,d):J.nn(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
qe(a,b,c){var s,r,q=A.b([],c.i("H<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.Z)(a),++r)B.c.u(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
qf(a,b,c){var s
if(b)s=A.m(a,c)
else{s=A.m(a,c)
s.$flags=1
s=s}return s},
m(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("H<0>"))
s=A.b([],b.i("H<0>"))
for(r=J.M(a);r.l();)B.c.u(s,r.gn())
return s},
eh(a,b,c){var s,r
A.ar(b,"start")
s=c!=null
if(s){r=c-b
if(r<0)throw A.e(A.af(c,b,null,"end",null))
if(r===0)return""}if(t.bm.b(a))return A.qA(a,b,c)
if(s)a=A.d5(a,0,A.kT(c,"count",t.S),A.ae(a).i("z.E"))
if(b>0)a=J.cM(a,b)
s=A.m(a,t.S)
return A.qr(s)},
qA(a,b,c){var s=a.length
if(b>=s)return""
return A.qt(a,b,c==null||c>s?s:c)},
ay(a){return new A.cW(a,A.np(a,!1,!0,!1,!1,""))},
o2(a,b,c){var s=J.M(b)
if(!s.l())return a
if(c.length===0){do a+=A.I(s.gn())
while(s.l())}else{a+=A.I(s.gn())
while(s.l())a=a+c+A.I(s.gn())}return a},
qy(){return A.dk(new Error())},
ni(a,b){var s="microsecond"
if(b>999)throw A.e(A.af(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.af(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.cN(b,s,"Time including microseconds is outside valid range"))
return a},
pZ(a,b,c,d,e,f){var s=A.nY(a,b,c,d,e,f,0,0,!1)
return new A.aK(s==null?new A.eX(a,b,c,d,e,f,0,0).$0():s,0,!1)},
q_(a,b,c,d,e,f){var s=A.nY(a,b,c,d,e,f,0,0,!0)
return new A.aK(s==null?new A.eX(a,b,c,d,e,f,0,0).$0():s,0,!0)},
nh(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
q0(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
hn(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bn(a){if(a>=10)return""+a
return"0"+a},
hp(a){if(typeof a=="number"||A.k8(a)||a==null)return J.bK(a)
if(typeof a=="string")return JSON.stringify(a)
return A.nW(a)},
q2(a,b){A.kT(a,"error",t.K)
A.kT(b,"stackTrace",t.l)
A.q1(a,b)},
eQ(a){return new A.eP(a)},
aD(a,b){return new A.b2(!1,null,b,a)},
cN(a,b,c){return new A.b2(!0,a,b,c)},
dq(a,b,c){return a},
qv(a){var s=null
return new A.d4(s,s,!1,s,s,a)},
i1(a,b){return new A.d4(null,null,!0,a,b,"Value not in range")},
af(a,b,c,d,e){return new A.d4(b,c,!0,a,d,"Invalid value")},
bX(a,b,c){if(0>a||a>c)throw A.e(A.af(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.af(b,a,c,"end",null))
return b}return c},
ar(a,b){if(a<0)throw A.e(A.af(a,0,null,b,null))
return a},
fc(a,b,c,d,e){return new A.fb(b,!0,a,e,"Index out of range")},
aZ(a){return new A.ei(a)},
o4(a){return new A.fC(a)},
T(a){return new A.cA(a)},
a0(a){return new A.eV(a)},
ht(a,b,c){return new A.hs(a,b,c)},
dU(a,b){if(a<=0)return new A.bo(b.i("bo<0>"))
if(!b.i("0(c)").b(A.oS()))throw A.e(A.aD("Generator must be supplied or element type must allow integers","generator"))
return new A.en(a,A.oS(),b.i("en<0>"))},
q7(a,b,c){var s,r
if(A.mR(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.c.u($.aS,a)
try{A.rR(a,s)}finally{if(0>=$.aS.length)return A.a($.aS,-1)
$.aS.pop()}r=A.o2(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ml(a,b,c){var s,r
if(A.mR(a))return b+"..."+c
s=new A.by(b)
B.c.u($.aS,a)
try{r=s
r.a=A.o2(r.a,a,", ")}finally{if(0>=$.aS.length)return A.a($.aS,-1)
$.aS.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
qG(a){return A.j(a)},
rR(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.I(l.gn())
B.c.u(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.c.u(b,A.I(p))
return}r=A.I(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.c.u(b,"...")
return}}q=A.I(p)
r=A.I(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.c.u(b,m)
B.c.u(b,q)
B.c.u(b,r)},
nw(a,b,c,d,e){return new A.bc(a,b.i("@<0>").H(c).H(d).H(e).i("bc<1,2,3,4>"))},
hN(a,b,c,d){var s
if(B.z===c){s=J.aJ(a)
b=J.aJ(b)
return A.i8(A.bA(A.bA($.h7(),s),b))}if(B.z===d){s=J.aJ(a)
b=J.aJ(b)
c=J.aJ(c)
return A.i8(A.bA(A.bA(A.bA($.h7(),s),b),c))}s=J.aJ(a)
b=J.aJ(b)
c=J.aJ(c)
d=J.aJ(d)
d=A.i8(A.bA(A.bA(A.bA(A.bA($.h7(),s),b),c),d))
return d},
u(a){var s,r,q=$.h7()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.Z)(a),++r)q=A.bA(q,J.aJ(a[r]))
return A.i8(q)},
rk(a,b){return 65536+((a&1023)<<10)+(b&1023)},
eX:function eX(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aK:function aK(a,b,c){this.a=a
this.b=b
this.c=c},
iD:function iD(){},
a_:function a_(){},
eP:function eP(a){this.a=a},
bB:function bB(){},
b2:function b2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d4:function d4(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
fb:function fb(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ei:function ei(a){this.a=a},
fC:function fC(a){this.a=a},
cA:function cA(a){this.a=a},
eV:function eV(a){this.a=a},
fm:function fm(){},
eg:function eg(){},
iE:function iE(a){this.a=a},
hs:function hs(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
en:function en(a,b,c){this.a=a
this.b=b
this.$ti=c},
R:function R(a,b,c){this.a=a
this.b=b
this.$ti=c},
a8:function a8(){},
k:function k(){},
fW:function fW(){},
i7:function i7(){this.b=this.a=0},
cz:function cz(a){this.a=a},
fv:function fv(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
by:function by(a){this.a=a},
hL:function hL(a){this.a=a},
re(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
rf(a,b,c,d,e){t.Z.a(a)
A.j(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
rg(a,b,c,d,e,f){t.Z.a(a)
A.j(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
oF(a){return a==null||A.k8(a)||typeof a=="number"||typeof a=="string"||t.cu.b(a)||t.p.b(a)||t.go.b(a)||t.eJ.b(a)||t.h7.b(a)||t.an.b(a)||t.bv.b(a)||t.h4.b(a)||t.gN.b(a)||t.dI.b(a)||t.fd.b(a)},
mS(a){if(A.oF(a))return a
return new A.lJ(new A.da(t.hg)).$1(a)},
pa(a,b){var s=new A.ad($.a4,b.i("ad<0>")),r=new A.ek(s,b.i("ek<0>"))
a.then(A.di(new A.lT(r,b),1),A.di(new A.lU(r),1))
return s},
oE(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
oU(a){if(A.oE(a))return a
return new A.l2(new A.da(t.hg)).$1(a)},
lJ:function lJ(a){this.a=a},
lT:function lT(a,b){this.a=a
this.b=b},
lU:function lU(a){this.a=a},
l2:function l2(a){this.a=a},
p6(a,b,c){A.oR(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
iS:function iS(a){this.a=a},
az(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bX(b,c,B.a.cU(a.byteLength,s))
return J.eO(B.f.gI(a),a.byteOffset+b*s,(c-b)*s)},
qB(a,b,c){return J.mg(a,b,c)},
eZ:function eZ(){},
rw(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.eh(l,0,null)},
aL:function aL(a){this.a=a},
dI:function dI(){this.a=null},
cd:function cd(){},
f2:function f2(){},
fN:function fN(){},
fP:function fP(){},
fO:function fO(a,b,c,d,e,f,g,h){var _=this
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
fQ:function fQ(){},
fR:function fR(){},
fS:function fS(){},
fx:function fx(a,b,c,d,e,f,g,h,i){var _=this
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
fy:function fy(a,b,c,d,e,f,g,h,i){var _=this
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
W:function W(a){this.a=-1
this.b=a},
bd:function bd(a,b){this.a=a
this.b=b},
dv:function dv(a){this.a=a},
dw:function dw(a){this.a=a},
dx:function dx(a){this.a=a},
dy:function dy(a){this.a=a},
dz:function dz(a){this.a=a},
dA:function dA(a){this.a=a},
dB:function dB(a,b){this.a=a
this.b=b},
dC:function dC(a){this.a=a},
dD:function dD(a,b){this.a=a
this.b=b},
dE:function dE(a){this.a=a},
dF:function dF(a,b){this.a=a
this.b=b},
dG:function dG(a){this.a=a},
dH:function dH(a){this.a=a},
eW:function eW(a){this.a=a},
dj(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.bB.h(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.a.v(A.j(a),1)
case 7:return a*10922+B.a.v(A.j(a),1)
case 8:return a*715827882+B.a.v(A.j(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.v(A.j(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.a.v(A.j(a),1)
case 7:return a*2184+B.a.v(A.j(a),1)
case 8:return a*143165576+B.a.v(A.j(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.v(A.j(a),6)
case 2:return B.a.v(A.j(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.a.v(A.j(a),1)
case 7:return a*128+B.a.v(A.j(a),1)
case 8:return a*8421504+B.a.v(A.j(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.v(A.j(a),14)
case 2:return B.a.v(A.j(a),12)
case 3:return B.a.v(A.j(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.a.v(A.j(a),9)
case 7:return B.a.v(A.j(a),1)
case 8:return a*32768+B.a.v(A.j(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.v(A.j(a),30)
case 2:return B.a.v(A.j(a),28)
case 3:return B.a.v(A.j(a),24)
case 4:return B.a.v(A.j(a),16)
case 5:return a
case 6:return B.a.v(A.j(a),25)
case 7:return B.a.v(A.j(a),17)
case 8:return B.a.v(A.j(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.v(A.j(a),5)
case 2:return a<=0?0:B.a.v(A.j(a),3)
case 3:return a<=0?0:a*2+B.a.v(A.j(a),6)
case 4:return a<=0?0:a*516+B.a.v(A.j(a),5)
case 5:return a<=0?0:a*33818640+B.a.v(A.j(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.a.v(A.j(a),6)
case 8:return a<0?a*16777216:a*16909320+B.a.v(A.j(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.v(A.j(a),13)
case 2:return a<=0?0:B.a.v(A.j(a),11)
case 3:return a<=0?0:B.a.v(A.j(a),7)
case 4:return a<=0?0:a*2+B.a.v(A.j(a),14)
case 5:return a<=0?0:a*131076+B.a.v(A.j(a),13)
case 6:return B.a.v(A.j(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.a.v(A.j(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.v(A.j(a),29)
case 2:return a<=0?0:B.a.v(A.j(a),27)
case 3:return a<=0?0:B.a.v(A.j(a),23)
case 4:return a<=0?0:B.a.v(A.j(a),15)
case 5:return a<=0?0:a*2+B.a.v(A.j(a),30)
case 6:return B.a.v(A.j(a),24)
case 7:return B.a.v(A.j(a),16)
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
av:function av(a,b){this.a=a
this.b=b},
f0:function f0(a){this.b=null
this.a=a},
h(a,b,c){return new A.f1(a,b)},
f1:function f1(a,b){this.a=a
this.b=b},
bs:function bs(a){this.a=a},
bO:function bO(a,b){this.a=a
this.b=b},
nk(a){var s=new Uint32Array(1)
s[0]=a
return new A.bP(s)},
bQ:function bQ(a,b){this.a=a
this.b=b},
cT:function cT(){},
bP:function bP(a){this.a=a},
ho:function ho(){},
qc(a,b){return a>0?a:a+B.a.ae(1,b)-1},
fh:function fh(a,b){this.a=a
this.b=b},
hD:function hD(a,b,c,d,e,f,g){var _=this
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
dN:function dN(){var _=this
_.e=_.c=_.a=null
_.x=$},
aw:function aw(){},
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
f6:function f6(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f7:function f7(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f8:function f8(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f9:function f9(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dO:function dO(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
dP:function dP(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
dQ:function dQ(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
fa:function fa(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dR:function dR(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
dS:function dS(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
nB(a){return new A.cn(-1,0,-a.c,a)},
cn:function cn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nC(a){return new A.co(-1,0,-a.c,a)},
co:function co(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nD(a){return new A.cp(-1,0,-a.c,a)},
cp:function cp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nE(a){return new A.cq(-1,0,-a.c,a)},
cq:function cq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nF(a){return new A.cr(-1,0,-a.c,a)},
cr:function cr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nG(a){return new A.cs(-1,0,-a.c,a)},
cs:function cs(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nH(a){return new A.ct(-1,0,0,-1,0,a)},
ct:function ct(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nI(a){return new A.cu(-1,0,-a.c,a)},
cu:function cu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nJ(a){return new A.cv(-1,0,0,-2,0,a)},
cv:function cv(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nK(a){return new A.cw(-1,0,-a.c,a)},
cw:function cw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nL(a){return new A.cx(-1,0,0,-(a.c<<2>>>0),a)},
cx:function cx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nM(a){return new A.cy(-1,0,-a.c,a)},
cy:function cy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d3:function d3(){},
nl(a){return new A.hw(a)},
hw:function hw(a){this.a=a},
nz(a){return new A.hR(a,new Uint8Array(8192))},
hR:function hR(a,b){this.a=0
this.b=a
this.c=b},
B:function B(a,b){this.a=a
this.b=b},
bL(a,b){var s,r,q,p,o=a.length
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
mj(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.cN(l,"key length",null))
s=new A.ha()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.bL(a,o*4)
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
na(a){return(a<<1^B.a.v(a,7)*283)&255},
pO(a,b){return(B.a.bj(a,b)|B.a.ae(a,32-b))>>>0},
dp:function dp(a){this.a=a},
hd:function hd(a){this.a=a},
ha:function ha(){},
hc:function hc(){},
pX(a){var s=B.a.v(a,16),r=B.a.v(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.b.an(s)<<16|B.b.an(r*0.3)<<8|B.b.an(q*0.3))>>>0},
hh(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.b.aB((B.a.v(a,B.bp[s])&255)/255,3))
return B.c.b5(r," ")},
eU:function eU(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
hl:function hl(){},
hk:function hk(){},
hi:function hi(a){this.a=a},
hj:function hj(a){this.a=a},
tT(a,b){return A.aa(A.ap(a,b),new A.lW(a),t.aS)},
tr(a,b,c,d,e){return A.aa(A.ap(a,b),new A.kR(c,e,d),t.p)},
oG(a){var s,r,q,p,o,n,m,l,k=A.b([],t.bN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.fs(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.cJ(n)
if(m){o=n==null?A.j(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.cJ(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.N(o,l==null?A.j(l):l)
break A}k=A.t(B.Y)}return k},
h0(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.A(r,0))return!1
try{d.$1(new A.b7(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(r)],s),t.n)}return!0},
t_(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.bu
s=A.bj(a,b)
r=t.G
q=A.D(h,r)
p=A.D(h,h)
for(o=0;o<g;++o)A.h0(a,b,o,new A.kg(p,o,q,c,s))
for(n=q.$ti,m=new A.aN(q,n.i("aN<1,2>")).gp(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.nu([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.A(i)&&j.u(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.m(new A.am(q,n.i("am<2>")),r)
return h},
ri(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.o5()
a.X(b,new A.jF(r,a.a,s),t.P)
if(B.c.ab(r.c,new A.jG())){r=s.b
if(r===s)A.t(new A.bS("Local '' has not been initialized."))
A.rp(a,b,r)}},
t3(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.eK)
for(s=0;s<l;++s)k.push(A.aO(m))
for(s=0;s<l;++s)A.h0(a,b,s,new A.kl(k,s))
r=A.ch(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].ab(0,r.gbl(r)))r.u(0,s)}}while(r.a>q)
k=A.m(r,A.f(r).c)
B.c.bw(k,new A.km())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.Z)(k),++p){o=k[p]
A.h0(a,b,o,new A.kn())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.aW)}},
r3(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.as(c4)
c4=c8.h(0,"color")
c4.toString
r=B.b.t(A.aH(c4))
q=A.mG(c8.h(0,"rect"))
c4=t.w
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.M(a2.a(a1))
while(a1.l())a0.push(A.mG(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.M(a2.a(a0))
while(a0.l()){a3=A.mG(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.aH(c4)
a4=A.mA(c8.h(0,"changedAt"))
m=A.oO(a4==null?new A.aK(Date.now(),0,!1):new A.aK(A.ni(B.b.t(a4),0),0,!1))
switch(s){case"note":c4=A.ox(q)
break
case"drawing":if(J.ah(o)!==0){c4=n
if(typeof c4!=="number")return c4.e2()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.ah(p)!==0&&J.pK(p,A.ts())
break}if(!c4)throw A.e(B.b3)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.a5.ga0().fm(0,new A.jt(s),new A.ju())],c4),a0)
if(J.A(l,0))throw A.e(B.q)
try{k=new A.b7(c5,c6,l)
if(J.A(s,"note")){a1=J.U(q,0)
a2=J.U(q,1)
a3=c7.b0(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.eU(new A.bg(a5,a6,a5,a6,0),new A.by(""),B.aF)}else a7=new A.eU(c7,new A.by(""),B.aF)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.fg(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.fh(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.Z)(h),++a8){i=h[a8]
if(A.cm(c5,J.bl(B.x.gI(new Float32Array(A.F(A.oM(c7,i))))),new A.jv(c5,l,i),a0)===0)A.t(B.q)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.j(l),0,0,A.a2(n)],c4),a0)===0)A.t(B.q)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.A(s,c3)){a1=J.A(s,"underline")?0.92:0.56
j.ff(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.Z)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.ah(c)===4
if(b0){g=J.U(c,0)
f=J.U(c,1)
e=J.U(c,2)
d=J.U(c,3)}if(!b0){h=A.T("Pattern matching error")
throw A.e(h)}b0=j
b0.bW(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.T()
if(typeof b2!=="number")return A.Q(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.T()
if(typeof b4!=="number")return A.Q(b4)
b0.bW(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.T()
if(typeof b1!=="number")return A.Q(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.T()
if(typeof b7!=="number")return A.Q(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.T()
if(typeof b9!=="number")return A.Q(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.T()
if(typeof c1!=="number")return A.Q(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.cm(c5,J.bl(B.x.gI(new Float32Array(A.F(A.oM(c7,b))))),new A.jw(c5,l),a0)===0)A.t(B.q)}}h=r
if(typeof h!=="number")return h.c3()
h=B.b.v(h,16)
a1=r
if(typeof a1!=="number")return a1.c3()
a1=B.b.v(a1,8)
a2=r
if(typeof a2!=="number")return a2.fS()
if(c5.j("FPDFAnnot_SetColor",A.b([A.j(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.t(B.q)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.fo(c5,A.b([a1,a2,a9,h],t.u),new A.jx(c5,l),a0)===0)A.t(B.q)
h=c8.h(0,"text")
h.toString
A.as(h)
a1=A.ay("\\r\\n|\\n")
h=A.aT(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.an(["Contents",h,"T",A.as(a1),"CreationDate",m,"M",m],a2,a2)
J.n6(a,new A.jy(k))
if(!J.A(s,c3))if(A.mq(c5,A.I(j),new A.jz(c5,l),a0)===0)A.t(B.q)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.j(l)],c4),t.n)}},
mG(a){var s,r,q=A.b([],t.u)
a.toString
s=J.M(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.aH(r)
q.push(isFinite(r)?r:A.t(B.b2))}return q},
ox(a){var s
t.o.a(a)
s=J.L(a)
return s.h(a,2)>0&&s.h(a,3)>0},
oM(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.L(b),r=0;r<s.gk(b);r+=2){q=a.b0(s.h(b,r),s.h(b,r+1))
B.c.O(o,A.b([q.a,q.b],p))}return o},
rp(a,b,c){var s=t.S,r=A.D(s,s)
s=new A.k_(a,b,a.a)
s.$1(new A.jY(c,r))
A.eL(a,b,!1)
s.$1(new A.jZ(r,c))},
oO(a){var s=B.j.aT(a.fP().fO(),0,19),r=A.ay("[-T:]")
return"D:"+A.aT(s,r,"")+"+00'00'"},
oI(a){var s,r,q,p,o,n,m,l,k,j=A.ay("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").cH(a)
if(j==null)return null
s=new A.kf(j)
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
if(k)return A.pZ(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.aa()
s=s.$2(10,0)
if(typeof s!=="number")return A.Q(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.q_(r,q,p,o,n-(k*60+s)*l,m).a},
lW:function lW(a){this.a=a},
lV:function lV(a,b){this.a=a
this.b=b},
kR:function kR(a,b,c){this.a=a
this.b=b
this.c=c},
kS:function kS(a,b){this.a=a
this.b=b},
kQ:function kQ(a){this.a=a},
c1:function c1(a,b,c){this.a=a
this.b=b
this.c=c},
b7:function b7(a,b,c){var _=this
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
kg:function kg(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jF:function jF(a,b,c){this.a=a
this.b=b
this.c=c},
jE:function jE(a,b){this.a=a
this.b=b},
jG:function jG(){},
kl:function kl(a,b){this.a=a
this.b=b},
km:function km(){},
kn:function kn(){},
jt:function jt(a){this.a=a},
ju:function ju(){},
jv:function jv(a,b,c){this.a=a
this.b=b
this.c=c},
jw:function jw(a,b){this.a=a
this.b=b},
jx:function jx(a,b){this.a=a
this.b=b},
jy:function jy(a){this.a=a},
jz:function jz(a,b){this.a=a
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
kf:function kf(a){this.a=a},
tC(a){var s,r,q,p,o,n,m=new A.i7()
$.mX()
s=$.mr.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gfi()<2e5))break
if(!a.bR(n))s.push(n);++n}return s},
rF(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.h2(a,"xref",s)))q=116===r&&A.h2(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.h2(a,"endobj",s))return!0}return!1},
rv(a){var s,r,q,p=new A.k6(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
k6:function k6(a){this.a=a},
tn(a,b,c,d){var s,r,q,p,o,n,m,l
if(c.length===0)throw A.e(B.bf)
q=t.S
s=new A.j4(a,b,A.D(q,t.eI),A.b([],t.df),A.D(t.k,t.R))
try{for(p=c.length,o=t.a,n=0;n<c.length;c.length===p||(0,A.Z)(c),++n){r=c[n]
m=J.U(s,r.a)
l=r.b
if(l<0||l>=m.a.j("FPDF_GetPageCount",A.b([m.b],o),q))A.t(A.f_("There is no page "+(l+1)+"."))}q=d?A.t0(s,c):A.ot(s,c)
return q}finally{s.aY()}},
oo(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.D(a1,t.bS),a3=t.S,a4=A.D(a1,a3)
for(a1=J.M(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.N(q,a4.fR(new A.N(q,p),new A.jI(),new A.jJ()))
n=a2.h(0,o)
if(n==null){n=A.D(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aN(a2,a2.$ti.i("aN<1,2>")).gp(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.ga0(),n=n.gp(n);n.l();)a5.c2(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.ro(j,l.a.ga0()):B.a9
g=new A.jM(l,a5,j,a8,m)
f=A.aO(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.Z)(a6),++d){c=a6[d]
if(c.a===q)f.u(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.jP()
a=new A.jQ(new A.jL(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga0())
continue}a0=A.b([],a1)
b.$2(l.a.ga0(),new A.jK(j,a0,g))
a.$1(a0)}return m},
tk(a,b,c,d,e){var s=a.a,r=new A.kJ(s)
r.$1$3(b,c,new A.kI(c,e,s,r,b,a,d),t.H)},
tl(a,b){return A.aa(A.d0(a.a),new A.kN(a,b),t.L)},
op(a){var s,r,q,p,o=a.ad()
for(s=0,r=0;r<2;++r){q=B.bw[r]
for(p=A.eN(o,q,0);p>=0;p=A.eN(o,q,p+1))++s}return s},
eI(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.hV(q,b,new A.k7(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.ah(b))throw A.e(B.ap)
for(p=A.dT(b,0,n),o=J.M(p.a),n=p.b,p=new A.aj(o,n,A.f(p).i("aj<1>"));p.l();){s=p.c
s=s>=0?new A.N(n+s,o.gn()):A.t(A.ax())
A.t4(a,s.b,c,l+s.a)}},
t4(a,b,c,d){return c.X(d,new A.kp(c,a,b),t.H)},
ro(a,b){var s,r,q,p=A.aO(t.S)
for(s=b.gp(b),r=t.P;s.l();){q=s.gn()
a.X(q,new A.jV(a,p,q),r)}return p},
ou(a,b,c,d){return a.X(b,new A.k5(a,c,d),t.H)},
t0(a,b){return A.aa(A.ap(a.a,B.c.gaw(a.b)),new A.kk(a,b),t.p)},
oH(a,b){var s,r,q,p,o,n,m=a.a,l=A.rU(b),k=A.nv(b,A.X(b).c).cB(l),j=A.m(k,A.f(k).c)
B.c.aS(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.Z)(j),++q){p=j[q]
o=B.c.bn(b,p)
B.c.fI(b,o)
n=p===0?0:B.c.bn(b,p-1)+1
B.c.dQ(b,n,p)
if(o===n)continue
if(A.cm(m,J.bl(B.S.gI(new Int32Array(A.F(A.b([o],s))))),new A.ke(m,a,n),r)===0)throw A.e(B.aU)}return A.nv(j,A.X(j).c)},
rU(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.e_(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.a.a5(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.c.m(h,s,k[r])}if(o===k.length)B.c.u(k,s)
else B.c.m(k,o,s)}l=A.aO(i)
s=k.length===0?-1:B.c.gaJ(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.u(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
ot(a,b){return A.aa(A.d0(a.a),new A.k3(a,b),t.p)},
eb:function eb(a,b,c){this.a=a
this.b=b
this.c=c},
j4:function j4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
j5:function j5(a){this.a=a},
jI:function jI(){},
jJ:function jJ(){},
jL:function jL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jR:function jR(a){this.a=a},
jM:function jM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jN:function jN(a,b){this.a=a
this.b=b},
jO:function jO(a){this.a=a},
jP:function jP(){},
jQ:function jQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jK:function jK(a,b,c){this.a=a
this.b=b
this.c=c},
jH:function jH(a){this.a=a},
kJ:function kJ(a){this.a=a},
kK:function kK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kI:function kI(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
kF:function kF(a){this.a=a},
kG:function kG(a,b,c){this.a=a
this.b=b
this.c=c},
kE:function kE(){},
kH:function kH(a,b,c){this.a=a
this.b=b
this.c=c},
kN:function kN(a,b){this.a=a
this.b=b},
kM:function kM(a,b,c,d){var _=this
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
kp:function kp(a,b,c){this.a=a
this.b=b
this.c=c},
ko:function ko(a){this.a=a},
jV:function jV(a,b,c){this.a=a
this.b=b
this.c=c},
k5:function k5(a,b,c){this.a=a
this.b=b
this.c=c},
k4:function k4(a,b,c){this.a=a
this.b=b
this.c=c},
kk:function kk(a,b){this.a=a
this.b=b},
ki:function ki(){},
kj:function kj(a){this.a=a},
kh:function kh(){},
ke:function ke(a,b,c){this.a=a
this.b=b
this.c=c},
k3:function k3(a,b){this.a=a
this.b=b},
qz(a,b){var s,r=A.b([],t.h0)
for(s=J.M(b);s.l();)r.push(A.nA(s.gn()))
r=J.mh(a,new A.i4(r),t.ac)
r=A.m(r,r.$ti.i("a6.E"))
return r},
mC(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.b6()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.j(i)],l),k)
if(J.A(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.j(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.j(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.bX(g)
if(o===0)A.t(B.L)}r=new A.eE(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.k.A(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.j(s)],l),h)}}q=i
if(typeof q!=="number")return q.T()
i=q+1}},
mK(a,b,c){return a.X(b,new A.kL(a,c),t.H)},
tU(a,b){return A.aa(A.ap(a,b),new A.m0(a),t.aS)},
tA(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.D(t.S,t.W)
for(s=a1.length,r=t.eG,q=0;q<a1.length;a1.length===s||(0,A.Z)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.c.aj(o,new A.l9())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.e(B.bb)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.c.u(o,p)}s=new A.lc(a,b,a0,c)
r=new A.lf(c)
o=new A.li(s,r,c,a1)
n=new A.lg(a,b,r)
d.a=null
l=o.$1$onTop(B.a9)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("V<1>")
j=new A.le(d,n.$2(k,new A.V(c,m)),c)
i=m.i("Y<d.E>")
h=A.m(new A.Y(new A.V(c,m),m.i("x(d.E)").a(j),i),i.i("d.E"))
if(h.length===0)return k
d.a.O(0,s.$1$1(new A.la(r,h),t.dc))
s=A.X(h)
r=s.i("Y<1>")
g=A.ch(new A.Y(h,s.i("x(1)").a(j),r),r.i("d.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.n6(n.$2(e,g),new A.lb(d,c))
return e},
qH(a,b,c){var s=new A.ag(A.b([],t.t))
s.ee(a,b,c)
return s},
r4(a,b,c){var s,r=A.D(t.C,t.S)
try{b.a_(0,new A.jr(r,a,c))}finally{s=r
new A.am(s,A.f(s).i("am<2>")).a_(0,a.a.gfd())}},
rh(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.b9)
s=t.N
r=A.D(s,t.hh)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.Z)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.aO(t.I)
for(n=new A.J(r,r.r,r.e,r.$ti.i("J<1>"));n.l();)q.u(0,A.fs(B.c.gaw(n.d.split(":")),null))
m=A.D(s,t.dJ)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.N(0,j))continue
A.mK(a,j,new A.jD(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.b7)
if(m.a!==0)throw A.e(m.gaC().gaw(0).dH(A.qf(m.ga0(),!0,s)))},
r5(a,b,c,d,e){var s=A.rl(a,b,c,d)
if(s.gbV(s))if(e)A.oT(a,b,a,b,s)
else A.p0(a,b,s)
a.X(b,new A.js(a,c,e,d),t.P)},
rl(a,b,c,d){return a.X(b,new A.jT(a,c,d),t.J)},
ok(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.e(A.T(a2))
s=A.b([],t.au)
r=0
a7=t.a
a8=t.S
g=t.n
f=t.u
e=t.V
for(;;){d=r
c=a9.j("FPDFPage_GetAnnotCount",A.b([b0],a7),a8)
if(typeof d!=="number")return d.b6()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.j(r)],a7),a8)
if(J.A(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],a7),a8)
if(J.A(p,20)!==b3||J.A(p,2)||J.A(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.j(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.mL(a9,q,b1)
d=J.ah(k)===4
if(d){o=J.U(k,0)
n=J.U(k,1)
m=J.U(k,2)
l=J.U(k,3)}if(!d){d=A.T(a2)
throw A.e(d)}d=a3
c=o
c=Math.max(A.b9(d),A.b9(c))
d=a4
b=n
j=A.b([c,Math.max(A.b9(d),A.b9(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.T()
if(typeof d!=="number")return A.Q(d)
c=o
a=m
if(typeof c!=="number")return c.T()
if(typeof a!=="number")return A.Q(a)
a=Math.min(b+d,c+a)
c=J.U(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.T()
if(typeof b!=="number")return A.Q(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.T()
if(typeof a1!=="number")return A.Q(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.U(j,1)],f)
if(J.U(i,0)>0&&J.U(i,1)>0){d=r
c=A.m(j,e)
h=c
J.pC(h,i)
J.dn(s,new A.N(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.j(q)],a7),g)}}d=r
if(typeof d!=="number")return d.T()
r=d+1}return s},
mI(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.L(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.e(A.T("Pattern matching error"))
r=600/a.gcE()
q=600/a.gbM()
p=new A.kr()
if(typeof s!=="number")return s.aa()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.Q(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.aa()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.Q(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.ce)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.N((h+o)*4,(h+n)*4))}return i},
rN(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
dM:function dM(a,b,c){this.a=a
this.b=b
this.c=c},
bi:function bi(a,b,c){this.a=a
this.b=b
this.c=c},
i4:function i4(a){this.a=a},
i5:function i5(a,b){this.a=a
this.b=b},
i6:function i6(a,b){this.a=a
this.b=b},
eE:function eE(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
jn:function jn(a){this.a=a},
jp:function jp(a){this.a=a},
jo:function jo(a,b){this.a=a
this.b=b},
jq:function jq(a){this.a=a},
jm:function jm(a){this.a=a},
jh:function jh(a){this.a=a},
jj:function jj(a){this.a=a},
ji:function ji(a,b){this.a=a
this.b=b},
jk:function jk(a){this.a=a},
jl:function jl(a){this.a=a},
jg:function jg(){},
jb:function jb(a){this.a=a},
jc:function jc(a){this.a=a},
je:function je(a){this.a=a},
jf:function jf(a){this.a=a},
jd:function jd(a,b){this.a=a
this.b=b},
kL:function kL(a,b){this.a=a
this.b=b},
m0:function m0(a){this.a=a},
lZ:function lZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lY:function lY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
m_:function m_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lX:function lX(a,b){this.a=a
this.b=b},
l9:function l9(){},
lc:function lc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ld:function ld(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lf:function lf(a){this.a=a},
li:function li(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lk:function lk(a,b,c){this.a=a
this.b=b
this.c=c},
ll:function ll(a){this.a=a},
lj:function lj(){},
lg:function lg(a,b,c){this.a=a
this.b=b
this.c=c},
lh:function lh(a,b){this.a=a
this.b=b},
le:function le(a,b,c){this.a=a
this.b=b
this.c=c},
la:function la(a,b){this.a=a
this.b=b},
lb:function lb(a,b){this.a=a
this.b=b},
ag:function ag(a){this.a=a
this.b=$},
iU:function iU(a){this.a=a},
iV:function iV(a,b,c){this.a=a
this.b=b
this.c=c},
jr:function jr(a,b,c){this.a=a
this.b=b
this.c=c},
jD:function jD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jC:function jC(a,b,c){this.a=a
this.b=b
this.c=c},
js:function js(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jT:function jT(a,b,c){this.a=a
this.b=b
this.c=c},
jS:function jS(a,b){this.a=a
this.b=b},
kr:function kr(){},
ph(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.eN(b2,"/Type/OCG",0)<0)return b2
s=A.bv(b2)
r=s.d
r===$&&A.P()
q=r.h(0,"Root")
q.toString
p=t.x.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.w
n=o.h(0,b0)
m=n instanceof A.O?s.h(0,n.a):n
m=q.b(m)?m:B.w
l=A.kd(s,m.h(0,b1))
k=A.oC(s)
j=k.$ti
i=j.i("Y<d.E>")
h=A.m(new A.Y(k,j.i("x(d.E)").a(new A.mb(l)),i),i.i("d.E"))
if(h.length===0)return b2
k=t.N
g=A.aO(k)
f=A.aO(k)
for(j=b4.a,j=new A.al(j,j.r,j.e,b4.$ti.i("al<1>"));j.l();){e=A.bv(j.d.bv(!0))
i=e.d
i===$&&A.P()
i=i.h(0,"Root")
if(i instanceof A.O){i=i.a
d=e.b
if(d.A(i)){i=d.h(0,i)
i.toString
i=new A.a9(e.a,i)
i.C()
i.C()
i.C()
i=i.a1()}else i=a9}i=(q.b(i)?i:B.w).h(0,b0)
if(i instanceof A.O){i=i.a
d=e.b
if(d.A(i)){i=d.h(0,i)
i.toString
i=new A.a9(e.a,i)
i.C()
i.C()
i.C()
i=i.a1()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.w).h(0,"D")
if(i instanceof A.O){i=i.a
d=e.b
if(d.A(i)){i=d.h(0,i)
i.toString
i=new A.a9(e.a,i)
i.C()
i.C()
i.C()
i=i.a1()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.w
a=A.kd(e,b.h(0,"ON"))
a0=A.kd(e,b.h(0,"OFF"))
for(i=A.oC(e),d=J.M(i.a),i=new A.bE(d,i.b,i.$ti.i("bE<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.N(0,a3))a4=!J.A(b.h(0,"BaseState"),"/OFF")||a.N(0,a3)
else a4=!1
a5=a4?g:f
if(a1.A(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a9(a2,a3)
a3.C()
a3.C()
a3.C()
a3=a3.a1()}else a3=a9
a5.u(0,A.cK(a3))}}j=t.S
i=new A.md(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bv(b3.bv(!0)):s)
d=t.X
a6=A.D(j,d)
a1=new A.ma(a6)
a2=new A.me(s)
a3=m.h(0,"D")
b=a3 instanceof A.O?s.h(0,a3.a):a3
b=q.b(b)?b:B.w
q=m.h(0,"D")
a3=A.dZ(b,k,d)
a5=A.X(h)
a7=a5.i("x(1)")
a5=a5.i("Y<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.Y(h,a7.a(new A.mc(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.Y(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.dZ(o,k,d)
d=A.dZ(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.bM(A.D(j,t._))
j.dz(0,s,a6)
return j.ar(r)},
oC(a){var s=a.b,r=A.f(s).i("V<1>")
return new A.Y(new A.V(s,r),r.i("x(d.E)").a(new A.ka(a)),r.i("Y<d.E>"))},
kd(a,b){var s,r,q=A.aO(t.S),p=b instanceof A.O?a.h(0,b.a):b
if(t.j.b(p))for(s=J.M(p);s.l();){r=s.gn()
if(r instanceof A.O)q.u(0,r.a)}return q},
mb:function mb(a){this.a=a},
md:function md(a,b,c){this.a=a
this.b=b
this.c=c},
ma:function ma(a){this.a=a},
me:function me(a){this.a=a},
mc:function mc(a){this.a=a},
ka:function ka(a){this.a=a},
aV(a,b,c,d,e,f){return new A.C(a,f,c,e,d,b)},
f_(a){return new A.C(B.t,null,null,null,B.e,a)},
cl(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.b5(t.p.a(s),A.eH(a.h(0,"password")))},
d0(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.bg)
return new A.G(a,s,0,null)},
ap(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.e(B.aT)
s=a.bF(k)
B.f.b7(a.ac(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.d2(a,r,new A.hO(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.bR:B.c1
break
case 5:k=B.aD
break
default:k=B.cl
break}throw A.e(A.aV(k,m,m,B.e,m,m))}return new A.G(a,o,s,r)},
rx(a){var s,r,q,p,o,n,m
for(s=A.eN(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.eN(a,"/XFA",p)){p=s+4
if(p<r){o=new A.ai(" [<")
if(!(p<r))return A.a(a,p)
o=!o.N(o,a[p])}else o=!0
if(o)continue
n=A.rT(a," obj",s)
m=n<0?-1:A.eN(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
eN(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.h2(a,b,r))return r
return-1},
rT(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.h2(a,b,s))return s
return-1},
h2(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
aa(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.aY()}},
bj(a,b){return A.aq(a,16,new A.m1(a,b),t.R)},
k9(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
rZ(a,b){var s
try{A.ap(a,new A.b5(b.a,null)).aY()
return!1}catch(s){if(A.bk(s) instanceof A.C)return!0
else throw s}},
tL(a,b){return A.aa(A.ap(a,b),new A.lF(a,b),t.G)},
C:function C(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
b5:function b5(a,b){this.a=a
this.b=b},
G:function G(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
hO:function hO(a,b,c){this.a=a
this.b=b
this.c=c},
hQ:function hQ(a,b){this.a=a
this.b=b},
hP:function hP(a){this.a=a},
m1:function m1(a,b){this.a=a
this.b=b},
lF:function lF(a,b){this.a=a
this.b=b},
lG:function lG(a,b){this.a=a
this.b=b},
nA(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.b.t(A.aH(r))
q=a.h(0,"height")
q.toString
return new A.aF(s,r,B.b.t(A.aH(q)))},
p3(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.e(B.ao)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.aq(j,s,new A.lD(k,j,s,r),t.P)
A.fo(j,d,new A.lE(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.j(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.j(r)],m),t.n)}},
p7(a,b){return A.aa(A.d0(a.a),new A.lO(a,b),t.S)},
kb(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.fo(a,c,new A.kc(a,r),s)
return r},
p2(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.A(a6,0))throw A.e(B.K)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.ah(m)===6
if(h){s=J.U(m,0)
r=J.U(m,1)
q=J.U(m,2)
p=J.U(m,3)
o=J.U(m,4)
n=J.U(m,5)}if(!h){a5=A.T("Pattern matching error")
throw A.e(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.T()
if(typeof f!=="number")return A.Q(f)
e=o
d=q
if(typeof e!=="number")return e.T()
if(typeof d!=="number")return A.Q(d)
c=o
b=s
if(typeof c!=="number")return c.T()
if(typeof b!=="number")return A.Q(b)
a=q
if(typeof a!=="number")return A.Q(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.c.aS(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.T()
if(typeof c!=="number")return A.Q(c)
d=n
e=p
if(typeof d!=="number")return d.T()
if(typeof e!=="number")return A.Q(e)
f=n
g=r
if(typeof f!=="number")return f.T()
if(typeof g!=="number")return A.Q(g)
h=p
if(typeof h!=="number")return A.Q(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.c.aS(a2)
k=a2
j=!J.A(A.fo(a3,A.b([J.n7(l),J.n9(k),J.n9(l),J.n7(k)],a0),new A.lC(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.j(a6),196],a4),a5)!==0
if(!j)throw A.e(B.K)
i=A.kb(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.j(a6),A.j(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.j(i)],a4),t.n)
throw A.e(B.K)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.j(a6)],a4),t.n)}},
h3(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.A(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.j(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.j(q)],s),t.n)}},
mL(a,b,c){var s,r=null,q=A.aq(a,16,new A.kP(a,b),t.o),p=J.L(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.e(A.T("Pattern matching error"))
return c.cD(s,l,m,n)},
lx(a,b){var s=t.S
return A.dU(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).ab(0,new A.ly(a,b))},
mH(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
ow(a,b,c){var s,r,q,p,o
for(s=c.gp(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
p0(a,b,c){var s=a.a
if(!a.X(b,new A.lt(s),t.y))return
A.aa(A.d0(s),new A.lu(s,b,a,c),t.P)},
oT(a,b,c,d,e){var s=c.a
c.X(d,new A.kX(e,s,a.X(b,new A.kY(s,a,e),t.f2),c),t.P)},
oX(a,b){a.X(b,new A.l8(a.a),t.P)},
pe(a,b){var s=a.length
return s===b.length&&A.dU(s,t.S).aj(0,new A.m6(a,b))},
oV(a,b,c,d){var s=b*c*4
return A.aq(a,s,new A.l4(a,b,c,d,s),t.C)},
mT(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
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
p4(a,b){return A.dU(1e4,t.S).aj(0,new A.lI(a,b))},
eL(a,b,c){return a.X(b,new A.l6(a,0,c),t.p)},
mN(a,b,c,d){return A.oW(a,new A.l5(a,b,B.a.a7(-c,4),d))},
oW(a,b){var s=a.a
return A.aq(s,144e4,new A.l7(s,b),t.p)},
aF:function aF(a,b,c){this.a=a
this.b=b
this.c=c},
hW:function hW(a){this.a=a},
lD:function lD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lE:function lE(a,b){this.a=a
this.b=b},
lO:function lO(a,b){this.a=a
this.b=b},
lN:function lN(a,b,c){this.a=a
this.b=b
this.c=c},
kc:function kc(a,b){this.a=a
this.b=b},
lC:function lC(a,b){this.a=a
this.b=b},
kP:function kP(a,b){this.a=a
this.b=b},
ly:function ly(a,b){this.a=a
this.b=b},
lt:function lt(a){this.a=a},
lu:function lu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lp:function lp(a,b,c){this.a=a
this.b=b
this.c=c},
lq:function lq(a,b){this.a=a
this.b=b},
lo:function lo(a,b,c){this.a=a
this.b=b
this.c=c},
lr:function lr(a){this.a=a},
ls:function ls(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lm:function lm(a,b){this.a=a
this.b=b},
ln:function ln(a,b){this.a=a
this.b=b},
kY:function kY(a,b,c){this.a=a
this.b=b
this.c=c},
kZ:function kZ(a){this.a=a},
kW:function kW(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kX:function kX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kV:function kV(a,b){this.a=a
this.b=b},
l8:function l8(a){this.a=a},
m6:function m6(a,b){this.a=a
this.b=b},
l4:function l4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lI:function lI(a,b){this.a=a
this.b=b},
l6:function l6(a,b,c){this.a=a
this.b=b
this.c=c},
l5:function l5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
l7:function l7(a,b){this.a=a
this.b=b},
tw(a,b,c){return A.aa(A.ap(a,b),new A.l1(c,a),t.p)},
l1:function l1(a,b){this.a=a
this.b=b},
l0:function l0(a,b,c){this.a=a
this.b=b
this.c=c},
l_:function l_(a,b,c){this.a=a
this.b=b
this.c=c},
bg:function bg(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
pd(a,b,c){var s,r,q,p,o,n,m,l,k=A.bv(a),j=A.aO(t.S)
for(s=k.b,r=new A.J(s,s.r,s.e,A.f(s).i("J<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.A(o)){n=s.h(0,o)
n.toString
n=new A.a9(p,n)
n.C()
n.C()
n.C()
m=n.a1()}else m=null
if(q.b(m)&&B.cw.N(0,m.h(0,"Subtype"))&&!m.A("Resources"))j.u(0,o)}if(j.a===0)return a
l=A.bv(b.$0())
return A.oN(k,l,new A.m5(k,j,c,l))},
tV(a,b){var s=A.bv(a),r=s.b
if(!new A.V(r,A.f(r).i("V<1>")).ab(0,new A.m3(s)))return a
return A.oN(s,A.bv(b.$0()),new A.m4())},
oN(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.D(d,c),a=A.aO(d)
for(s=a0.b,r=A.f(s),q=new A.J(s,s.r,s.e,r.i("J<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.A(k)){j=s.h(0,k)
j.toString
j=new A.a9(m,j)
j.C()
j.C()
j.C()
i=j.a1()}else i=null
if(n.A(k)){j=n.h(0,k)
j.toString
j=new A.a9(l,j)
j.C()
j.C()
j.C()
h=j.a1()}else h=null
if(!o.b(i)||!J.A(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.oD(a0,i)
f=a2.$3(i,g,A.oD(a1,h))
if(A.cK(f)===A.cK(g))continue
j=A.hG(p,c)
j.O(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.bP(f,a)}if(b.a===0)return m
d=A.D(d,t._)
e=new A.bM(d)
e.dz(0,a0,b)
for(c=r.i("V<1>"),c=a.cB(A.ch(new A.V(s,c),c.i("d.E"))),c=A.ep(c,c.r,A.f(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.A(p)){o=n.h(0,p)
o.toString
o=new A.a9(l,o)
o.C()
o.C()
o.C()
o=o.a1()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.m(0,p,A.b([A.az(l,o,m)],q))}}d=a0.d
d===$&&A.P()
return e.ar(d)},
oD(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.O){r=s.a
if(o.A(r)){r=o.h(0,r)
r.toString
r=new A.a9(n,r)
r.C()
r.C()
r.C()
r=r.a1()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.O){r=m.a
if(o.A(r)){r=o.h(0,r)
r.toString
r=new A.a9(n,r)
r.C()
r.C()
r.C()
r=r.a1()
m=r}else m=null}++l}return B.w},
rV(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.O)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.M(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.O){n=o.a
if(q.A(n)){n=q.h(0,n)
n.toString
n=new A.a9(p,n)
n.C()
n.C()
n.C()
n=n.a1()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
m5:function m5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
m3:function m3(a){this.a=a},
m4:function m4(){},
tY(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.t(B.b8)
s=$.n_()
if(!s.b.test(c))A.t(B.b1)
if(B.V.a3(c).length>127)A.t(B.aZ)}q.a=null
q.b=-4
r=A.aa(A.ap(a,b),new A.m7(q,c,b,a),t.aD)
if(r==null)throw A.e(B.X)
q=p?null:A.qu(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.iW(r,q,new A.c_(p),A.D(s,s),A.b([],t.bT)).fK()},
m7:function m7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qQ(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.c.O(n,p)}n.push(41)
return new Uint8Array(A.F(n))},
ob(){return A.t(B.be)},
aG(){return A.t(B.X)},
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
aq(a,b,c,d){var s,r=a.bF(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.j(r)],t.a),t.n)}},
cm(a,b,c,d){return A.aq(a,b.length,new A.hU(a,b,c,d),d)},
hV(a,b,c,d){return A.cm(a,J.bl(B.S.gI(new Int32Array(A.F(b)))),c,d)},
fo(a,b,c,d){return A.cm(a,J.bl(B.x.gI(new Float32Array(A.F(b)))),c,d)},
d2(a,b,c,d){var s=A.m(B.V.a3(b),t.S)
s.push(0)
return A.cm(a,new Uint8Array(A.F(s)),c,d)},
mq(a,b,c,d){var s=A.m(new A.ai(b),t.S)
s.push(0)
return A.cm(a,J.bl(B.y.gI(new Uint16Array(A.F(s)))),c,d)},
bW(a,b,c){return B.x.b_(J.pF(B.f.gI(new Uint8Array(A.F(a.ac(b,c*4))))))},
d1(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.aq(a,s,new A.hT(b,s,a),t.N)},
fn:function fn(){},
hU:function hU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hT:function hT(a,b,c){this.a=a
this.b=b
this.c=c},
ej:function ej(a,b){this.a=a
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
tS(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.e(B.bh)
s=A.oY(a,B.a3,88)
r=B.r.a3("q "+(B.b.aB(c,2)+" 0 0 "+B.b.aB(b,2)+" 0 0")+" cm /P Do Q")
q=new A.c_(A.b([],t.h))
p=A.b([],t.t)
o=new A.lQ(q)
n=new A.lP(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.b.aB(c,2)+" "+B.b.aB(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gk(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.Z)(p),++k)o.$1(B.j.cO(B.a.q(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.bY()},
oY(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.e(B.ao)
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
r[o]=j}}s=new A.dN()
s.eb(e,B.f.gI(r),0,e,B.n,0,0,B.bj,b,e,0,3,e,e,B.n,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.hD(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.bA(B.aA,B.Z)
q.f=q.bA(B.ay,B.Z)
q.r=q.bA(B.ar,B.au)
q.w=q.bA(B.av,B.az)
q.eM()
q.e4(a1)
return q.fj(s,a0)},
lQ:function lQ(a){this.a=a},
lP:function lP(a,b,c){this.a=a
this.b=b
this.c=c},
tZ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.bA.h(0,c)
h.toString
s=A.aa(A.ap(a,b),new A.m8(a),t.dw)
r=s.a
q=s.b
p=A.D(t.S,t.eb)
for(o=A.t9(a,r).gaI(),o=o.gp(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.qR(r,l)
i=j==null?null:A.ta(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.oL(r,p):A.th(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
oL(a,b){var s,r,q,p,o,n,m,l,k,j=A.D(t.S,t._),i=new A.bM(j)
for(s=a.b,r=new A.J(s,s.r,s.e,A.f(s).i("J<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.az(q,l,k)],o))}else i.aX(0,n,m.a,m.b)}j=a.d
j===$&&A.P()
return i.ar(j)},
th(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.oL(c,B.by)
s=A.aa(A.ap(a,b),new A.kC(a,a0),t.eg)
r=c.b
q=A.f(r)
p=new A.V(r,q.i("V<1>")).br(0,B.ab)
o=A.b([],t.t)
for(n=s.b,m=new A.J(n,n.r,n.e,A.f(n).i("J<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.A(j)){i=n.h(0,j)
i.toString
i=new A.a9(k,i)
i.C()
i.C()
i.C()
i=i.a1()}else i=null
i=l.b(i)&&J.A(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.c.aS(o)
if(o.length!==a0.a)throw A.e(B.X)
n=t.S
h=A.hG(n,n)
A.qg(h,new A.V(a0,A.f(a0).i("V<1>")),o)
n=A.D(n,t._)
g=new A.bM(n)
for(q=new A.J(r,r.r,r.e,q.i("J<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.A(j))continue
if(r.A(j)){i=r.h(0,j)
i.toString
i=new A.a9(o,i)
i.C()
i.C()
i.C()
f=i.a1()}else f=null
if(!A.mV(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.az(o,i,e)],k))}else{d=l.b(f)&&f.A("Length")
i=A.mW(f,h)
g.aX(0,j,i,d?c.bx(j):null)}}h.a_(0,new A.kD(s,g,a0))
r=c.d
r===$&&A.P()
return g.ar(r)},
t9(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.D(a,t._),a1=new A.bM(a0),a2=A.aO(a),a3=b.a=1
for(s=a5.b,r=new A.J(s,s.r,s.e,A.f(s).i("J<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.A(k)){j=s.h(0,k)
j.toString
j=new A.a9(q,j)
j.C()
j.C()
j.C()
i=j.a1()}else i=null
if(n.b(i)&&J.A(i.h(0,"Subtype"),"/Image")){j=A.an(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.I(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.aX(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.az(q,j,h)],o))}for(k=A.mF(i),j=k.$ti,k=new A.cI(k.a(),j.i("cI<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.rq(a5,h))return B.bz
for(h=h.gaI(),h=h.gp(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.cx.N(0,f))a5.bP(e,a2)
if(f==="UserUnit"){g=b.a
d=A.nV(A.I(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.D(a,t.fY)
if(!l)return c
a=a5.d
a===$&&A.P()
A.aa(A.ap(a4,new A.b5(a1.ar(a),null)),new A.kv(b,a4,new A.kw(a4,a2,c)),t.P)
return c},
rq(a,b){return!b.A("G")&&B.c.ab(A.b(["TR","TR2"],t.s),new A.k2(a,b))},
mF(a){return new A.c2(A.rX(a),t.ea)},
rX(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$mF(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaC()
r=6
return b.dw(o.bO(o,A.p9(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.dw(J.pL(s,A.p9(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
qR(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.j1(a5,a4)
r=new A.j2(s)
if(J.A(s.$1("ImageMask"),"true")||a4.A("Mask")||a4.A("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.A("Matte")||!J.A(r.$1("SMaskInData"),0))return a3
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
if(t.j.b(o))if(j?m:J.ah(o)===2){f="/ICCBased"===(k?l:J.U(o,0))
if(f){g=J.U(o,1)
i=g instanceof A.O}}if(i){i=f?g:J.U(o,1)
e=a5.h(0,t.x.a(i).a)
B:{d=p.b(e)
c=a3
p=!1
if(d){b=e.h(0,"N")
a=b==null
if(a){c=e.A("N")
i=c}else i=!0
if(i)p="1"===b}else{b=a3
a=!1}if(p){p=n
break B}p=!1
if(d){if(b==null)n=a?c:e.A("N")
else n=!0
if(n)p="3"===b}if(p){p=!1
break B}p=a3
break B}break A}p=a3
break A}a0=r.$1("Width")
a1=r.$1("Height")
if(p==null||a0<=0||a1<=0||a0*a1>6e7)return a3
a2=new A.j0(a5,a6,a4,a0,a1,p)
if(a2.cj("/JPXDecode"))return a4.A("Decode")?a3:a2
return B.c.N(B.br,r.$1("BitsPerComponent"))?a2:a3},
ta(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bx(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.b.an(s*q)):s
n=p?Math.max(1,B.b.an(r*q)):r
if((b.c.A("SMask")?s*r:o*n)>25e6)return j
m=A.rn(a,b,o,n)
if(m==null)return j
l=A.oY(m,p?B.bn:B.a3,e)
k=!b.cj("/DCTDecode")&&!b.cj("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.ea(o,n,l)},
rn(a,b,c,d){var s,r
if(b.c.A("SMask")){s=A.or(a,b.dC(!0),b.d,b.e)
if(!A.oB(s)){if(!A.td(s))return null
return c===s.b&&d===s.c?s:A.t7(a,s,c,d)}}r=A.or(a,b.dC(!1),c,d)
return A.oB(r)?r:null},
or(a,b,c,d){return A.aa(A.ap(a,new A.b5(b,null)),new A.jX(a,c,d),t.C)},
t7(a,b,c,d){return A.aa(A.d0(a),new A.kt(a,b,c,d),t.C)},
oq(a,b,c,d){return A.oV(a,c,d,new A.jU(a,b,c,d))},
oB(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
td(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bX(0,null,B.a.cU(s.byteLength,q))*q
if(B.a.a7(p,4)!==0)A.t(A.aD("The number of bytes to view must be a multiple of 4",null))
o=J.mg(B.f.gI(s),s.byteOffset+0*q,B.a.a5(p,4))
n=new A.kz(c)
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
m8:function m8(a){this.a=a},
kC:function kC(a,b){this.a=a
this.b=b},
kB:function kB(a,b,c){this.a=a
this.b=b
this.c=c},
kA:function kA(a,b,c){this.a=a
this.b=b
this.c=c},
kD:function kD(a,b,c){this.a=a
this.b=b
this.c=c},
kw:function kw(a,b,c){this.a=a
this.b=b
this.c=c},
kx:function kx(a,b,c){this.a=a
this.b=b
this.c=c},
ky:function ky(a,b){this.a=a
this.b=b},
kv:function kv(a,b,c){this.a=a
this.b=b
this.c=c},
ku:function ku(a,b,c){this.a=a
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
kt:function kt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ks:function ks(a,b,c,d,e){var _=this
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
kz:function kz(a){this.a=a},
qu(a,b,c){var s,r,q,p,o,n=A.fu(32),m=new A.i_(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.dp(A.mj(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.a.v(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.c.O(e,new A.ai("Tadb"))
B.c.O(e,A.fu(4))
r=A.eM(k)
q=A.eM(j)
p=A.eM(h)
o=A.eM(g)
return new A.hZ(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.eM(A.nZ(f,new Uint8Array(16),e))+">>")},
nZ(a,b,c){var s,r=A.m(b,t.S)
B.c.O(r,c)
s=new Uint8Array(A.F(r))
a.cF(s)
return B.f.c6(s,16)},
o_(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.m(a,f)
B.c.O(e,b)
B.c.O(e,c)
s=new Uint8Array(A.F(B.af.a3(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.m(a,f)
B.c.O(p,s)
B.c.O(p,c)
o=A.mj(A.az(s,0,16))
n=A.az(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.c.O(m,p)
p=A.m(n,f)
B.c.O(p,m)
k=new Uint8Array(A.F(p))
new A.dp(o).cF(k)
j=new Uint8Array(k.subarray(16,A.mB(16,null,k.length)))
p=A.ae(j)
o=new A.bz(j,0,16,p.i("bz<z.E>"))
o.cV(j,0,16,p.i("z.E"))
i=B.a.a7(o.br(0,new A.i0()),3)
o=[B.af,B.aP,B.aQ]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.dI()
g=o.bb(h)
if(g.w)A.t(A.T("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.cY(j,0,p)
g.aY()
s=new Uint8Array(A.F(h.a.a))
if(q>=64){if(p===0)A.t(A.ax())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.mB(0,32,s.length)))}},
fu(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.pl().fG(4294967296))
return J.bl(B.p.gI(new Uint32Array(A.F(r))))},
eM(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
hZ:function hZ(a,b){this.a=a
this.b=b},
i_:function i_(a){this.a=a},
i0:function i0(){},
bv(a){var s=t.S
s=new A.aX(a,A.D(s,s),A.D(s,s))
s.ec(a)
return s},
cK(a){var s,r,q,p
A:{if(a instanceof A.O){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaI(),r=r.gp(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.I(p)+" "+A.cK(a))}s="<<"+B.c.fA(s)+">>"
break A}if(t.j.b(a)){s="["+J.mh(a,A.tX(),t.N).b5(0," ")+"]"
break A}s=A.I(a)
break A}return s},
mV(a,b){var s
A:{if(a instanceof A.O){s=b.A(a.a)
break A}if(t.f.b(a)){s=a.gaC()
s=s.ab(s,new A.lR(b))
break A}if(t.j.b(a)){s=J.pD(a,new A.lS(b))
break A}s=!1
break A}return s},
mW(a,b){var s,r,q
A:{if(a instanceof A.O){s=a.a
r=b.h(0,s)
r=new A.O(r==null?s:r)
break A}if(t.f.b(a)){r=a.dV(0,new A.m2(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.M(a);q.l();)r.push(A.mW(q.gn(),b))
break A}r=a
break A}return r},
qS(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
O:function O(a){this.a=a},
aX:function aX(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
i2:function i2(){},
bM:function bM(a){this.a=a},
lR:function lR(a){this.a=a},
lS:function lS(a){this.a=a},
m2:function m2(a){this.a=a},
a9:function a9(a,b){this.a=a
this.b=b},
lK(){var s=0,r=A.rW(t.H),q,p,o
var $async$lK=A.tm(function(a,b){if(a===1)return A.ra(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.r9(A.pa(A.de(o.pdfAppStartPdfium()),t.X),$async$lK)
case 2:q=t.S
q=new A.lL(new A.ej(A.de(o.pdfAppPdfium),A.D(q,q)))
if(typeof q=="function")A.t(A.aD("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.re,q)
p[$.h6()]=q
o.onmessage=p
o.postMessage(A.mS(A.an(["isReady",!0],t.N,t.y)),A.b([],t.O))
return A.rb(null,r)}})
return A.rc($async$lK,r)},
lL:function lL(a){this.a=a},
pf(a){return v.mangledGlobalNames[a]},
b8(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gK(),l=a.gR(),k=l==null?null:l.gK()
if(k==null)k=a.gK()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.gW():a.h(0,0)
b.m(0,0,A.dj(!B.aG.N(0,k)?B.b.aO(r):r,k,m))}else if(n===2){r=s>2?a.gW():a.h(0,0)
b.m(0,0,A.dj(!B.aG.N(0,k)?B.b.aO(r):r,k,m))
b.m(0,1,A.dj(s===2?a.h(0,1):a.gB(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.dj(a.h(0,q),k,m))
else if(s===2){p=A.dj(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.dj(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.dj(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
ba(a,b,c,d){var s,r=null,q=a.gR(),p=q==null?r:q.gK()
if(p==null)p=a.gK()
if(c==null)c=a.gK()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.Y()
return q}switch(c.a){case 3:s=new A.dG(new Uint8Array(d))
return A.b8(a,s,0)
case 0:return A.b8(a,new A.dB(d,0),0)
case 1:return A.b8(a,new A.dD(d,0),0)
case 2:q=d<3?1:2
s=new A.dF(d,new Uint8Array(q))
return A.b8(a,s,0)
case 4:s=new A.dC(new Uint16Array(d))
return A.b8(a,s,0)
case 5:s=new A.dE(new Uint32Array(d))
return A.b8(a,s,0)
case 6:s=new A.dA(new Int8Array(d))
return A.b8(a,s,0)
case 7:s=new A.dy(new Int16Array(d))
return A.b8(a,s,0)
case 8:s=new A.dz(new Int32Array(d))
return A.b8(a,s,0)
case 9:s=new A.dv(new Uint16Array(d))
return A.b8(a,s,0)
case 10:s=new A.dw(new Float32Array(d))
return A.b8(a,s,0)
case 11:s=new A.dx(new Float64Array(d))
return A.b8(a,s,0)}},
a3(a){return a.gk(a)<3?a.gF():0.299*a.gF()+0.587*a.gM()+0.114*a.gL()},
bN(a){var s,r,q,p=$.mZ()
p.$flags&2&&A.i(p)
p[0]=a
p=$.py()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.ac==null)A.au()
r=s>>>23&511
p=$.nj.eR()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.q3(s)},
q3(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.c3(o+(B.a.ae(1,s-1)-1)+(B.a.aE(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
au(){var s,r,q,p,o,n=$.ac
if(n!=null)return n
s=new Uint32Array(65536)
$.ac=J.pG(B.p.gI(s),0,null)
n=new Uint16Array(512)
$.nj.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.q4(r)
n=$.ac
n.toString
return n},
q4(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
tW(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7="file",a8="password",a9="Pattern matching error"
try{s=null
switch(b1){case"inspect":s=A.tL(b0,A.cl(b2.h(0,a7)))
break
case"arrange":r=A.b([],t.aO)
n=b2.h(0,"sources")
n.toString
l=t.j
n=J.M(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
c=g.h(0,"bytes")
c.toString
J.dn(r,new A.b5(i.a(c),A.eH(g.h(0,a8))))}p=A.b([],t.fr)
n=b2.h(0,"pages")
n.toString
n=J.M(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
b=J.n2(l.a(i),j)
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
if(!c)A.t(A.T(a9))
J.dn(p,new A.eb(J.mi(q),J.mi(a),J.mi(a0)))}n=b2.h(0,"keepDocument")
n.toString
s=A.tn(b0,r,p,A.mz(n))
break
case"pictureToPdf":r=A.nA(b2.h(0,"picture"))
p=b2.h(0,"width")
p.toString
A.aH(p)
n=b2.h(0,"height")
n.toString
s=A.tS(r,A.aH(n),p)
break
case"readFields":s=A.tU(b0,A.cl(b2.h(0,a7)))
break
case"fill":r=A.cl(b2.h(0,a7))
n=A.b([],t.b1)
p=b2.h(0,"values")
p.toString
l=t.j
p=J.M(l.a(p))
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
if(!g)A.t(A.T(a9))
a4.toString
J.dn(n,new A.dM(A.as(a4),A.eH(a2),A.om(a3)))}p=b2.h(0,"stamps")
p.toString
l.a(p)
j=b2.h(0,"pictures")
j.toString
s=A.tA(b0,r,n,A.qz(p,l.a(j)))
break
case"readComments":s=A.tT(b0,A.cl(b2.h(0,a7)))
break
case"changeComments":r=A.cl(b2.h(0,a7))
l=A.b([],t.e2)
p=b2.h(0,"added")
p.toString
n=t.j
p=J.M(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.dn(l,i.a(g))}p=b2.h(0,"texts")
p.toString
g=t.N
p=i.a(p).cv(0,g,g)
i=b2.h(0,"removed")
i.toString
j=A.ch(J.n2(n.a(i),g),g)
s=A.tr(b0,r,l,j,p)
break
case"shrink":r=A.cl(b2.h(0,a7))
p=b2.h(0,"quality")
p.toString
s=A.tZ(b0,r,A.as(p))
break
case"crop":r=A.cl(b2.h(0,a7))
i=A.D(t.S,t.o)
p=b2.h(0,"areas")
p.toString
n=t.j
p=J.M(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.U(n.a(j),0)
j.toString
j=B.b.t(A.aH(j))
g=A.b([],l)
c=J.U(h,1)
c.toString
c=J.M(n.a(c))
while(c.l()){f=c.gn()
a1=f
a1.toString
J.dn(g,A.aH(a1))}J.dm(i,j,g)}s=A.tw(b0,r,i)
break
case"setPassword":r=A.cl(b2.h(0,a7))
p=A.eH(b2.h(0,a8))
n=b2.h(0,"onlyForThisApp")
n.toString
s=A.tY(b0,r,p,A.mz(n))
break
default:r=A.cN(b1,"method",a6)
s=A.t(r)}e=s
s=A.an(["value",e],t.N,t.X)
return s}catch(a5){s=A.bk(a5)
if(s instanceof A.C){d=s
s=d
return A.an(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else throw a5}}},B={}
var w=[A,J,B]
var $={}
A.mm.prototype={}
J.fe.prototype={
P(a,b){return a===b},
gE(a){return A.ec(a)},
q(a){return"Instance of '"+A.fr(a)+"'"},
ga4(a){return A.bJ(A.mD(this))}}
J.fg.prototype={
q(a){return String(a)},
gE(a){return a?519018:218159},
ga4(a){return A.bJ(t.y)},
$iS:1,
$ix:1}
J.dV.prototype={
P(a,b){return null==b},
q(a){return"null"},
gE(a){return 0},
$iS:1,
$ia8:1}
J.dX.prototype={$ia1:1}
J.bT.prototype={
gE(a){return 0},
q(a){return String(a)}}
J.fp.prototype={}
J.bD.prototype={}
J.bt.prototype={
q(a){var s=a[$.pj()]
if(s==null)s=a[$.h6()]
if(s==null)return this.e9(a)
return"JavaScript function for "+J.bK(s)},
$ibq:1}
J.cX.prototype={
gE(a){return 0},
q(a){return String(a)}}
J.cY.prototype={
gE(a){return 0},
q(a){return String(a)}}
J.H.prototype={
bK(a,b){return new A.bm(a,A.X(a).i("@<1>").H(b).i("bm<1,2>"))},
u(a,b){A.X(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
fI(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.i1(b,null))
return a.splice(b,1)[0]},
dQ(a,b,c){A.X(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.i1(b,null))
a.splice(b,0,c)},
fJ(a,b){A.X(a).i("x(1)").a(b)
a.$flags&1&&A.i(a,16)
this.eU(a,b,!0)},
eU(a,b,c){var s,r,q,p,o
A.X(a).i("x(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.a0(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
b1(a,b){var s=A.X(a)
return new A.Y(a,s.i("x(1)").a(b),s.i("Y<1>"))},
bO(a,b,c){var s=A.X(a)
return new A.bp(a,s.H(c).i("d<1>(2)").a(b),s.i("@<1>").H(c).i("bp<1,2>"))},
O(a,b){var s
A.X(a).i("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.eh(a,b)
return}for(s=J.M(b);s.l();)a.push(s.gn())},
eh(a,b){var s,r
t.gn.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.a0(a))
for(r=0;r<s;++r)a.push(b[r])},
bk(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a_(a,b){var s,r
A.X(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.a0(a))}},
aP(a,b,c){var s=A.X(a)
return new A.b4(a,s.H(c).i("1(2)").a(b),s.i("@<1>").H(c).i("b4<1,2>"))},
b5(a,b){var s,r=A.e_(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.I(a[s]))
return r.join(b)},
fA(a){return this.b5(a,"")},
am(a,b){return A.d5(a,b,null,A.X(a).c)},
Z(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
c6(a,b){var s=a.length
if(b>s)throw A.e(A.af(b,0,s,"start",null))
if(b===s)return A.b([],A.X(a))
return A.b(a.slice(b,s),A.X(a))},
gaw(a){if(a.length>0)return a[0]
throw A.e(A.ax())},
gaJ(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.ax())},
gcR(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.ax())
throw A.e(A.q5())},
a8(a,b,c,d,e){var s,r,q,p
A.X(a).i("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bX(b,c,a.length)
s=c-b
if(s===0)return
A.ar(e,"skipCount")
r=A.f(d)
r=A.ds(J.cM(d.a,e),r.c,r.y[1])
r=A.m(r,A.f(r).i("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.nm())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
ab(a,b){var s,r
A.X(a).i("x(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.a0(a))}return!1},
aj(a,b){var s,r
A.X(a).i("x(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.a0(a))}return!0},
bw(a,b){var s,r,q,p,o,n=A.X(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.rD()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.e2()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.di(b,2))
if(p>0)this.eV(a,p)},
aS(a){return this.bw(a,null)},
eV(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bn(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.A(a[s],b))return s}return-1},
N(a,b){var s
for(s=0;s<a.length;++s)if(J.A(a[s],b))return!0
return!1},
gG(a){return a.length===0},
q(a){return A.ml(a,"[","]")},
gp(a){return new J.c9(a,a.length,A.X(a).i("c9<1>"))},
gE(a){return A.ec(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.af(b,0,null,"newLength",null))
if(b>a.length)A.X(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.e(A.h1(a,b))
return a[b]},
m(a,b,c){A.X(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.h1(a,b))
a[b]=c},
$iak:1,
$iv:1,
$id:1,
$il:1}
J.ff.prototype={
fQ(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fr(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.hC.prototype={}
J.c9.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.Z(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iq:1}
J.cf.prototype={
av(a,b){var s
A.aH(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gbU(b)
if(this.gbU(a)===s)return 0
if(this.gbU(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbU(a){return a===0?1/a<0:a<0},
t(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aZ(""+a+".toInt()"))},
ap(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.aZ(""+a+".ceil()"))},
aO(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.aZ(""+a+".floor()"))},
an(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aZ(""+a+".round()"))},
S(a,b,c){if(this.av(b,c)>0)throw A.e(A.c5(b))
if(this.av(a,b)<0)return b
if(this.av(a,c)>0)return c
return a},
aB(a,b){var s
if(b>20)throw A.e(A.af(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gbU(a))return"-"+s
return s},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gE(a){var s,r,q,p,o=a|0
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
cU(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dq(a,b)},
a5(a,b){return(a|0)===a?a/b|0:this.dq(a,b)},
dq(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aZ("Result of truncating division is "+A.I(s)+": "+A.I(a)+" ~/ "+b))},
ae(a,b){if(b<0)throw A.e(A.c5(b))
return b>31?0:a<<b>>>0},
f0(a,b){return b>31?0:a<<b>>>0},
c3(a,b){var s
if(b<0)throw A.e(A.c5(b))
if(a>0)s=this.bj(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
v(a,b){var s
if(a>0)s=this.bj(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aE(a,b){if(0>b)throw A.e(A.c5(b))
return this.bj(a,b)},
bj(a,b){return b>31?0:a>>>b},
ga4(a){return A.bJ(t.q)},
$ib3:1,
$io:1,
$ip:1}
J.cV.prototype={
e3(a){return-a},
gdI(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a5(q,4294967296)
s+=32}return s-Math.clz32(q)},
ga4(a){return A.bJ(t.S)},
$iS:1,
$ic:1}
J.dW.prototype={
ga4(a){return A.bJ(t.V)},
$iS:1}
J.bR.prototype={
dA(a,b){return new A.fU(b,a,0)},
fk(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.bc(a,r-s)},
e5(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cW){s=b.e
s=!(s==null?b.e=b.eu():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.eA(a,b)}},
eA(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.n1(b,a),s=s.gp(s),r=0,q=1;s.l();){p=s.gn()
o=p.gc4()
n=p.gbN()
q=n-o
if(q===0&&r===o)continue
B.c.u(m,this.aT(a,r,o))
r=n}if(r<a.length||q>0)B.c.u(m,this.bc(a,r))
return m},
aT(a,b,c){return a.substring(b,A.bX(b,c,a.length))},
bc(a,b){return this.aT(a,b,null)},
dX(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.qa(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.qb(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aa(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.aO)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cO(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aa(c,s)+a},
fB(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
N(a,b){return A.u_(a,b,0)},
av(a,b){var s
A.as(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
q(a){return a},
gE(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga4(a){return A.bJ(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.e(A.h1(a,b))
return a[b]},
$iak:1,
$iS:1,
$ib3:1,
$ihS:1,
$in:1}
A.c_.prototype={
u(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.F(b))
B.c.u(this.b,s)
this.a=this.a+s.length},
bY(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.px()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.c.bk(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.Z)(s),++o,p=m){n=s[o]
m=p+n.length
B.f.au(q,p,m,n)}l.a=0
B.c.bk(s)
return q},
gk(a){return this.a},
$ipR:1}
A.c0.prototype={
gp(a){return new A.dt(J.M(this.gaM()),A.f(this).i("dt<1,2>"))},
gk(a){return J.ah(this.gaM())},
gG(a){return J.n8(this.gaM())},
am(a,b){var s=A.f(this)
return A.ds(J.cM(this.gaM(),b),s.c,s.y[1])},
Z(a,b){return A.f(this).y[1].a(J.h9(this.gaM(),b))},
N(a,b){return J.n4(this.gaM(),b)},
q(a){return J.bK(this.gaM())}}
A.dt.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iq:1}
A.ca.prototype={
gaM(){return this.a}}
A.em.prototype={$iv:1}
A.el.prototype={
h(a,b){return this.$ti.y[1].a(J.U(this.a,b))},
m(a,b,c){var s=this.$ti
J.dm(this.a,b,s.c.a(s.y[1].a(c)))},
a8(a,b,c,d,e){var s=this.$ti
J.pN(this.a,b,c,A.ds(s.i("d<2>").a(d),s.y[1],s.c),e)},
au(a,b,c,d){return this.a8(0,b,c,d,0)},
$iv:1,
$il:1}
A.bm.prototype={
bK(a,b){return new A.bm(this.a,this.$ti.i("@<1>").H(b).i("bm<1,2>"))},
gaM(){return this.a}}
A.bc.prototype={
cv(a,b,c){return new A.bc(this.a,this.$ti.i("@<1,2>").H(b).H(c).i("bc<1,2,3,4>"))},
A(a){return this.a.A(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
O(a,b){var s=this.$ti
this.a.O(0,new A.bc(s.i("w<3,4>").a(b),s.i("bc<3,4,1,2>")))},
a_(a,b){this.a.a_(0,new A.hg(this,this.$ti.i("~(3,4)").a(b)))},
ga0(){var s=this.$ti
return A.ds(this.a.ga0(),s.c,s.y[2])},
gaC(){var s=this.$ti
return A.ds(this.a.gaC(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gG(a){var s=this.a
return s.gG(s)},
gaI(){var s=this.a.gaI(),r=this.$ti.i("R<3,4>"),q=A.f(s)
return A.hK(s,q.H(r).i("1(d.E)").a(new A.hf(this)),q.i("d.E"),r)}}
A.hg.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.hf.prototype={
$1(a){var s=this.a.$ti
s.i("R<1,2>").a(a)
return new A.R(s.y[2].a(a.a),s.y[3].a(a.b),s.i("R<3,4>"))},
$S(){return this.a.$ti.i("R<3,4>(R<1,2>)")}}
A.bS.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.ai.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.i3.prototype={}
A.v.prototype={}
A.a6.prototype={
gp(a){var s=this
return new A.ci(s,s.gk(s),A.f(s).i("ci<a6.E>"))},
gG(a){return this.gk(this)===0},
N(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.A(r.Z(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.a0(r))}return!1},
aj(a,b){var s,r,q=this
A.f(q).i("x(a6.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.Z(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.a0(q))}return!0},
ab(a,b){var s,r,q=this
A.f(q).i("x(a6.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.Z(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.a0(q))}return!1},
b5(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.I(p.Z(0,0))
if(o!==p.gk(p))throw A.e(A.a0(p))
for(r=s,q=1;q<o;++q){r=r+b+A.I(p.Z(0,q))
if(o!==p.gk(p))throw A.e(A.a0(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.I(p.Z(0,q))
if(o!==p.gk(p))throw A.e(A.a0(p))}return r.charCodeAt(0)==0?r:r}},
b1(a,b){return this.e8(0,A.f(this).i("x(a6.E)").a(b))},
aP(a,b,c){var s=A.f(this)
return new A.b4(this,s.H(c).i("1(a6.E)").a(b),s.i("@<a6.E>").H(c).i("b4<1,2>"))},
br(a,b){var s,r,q,p=this
A.f(p).i("a6.E(a6.E,a6.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.ax())
r=p.Z(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.Z(0,q))
if(s!==p.gk(p))throw A.e(A.a0(p))}return r},
am(a,b){return A.d5(this,b,null,A.f(this).i("a6.E"))},
aA(a,b){var s=A.m(this,A.f(this).i("a6.E"))
return s},
b_(a){return this.aA(0,!0)}}
A.bz.prototype={
cV(a,b,c,d){var s,r=this.b
A.ar(r,"start")
s=this.c
if(s!=null){A.ar(s,"end")
if(r>s)throw A.e(A.af(r,0,s,"start",null))}},
geB(){var s=J.ah(this.a),r=this.c
if(r==null||r>s)return s
return r},
gf1(){var s=J.ah(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.ah(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
Z(a,b){var s=this,r=s.gf1()+b
if(b<0||r>=s.geB())throw A.e(A.fc(b,s.gk(0),s,null,"index"))
return J.h9(s.a,r)},
am(a,b){var s,r,q=this
A.ar(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bo(q.$ti.i("bo<1>"))
return A.d5(q.a,s,r,q.$ti.c)},
fL(a,b){var s,r,q,p=this
A.ar(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.d5(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.d5(p.a,r,q,p.$ti.c)}},
aA(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.L(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.hB(0,n):J.nn(0,n)}r=A.e_(s,m.Z(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.c.m(r,q,m.Z(n,o+q))
if(m.gk(n)<l)throw A.e(A.a0(p))}return r},
b_(a){return this.aA(0,!0)}}
A.ci.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.L(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.a0(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.Z(q,s);++r.c
return!0},
$iq:1}
A.bu.prototype={
gp(a){var s=this.a
return new A.cj(s.gp(s),this.b,A.f(this).i("cj<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gG(a){var s=this.a
return s.gG(s)},
Z(a,b){var s=this.a
return this.b.$1(s.Z(s,b))}}
A.cb.prototype={$iv:1}
A.cj.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iq:1}
A.b4.prototype={
gk(a){return J.ah(this.a)},
Z(a,b){return this.b.$1(J.h9(this.a,b))}}
A.Y.prototype={
gp(a){return new A.bE(J.M(this.a),this.b,this.$ti.i("bE<1>"))},
aP(a,b,c){var s=this.$ti
return new A.bu(this,s.H(c).i("1(2)").a(b),s.i("@<1>").H(c).i("bu<1,2>"))}}
A.bE.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iq:1}
A.bp.prototype={
gp(a){return new A.dL(J.M(this.a),this.b,B.ac,this.$ti.i("dL<1,2>"))}}
A.dL.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.M(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iq:1}
A.bx.prototype={
am(a,b){A.dq(b,"count",t.S)
A.ar(b,"count")
return new A.bx(this.a,this.b+b,A.f(this).i("bx<1>"))},
gp(a){var s=this.a
return new A.ef(s.gp(s),this.b,A.f(this).i("ef<1>"))}}
A.cS.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
am(a,b){A.dq(b,"count",t.S)
A.ar(b,"count")
return new A.cS(this.a,this.b+b,this.$ti)},
$iv:1}
A.ef.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iq:1}
A.bo.prototype={
gp(a){return B.ac},
gG(a){return!0},
gk(a){return 0},
Z(a,b){throw A.e(A.af(b,0,0,"index",null))},
N(a,b){return!1},
aj(a,b){this.$ti.i("x(1)").a(b)
return!0},
ab(a,b){this.$ti.i("x(1)").a(b)
return!1},
b1(a,b){this.$ti.i("x(1)").a(b)
return this},
aP(a,b,c){this.$ti.H(c).i("1(2)").a(b)
return new A.bo(c.i("bo<0>"))},
am(a,b){A.ar(b,"count")
return this},
aA(a,b){var s=J.hB(0,this.$ti.c)
return s},
b_(a){return this.aA(0,!0)}}
A.dJ.prototype={
l(){return!1},
gn(){throw A.e(A.ax())},
$iq:1}
A.ce.prototype={
gk(a){return J.ah(this.a)},
gG(a){return J.n8(this.a)},
Z(a,b){return new A.N(b+this.b,J.h9(this.a,b))},
N(a,b){var s,r,q,p=null,o=null,n=!1
if(t.ei.b(b)){s=b.a
if(A.cJ(s)){A.j(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.c5()
n=J.cM(this.a,p-this.b)
q=n.gp(n)
return q.l()&&J.A(q.gn(),o)}return!1},
am(a,b){A.dq(b,"count",t.S)
A.ar(b,"count")
return new A.ce(J.cM(this.a,b),b+this.b,A.f(this).i("ce<1>"))},
gp(a){return new A.aj(J.M(this.a),this.b,A.f(this).i("aj<1>"))}}
A.cR.prototype={
N(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.ei.b(b)){s=b.a
if(A.cJ(s)){A.j(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.c5()
q=o-this.b
m=this.a
p=J.L(m)
return q<p.gk(m)&&J.A(p.Z(m,q),n)}return!1},
am(a,b){A.dq(b,"count",t.S)
A.ar(b,"count")
return new A.cR(J.cM(this.a,b),this.b+b,this.$ti)},
$iv:1}
A.aj.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.N(this.b+s,this.a.gn()):A.t(A.ax())},
$iq:1}
A.aB.prototype={}
A.bZ.prototype={
m(a,b,c){A.f(this).i("bZ.E").a(c)
throw A.e(A.aZ("Cannot modify an unmodifiable list"))},
a8(a,b,c,d,e){A.f(this).i("d<bZ.E>").a(d)
throw A.e(A.aZ("Cannot modify an unmodifiable list"))},
au(a,b,c,d){return this.a8(0,b,c,d,0)}}
A.d7.prototype={}
A.eF.prototype={}
A.N.prototype={$r:"+(1,2)",$s:1}
A.ex.prototype={$r:"+dictionary,jpeg(1,2)",$s:2}
A.cG.prototype={$r:"+dots,jpeg(1,2)",$s:3}
A.dc.prototype={$r:"+height,width(1,2)",$s:4}
A.cH.prototype={$r:"+(1,2,3)",$s:5}
A.cP.prototype={
cv(a,b,c){var s=A.f(this)
return A.nw(this,s.c,s.y[1],b,c)},
gG(a){return this.gk(this)===0},
q(a){return A.mp(this)},
m(a,b,c){var s=A.f(this)
s.c.a(b)
s.y[1].a(c)
A.ng()},
O(a,b){A.f(this).i("w<1,2>").a(b)
A.ng()},
gaI(){return new A.c2(this.fl(),A.f(this).i("c2<R<1,2>>"))},
fl(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaI(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga0(),o=o.gp(o),n=A.f(s),m=n.y[1],n=n.i("R<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.R(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
dV(a,b,c,d){var s=A.D(c,d)
this.a_(0,new A.hm(this,A.f(this).H(c).H(d).i("R<1,2>(3,4)").a(b),s))
return s},
$iw:1}
A.hm.prototype={
$2(a,b){var s=A.f(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.f(this.a).i("~(1,2)")}}
A.aE.prototype={
gk(a){return this.b.length},
gdc(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
a_(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.gdc()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga0(){return new A.cD(this.gdc(),this.$ti.i("cD<1>"))},
gaC(){return new A.cD(this.b,this.$ti.i("cD<2>"))}}
A.cD.prototype={
gk(a){return this.a.length},
gG(a){return 0===this.a.length},
gp(a){var s=this.a
return new A.bF(s,s.length,this.$ti.i("bF<1>"))}}
A.bF.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iq:1}
A.bf.prototype={
aL(){var s=this,r=s.$map
if(r==null){r=new A.cg(s.$ti.i("cg<1,2>"))
A.p_(s.a,r)
s.$map=r}return r},
A(a){return this.aL().A(a)},
h(a,b){return this.aL().h(0,b)},
a_(a,b){this.$ti.i("~(1,2)").a(b)
this.aL().a_(0,b)},
ga0(){var s=this.aL()
return new A.V(s,A.f(s).i("V<1>"))},
gaC(){var s=this.aL()
return new A.am(s,A.f(s).i("am<2>"))},
gk(a){return this.aL().a}}
A.cQ.prototype={
u(a,b){A.f(this).c.a(b)
A.pY()}}
A.be.prototype={
gk(a){return this.b},
gG(a){return this.b===0},
gbV(a){return this.b!==0},
gp(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bF(s,s.length,r.$ti.i("bF<1>"))},
N(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.br.prototype={
gk(a){return this.a.length},
gG(a){return this.a.length===0},
gbV(a){return this.a.length!==0},
gp(a){var s=this.a
return new A.bF(s,s.length,this.$ti.i("bF<1>"))},
aL(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cg(o.$ti.i("cg<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.Z)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
N(a,b){return this.aL().A(b)}}
A.fd.prototype={
P(a,b){if(b==null)return!1
return b instanceof A.cU&&this.a.P(0,b.a)&&A.mP(this)===A.mP(b)},
gE(a){return A.hN(this.a,A.mP(this),B.z,B.z)},
q(a){var s=B.c.b5([A.bJ(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+s+">")}}
A.cU.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.tN(A.kU(this.a),this.$ti)}}
A.hX.prototype={
$0(){return B.b.aO(1000*this.a.now())},
$S:17}
A.ee.prototype={}
A.i9.prototype={
az(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.ea.prototype={
q(a){return"Null check operator used on a null value"}}
A.fi.prototype={
q(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fD.prototype={
q(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.hM.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dK.prototype={}
A.ez.prototype={
q(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibY:1}
A.aA.prototype={
q(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.pg(r==null?"unknown":r)+"'"},
$ibq:1,
gfT(){return this},
$C:"$1",
$R:1,
$D:null}
A.eS.prototype={$C:"$0",$R:0}
A.eT.prototype={$C:"$2",$R:2}
A.fB.prototype={}
A.fz.prototype={
q(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.pg(s)+"'"}}
A.cO.prototype={
P(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cO))return!1
return this.$_target===b.$_target&&this.a===b.a},
gE(a){return(A.h4(this.a)^A.ec(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fr(this.a)+"'")}}
A.fw.prototype={
q(a){return"RuntimeError: "+this.a}}
A.aW.prototype={
gk(a){return this.a},
gG(a){return this.a===0},
ga0(){return new A.V(this,A.f(this).i("V<1>"))},
gaC(){return new A.am(this,A.f(this).i("am<2>"))},
gaI(){return new A.aN(this,A.f(this).i("aN<1,2>"))},
A(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.ft(a)},
ft(a){var s=this.d
if(s==null)return!1
return this.bo(this.cX(s,a),a)>=0},
O(a,b){A.f(this).i("w<1,2>").a(b).a_(0,new A.hE(this))},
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
s=this.cX(q,a)
r=this.bo(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.f(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.cW(s==null?q.b=q.ck():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.cW(r==null?q.c=q.ck():r,b,c)}else q.fw(b,c)},
fw(a,b){var s,r,q,p,o=this,n=A.f(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.ck()
r=o.bT(a)
q=s[r]
if(q==null)s[r]=[o.cl(a,b)]
else{p=o.bo(q,a)
if(p>=0)q[p].b=b
else q.push(o.cl(a,b))}},
aQ(a,b){var s=this
if(typeof b=="string")return s.dk(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.dk(s.c,b)
else return s.fv(b)},
fv(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bT(a)
r=n[s]
q=o.bo(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.dt(p)
if(r.length===0)delete n[s]
return p.b},
a_(a,b){var s,r,q=this
A.f(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.a0(q))
s=s.c}},
cW(a,b,c){var s,r=A.f(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.cl(b,c)
else s.b=c},
dk(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.dt(s)
delete a[b]
return s.b},
dd(){this.r=this.r+1&1073741823},
cl(a,b){var s=this,r=A.f(s),q=new A.hF(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.dd()
return q},
dt(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.dd()},
bT(a){return J.aJ(a)&1073741823},
cX(a,b){return a[this.bT(b)]},
bo(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.A(a[r].a,b))return r
return-1},
q(a){return A.mp(this)},
ck(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$imo:1}
A.hE.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.f(this.a).i("~(1,2)")}}
A.hF.prototype={}
A.V.prototype={
gk(a){return this.a.a},
gG(a){return this.a.a===0},
gp(a){var s=this.a
return new A.J(s,s.r,s.e,this.$ti.i("J<1>"))},
N(a,b){return this.a.A(b)},
a_(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.e(A.a0(s))
r=r.c}}}
A.J.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a0(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iq:1}
A.am.prototype={
gk(a){return this.a.a},
gG(a){return this.a.a===0},
gp(a){var s=this.a
return new A.al(s,s.r,s.e,this.$ti.i("al<1>"))},
a_(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.e(A.a0(s))
r=r.c}}}
A.al.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a0(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iq:1}
A.aN.prototype={
gk(a){return this.a.a},
gG(a){return this.a.a===0},
gp(a){var s=this.a
return new A.dY(s,s.r,s.e,this.$ti.i("dY<1,2>"))}}
A.dY.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a0(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.R(s.a,s.b,r.$ti.i("R<1,2>"))
r.c=s.c
return!0}},
$iq:1}
A.cg.prototype={
bT(a){return A.tt(a)&1073741823},
bo(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.A(a[r].a,b))return r
return-1}}
A.lz.prototype={
$1(a){return this.a(a)},
$S:52}
A.lA.prototype={
$2(a,b){return this.a(a,b)},
$S:45}
A.lB.prototype={
$1(a){return this.a(A.as(a))},
$S:50}
A.aR.prototype={
q(a){return this.ds(!1)},
ds(a){var s,r,q,p,o,n=this.eG(),m=this.cg(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.nW(o):l+A.I(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
eG(){var s,r=this.$s
while($.j3.length<=r)B.c.u($.j3,null)
s=$.j3[r]
if(s==null){s=this.es()
B.c.m($.j3,r,s)}return s},
es(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.hA(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.c.m(j,q,r[s])}}j=A.qe(j,!1,k)
j.$flags=3
return j}}
A.bG.prototype={
cg(){return[this.a,this.b]},
P(a,b){if(b==null)return!1
return b instanceof A.bG&&this.$s===b.$s&&J.A(this.a,b.a)&&J.A(this.b,b.b)},
gE(a){return A.hN(this.$s,this.a,this.b,B.z)}}
A.db.prototype={
cg(){return[this.a,this.b,this.c]},
P(a,b){var s=this
if(b==null)return!1
return b instanceof A.db&&s.$s===b.$s&&J.A(s.a,b.a)&&J.A(s.b,b.b)&&J.A(s.c,b.c)},
gE(a){var s=this
return A.hN(s.$s,s.a,s.b,s.c)}}
A.cW.prototype={
q(a){return"RegExp/"+this.a+"/"+this.b.flags},
gde(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.np(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
eu(){var s,r=this.a
if(!B.j.N(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cH(a){var s=this.b.exec(a)
if(s==null)return null
return new A.es(s)},
dA(a,b){return new A.fF(this,b,0)},
eE(a,b){var s,r=this.gde()
if(r==null)r=A.eG(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.es(s)},
$ihS:1,
$iqw:1}
A.es.prototype={
gc4(){return this.b.index},
gbN(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$icZ:1,
$ied:1}
A.fF.prototype={
gp(a){return new A.fG(this.a,this.b,this.c)}}
A.fG.prototype={
gn(){var s=this.d
return s==null?t.cz.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.eE(l,s)
if(p!=null){m.d=p
o=p.gbN()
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
A.fA.prototype={
gbN(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.e(A.i1(b,null))
return this.c},
$icZ:1,
gc4(){return this.a}}
A.fU.prototype={
gp(a){return new A.fV(this.a,this.b,this.c)}}
A.fV.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fA(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iq:1}
A.iC.prototype={
eR(){var s=this.b
if(s===this)throw A.e(A.nr(""))
return s}}
A.bU.prototype={
ga4(a){return B.cB},
bJ(a,b,c){A.bI(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
dG(a){return this.bJ(a,0,null)},
dE(a,b,c){A.bI(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
bI(a,b,c){A.bI(a,b,c)
if(c==null)c=B.a.a5(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dF(a){return this.bI(a,0,null)},
bH(a,b,c){A.bI(a,b,c)
c=B.a.a5(a.byteLength-b,4)
return new Float32Array(a,b,c)},
dD(a){return this.bH(a,0,null)},
bG(a,b,c){var s
A.bI(a,b,c)
s=new DataView(a,b)
return s},
dB(a){return this.bG(a,0,null)},
$iS:1,
$ibU:1,
$idr:1}
A.d_.prototype={$id_:1}
A.e6.prototype={
gI(a){if(((a.$flags|0)&2)!==0)return new A.h_(a.buffer)
else return a.buffer},
eN(a,b,c,d){var s=A.af(b,0,c,d,null)
throw A.e(s)},
d2(a,b,c,d){if(b>>>0!==b||b>c)this.eN(a,b,c,d)}}
A.h_.prototype={
bJ(a,b,c){var s=A.ny(this.a,b,c)
s.$flags=3
return s},
dG(a){return this.bJ(0,0,null)},
dE(a,b,c){var s=A.ql(this.a,b,c)
s.$flags=3
return s},
bI(a,b,c){var s=A.qm(this.a,b,c)
s.$flags=3
return s},
dF(a){return this.bI(0,0,null)},
bH(a,b,c){var s=A.qj(this.a,b,c)
s.$flags=3
return s},
dD(a){return this.bH(0,0,null)},
bG(a,b,c){var s=A.qh(this.a,b,c)
s.$flags=3
return s},
dB(a){return this.bG(0,0,null)},
$idr:1}
A.e0.prototype={
ga4(a){return B.cC},
$iS:1,
$imk:1}
A.ao.prototype={
gk(a){return a.length},
dm(a,b,c,d,e){var s,r,q=a.length
this.d2(a,b,q,"start")
this.d2(a,c,q,"end")
if(b>c)throw A.e(A.af(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.aD(e,null))
r=d.length
if(r-e<s)throw A.e(A.T("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iak:1,
$iaM:1}
A.bV.prototype={
h(a,b){A.bH(b,a,a.length)
return a[b]},
m(a,b,c){A.a2(c)
a.$flags&2&&A.i(a)
A.bH(b,a,a.length)
a[b]=c},
a8(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.i(a,5)
if(t.d4.b(d)){this.dm(a,b,c,d,e)
return}this.cT(a,b,c,d,e)},
au(a,b,c,d){return this.a8(a,b,c,d,0)},
$iv:1,
$id:1,
$il:1}
A.aP.prototype={
m(a,b,c){A.j(c)
a.$flags&2&&A.i(a)
A.bH(b,a,a.length)
a[b]=c},
a8(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.eB.b(d)){this.dm(a,b,c,d,e)
return}this.cT(a,b,c,d,e)},
au(a,b,c,d){return this.a8(a,b,c,d,0)},
$iv:1,
$id:1,
$il:1}
A.e1.prototype={
ga4(a){return B.cD},
$iS:1,
$ihq:1}
A.e2.prototype={
ga4(a){return B.cE},
$iS:1,
$ihr:1}
A.e3.prototype={
ga4(a){return B.cF},
h(a,b){A.bH(b,a,a.length)
return a[b]},
$iS:1,
$ihx:1}
A.e4.prototype={
ga4(a){return B.cG},
h(a,b){A.bH(b,a,a.length)
return a[b]},
$iS:1,
$ihy:1}
A.e5.prototype={
ga4(a){return B.cH},
h(a,b){A.bH(b,a,a.length)
return a[b]},
$iS:1,
$ihz:1}
A.e7.prototype={
ga4(a){return B.cJ},
h(a,b){A.bH(b,a,a.length)
return a[b]},
$iS:1,
$iib:1}
A.e8.prototype={
ga4(a){return B.cK},
h(a,b){A.bH(b,a,a.length)
return a[b]},
$iS:1,
$id6:1}
A.e9.prototype={
ga4(a){return B.cL},
gk(a){return a.length},
h(a,b){A.bH(b,a,a.length)
return a[b]},
$iS:1,
$iic:1}
A.ck.prototype={
ga4(a){return B.cM},
gk(a){return a.length},
h(a,b){A.bH(b,a,a.length)
return a[b]},
cS(a,b,c){return new Uint8Array(a.subarray(b,A.mB(b,c,a.length)))},
c6(a,b){return this.cS(a,b,null)},
$iS:1,
$ick:1,
$iK:1}
A.et.prototype={}
A.eu.prototype={}
A.ev.prototype={}
A.ew.prototype={}
A.b6.prototype={
i(a){return A.eD(v.typeUniverse,this,a)},
H(a){return A.oi(v.typeUniverse,this,a)}}
A.fL.prototype={}
A.fX.prototype={
q(a){return A.aC(this.a,null)}}
A.fK.prototype={
q(a){return this.a}}
A.dd.prototype={$ibB:1}
A.iz.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:27}
A.iy.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:76}
A.iA.prototype={
$0(){this.a.$0()},
$S:24}
A.iB.prototype={
$0(){this.a.$0()},
$S:24}
A.j6.prototype={
ef(a,b){if(self.setTimeout!=null)self.setTimeout(A.di(new A.j7(this,b),0),a)
else throw A.e(A.aZ("`setTimeout()` not found."))}}
A.j7.prototype={
$0(){this.b.$0()},
$S:4}
A.fH.prototype={
cz(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.d0(a)
else{s=r.a
if(q.i("cc<1>").b(a))s.d1(a)
else s.d3(a)}},
cA(a,b){var s
if(b==null)b=A.he(a)
s=this.a
if(this.b)s.cb(new A.aU(a,b))
else s.c9(new A.aU(a,b))}}
A.jA.prototype={
$1(a){return this.a.$2(0,a)},
$S:13}
A.jB.prototype={
$2(a,b){this.a.$2(1,new A.dK(a,t.l.a(b)))},
$S:64}
A.kO.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:67}
A.cI.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
eW(a,b){var s,r,q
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
o.d=null}q=o.eW(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.oc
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
o.a=A.oc
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.T("sync*"))}return!1},
dw(a){var s,r,q=this
if(a instanceof A.c2){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.c.u(r,q.a)
q.a=s
return 2}else{q.d=J.M(a)
return 2}},
$iq:1}
A.c2.prototype={
gp(a){return new A.cI(this.a(),this.$ti.i("cI<1>"))}}
A.aU.prototype={
q(a){return A.I(this.a)},
$ia_:1,
gba(){return this.b}}
A.fJ.prototype={
cA(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.T("Future already completed"))
s.c9(A.rC(a,b))},
dL(a){return this.cA(a,null)}}
A.ek.prototype={
cz(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.T("Future already completed"))
s.d0(r.i("1/").a(a))}}
A.cB.prototype={
fF(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.cr(s,t.bO.a(this.d),a.a,t.y,t.K)},
fp(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.B.b(q))p=l.eX(l,q,m,a.b,o,n,t.l)
else p=l.cr(l,t.A.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.bV.b(A.bk(s))){if((r.c&1)!==0)throw A.e(A.aD("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aD("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ad.prototype={
dW(a,b,c){var s,r,q,p=this.$ti
p.H(c).i("1/(2)").a(a)
s=$.a4
if(s===B.I){if(b!=null&&!t.B.b(b)&&!t.A.b(b))throw A.e(A.cN(b,"onError",u.c))}else{r=p.c
a=s.dj(s,c.i("@<0/>").H(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.t2(b,s)}q=new A.ad(s,c.i("ad<0>"))
r=b==null?1:3
this.c8(new A.cB(q,r,a,b,p.i("@<1>").H(c).i("cB<1,2>")))
return q},
dr(a,b,c){var s,r=this.$ti
r.H(c).i("1/(2)").a(a)
s=new A.ad($.a4,c.i("ad<0>"))
this.c8(new A.cB(s,19,a,b,r.i("@<1>").H(c).i("cB<1,2>")))
return s},
f_(a){this.a=this.a&1|16
this.c=a},
bz(a){this.a=a.a&30|this.a&1
this.c=a.c},
c8(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.c8(a)
return}r.bz(s)}q=r.b
q.bi(q,new A.iF(r,a))}},
dg(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.dg(a)
return}m.bz(n)}l.a=m.bD(a)
s=m.b
s.bi(s,new A.iJ(l,m))}},
bC(){var s=t.F.a(this.c)
this.c=null
return this.bD(s)},
bD(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
d3(a){var s,r=this
r.$ti.c.a(a)
s=r.bC()
r.a=8
r.c=a
A.d8(r,s)},
er(a){var s=this.bC()
this.bz(a)
A.d8(this,s)},
cb(a){var s=this.bC()
this.f_(a)
A.d8(this,s)},
d0(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("cc<1>").b(a)){this.d1(a)
return}this.ei(a)},
ei(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bi(s,new A.iH(r,a))},
d1(a){A.mt(this.$ti.i("cc<1>").a(a),this,!1)
return},
c9(a){var s
this.a^=2
s=this.b
s.bi(s,new A.iG(this,a))},
$icc:1}
A.iF.prototype={
$0(){A.d8(this.a,this.b)},
$S:4}
A.iJ.prototype={
$0(){A.d8(this.b,this.a.a)},
$S:4}
A.iI.prototype={
$0(){A.mt(this.a.a,this.b,!0)},
$S:4}
A.iH.prototype={
$0(){this.a.d3(this.b)},
$S:4}
A.iG.prototype={
$0(){this.a.cb(this.b)},
$S:4}
A.iM.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dl(p,t.fO.a(q.d),t.z)}catch(o){s=A.bk(o)
r=A.dk(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.he(q)
n=k.a
n.c=new A.aU(q,p)
q=n}q.b=!0
return}if(j instanceof A.ad&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.ad){m=k.b.a
l=new A.ad(m.b,m.$ti)
j.dW(new A.iN(l,m),new A.iO(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:4}
A.iN.prototype={
$1(a){this.a.er(this.b)},
$S:27}
A.iO.prototype={
$2(a,b){A.eG(a)
t.l.a(b)
this.a.cb(new A.aU(a,b))},
$S:69}
A.iL.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.cr(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.bk(k)
r=A.dk(k)
q=s
p=r
if(p==null)p=A.he(q)
o=this.a
o.c=new A.aU(q,p)
o.b=!0}},
$S:4}
A.iK.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.fF(s)&&p.a.e!=null){p.c=p.a.fp(s)
p.b=!1}}catch(o){r=A.bk(o)
q=A.dk(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.he(p)
m=l.b
m.c=new A.aU(p,n)
p=m}p.b=!0}},
$S:4}
A.fI.prototype={}
A.fT.prototype={}
A.ii.prototype={
fa(a,b){return new A.ij(this,this.eT(this,b.i("0()").a(a),b),b)},
h(a,b){var s,r
while(!1){s=null.gh_(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
da(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.t5(b,c)
return}r=s.gcP()
q=r.gfX()
p=$.a4
try{$.a4=q
s.fo(r,r.gcm(),a,b,c)
$.a4=p}catch(m){o=A.bk(m)
n=A.dk(m)
$.a4=p
l=b===o?c:n
q.da(r,o,l)}},
dl(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.a4
if(r===a)return b.$0()
s=r
$.a4=a
try{r=b.$0()
return r}finally{$.a4=s}q=null.gcP()
return null.fY(q,q.gcm(),a,b)},
cr(a,b,c,d,e){var s,r,q
d.i("@<0>").H(e).i("1(2)").a(b)
e.a(c)
r=$.a4
if(r===a)return b.$1(c)
s=r
$.a4=a
try{r=b.$1(c)
return r}finally{$.a4=s}q=null.gcP()
return null.fo(q,q.gcm(),a,b,c)},
eX(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").H(f).H(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.a4
if(r===a)return b.$2(c,d)
s=r
$.a4=a
try{r=b.$2(c,d)
return r}finally{$.a4=s}q=null.gcP()
return null.fZ(q,q.gcm(),a,b,c,d)},
eT(a,b,c){c.i("0()").a(b)
return b},
dj(a,b,c,d){c.i("@<0>").H(d).i("1(2)").a(b)
return b},
di(a,b,c,d,e){c.i("@<0>").H(d).H(e).i("1(2,3)").a(b)
return b},
eC(a,b,c){return null},
bi(a,b){A.t6(a,t.M.a(b))
return}}
A.ij.prototype={
$0(){var s=this.a
return s.dl(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.kq.prototype={
$0(){A.q2(this.a,this.b)},
$S:4}
A.d9.prototype={
gk(a){return this.a},
gG(a){return this.a===0},
ga0(){return new A.cC(this,this.$ti.i("cC<1>"))},
gaC(){var s=this.$ti
return A.hK(new A.cC(this,s.i("cC<1>")),new A.iQ(this),s.c,s.y[1])},
A(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.ew(a)},
ew(a){var s=this.d
if(s==null)return!1
return this.b3(this.d9(s,a),a)>=0},
O(a,b){this.$ti.i("w<1,2>").a(b).a_(0,new A.iP(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.o7(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.o7(q,b)
return r}else return this.eI(b)},
eI(a){var s,r,q=this.d
if(q==null)return null
s=this.d9(q,a)
r=this.b3(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.d_(s==null?m.b=A.mu():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.d_(r==null?m.c=A.mu():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.mu()
p=A.h4(b)&1073741823
o=q[p]
if(o==null){A.mv(q,p,[b,c]);++m.a
m.e=null}else{n=m.b3(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
a_(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.d5()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.a0(m))}},
d5(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.e_(i.a,null,!1,t.z)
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
d_(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.mv(a,b,c)},
d9(a,b){return a[A.h4(b)&1073741823]}}
A.iQ.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.iP.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.da.prototype={
b3(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.cC.prototype={
gk(a){return this.a.a},
gG(a){return this.a.a===0},
gp(a){var s=this.a
return new A.eo(s,s.d5(),this.$ti.i("eo<1>"))},
N(a,b){return this.a.A(b)}}
A.eo.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.a0(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iq:1}
A.b_.prototype={
eP(){return new A.b_(A.f(this).i("b_<1>"))},
gp(a){var s=this,r=new A.cE(s,s.r,A.f(s).i("cE<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gG(a){return this.a===0},
gbV(a){return this.a!==0},
N(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.ev(b)},
ev(a){var s=this.d
if(s==null)return!1
return this.b3(s[this.d4(a)],a)>=0},
u(a,b){var s,r,q=this
A.f(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cZ(s==null?q.b=A.mw():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cZ(r==null?q.c=A.mw():r,b)}else return q.eg(b)},
eg(a){var s,r,q,p=this
A.f(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.mw()
r=p.d4(a)
q=s[r]
if(q==null)s[r]=[p.ca(a)]
else{if(p.b3(q,a)>=0)return!1
q.push(p.ca(a))}return!0},
cZ(a,b){A.f(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.ca(b)
return!0},
eo(){this.r=this.r+1&1073741823},
ca(a){var s,r=this,q=new A.fM(A.f(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.eo()
return q},
d4(a){return J.aJ(a)&1073741823},
b3(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.A(a[r].a,b))return r
return-1},
$ins:1}
A.fM.prototype={}
A.cE.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.a0(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iq:1}
A.z.prototype={
gp(a){return new A.ci(a,this.gk(a),A.ae(a).i("ci<z.E>"))},
Z(a,b){return this.h(a,b)},
gG(a){return this.gk(a)===0},
N(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.A(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.a0(a))}return!1},
ab(a,b){var s,r
A.ae(a).i("x(z.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.a0(a))}return!1},
b1(a,b){var s=A.ae(a)
return new A.Y(a,s.i("x(z.E)").a(b),s.i("Y<z.E>"))},
aP(a,b,c){var s=A.ae(a)
return new A.b4(a,s.H(c).i("1(z.E)").a(b),s.i("@<z.E>").H(c).i("b4<1,2>"))},
bO(a,b,c){var s=A.ae(a)
return new A.bp(a,s.H(c).i("d<1>(z.E)").a(b),s.i("@<z.E>").H(c).i("bp<1,2>"))},
am(a,b){return A.d5(a,b,null,A.ae(a).i("z.E"))},
aA(a,b){var s,r,q,p,o=this
if(o.gG(a)){s=J.hB(0,A.ae(a).i("z.E"))
return s}r=o.h(a,0)
q=A.e_(o.gk(a),r,!0,A.ae(a).i("z.E"))
for(p=1;p<o.gk(a);++p)B.c.m(q,p,o.h(a,p))
return q},
b_(a){return this.aA(a,!0)},
bK(a,b){return new A.bm(a,A.ae(a).i("@<z.E>").H(b).i("bm<1,2>"))},
b4(a,b,c,d){var s,r,q=A.ae(a)
q.i("z.E?").a(d)
s=d==null?q.i("z.E").a(d):d
A.bX(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
a8(a,b,c,d,e){var s,r,q,p,o
A.ae(a).i("d<z.E>").a(d)
A.bX(b,c,this.gk(a))
s=c-b
if(s===0)return
A.ar(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.cM(d,e).aA(0,!1)
r=0}p=J.L(q)
if(r+s>p.gk(q))throw A.e(A.nm())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
au(a,b,c,d){return this.a8(a,b,c,d,0)},
dP(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.A(this.h(a,s),b))return s
return-1},
bn(a,b){return this.dP(a,b,0)},
b7(a,b,c){A.ae(a).i("d<z.E>").a(c)
this.au(a,b,b+c.length,c)},
q(a){return A.ml(a,"[","]")},
$iv:1,
$id:1,
$il:1}
A.E.prototype={
cv(a,b,c){var s=A.f(this)
return A.nw(this,s.i("E.K"),s.i("E.V"),b,c)},
a_(a,b){var s,r,q,p=A.f(this)
p.i("~(E.K,E.V)").a(b)
for(s=this.ga0(),s=s.gp(s),p=p.i("E.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
O(a,b){A.f(this).i("w<E.K,E.V>").a(b).a_(0,new A.hH(this))},
fR(a,b,c){var s,r=this,q=A.f(r)
q.i("E.K").a(a)
q.i("E.V(E.V)").a(b)
q.i("E.V()?").a(c)
if(r.A(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("E.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.cN(a,"key","Key not in map."))},
gaI(){var s=this.ga0(),r=A.f(this).i("R<E.K,E.V>"),q=A.f(s)
return A.hK(s,q.H(r).i("1(d.E)").a(new A.hI(this)),q.i("d.E"),r)},
dV(a,b,c,d){var s,r,q,p,o,n=A.f(this)
n.H(c).H(d).i("R<1,2>(E.K,E.V)").a(b)
s=A.D(c,d)
for(r=this.ga0(),r=r.gp(r),n=n.i("E.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
A(a){return this.ga0().N(0,a)},
gk(a){var s=this.ga0()
return s.gk(s)},
gG(a){var s=this.ga0()
return s.gG(s)},
gaC(){return new A.eq(this,A.f(this).i("eq<E.K,E.V>"))},
q(a){return A.mp(this)},
$iw:1}
A.hH.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.i("E.K").a(a),r.i("E.V").a(b))},
$S(){return A.f(this.a).i("~(E.K,E.V)")}}
A.hI.prototype={
$1(a){var s=this.a,r=A.f(s)
r.i("E.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("E.V").a(s)
return new A.R(a,s,r.i("R<E.K,E.V>"))},
$S(){return A.f(this.a).i("R<E.K,E.V>(E.K)")}}
A.hJ.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.I(a)
r.a=(r.a+=s)+": "
s=A.I(b)
r.a+=s},
$S:71}
A.eq.prototype={
gk(a){var s=this.a
return s.gk(s)},
gG(a){var s=this.a
return s.gG(s)},
gp(a){var s=this.a,r=s.ga0()
return new A.er(r.gp(r),s,this.$ti.i("er<1,2>"))}}
A.er.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iq:1}
A.bw.prototype={
gG(a){return this.gk(this)===0},
gbV(a){return this.gk(this)!==0},
O(a,b){var s
for(s=J.M(A.f(this).i("d<1>").a(b));s.l();)this.u(0,s.gn())},
aP(a,b,c){var s=A.f(this)
return new A.cb(this,s.H(c).i("1(2)").a(b),s.i("@<1>").H(c).i("cb<1,2>"))},
q(a){return A.ml(this,"{","}")},
b1(a,b){var s=A.f(this)
return new A.Y(this,s.i("x(1)").a(b),s.i("Y<1>"))},
br(a,b){var s,r
A.f(this).i("1(1,1)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.ax())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
aj(a,b){var s
A.f(this).i("x(1)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
ab(a,b){var s
A.f(this).i("x(1)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
am(a,b){return A.o1(this,b,A.f(this).c)},
Z(a,b){var s,r
A.ar(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.fc(b,b-r,this,null,"index"))},
$iv:1,
$id:1,
$iaY:1}
A.ey.prototype={
cB(a){var s,r,q,p=this,o=p.eP()
for(s=A.ep(p,p.r,A.f(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.N(0,q))o.u(0,q)}return o}}
A.fZ.prototype={
a3(a){var s,r,q=a.length,p=A.bX(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.cN(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.fY.prototype={
a3(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bX(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.ht("Invalid value in input: "+p,null,null))
return this.ey(a,0,r)}}return A.eh(a,0,r)},
ey(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.ft((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.eR.prototype={$ibh:1}
A.du.prototype={}
A.a7.prototype={
bb(a){A.f(this).i("bh<a7.T>").a(a)
throw A.e(A.aZ("This converter does not support chunked conversions: "+this.q(0)))}}
A.eY.prototype={}
A.hv.prototype={
q(a){return"element"}}
A.f3.prototype={
ex(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.by("")
if(r>b)q.a+=B.j.aT(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.j.aT(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.fj.prototype={
bL(a){var s
t.L.a(a)
s=B.bo.a3(a)
return s}}
A.fl.prototype={}
A.fk.prototype={}
A.fE.prototype={
a3(a){var s,r,q,p=a.length,o=A.bX(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.j9(s)
if(r.eH(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.cu()}return B.f.cS(s,0,r.b)}}
A.j9.prototype={
cu(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
f8(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.cu()
return!1}},
eH(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.f8(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cu()}else if(n<=2047){m=k.b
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
A.eX.prototype={
$0(){var s=this
return A.t(A.aD("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:20}
A.aK.prototype={
P(a,b){if(b==null)return!1
return b instanceof A.aK&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gE(a){return A.hN(this.a,this.b,B.z,B.z)},
av(a,b){var s
t.dy.a(b)
s=B.a.av(this.a,b.a)
if(s!==0)return s
return B.a.av(this.b,b.b)},
fP(){var s=this
if(s.c)return s
return new A.aK(s.a,s.b,!0)},
q(a){var s=this,r=A.nh(A.fq(s)),q=A.bn(A.nT(s)),p=A.bn(A.nP(s)),o=A.bn(A.nQ(s)),n=A.bn(A.nS(s)),m=A.bn(A.nU(s)),l=A.hn(A.nR(s)),k=s.b,j=k===0?"":A.hn(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
fO(){var s=this,r=A.fq(s)>=-9999&&A.fq(s)<=9999?A.nh(A.fq(s)):A.q0(A.fq(s)),q=A.bn(A.nT(s)),p=A.bn(A.nP(s)),o=A.bn(A.nQ(s)),n=A.bn(A.nS(s)),m=A.bn(A.nU(s)),l=A.hn(A.nR(s)),k=s.b,j=k===0?"":A.hn(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ib3:1}
A.iD.prototype={
q(a){return this.b2()}}
A.a_.prototype={
gba(){return A.qp(this)}}
A.eP.prototype={
q(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.hp(s)
return"Assertion failed"}}
A.bB.prototype={}
A.b2.prototype={
gce(){return"Invalid argument"+(!this.a?"(s)":"")},
gcd(){return""},
q(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.I(p),n=s.gce()+q+o
if(!s.a)return n
return n+s.gcd()+": "+A.hp(s.gcI())},
gcI(){return this.b}}
A.d4.prototype={
gcI(){return A.mA(this.b)},
gce(){return"RangeError"},
gcd(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.I(q):""
else if(q==null)s=": Not greater than or equal to "+A.I(r)
else if(q>r)s=": Not in inclusive range "+A.I(r)+".."+A.I(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.I(r)
return s}}
A.fb.prototype={
gcI(){return A.j(this.b)},
gce(){return"RangeError"},
gcd(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.ei.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.fC.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.cA.prototype={
q(a){return"Bad state: "+this.a}}
A.eV.prototype={
q(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.hp(s)+"."}}
A.fm.prototype={
q(a){return"Out of Memory"},
gba(){return null},
$ia_:1}
A.eg.prototype={
q(a){return"Stack Overflow"},
gba(){return null},
$ia_:1}
A.iE.prototype={
q(a){return"Exception: "+this.a}}
A.hs.prototype={
q(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.j.aT(e,0,75)+"..."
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
k=""}return g+l+B.j.aT(e,i,j)+k+"\n"+B.j.aa(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.I(f)+")"):g}}
A.d.prototype={
bK(a,b){return A.ds(this,A.f(this).i("d.E"),b)},
aP(a,b,c){var s=A.f(this)
return A.hK(this,s.H(c).i("1(d.E)").a(b),s.i("d.E"),c)},
b1(a,b){var s=A.f(this)
return new A.Y(this,s.i("x(d.E)").a(b),s.i("Y<d.E>"))},
bO(a,b,c){var s=A.f(this)
return new A.bp(this,s.H(c).i("d<1>(d.E)").a(b),s.i("@<d.E>").H(c).i("bp<1,2>"))},
N(a,b){var s
for(s=this.gp(this);s.l();)if(J.A(s.gn(),b))return!0
return!1},
br(a,b){var s,r
A.f(this).i("d.E(d.E,d.E)").a(b)
s=this.gp(this)
if(!s.l())throw A.e(A.ax())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
aj(a,b){var s
A.f(this).i("x(d.E)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
b5(a,b){var s,r,q=this.gp(this)
if(!q.l())return""
s=J.bK(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.bK(q.gn())
while(q.l())}else{r=s
do r=r+b+J.bK(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
ab(a,b){var s
A.f(this).i("x(d.E)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aA(a,b){var s=A.f(this).i("d.E")
if(b)s=A.m(this,s)
else{s=A.m(this,s)
s.$flags=1
s=s}return s},
b_(a){return this.aA(0,!0)},
gk(a){var s,r=this.gp(this)
for(s=0;r.l();)++s
return s},
gG(a){return!this.gp(this).l()},
am(a,b){return A.o1(this,b,A.f(this).i("d.E"))},
gaw(a){var s=this.gp(this)
if(!s.l())throw A.e(A.ax())
return s.gn()},
gaJ(a){var s,r=this.gp(this)
if(!r.l())throw A.e(A.ax())
do s=r.gn()
while(r.l())
return s},
fm(a,b,c){var s,r=A.f(this)
r.i("x(d.E)").a(b)
r.i("d.E()?").a(c)
for(r=this.gp(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
Z(a,b){var s,r
A.ar(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.fc(b,b-r,this,null,"index"))},
q(a){return A.q7(this,"(",")")}}
A.en.prototype={
Z(a,b){var s=this.a
if(0>b||b>=s)A.t(A.fc(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.R.prototype={
q(a){return"MapEntry("+A.I(this.a)+": "+A.I(this.b)+")"}}
A.a8.prototype={
gE(a){return A.k.prototype.gE.call(this,0)},
q(a){return"null"}}
A.k.prototype={$ik:1,
P(a,b){return this===b},
gE(a){return A.ec(this)},
q(a){return"Instance of '"+A.fr(this)+"'"},
ga4(a){return A.tG(this)},
toString(){return this.q(this)}}
A.fW.prototype={
q(a){return""},
$ibY:1}
A.i7.prototype={
gfi(){var s,r=this.b
if(r==null)r=$.mr.$0()
s=r-this.a
if($.mX()===1e6)return s
return s*1000}}
A.cz.prototype={
gp(a){return new A.fv(this.a)}}
A.fv.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.rk(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iq:1}
A.by.prototype={
gk(a){return this.a.length},
q(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hL.prototype={
q(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.lJ.prototype={
$1(a){var s,r,q,p
if(A.oF(a))return a
s=this.a
if(s.A(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga0(),s=s.gp(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.hf.b(a)){p=[]
s.m(0,a,p)
B.c.O(p,J.mh(a,this,t.z))
return p}else return a},
$S:22}
A.lT.prototype={
$1(a){return this.a.cz(this.b.i("0/?").a(a))},
$S:13}
A.lU.prototype={
$1(a){if(a==null)return this.a.dL(new A.hL(a===undefined))
return this.a.dL(a)},
$S:13}
A.l2.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.oE(a))return a
s=this.a
a.toString
if(s.A(a))return s.h(0,a)
if(a instanceof Date)return new A.aK(A.ni(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.aD("structured clone of RegExp",null))
if(a instanceof Promise)return A.pa(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.D(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.at(o),q=s.gp(o);q.l();)n.push(A.oU(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.j(a.length)
for(s=J.L(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:22}
A.iS.prototype={
ed(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aZ("No source of cryptographically secure random numbers available."))},
fG(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.qv("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.j(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.eO(B.bD.gI(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.eZ.prototype={}
A.aL.prototype={
P(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.aL){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gE(a){return A.u(this.a)},
q(a){return A.rw(this.a)}}
A.dI.prototype={$ibh:1}
A.cd.prototype={
a3(a){var s,r,q,p
t.L.a(a)
s=new A.dI()
r=this.bb(s)
if(r.w)A.t(A.T("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.cY(a,0,p)
r.aY()
p=s.a
p.toString
return p}}
A.f2.prototype={
cY(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.f.a8(r,s,o,a,p)
n.e=o
return}B.f.a8(r,s,q,a,p)
p+=q-s
n.cq()}},
cq(){var s,r=this,q=r.f,p=r.c,o=B.a_===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.i(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.dY(q)},
aY(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.t(A.aZ("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.i(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.f.b4(s,q,p,0)
j.cq()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.f.b4(s,r,n,0)
m=B.a.a5(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.a_===s
p=n+4
k=r.$flags|0
if(s===B.H){k&2&&A.i(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.i(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.cq()
j.e=0
s=j.a
r=j.ej()
if(s.a!=null)A.t(A.T("add may only be called once."))
s.a=new A.aL(r)},
ej(){var s,r,q,p,o,n,m
if(this.b===$.pk())return J.bl(B.p.gI(this.gcC()))
s=this.gcC()
r=s.byteLength
q=new Uint8Array(r)
p=J.h8(B.f.gI(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.fN.prototype={
bb(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.F(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.fO(s,r,a,B.H,J.h8(B.f.gI(q)),q,p,8)}}
A.fP.prototype={
dY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
A.fO.prototype={
gcC(){return this.y}}
A.fQ.prototype={
bb(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.F(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.fx(s,r,q,a,B.H,J.h8(B.f.gI(p)),p,o,16)}}
A.fR.prototype={
bb(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.F(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.fy(s,r,q,a,B.H,J.h8(B.f.gI(p)),p,o,16)}}
A.fS.prototype={
gcC(){return J.mg(B.p.gI(this.y),0,this.gdM())},
dY(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
B.p.au(r,12,28,q)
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
i=$.pz()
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
A.fx.prototype={
gdM(){return 12}}
A.fy.prototype={
gdM(){return 16}}
A.W.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iq:1}
A.bd.prototype={
b2(){return"ChannelOrder."+this.b}}
A.dv.prototype={
Y(){return new A.dv(new Uint16Array(A.F(this.a)))},
gK(){return B.F},
gk(a){return this.a.length},
gJ(){return 1},
gR(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.bN(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gF(){var s,r=this.a
if(!B.y.gG(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.ac
s=s!=null?s:A.au()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gM(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gL(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gV(){return this.gB()/1},
gW(){return this.a.length===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dw.prototype={
Y(){return new A.dw(new Float32Array(A.F(this.a)))},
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
gF(){var s=this.a
if(!B.x.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gV(){return this.gB()/1},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.x.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dx.prototype={
Y(){return new A.dx(new Float64Array(A.F(this.a)))},
gK(){return B.D},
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
gF(){var s=this.a
if(!B.a6.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gV(){return this.gB()/1},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.a6.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dy.prototype={
Y(){return new A.dy(new Int16Array(A.F(this.a)))},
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
gF(){var s=this.a
if(!B.a7.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gB()/32767},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.a7.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dz.prototype={
Y(){return new A.dz(new Int32Array(A.F(this.a)))},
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
gF(){var s=this.a
if(!B.S.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gB()/2147483647},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.S.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dA.prototype={
Y(){return new A.dA(new Int8Array(A.F(this.a)))},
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
gF(){var s=this.a
if(!B.a8.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gB()/127},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.a8.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dB.prototype={
Y(){var s=this.b
s===$&&A.P()
return new A.dB(this.a,s)},
gK(){return B.A},
gJ(){return 1},
gR(){return null},
aU(a){var s
if(a<this.a){s=this.b
s===$&&A.P()
s=B.a.aE(s,7-a)&1}else s=0
return s},
ep(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.P()
this.b=b!==0?(s|B.a.ae(1,a))>>>0:(s&~(B.a.ae(1,a)&255))>>>0},
h(a,b){return this.aU(b)},
m(a,b,c){return this.ep(b,c)},
gF(){return this.aU(0)},
gM(){return this.aU(this.a===2?0:1)},
gL(){return this.aU(this.a===2?0:2)},
gB(){return this.aU(this.a===2?1:3)},
gV(){return this.aU(this.a===2?1:3)/1},
gW(){return this.a===2?this.aU(0):A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1,
gk(a){return this.a}}
A.dC.prototype={
Y(){return new A.dC(new Uint16Array(A.F(this.a)))},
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
gF(){var s=this.a
if(!B.y.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gB()/65535},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.y.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dD.prototype={
Y(){var s=this.b
s===$&&A.P()
return new A.dD(this.a,s)},
gK(){return B.B},
gJ(){return 3},
gR(){return null},
aV(a){var s
if(a<this.a){s=this.b
s===$&&A.P()
s=B.a.aE(s,6-(a<<1>>>0))&3}else s=0
return s},
eq(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.as,a)
s=B.as[a]
r=B.b.t(b)
q=this.b
q===$&&A.P()
this.b=(q&s|B.a.ae(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.aV(b)},
m(a,b,c){return this.eq(b,c)},
gF(){return this.aV(0)},
gM(){return this.aV(this.a===2?0:1)},
gL(){return this.aV(this.a===2?0:2)},
gB(){return this.aV(this.a===2?1:3)},
gV(){return this.aV(this.a===2?1:3)/3},
gW(){return this.a===2?this.aV(0):A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1,
gk(a){return this.a}}
A.dE.prototype={
Y(){return new A.dE(new Uint32Array(A.F(this.a)))},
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
gF(){var s=this.a
if(!B.p.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gV(){return this.gB()/4294967295},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.p.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dF.prototype={
Y(){return new A.dF(this.a,new Uint8Array(A.F(this.b)))},
gK(){return B.E},
gJ(){return 15},
gR(){return null},
aW(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.aE(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.aE(s[1],4-((a&1)<<2))&15}}return s},
eY(a,b){var s,r,q,p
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
m(a,b,c){return this.eY(b,c)},
gF(){return this.aW(0)},
gM(){return this.aW(this.a===2?0:1)},
gL(){return this.aW(this.a===2?0:2)},
gB(){return this.aW(this.a===2?1:3)},
gV(){return this.aW(this.a===2?1:3)/15},
gW(){return this.a===2?this.aW(0):A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1,
gk(a){return this.a}}
A.dG.prototype={
Y(){return new A.dG(new Uint8Array(A.F(this.a)))},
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
gF(){var s=this.a
if(!B.f.gG(s)){if(0>=s.length)return A.a(s,0)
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
gB(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
gV(){return this.gB()/255},
gW(){var s=this.a,r=s.length
if(r===2)if(!B.f.gG(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gp(a){return new A.W(this)},
P(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gE(b)
r=A.m(this,A.f(this).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.dH.prototype={
Y(){return new A.dH(this.a)},
gK(){return B.n},
gk(a){return 4},
gJ(){return 255},
gR(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.bj((this.a&B.a.f0(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gF(){return this.h(0,0)},
gM(){return this.h(0,1)},
gL(){return this.h(0,2)},
gB(){return this.h(0,3)},
gV(){return this.gB()/255},
gW(){return A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===q.gk(q)){s=b.gE(b)
r=A.m(q,A.f(q).i("d.E"))
s=s===A.u(r)}return s},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
$iy:1}
A.eW.prototype={
gB(){return 255},
gV(){return 1},
gk(a){return 3}}
A.av.prototype={
b2(){return"Format."+this.b}}
A.f0.prototype={
bu(a){var s=$.pB()
if(!s.A(a))return"<unknown>"
return s.h(0,a).a},
q(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.J(s,s.r,s.e,A.f(s).i("J<1>")),q=t.S,p=t.r,o=t.N,n=t.b,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.J(l,l.r,l.e,A.f(l).i("J<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.bu(j)+"\n"):m+("\t"+e.bu(j)+": "+i.q(0)+"\n")}for(l=k.b.a,j=new A.J(l,l.r,l.e,A.f(l).i("J<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.A(h))l.m(0,h,new A.bO(A.D(q,p),new A.bs(A.D(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.J(h,h.r,h.e,A.f(h).i("J<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.bu(f)+"\n"):m+("\t"+e.bu(f)+": "+i.q(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
ar(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.a9(19789)
a8.a9(42)
a8.aR(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.bO(A.D(t.S,t.r),new A.bs(A.D(t.N,t.b))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.f.gG(q)&&r!=null
if(p){r.m(0,513,A.nk(0))
r.m(0,514,A.nk(q.length))}else if(r!=null){o=r.a
o.aQ(0,513)
o.aQ(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.J(s,s.r,s.e,A.f(s).i("J<1>"));o.l();){m=o.d
if(m!=="ifd0")B.c.u(n,m)}o=t.N
m=t.S
l=A.D(o,m)
for(k=n.length,j=t.r,i=t.b,h=8,g=0;g<n.length;n.length===k||(0,A.Z)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.A("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.bP(c))}else e.a.aQ(0,34665)
if(d.A("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.bP(c))}else e.a.aQ(0,40965)
if(d.A("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.bP(c))}else e.a.aQ(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.al(e,e.r,e.e,A.f(e).i("al<2>"));e.l();){c=e.d
b=c.gaK().a
if(!(b<14))return A.a(B.v,b)
a=B.v[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.J(d,d.r,d.e,A.f(d).i("J<1>")),c=f+".";e.l();){b=e.d
if(!d.A(b))d.m(0,b,new A.bO(A.D(m,j),new A.bs(A.D(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.al(a0,a0.r,a0.e,A.f(a0).i("al<2>"));b.l();){a0=b.d
a2=a0.gaK().a
if(!(a2<14))return A.a(B.v,a2)
a=B.v[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).b8(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.A("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.b8(c)}if(e.A("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.b8(c)}if(e.A("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.b8(c)}d=l.h(0,f)
d.toString
a6.du(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.aR(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.aR(d)}a6.dv(a8,a5)
for(d=new A.J(e,e.r,e.e,A.f(e).i("J<1>")),c=f+".";d.l();){b=d.d
if(!e.A(b))e.m(0,b,new A.bO(A.D(m,j),new A.bs(A.D(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.du(a8,a0,b+2+12*a0.a.a+4)
a8.aR(0)
a6.dv(a8,a0)}}if(p)a8.dZ(q)
a8.b=a7},
du(a,b,c){var s,r,q,p,o,n,m=b.a
a.a9(m.a)
for(m=new A.J(m,m.r,m.e,A.f(m).i("J<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gaK()===B.G?B.l:r.gaK()
o=q&&r.gaK()===B.G?1:r.gk(r)
a.a9(s)
a.a9(p.a)
a.aR(o)
s=r.gaK().a
if(!(s<14))return A.a(B.v,s)
n=B.v[s]*r.gk(r)
if(n<=4){r.ar(a)
while(n<4){a.D(0);++n}}else{a.aR(c)
c+=n}}return c},
dv(a,b){var s,r,q
for(s=b.a,s=new A.al(s,s.r,s.e,A.f(s).i("al<2>"));s.l();){r=s.d
q=r.gaK().a
if(!(q<14))return A.a(B.v,q)
if(B.v[q]*r.gk(r)>4)r.ar(a)}}}
A.f1.prototype={}
A.bs.prototype={
gG(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.al(r,r.r,r.e,A.f(r).i("al<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gG(0)))return!1}return!0},
h(a,b){var s
A.as(b)
s=this.a
if(!s.A(b))s.m(0,b,new A.bO(A.D(t.S,t.r),new A.bs(A.D(t.N,t.b))))
s=s.h(0,b)
s.toString
return s}}
A.bO.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.bQ.prototype={
b2(){return"IfdValueType."+this.b}}
A.cT.prototype={
q(a){return""},
P(a,b){var s=this
if(b==null)return!1
return b instanceof A.cT&&s.gaK()===b.gaK()&&s.gk(s)===b.gk(b)&&s.gE(s)===b.gE(b)},
gE(a){return 0},
b8(a){}}
A.bP.prototype={
gaK(){return B.l},
gk(a){return this.a.length},
P(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bP){s=this.a
r=b.a
s=s.length===r.length&&A.u(s)===A.u(r)}else s=!1
return s},
gE(a){return A.u(this.a)},
b8(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
ar(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.aR(r[s])},
q(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.I(s)
return s}}
A.ho.prototype={}
A.fh.prototype={
b2(){return"JpegChroma."+this.b}}
A.hD.prototype={
e4(a){a=B.a.t(B.a.S(a,1,100))
if(this.Q===a)return
this.eL(a<50?B.b.aO(5000/a):B.a.aO(200-a*2))
this.Q=a},
fj(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gc1()<1||b3.gbS()<1||b3.a==null)A.t(A.nl("Cannot encode an empty image"))
s=A.nz(!0)
b2.aN(s,216)
b2.aN(s,224)
s.a9(16)
s.D(74)
s.D(70)
s.D(73)
s.D(70)
s.D(0)
s.D(1)
s.D(1)
s.D(0)
s.a9(1)
s.a9(1)
s.D(0)
s.D(0)
r=b3.e
b2.f6(s,r==null?b3.e=new A.f0(A.D(t.N,t.b)):r)
b2.f5(s)
r=b3.gc1()
q=b3.gbS()
b2.aN(s,192)
s.a9(17)
s.D(8)
s.a9(q)
s.a9(r)
s.D(3)
s.D(1)
r=b4===B.a3
s.D(r?17:34)
s.D(0)
s.D(2)
s.D(17)
s.D(1)
s.D(3)
s.D(17)
s.D(1)
b2.f4(s)
b2.aN(s,218)
s.a9(12)
s.D(3)
s.D(1)
s.D(0)
s.D(2)
s.D(17)
s.D(3)
s.D(17)
s.D(0)
s.D(63)
s.D(0)
b2.at=b2.as=0
p=b3.gc1()
o=b3.gbS()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.bd(b3,g,h,p,o,n,m,l,B.J)
f=b2.e
f===$&&A.P()
e=b2.r
e===$&&A.P()
k=b2.aD(s,n,r,k,f,e)
e=b2.f
e===$&&A.P()
f=b2.w
f===$&&A.P()
j=b2.aD(s,m,q,j,e,f)
i=b2.aD(s,l,q,i,b2.f,b2.w)}}else{r=t.h4
n=J.hA(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.hA(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.hA(4,r)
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
b2.d7(c,a,a3,a6,a9)
b2.d7(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.P()
a7=b2.r
a7===$&&A.P()
k=b2.aD(s,a8,r,b2.aD(s,a5,r,b2.aD(s,a2,r,b2.aD(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.P()
b0=b2.w
b0===$&&A.P()
j=b2.aD(s,c,q,j,a7,b0)
i=b2.aD(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.aH(s,B.a.ae(1,b1)-1,b1)
b2.aN(s,217)
return J.eO(B.f.gI(s.c),0,s.a)},
bd(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gK()===B.n){s=a.a
s=(s==null?c:s.gR())==null&&a.gcM()>=3}else s=!1
if(s){s=a.a
this.ek(J.bl(s.gI(s)),a.a.gak(),a.gcM(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.al(m,n,q)
if(q==null)q=new A.d3()
l=q.gR()
l=l==null?c:l.gK()
k=(l==null?q.gK():l)!==B.n?q.ai(B.n):q
j=B.b.t(k.gF())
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
d=B.a.v(l+e+s[d],16)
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
l=B.a.v(d+e+s[l],16)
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
d=B.a.v(l+e+s[d],16)
a5.$flags&2&&A.i(a5)
if(!(p<64))return A.a(a5,p)
a5[p]=d-128}},
ek(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
a=B.a.v(g+b+a0[a],16)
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
g=B.a.v(a+b+a0[g],16)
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
a=B.a.v(g+b+a0[a],16)
b3.$flags&2&&A.i(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
d7(a,b,c,d,e){var s,r,q,p,o,n,m,l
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
aN(a,b){a.D(255)
a.D(b&255)},
eL(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.aO((B.bt[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.R[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.aO((B.bq[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.R[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.R,i)
f=B.R[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.at[h]
c=B.at[g]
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
eM(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
eF(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
f6(a,b){var s,r
if(b.gG(0))return
s=A.nz(!1)
b.ar(s)
r=J.eO(B.f.gI(s.c),0,s.a)
this.aN(a,225)
a.a9(r.length+8)
a.aR(1165519206)
a.a9(0)
a.dZ(r)},
f5(a){var s,r,q
this.aN(a,219)
a.a9(132)
a.D(0)
for(s=this.a,r=0;r<64;++r)a.D(s[r])
a.D(1)
for(s=this.b,q=0;q<64;++q)a.D(s[q])},
f4(a){var s,r,q,p,o,n,m,l
this.aN(a,196)
a.a9(418)
a.D(0)
for(s=0;s<16;){++s
a.D(B.aA[s])}for(r=0;r<=11;++r)a.D(B.Z[r])
a.D(16)
for(q=0;q<16;){++q
a.D(B.ar[q])}for(p=0;p<=161;++p)a.D(B.au[p])
a.D(1)
for(o=0;o<16;){++o
a.D(B.ay[o])}for(n=0;n<=11;++n)a.D(B.Z[n])
a.D(17)
for(m=0;m<16;){++m
a.D(B.av[m])}for(l=0;l<=161;++l)a.D(B.az[l])},
aD(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.eF(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.R[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.aH(a,a2.a[0],a2.b[0])
else{n=B.a.gdI(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.aH(a,q[n],a2.b[n])
e.aH(a,A.qc(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.aH(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.v(j,4)
for(h=1;h<=i;++h)e.aH(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.gdI(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.aH(a,q[f],p[f])
e.aH(a,g>0?g:g+B.a.ae(1,n)-1,n)
l=k+1}if(m!==63)e.aH(a,q[0],p[0])
return s},
aH(a,b,c){var s,r,q=this
q.as=(B.a.ae(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.aE(q.as,s)&255
a.D(r)
if(r===255)a.D(0)}q.as=(q.as&B.a.ae(1,s)-1)>>>0}}
A.iR.prototype={
gk(a){return this.b}}
A.hu.prototype={
b2(){return"FrameType."+this.b}}
A.dN.prototype={
eb(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.c.u(d===$?e.x=A.b([],t.cd):d,e)
if(a8>4)throw A.e(A.nl("An Image can only have 1-4 channels."))
if(a8===3)a9=B.a1
else if(a8===4)a9=B.a0
else{s=a8===1?B.al:B.ak
a9=s}if(a8===1)a9=B.al
else if(a8===2)a9=B.ak
else if(a8===3){if(a9!==B.a1&&a9!==B.aj)a9=B.a1}else if(a8===4)if(a9!==B.ag&&a9!==B.a0&&a9!==B.ah&&a9!==B.ai)a9=B.a0
if(b4<0||a5<0)A.t(A.aD("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.ez(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bl(s.gI(s))
q=J.eO(b,c,null)
if(a1===B.A)b2=B.b.ap(b4*a8/8)
else if(a1===B.B){s=B.b.ap(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.E)s=B.b.ap(s/2)
else{p=B.bC.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gak()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.f.au(r,m,m+n,A.az(q,l,l+n))
if(a8===3&&a9===B.aj)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gF()
j.sF(j.gL())
j.sL(i)}else{s=a8===4
if(s&&a9===B.ah)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gF()
h=j.gM()
g=j.gL()
j.sF(j.gB())
j.sM(g)
j.sL(h)
j.sB(i)}else if(s&&a9===B.ai)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gF()
h=j.gM()
g=j.gL()
j.sF(j.gB())
j.sM(i)
j.sL(h)
j.sB(g)}else if(s&&a9===B.ag)for(s=e.a,s=s.gp(s);s.l();){j=s.gn()
i=j.gF()
h=j.gM()
g=j.gL()
f=j.gB()
j.sF(g)
j.sM(h)
j.sL(i)
j.sB(f)}}},
ez(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.ap(a*d/8)
r=new A.dO(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/8)
r=new A.dO(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.ap(a*(d<<1>>>0)/8)
r=new A.dQ(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/4)
r=new A.dQ(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.ap(a*1.5):B.b.ap(a/2)
r=new A.dR(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ap(a/2)
r=new A.dR(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.dS(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.dS(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.dP(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.dP(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.fa(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.f9(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.f7(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.f8(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.f4(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.f5(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.f6(new Float64Array(a*b*4*d),a,b,d)
break}},
q(a){var s=this
return"Image("+s.gc1()+", "+s.gbS()+", "+s.gK().b+", "+s.gcM()+")"},
gc1(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gbS(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gK(){var s=this.a
s=s==null?null:s.gK()
return s==null?B.n:s},
gp(a){var s=this.a
return s.gp(s)},
gcM(){var s=this.a
s=s==null?null:s.gR()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aw.prototype={
gR(){return null}}
A.f4.prototype={
gK(){return B.F},
gI(a){return B.y.gI(this.d)},
gak(){return this.a*this.c*2},
gp(a){return A.nB(this)},
gk(a){return this.d.byteLength},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cn)||c.d!==this)c=A.nB(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.f5.prototype={
gK(){return B.C},
gI(a){return B.x.gI(this.d)},
gp(a){return A.nC(this)},
gk(a){return this.d.byteLength},
gak(){return this.a*this.c*4},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.co)||c.d!==this)c=A.nC(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.f6.prototype={
gK(){return B.D},
gI(a){return B.a6.gI(this.d)},
gk(a){return this.d.byteLength},
gp(a){return A.nD(this)},
gak(){return this.a*this.c*8},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cp)||c.d!==this)c=A.nD(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.f7.prototype={
gK(){return B.P},
gI(a){return B.a7.gI(this.d)},
gp(a){return A.nE(this)},
gk(a){return this.d.byteLength},
gak(){return this.a*this.c*2},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cq)||c.d!==this)c=A.nE(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.f8.prototype={
gK(){return B.Q},
gI(a){return B.S.gI(this.d)},
gak(){return this.a*this.c*4},
gp(a){return A.nF(this)},
gk(a){return this.d.byteLength},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cr)||c.d!==this)c=A.nF(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.f9.prototype={
gK(){return B.O},
gI(a){return B.a8.gI(this.d)},
gak(){return this.a*this.c},
gp(a){return A.nG(this)},
gk(a){return this.d.byteLength},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cs)||c.d!==this)c=A.nG(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.dO.prototype={
fU(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.h5()
this.d=s},
gK(){return B.A},
gk(a){var s=this.d
s===$&&A.P()
return s.byteLength},
gJ(){var s=this.f
s=s==null?null:s.gJ()
return s==null?1:s},
gI(a){var s=this.d
s===$&&A.P()
return B.f.gI(s)},
gp(a){return A.nH(this)},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.ct)||c.f!==this)c=A.nH(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.a.v(s,3)
c.d=s&7
return c},
q(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gak(){return this.e},
gR(){return this.f}}
A.dP.prototype={
gK(){return B.M},
gI(a){return B.y.gI(this.d)},
gJ(){var s=this.e
s=s==null?null:s.gJ()
return s==null?65535:s},
gak(){return this.a*this.c*2},
gp(a){return A.nI(this)},
gk(a){return this.d.byteLength},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cu)||c.d!==this)c=A.nI(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gR(){return this.e}}
A.dQ.prototype={
fV(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.h5()
this.d=s},
gK(){return B.B},
gI(a){var s=this.d
s===$&&A.P()
return B.f.gI(s)},
gp(a){return A.nJ(this)},
gk(a){var s=this.d
s===$&&A.P()
return s.byteLength},
gJ(){var s=this.f
s=s==null?null:s.gJ()
return s==null?3:s},
al(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cv)||c.f!==this)c=A.nJ(this)
c.a=a
c.b=b
s=c.gdJ()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.a.v(q,3)
c.d=q&7
return c},
q(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gak(){return this.e},
gR(){return this.f}}
A.fa.prototype={
gK(){return B.N},
gI(a){return B.p.gI(this.d)},
gak(){return this.a*this.c*4},
gp(a){return A.nK(this)},
gk(a){return this.d.byteLength},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cw)||c.d!==this)c=A.nK(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.dR.prototype={
fW(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.h5()
this.d=s},
gK(){return B.E},
gI(a){var s=this.d
s===$&&A.P()
return B.f.gI(s)},
gp(a){return A.nL(this)},
gk(a){var s=this.d
s===$&&A.P()
return s.byteLength},
gJ(){var s=this.f
s=s==null?null:s.gJ()
return s==null?15:s},
al(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cx)||c.e!==this)c=A.nL(this)
c.a=a
c.b=b
s=c.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.a.v(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.a.v(a*r,3)}c.c=s
s=a*r
c.d=r>7?s&4:s&7
return c},
q(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gak(){return this.e},
gR(){return this.f}}
A.dS.prototype={
gK(){return B.n},
gI(a){return B.f.gI(this.d)},
gak(){return this.a*this.c},
gp(a){return A.nM(this)},
gk(a){return this.d.byteLength},
gJ(){var s=this.e
s=s==null?null:s.gJ()
return s==null?255:s},
al(a,b,c){var s,r
if(c==null||!(c instanceof A.cy)||c.d!==this)c=A.nM(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gR(){return this.e}}
A.cn.prototype={
Y(){var s=this
return new A.cn(s.a,s.b,s.c,s.d)},
gK(){return B.F},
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
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.bN(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gF(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.ac
r=r!=null?r:A.au()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sF(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.bN(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ac
s=s!=null?s:A.au()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ac
s=s!=null?s:A.au()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sM(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bN(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.bN(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gL(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ac
s=s!=null?s:A.au()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ac
s=s!=null?s:A.au()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sL(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.bN(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.bN(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ac
s=s!=null?s:A.au()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.ac
s=s!=null?s:A.au()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.bN(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.bN(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gV(){return this.gB()/1},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cn){s=A.m(n,A.f(n).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=J.L(b)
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
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.co.prototype={
Y(){var s=this
return new A.co(s.a,s.b,s.c,s.d)},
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
gF(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sF(a){var s,r=this.d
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
gB(){var s=this.d,r=s.c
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
sB(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gV(){return this.gB()/1},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.co){s=A.m(n,A.f(n).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=J.L(b)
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
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cp.prototype={
Y(){var s=this
return new A.cp(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gR(){return null},
gJ(){return 1},
gK(){return B.D},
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
gF(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sF(a){var s,r=this.d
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
gB(){var s=this.d,r=s.c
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
sB(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gV(){return this.gB()/1},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cp){s=A.m(n,A.f(n).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=J.L(b)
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
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cq.prototype={
Y(){var s=this
return new A.cq(s.a,s.b,s.c,s.d)},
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
gF(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sF(a){var s,r,q=this.d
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
gB(){var s=this.d,r=s.c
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
sB(a){var s,r=this.d,q=r.c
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
gV(){return this.gB()/32767},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cq){s=A.m(n,A.f(n).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=J.L(b)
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
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cr.prototype={
Y(){var s=this
return new A.cr(s.a,s.b,s.c,s.d)},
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
gF(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sF(a){var s,r,q=this.d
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
gB(){var s=this.d,r=s.c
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
sB(a){var s,r=this.d,q=r.c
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
gV(){return this.gB()/2147483647},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cr){s=A.m(n,A.f(n).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=J.L(b)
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
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cs.prototype={
Y(){var s=this
return new A.cs(s.a,s.b,s.c,s.d)},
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
gF(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sF(a){var s,r,q=this.d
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
gB(){var s=this.d,r=s.c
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
sB(a){var s,r=this.d,q=r.c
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
gV(){return this.gB()/127},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cs){s=A.m(n,A.f(n).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=J.L(b)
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
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.ct.prototype={
Y(){var s=this
return new A.ct(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.f.f},
gJ(){var s=this.f.f
s=s==null?null:s.gJ()
return s==null?1:s},
gK(){return B.A},
gn(){return this},
l(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.a.v(q,3)}q=r.c
p=p.d
p===$&&A.P()
return q<p.byteLength},
cn(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.P()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.aE(s[q],p)&1},
af(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.cn(a):0
else s=r.bs(this.cn(0),a)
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
if(!(r>=0&&r<8))return A.a(B.ax,r)
o=B.ax[r]
n=B.a.ae(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.af(b)},
m(a,b,c){return this.bf(b,c)},
gF(){return this.af(0)},
sF(a){this.bf(0,a)},
gM(){return this.f.c===2?this.af(0):this.af(1)},
sM(a){this.bf(this.f.c===2?0:1,a)},
gL(){return this.f.c===2?this.af(0):this.af(2)},
sL(a){this.bf(this.f.c===2?0:2,a)},
gB(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.bt(s.cn(0))
else{q=r.c
if(q===2)r=s.af(1)
else r=q<4?r.gJ():s.af(3)}return r},
sB(a){this.bf(this.f.c===2?1:3,a)},
gV(){return this.gB()/this.f.gJ()},
gW(){return this.f.c===2?this.af(0):A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.ct){s=A.m(p,A.f(p).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.af(0)!==s.h(b,0))return!1
if(q>1){if(p.af(1)!==s.h(b,1))return!1
if(q>2){if(p.af(2)!==s.h(b,2))return!1
if(q>3)if(p.af(3)!==s.h(b,3))return!1}}return!0}return!1},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cu.prototype={
Y(){var s=this
return new A.cu(s.a,s.b,s.c,s.d)},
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
s=q.bs(r[s],a)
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
gF(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.e1(r[s])
r=s}return r},
sF(a){var s,r,q=this.d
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
s=p.e0(q[s])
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
s=p.e_(q[s])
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
gB(){var s,r=this,q=r.d,p=q.e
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
s=p.bt(q[s])
q=s}return q},
sB(a){var s,r=this.d,q=r.c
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
gV(){return this.gB()/this.d.gJ()},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cu){s=A.m(p,A.f(p).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ao(0)!==s.h(b,0))return!1
if(q>1){if(p.ao(1)!==s.h(b,1))return!1
if(q>2){if(p.ao(2)!==s.h(b,2))return!1
if(q>3)if(p.ao(3)!==s.h(b,3))return!1}}return!0}return!1},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cv.prototype={
Y(){var s=this
return new A.cv(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.f.f},
gJ(){var s=this.f.f
s=s==null?null:s.gJ()
return s==null?3:s},
gK(){return B.B},
gdJ(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gdJ()
s.d=r&7
s.c=s.e+B.a.v(r,3)}r=s.c
q=q.d
q===$&&A.P()
return r<q.length},
co(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.P()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aE(s[r],q)&3},
ag(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.co(a):0
else s=r.bs(this.co(0),a)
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
o=B.a.v(r,1)
if(!(o<4))return A.a(B.aq,o)
n=B.aq[o]
o=B.a.ae(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.ag(b)},
m(a,b,c){return this.bg(b,c)},
gF(){return this.ag(0)},
sF(a){this.bg(0,a)},
gM(){return this.f.c===2?this.ag(0):this.ag(1)},
sM(a){this.bg(this.f.c===2?0:1,a)},
gL(){return this.f.c===2?this.ag(0):this.ag(2)},
sL(a){this.bg(this.f.c===2?0:2,a)},
gB(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.bt(s.co(0))
else{q=r.c
if(q===2)r=s.ag(1)
else r=q<4?r.gJ():s.ag(3)}return r},
sB(a){this.bg(this.f.c===2?1:3,a)},
gV(){return this.gB()/this.f.gJ()},
gW(){return this.f.c===2?this.ag(0):A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cv){s=A.m(p,A.f(p).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ag(0)!==s.h(b,0))return!1
if(q>1){if(p.ag(1)!==s.h(b,1))return!1
if(q>2){if(p.ag(2)!==s.h(b,2))return!1
if(q>3)if(p.ag(3)!==s.h(b,3))return!1}}return!0}return!1},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cw.prototype={
Y(){var s=this
return new A.cw(s.a,s.b,s.c,s.d)},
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
gF(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sF(a){var s,r,q=this.d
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
gB(){var s=this.d,r=s.c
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
sB(a){var s,r=this.d,q=r.c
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
gV(){return this.gB()/4294967295},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cw){s=A.m(n,A.f(n).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=J.L(b)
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
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cx.prototype={
Y(){var s=this
return new A.cx(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gR(){return this.e.f},
gJ(){var s=this.e.f
s=s==null?null:s.gJ()
return s==null?15:s},
gK(){return B.E},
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
cp(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.P()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aE(s[r],q)&15},
ah(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.cp(a):0
else s=r.bs(this.cp(0),a)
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
gF(){return this.ah(0)},
sF(a){this.bh(0,a)},
gM(){return this.e.c===2?this.ah(0):this.ah(1)},
sM(a){this.bh(this.e.c===2?0:1,a)},
gL(){return this.e.c===2?this.ah(0):this.ah(2)},
sL(a){this.bh(this.e.c===2?0:2,a)},
gB(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.bt(s.cp(0))
else{q=r.c
if(q===2)r=s.ah(1)
else r=q<4?r.gJ():s.ah(3)}return r},
sB(a){this.bh(this.e.c===2?1:3,a)},
gV(){return this.gB()/this.e.gJ()},
gW(){return this.e.c===2?this.ah(0):A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cx){s=A.m(p,A.f(p).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){q=p.e.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ah(0)!==s.h(b,0))return!1
if(q>1){if(p.ah(1)!==s.h(b,1))return!1
if(q>2){if(p.ah(2)!==s.h(b,2))return!1
if(q>3)if(p.ah(3)!==s.h(b,3))return!1}}return!0}return!1},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.cy.prototype={
Y(){var s=this
return new A.cy(s.a,s.b,s.c,s.d)},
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
s=q.bs(r[s],a)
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
gF(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.e1(r[s])
r=s}return r},
sF(a){var s,r,q=this.d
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
s=p.e0(q[s])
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
s=p.e_(q[s])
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
gB(){var s,r=this,q=r.d,p=q.e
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
s=p.bt(q[s])
q=s}return q},
sB(a){var s,r=this.d,q=r.c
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
gV(){return this.gB()/this.d.gJ()},
gW(){return this.d.c===2?this.gF():A.a3(this)},
gp(a){return new A.W(this)},
P(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cy){s=A.m(p,A.f(p).i("d.E"))
s=A.u(s)
r=A.m(b,A.f(b).i("d.E"))
return s===A.u(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.L(b)
if(s.gk(b)!==q)return!1
if(p.ao(0)!==s.h(b,0))return!1
if(q>1){if(p.ao(1)!==s.h(b,1))return!1
if(q>2){if(p.ao(2)!==s.h(b,2))return!1
if(q>3)if(p.ao(3)!==s.h(b,3))return!1}}return!0}return!1},
gE(a){var s=A.m(this,A.f(this).i("d.E"))
return A.u(s)},
ai(a){return A.ba(this,null,a,null)},
$iq:1,
$iy:1,
$ir:1}
A.d3.prototype={
Y(){return new A.d3()},
gk(a){return 0},
gJ(){return 0},
gK(){return B.n},
gR(){return null},
h(a,b){return 0},
m(a,b,c){},
gF(){return 0},
sF(a){},
gM(){return 0},
sM(a){},
gL(){return 0},
sL(a){},
gB(){return 0},
sB(a){},
gV(){return 0},
gW(){return 0},
gn(){return this},
l(){return!1},
P(a,b){if(b==null)return!1
return b instanceof A.d3},
gE(a){return 0},
gp(a){return new A.W(this)},
ai(a){return this},
$iq:1,
$iy:1,
$ir:1}
A.hw.prototype={
q(a){return"ImageException: "+this.a}}
A.hR.prototype={
D(a){var s,r=this,q=r.a
if(q===r.c.length)r.d8(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
dZ(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.d8(r)
r=p.c
q=p.a
B.f.au(r,q,q+s,a)
p.a+=s},
a9(a){var s=this
if(s.b){s.D(B.a.v(a,8)&255)
s.D(a&255)
return}s.D(a&255)
s.D(B.a.v(a,8)&255)},
aR(a){var s=this
if(s.b){s.D(B.a.v(a,24)&255)
s.D(B.a.v(a,16)&255)
s.D(B.a.v(a,8)&255)
s.D(a&255)
return}s.D(a&255)
s.D(B.a.v(a,8)&255)
s.D(B.a.v(a,16)&255)
s.D(B.a.v(a,24)&255)},
d8(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.f.au(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.B.prototype={
b2(){return"PdfEditReason."+this.b}}
A.dp.prototype={
cF(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.mf(),b0=$.pi(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.e(A.T("Pattern matching error"))
r=A.bL(b6,0)
q=A.bL(b6,4)
p=A.bL(b6,8)
o=A.bL(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.bL(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.bL(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.bL(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.bL(b6,h)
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
$S:23}
A.ha.prototype={
$1(a){var s,r,q,p=$.mf(),o=a>>>24,n=p.length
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
$S:1}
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
$S:11}
A.eU.prototype={
q(a){return this.b.q(0)},
dU(a,b,c){var s=this,r=s.a.b0(a,b),q=r.a,p=r.b,o=new A.hl(),n=new A.hk()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
bW(a,b){return this.dU(a,b,0)},
fh(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.gj.a(a)
s=e.b
r=A.hh(b)+" RG "+B.b.aB(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.Z)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.dU(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.a6(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.c.c6(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.T("Pattern matching error"))
if(typeof f!=="number")return f.T()
if(typeof h!=="number")return A.Q(h)
if(typeof i!=="number")return i.T()
if(typeof g!=="number")return A.Q(g)
e.be(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.a6(o[l],B.c.gaJ(o),"l")
s.a+="S\n"}},
ff(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.gj.a(a)
s=this.b
r=A.hh(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.Z)(a),++q){p=a[q]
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
if(!n)throw A.e(A.T("Pattern matching error"))
if(typeof k!=="number")return k.aa()
p=B.b.aB(B.b.S(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.T()
p=m+k*c
A.a2(j)
this.a6(j,p,"m")
if(typeof l!=="number")return A.Q(l)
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
if(!r)throw A.e(A.T("Pattern matching error"))
n=new A.hi(f)
m=new A.hj(f)
h.bW(s,q)
h.bW(f.d+f.b,f.c+f.a)
s=h.b
r=A.hh(b)+" rg "+A.hh(A.pX(b))+" RG "+B.b.aB(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.a6(A.a2(r),A.a2(q),"m")
q=n.$1(16)
r=m.$1(1)
h.a6(A.a2(q),A.a2(r),g)
h.be(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.a6(A.a2(r),A.a2(q),g)
h.be(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.a6(A.a2(q),A.a2(r),g)
r=n.$1(5)
q=m.$1(19)
h.a6(A.a2(r),A.a2(q),g)
q=n.$1(5)
r=m.$1(15)
h.a6(A.a2(q),A.a2(r),g)
r=n.$1(4)
q=m.$1(15)
h.a6(A.a2(r),A.a2(q),g)
h.be(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.a6(A.a2(q),A.a2(r),g)
h.be(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.cr,B.cs,B.cq],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.a6(A.a2(j),A.a2(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.a6(A.a2(p),A.a2(i),g)}s.a+="S\n"},
be(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.a6(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.a6(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.a6(c,d,"c")},
a6(a,b,c){var s,r,q
this.c=new A.N(a,b)
s=this.a.b0(a,b)
r=this.b
q=B.b.aB(s.a,3)+" "+B.b.aB(s.b,3)+" "+c+"\n"
r.a+=q}}
A.hl.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:25}
A.hk.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:25}
A.hi.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:12}
A.hj.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:12}
A.lW.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.d)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bp,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.bR(m))B.c.O(l,a.X(m,new A.lV(o,m),n))
return l},
$S:40}
A.lV.prototype={
$1(a){return A.t_(this.a,a,this.b)},
$S:74}
A.kR.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.bd)
s=A.D(h,t.av)
r=new A.kS(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.Z)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.c.u(r.$1(B.b.t(A.aH(n))).a,o)}for(h=this.b.gaI(),q=h.a,n=A.f(h),h=new A.cj(q.gp(q),h.b,n.i("cj<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.oG(l)
if(!q.N(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.ep(q,q.r,A.f(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.oG(n==null?q.a(n):n)
r.$1(i.a).c.u(0,i.b)}s.a_(0,new A.kQ(a))
return a.ad()},
$S:7}
A.kS.prototype={
$1(a){var s,r
this.a.cw(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.c1(A.b([],t.e2),A.D(r,t.N),A.aO(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:88}
A.kQ.prototype={
$2(a,b){return A.ri(this.a,A.j(a),t.av.a(b))},
$S:95}
A.c1.prototype={}
A.b7.prototype={
gc7(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.m9()
r.d=s
q=s}return q},
gbp(){var s=this.gc7(),r=B.a5.h(0,s)
if(r==null)s=B.cy.N(0,s)?"other":null
else s=r
return s},
gdK(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gc7()!==3&&!s.bQ("Cap")},
bQ(a){return!J.A(A.d2(this.a,a,new A.ik(this),t.S),0)},
bZ(a){return A.d2(this.a,a,new A.ix(this),t.N)},
b9(a,b){return!J.A(A.d2(this.a,a,new A.ir(this,b),t.S),0)},
gdN(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gfE(){return A.d1(this.a,new A.io(this))},
cL(a){var s,r=this.a,q=t.S,p=A.d2(r,a,new A.im(this),q)
if(J.A(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.j(p)],t.a),q)
q=s
if(typeof q!=="number")return q.b6()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.j(p)],t.a),t.n)}},
fH(a){var s,r,q=null,p=this.a,o=A.aq(p,16,new A.ip(this),t.o),n=J.L(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.e(A.T("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.cD(s,l,k,j)
r=a.c_(Math.min(A.b9(s),A.b9(k)),Math.max(A.b9(l),A.b9(j)))
if(typeof s!=="number")return s.c5()
if(typeof k!=="number")return A.Q(k)
if(typeof l!=="number")return l.c5()
if(typeof j!=="number")return A.Q(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
fC(a){var s,r,q,p,o,n,m=A.b([],t.w)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.o,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.aq(s,32,new A.il(this,n,a),o))
return m},
e7(a){var s,r,q,p,o,n,m,l=new A.it(this,a),k=A.b([],t.w)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.ah(n)
if(m!==0)k.push(n)}return k},
ge6(){return A.aq(this.a,12,new A.is(this),t.V)},
fM(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.aq(s,16,new A.iv(this),r)},
bk(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.bQ(p))o.b9(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.ik.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.ix.prototype={
$1(a){var s=this.a
return A.d1(s.a,new A.iw(s,a))},
$S:21}
A.iw.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:5}
A.ir.prototype={
$1(a){var s=this.a
return A.mq(s.a,this.b,new A.iq(s,a),t.S)},
$S:1}
A.iq.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.io.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:5}
A.im.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.ip.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bW(r,a,4)},
$S:8}
A.il.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bW(f,a,8)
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
if(!f)throw A.e(A.T("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.c.aS(j)
i=A.b([r,p,n,l],g)
B.c.aS(i)
return this.c.cD(B.c.gaw(j),B.c.gaw(i),B.c.gaJ(j),B.c.gaJ(i))},
$S:8}
A.it.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.aq(n,m*8,new A.iu(o,a,m),t.o)
o=t.u
n=A.b([],o)
for(s=J.L(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.c_(s.h(l,q),s.h(l,q+1))
B.c.O(n,A.b([p.a,p.b],o))}return n},
$S:8}
A.iu.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bW(r,a,q*2)},
$S:8}
A.is.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.c.gaJ(A.bW(q,a,3))
r=A.ay("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s").cH(r.gfE())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.ty(s)},
$S:59}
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
$S:1}
A.kg.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gbp()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.bQ("IRT")
r=a.cL("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.bZ("Contents")
p=A.ay("\\r\\n|\\r")
o=A.aT(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.fH(n)
l=a.fC(n)
n=a.e7(n)
k=e==="drawing"?a.ge6():1
j=a.fM()
i=a.bZ("T")
h=A.oI(a.bZ("M"))
if(h==null)h=A.oI(a.bZ("CreationDate"))
g.c.m(0,q,A.an(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gdK(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:9}
A.jF.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.ch(new A.V(r,A.f(r).i("V<1>")),j),r.O(0,s.a),r=A.ep(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.Y)
if(!A.h0(l,a,p,new A.jE(s,p)))throw A.e(B.Y)}r=s.a
if(r.a!==0)A.t3(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.t(new A.bS("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.bj(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.Z)(k),++n)A.r3(l,a,o,k[n])},
$S:3}
A.jE.prototype={
$1(a){var s,r,q,p
if(a.gbp()==null)throw A.e(B.Y)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gdK())A.t(B.ba)
r=A.ay("\\r\\n|\\n")
q=!1
if(a.b9("Contents",A.aT(s,r,"\r")))if(a.b9("M",A.oO(new A.aK(Date.now(),0,!1)))){if(a.bQ("RC")){p=B.aH.ex(s,0,s.length)
r=p==null?s:p
r=a.b9("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.aT(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.t(B.b4)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.aV)},
$S:9}
A.jG.prototype={
$1(a){return J.A(t.cv.a(a).h(0,"kind"),"highlight")},
$S:41}
A.kl.prototype={
$1(a){var s,r,q,p=this,o=a.cL(a.gc7()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].u(0,o)}q=a.cL("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].u(0,p.b)}},
$S:9}
A.km.prototype={
$2(a,b){A.j(a)
return A.j(b)-a},
$S:5}
A.kn.prototype={
$1(a){return a.bk(0)},
$S:9}
A.jt.prototype={
$1(a){return B.a5.h(0,A.j(a))===this.a},
$S:0}
A.ju.prototype={
$0(){return A.t(B.q)},
$S:20}
A.jv.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.a.a5(J.ah(this.c),2)],t.a),t.S)+1},
$S:1}
A.jw.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.jx.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.jy.prototype={
$2(a,b){A.as(a)
A.as(b)
if(b.length!==0&&!this.a.b9(a,b))throw A.e(B.q)},
$S:72}
A.jz.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.k_.prototype={
$1(a){return this.a.X(this.b,new A.k1(this.c,t.eV.a(a)),t.H)},
$S:73}
A.k1.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.h0(s,a,o,new A.k0(p,o))},
$S:2}
A.k0.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:9}
A.jY.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gbp()==null||b.gdN())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:26}
A.jZ.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gdN())throw A.e(B.q)},
$S:26}
A.kf.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.b1(s==null?""+b:s,null)},
$S:5}
A.k6.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.eb.prototype={}
A.j4.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.aX)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.ap(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
c2(a,b){var s=this.e,r=new A.N(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).X(b,new A.j5(this),t.R)
s.m(0,r,q)
s=q}else s=q
return s},
aY(){var s,r,q,p,o,n,m,l,k=this.c
k=A.m(new A.am(k,A.f(k).i("am<2>")),t.eI)
B.c.O(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.Z)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.aQ(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.j5.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.bj(s,a)},
$S:10}
A.jI.prototype={
$1(a){return A.j(a)+1},
$S:1}
A.jJ.prototype={
$0(){return 0},
$S:17}
A.jL.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.eI(r.b,a,r.c,null)
s=A.X(a)
B.c.O(r.d,new A.b4(a,s.i("c(1)").a(new A.jR(r.a)),s.i("b4<1,c>")))},
$S:16}
A.jR.prototype={
$1(a){var s
A.j(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.jM.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.L(a)
if(s.gG(a))return
A.tk(r.b,r.c,a,new A.jN(a,r.d),b)
B.c.O(r.e,s.aP(a,new A.jO(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:91}
A.jN.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.L(s),q=0;q<r.gk(s);++q)p.push(q)
A.eI(a,p,this.b,null)},
$S:34}
A.jO.prototype={
$1(a){var s
A.j(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.jP.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.f8.a(b)
s=a.b_(a)
for(r=A.X(s),q=r.c,r=r.i("bz<1>"),p=0;p<s.length;p+=20){o=new A.bz(s,p,null,r)
o.cV(s,p,null,q)
b.$1(o.fL(0,20).b_(0))}},
$S:42}
A.jQ.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.at(a),q=r.gp(a),p=n.b;q.l();){o=q.gn()
if(!p.N(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.b1(a,p.gbl(p)),n.d)},
$S:43}
A.jK.prototype={
$1(a){var s,r
t.L.a(a)
s=A.tl(this.a,a)
r=A.X(a)
B.c.O(this.b,new A.Y(a,r.i("x(1)").a(new A.jH(s)),r.i("Y<1>")))
this.c.$2$isTidy(s,!0)},
$S:16}
A.jH.prototype={
$1(a){return!J.n4(this.a,A.j(a))},
$S:0}
A.kJ.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(G)").a(c)
return A.aa(A.d0(this.a),new A.kK(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:44}
A.kK.prototype={
$1(a){A.eI(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(G)")}}
A.kI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.L(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.oX(a,n)
if(a.X(n,new A.kF(q),p))B.c.u(c,n)
A.p0(a,n,null)}m=a.ad()
p=e.d
l=e.e
k=A.pd(m,new A.kG(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.ap(o.a,new A.b5(k,null))
B.c.u(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.M(p.$1$3(j,c,new A.kH(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.eI(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.oT(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:34}
A.kF.prototype={
$1(a){return A.lx(this.a,a)},
$S:0}
A.kG.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.kE(),t.p)},
$S:11}
A.kE.prototype={
$1(a){return a.ad()},
$S:7}
A.kH.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.dT(this.a,0,t.S),r=J.M(s.a),q=s.b,s=new A.aj(r,q,A.f(s).i("aj<1>")),p=this.b,o=this.c,n=J.L(o);s.l();){m=s.c
m=m>=0?new A.N(q+m,r.gn()):A.t(A.ax())
l=m.b
m=A.eL(a,m.a,!1)
k=A.eL(p,n.h(o,l),!0)
if(!A.p4(A.mT(m),A.mT(k)))j.push(l)}return j},
$S:18}
A.kN.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.eI(p,o,a,null)
s=A.op(a)
if(s===0)return B.a4
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.eL(a,q,!1))
for(q=0;q<o.length;++q)A.oX(a,q)
return A.aa(A.d0(p.a),new A.kM(a,o,s,r),t.L)},
$S:18}
A.kM.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.eI(m.a,k,a,null)
if(A.op(a)===m.c)return B.a4
l=A.b([],l)
for(k=A.dT(s,0,t.S),s=J.M(k.a),q=k.b,k=new A.aj(s,q,A.f(k).i("aj<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.N(q+o,s.gn()):A.t(A.ax())
r=o.a
n=A.eL(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.pe(n,p[r]))l.push(o.b)}return l},
$S:18}
A.k7.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.ah(s.d),s.e],t.a),t.S)},
$S:1}
A.kp.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.X(p,new A.ko(m),t.fQ)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.A(r,0))throw A.e(B.ap)
try{n.j("FPDFPage_InsertObject",A.b([a,A.kb(n,r,s.bq(0,s.gbM()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.t(B.u)}finally{m.j("FPDF_CloseXObject",A.b([A.j(r)],l),t.n)}},
$S:2}
A.ko.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.bj(s,a)},
$S:46}
A.jV.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.lx(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)
this.b.u(0,this.c)},
$S:3}
A.k5.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.aq(q,16,new A.k4(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.a.a7(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.k4.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:3}
A.kk.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.e(B.an)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.D(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.e3,k=A.dT(m,0,l),j=J.M(k.a),i=k.b,k=new A.aj(j,i,A.f(k).i("aj<1>"));k.l();){h=k.c
h=h>=0?new A.N(i+h,j.gn()):A.t(A.ax())
g=h.a
f=h.b
if(f.a===0&&!p.A(f.b))p.m(0,f.b,g)
else B.c.u(n,g)}if(!(m.length===q&&new A.aN(p,p.$ti.i("aN<1,2>")).aj(0,new A.ki()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.fb(e))k.push(e)
d=A.q6(new A.Y(k,t.fT.a(p.gaZ()),t.dD),a6)
if(d!=null)throw A.e(A.aV(B.ca,a2,a2,B.e,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.e(A.aV(B.cb,a2,a2,B.e,a2,B.c.gaw(k)+1))
if(k.length!==0)return A.ot(s,m)}c=A.oo(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.A(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.c.O(a3,c)
b=A.oH(a7,a3)
a3=A.ch(n,a6)
a3.O(0,b)
for(a4=A.dT(m,0,l),a5=J.M(a4.a),a6=a4.b,a4=new A.aj(a5,a6,A.f(a4).i("aj<1>"));a4.l();){o=a4.c
o=o>=0?new A.N(a6+o,a5.gn()):A.t(A.ax())
a=o.a
f=o.b
a0=f.c
if(!a3.N(0,a)&&B.a.a7(a0,4)===0)continue
A.ou(a7,a,s.c2(f.a,f.b),a0)}a1=b.a===0?a7.ad():A.tV(a7.ad(),new A.kj(s))
a3=s.c
return A.ph(a1,a7,new A.am(a3,A.f(a3).i("am<2>")))},
$S:7}
A.ki.prototype={
$1(a){t.gM.a(a)
return a.a===a.b},
$S:47}
A.kj.prototype={
$0(){var s=this.a
return A.aa(A.ap(s.a,B.c.gaw(s.b)),new A.kh(),t.p)},
$S:11}
A.kh.prototype={
$1(a){return a.ad()},
$S:7}
A.ke.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.k3.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.oH(a,A.oo(o,n,A.dU(n.length,t.S),a,!0))
for(n=A.dT(n,0,t.e3),s=J.M(n.a),r=n.b,n=new A.aj(s,r,A.f(n).i("aj<1>"));n.l();){q=n.c
q=q>=0?new A.N(r+q,s.gn()):A.t(A.ax())
p=q.b
A.ou(a,q.a,o.c2(p.a,p.b),p.c)}o=o.c
return A.ph(a.ad(),a,new A.am(o,A.f(o).i("am<2>")))},
$S:7}
A.dM.prototype={}
A.bi.prototype={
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
n=Math.max(J.n5(q.$1(o.h(a,0))),0)
m=Math.min(J.n3(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.n5(p.$1(o.h(a,1))),0)
k=Math.min(J.n3(p.$1(o.h(a,1)+o.h(a,3))),e.a)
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
if(!q)throw A.e(A.T("Pattern matching error"))
n.toString
r=B.b.t(A.aH(n))
q=A.b([],t.u)
p.toString
s=J.M(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.aH(m))}s=this.a
o.toString
l=B.b.t(A.aH(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bi(r,q,s[l])},
$S:48}
A.i5.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:12}
A.i6.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:12}
A.eE.prototype={
gfs(){return""+this.c+":"+this.d},
gbp(){var s=B.k.h(0,this.f)
s.toString
return s},
gfz(){var s=this.f,r=B.k.h(0,s)
r.toString
if(r!=="comboBox"){s=B.k.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gbm(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gU(),q.e],t.a),t.S)
q.r!==$&&A.m9()
q.r=r
p=r}return p},
gcK(){return(this.gbm()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gdS(){var s=B.k.h(0,this.f)
s.toString
return s==="text"&&(this.gbm()&4096)!==0},
gcJ(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gU(),this.e],t.a),t.S)!==0},
gaq(){var s,r=this,q=r.w
if(q===$){s=A.d1(r.a.a,new A.jn(r))
r.w!==$&&A.m9()
r.w=s
q=s}return q},
gfN(){var s=this.f,r=B.k.h(0,s)
r.toString
if(r!=="checkBox"){s=B.k.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.d1(this.a.a,new A.jp(this)):""},
gcN(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
if(k===0){k=r.e=q.bX(m)
if(k===0)A.t(B.L)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.d1(q,new A.jo(i,l)));++l}j=s}else j=B.e
i.x!==$&&A.m9()
h=i.x=j}return h},
gc0(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gcN(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.bX(n)
if(k===0)A.t(B.L)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.k.h(0,s)
r.toString
if(r!=="checkBox"){s=B.k.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.d1(o,new A.jq(j))},
gfn(){return A.aq(this.a.a,4,new A.jm(this),t.cD)},
eJ(a){return!J.A(A.d2(this.a.a,a,new A.jh(this),t.S),0)},
gdf(){return A.d2(this.a.a,"MaxLen",new A.jj(this),t.I)},
eQ(){var s,r,q,p=this
if(p.gcK()||(p.gbm()&8388608)!==0)return null
p.cs(B.j.aa("i",5000))
s=p.a
r=s.a
q=A.d1(r,new A.jk(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return q>0&&q<5000?q:null},
cf(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gU(),this.e],t.a),t.S)===0)throw A.e(A.aV(B.bO,null,this.gaq(),B.e,null,null))},
cs(a){var s,r,q=this
q.cf()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gU(),q.b],t.a),t.S)
A.mq(r,a,new A.jl(q),t.H)},
eZ(a){var s,r,q,p,o=this
if(o.gcJ()===a)return
o.cf()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gU(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gU()],q),p)
if(o.gcJ()===a)return
s=o.gbp()==="radioButton"&&!a?B.bQ:B.aB
throw A.e(A.aV(s,null,o.gaq(),B.e,null,null))},
en(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gcN(),h=B.c.bn(i,a)
if(h<0){i=B.k.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gbm()&262144)===0)throw A.e(A.f_('"'+a+'" is not one of the choices of "'+k.gaq()+'".'))
return k.dn(a)}k.cf()
if((k.gbm()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.bX(n)
if(l===0)A.t(B.L)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gU(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gU()],r),q)
if(k.gc0()!==a)throw A.e(A.aV(B.aB,null,k.gaq(),B.e,null,null))},
dn(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ay("[\u2018\u2019\u201a\u2032]")
l=A.aT(a,l,"'")
s=A.ay("[\u201c\u201d\u201e\u2033]")
l=A.aT(l,s,'"')
s=A.ay("[\u2010-\u2015\u2212]")
l=A.aT(l,s,"-")
s=A.ay("[\xa0\u2000-\u200a\u202f]")
l=A.aT(l,s," ")
s=A.ay("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
l=A.aT(l,s,"")
l=A.aT(l,"\u2026","...")
s=A.ay(m)
r=o.gdS()?"\r":" "
q=A.aT(l,s,r)
if(o.gc0()===q)return
if(!o.el(q)){l=o.gfz()?B.bS:B.aC
throw A.e(A.aV(l,n,o.gaq(),B.e,n,n))}p=o.gdf()
if(p!=null&&new A.cz(q).gk(0)>p)throw A.e(A.aV(B.bT,n,o.gaq(),B.e,p,n))
o.cs(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gU()],t.a),t.S)
l=o.gc0()
s=A.ay(m)
l=A.aT(l,s,"\n")
s=A.ay(m)
if(l!==A.aT(q,s,"\n"))throw A.e(A.aV(B.bU,n,o.gaq(),B.e,n,n))},
el(a){var s,r,q,p=new A.jg()
if(new A.cz(a).ab(0,new A.jb(p)))return!1
s=t.al
r=s.i("Y<d.E>")
q=A.ch(new A.Y(new A.cz(a),s.i("x(d.E)").a(new A.jc(p)),r),r.i("d.E"))
if(q.a===0)return!0
p=new A.je(this)
return q.aj(0,new A.jd(p.$1(" "),p))}}
A.jn.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jp.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jo.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gU(),s.e,this.b,a,b],t.a),t.S)},
$S:5}
A.jq.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gU(),s.e,a,b],t.a),t.S)},
$S:5}
A.jm.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gU(),r.e,a],t.a),t.S)===0)return null
s=B.c.gcR(A.bW(p,a,1))
return s>0?s:null},
$S:49}
A.jh.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.jj.prototype={
$1(a){var s=this.a
return A.aq(s.a.a,4,new A.ji(s,a),t.I)},
$S:29}
A.ji.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.b.t(B.c.gcR(A.bW(q,a,1)))
return s>0?s:null},
$S:29}
A.jk.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gU(),s.b,a,b],t.a),t.S)},
$S:5}
A.jl.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gU(),s.b,a],t.a),t.n)},
$S:2}
A.jg.prototype={
$1(a){return a<127},
$S:0}
A.jb.prototype={
$1(a){var s
A.j(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.jc.prototype={
$1(a){return!this.a.$1(A.j(a))},
$S:0}
A.je.prototype={
$1(a){var s,r=this.a
r.cs(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gU()],t.a),t.S)
return A.oW(s,new A.jf(r))},
$S:51}
A.jf.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gU(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.jd.prototype={
$1(a){return!A.pe(this.a,this.b.$1(A.ft(A.j(a))))},
$S:0}
A.kL.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.lx(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gU()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gU()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gU()],s),r)}},
$S:2}
A.m0.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.d),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.bR(r))continue
A.mK(a,r,new A.lZ(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.A(o[s].h(0,"page"),r))break A
A.mK(a,r,new A.m_(p,a,r,o))}++r}return o},
$S:40}
A.lZ.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.mC(s.b,a,q,new A.lY(s.d,q,r,A.bj(r,a)))},
$S:2}
A.lY.prototype={
$1(a){var s,r,q,p=this,o=a.gaq(),n=a.f,m=B.k.h(0,n)
m.toString
s=A.mL(p.c,a.e,p.d)
r=a.gc0()
q=B.k.h(0,n)
q.toString
if(q!=="checkBox"){n=B.k.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.gcJ()
B.c.u(p.a,A.an(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gfN(),"options",a.gcN(),"isReadOnly",a.gcK(),"isMultiline",a.gdS(),"fontSize",a.gfn()],t.N,t.X))},
$S:19}
A.m_.prototype={
$1(a){var s=this
A.mC(s.b,a,s.c,new A.lX(s.a,s.d))},
$S:2}
A.lX.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.k.h(0,a.f)
s.toString
if(s==="text"){s=a.gdf()
if(s==null)s=a.eJ("T")?null:a.eQ()}else s=null
r.m(0,"maxLength",s)
return s},
$S:19}
A.l9.prototype={
$1(a){return isFinite(A.a2(a))},
$S:53}
A.lc.prototype={
$1$1(a,b){var s=this
b.i("0(G)").a(a)
return A.aa(A.ap(s.a,s.b),new A.ld(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:54}
A.ld.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.b6)
s=this.a
if(s.length!==0)A.rh(a,s)
a.cG()
s=this.b
new A.V(s,A.f(s).i("V<1>")).a_(0,a.gfc())
return this.c.$1(a)},
$S(){return this.d.i("0(G)")}}
A.lf.prototype={
$2(a,b){var s,r,q,p,o=A.D(t.S,t.dQ)
for(s=J.M(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.qH(a,q,p))}return o},
$S:55}
A.li.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.lk(s.b,t.J.a(a),s.c),t.ha),p=q.a,o=q.b
return new A.N(s.d.length===0?p:A.pd(p,new A.ll(r),!1),o)},
$S:56}
A.lk.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gG(p)){s=q.c
s=new A.V(s,A.f(s).i("V<1>"))}else s=p
r=q.a.$2(a,s)
A.r4(a,q.c,p)
a.cG()
return new A.N(a.ad(),r)},
$S:57}
A.ll.prototype={
$0(){return this.a.$1$1(new A.lj(),t.p)},
$S:11}
A.lj.prototype={
$1(a){return a.ad()},
$S:7}
A.lg.prototype={
$2(a,b){t.Y.a(b)
return A.aa(A.ap(this.a,new A.b5(a,this.b.b)),new A.lh(this.c,b),t.dc)},
$S:58}
A.lh.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:30}
A.le.prototype={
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
if(A.p4(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.dO(r,q)
s=q}else s=!0
return s},
$S:0}
A.la.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:30}
A.lb.prototype={
$2(a,b){var s,r
A.j(a)
t.dQ.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.dO(s,r))throw A.e(A.aV(B.bV,null,null,B.e,null,a+1))},
$S:60}
A.ag.prototype={
ee(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.X(b,new A.iU(a),t.R),f=A.eL(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.Z)(c),++p){for(o=A.mI(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.c.u(r,m)}for(p=0;p<c.length;c.length===o||(0,A.Z)(c),++p)for(s=A.mI(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.Z)(s),++l){q=s[l]
B.f.b4(f,q.a,q.b,0)}s=A.mT(f)
this.b!==$&&A.h5()
this.b=s},
dO(a,b){t.W.a(a)
return A.dU(a.length,t.S).ab(0,new A.iV(this,a,b))}}
A.iU.prototype={
$1(a){return A.bj(this.a.a,a)},
$S:10}
A.iV.prototype={
$1(a){var s,r
A.j(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.gdR()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:0}
A.jr.prototype={
$2(a,b){var s,r,q,p,o,n
A.j(a)
t.W.a(b)
for(p=J.M(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.p7(n,r))}A.r5(n,a,b,o,this.c.N(0,a))},
$S:61}
A.jD.prototype={
$1(a){var s=this
A.mC(s.a,a,s.b,new A.jC(s.c,s.d,s.e))},
$S:2}
A.jC.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gcK())A.t(A.aV(B.bP,null,a.gaq(),B.e,null,null))
q=r.b
p=r.c
r=a.f
o=B.k.h(0,r)
o.toString
if(o!=="checkBox"){o=B.k.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.t(A.f_('"'+a.gaq()+'" can only be ticked or not.'))
a.eZ(p)}else{if(q==null)A.t(A.f_('"'+a.gaq()+'" needs text.'))
o=B.k.h(0,r)
o.toString
if(o!=="comboBox"){r=B.k.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.en(q)
else a.dn(q)}}catch(n){r=A.bk(n)
if(r instanceof A.C){s=r
if(s.a!==B.aC)throw A.e(s.dH(A.b([a.gfs()],t.s)))
this.c.m(0,l,s)}else throw n}m.aQ(0,l)},
$S:19}
A.js.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.bj(a,a1)
for(s=J.M(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.l();){m=s.gn()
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
if(!j)throw A.e(A.T("Pattern matching error"))
e=a0.bq(f,i,h,g)
if(!o||A.ok(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.p2(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.kb(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.t(B.u)},
$S:3}
A.jT.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.bj(a1,a4),a3=A.b([],t.au)
for(s=this.b,r=J.at(s),q=r.gp(s);q.l();){p=q.gn()
for(o=A.ok(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.Z)(o),++m){l=o[m]
k=l.b
if(p.fq(k))a3.push(new A.N(l.a,k))}}if(a3.length===0)return B.a9
j=A.mN(a0,a4,0,!0)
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
if(!n)throw A.e(A.T("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.kb(a1,o,a2.bq(d,g,f,e))],q),p)}c=A.mN(a0,a4,0,!0)
a0=A.aO(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.Z)(a3),++m){s=a3[m]
b=A.mI(a2,s.b,-1)
if(b.length!==0&&B.c.aj(b,new A.jS(j,c)))a0.u(0,s.a)}return a0},
$S:62}
A.jS.prototype={
$1(a){return A.rN(this.a,this.b,t.k.a(a))},
$S:63}
A.kr.prototype={
$1(a){return B.b.t(B.b.S(a,0,600))},
$S:31}
A.mb.prototype={
$1(a){return!this.a.N(0,A.j(a))},
$S:0}
A.md.prototype={
$1(a){A.j(a)
return this.a.cB(this.b).N(0,A.cK(this.c.h(0,a)))},
$S:0}
A.ma.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.O))return b
this.a.m(0,a.a,b)
return a},
$S:99}
A.me.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.ch(A.kd(this.a,a),t.S),r.O(0,b),r=A.ep(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.O(p==null?q.a(p):p))}return s},
$S:66}
A.mc.prototype={
$1(a){return!this.a.$1(A.j(a))},
$S:0}
A.ka.prototype={
$1(a){var s=this.a.h(0,A.j(a))
return J.A((t.G.b(s)?s:B.w).h(0,"Type"),"/OCG")},
$S:0}
A.C.prototype={
dH(a){var s=this
return new A.C(s.a,s.b,s.c,s.d,t.dg.a(a),s.f)},
q(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.I(r==null?"":r)}}
A.b5.prototype={}
A.G.prototype={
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
cG(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.aQ(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
cw(a){A.j(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.f_("There is no page "+(a+1)+"."))},
X(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.A(s,0))throw A.e(A.aV(B.cm,null,null,B.e,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.j(s)],q),t.n)}},
bR(a){return A.aq(this.a,8,new A.hQ(this,a),t.y)},
fb(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bv(a){var s,r,q=this.a,p=this.b,o=q.cQ(p,a)
if(o==null)throw A.e(B.X)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.rx(o))throw A.e(B.aR)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.em(o)
return o},
ad(){return this.bv(!1)},
em(a){var s,r=this,q=null
try{q=A.aa(A.ap(r.a,new A.b5(a,r.d)),new A.hP(r),t.I)}catch(s){if(!(A.bk(s) instanceof A.C))throw s}if(J.A(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.e(B.bc)},
aY(){var s,r,q,p,o=this
o.cG()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.hO.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.hQ.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.hP.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:32}
A.m1.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.b5)
s=A.bW(k,a,4)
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
if(!q)throw A.e(A.T("Pattern matching error"))
return new A.bg(m,n,o,p,B.a.a7(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:10}
A.lF.prototype={
$1(a0){var s,r,q="FPDF_GetDocPermissions",p=this.a,o=a0.b,n=t.a,m=t.S,l=p.j("FPDF_GetSecurityHandlerRevision",A.b([o],n),m),k=l>=0,j=new A.lG(k,p.j(q,A.b([o],n),m)),i=a0.a,h=i.j("FPDF_GetPageCount",A.b([o],n),m),g=i.j("FPDF_GetFormType",A.b([o],n),m),f=B.a.S(p.j("FPDF_GetSignatureCount",A.b([o],n),m),0,1048576),e=l>=3,d=j.$1(e?1032:8),c=j.$1(8),b=j.$1(e?288:32),a=j.$1(4)
if(j.$1(4))e=l<3||j.$1(2048)
else e=!1
s=j.$1(16)
r=A.k9(a0,i.j(q,A.b([o],n),m))
j=j.$1(32)
m=A.k9(a0,i.j("FPDF_GetDocUserPermissions",A.b([o],n),m))
if(k){o=this.b
p=o.b!=null&&A.rZ(p,o)}else p=!1
o=A.tC(a0)
n=this.b.a
n=A.rF(n)||A.rv(n)
return A.an(["pageCount",h,"isEncrypted",k,"isDynamicForm",g===2,"certificateSignatures",f,"allowsArranging",d,"allowsChanging",c,"allowsFilling",b,"allowsPrinting",a,"allowsFinePrinting",e,"allowsCopying",s,"allowsNewPassword",!r,"allowsCommenting",j,"limitsReaders",m,"needsPassword",p,"damagedPages",o,"isIncomplete",n],t.N,t.X)},
$S:68}
A.lG.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.aF.prototype={
gdR(){return A.dU(this.b*this.c,t.S).aj(0,new A.hW(this))}}
A.hW.prototype={
$1(a){var s=this.a.a,r=A.j(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.lD.prototype={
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
if(J.A(s,0))throw A.e(B.b_)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.j(s)],q),p)===0)throw A.e(B.K)}finally{m.j("FPDFBitmap_Destroy",A.b([A.j(s)],q),t.n)}},
$S:3}
A.lE.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.lO.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.X(0,new A.lN(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.e(B.K)
return s},
$S:32}
A.lN.prototype={
$1(a){A.p3(this.a,a,this.b,B.aw)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.t(B.u)},
$S:3}
A.kc.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.lC.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.kP.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bW(s,a,4)},
$S:8}
A.ly.prototype={
$1(a){return A.h3(this.a,this.b,A.j(a))},
$S:0}
A.lt.prototype={
$1(a){return A.lx(this.a,a)},
$S:0}
A.lu.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.hV(m,A.b([l],t.t),new A.lp(m,a,k),j)
q=n.d
p=t.P
a.X(0,new A.lq(m,q),p)
s=a.X(0,new A.lr(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.A(r,0))throw A.e(B.am)
try{k.X(l,new A.ls(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.j(r)],o),t.n)}},
$S:33}
A.lp.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.lq.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.mH(n,a,new A.lo(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.t(B.u)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.am)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:3}
A.lo.prototype={
$1(a){var s=this.a
return s==null?!A.h3(this.b,this.c,a):!s.N(0,a)},
$S:0}
A.lr.prototype={
$1(a){return A.bj(this.a,a)},
$S:10}
A.ls.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.mH(n,a,new A.lm(n,a))
else A.ow(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.fo(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.ln(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.j(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.t(B.u)},
$S:3}
A.lm.prototype={
$1(a){return A.h3(this.a,this.b,a)},
$S:0}
A.ln.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.kY.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.bj(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gU()],d),c)
s=A.b([],t.fp)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.h3(g,a,p)){n=q==null?null:q.N(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.mL(g,m,f)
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
i=l[3]}if(!k)throw A.e(A.T("Pattern matching error"))
g.j("FPDFPage_CloseAnnot",A.b([m],d),c)
n=new A.kZ(Math.min(4,4000/Math.max(A.b9(j),A.b9(i))))
k=n.$1(j)
if(typeof k!=="number")return k.b6()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.b6()
k=k<1}else k=!0
if(k)continue
h=A.oV(g,n.$1(j),n.$1(i),new A.kW(o,n,f,g,e,a))
if(!h.gdR())B.c.u(s,new A.N(h,f.bq(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gU()],d),c)
return s},
$S:70}
A.kZ.prototype={
$1(a){return B.b.an(a*this.a)},
$S:31}
A.kW.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gcE()),o=r.$1(q.gbM())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gU(),a,s.f,J.n0(r.$1(q.b)),J.n0(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.kX.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.mH(j,a,new A.kV(j,a))
else A.ow(j,a,k)
for(k=J.M(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.p7(o,m)
try{A.p2(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.j(r)],q),p)}}},
$S:3}
A.kV.prototype={
$1(a){return A.h3(this.a,this.b,a)},
$S:0}
A.l8.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.t(B.u)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.t(B.u)},
$S:3}
A.m6.prototype={
$1(a){var s,r
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.l4.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=m.c,i=t.a,h=l.j("FPDFBitmap_CreateEx",A.b([k,j,4,a,k*4],i),t.S)
if(J.A(h,0))throw A.e(B.a2)
try{m.d.$1(h)}finally{l.j("FPDFBitmap_Destroy",A.b([A.j(h)],i),t.n)}i=m.e
s=new Uint8Array(A.F(l.ac(a,i)))
for(l=s.length,r=s.$flags|0,q=0;q<i;q+=4){if(!(q<l))return A.a(s,q)
p=s[q]
o=q+2
if(!(o<l))return A.a(s,o)
n=s[o]
r&2&&A.i(s)
s[q]=n
s[o]=p}return new A.aF(s,k,j)},
$S:15}
A.lI.prototype={
$1(a){var s
A.j(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.l6.prototype={
$1(a){return A.mN(this.a,a,this.b,this.c)},
$S:35}
A.l5.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gU()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gU(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gU()],n),m)}},
$S:2}
A.l7.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.f.b4(p.ac(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.A(s,0))throw A.e(B.a2)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.j(s)],r),t.n)}return new Uint8Array(A.F(p.ac(a,q)))},
$S:35}
A.l1.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.an)
s=this.a
s.a_(0,new A.l0(a,s,this.b))
return a.ad()},
$S:7}
A.l0.prototype={
$2(a,b){var s
A.j(a)
t.o.a(b)
s=this.a
s.cw(a)
if(this.b.a>1&&!s.bR(a))return
s.X(a,new A.l_(this.c,a,b),t.H)},
$S:36}
A.l_.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.bj(c,a5),a0=J.L(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.t(A.T(d))
r=Math.max(A.b9(s),0)
q=Math.max(A.b9(a2),0)
if(typeof s!=="number")return s.T()
if(typeof a3!=="number")return A.Q(a3)
p=Math.min(s+a3,a.gcE())
if(typeof a2!=="number")return a2.T()
if(typeof a4!=="number")return A.Q(a4)
o=Math.min(a2+a4,a.gbM())
a0=p-r
if(!(a0>=3&&o-q>=3))A.t(A.aV(B.cd,e,e,B.e,e,this.b+1))
n=a.bq(r,q,a0,o-q)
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
if(!a1)A.t(A.T(d))
if(typeof j!=="number")return j.T()
if(typeof h!=="number")return A.Q(h)
if(typeof l!=="number")return A.Q(l)
g=j+h+l
if(typeof i!=="number")return i.T()
if(typeof m!=="number")return A.Q(m)
if(typeof k!=="number")return A.Q(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.bg.prototype={
b0(a,b){var s,r=this
switch(B.a.a7(r.e,4)){case 0:s=new A.N(r.a+a,r.d-b)
break
case 1:s=new A.N(r.a+b,r.b+a)
break
case 2:s=new A.N(r.c-a,r.b+b)
break
default:s=new A.N(r.c-b,r.d-a)
break}return s},
c_(a,b){var s,r=this
switch(B.a.a7(r.e,4)){case 0:s=new A.N(a-r.a,r.d-b)
break
case 1:s=new A.N(b-r.b,a-r.a)
break
case 2:s=new A.N(r.c-a,b-r.b)
break
default:s=new A.N(r.d-b,r.c-a)
break}return s},
gcE(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbM(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
cD(a,b,c,d){var s=this.c_(a,b),r=s.a,q=s.b,p=this.c_(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bq(a,b,c,d){var s=b+d,r=this.b0(a,s),q=r.a,p=r.b,o=this.b0(a+c,s),n=this.b0(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.m5.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.aO(t.S)
r=f.a
q=[b]
B.c.O(q,A.rV(r,a))
r.bP(q,s)
q=f.b
if(!s.ab(0,q.gbl(q)))return b
q=t.N
p=t.X
o=A.dZ(b,q,p)
n=J.M(f.c?B.bs:c.ga0())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.l()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.O){h=i.a
if(l.A(h)){h=l.h(0,h)
h.toString
h=new A.a9(m,h)
h.C()
h.C()
h.C()
h=h.a1()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.O){h=g.a
if(k.A(h)){h=k.h(0,h)
h.toString
h=new A.a9(r,h)
h.C()
h.C()
h.C()
h=h.a1()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga0().aj(0,g.gaZ())
else h=!1
if(h){h=A.hG(q,p)
h.O(0,i)
if(e.b(g))h.O(0,g)
o.m(0,j,h)}}return o},
$S:37}
A.m3.prototype={
$1(a){var s=this.a.h(0,A.j(a))
return t.f.b(s)&&J.A(s.h(0,"Type"),"/Pages")&&s.A("Parent")&&s.A("Resources")},
$S:0}
A.m4.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.A("Resources")?b:c},
$S:37}
A.m7.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.k9(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.e(B.b0)
s=n.b
if(s!=null&&A.k9(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.t(B.bi)
l=$.n_()
if(!l.b.test(q)||B.V.a3(q).length>127)A.t(B.aS)}return n.d.cQ(k,!0)},
$S:75}
A.iW.prototype={
fK(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.eS(),g=i.aG(h.h(0,"Root")),f=i.aG(h.h(0,"Info")),e=i.aG(h.h(0,"ID"))
if(g.length===0||e.length===0)A.aG()
s=t.S
r=A.D(s,s)
s=i.c
s.u(0,new Uint8Array(A.F(new A.ai("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.J(q,q.r,q.e,A.f(q).i("J<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.f7(p,g===A.I(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.V(r,r.$ti.i("V<1>")).gaJ(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.by(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.j.cO(A.I(o),10,"0")+" 00000 n\r\n"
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
s.u(0,new Uint8Array(A.F(new A.ai(l.q(0)))))
return s.bY()},
eS(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.eh(l,k<100?0:k-100,m)
l=A.ay("startxref\\s+(\\d+)\\s+%%EOF\\s*$").cH(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.aG()
n.f=A.b1(s,m)
if(n.a2()!=="xref")A.aG()
for(r=n.a2(),l=n.d;r!=="trailer";r=n.a2()){q=A.b1(r,m)
for(k=q+A.b1(n.a2(),m),p=q;p<k;++p){o=A.b1(n.a2(),m)
n.a2()
if(n.a2()==="n")l.m(0,p,o)}}return n.cc()},
f7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.c.bk(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.a2()!==s)A.aG()
if(e.a2()!=="0")A.aG()
if(e.a2()!=="obj")A.aG()
e.aF()
r=e.f
q=e.gci()
p=q?e.cc():B.bx
if(!q)e.ct()
o=e.f
n=e.a2()==="stream"
m=e.aG(p.h(0,"Type"))
l=e.aG(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.A("U")){if(p.A("EFF")&&e.aG(p.h(0,"EFF"))!==e.aG(p.h(0,"StmF")))A.ob()
return!1}k=new A.iZ(e,r)
if(b&&e.b!=null&&!p.A("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.u(0,new Uint8Array(A.F(new A.ai(s+" 0 obj\r\n"))))
e.d6(r,o)
d.u(0,new Uint8Array(A.F(new A.ai("\r\nendobj\r\n"))))
return!0}if(B.j.N(l,"/Crypt"))A.ob()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.aG()
h=A.az(e.a,j,j+e.f3(i))
g=h.length
e.f=j+g
if(e.a2()!=="endstream")A.aG()
if(m==="/Metadata"&&l.length===0&&!B.f.gG(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.dT(h)
h=f==null?h:f
B.c.u(d,new A.cH(i.a,i.b,new Uint8Array(A.F(new A.ai(""+h.length)))))
B.c.bw(d,new A.j_())
d=e.c
d.u(0,new Uint8Array(A.F(new A.ai(s+" 0 obj\r\n"))))
e.d6(r,o)
d.u(0,new Uint8Array(A.F(new A.ai("stream\r\n"))))
d.u(0,h)
d.u(0,new Uint8Array(A.F(new A.ai("\r\nendstream\r\nendobj\r\n"))))
return!0},
d6(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.Z)(s),++n,o=l){m=s[n]
l=m.b
q.u(0,A.az(p,o,m.a))
q.u(0,m.c)}q.u(0,A.az(p,o,b))},
f3(a){var s,r,q,p,o=this,n=o.aG(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.b1(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.b1(r,null))
o.f=q==null?A.aG():q
if(0>=m)return A.a(n,0)
if(o.a2()!==r)A.aG()
if(o.a2()!=="0")A.aG()
if(o.a2()!=="obj")A.aG()
p=A.b1(o.a2(),null)
o.f=s
return p},
aG(a){return a==null?"":A.eh(this.a,a.a,a.b)},
cc(){var s,r,q,p,o,n,m,l=this,k=A.D(t.N,t.k)
l.aF()
if(!l.gci())A.aG()
l.f+=2
l.aF()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.aG()
o=B.j.bc(l.a2(),1)
l.aF()
n=l.f
l.ct()
k.m(0,o,new A.N(n,l.f))
l.aF()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.A("ByteRange")||B.cA.N(0,l.aG(k.h(0,"Type")))
else s=!1
if(s)B.c.fJ(l.e,new A.iX(m))
return k},
ct(){var s,r,q,p,o,n,m,l,k,j=this
j.aF()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gci()
else n=!0
if(n){m=o?j.eO():j.eK()
s=j.b
l=s==null?null:s.dT(m)
if(l!=null){s=j.f
q=o?A.qQ(l):new Uint8Array(A.F(new A.ai(A.eM(l))))
B.c.u(j.e,new A.cH(r,s,q))}}else if(p===60)j.cc()
else if(p===91){++j.f
j.aF()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.ct()
j.aF()}j.f=r+1}else{if(j.a2().length===0)A.aG()
if(p<48||p>57)return
k=j.f
if(j.a2()!=="0"||j.a2()!=="R")j.f=k}},
eK(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.b1(A.ft(s),16)
if(l==null)l=r
else{B.c.u(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.c.u(p,l<<4>>>0)
return new Uint8Array(A.F(p))},
eO(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.eD(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.c.u(l,10)}else B.c.u(l,o)}m.f=s+1
return new Uint8Array(A.F(l))},
eD(a){var s,r,q,p,o,n,m,l=this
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
n=n*8+s[r]-48;++m}B.c.u(a,n&255)}else if(p===13){r=l.f+1
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===10)l.f=r}else if(p!==10){switch(A.ft(p)){case"n":s=10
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
break}B.c.u(a,s)}},
a2(){var s,r,q,p,o=this
o.aF()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.cz.N(0,p)))break
p=++o.f}return A.eh(r,s,o.f)},
aF(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gci(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.iZ.prototype={
$1(a){var s=this.b+2
return B.c.dQ(this.a.e,0,new A.cH(s,s,new Uint8Array(A.F(new A.ai(a)))))},
$S:38}
A.j_.prototype={
$2(a,b){var s=t.eC
return B.a.av(s.a(a).a,s.a(b).a)},
$S:77}
A.iX.prototype={
$1(a){return t.eC.a(a).a===this.a.a},
$S:78}
A.iY.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.fn.prototype={}
A.hU.prototype={
$1(a){var s=this.b
B.f.b7(this.a.ac(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.hT.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.pH(B.f.gI(new Uint8Array(A.F(this.c.ac(a,q)))),0,B.a.a5(q,2))
r=B.y.bn(s,0)
return A.eh(s,0,r<0?s.length:r)},
$S:21}
A.ej.prototype={
j(a,b,c){var s,r,q,p,o
A.oR(c,t.n,"T","_call")
t.bj.a(b)
s=A.de(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.Z)(b),++p)r.push(b[p])
o=A.on(s[a].apply(s,r))
return c.a(o==null?null:A.j(o))},
bF(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(B.a2)
return s},
ac(a,b){return A.ny(t.e9.a(A.de(this.a.memory).buffer),a,b)},
bX(a){var s,r=this,q=r.bF(512),p=r.ac(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
cQ(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.c_(n)
n=new A.ih(o,m)
q=o.a
if(typeof n=="function")A.t(A.aD("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.rf,n)
p[$.h6()]=n
s=A.j(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.A(A.hV(o,A.b([1,s],t.t),new A.ig(o,a,r),t.S),0)?m.bY():null
return n}finally{q.removeFunction(s)}},
fe(a){return this.j("FPDF_CloseXObject",A.b([A.j(a)],t.a),t.n)},
fD(a,b,c){var s,r,q=this,p=new A.ie(q,b),o=q.a
if(typeof p=="function")A.t(A.aD("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.rg,p)
r[$.h6()]=p
s=A.j(o.addFunction(r,"iiiii"))
try{p=A.hV(q,A.b([c,s,0],t.t),new A.id(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.ih.prototype={
$3(a,b,c){A.j(a)
this.b.u(0,new Uint8Array(A.F(this.a.ac(A.j(b),A.j(c)))))
return 1},
$S:79}
A.ig.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.ie.prototype={
$4(a,b,c,d){var s
A.j(a)
A.j(b)
A.j(c)
A.j(d)
s=this.a
B.f.b7(s.ac(c,d),0,s.ac(this.b+b,d))
return 1},
$S:23}
A.id.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.lQ.prototype={
$1(a){return this.a.u(0,B.r.a3(a))},
$S:38}
A.lP.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.c.u(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.u(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:80}
A.m8.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.aY)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bv(a.bv(!0))
return new A.N(r,s>=0?A.bv(a.ad()):null)},
$S:81}
A.kC.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.X(0,new A.kB(this.b,o,a),t.P)
return A.bv(a.ad())},
$S:82}
A.kB.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.al(s,s.r,s.e,A.f(s).i("al<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.cm(r,m.b,new A.kA(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.t(B.u)},
$S:3}
A.kA.prototype={
$1(a){return this.a.fD(this.b,a,this.c.b.length)},
$S:1}
A.kD.prototype={
$2(a,b){var s,r
A.j(a)
A.j(b)
s=this.a.bx(b)
r=A.dZ(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.aX(0,b,r,s)},
$S:83}
A.kw.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.o
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.aq(s,24,new A.kx(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.aq(s,8,new A.ky(s,a),t.bv)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.T(c))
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
if(!s)throw A.e(A.T(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.dc(0,0)
if(typeof g!=="number")return g.aa()
if(typeof j!=="number")return j.aa()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.aa()
if(typeof h!=="number")return h.aa()
b.m(0,k,new A.dc(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:36}
A.kx.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bW(f,a,4)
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
if(!q)A.t(A.T(g))
f=J.L(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.t(A.T(g))
if(typeof m!=="number")return m.aa()
if(typeof i!=="number")return A.Q(i)
if(typeof p!=="number")return p.aa()
if(typeof k!=="number")return A.Q(k)
if(typeof l!=="number")return A.Q(l)
if(typeof j!=="number")return A.Q(j)
if(typeof o!=="number")return o.aa()
if(typeof n!=="number")return n.aa()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:8}
A.ky.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.pI(B.f.gI(new Uint8Array(A.F(s.ac(a,8)))))},
$S:84}
A.kv.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.X(k,new A.ku(o,n,m),l)},
$S:33}
A.ku.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:3}
A.k2.prototype={
$1(a){var s,r=this.b.h(0,A.as(a))
if(r instanceof A.O)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.A("FunctionType")
else s=!0
return s},
$S:85}
A.j0.prototype={
cj(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.O)r=this.a.h(0,r.a)
s=J.c6(r)
if(!s.P(r,a))s=t.j.b(r)&&s.N(r,a)
else s=!0
return s},
dC(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bx(a2),a4=t.N,a5=t.X,a6=A.D(a4,a5)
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
m=A.nu([a2],s)
a1.bP(a6,m)
l=m.br(0,B.ab)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.F(new A.ai("/P Do")))
s=A.D(s,t._)
g=new A.bM(s)
r=t.K
g.bE(0,l,A.an(["Type","/Catalog","Pages",new A.O(k)],a4,r))
g.bE(0,k,A.an(["Type","/Pages","Count","1","Kids",A.b([new A.O(j)],t.fz)],a4,r))
g.bE(0,j,A.an(["Type","/Page","Parent",new A.O(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.O(i),"Resources",A.an(["XObject",A.an(["P",new A.O(a2)],a4,t.x)],a4,t.dS)],a4,r))
g.aX(0,i,A.an(["Length",""+h.length],a4,a4),h)
for(r=A.ep(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.az(n,c,b)],e))}}g.aX(0,a2,a6,a3)
return g.ar(A.an(["Root",new A.O(l)],a4,a5))},
ea(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.D(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.ex(k,c)}}
A.j1.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.O?this.a.h(0,s.a):s},
$S:86}
A.j2.prototype={
$1(a){var s=A.fs(A.I(this.a.$1(a)),null)
return s==null?0:s},
$S:87}
A.jX.prototype={
$1(a){return a.X(0,new A.jW(this.a,this.b,this.c),t.C)},
$S:39}
A.jW.prototype={
$1(a){return A.oq(this.a,a,this.b,this.c)},
$S:15}
A.kt.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.X(0,new A.ks(a,s.b,r,s.c,s.d),t.C)},
$S:39}
A.ks.prototype={
$1(a){var s=this
A.p3(s.a,a,s.b,B.aw)
return A.oq(s.c,a,s.d,s.e)},
$S:15}
A.jU.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.kz.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.hZ.prototype={
dT(a){var s,r,q=a.length,p=16-B.a.a7(q,16),o=A.fu(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.f.b7(r,0,o)
B.f.b7(r,16,a)
B.f.b4(r,q,s,p)
this.a.cF(r)
return r}}
A.i_.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.V.a3(a)
r=A.fu(8)
q=A.fu(8)
p=A.m(A.o_(s,r,b),t.S)
B.c.O(p,r)
B.c.O(p,q)
o=new Uint8Array(A.F(p))
p=A.mj(A.o_(s,q,b))
return new A.N(o,A.nZ(new A.dp(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.a4)},
$S:89}
A.i0.prototype={
$2(a,b){return A.j(a)+A.j(b)},
$S:5}
A.O.prototype={}
A.aX.prototype={
ec(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.U.bL(A.az(j,i<64?0:i-64,k)),g=A.b1(B.c.gaw(B.j.e5(B.j.dX(B.j.bc(h,B.j.fB(h,"startxref")+9)),A.ay("\\s"))),k),f=new A.a9(j,g)
f.C()
for(s=f.C(),j=l.b;s!=="trailer";s=f.C()){r=A.b1(s,k)
q=A.b1(f.C(),k)
for(p=0;p<q;++p){o=A.b1(f.C(),k)
f.C()
if(f.C()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.a1()))
l.d!==$&&A.h5()
l.d=i
i=A.f(j).i("aN<1,2>")
n=A.m(new A.aN(j,i),i.i("d.E"))
B.c.bw(n,new A.i2())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.A(b)?this.dh(b).a1():null},
bx(a){var s,r,q=this.dh(a)
q.a1()
q.C()
s=q.b
r=this.c.h(0,a)
r.toString
return A.az(this.a,s+2,r-21)},
bP(a,b){var s,r,q,p,o,n,m,l,k
t.J.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.O){n=m.a
if(b.N(0,n))continue
if(p.A(n)){l=p.h(0,n)
l.toString
l=new A.a9(o,l)
l.C()
l.C()
l.C()
k=l.a1()}else k=null
if(q.b(k)&&B.c.N(B.bv,k.h(0,"Type")))continue
b.u(0,n)
s.push(k)}else if(q.b(m))B.c.O(s,m.gaC())
else if(r.b(m))B.c.O(s,m)}},
dh(a){var s=this.b.h(0,a)
s.toString
s=new A.a9(this.a,s)
s.C()
s.C()
s.C()
return s}}
A.i2.prototype={
$2(a,b){var s=t.gM
return B.a.av(s.a(a).b,s.a(b).b)},
$S:90}
A.bM.prototype={
aX(a,b,c,d){var s=t.h,r=A.b([B.r.a3(""+b+" 0 obj\r\n"),B.r.a3(A.cK(c))],s)
if(d!=null)B.c.O(r,A.b([B.r.a3("stream\r\n"),d,B.r.a3("\r\nendstream")],s))
r.push(B.r.a3("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
bE(a,b,c){return this.aX(0,b,c,null)},
dz(a,b,c){var s,r,q,p,o,n,m,l,k
t.fL.a(c)
for(s=b.b,r=new A.J(s,s.r,s.e,A.f(s).i("J<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.A(m))this.bE(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.az(q,l,k)],n))}}},
ar(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.c_(A.b([],t.h))
s.u(0,B.r.a3("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.f(r).i("V<1>")
p=A.m(new A.V(r,q),q.i("d.E"))
B.c.aS(p)
o=new A.by("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.j.cO(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.c.a_(q,s.gf9(s))}j=s.gk(0)
r=A.dZ(a,t.N,t.X)
r.m(0,"Size",""+(B.c.gaJ(p)+1))
r="trailer\r\n"+A.cK(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.u(0,B.r.a3(o.q(0)))
return s.bY()}}
A.lR.prototype={
$1(a){return A.mV(a,this.a)},
$S:28}
A.lS.prototype={
$1(a){return A.mV(a,this.a)},
$S:28}
A.m2.prototype={
$2(a,b){return new A.R(A.as(a),A.mW(b,this.a),t.b6)},
$S:92}
A.a9.prototype={
bB(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
C(){var s,r,q,p,o,n=this
n.bB()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.qS(o)}else o=!1
if(!o)break;++r
n.b=r}return B.U.bL(A.az(q,s,r))},
a1(){var s,r,q,p,o,n,m,l,k=this,j=A.ft(k.bB()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.D(t.N,t.X)
while(k.bB()!==62)q.m(0,B.j.bc(k.C(),1),k.a1())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.bB()!==93)p.push(k.a1());++k.b
return p}if(i){o=k.b
s=k.a
r=B.f.dP(s,62,o)+1
k.b=r
return B.U.bL(A.az(s,o,r))}if("("===j)return k.f2()
n=k.C()
m=A.fs(n,null)
l=k.b
if(m==null)return n
if(k.C()==="0"&&k.C()==="R")return new A.O(m)
k.b=l
return n},
f2(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.U.bL(A.az(o,p,s))}}
A.lL.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.oU(A.de(a).data)
k.toString
s=t.cv.a(k)
r=J.U(s,"id")
try{k=J.U(s,"method")
k.toString
A.as(k)
m=J.U(s,"request")
m.toString
q=A.tW(this.a,k,t.f.a(m))
p=J.U(q,"value")
k=t.O
o=t.p.b(p)?A.b([A.de(p.buffer)],k):A.b([],k)
v.G.postMessage(A.mS(A.an(["id",r,"answer",q],t.N,t.X)),t.a6.a(o))}catch(l){n=A.bk(l)
v.G.postMessage(A.mS(A.an(["id",r,"crash",A.I(n)],t.N,t.X)),A.b([],t.O))}},
$S:93};(function aliases(){var s=J.bT.prototype
s.e9=s.q
s=A.z.prototype
s.cT=s.a8
s=A.d.prototype
s.e8=s.b1})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff
s(J,"rD","q9",94)
r(A.c_.prototype,"gf9","u",16)
q(A.bc.prototype,"gaZ","A",6)
p(A,"rS","qo",17)
q(A.aE.prototype,"gaZ","A",6)
q(A.bf.prototype,"gaZ","A",6)
r(A.be.prototype,"gbl","N",6)
r(A.br.prototype,"gbl","N",6)
q(A.aW.prototype,"gaZ","A",6)
o(A,"to","qD",14)
o(A,"tp","qE",14)
o(A,"tq","qF",14)
p(A,"oQ","te",4)
q(A.d9.prototype,"gaZ","A",6)
r(A.b_.prototype,"gbl","N",6)
q(A.E.prototype,"gaZ","A",6)
o(A,"oS","qG",1)
n(A,"tR",2,null,["$1$2","$2"],["p6",function(a,b){return A.p6(a,b,t.q)}],96,0)
o(A,"ts","ox",97)
q(A.G.prototype,"gfc","cw",2)
q(A.ej.prototype,"gfd","fe",2)
o(A,"p9","mF",98)
o(A,"tX","cK",65)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.k,null)
q(A.k,[A.mm,J.fe,A.ee,J.c9,A.c_,A.d,A.dt,A.E,A.aA,A.a_,A.z,A.i3,A.ci,A.cj,A.bE,A.dL,A.ef,A.dJ,A.aj,A.aB,A.bZ,A.aR,A.cP,A.bF,A.bw,A.i9,A.hM,A.dK,A.ez,A.hF,A.J,A.al,A.dY,A.cW,A.es,A.fG,A.fA,A.fV,A.iC,A.h_,A.b6,A.fL,A.fX,A.j6,A.fH,A.cI,A.aU,A.fJ,A.cB,A.ad,A.fI,A.fT,A.ii,A.eo,A.fM,A.cE,A.er,A.a7,A.eR,A.du,A.hv,A.j9,A.aK,A.iD,A.fm,A.eg,A.iE,A.hs,A.R,A.a8,A.fW,A.i7,A.fv,A.by,A.hL,A.iS,A.eZ,A.aL,A.dI,A.W,A.bs,A.f1,A.bO,A.cT,A.ho,A.iR,A.hw,A.hR,A.dp,A.eU,A.c1,A.b7,A.eb,A.j4,A.dM,A.bi,A.eE,A.ag,A.C,A.b5,A.G,A.aF,A.bg,A.iW,A.fn,A.j0,A.hZ,A.O,A.aX,A.bM,A.a9])
q(J.fe,[J.fg,J.dV,J.dX,J.cX,J.cY,J.cf,J.bR])
q(J.dX,[J.bT,J.H,A.bU,A.e6])
q(J.bT,[J.fp,J.bD,J.bt])
r(J.ff,A.ee)
r(J.hC,J.H)
q(J.cf,[J.cV,J.dW])
q(A.d,[A.c0,A.v,A.bu,A.Y,A.bp,A.bx,A.ce,A.cD,A.fF,A.fU,A.c2,A.cz,A.dv,A.dw,A.dx,A.dy,A.dz,A.dA,A.dB,A.dC,A.dD,A.dE,A.dF,A.dG,A.dH,A.dN,A.aw,A.cn,A.co,A.cp,A.cq,A.cr,A.cs,A.ct,A.cu,A.cv,A.cw,A.cx,A.cy,A.d3])
q(A.c0,[A.ca,A.eF])
r(A.em,A.ca)
r(A.el,A.eF)
r(A.bm,A.el)
q(A.E,[A.bc,A.aW,A.d9])
q(A.aA,[A.eT,A.hf,A.fd,A.eS,A.fB,A.lz,A.lB,A.iz,A.iy,A.jA,A.iN,A.iQ,A.hI,A.lJ,A.lT,A.lU,A.l2,A.hd,A.ha,A.hi,A.hj,A.lW,A.lV,A.kR,A.kS,A.ik,A.ix,A.ir,A.iq,A.im,A.ip,A.il,A.it,A.iu,A.is,A.iv,A.kg,A.jF,A.jE,A.jG,A.kl,A.kn,A.jt,A.jv,A.jw,A.jx,A.jz,A.k_,A.k1,A.k0,A.k6,A.j5,A.jI,A.jL,A.jR,A.jM,A.jN,A.jO,A.jQ,A.jK,A.jH,A.kJ,A.kK,A.kI,A.kF,A.kE,A.kH,A.kN,A.kM,A.k7,A.kp,A.ko,A.jV,A.k5,A.k4,A.kk,A.ki,A.kh,A.ke,A.k3,A.i4,A.i5,A.i6,A.jm,A.jh,A.jj,A.ji,A.jl,A.jg,A.jb,A.jc,A.je,A.jf,A.jd,A.kL,A.m0,A.lZ,A.lY,A.m_,A.lX,A.l9,A.lc,A.ld,A.li,A.lk,A.lj,A.lh,A.le,A.la,A.iU,A.iV,A.jD,A.jC,A.js,A.jT,A.jS,A.kr,A.mb,A.md,A.mc,A.ka,A.hO,A.hQ,A.hP,A.m1,A.lF,A.lG,A.hW,A.lD,A.lE,A.lO,A.lN,A.kc,A.lC,A.kP,A.ly,A.lt,A.lu,A.lp,A.lq,A.lo,A.lr,A.ls,A.lm,A.ln,A.kY,A.kZ,A.kW,A.kX,A.kV,A.l8,A.m6,A.l4,A.lI,A.l6,A.l5,A.l7,A.l1,A.l_,A.m5,A.m3,A.m4,A.m7,A.iZ,A.iX,A.iY,A.hU,A.hT,A.ih,A.ig,A.ie,A.id,A.lQ,A.lP,A.m8,A.kC,A.kB,A.kA,A.kx,A.ky,A.kv,A.ku,A.k2,A.j1,A.j2,A.jX,A.jW,A.kt,A.ks,A.jU,A.kz,A.i_,A.lR,A.lS,A.lL])
q(A.eT,[A.hg,A.hm,A.hE,A.lA,A.jB,A.kO,A.iO,A.iP,A.hH,A.hJ,A.hl,A.hk,A.kQ,A.iw,A.io,A.km,A.jy,A.jY,A.jZ,A.kf,A.jP,A.jn,A.jp,A.jo,A.jq,A.jk,A.lf,A.lg,A.lb,A.jr,A.ma,A.me,A.l0,A.j_,A.kD,A.kw,A.i0,A.i2,A.m2])
q(A.a_,[A.bS,A.bB,A.fi,A.fD,A.fw,A.fK,A.eP,A.b2,A.ei,A.fC,A.cA,A.eV])
r(A.d7,A.z)
r(A.ai,A.d7)
q(A.v,[A.a6,A.bo,A.V,A.am,A.aN,A.cC,A.eq])
q(A.a6,[A.bz,A.b4,A.en])
r(A.cb,A.bu)
r(A.cS,A.bx)
r(A.cR,A.ce)
q(A.aR,[A.bG,A.db])
q(A.bG,[A.N,A.ex,A.cG,A.dc])
r(A.cH,A.db)
q(A.cP,[A.aE,A.bf])
q(A.bw,[A.cQ,A.ey])
q(A.cQ,[A.be,A.br])
r(A.cU,A.fd)
q(A.eS,[A.hX,A.iA,A.iB,A.j7,A.iF,A.iJ,A.iI,A.iH,A.iG,A.iM,A.iL,A.iK,A.ij,A.kq,A.eX,A.hc,A.ju,A.jJ,A.kG,A.kj,A.ll])
r(A.ea,A.bB)
q(A.fB,[A.fz,A.cO])
r(A.cg,A.aW)
r(A.d_,A.bU)
q(A.e6,[A.e0,A.ao])
q(A.ao,[A.et,A.ev])
r(A.eu,A.et)
r(A.bV,A.eu)
r(A.ew,A.ev)
r(A.aP,A.ew)
q(A.bV,[A.e1,A.e2])
q(A.aP,[A.e3,A.e4,A.e5,A.e7,A.e8,A.e9,A.ck])
r(A.dd,A.fK)
r(A.ek,A.fJ)
r(A.da,A.d9)
r(A.b_,A.ey)
q(A.a7,[A.fZ,A.fY,A.f3,A.fE,A.cd])
r(A.eY,A.du)
r(A.fj,A.eY)
r(A.fl,A.fZ)
r(A.fk,A.fY)
q(A.b2,[A.d4,A.fb])
r(A.f2,A.eR)
q(A.cd,[A.fN,A.fQ,A.fR])
q(A.f2,[A.fP,A.fS])
r(A.fO,A.fP)
q(A.fS,[A.fx,A.fy])
q(A.iD,[A.bd,A.av,A.bQ,A.fh,A.hu,A.B])
r(A.eW,A.dH)
r(A.f0,A.bs)
r(A.bP,A.cT)
r(A.hD,A.ho)
q(A.aw,[A.f4,A.f5,A.f6,A.f7,A.f8,A.f9,A.dO,A.dP,A.dQ,A.fa,A.dR,A.dS])
r(A.ej,A.fn)
s(A.d7,A.bZ)
s(A.eF,A.z)
s(A.et,A.z)
s(A.eu,A.aB)
s(A.ev,A.z)
s(A.ew,A.aB)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",o:"double",p:"num",n:"String",x:"bool",a8:"Null",l:"List",k:"Object",w:"Map",a1:"JSObject"},mangledNames:{},types:["x(c)","c(c)","~(c)","a8(c)","~()","c(c,c)","x(k?)","K(G)","l<o>(c)","~(b7)","bg(c)","K()","o(o)","~(@)","~(~())","aF(c)","~(l<c>)","c()","l<c>(G)","~(eE)","0&()","n(c)","k?(k?)","c(c,c,c,c)","a8()","o(o?,o)","~(c,b7)","a8(@)","x(@)","c?(c)","w<c,ag>(G)","c(o)","c(G)","a8(G)","~(G)","K(c)","~(c,l<o>)","w<n,k?>(w<n,k?>,w<n,k?>,w<n,k?>)","~(n)","aF(G)","l<w<n,k?>>(G)","x(w<k?,k?>)","~(d<c>,~(l<c>))","~(d<c>)","0^(G,l<c>,0^(G))<k?>","@(@,n)","bg?(c)","x(R<c,c>)","bi(k?)","o?(c)","@(n)","K(n)","@(@)","x(o)","0^(0^(G))<k?>","w<c,ag>(G,d<c>)","+(K,w<c,ag>)({onTop!aY<c>})","+(K,w<c,ag>)(G)","w<c,ag>(K,d<c>)","o(c)","~(c,ag)","~(c,l<bi>)","aY<c>(c)","x(+(c,c))","a8(@,bY)","n(k?)","l<k?>(k?,d<c>)","~(c,@)","w<n,k?>(G)","a8(k,bY)","l<+(aF,l<o>)>(c)","~(k?,k?)","~(n,n)","~(~(c,b7))","l<w<n,k?>>(c)","K?(G)","a8(~())","c(+(c,c,K),+(c,c,K))","x(+(c,c,K))","c(c,c,c)","~(n[K?])","+(aX,aX?)(G)","aX(G)","~(c,c)","d6(c)","x(n)","k?(n)","c(n)","c1(c)","+(K,K)(n[l<c>])","c(R<c,c>,R<c,c>)","~(l<c>{isTidy:x})","R<n,k?>(@,@)","~(a1)","c(@,@)","~(c,c1)","0^(0^,0^)<p>","x(l<o>)","d<w<n,k?>>(k?)","k?(k?,w<n,k?>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.N&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.ex&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.cG&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.dc&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cH&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.r0(v.typeUniverse,JSON.parse('{"bt":"bT","fp":"bT","bD":"bT","u9":"bU","fg":{"x":[],"S":[]},"dV":{"a8":[],"S":[]},"dX":{"a1":[]},"bT":{"a1":[]},"H":{"l":["1"],"v":["1"],"a1":[],"d":["1"],"ak":["1"]},"ff":{"ee":[]},"hC":{"H":["1"],"l":["1"],"v":["1"],"a1":[],"d":["1"],"ak":["1"]},"c9":{"q":["1"]},"cf":{"o":[],"p":[],"b3":["p"]},"cV":{"o":[],"c":[],"p":[],"b3":["p"],"S":[]},"dW":{"o":[],"p":[],"b3":["p"],"S":[]},"bR":{"n":[],"b3":["n"],"hS":[],"ak":["@"],"S":[]},"c_":{"pR":[]},"c0":{"d":["2"]},"dt":{"q":["2"]},"ca":{"c0":["1","2"],"d":["2"],"d.E":"2"},"em":{"ca":["1","2"],"c0":["1","2"],"v":["2"],"d":["2"],"d.E":"2"},"el":{"z":["2"],"l":["2"],"c0":["1","2"],"v":["2"],"d":["2"]},"bm":{"el":["1","2"],"z":["2"],"l":["2"],"c0":["1","2"],"v":["2"],"d":["2"],"z.E":"2","d.E":"2"},"bc":{"E":["3","4"],"w":["3","4"],"E.K":"3","E.V":"4"},"bS":{"a_":[]},"ai":{"z":["c"],"bZ":["c"],"l":["c"],"v":["c"],"d":["c"],"z.E":"c","bZ.E":"c"},"v":{"d":["1"]},"a6":{"v":["1"],"d":["1"]},"bz":{"a6":["1"],"v":["1"],"d":["1"],"d.E":"1","a6.E":"1"},"ci":{"q":["1"]},"bu":{"d":["2"],"d.E":"2"},"cb":{"bu":["1","2"],"v":["2"],"d":["2"],"d.E":"2"},"cj":{"q":["2"]},"b4":{"a6":["2"],"v":["2"],"d":["2"],"d.E":"2","a6.E":"2"},"Y":{"d":["1"],"d.E":"1"},"bE":{"q":["1"]},"bp":{"d":["2"],"d.E":"2"},"dL":{"q":["2"]},"bx":{"d":["1"],"d.E":"1"},"cS":{"bx":["1"],"v":["1"],"d":["1"],"d.E":"1"},"ef":{"q":["1"]},"bo":{"v":["1"],"d":["1"],"d.E":"1"},"dJ":{"q":["1"]},"ce":{"d":["+(c,1)"],"d.E":"+(c,1)"},"cR":{"ce":["1"],"v":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"aj":{"q":["+(c,1)"]},"d7":{"z":["1"],"bZ":["1"],"l":["1"],"v":["1"],"d":["1"]},"N":{"bG":[],"aR":[]},"ex":{"bG":[],"aR":[]},"cG":{"bG":[],"aR":[]},"dc":{"bG":[],"aR":[]},"cH":{"db":[],"aR":[]},"cP":{"w":["1","2"]},"aE":{"cP":["1","2"],"w":["1","2"]},"cD":{"d":["1"],"d.E":"1"},"bF":{"q":["1"]},"bf":{"cP":["1","2"],"w":["1","2"]},"cQ":{"bw":["1"],"aY":["1"],"v":["1"],"d":["1"]},"be":{"cQ":["1"],"bw":["1"],"aY":["1"],"v":["1"],"d":["1"]},"br":{"cQ":["1"],"bw":["1"],"aY":["1"],"v":["1"],"d":["1"]},"fd":{"aA":[],"bq":[]},"cU":{"aA":[],"bq":[]},"ea":{"bB":[],"a_":[]},"fi":{"a_":[]},"fD":{"a_":[]},"ez":{"bY":[]},"aA":{"bq":[]},"eS":{"aA":[],"bq":[]},"eT":{"aA":[],"bq":[]},"fB":{"aA":[],"bq":[]},"fz":{"aA":[],"bq":[]},"cO":{"aA":[],"bq":[]},"fw":{"a_":[]},"aW":{"E":["1","2"],"mo":["1","2"],"w":["1","2"],"E.K":"1","E.V":"2"},"V":{"v":["1"],"d":["1"],"d.E":"1"},"J":{"q":["1"]},"am":{"v":["1"],"d":["1"],"d.E":"1"},"al":{"q":["1"]},"aN":{"v":["R<1,2>"],"d":["R<1,2>"],"d.E":"R<1,2>"},"dY":{"q":["R<1,2>"]},"cg":{"aW":["1","2"],"E":["1","2"],"mo":["1","2"],"w":["1","2"],"E.K":"1","E.V":"2"},"bG":{"aR":[]},"db":{"aR":[]},"cW":{"qw":[],"hS":[]},"es":{"ed":[],"cZ":[]},"fF":{"d":["ed"],"d.E":"ed"},"fG":{"q":["ed"]},"fA":{"cZ":[]},"fU":{"d":["cZ"],"d.E":"cZ"},"fV":{"q":["cZ"]},"d_":{"bU":[],"a1":[],"dr":[],"S":[]},"bU":{"a1":[],"dr":[],"S":[]},"e6":{"a1":[]},"h_":{"dr":[]},"e0":{"mk":[],"a1":[],"S":[]},"ao":{"aM":["1"],"a1":[],"ak":["1"]},"bV":{"z":["o"],"ao":["o"],"l":["o"],"aM":["o"],"v":["o"],"a1":[],"ak":["o"],"d":["o"],"aB":["o"]},"aP":{"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"]},"e1":{"bV":[],"hq":[],"z":["o"],"ao":["o"],"l":["o"],"aM":["o"],"v":["o"],"a1":[],"ak":["o"],"d":["o"],"aB":["o"],"S":[],"z.E":"o"},"e2":{"bV":[],"hr":[],"z":["o"],"ao":["o"],"l":["o"],"aM":["o"],"v":["o"],"a1":[],"ak":["o"],"d":["o"],"aB":["o"],"S":[],"z.E":"o"},"e3":{"aP":[],"hx":[],"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"],"S":[],"z.E":"c"},"e4":{"aP":[],"hy":[],"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"],"S":[],"z.E":"c"},"e5":{"aP":[],"hz":[],"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"],"S":[],"z.E":"c"},"e7":{"aP":[],"ib":[],"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"],"S":[],"z.E":"c"},"e8":{"aP":[],"d6":[],"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"],"S":[],"z.E":"c"},"e9":{"aP":[],"ic":[],"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"],"S":[],"z.E":"c"},"ck":{"aP":[],"K":[],"z":["c"],"ao":["c"],"l":["c"],"aM":["c"],"v":["c"],"a1":[],"ak":["c"],"d":["c"],"aB":["c"],"S":[],"z.E":"c"},"fK":{"a_":[]},"dd":{"bB":[],"a_":[]},"cI":{"q":["1"]},"c2":{"d":["1"],"d.E":"1"},"aU":{"a_":[]},"ek":{"fJ":["1"]},"ad":{"cc":["1"]},"d9":{"E":["1","2"],"w":["1","2"]},"da":{"d9":["1","2"],"E":["1","2"],"w":["1","2"],"E.K":"1","E.V":"2"},"cC":{"v":["1"],"d":["1"],"d.E":"1"},"eo":{"q":["1"]},"b_":{"bw":["1"],"ns":["1"],"aY":["1"],"v":["1"],"d":["1"]},"cE":{"q":["1"]},"z":{"l":["1"],"v":["1"],"d":["1"]},"E":{"w":["1","2"]},"eq":{"v":["2"],"d":["2"],"d.E":"2"},"er":{"q":["2"]},"bw":{"aY":["1"],"v":["1"],"d":["1"]},"ey":{"bw":["1"],"aY":["1"],"v":["1"],"d":["1"]},"fZ":{"a7":["n","l<c>"]},"fY":{"a7":["l<c>","n"]},"eR":{"bh":["l<c>"]},"eY":{"du":["n","l<c>"]},"f3":{"a7":["n","n"],"a7.T":"n"},"fj":{"du":["n","l<c>"]},"fl":{"a7":["n","l<c>"],"a7.T":"l<c>"},"fk":{"a7":["l<c>","n"],"a7.T":"n"},"fE":{"a7":["n","l<c>"],"a7.T":"l<c>"},"aK":{"b3":["aK"]},"o":{"p":[],"b3":["p"]},"c":{"p":[],"b3":["p"]},"l":{"v":["1"],"d":["1"]},"p":{"b3":["p"]},"ed":{"cZ":[]},"aY":{"v":["1"],"d":["1"]},"n":{"b3":["n"],"hS":[]},"eP":{"a_":[]},"bB":{"a_":[]},"b2":{"a_":[]},"d4":{"a_":[]},"fb":{"a_":[]},"ei":{"a_":[]},"fC":{"a_":[]},"cA":{"a_":[]},"eV":{"a_":[]},"fm":{"a_":[]},"eg":{"a_":[]},"en":{"a6":["1"],"v":["1"],"d":["1"],"d.E":"1","a6.E":"1"},"fW":{"bY":[]},"cz":{"d":["c"],"d.E":"c"},"fv":{"q":["c"]},"hz":{"l":["c"],"v":["c"],"d":["c"]},"K":{"l":["c"],"v":["c"],"d":["c"]},"ic":{"l":["c"],"v":["c"],"d":["c"]},"hx":{"l":["c"],"v":["c"],"d":["c"]},"ib":{"l":["c"],"v":["c"],"d":["c"]},"hy":{"l":["c"],"v":["c"],"d":["c"]},"d6":{"l":["c"],"v":["c"],"d":["c"]},"hq":{"l":["o"],"v":["o"],"d":["o"]},"hr":{"l":["o"],"v":["o"],"d":["o"]},"dI":{"bh":["aL"]},"cd":{"a7":["l<c>","aL"]},"f2":{"bh":["l<c>"]},"fN":{"cd":[],"a7":["l<c>","aL"],"a7.T":"aL"},"fP":{"bh":["l<c>"]},"fO":{"bh":["l<c>"]},"fQ":{"cd":[],"a7":["l<c>","aL"],"a7.T":"aL"},"fR":{"cd":[],"a7":["l<c>","aL"],"a7.T":"aL"},"fS":{"bh":["l<c>"]},"fx":{"bh":["l<c>"]},"fy":{"bh":["l<c>"]},"W":{"q":["p"]},"dv":{"y":[],"d":["p"],"d.E":"p"},"dw":{"y":[],"d":["p"],"d.E":"p"},"dx":{"y":[],"d":["p"],"d.E":"p"},"dy":{"y":[],"d":["p"],"d.E":"p"},"dz":{"y":[],"d":["p"],"d.E":"p"},"dA":{"y":[],"d":["p"],"d.E":"p"},"dB":{"y":[],"d":["p"],"d.E":"p"},"dC":{"y":[],"d":["p"],"d.E":"p"},"dD":{"y":[],"d":["p"],"d.E":"p"},"dE":{"y":[],"d":["p"],"d.E":"p"},"dF":{"y":[],"d":["p"],"d.E":"p"},"dG":{"y":[],"d":["p"],"d.E":"p"},"dH":{"y":[],"d":["p"],"d.E":"p"},"eW":{"y":[],"d":["p"],"d.E":"p"},"f0":{"bs":[]},"bP":{"cT":[]},"dN":{"d":["r"],"d.E":"r"},"aw":{"d":["r"]},"f4":{"aw":[],"d":["r"],"d.E":"r"},"f5":{"aw":[],"d":["r"],"d.E":"r"},"f6":{"aw":[],"d":["r"],"d.E":"r"},"f7":{"aw":[],"d":["r"],"d.E":"r"},"f8":{"aw":[],"d":["r"],"d.E":"r"},"f9":{"aw":[],"d":["r"],"d.E":"r"},"dO":{"aw":[],"d":["r"],"d.E":"r"},"dP":{"aw":[],"d":["r"],"d.E":"r"},"dQ":{"aw":[],"d":["r"],"d.E":"r"},"fa":{"aw":[],"d":["r"],"d.E":"r"},"dR":{"aw":[],"d":["r"],"d.E":"r"},"dS":{"aw":[],"d":["r"],"d.E":"r"},"cn":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"co":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cp":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cq":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cr":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cs":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"ct":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cu":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cv":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cw":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cx":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"cy":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"d3":{"r":[],"y":[],"d":["p"],"q":["r"],"d.E":"p"},"ej":{"fn":[]},"r":{"y":[],"q":["r"],"d":["p"]}}'))
A.r_(v.typeUniverse,JSON.parse('{"d7":1,"eF":2,"ao":1,"ey":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aI
return{v:s("aU"),dI:s("dr"),fd:s("mk"),i:s("y"),e8:s("b3<@>"),U:s("be<n>"),dy:s("aK"),e:s("v<@>"),dJ:s("C"),Q:s("a_"),hh:s("dM"),h4:s("hq"),gN:s("hr"),Z:s("bq"),D:s("bf<av,c>"),gu:s("bf<c,n>"),eh:s("br<c>"),b:s("bO"),r:s("cT"),eJ:s("hx"),an:s("hy"),cu:s("hz"),bp:s("d<w<n,k?>>"),bM:s("d<o>"),hf:s("d<@>"),Y:s("d<c>"),b1:s("H<dM>"),cd:s("H<dN>"),O:s("H<a1>"),w:s("H<l<o>>"),d:s("H<w<n,k?>>"),e2:s("H<w<k?,k?>>"),df:s("H<G>"),fr:s("H<eb>"),aO:s("H<b5>"),h0:s("H<aF>"),fp:s("H<+(aF,l<o>)>"),au:s("H<+(c,l<o>)>"),ce:s("H<+(c,c)>"),bT:s("H<+(c,c,K)>"),fz:s("H<O>"),eK:s("H<aY<c>>"),eG:s("H<bi>"),s:s("H<n>"),h:s("H<K>"),u:s("H<o>"),gn:s("H<@>"),t:s("H<c>"),a6:s("H<k?>"),bN:s("H<c?>"),a:s("H<p>"),aP:s("ak<@>"),T:s("dV"),m:s("a1"),cj:s("bt"),aU:s("aM<@>"),gj:s("l<l<o>>"),aS:s("l<w<n,k?>>"),f2:s("l<+(aF,l<o>)>"),W:s("l<bi>"),dg:s("l<n>"),_:s("l<K>"),o:s("l<o>"),j:s("l<@>"),L:s("l<c>"),bj:s("l<p>"),gM:s("R<c,c>"),b6:s("R<n,k?>"),dS:s("w<n,O>"),f:s("w<@,@>"),dc:s("w<c,ag>"),bS:s("w<c,c>"),G:s("w<n,k?>"),fL:s("w<c,k?>"),cv:s("w<k?,k?>"),e9:s("d_"),d4:s("bV"),eB:s("aP"),bm:s("ck"),P:s("a8"),K:s("k"),eI:s("G"),e3:s("eb"),R:s("bg"),C:s("aF"),gT:s("uc"),bQ:s("+()"),eb:s("+dictionary,jpeg(w<n,k?>,K)"),dw:s("+(aX,aX?)"),ha:s("+(K,w<c,ag>)"),fY:s("+height,width(o,o)"),k:s("+(c,c)"),ei:s("+(k?,k?)"),eC:s("+(c,c,K)"),x:s("O"),cz:s("ed"),al:s("cz"),eg:s("aX"),J:s("aY<c>"),E:s("bh<aL>"),l:s("bY"),ac:s("bi"),N:s("n"),dm:s("S"),bV:s("bB"),h7:s("ib"),bv:s("d6"),go:s("ic"),p:s("K"),ak:s("bD"),dD:s("Y<c>"),c:s("ad<@>"),hg:s("da<k?,k?>"),dQ:s("ag"),av:s("c1"),ea:s("c2<w<n,k?>>"),y:s("x"),bO:s("x(k)"),fT:s("x(c)"),V:s("o"),z:s("@"),fO:s("@()"),A:s("@(k)"),B:s("@(k,bY)"),S:s("c"),eH:s("cc<a8>?"),bX:s("a1?"),X:s("k?"),fQ:s("bg?"),dk:s("n?"),aD:s("K?"),F:s("cB<@,@>?"),g:s("fM?"),a7:s("x?"),cD:s("o?"),I:s("c?"),n:s("p?"),q:s("p"),H:s("~"),M:s("~()"),f8:s("~(l<c>)"),eV:s("~(c,b7)"),as:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bk=J.fe.prototype
B.c=J.H.prototype
B.a=J.cV.prototype
B.b=J.cf.prototype
B.j=J.bR.prototype
B.bl=J.bt.prototype
B.bm=J.dX.prototype
B.bD=A.e0.prototype
B.x=A.e1.prototype
B.a6=A.e2.prototype
B.a7=A.e3.prototype
B.S=A.e4.prototype
B.a8=A.e5.prototype
B.y=A.e7.prototype
B.p=A.e8.prototype
B.f=A.ck.prototype
B.aE=J.fp.prototype
B.aa=J.bD.prototype
B.ab=new A.cU(A.tR(),A.aI("cU<c>"))
B.ac=new A.dJ(A.aI("dJ<0&>"))
B.H=new A.eZ()
B.a_=new A.eZ()
B.cN=new A.hv()
B.aH=new A.f3()
B.ad=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aI=function() {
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
B.aN=function(getTagFallback) {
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
B.aJ=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aM=function(hooks) {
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
B.aL=function(hooks) {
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
B.aK=function(hooks) {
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
B.ae=function(hooks) { return hooks; }

B.U=new A.fj()
B.r=new A.fl()
B.aO=new A.fm()
B.z=new A.i3()
B.V=new A.fE()
B.I=new A.ii()
B.af=new A.fN()
B.aP=new A.fQ()
B.aQ=new A.fR()
B.W=new A.fW()
B.a0=new A.bd(0,"rgba")
B.ag=new A.bd(1,"bgra")
B.ah=new A.bd(2,"abgr")
B.ai=new A.bd(3,"argb")
B.a1=new A.bd(4,"rgb")
B.aj=new A.bd(5,"bgr")
B.ak=new A.bd(6,"grayAlpha")
B.al=new A.bd(7,"red")
B.J=new A.eW(4294967295)
B.c6=new A.B(34,"commentNotAdded")
B.e=s([],t.s)
B.q=new A.C(B.c6,null,null,null,B.e,null)
B.bJ=new A.B(10,"formUnchangeable")
B.aR=new A.C(B.bJ,null,null,null,B.e,null)
B.bW=new A.B(24,"pictureNotAdded")
B.K=new A.C(B.bW,null,null,null,B.e,null)
B.cg=new A.B(44,"limitsWouldGetLost")
B.aS=new A.C(B.cg,null,null,null,B.e,null)
B.bI=new A.B(1,"emptyFile")
B.aT=new A.C(B.bI,null,null,null,B.e,null)
B.cc=new A.B(40,"orderFailed")
B.aU=new A.C(B.cc,null,null,null,B.e,null)
B.c2=new A.B(30,"commentLocked")
B.aV=new A.C(B.c2,null,null,null,B.e,null)
B.c5=new A.B(33,"commentNotRemoved")
B.aW=new A.C(B.c5,null,null,null,B.e,null)
B.t=new A.B(0,"unexpected")
B.aX=new A.C(B.t,null,null,null,B.e,"A chosen page has no file.")
B.bZ=new A.B(27,"formNotCopied")
B.am=new A.C(B.bZ,null,null,null,B.e,null)
B.ce=new A.B(42,"formPicturesFixed")
B.aY=new A.C(B.ce,null,null,null,B.e,null)
B.ck=new A.B(48,"passwordTooLong")
B.aZ=new A.C(B.ck,null,null,null,B.e,null)
B.bX=new A.B(25,"pictureTooLarge")
B.b_=new A.C(B.bX,null,null,null,B.e,null)
B.cf=new A.B(43,"limits")
B.b0=new A.C(B.cf,null,null,null,B.e,null)
B.bK=new A.B(11,"noMemory")
B.a2=new A.C(B.bK,null,null,null,B.e,null)
B.co=new A.B(8,"notWritten")
B.X=new A.C(B.co,null,null,null,B.e,null)
B.cj=new A.B(47,"passwordLetters")
B.b1=new A.C(B.cj,null,null,null,B.e,null)
B.b2=new A.C(B.t,null,null,null,B.e,"The comment has no place on the page.")
B.b3=new A.C(B.t,null,null,null,B.e,"The comment has no size on the page.")
B.c4=new A.B(32,"commentTextFailed")
B.b4=new A.C(B.c4,null,null,null,B.e,null)
B.cn=new A.B(7,"pageWithoutSize")
B.b5=new A.C(B.cn,null,null,null,B.e,null)
B.c9=new A.B(37,"formPagesFixed")
B.an=new A.C(B.c9,null,null,null,B.e,null)
B.bM=new A.B(13,"formNotFillable")
B.b6=new A.C(B.bM,null,null,null,B.e,null)
B.b7=new A.C(B.t,null,null,null,B.e,"A field to fill in is not in this PDF.")
B.ci=new A.B(46,"passwordMissing")
B.b8=new A.C(B.ci,null,null,null,B.e,null)
B.bY=new A.B(26,"pageUnchangeable")
B.u=new A.C(B.bY,null,null,null,B.e,null)
B.bN=new A.B(14,"noFields")
B.b9=new A.C(B.bN,null,null,null,B.e,null)
B.ao=new A.C(B.t,null,null,null,B.e,"The picture is not valid.")
B.c3=new A.B(31,"commentTextLocked")
B.ba=new A.C(B.c3,null,null,null,B.e,null)
B.bb=new A.C(B.t,null,null,null,B.e,"The picture has no size on the page.")
B.cp=new A.B(9,"unusualLock")
B.bc=new A.C(B.cp,null,null,null,B.e,null)
B.c_=new A.B(28,"noCommentsInForm")
B.bd=new A.C(B.c_,null,null,null,B.e,null)
B.c8=new A.B(36,"pageNotCopied")
B.ap=new A.C(B.c8,null,null,null,B.e,null)
B.c0=new A.B(29,"commentMissing")
B.Y=new A.C(B.c0,null,null,null,B.e,null)
B.aD=new A.B(4,"unknownProtection")
B.be=new A.C(B.aD,null,null,null,B.e,null)
B.c7=new A.B(35,"noPages")
B.bf=new A.C(B.c7,null,null,null,B.e,null)
B.bg=new A.C(B.t,null,null,null,B.e,"Could not make a new PDF.")
B.bh=new A.C(B.t,null,null,null,B.e,"The page size is not valid.")
B.ch=new A.B(45,"isOwnerPassword")
B.bi=new A.C(B.ch,null,null,null,B.e,null)
B.bL=new A.B(12,"formNotOpened")
B.L=new A.C(B.bL,null,null,null,B.e,null)
B.A=new A.av(0,"uint1")
B.B=new A.av(1,"uint2")
B.C=new A.av(10,"float32")
B.D=new A.av(11,"float64")
B.E=new A.av(2,"uint4")
B.n=new A.av(3,"uint8")
B.M=new A.av(4,"uint16")
B.N=new A.av(5,"uint32")
B.O=new A.av(6,"int8")
B.P=new A.av(7,"int16")
B.Q=new A.av(8,"int32")
B.F=new A.av(9,"float16")
B.bj=new A.hu(2,"sequence")
B.d=new A.bQ(0,"none")
B.i=new A.bQ(2,"ascii")
B.h=new A.bQ(3,"short")
B.l=new A.bQ(4,"long")
B.o=new A.bQ(5,"rational")
B.G=new A.bQ(7,"undefined")
B.a3=new A.fh(0,"yuv444")
B.bn=new A.fh(1,"yuv420")
B.bo=new A.fk(!1)
B.bp=s([16,8,0],t.t)
B.aq=s([252,243,207,63],t.t)
B.ar=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.as=s([63,207,243,252],t.t)
B.bq=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.Z=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.br=s([8,16],t.t)
B.at=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.au=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.v=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.R=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.bs=s(["Font"],t.s)
B.av=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.m=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.aw=s([1,0,0,1,0,0],t.u)
B.ax=s([254,253,251,247,239,223,191,127],t.t)
B.ay=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.az=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.bt=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.bu=s([],t.d)
B.a4=s([],t.t)
B.bv=s(["/Page","/Pages"],t.s)
B.bw=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.aA=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.k=new A.bf([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.gu)
B.a5=new A.bf([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.gu)
B.T={}
B.w=new A.aE(B.T,[],A.aI("aE<n,k?>"))
B.bx=new A.aE(B.T,[],A.aI("aE<n,+(c,c)>"))
B.by=new A.aE(B.T,[],A.aI("aE<c,+dictionary,jpeg(w<n,k?>,K)>"))
B.bz=new A.aE(B.T,[],A.aI("aE<c,+height,width(o,o)>"))
B.bG={high:0,medium:1,low:2}
B.cv=new A.cG(200,85)
B.cu=new A.cG(150,75)
B.ct=new A.cG(100,60)
B.bA=new A.aE(B.bG,[B.cv,B.cu,B.ct],A.aI("aE<n,+dots,jpeg(c,c)>"))
B.bB=new A.bf([B.A,1,B.B,3,B.E,15,B.n,255,B.M,65535,B.N,4294967295,B.O,127,B.P,32767,B.Q,2147483647,B.F,1,B.C,1,B.D,1],t.D)
B.bC=new A.bf([B.A,1,B.B,1,B.E,1,B.n,1,B.M,2,B.N,4,B.O,1,B.P,2,B.Q,4,B.F,2,B.C,4,B.D,8],t.D)
B.bO=new A.B(15,"fieldNotFillable")
B.bP=new A.B(16,"fieldReadOnly")
B.aB=new A.B(17,"fieldUnchangeable")
B.bQ=new A.B(18,"choiceStays")
B.aC=new A.B(19,"letters")
B.bR=new A.B(2,"needsPassword")
B.bS=new A.B(20,"choiceLetters")
B.bT=new A.B(21,"tooManyLetters")
B.bU=new A.B(22,"textTooLong")
B.bV=new A.B(23,"stampHidden")
B.c1=new A.B(3,"wrongPassword")
B.ca=new A.B(38,"deleteDamagedPageToo")
B.cb=new A.B(39,"pagesFixedByDamage")
B.cd=new A.B(41,"cropTooSmall")
B.cl=new A.B(5,"notPdf")
B.cm=new A.B(6,"pageDamaged")
B.aF=new A.N(0,0)
B.cq=new A.N(11,11)
B.cr=new A.N(5,15)
B.cs=new A.N(8,15)
B.bE={"/Form":0,"/Type3":1}
B.cw=new A.be(B.bE,2,t.U)
B.aG=new A.br([B.F,B.C,B.D],A.aI("br<av>"))
B.bF={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.cx=new A.be(B.bF,8,t.U)
B.cy=new A.br([3,4,5,6,7,8,11,13,14,17,18,28],t.eh)
B.cz=new A.br([40,41,47,60,62,91,93],t.eh)
B.a9=new A.be(B.T,0,A.aI("be<c>"))
B.bH={"/Sig":0,"/DocTimeStamp":1}
B.cA=new A.be(B.bH,2,t.U)
B.cB=A.bb("dr")
B.cC=A.bb("mk")
B.cD=A.bb("hq")
B.cE=A.bb("hr")
B.cF=A.bb("hx")
B.cG=A.bb("hy")
B.cH=A.bb("hz")
B.cI=A.bb("k")
B.cJ=A.bb("ib")
B.cK=A.bb("d6")
B.cL=A.bb("ic")
B.cM=A.bb("K")})();(function staticFields(){$.iT=null
$.aS=A.b([],A.aI("H<k>"))
$.nO=null
$.hY=0
$.mr=A.rS()
$.nd=null
$.nc=null
$.p1=null
$.oP=null
$.pb=null
$.l3=null
$.lH=null
$.mQ=null
$.j3=A.b([],A.aI("H<l<k>?>"))
$.df=null
$.eJ=null
$.eK=null
$.mE=!1
$.a4=B.I
$.ac=null
$.nj=A.o5()})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"u7","pj",()=>A.lv("_$dart_dartClosure"))
s($,"u6","h6",()=>A.lv("_$dart_dartClosure_dartJSInterop"))
s($,"uq","px",()=>A.qn(0))
s($,"uw","pA",()=>A.b([new J.ff()],A.aI("H<ee>")))
s($,"uf","pn",()=>A.bC(A.ia({
toString:function(){return"$receiver$"}})))
s($,"ug","po",()=>A.bC(A.ia({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"uh","pp",()=>A.bC(A.ia(null)))
s($,"ui","pq",()=>A.bC(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"ul","pt",()=>A.bC(A.ia(void 0)))
s($,"um","pu",()=>A.bC(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"uk","ps",()=>A.bC(A.o3(null)))
s($,"uj","pr",()=>A.bC(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"uo","pw",()=>A.bC(A.o3(void 0)))
s($,"un","pv",()=>A.bC(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"up","mY",()=>A.qC())
s($,"ut","h7",()=>A.h4(B.cI))
s($,"ud","mX",()=>{A.qq()
return $.hY})
s($,"ub","pm",()=>{var r=new A.iS(new DataView(new ArrayBuffer(A.rj(8))))
r.ed()
return r})
s($,"u8","pk",()=>J.pE(B.y.gI(A.qk(A.b([1],t.t))),0,null).getInt8(0)===1?B.a_:B.H)
s($,"uv","pz",()=>A.nx(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"uy","pB",()=>{var r=null,q="ISOSpeed"
return A.an([11,A.h("ProcessingSoftware",B.i,r),254,A.h("SubfileType",B.l,1),255,A.h("OldSubfileType",B.l,1),256,A.h("ImageWidth",B.l,1),257,A.h("ImageLength",B.l,1),258,A.h("BitsPerSample",B.h,1),259,A.h("Compression",B.h,1),262,A.h("PhotometricInterpretation",B.h,1),263,A.h("Thresholding",B.h,1),264,A.h("CellWidth",B.h,1),265,A.h("CellLength",B.h,1),266,A.h("FillOrder",B.h,1),269,A.h("DocumentName",B.i,r),270,A.h("ImageDescription",B.i,r),271,A.h("Make",B.i,r),272,A.h("Model",B.i,r),273,A.h("StripOffsets",B.l,r),274,A.h("Orientation",B.h,1),277,A.h("SamplesPerPixel",B.h,1),278,A.h("RowsPerStrip",B.l,1),279,A.h("StripByteCounts",B.l,1),280,A.h("MinSampleValue",B.h,1),281,A.h("MaxSampleValue",B.h,1),282,A.h("XResolution",B.o,1),283,A.h("YResolution",B.o,1),284,A.h("PlanarConfiguration",B.h,1),285,A.h("PageName",B.i,r),286,A.h("XPosition",B.o,1),287,A.h("YPosition",B.o,1),290,A.h("GrayResponseUnit",B.h,1),291,A.h("GrayResponseCurve",B.d,r),292,A.h("T4Options",B.d,r),293,A.h("T6Options",B.d,r),296,A.h("ResolutionUnit",B.h,1),297,A.h("PageNumber",B.h,2),300,A.h("ColorResponseUnit",B.d,r),301,A.h("TransferFunction",B.h,768),305,A.h("Software",B.i,r),306,A.h("DateTime",B.i,r),315,A.h("Artist",B.i,r),316,A.h("HostComputer",B.i,r),317,A.h("Predictor",B.h,1),318,A.h("WhitePoint",B.o,2),319,A.h("PrimaryChromaticities",B.o,6),320,A.h("ColorMap",B.h,r),321,A.h("HalftoneHints",B.h,2),322,A.h("TileWidth",B.l,1),323,A.h("TileLength",B.l,1),324,A.h("TileOffsets",B.l,r),325,A.h("TileByteCounts",B.l,r),326,A.h("BadFaxLines",B.d,r),327,A.h("CleanFaxData",B.d,r),328,A.h("ConsecutiveBadFaxLines",B.d,r),332,A.h("InkSet",B.d,r),333,A.h("InkNames",B.d,r),334,A.h("NumberofInks",B.d,r),336,A.h("DotRange",B.d,r),337,A.h("TargetPrinter",B.i,r),338,A.h("ExtraSamples",B.h,r),339,A.h("SampleFormat",B.h,1),340,A.h("SMinSampleValue",B.d,r),341,A.h("SMaxSampleValue",B.d,r),342,A.h("TransferRange",B.d,r),343,A.h("ClipPath",B.d,r),512,A.h("JPEGProc",B.d,r),513,A.h("JPEGInterchangeFormat",B.d,r),514,A.h("JPEGInterchangeFormatLength",B.d,r),529,A.h("YCbCrCoefficients",B.o,3),530,A.h("YCbCrSubSampling",B.h,1),531,A.h("YCbCrPositioning",B.h,1),532,A.h("ReferenceBlackWhite",B.o,6),700,A.h("ApplicationNotes",B.h,1),18246,A.h("Rating",B.h,1),33421,A.h("CFARepeatPatternDim",B.d,r),33422,A.h("CFAPattern",B.d,r),33423,A.h("BatteryLevel",B.d,r),33432,A.h("Copyright",B.i,r),33434,A.h("ExposureTime",B.o,1),33437,A.h("FNumber",B.o,r),33723,A.h("IPTC-NAA",B.l,1),34665,A.h("ExifOffset",B.d,r),34675,A.h("InterColorProfile",B.d,r),34850,A.h("ExposureProgram",B.h,1),34852,A.h("SpectralSensitivity",B.i,r),34853,A.h("GPSOffset",B.d,r),34855,A.h(q,B.l,1),34856,A.h("OECF",B.d,r),34864,A.h("SensitivityType",B.h,1),34866,A.h("RecommendedExposureIndex",B.l,1),34867,A.h(q,B.l,1),36864,A.h("ExifVersion",B.G,r),36867,A.h("DateTimeOriginal",B.i,r),36868,A.h("DateTimeDigitized",B.i,r),36880,A.h("OffsetTime",B.i,r),36881,A.h("OffsetTimeOriginal",B.i,r),36882,A.h("OffsetTimeDigitized",B.i,r),37121,A.h("ComponentsConfiguration",B.G,r),37122,A.h("CompressedBitsPerPixel",B.d,r),37377,A.h("ShutterSpeedValue",B.d,r),37378,A.h("ApertureValue",B.d,r),37379,A.h("BrightnessValue",B.d,r),37380,A.h("ExposureBiasValue",B.d,r),37381,A.h("MaxApertureValue",B.d,r),37382,A.h("SubjectDistance",B.d,r),37383,A.h("MeteringMode",B.d,r),37384,A.h("LightSource",B.d,r),37385,A.h("Flash",B.d,r),37386,A.h("FocalLength",B.d,r),37396,A.h("SubjectArea",B.d,r),37500,A.h("MakerNote",B.G,r),37510,A.h("UserComment",B.G,r),37520,A.h("SubSecTime",B.d,r),37521,A.h("SubSecTimeOriginal",B.d,r),37522,A.h("SubSecTimeDigitized",B.d,r),40091,A.h("XPTitle",B.d,r),40092,A.h("XPComment",B.d,r),40093,A.h("XPAuthor",B.d,r),40094,A.h("XPKeywords",B.d,r),40095,A.h("XPSubject",B.d,r),40960,A.h("FlashPixVersion",B.d,r),40961,A.h("ColorSpace",B.h,1),40962,A.h("ExifImageWidth",B.h,1),40963,A.h("ExifImageLength",B.h,1),40964,A.h("RelatedSoundFile",B.d,r),40965,A.h("InteroperabilityOffset",B.d,r),41483,A.h("FlashEnergy",B.d,r),41484,A.h("SpatialFrequencyResponse",B.d,r),41486,A.h("FocalPlaneXResolution",B.d,r),41487,A.h("FocalPlaneYResolution",B.d,r),41488,A.h("FocalPlaneResolutionUnit",B.d,r),41492,A.h("SubjectLocation",B.d,r),41493,A.h("ExposureIndex",B.d,r),41495,A.h("SensingMethod",B.d,r),41728,A.h("FileSource",B.d,r),41729,A.h("SceneType",B.d,r),41730,A.h("CVAPattern",B.d,r),41985,A.h("CustomRendered",B.d,r),41986,A.h("ExposureMode",B.d,r),41987,A.h("WhiteBalance",B.d,r),41988,A.h("DigitalZoomRatio",B.d,r),41989,A.h("FocalLengthIn35mmFilm",B.d,r),41990,A.h("SceneCaptureType",B.d,r),41991,A.h("GainControl",B.d,r),41992,A.h("Contrast",B.d,r),41993,A.h("Saturation",B.d,r),41994,A.h("Sharpness",B.d,r),41995,A.h("DeviceSettingDescription",B.d,r),41996,A.h("SubjectDistanceRange",B.d,r),42016,A.h("ImageUniqueID",B.d,r),42032,A.h("CameraOwnerName",B.i,r),42033,A.h("BodySerialNumber",B.i,r),42034,A.h("LensSpecification",B.d,r),42035,A.h("LensMake",B.i,r),42036,A.h("LensModel",B.i,r),42037,A.h("LensSerialNumber",B.i,r),42240,A.h("Gamma",B.o,1),50341,A.h("PrintIM",B.d,r),59932,A.h("Padding",B.d,r),59933,A.h("OffsetSchema",B.d,r),65e3,A.h("OwnerName",B.i,r),65001,A.h("SerialNumber",B.i,r)],t.S,A.aI("f1"))})
s($,"ur","mZ",()=>A.qi(1))
s($,"us","py",()=>A.qB(B.x.gI($.mZ()),0,null))
s($,"u4","mf",()=>new A.hc().$0())
s($,"u5","pi",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aI("H<d6>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.mf(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.pO((A.na(k)<<24|k<<16|k<<8|A.na(k)^k)>>>0,m))}j.push(A.nx(p))}return j})
s($,"uu","n_",()=>A.ay("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"ua","pl",()=>$.pm())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bU,ArrayBuffer:A.d_,ArrayBufferView:A.e6,DataView:A.e0,Float32Array:A.e1,Float64Array:A.e2,Int16Array:A.e3,Int32Array:A.e4,Int8Array:A.e5,Uint16Array:A.e7,Uint32Array:A.e8,Uint8ClampedArray:A.e9,CanvasPixelArray:A.e9,Uint8Array:A.ck})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ao.$nativeSuperclassTag="ArrayBufferView"
A.et.$nativeSuperclassTag="ArrayBufferView"
A.eu.$nativeSuperclassTag="ArrayBufferView"
A.bV.$nativeSuperclassTag="ArrayBufferView"
A.ev.$nativeSuperclassTag="ArrayBufferView"
A.ew.$nativeSuperclassTag="ArrayBufferView"
A.aP.$nativeSuperclassTag="ArrayBufferView"})()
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
Function.prototype.$1$3=function(a,b,c){return this(a,b,c)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.lK
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()