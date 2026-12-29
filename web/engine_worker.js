// Built by tool/build_engine_worker.dart. Source 3354063a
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
if(a[b]!==s){A.xL(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.pa(b)
return new s(c,this)}:function(){if(s===null)s=A.pa(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.pa(a).prototype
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
pk(a,b,c,d){return{i:a,p:b,e:c,x:d}},
nq(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.pg==null){A.xn()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.qE("Return interceptor for "+A.N(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.k5
if(o==null)o=$.k5=A.np(n)
p=q[o]}if(p!=null)return p
p=A.xu(a)
if(p!=null)return p
if(typeof a=="function")return B.bQ
s=Object.getPrototypeOf(a)
if(s==null)return B.aZ
if(s===Object.prototype)return B.aZ
if(typeof q=="function"){o=$.k5
if(o==null)o=$.k5=A.np(n)
Object.defineProperty(q,o,{value:B.aq,enumerable:false,writable:true,configurable:true})
return B.aq}return B.aq},
pY(a,b){if(a<0||a>4294967295)throw A.e(A.ar(a,0,4294967295,"length",null))
return J.u6(new Array(a),b)},
ix(a,b){if(a<0)throw A.e(A.aN("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("A<0>"))},
iw(a,b){if(a<0)throw A.e(A.aN("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("A<0>"))},
u6(a,b){var s=A.b(a,b.i("A<0>"))
s.$flags=1
return s},
u7(a,b){var s=t.bP
return J.ov(s.a(a),s.a(b))},
pZ(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
u8(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.pZ(r))break;++b}return b},
u9(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.pZ(q))break}return b},
cy(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dt.prototype
return J.ew.prototype}if(typeof a=="string")return J.cf.prototype
if(a==null)return J.ev.prototype
if(typeof a=="boolean")return J.fZ.prototype
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dv.prototype
if(typeof a=="bigint")return J.du.prototype
return a}if(a instanceof A.n)return a
return J.nq(a)},
G(a){if(typeof a=="string")return J.cf.prototype
if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dv.prototype
if(typeof a=="bigint")return J.du.prototype
return a}if(a instanceof A.n)return a
return J.nq(a)},
ab(a){if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dv.prototype
if(typeof a=="bigint")return J.du.prototype
return a}if(a instanceof A.n)return a
return J.nq(a)},
xg(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dt.prototype
return J.ew.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.c0.prototype
return a},
pe(a){if(typeof a=="number")return J.cH.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.c0.prototype
return a},
xh(a){if(typeof a=="number")return J.cH.prototype
if(typeof a=="string")return J.cf.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.c0.prototype
return a},
xi(a){if(typeof a=="string")return J.cf.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.c0.prototype
return a},
c7(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dv.prototype
if(typeof a=="bigint")return J.du.prototype
return a}if(a instanceof A.n)return a
return J.nq(a)},
z(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cy(a).R(a,b)},
dW(a){if(typeof a=="number")return-a
return J.xg(a).f9(a)},
T(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.xs(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.G(a).h(a,b)},
dX(a,b,c){return J.ab(a).m(a,b,c)},
b_(a,b){return J.ab(a).p(a,b)},
tA(a,b){return J.ab(a).I(a,b)},
ot(a,b){return J.xi(a).eC(a,b)},
px(a,b){return J.ab(a).a4(a,b)},
hY(a){return J.c7(a).eE(a)},
py(a,b,c){return J.c7(a).ce(a,b,c)},
tB(a){return J.c7(a).eG(a)},
tC(a,b,c){return J.c7(a).cf(a,b,c)},
tD(a){return J.c7(a).eH(a)},
tE(a,b,c){return J.c7(a).eI(a,b,c)},
pz(a){return J.c7(a).eJ(a)},
ou(a,b,c){return J.c7(a).cg(a,b,c)},
bj(a){return J.c7(a).eK(a)},
bk(a,b,c){return J.c7(a).ci(a,b,c)},
pA(a,b){return J.ab(a).cj(a,b)},
pB(a){return J.pe(a).aM(a)},
ov(a,b){return J.xh(a).an(a,b)},
pC(a,b){return J.G(a).G(a,b)},
hZ(a,b){return J.ab(a).Y(a,b)},
tF(a,b){return J.ab(a).ae(a,b)},
tG(a,b,c){return J.ab(a).cm(a,b,c)},
pD(a){return J.pe(a).bd(a)},
pE(a,b){return J.ab(a).a0(a,b)},
dY(a){return J.ab(a).ga3(a)},
b0(a){return J.cy(a).gF(a)},
pF(a){return J.G(a).gJ(a)},
C(a){return J.ab(a).gq(a)},
ow(a){return J.ab(a).gT(a)},
an(a){return J.G(a).gk(a)},
tH(a){return J.ab(a).gf1(a)},
tI(a){return J.cy(a).gaf(a)},
i_(a,b,c){return J.ab(a).aR(a,b,c)},
tJ(a,b){return J.G(a).sk(a,b)},
tK(a,b,c,d,e){return J.ab(a).aa(a,b,c,d,e)},
dj(a,b){return J.ab(a).aC(a,b)},
pG(a,b){return J.ab(a).am(a,b)},
tL(a,b){return J.ab(a).cB(a,b)},
ox(a){return J.pe(a).v(a)},
c8(a){return J.cy(a).A(a)},
fX:function fX(){},
fZ:function fZ(){},
ev:function ev(){},
ex:function ex(){},
ch:function ch(){},
hd:function hd(){},
c0:function c0(){},
bN:function bN(){},
du:function du(){},
dv:function dv(){},
A:function A(a){this.$ti=a},
fY:function fY(){},
iy:function iy(a){this.$ti=a},
cA:function cA(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cH:function cH(){},
dt:function dt(){},
ew:function ew(){},
cf:function cf(){}},A={oE:function oE(){},
e2(a,b,c){if(t.U.b(a))return new A.eZ(a,b.i("@<0>").K(c).i("eZ<1,2>"))
return new A.cB(a,b.i("@<0>").K(c).i("cB<1,2>"))},
q0(a){return new A.cg("Field '"+a+"' has been assigned during initialization.")},
iB(a){return new A.cg("Field '"+a+"' has not been initialized.")},
ub(a){return new A.cg("Field '"+a+"' has already been initialized.")},
bX(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
j6(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
hP(a,b,c){return a},
ph(a){var s,r
for(s=$.b8.length,r=0;r<s;++r)if(a===$.b8[r])return!0
return!1},
cp(a,b,c,d){A.av(b,"start")
if(c!=null){A.av(c,"end")
if(b>c)A.r(A.ar(b,0,c,"start",null))}return new A.bW(a,b,c,d.i("bW<0>"))},
h6(a,b,c,d){if(t.U.b(a))return new A.cC(a,b,c.i("@<0>").K(d).i("cC<1,2>"))
return new A.bQ(a,b,c.i("@<0>").K(d).i("bQ<1,2>"))},
qB(a,b,c){var s="count"
if(t.U.b(a)){A.e_(b,s,t.S)
A.av(b,s)
return new A.dr(a,b,c.i("dr<0>"))}A.e_(b,s,t.S)
A.av(b,s)
return new A.bV(a,b,c.i("bV<0>"))},
aP(a,b,c){return new A.dq(a,b,c.i("dq<0>"))},
V(){return new A.d0("No element")},
u4(){return new A.d0("Too many elements")},
pU(){return new A.d0("Too few elements")},
hl(a,b,c,d,e){if(c-b<=32)A.uB(a,b,c,d,e)
else A.uA(a,b,c,d,e)},
uB(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.G(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.aJ()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
uA(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.a.a6(a5-a4+1,6),i=a4+j,h=a5-j,g=B.a.a6(a4+a5,2),f=g-j,e=g+j,d=J.G(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aJ()
if(a2>0){s=a1
a1=a0
a0=s}d.m(a3,i,c)
d.m(a3,g,a)
d.m(a3,h,a1)
d.m(a3,f,d.h(a3,a4))
d.m(a3,e,d.h(a3,a5))
r=a4+1
q=a5-1
p=J.z(a6.$2(b,a0),0)
if(p)for(o=r;o<=q;++o){n=d.h(a3,o)
m=a6.$2(n,b)
if(m===0)continue
if(m<0){if(o!==r){d.m(a3,o,d.h(a3,r))
d.m(a3,r,n)}++r}else for(;;){m=a6.$2(d.h(a3,q),b)
if(m>0){--q
continue}else{l=q-1
if(m<0){d.m(a3,o,d.h(a3,r))
k=r+1
d.m(a3,r,d.h(a3,q))
d.m(a3,q,n)
q=l
r=k
break}else{d.m(a3,o,d.h(a3,q))
d.m(a3,q,n)
q=l
break}}}}else for(o=r;o<=q;++o){n=d.h(a3,o)
if(a6.$2(n,b)<0){if(o!==r){d.m(a3,o,d.h(a3,r))
d.m(a3,r,n)}++r}else if(a6.$2(n,a0)>0)for(;;)if(a6.$2(d.h(a3,q),a0)>0){--q
if(q<o)break
continue}else{l=q-1
if(a6.$2(d.h(a3,q),b)<0){d.m(a3,o,d.h(a3,r))
k=r+1
d.m(a3,r,d.h(a3,q))
d.m(a3,q,n)
r=k}else{d.m(a3,o,d.h(a3,q))
d.m(a3,q,n)}q=l
break}}a2=r-1
d.m(a3,a4,d.h(a3,a2))
d.m(a3,a2,b)
a2=q+1
d.m(a3,a5,d.h(a3,a2))
d.m(a3,a2,a0)
A.hl(a3,a4,r-2,a6,a7)
A.hl(a3,q+2,a5,a6,a7)
if(p)return
if(r<i&&q>h){while(J.z(a6.$2(d.h(a3,r),b),0))++r
while(J.z(a6.$2(d.h(a3,q),a0),0))--q
for(o=r;o<=q;++o){n=d.h(a3,o)
if(a6.$2(n,b)===0){if(o!==r){d.m(a3,o,d.h(a3,r))
d.m(a3,r,n)}++r}else if(a6.$2(n,a0)===0)for(;;)if(a6.$2(d.h(a3,q),a0)===0){--q
if(q<o)break
continue}else{l=q-1
if(a6.$2(d.h(a3,q),b)<0){d.m(a3,o,d.h(a3,r))
k=r+1
d.m(a3,r,d.h(a3,q))
d.m(a3,q,n)
r=k}else{d.m(a3,o,d.h(a3,q))
d.m(a3,q,n)}q=l
break}}A.hl(a3,r,q,a6,a7)}else A.hl(a3,r,q,a6,a7)},
d3:function d3(a){this.a=0
this.b=a},
cq:function cq(a){this.a=0
this.b=a},
cr:function cr(){},
e3:function e3(a,b){this.a=a
this.$ti=b},
cB:function cB(a,b){this.a=a
this.$ti=b},
eZ:function eZ(a,b){this.a=a
this.$ti=b},
eY:function eY(){},
jM:function jM(a,b){this.a=a
this.b=b},
bE:function bE(a,b){this.a=a
this.$ti=b},
by:function by(a,b){this.a=a
this.$ti=b},
i7:function i7(a,b){this.a=a
this.b=b},
i6:function i6(a){this.a=a},
cg:function cg(a){this.a=a},
ay:function ay(a){this.a=a},
j1:function j1(){},
x:function x(){},
a5:function a5(){},
bW:function bW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bP:function bP(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.$ti=c},
cC:function cC(a,b,c){this.a=a
this.b=b
this.$ti=c},
cK:function cK(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
c1:function c1(a,b,c){this.a=a
this.b=b
this.$ti=c},
bH:function bH(a,b,c){this.a=a
this.b=b
this.$ti=c},
em:function em(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eU:function eU(a,b,c){this.a=a
this.b=b
this.$ti=c},
d2:function d2(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
bV:function bV(a,b,c){this.a=a
this.b=b
this.$ti=c},
dr:function dr(a,b,c){this.a=a
this.b=b
this.$ti=c},
eR:function eR(a,b,c){this.a=a
this.b=b
this.$ti=c},
bG:function bG(a){this.$ti=a},
ej:function ej(a){this.$ti=a},
cF:function cF(a,b,c){this.a=a
this.b=b
this.$ti=c},
dq:function dq(a,b,c){this.a=a
this.b=b
this.$ti=c},
X:function X(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
a9:function a9(){},
bs:function bs(){},
dE:function dE(){},
bq:function bq(a,b){this.a=a
this.$ti=b},
fk:function fk(){},
pN(){throw A.e(A.aG("Cannot modify unmodifiable Map"))},
tW(){throw A.e(A.aG("Cannot modify constant Set"))},
t7(a){var s=A.t6(a)
if(s!=null)return s
return"minified:"+a},
xs(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
N(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.c8(a)
return s},
eM(a){var s,r=$.qn
if(r==null)r=$.qn=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
eN(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.e(A.ar(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
iV(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.dF(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
hf(a){var s,r,q,p
if(a instanceof A.n)return A.aS(A.ac(a),null)
s=J.cy(a)
if(s===B.bP||s===B.bR||t.cx.b(a)){r=B.as(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aS(A.ac(a),null)},
qu(a){var s,r,q
if(a==null||typeof a=="number"||A.lL(a))return J.c8(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aO)return a.A(0)
if(a instanceof A.al)return a.ev(!0)
s=$.ty()
for(r=0;r<1;++r){q=s[r].iB(a)
if(q!=null)return q}return"Instance of '"+A.hf(a)+"'"},
uq(){return Date.now()},
us(){var s,r
if($.iW!==0)return
$.iW=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.iW=1e6
$.oK=new A.iU(r)},
qm(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
ut(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r){q=a[r]
if(!A.df(q))throw A.e(A.cx(q))
if(q<=65535)B.b.p(p,q)
else if(q<=1114111){B.b.p(p,55296+(B.a.B(q-65536,10)&1023))
B.b.p(p,56320+(q&1023))}else throw A.e(A.cx(q))}return A.qm(p)},
qv(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.df(q))throw A.e(A.cx(q))
if(q<0)throw A.e(A.cx(q))
if(q>65535)return A.ut(a)}return A.qm(a)},
uu(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
eO(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.B(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.ar(a,0,1114111,null,null))},
qx(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.a.a8(h,1000)
g+=B.a.a6(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
b5(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
he(a){return a.c?A.b5(a).getUTCFullYear()+0:A.b5(a).getFullYear()+0},
qs(a){return a.c?A.b5(a).getUTCMonth()+1:A.b5(a).getMonth()+1},
qo(a){return a.c?A.b5(a).getUTCDate()+0:A.b5(a).getDate()+0},
qp(a){return a.c?A.b5(a).getUTCHours()+0:A.b5(a).getHours()+0},
qr(a){return a.c?A.b5(a).getUTCMinutes()+0:A.b5(a).getMinutes()+0},
qt(a){return a.c?A.b5(a).getUTCSeconds()+0:A.b5(a).getSeconds()+0},
qq(a){return a.c?A.b5(a).getUTCMilliseconds()+0:A.b5(a).getMilliseconds()+0},
ur(a){var s=a.$thrownJsError
if(s==null)return null
return A.dT(s)},
qw(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ah(a,s)
a.$thrownJsError=s
s.stack=b.A(0)}},
P(a){throw A.e(A.cx(a))},
a(a,b){if(a==null)J.an(a)
throw A.e(A.hQ(a,b))},
hQ(a,b){var s,r="index"
if(!A.df(b))return new A.bl(!0,b,r,null)
s=A.k(J.an(a))
if(b<0||b>=s)return A.fT(b,s,a,null,r)
return A.j_(b,r)},
x6(a,b,c){if(a>c)return A.ar(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ar(b,a,c,"end",null)
return new A.bl(!0,b,"end",null)},
cx(a){return new A.bl(!0,a,null,null)},
aT(a){return a},
e(a){return A.ah(a,new Error())},
ah(a,b){var s
if(a==null)a=new A.bZ()
b.dartException=a
s=A.xM
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
xM(){return J.c8(this.dartException)},
r(a,b){throw A.ah(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.r(A.vz(a,b,c),s)},
vz(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.eV("'"+s+"': Cannot "+o+" "+l+k+n)},
L(a){throw A.e(A.a3(a))},
c_(a){var s,r,q,p,o,n
a=A.t3(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.jh(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
ji(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
qD(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
oF(a,b){var s=b==null,r=s?null:b.method
return new A.h0(a,r,s?null:b.receiver)},
aU(a){var s
if(a==null)return new A.iH(a)
if(a instanceof A.el){s=a.a
return A.cz(a,s==null?A.fl(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cz(a,a.dartException)
return A.wM(a)},
cz(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
wM(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.B(r,16)&8191)===10)switch(q){case 438:return A.cz(a,A.oF(A.N(s)+" (Error "+q+")",null))
case 445:case 5007:A.N(s)
return A.cz(a,new A.eL())}}if(a instanceof TypeError){p=$.tg()
o=$.th()
n=$.ti()
m=$.tj()
l=$.tm()
k=$.tn()
j=$.tl()
$.tk()
i=$.tp()
h=$.to()
g=p.aS(s)
if(g!=null)return A.cz(a,A.oF(A.aB(s),g))
else{g=o.aS(s)
if(g!=null){g.method="call"
return A.cz(a,A.oF(A.aB(s),g))}else if(n.aS(s)!=null||m.aS(s)!=null||l.aS(s)!=null||k.aS(s)!=null||j.aS(s)!=null||m.aS(s)!=null||i.aS(s)!=null||h.aS(s)!=null){A.aB(s)
return A.cz(a,new A.eL())}}return A.cz(a,new A.hp(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.eS()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cz(a,new A.bl(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.eS()
return a},
dT(a){var s
if(a instanceof A.el)return a.b
if(a==null)return new A.fe(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fe(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hT(a){if(a==null)return J.b0(a)
if(typeof a=="object")return A.eM(a)
return J.b0(a)},
x0(a){if(typeof a=="number")return B.c.gF(a)
if(a instanceof A.hJ)return A.eM(a)
if(a instanceof A.al)return a.gF(a)
return A.hT(a)},
rL(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
xc(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
vX(a,b,c,d,e,f){t.Z.a(a)
switch(A.k(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.jQ("Unsupported number of arguments for wrapped closure"))},
dR(a,b){var s=a.$identity
if(!!s)return s
s=A.x1(a,b)
a.$identity=s
return s},
x1(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.vX)},
tU(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.hm().constructor.prototype):Object.create(new A.dm(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.pM(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.tQ(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.pM(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
tQ(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.tN)}throw A.e("Error in functionType of tearoff")},
tR(a,b,c,d){var s=A.pL
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
pM(a,b,c,d){if(c)return A.tT(a,b,d)
return A.tR(b.length,d,a,b)},
tS(a,b,c,d){var s=A.pL,r=A.tO
switch(b?-1:a){case 0:throw A.e(new A.hi("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
tT(a,b,c){var s,r
if($.pJ==null)$.pJ=A.pI("interceptor")
if($.pK==null)$.pK=A.pI("receiver")
s=b.length
r=A.tS(s,c,a,b)
return r},
pa(a){return A.tU(a)},
tN(a,b){return A.fi(v.typeUniverse,A.ac(a.a),b)},
pL(a){return a.a},
tO(a){return a.b},
pI(a){var s,r,q,p=new A.dm("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aN("Field name "+a+" not found.",null))},
np(a){return v.getIsolateTag(a)},
yw(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
xu(a){var s,r,q,p,o,n=A.aB($.rO.$1(a)),m=$.mR[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.nB[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fm($.rC.$2(a,n))
if(q!=null){m=$.mR[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.nB[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.nO(s)
$.mR[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.nB[n]=s
return s}if(p==="-"){o=A.nO(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.t_(a,s)
if(p==="*")throw A.e(A.qE(n))
if(v.leafTags[n]===true){o=A.nO(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.t_(a,s)},
t_(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.pk(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
nO(a){return J.pk(a,!1,null,!!a.$ib3)},
xv(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.nO(s)
else return J.pk(s,c,null,null)},
xn(){if(!0===$.pg)return
$.pg=!0
A.xo()},
xo(){var s,r,q,p,o,n,m,l
$.mR=Object.create(null)
$.nB=Object.create(null)
A.xm()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.t2.$1(o)
if(n!=null){m=A.xv(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
xm(){var s,r,q,p,o,n,m=B.b7()
m=A.dQ(B.b8,A.dQ(B.b9,A.dQ(B.at,A.dQ(B.at,A.dQ(B.ba,A.dQ(B.bb,A.dQ(B.bc(B.as),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.rO=new A.nt(p)
$.rC=new A.nu(o)
$.t2=new A.nv(n)},
dQ(a,b){return a(b)||b},
x3(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
q_(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.il("Illegal RegExp pattern ("+String(o)+")",a,null))},
xH(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.cI){s=B.h.aK(a,c)
return b.b.test(s)}else return!J.ot(b,B.h.aK(a,c)).gJ(0)},
rK(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
t3(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aZ(a,b,c){var s
if(typeof b=="string")return A.xJ(a,b,c)
if(b instanceof A.cI){s=b.gec()
s.lastIndex=0
return a.replace(s,A.rK(c))}return A.xI(a,b,c)},
xI(a,b,c){var s,r,q,p
for(s=J.ot(b,a),s=s.gq(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gcI())+c
r=p.gcl()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
xJ(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.t3(b),"g"),A.rK(c))},
F:function F(a,b){this.a=a
this.b=b},
d9:function d9(a,b){this.a=a
this.b=b},
f8:function f8(a,b){this.a=a
this.b=b},
f9:function f9(a,b){this.a=a
this.b=b},
fa:function fa(a,b){this.a=a
this.b=b},
da:function da(a,b){this.a=a
this.b=b},
dJ:function dJ(a,b){this.a=a
this.b=b},
fb:function fb(a,b){this.a=a
this.b=b},
db:function db(a,b){this.a=a
this.b=b},
fc:function fc(a,b){this.a=a
this.b=b},
dc:function dc(a,b,c){this.a=a
this.b=b
this.c=c},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
dd:function dd(a,b,c){this.a=a
this.b=b
this.c=c},
dL:function dL(a,b,c){this.a=a
this.b=b
this.c=c},
dn:function dn(){},
id:function id(a,b,c){this.a=a
this.b=b
this.c=c},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
d6:function d6(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bA:function bA(a,b){this.a=a
this.$ti=b},
dp:function dp(){},
aV:function aV(a,b,c){this.a=a
this.b=b
this.$ti=c},
bb:function bb(a,b){this.a=a
this.$ti=b},
fW:function fW(){},
bM:function bM(a,b){this.a=a
this.$ti=b},
iU:function iU(a){this.a=a},
eQ:function eQ(){},
jh:function jh(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eL:function eL(){},
h0:function h0(a,b,c){this.a=a
this.b=b
this.c=c},
hp:function hp(a){this.a=a},
iH:function iH(a){this.a=a},
el:function el(a,b){this.a=a
this.b=b},
fe:function fe(a){this.a=a
this.b=null},
aO:function aO(){},
fz:function fz(){},
fA:function fA(){},
hn:function hn(){},
hm:function hm(){},
dm:function dm(a,b){this.a=a
this.b=b},
hi:function hi(a){this.a=a},
bc:function bc(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iA:function iA(a){this.a=a},
iC:function iC(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
Y:function Y(a,b){this.a=a
this.$ti=b},
S:function S(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
au:function au(a,b){this.a=a
this.$ti=b},
aE:function aE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aD:function aD(a,b){this.a=a
this.$ti=b},
ey:function ey(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cJ:function cJ(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
nt:function nt(a){this.a=a},
nu:function nu(a){this.a=a},
nv:function nv(a){this.a=a},
al:function al(){},
aR:function aR(){},
c4:function c4(){},
cI:function cI(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
f3:function f3(a){this.b=a},
hr:function hr(a,b,c){this.a=a
this.b=b
this.c=c},
hs:function hs(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
eT:function eT(a,b){this.a=a
this.c=b},
hG:function hG(a,b,c){this.a=a
this.b=b
this.c=c},
hH:function hH(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
xL(a){throw A.ah(A.q0(a),new Error())},
f(){throw A.ah(A.iB(""),new Error())},
hV(){throw A.ah(A.ub(""),new Error())},
dV(){throw A.ah(A.q0(""),new Error())},
oM(){var s=new A.jN()
return s.b=s},
jN:function jN(){this.b=null},
vv(a){return a},
bu(a,b,c){},
H(a){var s,r,q
if(t.iy.b(a))return a
s=J.G(a)
r=A.ez(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.b.m(r,q,s.h(a,q))
return r},
ug(a,b,c){A.bu(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
uh(a){return new Float32Array(a)},
ui(a,b,c){A.bu(a,b,c)
c=B.a.a6(a.byteLength-b,4)
return new Float32Array(a,b,c)},
uj(a,b,c){A.bu(a,b,c)
c=B.a.a6(a.byteLength-b,8)
return new Float64Array(a,b,c)},
h7(a){return new Uint16Array(A.H(a))},
uk(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a6(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
q6(a){return new Uint32Array(A.H(a))},
ul(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a6(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
um(a){return new Uint8Array(a)},
eK(a){return new Uint8Array(A.H(a))},
q7(a,b,c){A.bu(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
c5(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.hQ(b,a))},
oY(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.x6(a,b,c))
if(b==null)return c
return b},
ck:function ck(){},
dx:function dx(){},
eG:function eG(){},
hM:function hM(a){this.a=a},
eA:function eA(){},
aF:function aF(){},
cl:function cl(){},
b4:function b4(){},
eB:function eB(){},
eC:function eC(){},
eD:function eD(){},
eE:function eE(){},
eF:function eF(){},
eH:function eH(){},
eI:function eI(){},
eJ:function eJ(){},
cL:function cL(){},
f4:function f4(){},
f5:function f5(){},
f6:function f6(){},
f7:function f7(){},
oL(a,b){var s=b.c
return s==null?b.c=A.fg(a,"cD",[b.x]):s},
qA(a){var s=a.w
if(s===6||s===7)return A.qA(a.x)
return s===11||s===12},
uz(a){return a.as},
aM(a){return A.kq(v.typeUniverse,a,!1)},
xr(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cw(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cw(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cw(a1,s,a3,a4)
if(r===s)return a2
return A.qS(a1,r,!0)
case 7:s=a2.x
r=A.cw(a1,s,a3,a4)
if(r===s)return a2
return A.qR(a1,r,!0)
case 8:q=a2.y
p=A.dO(a1,q,a3,a4)
if(p===q)return a2
return A.fg(a1,a2.x,p)
case 9:o=a2.x
n=A.cw(a1,o,a3,a4)
m=a2.y
l=A.dO(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.oT(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dO(a1,j,a3,a4)
if(i===j)return a2
return A.qT(a1,k,i)
case 11:h=a2.x
g=A.cw(a1,h,a3,a4)
f=a2.y
e=A.wH(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.qQ(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dO(a1,d,a3,a4)
o=a2.x
n=A.cw(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.oU(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.fx("Attempted to substitute unexpected RTI kind "+a0))}},
dO(a,b,c,d){var s,r,q,p,o=b.length,n=A.ks(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cw(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
wI(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.ks(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cw(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
wH(a,b,c,d){var s,r=b.a,q=A.dO(a,r,c,d),p=b.b,o=A.dO(a,p,c,d),n=b.c,m=A.wI(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.hx()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
mH(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.xk(s)
return a.$S()}return null},
xq(a,b){var s
if(A.qA(b))if(a instanceof A.aO){s=A.mH(a)
if(s!=null)return s}return A.ac(a)},
ac(a){if(a instanceof A.n)return A.h(a)
if(Array.isArray(a))return A.W(a)
return A.p0(J.cy(a))},
W(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.p0(a)},
p0(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.vT(a,s)},
vT(a,b){var s=a instanceof A.aO?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.v7(v.typeUniverse,s.name)
b.$ccache=r
return r},
xk(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.kq(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
xj(a){return A.c6(A.h(a))},
pf(a){var s=A.mH(a)
return A.c6(s==null?A.ac(a):s)},
p6(a){var s
if(a instanceof A.al)return A.xa(a.$r,a.cY())
s=a instanceof A.aO?A.mH(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.tI(a).a
if(Array.isArray(a))return A.W(a)
return A.ac(a)},
c6(a){var s=a.r
return s==null?a.r=new A.hJ(a):s},
xa(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.fi(v.typeUniverse,A.p6(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.qV(v.typeUniverse,s,A.p6(q[r]))}return A.fi(v.typeUniverse,s,a)},
bx(a){return A.c6(A.kq(v.typeUniverse,a,!1))},
vS(a){var s=this
s.b=A.wE(s)
return s.b(a)},
wE(a){var s,r,q,p,o
if(a===t.K)return A.w5
if(A.dh(a))return A.wa
s=a.w
if(s===6)return A.vL
if(s===1)return A.ri
if(s===7)return A.w_
r=A.wD(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dh)){a.f="$i"+q
if(q==="l")return A.w3
if(a===t.bp)return A.w1
return A.w9}}else if(s===10){p=A.x3(a.x,a.y)
o=p==null?A.ri:p
return o==null?A.fl(o):o}return A.vJ},
wD(a){if(a.w===8){if(a===t.S)return A.df
if(a===t.V||a===t.q)return A.w4
if(a===t.N)return A.w8
if(a===t.y)return A.lL}return null},
vR(a){var s=this,r=A.vI
if(A.dh(s))r=A.vh
else if(s===t.K)r=A.fl
else if(A.dU(s)){r=A.vK
if(s===t.I)r=A.vf
else if(s===t.jv)r=A.fm
else if(s===t.fU)r=A.qZ
else if(s===t.n)r=A.oX
else if(s===t.jX)r=A.r_
else if(s===t.mU)r=A.vg}else if(s===t.S)r=A.k
else if(s===t.N)r=A.aB
else if(s===t.y)r=A.oW
else if(s===t.q)r=A.am
else if(s===t.V)r=A.a7
else if(s===t.bp)r=A.cv
s.a=r
return s.a(a)},
vJ(a){var s=this
if(a==null)return A.dU(s)
return A.rT(v.typeUniverse,A.xq(a,s),s)},
vL(a){if(a==null)return!0
return this.x.b(a)},
w9(a){var s,r=this
if(a==null)return A.dU(r)
s=r.f
if(a instanceof A.n)return!!a[s]
return!!J.cy(a)[s]},
w3(a){var s,r=this
if(a==null)return A.dU(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.n)return!!a[s]
return!!J.cy(a)[s]},
w1(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
rh(a){if(typeof a=="object"){if(a instanceof A.n)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
vI(a){var s=this
if(a==null){if(A.dU(s))return a}else if(s.b(a))return a
throw A.ah(A.r7(a,s),new Error())},
vK(a){var s=this
if(a==null||s.b(a))return a
throw A.ah(A.r7(a,s),new Error())},
r7(a,b){return new A.dM("TypeError: "+A.qG(a,A.aS(b,null)))},
p9(a,b,c,d){if(A.rT(v.typeUniverse,a,b))return a
throw A.ah(A.v_("The type argument '"+A.aS(a,null)+"' is not a subtype of the type variable bound '"+A.aS(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
qG(a,b){return A.ii(a)+": type '"+A.aS(A.p6(a),null)+"' is not a subtype of type '"+b+"'"},
v_(a){return new A.dM("TypeError: "+a)},
bh(a,b){return new A.dM("TypeError: "+A.qG(a,b))},
w_(a){var s=this
return s.x.b(a)||A.oL(v.typeUniverse,s).b(a)},
w5(a){return a!=null},
fl(a){if(a!=null)return a
throw A.ah(A.bh(a,"Object"),new Error())},
wa(a){return!0},
vh(a){return a},
ri(a){return!1},
lL(a){return!0===a||!1===a},
oW(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ah(A.bh(a,"bool"),new Error())},
qZ(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ah(A.bh(a,"bool?"),new Error())},
a7(a){if(typeof a=="number")return a
throw A.ah(A.bh(a,"double"),new Error())},
r_(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ah(A.bh(a,"double?"),new Error())},
df(a){return typeof a=="number"&&Math.floor(a)===a},
k(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ah(A.bh(a,"int"),new Error())},
vf(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ah(A.bh(a,"int?"),new Error())},
w4(a){return typeof a=="number"},
am(a){if(typeof a=="number")return a
throw A.ah(A.bh(a,"num"),new Error())},
oX(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ah(A.bh(a,"num?"),new Error())},
w8(a){return typeof a=="string"},
aB(a){if(typeof a=="string")return a
throw A.ah(A.bh(a,"String"),new Error())},
fm(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ah(A.bh(a,"String?"),new Error())},
cv(a){if(A.rh(a))return a
throw A.ah(A.bh(a,"JSObject"),new Error())},
vg(a){if(a==null)return a
if(A.rh(a))return a
throw A.ah(A.bh(a,"JSObject?"),new Error())},
rt(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aS(a[q],b)
return s},
wt(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.rt(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aS(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
r9(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.b([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.p(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aS(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aS(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aS(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aS(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aS(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aS(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aS(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aS(a.x,b)+">"
if(l===8){p=A.wK(a.x)
o=a.y
return o.length>0?p+("<"+A.rt(o,b)+">"):p}if(l===10)return A.wt(a,b)
if(l===11)return A.r9(a,b,null)
if(l===12)return A.r9(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
wK(a){var s=A.t6(a)
if(s!=null)return s
return"minified:"+a},
v8(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
v7(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.kq(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fh(a,5,"#")
q=A.ks(s)
for(p=0;p<s;++p)q[p]=r
o=A.fg(a,b,q)
n[b]=o
return o}else return m},
v6(a,b){return A.qW(a.tR,b)},
v5(a,b){return A.qW(a.eT,b)},
kq(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.qU(a,null,b,!1)
r.set(b,s)
return s},
fi(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.qU(a,b,c,!0)
q.set(c,r)
return r},
qV(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.oT(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
qU(a,b,c,d){return A.uU(A.uO(a,b,c,d))},
cu(a,b){b.a=A.vR
b.b=A.vS
return b},
fh(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.br(null,null)
s.w=b
s.as=c
r=A.cu(a,s)
a.eC.set(c,r)
return r},
qS(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.v3(a,b,r,c)
a.eC.set(r,s)
return s},
v3(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dh(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.dU(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.br(null,null)
q.w=6
q.x=b
q.as=c
return A.cu(a,q)},
qR(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.v1(a,b,r,c)
a.eC.set(r,s)
return s},
v1(a,b,c,d){var s,r
if(d){s=b.w
if(A.dh(b)||b===t.K)return b
else if(s===1)return A.fg(a,"cD",[b])
else if(b===t.P||b===t.T)return t.cX}r=new A.br(null,null)
r.w=7
r.x=b
r.as=c
return A.cu(a,r)},
v4(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.br(null,null)
s.w=13
s.x=b
s.as=q
r=A.cu(a,s)
a.eC.set(q,r)
return r},
ff(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
v0(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fg(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ff(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.br(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cu(a,r)
a.eC.set(p,q)
return q},
oT(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ff(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.br(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cu(a,o)
a.eC.set(q,n)
return n},
qT(a,b,c){var s,r,q="+"+(b+"("+A.ff(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.br(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cu(a,s)
a.eC.set(q,r)
return r},
qQ(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ff(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ff(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.v0(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.br(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cu(a,p)
a.eC.set(r,o)
return o},
oU(a,b,c,d){var s,r=b.as+("<"+A.ff(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.v2(a,b,c,r,d)
a.eC.set(r,s)
return s},
v2(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.ks(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cw(a,b,r,0)
m=A.dO(a,c,r,0)
return A.oU(a,n,m,c!==m)}}l=new A.br(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cu(a,l)},
uO(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
uU(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.uQ(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.qK(a,r,l,k,!1)
else if(q===46)r=A.qK(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.d8(a.u,a.e,k.pop()))
break
case 94:k.push(A.v4(a.u,k.pop()))
break
case 35:k.push(A.fh(a.u,5,"#"))
break
case 64:k.push(A.fh(a.u,2,"@"))
break
case 126:k.push(A.fh(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.uS(a,k)
break
case 38:A.uR(a,k)
break
case 63:p=a.u
k.push(A.qS(p,A.d8(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.qR(p,A.d8(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.uP(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.qL(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.uV(a.u,a.e,o)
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
return A.d8(a.u,a.e,m)},
uQ(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
qK(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.v8(s,o.x)[p]
if(n==null)A.r('No "'+p+'" in "'+A.uz(o)+'"')
d.push(A.fi(s,o,n))}else d.push(p)
return m},
uS(a,b){var s,r=a.u,q=A.qJ(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fg(r,p,q))
else{s=A.d8(r,a.e,p)
switch(s.w){case 11:b.push(A.oU(r,s,q,a.n))
break
default:b.push(A.oT(r,s,q))
break}}},
uP(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.qJ(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.d8(p,a.e,o)
q=new A.hx()
q.a=s
q.b=n
q.c=m
b.push(A.qQ(p,r,q))
return
case-4:b.push(A.qT(p,b.pop(),s))
return
default:throw A.e(A.fx("Unexpected state under `()`: "+A.N(o)))}},
uR(a,b){var s=b.pop()
if(0===s){b.push(A.fh(a.u,1,"0&"))
return}if(1===s){b.push(A.fh(a.u,4,"1&"))
return}throw A.e(A.fx("Unexpected extended operation "+A.N(s)))},
qJ(a,b){var s=b.splice(a.p)
A.qL(a.u,a.e,s)
a.p=b.pop()
return s},
d8(a,b,c){if(typeof c=="string")return A.fg(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.uT(a,b,c)}else return c},
qL(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.d8(a,b,c[s])},
uV(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.d8(a,b,c[s])},
uT(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.fx("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.fx("Bad index "+c+" for "+b.A(0)))},
rT(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.as(a,b,null,c,null)
r.set(c,s)}return s},
as(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dh(d))return!0
s=b.w
if(s===4)return!0
if(A.dh(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.as(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.as(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.as(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.as(a,b.x,c,d,e))return!1
return A.as(a,A.oL(a,b),c,d,e)}if(s===6)return A.as(a,p,c,d,e)&&A.as(a,b.x,c,d,e)
if(q===7){if(A.as(a,b,c,d.x,e))return!0
return A.as(a,b,c,A.oL(a,d),e)}if(q===6)return A.as(a,b,c,p,e)||A.as(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.lZ)return!0
if(q===12){if(b===t.dY)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.as(a,j,c,i,e)||!A.as(a,i,e,j,c))return!1}return A.rg(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.rg(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.w0(a,b,c,d,e)}if(o&&q===10)return A.w6(a,b,c,d,e)
return!1},
rg(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.as(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.as(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.as(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.as(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.as(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
w0(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fi(a,b,r[o])
return A.qY(a,p,null,c,d.y,e)}return A.qY(a,b.y,null,c,d.y,e)},
qY(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.as(a,b[s],d,e[s],f))return!1
return!0},
w6(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.as(a,r[s],c,q[s],e))return!1
return!0},
dU(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.dh(a))if(s!==6)r=s===7&&A.dU(a.x)
return r},
dh(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
qW(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
ks(a){return a>0?new Array(a):v.typeUniverse.sEA},
br:function br(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
hx:function hx(){this.c=this.b=this.a=null},
hJ:function hJ(a){this.a=a},
hw:function hw(){},
dM:function dM(a){this.a=a},
uG(){var s,r,q
if(self.scheduleImmediate!=null)return A.wV()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.dR(new A.jJ(s),1)).observe(r,{childList:true})
return new A.jI(s,r,q)}else if(self.setImmediate!=null)return A.wW()
return A.wX()},
uH(a){self.scheduleImmediate(A.dR(new A.jK(t.O.a(a)),0))},
uI(a){self.setImmediate(A.dR(new A.jL(t.O.a(a)),0))},
uJ(a){t.O.a(a)
A.uZ(0,a)},
uZ(a,b){var s=new A.ko()
s.fo(a,b)
return s},
wl(a){return new A.ht(new A.ax($.af,a.i("ax<0>")),a.i("ht<0>"))},
vl(a,b){a.$2(0,null)
b.b=!0
return b.a},
vi(a,b){A.vm(a,b)},
vk(a,b){b.di(a)},
vj(a,b){b.dj(A.aU(a),A.dT(a))},
vm(a,b){var s,r,q=new A.kX(b),p=new A.kY(b)
if(a instanceof A.ax)a.eu(q,p,t.z)
else{s=t.z
if(a instanceof A.ax)a.f2(q,p,s)
else{r=new A.ax($.af,t.c)
r.a=8
r.c=a
r.eu(q,p,s)}}},
wS(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.af
return r.eh(r,t.lD.a(new A.mA(s)),t.o,t.S,t.z)},
qP(a,b,c){return 0},
i5(a){var s
if(t.Q.b(a)){s=a.gbG()
if(s!=null)return s}return B.a3},
vU(a,b){var s=$.af
if(s===B.Q)return null
s.fU(s,a,b)
return null},
vV(a,b){if($.af!==B.Q)A.vU(a,b)
if(b==null)if(t.Q.b(a)){b=a.gbG()
if(b==null){A.qw(a,B.a3)
b=B.a3}}else b=B.a3
else if(t.Q.b(a))A.qw(a,b)
return new A.b9(a,b)},
oN(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.uC()
b.cO(new A.b9(new A.bl(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.ef(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.cb()
b.c7(n.a)
A.dG(b,p)
return}b.a^=2
o=b.b
o.bP(o,new A.jU(n,b))},
dG(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.e4(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.dG(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.af
if(h!==i)$.af=i
else h=null
d=d.c
if((d&15)===8)new A.jY(q,e,n).$0()
else if(o){if((d&1)!==0)new A.jX(q,j).$0()}else if((d&2)!==0)new A.jW(e,q).$0()
if(h!=null)$.af=h
d=q.c
if(d instanceof A.ax){p=q.a.$ti
p=p.i("cD<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cc(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.oN(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cc(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
wu(a,b){var s=t.ng
if(s.b(a))return b.eh(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.ei(b,s.a(a),t.z,t.K)
throw A.e(A.dl(a,"onError",u.c))},
wn(){var s,r
for(s=$.dN;s!=null;s=$.dN){$.fp=null
r=s.b
$.dN=r
if(r==null)$.fo=null
s.a.$0()}},
wG(){$.p1=!0
try{A.wn()}finally{$.fp=null
$.p1=!1
if($.dN!=null)$.pp().$1(A.rD())}},
ru(a){var s=new A.hu(a),r=$.fo
if(r==null){$.dN=$.fo=s
if(!$.p1)$.pp().$1(A.rD())}else $.fo=r.b=s},
wA(a){var s,r,q,p=$.dN
if(p==null){A.ru(a)
$.fp=$.fo
return}s=new A.hu(a)
r=$.fp
if(r==null){s.b=p
$.dN=$.fp=s}else{q=r.b
s.b=q
$.fp=r.b=s
if(q==null)$.fo=s}},
y0(a,b){A.hP(a,"stream",t.K)
return new A.hF(b.i("hF<0>"))},
wx(a,b){A.wA(new A.m9(a,b))},
wy(a,b){if(B.Q!==a)b=a.hL(b,t.o)
A.ru(b)},
jJ:function jJ(a){this.a=a},
jI:function jI(a,b,c){this.a=a
this.b=b
this.c=c},
jK:function jK(a){this.a=a},
jL:function jL(a){this.a=a},
ko:function ko(){},
kp:function kp(a,b){this.a=a
this.b=b},
ht:function ht(a,b){this.a=a
this.b=!1
this.$ti=b},
kX:function kX(a){this.a=a},
kY:function kY(a){this.a=a},
mA:function mA(a){this.a=a},
de:function de(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
ct:function ct(a,b){this.a=a
this.$ti=b},
b9:function b9(a,b){this.a=a
this.b=b},
hv:function hv(){},
eX:function eX(a,b){this.a=a
this.$ti=b},
d4:function d4(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ax:function ax(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
jR:function jR(a,b){this.a=a
this.b=b},
jV:function jV(a,b){this.a=a
this.b=b},
jU:function jU(a,b){this.a=a
this.b=b},
jT:function jT(a,b){this.a=a
this.b=b},
jS:function jS(a,b){this.a=a
this.b=b},
jY:function jY(a,b,c){this.a=a
this.b=b
this.c=c},
jZ:function jZ(a,b){this.a=a
this.b=b},
k_:function k_(a){this.a=a},
jX:function jX(a,b){this.a=a
this.b=b},
jW:function jW(a,b){this.a=a
this.b=b},
hu:function hu(a){this.a=a
this.b=null},
hF:function hF(a){this.$ti=a},
jt:function jt(){},
ju:function ju(a,b,c){this.a=a
this.b=b
this.c=c},
m9:function m9(a,b){this.a=a
this.b=b},
qH(a,b){var s=a[b]
return s===a?null:s},
oP(a,b,c){if(c==null)a[b]=a
else a[b]=c},
oO(){var s=Object.create(null)
A.oP(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
h5(a,b){return new A.bc(a.i("@<0>").K(b).i("bc<1,2>"))},
ai(a,b,c){return b.i("@<0>").K(c).i("oG<1,2>").a(A.rL(a,new A.bc(b.i("@<0>").K(c).i("bc<1,2>"))))},
E(a,b){return new A.bc(a.i("@<0>").K(b).i("bc<1,2>"))},
q2(a){return new A.bg(a.i("bg<0>"))},
ap(a){return new A.bg(a.i("bg<0>"))},
q3(a,b){return b.i("q1<0>").a(A.xc(a,new A.bg(b.i("bg<0>"))))},
oR(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
c3(a,b,c){var s=new A.d7(a,b,c.i("d7<0>"))
s.c=a.e
return s},
pW(a,b){var s=J.C(a.a)
if(new A.c1(s,a.b,a.$ti.i("c1<1>")).l())return s.gn()
return null},
pX(a,b){if(a.length===0)return null
return B.b.gT(a)},
pV(a,b,c){var s
A.av(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
ci(a,b,c){var s=A.h5(b,c)
s.I(0,a)
return s},
q4(a,b){var s,r,q=A.q2(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r)q.p(0,b.a(a[r]))
return q},
cj(a,b){var s=A.q2(b)
s.I(0,a)
return s},
uc(a,b){var s=t.bP
return J.ov(s.a(a),s.a(b))},
oH(a){var s,r
if(A.ph(a))return"{...}"
s=new A.bD("")
try{r={}
B.b.p($.b8,a)
s.a+="{"
r.a=!0
a.a0(0,new A.iF(r,s))
s.a+="}"}finally{if(0>=$.b8.length)return A.a($.b8,-1)
$.b8.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
uf(a,b,c){var s,r,q,p,o,n=b.a,m=new A.S(n,n.r,n.e,b.$ti.i("S<1>"))
n=A.W(c)
s=new J.cA(c,c.length,n.i("cA<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.aN("Iterables do not have same length.",null))},
dH:function dH(){},
k1:function k1(a){this.a=a},
k0:function k0(a){this.a=a},
dI:function dI(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
d5:function d5(a,b){this.a=a
this.$ti=b},
f0:function f0(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bg:function bg(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hy:function hy(a){this.a=a
this.c=this.b=null},
d7:function d7(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
B:function B(){},
M:function M(){},
iD:function iD(a){this.a=a},
iE:function iE(a){this.a=a},
iF:function iF(a,b){this.a=a
this.b=b},
f1:function f1(a,b){this.a=a
this.$ti=b},
f2:function f2(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
bU:function bU(){},
fd:function fd(){},
hL:function hL(){},
hK:function hK(){},
fy:function fy(){},
e4:function e4(){},
ao:function ao(){},
fF:function fF(){},
io:function io(){},
fK:function fK(){},
h1:function h1(){},
h3:function h3(){},
h2:function h2(a){this.a=a},
hq:function hq(){},
kr:function kr(a){this.b=0
this.c=a},
bi(a,b){var s=A.eN(a,b)
if(s!=null)return s
throw A.e(A.il(a,null,null))},
x7(a){var s=A.iV(a)
if(s!=null)return s
throw A.e(A.il("Invalid double",a,null))},
u0(a,b){a=A.ah(a,new Error())
if(a==null)a=A.fl(a)
a.stack=b.A(0)
throw a},
ez(a,b,c,d){var s,r=c?J.ix(a,d):J.pY(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
ud(a,b,c){var s,r,q=A.b([],c.i("A<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r)B.b.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
ue(a,b,c){var s
if(b)s=A.q(a,c)
else{s=A.q(a,c)
s.$flags=1
s=s}return s},
q(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("A<0>"))
s=A.b([],b.i("A<0>"))
for(r=J.C(a);r.l();)B.b.p(s,r.gn())
return s},
d1(a,b,c){var s,r,q,p,o
A.av(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.e(A.ar(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.qv(b>0||c<o?p.slice(b,c):p)}if(t.ho.b(a))return A.uE(a,b,c)
if(r)a=J.tL(a,c)
if(b>0)a=J.dj(a,b)
s=A.q(a,t.S)
return A.qv(s)},
uE(a,b,c){var s=a.length
if(b>=s)return""
return A.uu(a,b,c==null||c>s?s:c)},
ak(a){return new A.cI(a,A.q_(a,!1,!0,!1,!1,""))},
qC(a,b,c){var s=J.C(b)
if(!s.l())return a
if(c.length===0){do a+=A.N(s.gn())
while(s.l())}else{a+=A.N(s.gn())
while(s.l())a=a+c+A.N(s.gn())}return a},
uC(){return A.dT(new Error())},
pP(a,b){var s="microsecond"
if(b>999)throw A.e(A.ar(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.ar(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.dl(b,s,"Time including microseconds is outside valid range"))
return a},
tX(a,b,c,d,e,f){var s=A.qx(a,b,c,d,e,f,0,0,!1)
return new A.b1(s==null?new A.fE(a,b,c,d,e,f,0,0).$0():s,0,!1)},
tY(a,b,c,d,e,f){var s=A.qx(a,b,c,d,e,f,0,0,!0)
return new A.b1(s==null?new A.fE(a,b,c,d,e,f,0,0).$0():s,0,!0)},
pO(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
tZ(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
ie(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bF(a){if(a>=10)return""+a
return"0"+a},
ii(a){if(typeof a=="number"||A.lL(a)||a==null)return J.c8(a)
if(typeof a=="string")return JSON.stringify(a)
return A.qu(a)},
u1(a,b){A.hP(a,"error",t.K)
A.hP(b,"stackTrace",t.l)
A.u0(a,b)},
fx(a){return new A.fw(a)},
aN(a,b){return new A.bl(!1,null,b,a)},
dl(a,b,c){return new A.bl(!0,a,b,c)},
e_(a,b,c){return a},
uw(a){var s=null
return new A.bS(s,s,!1,s,s,a)},
j_(a,b){return new A.bS(null,null,!0,a,b,"Value not in range")},
ar(a,b,c,d,e){return new A.bS(b,c,!0,a,d,"Invalid value")},
ux(a,b,c,d){if(a<b||a>c)throw A.e(A.ar(a,b,c,d,null))
return a},
bT(a,b,c){if(0>a||a>c)throw A.e(A.ar(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.ar(b,a,c,"end",null))
return b}return c},
av(a,b){if(a<0)throw A.e(A.ar(a,0,null,b,null))
return a},
fT(a,b,c,d,e){return new A.fS(b,!0,a,e,"Index out of range")},
aG(a){return new A.eV(a)},
qE(a){return new A.ho(a)},
R(a){return new A.d0(a)},
a3(a){return new A.fC(a)},
il(a,b,c){return new A.bJ(a,b,c)},
cG(a,b){if(a<=0)return new A.bG(b.i("bG<0>"))
if(!b.i("0(c)").b(A.rE()))throw A.e(A.aN("Generator must be supplied or element type must allow integers","generator"))
return new A.f_(a,A.rE(),b.i("f_<0>"))},
u5(a,b,c){var s,r
if(A.ph(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.b.p($.b8,a)
try{A.wb(a,s)}finally{if(0>=$.b8.length)return A.a($.b8,-1)
$.b8.pop()}r=A.qC(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
oD(a,b,c){var s,r
if(A.ph(a))return b+"..."+c
s=new A.bD(b)
B.b.p($.b8,a)
try{r=s
r.a=A.qC(r.a,a,", ")}finally{if(0>=$.b8.length)return A.a($.b8,-1)
$.b8.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
uK(a){return A.k(a)},
wb(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.N(l.gn())
B.b.p(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.b.p(b,A.N(p))
return}r=A.N(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.b.p(b,"...")
return}}q=A.N(p)
r=A.N(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.p(b,m)
B.b.p(b,q)
B.b.p(b,r)},
q5(a,b,c,d,e){return new A.by(a,b.i("@<0>").K(c).K(d).K(e).i("by<1,2,3,4>"))},
iI(a,b,c,d){var s
if(B.C===c){s=J.b0(a)
b=J.b0(b)
return A.j6(A.bX(A.bX($.hX(),s),b))}if(B.C===d){s=J.b0(a)
b=J.b0(b)
c=J.b0(c)
return A.j6(A.bX(A.bX(A.bX($.hX(),s),b),c))}s=J.b0(a)
b=J.b0(b)
c=J.b0(c)
d=J.b0(d)
d=A.j6(A.bX(A.bX(A.bX(A.bX($.hX(),s),b),c),d))
return d},
y(a){var s,r,q=$.hX()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r)q=A.bX(q,J.b0(a[r]))
return A.j6(q)},
r1(a,b){return 65536+((a&1023)<<10)+(b&1023)},
fE:function fE(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
b1:function b1(a,b,c){this.a=a
this.b=b
this.c=c},
jP:function jP(){},
a6:function a6(){},
fw:function fw(a){this.a=a},
bZ:function bZ(){},
bl:function bl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bS:function bS(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
fS:function fS(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
eV:function eV(a){this.a=a},
ho:function ho(a){this.a=a},
d0:function d0(a){this.a=a},
fC:function fC(a){this.a=a},
h8:function h8(){},
eS:function eS(){},
jQ:function jQ(a){this.a=a},
bJ:function bJ(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
f_:function f_(a,b,c){this.a=a
this.b=b
this.$ti=c},
U:function U(a,b,c){this.a=a
this.b=b
this.$ti=c},
aq:function aq(){},
n:function n(){},
hI:function hI(){},
j5:function j5(){this.b=this.a=0},
d_:function d_(a){this.a=a},
hh:function hh(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bD:function bD(a){this.a=a},
iG:function iG(a){this.a=a},
vo(a,b,c){t.Z.a(a)
if(A.k(c)>=1)return a.$1(b)
return a.$0()},
vp(a,b,c,d,e){t.Z.a(a)
A.k(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
vq(a,b,c,d,e,f){t.Z.a(a)
A.k(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
rn(a){return a==null||A.lL(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
pi(a){if(A.rn(a))return a
return new A.nL(new A.dI(t.mp)).$1(a)},
t1(a,b){var s=new A.ax($.af,b.i("ax<0>")),r=new A.eX(s,b.i("eX<0>"))
a.then(A.dR(new A.nW(r,b),1),A.dR(new A.nX(r),1))
return s},
rm(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
rG(a){if(A.rm(a))return a
return new A.mQ(new A.dI(t.mp)).$1(a)},
nL:function nL(a){this.a=a},
nW:function nW(a,b){this.a=a
this.b=b},
nX:function nX(a){this.a=a},
mQ:function mQ(a){this.a=a},
rX(a,b,c){A.p9(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
rW(a,b,c){A.p9(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
k4:function k4(a){this.a=a},
tP(a,b,c){return J.py(a,b,c)},
Z(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bT(b,c,B.a.cM(a.byteLength,s))
return J.bk(B.e.gE(a),a.byteOffset+b*s,(c-b)*s)},
uF(a,b,c){return J.ou(a,b,c)},
fG:function fG(){},
oC(a,b){var s=new A.ip()
s.fj(a,b)
return s},
ip:function ip(){this.a=$
this.b=0
this.c=2147483647},
jq:function jq(){},
xO(a){return B.dU},
kJ:function kJ(a){this.a=a},
kK:function kK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
js:function js(){},
kL:function kL(a){this.a=a},
u_(a,b,c,d,e,f){var s=A.oQ(),r=A.oQ(),q=A.oQ(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.ig(a,e,s,r,q,p,o,n)
s.h8(d,b,c,f)
s.fP(B.a0)
return s},
pQ(a,b,c,d){var s,r=b*2,q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
r=a[r]
s=c*2
if(!(s>=0&&s<q))return A.a(a,s)
s=a[s]
if(r>=s)if(r===s){if(!(b>=0&&b<573))return A.a(d,b)
r=d[b]
if(!(c>=0&&c<573))return A.a(d,c)
r=r<=d[c]}else r=!1
else r=!0
return r},
oQ(){return new A.k3()},
uL(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
for(s=0,r=1;r<=15;++r){s=s+c[r-1]<<1>>>0
if(!(r<16))return A.a(l,r)
l[r]=s}for(q=a.length,p=0;p<=b;++p){o=p*2
n=o+1
if(!(n<q))return A.a(a,n)
m=a[n]
if(m===0)continue
if(!(m<16))return A.a(l,m)
n=l[m]
if(!(m<16))return A.a(l,m)
l[m]=n+1
n=A.uM(n,m)
a.$flags&2&&A.i(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
uM(a,b){var s,r=0
do{s=A.aX(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aX(r,1)},
qI(a){var s,r
if(a<256){s=$.pq()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.pq()
r=256+A.aX(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
oS(a,b,c,d,e){return new A.kn(a,b,c,d,e)},
aX(a,b){if(a>=0)return B.a.bF(a,b)
else return B.a.bF(a,b)+B.a.bm(2,(~b>>>0)+65536&65535)},
dF:function dF(a,b){this.a=a
this.b=b},
ig:function ig(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=c
_.R8=d
_.RG=e
_.rx=f
_.ry=g
_.x1=_.to=$
_.x2=h
_.aw=_.av=_.bV=_.co=_.bB=_.aQ=_.cn=_.y2=_.y1=_.xr=$},
bf:function bf(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
k3:function k3(){this.c=this.b=this.a=$},
kn:function kn(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ir:function ir(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
jp:function jp(){},
jr:function jr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
x5(a,b,c){var s,r="The decoded data is larger than the ",q=new A.h4(a,b,a.a),p=null
try{p=c.$1(q)}catch(s){if(q.e)throw A.e(A.oz(r+b+" bytes allowed"))
throw s}if(q.e)throw A.e(A.oz(r+b+" bytes allowed"))
return p},
h4:function h4(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
i4(a){return new A.dk(a,null,null)},
oz(a){return new A.fv(a,null,null)},
dk:function dk(a,b,c){this.a=a
this.b=b
this.c=c},
fu:function fu(){},
fv:function fv(a,b,c){this.a=a
this.b=b
this.c=c},
e1:function e1(a,b){this.a=a
this.b=b},
xl(a,b,c,d){var s,r,q,p=!1,o=new A.jO($.oV)
$.oV=o
try{if(d.$0())return!0
if(p){r=A.i4("Invalid "+a+" data")
throw A.e(r)}return!1}catch(q){s=A.aU(q)
r=s
if(!(r instanceof A.dk||r instanceof A.fu||r instanceof A.bJ||t.f7.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.fv
if(r)throw q
if(s instanceof A.fu)return!1
if(s instanceof A.dk){if(p)throw q
return!1}if(p){r=A.i4("Invalid "+a+" data: "+A.N(s))
throw A.e(r)}return!1}finally{$.oV=o.a}},
jO:function jO(a){this.a=a},
is(a,b,c,d){var s,r,q,p,o=new A.fU(b)
if(d==null)d=0
A.av(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.H(a))
p=J.bk(B.e.gE(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
fU:function fU(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
fV:function fV(){},
iN(a,b){var s=b==null?32768:b
return new A.cn(new Uint8Array(s),a)},
cn:function cn(a,b){this.b=0
this.c=a
this.a=b},
cM:function cM(){},
vN(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.d1(l,0,null)},
b2:function b2(a){this.a=a},
ei:function ei(){this.a=null},
cE:function cE(){},
fJ:function fJ(){},
hz:function hz(){},
hB:function hB(){},
hA:function hA(a,b,c,d,e,f,g,h){var _=this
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
hC:function hC(){},
hD:function hD(){},
hE:function hE(){},
hj:function hj(a,b,c,d,e,f,g,h,i){var _=this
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
hk:function hk(a,b,c,d,e,f,g,h,i){var _=this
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
a2:function a2(a){this.a=-1
this.b=a},
bz:function bz(a,b){this.a=a
this.b=b},
e5:function e5(a){this.a=a},
e6:function e6(a){this.a=a},
e7:function e7(a){this.a=a},
e8:function e8(a){this.a=a},
e9:function e9(a){this.a=a},
ea:function ea(a){this.a=a},
eb:function eb(a,b){this.a=a
this.b=b},
ec:function ec(a){this.a=a},
ed:function ed(a,b){this.a=a
this.b=b},
ee:function ee(a){this.a=a},
ef:function ef(a,b){this.a=a
this.b=b},
eg:function eg(a){this.a=a},
eh:function eh(a){this.a=a},
fD:function fD(a){this.a=a},
dS(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cm.h(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.a.B(A.k(a),1)
case 7:return a*10922+B.a.B(A.k(a),1)
case 8:return a*715827882+B.a.B(A.k(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.B(A.k(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.a.B(A.k(a),1)
case 7:return a*2184+B.a.B(A.k(a),1)
case 8:return a*143165576+B.a.B(A.k(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.B(A.k(a),6)
case 2:return B.a.B(A.k(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.a.B(A.k(a),1)
case 7:return a*128+B.a.B(A.k(a),1)
case 8:return a*8421504+B.a.B(A.k(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.B(A.k(a),14)
case 2:return B.a.B(A.k(a),12)
case 3:return B.a.B(A.k(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.a.B(A.k(a),9)
case 7:return B.a.B(A.k(a),1)
case 8:return a*32768+B.a.B(A.k(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.B(A.k(a),30)
case 2:return B.a.B(A.k(a),28)
case 3:return B.a.B(A.k(a),24)
case 4:return B.a.B(A.k(a),16)
case 5:return a
case 6:return B.a.B(A.k(a),25)
case 7:return B.a.B(A.k(a),17)
case 8:return B.a.B(A.k(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.B(A.k(a),5)
case 2:return a<=0?0:B.a.B(A.k(a),3)
case 3:return a<=0?0:a*2+B.a.B(A.k(a),6)
case 4:return a<=0?0:a*516+B.a.B(A.k(a),5)
case 5:return a<=0?0:a*33818640+B.a.B(A.k(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.a.B(A.k(a),6)
case 8:return a<0?a*16777216:a*16909320+B.a.B(A.k(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.B(A.k(a),13)
case 2:return a<=0?0:B.a.B(A.k(a),11)
case 3:return a<=0?0:B.a.B(A.k(a),7)
case 4:return a<=0?0:a*2+B.a.B(A.k(a),14)
case 5:return a<=0?0:a*131076+B.a.B(A.k(a),13)
case 6:return B.a.B(A.k(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.a.B(A.k(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.B(A.k(a),29)
case 2:return a<=0?0:B.a.B(A.k(a),27)
case 3:return a<=0?0:B.a.B(A.k(a),23)
case 4:return a<=0?0:B.a.B(A.k(a),15)
case 5:return a<=0?0:a*2+B.a.B(A.k(a),30)
case 6:return B.a.B(A.k(a),24)
case 7:return B.a.B(A.k(a),16)
case 8:return a
case 9:case 10:case 11:return a<0?a/2147483648:a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a<=0?0:1
case 1:return B.c.v(B.c.V(a,0,1)*3)
case 2:return B.c.v(B.c.V(a,0,1)*15)
case 3:return B.c.v(B.c.V(a,0,1)*255)
case 4:return B.c.v(B.c.V(a,0,1)*65535)
case 5:return B.c.v(B.c.V(a,0,1)*4294967295)
case 6:return B.c.v(a<0?B.c.V(a,-1,1)*128:B.c.V(a,-1,1)*127)
case 7:return B.c.v(a<0?B.c.V(a,-1,1)*32768:B.c.V(a,-1,1)*32767)
case 8:return B.c.v(a<0?B.c.V(a,-1,1)*2147483648:B.c.V(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
aJ:function aJ(a,b){this.a=a
this.b=b},
fH:function fH(a){this.b=null
this.a=a},
j(a,b,c){return new A.fI(a,b)},
fI:function fI(a,b){this.a=a
this.b=b},
bL:function bL(a){this.a=a},
cc:function cc(a,b){this.a=a
this.b=b},
pS(a){var s=new Uint32Array(1)
s[0]=a
return new A.cd(s)},
ce:function ce(a,b){this.a=a
this.b=b},
ds:function ds(){},
cd:function cd(a){this.a=a},
ih:function ih(){},
ua(a,b){return a>0?a:a+B.a.Z(1,b)-1},
h_:function h_(a,b){this.a=a
this.b=b},
iz:function iz(a,b,c,d,e,f,g){var _=this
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
k2:function k2(a,b){this.a=a
this.b=b},
im:function im(a,b){this.a=a
this.b=b},
eo:function eo(){var _=this
_.e=_.c=_.a=null
_.x=$},
aK:function aK(){},
fL:function fL(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fM:function fM(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fN:function fN(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fO:function fO(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fP:function fP(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fQ:function fQ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
ep:function ep(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eq:function eq(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
er:function er(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
fR:function fR(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
es:function es(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
et:function et(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
qa(a){return new A.cO(-1,0,-a.c,a)},
cO:function cO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qb(a){return new A.cP(-1,0,-a.c,a)},
cP:function cP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qc(a){return new A.cQ(-1,0,-a.c,a)},
cQ:function cQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qd(a){return new A.cR(-1,0,-a.c,a)},
cR:function cR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qe(a){return new A.cS(-1,0,-a.c,a)},
cS:function cS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qf(a){return new A.cT(-1,0,-a.c,a)},
cT:function cT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qg(a){return new A.cU(-1,0,0,-1,0,a)},
cU:function cU(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qh(a){return new A.cV(-1,0,-a.c,a)},
cV:function cV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qi(a){return new A.cW(-1,0,0,-2,0,a)},
cW:function cW(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qj(a){return new A.cX(-1,0,-a.c,a)},
cX:function cX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qk(a){return new A.cY(-1,0,0,-(a.c<<2>>>0),a)},
cY:function cY(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ql(a){return new A.cZ(-1,0,-a.c,a)},
cZ:function cZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dC:function dC(){},
pT(a){return new A.iq(a)},
iq:function iq(a){this.a=a},
q8(a){return new A.iM(a,new Uint8Array(8192))},
iM:function iM(a,b){this.a=0
this.b=a
this.c=b},
K:function K(a,b){this.a=a
this.b=b},
c9(a,b){var s,r,q,p,o=a.length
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
i1(a,b,c){var s,r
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
oy(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.dl(l,"key length",null))
s=new A.i0()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.c9(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.a.a8(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.c5()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.a.a8(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
pH(a){return(a<<1^B.a.B(a,7)*283)&255},
tM(a,b){return(B.a.bn(a,b)|B.a.Z(a,32-b))>>>0},
dZ:function dZ(a){this.a=a},
i3:function i3(a){this.a=a},
i0:function i0(){},
i2:function i2(){},
tV(a){var s=B.a.B(a,16),r=B.a.B(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.ao(s)<<16|B.c.ao(r*0.3)<<8|B.c.ao(q*0.3))>>>0},
i8(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aF((B.a.B(a,B.bW[s])&255)/255,3))
return B.b.b4(r," ")},
fB:function fB(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
ic:function ic(){},
ib:function ib(){},
i9:function i9(a){this.a=a},
ia:function ia(a){this.a=a},
xz(a,b){return A.a8(A.aj(a,b),new A.nZ(a),t.fS)},
wY(a,b,c,d,e){return A.a8(A.aj(a,b),new A.mF(c,e,d),t.p)},
rp(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.eN(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.df(n)
if(m){o=n==null?A.k(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.df(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.F(o,l==null?A.k(l):l)
break A}k=A.r(B.a4)}return k},
hO(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.z(r,0))return!1
try{d.$1(new A.bt(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.k(r)],s),t.n)}return!0},
wr(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.ca
s=A.aY(a,b)
r=t.G
q=A.E(h,r)
p=A.E(h,h)
for(o=0;o<g;++o)A.hO(a,b,o,new A.m_(p,o,q,c,s))
for(n=q.$ti,m=new A.aD(q,n.i("aD<1,2>")).gq(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.q3([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.q(new A.au(q,n.i("au<2>")),r)
return h},
vt(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.oM()
a.X(b,new A.l3(r,a.a,s),t.P)
if(B.b.a4(r.c,new A.l4())){r=s.b
if(r===s)A.r(new A.cg("Local '' has not been initialized."))
A.vC(a,b,r)}},
wv(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.ap(m))
for(s=0;s<l;++s)A.hO(a,b,s,new A.m4(k,s))
r=A.cj(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].a4(0,r.gbT(r)))r.p(0,s)}}while(r.a>q)
k=A.q(r,A.h(r).c)
B.b.am(k,new A.m5())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.L)(k),++p){o=k[p]
A.hO(a,b,o,new A.m6())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.bm)}},
v9(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.aB(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.v(A.am(c4))
q=A.p3(c8.h(0,"rect"))
c4=t.m
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.C(a2.a(a1))
while(a1.l())a0.push(A.p3(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.C(a2.a(a0))
while(a0.l()){a3=A.p3(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.am(c4)
a4=A.oX(c8.h(0,"changedAt"))
m=A.rA(a4==null?new A.b1(Date.now(),0,!1):new A.b1(A.pP(B.c.v(a4),0),0,!1))
switch(s){case"note":c4=A.rf(q)
break
case"drawing":if(J.an(o)!==0){c4=n
if(typeof c4!=="number")return c4.aJ()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.an(p)!==0&&J.tF(p,A.x_())
break}if(!c4)throw A.e(B.bv)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.aj.ga5().i_(0,new A.kQ(s),new A.kR())],c4),a0)
if(J.z(l,0))throw A.e(B.v)
try{k=new A.bt(c5,c6,l)
if(J.z(s,"note")){a1=J.T(q,0)
a2=J.T(q,1)
a3=c7.bs(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.fB(new A.bn(a5,a6,a5,a6,0),new A.bD(""),B.b_)}else a7=new A.fB(c7,new A.bD(""),B.b_)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.hU(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.hV(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.L)(h),++a8){i=h[a8]
if(A.bR(c5,J.bj(B.y.gE(new Float32Array(A.H(A.rx(c7,i))))),new A.kS(c5,l,i),a0)===0)A.r(B.v)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.k(l),0,0,A.a7(n)],c4),a0)===0)A.r(B.v)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.z(s,c3)){a1=J.z(s,"underline")?0.92:0.56
j.hT(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.L)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.an(c)===4
if(b0){g=J.T(c,0)
f=J.T(c,1)
e=J.T(c,2)
d=J.T(c,3)}if(!b0){h=A.R("Pattern matching error")
throw A.e(h)}b0=j
b0.cw(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.P()
if(typeof b2!=="number")return A.P(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.P()
if(typeof b4!=="number")return A.P(b4)
b0.cw(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.P()
if(typeof b1!=="number")return A.P(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.P()
if(typeof b7!=="number")return A.P(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.P()
if(typeof b9!=="number")return A.P(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.P()
if(typeof c1!=="number")return A.P(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.bR(c5,J.bj(B.y.gE(new Float32Array(A.H(A.rx(c7,b))))),new A.kT(c5,l),a0)===0)A.r(B.v)}}h=r
if(typeof h!=="number")return h.bF()
h=B.c.B(h,16)
a1=r
if(typeof a1!=="number")return a1.bF()
a1=B.c.B(a1,8)
a2=r
if(typeof a2!=="number")return a2.iC()
if(c5.j("FPDFAnnot_SetColor",A.b([A.k(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.r(B.v)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.hc(c5,A.b([a1,a2,a9,h],t.u),new A.kU(c5,l),a0)===0)A.r(B.v)
h=c8.h(0,"text")
h.toString
A.aB(h)
a1=A.ak("\\r\\n|\\n")
h=A.aZ(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ai(["Contents",h,"T",A.aB(a1),"CreationDate",m,"M",m],a2,a2)
J.pE(a,new A.kV(k))
if(!J.z(s,c3))if(A.oI(c5,A.N(j),new A.kW(c5,l),a0)===0)A.r(B.v)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.k(l)],c4),t.n)}},
p3(a){var s,r,q=A.b([],t.u)
a.toString
s=J.C(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.am(r)
q.push(isFinite(r)?r:A.r(B.bu))}return q},
rf(a){var s
t.H.a(a)
s=J.G(a)
return s.h(a,2)>0&&s.h(a,3)>0},
rx(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.G(b),r=0;r<s.gk(b);r+=2){q=a.bs(s.h(b,r),s.h(b,r+1))
B.b.I(o,A.b([q.a,q.b],p))}return o},
vC(a,b,c){var s=t.S,r=A.E(s,s)
s=new A.lt(a,b,a.a)
s.$1(new A.lr(c,r))
A.fq(a,b,!1)
s.$1(new A.ls(r,c))},
rA(a){var s=B.h.bi(a.iA().iz(),0,19),r=A.ak("[-T:]")
return"D:"+A.aZ(s,r,"")+"+00'00'"},
rs(a){var s,r,q,p,o,n,m,l,k,j=A.ak("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").dn(a)
if(j==null)return null
s=new A.lZ(j)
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
if(k)return A.tX(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.a9()
s=s.$2(10,0)
if(typeof s!=="number")return A.P(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.tY(r,q,p,o,n-(k*60+s)*l,m).a},
nZ:function nZ(a){this.a=a},
nY:function nY(a,b){this.a=a
this.b=b},
mF:function mF(a,b,c){this.a=a
this.b=b
this.c=c},
mG:function mG(a,b){this.a=a
this.b=b},
mE:function mE(a){this.a=a},
cs:function cs(a,b,c){this.a=a
this.b=b
this.c=c},
bt:function bt(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jv:function jv(a){this.a=a},
jH:function jH(a){this.a=a},
jG:function jG(a,b){this.a=a
this.b=b},
jB:function jB(a,b){this.a=a
this.b=b},
jA:function jA(a,b){this.a=a
this.b=b},
jy:function jy(a){this.a=a},
jx:function jx(a){this.a=a},
jz:function jz(a){this.a=a},
jw:function jw(a,b,c){this.a=a
this.b=b
this.c=c},
jD:function jD(a,b){this.a=a
this.b=b},
jE:function jE(a,b,c){this.a=a
this.b=b
this.c=c},
jC:function jC(a){this.a=a},
jF:function jF(a){this.a=a},
m_:function m_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
l3:function l3(a,b,c){this.a=a
this.b=b
this.c=c},
l0:function l0(a,b){this.a=a
this.b=b},
l4:function l4(){},
m4:function m4(a,b){this.a=a
this.b=b},
m5:function m5(){},
m6:function m6(){},
kQ:function kQ(a){this.a=a},
kR:function kR(){},
kS:function kS(a,b,c){this.a=a
this.b=b
this.c=c},
kT:function kT(a,b){this.a=a
this.b=b},
kU:function kU(a,b){this.a=a
this.b=b},
kV:function kV(a){this.a=a},
kW:function kW(a,b){this.a=a
this.b=b},
lt:function lt(a,b,c){this.a=a
this.b=b
this.c=c},
lv:function lv(a,b){this.a=a
this.b=b},
lu:function lu(a,b){this.a=a
this.b=b},
lr:function lr(a,b){this.a=a
this.b=b},
ls:function ls(a,b){this.a=a
this.b=b},
lZ:function lZ(a){this.a=a},
xd(a){var s,r,q,p,o,n,m=new A.j5()
$.po()
s=$.oK.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.ghW()<2e5))break
if(!a.cs(n))s.push(n);++n}return s},
vY(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.hR(a,"xref",s)))q=116===r&&A.hR(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.hR(a,"endobj",s))return!0}return!1},
vM(a){var s,r,q,p=new A.lE(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
lE:function lE(a){this.a=a},
wU(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.e(B.bG)
s=A.qO(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.L)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.T(s,q)
h=A.k(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.r(A.ek("There is no page "+(h+1)+"."))
n=i
m=d&&J.z(q,0)
if(!m){h=n
h=A.hN(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.e(B.aC)}r=d?A.ws(s,c):A.oZ(s,c)
return r}finally{s.bc()}},
x2(a,b){var s,r,q,p,o,n,m,l=A.qO(a,A.b([b],t.gy))
try{s=J.T(l,0)
if(!A.rB(s))throw A.e(B.aC)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bf()
if(!(n<m))break
J.b_(r,new A.dz(0,q,0))
n=q
if(typeof n!=="number")return n.P()
q=n+1}r=A.oZ(l,r)
return r}finally{l.bc()}},
qO(a,b){return new A.kl(a,b,A.E(t.S,t.nP),A.b([],t.e1),A.E(t.k,t.R))},
r2(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.E(a1,t.mV),a3=t.S,a4=A.E(a1,a3)
for(a1=J.C(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.F(q,a4.f4(new A.F(q,p),new A.lb(),new A.lc()))
n=a2.h(0,o)
if(n==null){n=A.E(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aD(a2,a2.$ti.i("aD<1,2>")).gq(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.ga5(),n=n.gq(n);n.l();)a5.cG(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.vB(j,l.a.ga5()):B.ap
g=new A.lf(l,a5,j,a8,m)
f=A.ap(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.L)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.li()
a=new A.lj(new A.le(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga5())
continue}a0=A.b([],a1)
b.$2(l.a.ga5(),new A.ld(j,a0,g))
a.$1(a0)}return m},
wO(a,b,c,d,e){var s=a.a,r=new A.mt(s)
r.$1$3(b,c,new A.ms(c,e,s,r,b,a,d),t.o)},
wQ(a,b){return A.a8(A.dy(a.a),new A.mx(a,b),t.L)},
r3(a){var s,r,q,p,o=a.ak()
for(s=0,r=0;r<2;++r){q=B.cf[r]
for(p=A.fs(o,q,0);p>=0;p=A.fs(o,q,p+1))++s}return s},
fn(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.iS(q,b,new A.lF(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.an(b))throw A.e(B.aD)
for(p=A.aP(b,0,n),o=J.C(p.a),n=p.b,p=new A.X(o,n,A.h(p).i("X<1>"));p.l();){s=p.c
s=s>=0?new A.F(n+s,o.gn()):A.r(A.V())
A.ww(a,s.b,c,l+s.a)}},
ww(a,b,c,d){return c.X(d,new A.m8(c,a,b),t.o)},
vB(a,b){var s,r,q,p=A.ap(t.S)
for(s=b.gq(b),r=t.P;s.l();){q=s.gn()
a.X(q,new A.lo(a,p,q),r)}return p},
r8(a,b,c,d){return a.X(b,new A.lA(a,c,d),t.o)},
ws(a,b){return A.a8(A.aj(a.a,B.b.ga3(a.b)),new A.m3(a,b),t.p)},
rq(a,b){var s,r,q,p,o,n,m=a.a,l=A.wi(b),k=A.q4(b,A.W(b).c).ck(l),j=A.q(k,A.h(k).c)
B.b.bh(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.L)(j),++q){p=j[q]
o=B.b.bX(b,p)
B.b.it(b,o)
n=p===0?0:B.b.bX(b,p-1)+1
B.b.dr(b,n,p)
if(o===n)continue
if(A.bR(m,J.bj(B.a_.gE(new Int32Array(A.H(A.b([o],s))))),new A.lY(m,a,n),r)===0)throw A.e(B.bk)}return A.q4(j,A.W(j).c)},
wi(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.ez(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.a.a6(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.b.m(h,s,k[r])}if(o===k.length)B.b.p(k,s)
else B.b.m(k,o,s)}l=A.ap(i)
s=k.length===0?-1:B.b.gT(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
oZ(a,b){return A.a8(A.dy(a.a),new A.ly(a,b),t.p)},
dz:function dz(a,b,c){this.a=a
this.b=b
this.c=c},
kl:function kl(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
km:function km(a){this.a=a},
lb:function lb(){},
lc:function lc(){},
le:function le(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lk:function lk(a){this.a=a},
lf:function lf(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lg:function lg(a,b){this.a=a
this.b=b},
lh:function lh(a){this.a=a},
li:function li(){},
lj:function lj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ld:function ld(a,b,c){this.a=a
this.b=b
this.c=c},
la:function la(a){this.a=a},
mt:function mt(a){this.a=a},
mu:function mu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ms:function ms(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mp:function mp(a){this.a=a},
mq:function mq(a,b,c){this.a=a
this.b=b
this.c=c},
mo:function mo(){},
mr:function mr(a,b,c){this.a=a
this.b=b
this.c=c},
mx:function mx(a,b){this.a=a
this.b=b},
mw:function mw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lF:function lF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
m8:function m8(a,b,c){this.a=a
this.b=b
this.c=c},
m7:function m7(a){this.a=a},
lo:function lo(a,b,c){this.a=a
this.b=b
this.c=c},
lA:function lA(a,b,c){this.a=a
this.b=b
this.c=c},
lz:function lz(a,b,c){this.a=a
this.b=b
this.c=c},
m3:function m3(a,b){this.a=a
this.b=b},
m1:function m1(){},
m2:function m2(a){this.a=a},
m0:function m0(){},
lY:function lY(a,b,c){this.a=a
this.b=b
this.c=c},
ly:function ly(a,b){this.a=a
this.b=b},
uD(a,b){var s,r=A.b([],t.cY)
for(s=J.C(b);s.l();)r.push(A.oJ(s.gn()))
r=J.i_(a,new A.j2(r),t.fb)
r=A.q(r,r.$ti.i("a5.E"))
return r},
p_(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bf()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.k(i)],l),k)
if(J.z(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.k(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.k(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cz(g)
if(o===0)A.r(B.T)}r=new A.fj(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.k.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.k(s)],l),h)}}q=i
if(typeof q!=="number")return q.P()
i=q+1}},
p7(a,b,c){return a.X(b,new A.mv(a,c),t.o)},
xA(a,b){return A.a8(A.aj(a,b),new A.o3(a),t.fS)},
xb(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.E(t.S,t.W)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.L)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.b.ae(o,new A.n2())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.e(B.bC)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.b.p(o,p)}s=new A.n5(a,b,a0,c)
r=new A.n8(c)
o=new A.nb(s,r,c,a1)
n=new A.n9(a,b,r)
d.a=null
l=o.$1$onTop(B.ap)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("Y<1>")
j=new A.n7(d,n.$2(k,new A.Y(c,m)),c)
i=m.i("a_<d.E>")
h=A.q(new A.a_(new A.Y(c,m),m.i("p(d.E)").a(j),i),i.i("d.E"))
if(h.length===0)return k
d.a.I(0,s.$1$1(new A.n3(r,h),t.e5))
s=A.W(h)
r=s.i("a_<1>")
g=A.cj(new A.a_(h,s.i("p(1)").a(j),r),r.i("d.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.pE(n.$2(e,g),new A.n4(d,c))
return e},
uN(a,b,c){var s=new A.aA(A.b([],t.t))
s.fn(a,b,c)
return s},
va(a,b,c){var s,r=A.E(t.C,t.S)
try{b.a0(0,new A.kM(r,a,c))}finally{s=r
new A.au(s,A.h(s).i("au<2>")).a0(0,a.a.ghO())}},
vr(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.bA)
s=t.N
r=A.E(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.L)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.ap(t.I)
for(n=new A.S(r,r.r,r.e,r.$ti.i("S<1>"));n.l();)q.p(0,A.eN(B.b.ga3(n.d.split(":")),null))
m=A.E(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.G(0,j))continue
A.p7(a,j,new A.l_(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.bz)
if(m.a!==0)throw A.e(m.gaG().ga3(0).eL(A.ue(m.ga5(),!0,s)))},
vc(a,b,c,d,e){var s=A.vx(a,b,c,d)
if(s.gc_(s))if(e)A.rF(a,b,a,b,s)
else A.rM(a,b,s)
a.X(b,new A.kP(a,c,e,d),t.P)},
vx(a,b,c,d){return a.X(b,new A.lm(a,c,d),t.nO)},
qX(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.e(A.R(a2))
s=A.b([],t.hV)
r=0
a7=t.a
a8=t.S
g=t.n
f=t.u
e=t.V
for(;;){d=r
c=a9.j("FPDFPage_GetAnnotCount",A.b([b0],a7),a8)
if(typeof d!=="number")return d.bf()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.k(r)],a7),a8)
if(J.z(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.k(q)],a7),a8)
if(J.z(p,20)!==b3||J.z(p,2)||J.z(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.k(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.p8(a9,q,b1)
d=J.an(k)===4
if(d){o=J.T(k,0)
n=J.T(k,1)
m=J.T(k,2)
l=J.T(k,3)}if(!d){d=A.R(a2)
throw A.e(d)}d=a3
c=o
c=Math.max(A.aT(d),A.aT(c))
d=a4
b=n
j=A.b([c,Math.max(A.aT(d),A.aT(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.P()
if(typeof d!=="number")return A.P(d)
c=o
a=m
if(typeof c!=="number")return c.P()
if(typeof a!=="number")return A.P(a)
a=Math.min(b+d,c+a)
c=J.T(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.P()
if(typeof b!=="number")return A.P(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.P()
if(typeof a1!=="number")return A.P(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.T(j,1)],f)
if(J.T(i,0)>0&&J.T(i,1)>0){d=r
c=A.q(j,e)
h=c
J.tA(h,i)
J.b_(s,new A.F(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.k(q)],a7),g)}}d=r
if(typeof d!=="number")return d.P()
r=d+1}return s},
p5(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.G(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.e(A.R("Pattern matching error"))
r=600/a.gbA()
q=600/a.gbp()
p=new A.ma()
if(typeof s!=="number")return s.a9()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.P(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.a9()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.P(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.F((h+o)*4,(h+n)*4))}return i},
w7(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
en:function en(a,b,c){this.a=a
this.b=b
this.c=c},
bC:function bC(a,b,c){this.a=a
this.b=b
this.c=c},
j2:function j2(a){this.a=a},
j3:function j3(a,b){this.a=a
this.b=b},
j4:function j4(a,b){this.a=a
this.b=b},
fj:function fj(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
kF:function kF(a){this.a=a},
kH:function kH(a){this.a=a},
kG:function kG(a,b){this.a=a
this.b=b},
kI:function kI(a){this.a=a},
kE:function kE(a){this.a=a},
kz:function kz(a){this.a=a},
kB:function kB(a){this.a=a},
kA:function kA(a,b){this.a=a
this.b=b},
kC:function kC(a){this.a=a},
kD:function kD(a){this.a=a},
ky:function ky(){},
kt:function kt(a){this.a=a},
ku:function ku(a){this.a=a},
kw:function kw(a){this.a=a},
kx:function kx(a){this.a=a},
kv:function kv(a,b){this.a=a
this.b=b},
mv:function mv(a,b){this.a=a
this.b=b},
o3:function o3(a){this.a=a},
o1:function o1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o0:function o0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o2:function o2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o_:function o_(a,b){this.a=a
this.b=b},
n2:function n2(){},
n5:function n5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n6:function n6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n8:function n8(a){this.a=a},
nb:function nb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nd:function nd(a,b,c){this.a=a
this.b=b
this.c=c},
ne:function ne(a){this.a=a},
nc:function nc(){},
n9:function n9(a,b,c){this.a=a
this.b=b
this.c=c},
na:function na(a,b){this.a=a
this.b=b},
n7:function n7(a,b,c){this.a=a
this.b=b
this.c=c},
n3:function n3(a,b){this.a=a
this.b=b},
n4:function n4(a,b){this.a=a
this.b=b},
aA:function aA(a){this.a=a
this.b=$},
k6:function k6(a){this.a=a},
k7:function k7(a,b,c){this.a=a
this.b=b
this.c=c},
kM:function kM(a,b,c){this.a=a
this.b=b
this.c=c},
l_:function l_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kZ:function kZ(a,b,c){this.a=a
this.b=b
this.c=c},
kP:function kP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lm:function lm(a,b,c){this.a=a
this.b=b
this.c=c},
ll:function ll(a,b){this.a=a
this.b=b},
ma:function ma(){},
t8(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.fs(b2,"/Type/OCG",0)<0)return b2
s=A.b7(b2)
r=s.d
r===$&&A.f()
q=r.h(0,"Root")
q.toString
p=t.a4.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.x
n=o.h(0,b0)
m=n instanceof A.D?s.h(0,n.a):n
m=q.b(m)?m:B.x
l=A.lX(s,m.h(0,b1))
k=A.rk(s)
j=k.$ti
i=j.i("a_<d.E>")
h=A.q(new A.a_(k,j.i("p(d.E)").a(new A.om(l)),i),i.i("d.E"))
if(h.length===0)return b2
k=t.N
g=A.ap(k)
f=A.ap(k)
for(j=b4.a,j=new A.aE(j,j.r,j.e,b4.$ti.i("aE<1>"));j.l();){e=A.b7(j.d.bu(!0))
i=e.d
i===$&&A.f()
i=i.h(0,"Root")
if(i instanceof A.D){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a0(e.a,i)
i.t()
i.t()
i.t()
i=i.U()}else i=a9}i=(q.b(i)?i:B.x).h(0,b0)
if(i instanceof A.D){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a0(e.a,i)
i.t()
i.t()
i.t()
i=i.U()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.x).h(0,"D")
if(i instanceof A.D){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a0(e.a,i)
i.t()
i.t()
i.t()
i=i.U()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.x
a=A.lX(e,b.h(0,"ON"))
a0=A.lX(e,b.h(0,"OFF"))
for(i=A.rk(e),d=J.C(i.a),i=new A.c1(d,i.b,i.$ti.i("c1<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.G(0,a3))a4=!J.z(b.h(0,"BaseState"),"/OFF")||a.G(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a0(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.U()}else a3=a9
a5.p(0,A.dg(a3))}}j=t.S
i=new A.oo(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.b7(b3.bu(!0)):s)
d=t.X
a6=A.E(j,d)
a1=new A.ol(a6)
a2=new A.op(s)
a3=m.h(0,"D")
b=a3 instanceof A.D?s.h(0,a3.a):a3
b=q.b(b)?b:B.x
q=m.h(0,"D")
a3=A.ci(b,k,d)
a5=A.W(h)
a7=a5.i("p(1)")
a5=a5.i("a_<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.a_(h,a7.a(new A.on(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.a_(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.ci(o,k,d)
d=A.ci(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.bI(A.E(j,t._))
j.eB(0,s,a6)
return j.aH(r)},
rk(a){var s=a.b,r=A.h(s).i("Y<1>")
return new A.a_(new A.Y(s,r),r.i("p(d.E)").a(new A.lM(a)),r.i("a_<d.E>"))},
lX(a,b){var s,r,q=A.ap(t.S),p=b instanceof A.D?a.h(0,b.a):b
if(t.j.b(p))for(s=J.C(p);s.l();){r=s.gn()
if(r instanceof A.D)q.p(0,r.a)}return q},
om:function om(a){this.a=a},
oo:function oo(a,b,c){this.a=a
this.b=b
this.c=c},
ol:function ol(a){this.a=a},
op:function op(a){this.a=a},
on:function on(a){this.a=a},
lM:function lM(a){this.a=a},
ba(a,b,c,d,e,f){return new A.I(a,f,c,e,d,b)},
ek(a){return new A.I(B.u,null,null,null,B.f,a)},
bo(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bd(t.p.a(s),A.fm(a.h(0,"password")))},
dy(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.bI)
return new A.O(a,s,0,null)},
aj(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.e(B.bj)
s=a.cd(k)
B.e.bg(a.ag(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.dB(a,r,new A.iJ(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.cG:B.cQ
break
case 5:k=B.aY
break
default:k=B.da
break}throw A.e(A.ba(k,m,m,B.f,m,m))}return new A.O(a,o,s,r)},
vO(a){var s,r,q,p,o,n,m
for(s=A.fs(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.fs(a,"/XFA",p)){p=s+4
if(p<r){o=new A.ay(" [<")
if(!(p<r))return A.a(a,p)
o=!o.G(o,a[p])}else o=!0
if(o)continue
n=A.we(a," obj",s)
m=n<0?-1:A.fs(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
fs(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.hR(a,b,r))return r
return-1},
we(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.hR(a,b,s))return s
return-1},
hR(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
a8(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bc()}},
aY(a,b){return A.ae(a,16,new A.o4(a,b),t.R)},
hN(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
rB(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
wp(a,b){var s
try{A.aj(a,new A.bd(b.a,null)).bc()
return!1}catch(s){if(A.aU(s) instanceof A.I)return!0
else throw s}},
xp(a,b){return A.a8(A.aj(a,b),new A.nz(a,b),t.G)},
I:function I(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bd:function bd(a,b){this.a=a
this.b=b},
O:function O(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
iJ:function iJ(a,b,c){this.a=a
this.b=b
this.c=c},
iL:function iL(a,b){this.a=a
this.b=b},
iK:function iK(a){this.a=a},
o4:function o4(a,b){this.a=a
this.b=b},
nz:function nz(a,b){this.a=a
this.b=b},
nA:function nA(a,b){this.a=a
this.b=b},
oJ(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.c.v(A.am(r))
q=a.h(0,"height")
q.toString
return new A.aQ(s,r,B.c.v(A.am(q)))},
rQ(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.e(B.af)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.ae(j,s,new A.nx(k,j,s,r),t.P)
A.hc(j,d,new A.ny(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.k(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.k(r)],m),t.n)}},
rY(a,b){return A.a8(A.dy(a.a),new A.nR(a,b),t.S)},
lV(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.hc(a,c,new A.lW(a,r),s)
return r},
rP(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.z(a6,0))throw A.e(B.S)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.an(m)===6
if(h){s=J.T(m,0)
r=J.T(m,1)
q=J.T(m,2)
p=J.T(m,3)
o=J.T(m,4)
n=J.T(m,5)}if(!h){a5=A.R("Pattern matching error")
throw A.e(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.P()
if(typeof f!=="number")return A.P(f)
e=o
d=q
if(typeof e!=="number")return e.P()
if(typeof d!=="number")return A.P(d)
c=o
b=s
if(typeof c!=="number")return c.P()
if(typeof b!=="number")return A.P(b)
a=q
if(typeof a!=="number")return A.P(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.b.bh(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.P()
if(typeof c!=="number")return A.P(c)
d=n
e=p
if(typeof d!=="number")return d.P()
if(typeof e!=="number")return A.P(e)
f=n
g=r
if(typeof f!=="number")return f.P()
if(typeof g!=="number")return A.P(g)
h=p
if(typeof h!=="number")return A.P(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.b.bh(a2)
k=a2
j=!J.z(A.hc(a3,A.b([J.dY(l),J.ow(k),J.ow(l),J.dY(k)],a0),new A.nw(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.k(a6),196],a4),a5)!==0
if(!j)throw A.e(B.S)
i=A.lV(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.k(a6),A.k(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.k(i)],a4),t.n)
throw A.e(B.S)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.k(a6)],a4),t.n)}},
hS(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.z(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.k(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.k(q)],s),t.n)}},
p8(a,b,c){var s,r=null,q=A.ae(a,16,new A.mB(a,b),t.H),p=J.G(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.e(A.R("Pattern matching error"))
return c.bU(s,l,m,n)},
nr(a,b){var s=t.S
return A.cG(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).a4(0,new A.ns(a,b))},
p4(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
rd(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
rM(a,b,c){var s=a.a
if(!a.X(b,new A.nm(s),t.y))return
A.a8(A.dy(s),new A.nn(s,b,a,c),t.P)},
rF(a,b,c,d,e){var s=c.a
c.X(d,new A.mK(e,s,a.X(b,new A.mL(s,a,e),t.iU),c),t.P)},
rI(a,b){a.X(b,new A.n_(a.a),t.P)},
t5(a,b){var s=a.length
return s===b.length&&A.cG(s,t.S).ae(0,new A.oc(a,b))},
pb(a,b,c,d,e){var s=b*c*4
return A.ae(a,s,new A.mS(e,a,s,b,c,d),t.C)},
pj(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
for(s=a.length,r=0;r<600;++r)for(q=r*600,p=0;p<600;++p){o=(q+p)*4
n=B.a.a6(r,6)*100+B.a.a6(p,6)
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
rR(a,b){return A.cG(1e4,t.S).ae(0,new A.nC(a,b))},
fq(a,b,c){return a.X(b,new A.mU(a,0,c),t.p)},
pc(a,b,c,d){return A.rH(a,new A.mT(a,b,B.a.a8(-c,4),d))},
rH(a,b){var s=a.a
return A.ae(s,144e4,new A.mV(s,b),t.p)},
aQ:function aQ(a,b,c){this.a=a
this.b=b
this.c=c},
iT:function iT(a){this.a=a},
nx:function nx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ny:function ny(a,b){this.a=a
this.b=b},
nR:function nR(a,b){this.a=a
this.b=b},
nQ:function nQ(a,b,c){this.a=a
this.b=b
this.c=c},
lW:function lW(a,b){this.a=a
this.b=b},
nw:function nw(a,b){this.a=a
this.b=b},
mB:function mB(a,b){this.a=a
this.b=b},
ns:function ns(a,b){this.a=a
this.b=b},
nm:function nm(a){this.a=a},
nn:function nn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ni:function ni(a,b,c){this.a=a
this.b=b
this.c=c},
nj:function nj(a,b){this.a=a
this.b=b},
nh:function nh(a,b,c){this.a=a
this.b=b
this.c=c},
nk:function nk(a){this.a=a},
nl:function nl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nf:function nf(a,b){this.a=a
this.b=b},
ng:function ng(a,b){this.a=a
this.b=b},
mL:function mL(a,b,c){this.a=a
this.b=b
this.c=c},
mM:function mM(a){this.a=a},
mJ:function mJ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
mK:function mK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mI:function mI(a,b){this.a=a
this.b=b},
n_:function n_(a){this.a=a},
oc:function oc(a,b){this.a=a
this.b=b},
mS:function mS(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nC:function nC(a,b){this.a=a
this.b=b},
mU:function mU(a,b,c){this.a=a
this.b=b
this.c=c},
mT:function mT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mV:function mV(a,b){this.a=a
this.b=b},
x4(a,b,c){return A.a8(A.aj(a,b),new A.mP(c,a),t.p)},
mP:function mP(a,b){this.a=a
this.b=b},
mO:function mO(a,b,c){this.a=a
this.b=b
this.c=c},
mN:function mN(a,b,c){this.a=a
this.b=b
this.c=c},
un(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
a.toString
s=t.j
s.a(a)
r=J.G(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.e(A.R("Pattern matching error"))
n.toString
r=B.c.v(A.am(n))
q=A.ap(t.S)
p.toString
m=J.C(s.a(p))
while(m.l()){l=m.gn()
l.toString
q.p(0,B.c.v(A.am(l)))}m=A.b([],t.lj)
o.toString
k=J.C(s.a(o))
j=t.u
while(k.l()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.G(i)
f=g.h(i,0)
f.toString
f=J.C(s.a(f))
while(f.l()){e=f.gn()
e.toString
h.push(A.am(e))}m.push(new A.fc(A.oJ(g.h(i,1)),h))}return new A.h9(r,q,m)},
x9(a,b,c){return A.a8(A.aj(a,b),new A.n1(c,a,b),t.p)},
dP(a){return new A.I(B.aX,null,null,null,B.f,a)},
vs(b3,b4,b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="FPDF_GetSecurityHandlerRevision",b0="Resources",b1=b3.a,b2=null
try{b2=A.q9(b5,b7)}catch(r){q=A.aU(r)
if(q instanceof A.aw){s=q
throw A.e(A.dP(s.a))}else throw r}p=A.nE(b1,b4)
q=b8.b
if(q.a!==0&&!A.rS(b1,b2,p))throw A.e(A.dP("The page is drawn in another way than its instructions say."))
if(q.a4(0,new A.l1(p)))throw A.e(B.aE)
o=A.wP(b1,b5,b2,p,q)
n=b6.h(0,b7)
n.toString
m=t.G
m.a(n)
l=t.N
k=t.X
j=A.ci(n,l,k)
if(q.a!==0)j.aT(0,"Thumb")
i=A.E(l,k)
h=b2.c.h(0,"XObject")
if(h instanceof A.D)h=b5.h(0,h.a)
if(m.b(h))i.I(0,h)
g=A.wL(b5,b2,q,i)
g.a0(0,i.gis(i))
f=new A.d3($.di())
q=b8.c
if(q.length===0)f.p(0,o)
else{e=A.aY(b1,b4)
f.p(0,B.o.a7(b2.d))
f.p(0,o)
f.p(0,B.o.a7(b2.e))
for(m=q.length,d=0,c=0;c<q.length;q.length===m||(0,A.L)(q),++c,d=a0){b=q[c]
a=b.b
do{a0=d+1
a1="New"+d
if(i.u(a1)){d=a0
continue}else break}while(!0)
i.m(0,a1,A.vb(b9,b.a))
b=J.G(a)
a2=b.gk(a)===4
a3=a8
a4=a8
a5=a8
if(a2){a6=b.h(a,0)
a3=b.h(a,1)
a4=b.h(a,2)
a5=b.h(a,3)}else a6=a8
if(!a2)throw A.e(A.R("Pattern matching error"))
b=e.bq(a6,a3,a4,a5)
a2=A.W(b)
f.p(0,B.o.a7("q "+new A.az(b,a2.i("o(1)").a(new A.l2()),a2.i("az<1,o>")).b4(0," ")+" cm /"+a1+" Do Q\n"))}}j.m(0,"Contents",b9.b2(0,A.E(l,k),f.b5()))
if(q.length!==0||g.gc_(g)){a7=A.rU(b6,n)
q=b3.b
m=t.a
b=t.S
if(b1.j(a9,A.b([q],m),b)>=0&&!n.u(b0)||n.h(0,b0) instanceof A.D)if(b1.j(a9,A.b([q],m),b)>=0&&A.re(a7))throw A.e(A.dP("Its lists hold locked text."))
q=A.ci(a7,l,k)
q.m(0,"XObject",i)
j.m(0,b0,q)}b9.b.m(0,b7,j)},
re(a){var s
A:{if(t.f.b(a)){s=a.gaG()
s=s.a4(s,A.rZ())
break A}if(t.j.b(a)){s=J.px(a,A.rZ())
break A}if(typeof a=="string"){s=B.h.dJ(a,"(")||B.h.dJ(a,"<")
break A}s=!1
break A}return s},
wL(a,b,c,d){var s,r,q,p,o=t.N,n=A.ap(o)
for(s=A.c3(c,c.r,A.h(c).c),r=b.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
p=r[p].x
if(p!=null)n.p(0,p)}if(n.a===0)return B.b3
s=A.h(d).i("au<2>")
if(A.h6(new A.au(d,s),s.i("n?(d.E)").a(a.gi1()),s.i("d.E"),t.X).a4(0,new A.mn()))return B.b3
o=A.ap(o)
for(s=A.aP(r,0,t.bJ),r=J.C(s.a),q=s.b,s=new A.X(r,q,A.h(s).i("X<1>"));s.l();){p=s.c
p=p>=0?new A.F(q+p,r.gn()):A.r(A.V())
if(!c.G(0,p.a)){p=p.b.x
if(p!=null)o.p(0,p)}}return n.ck(o)},
vb(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
e.a=e.b=null
s=b.a
r=e.b=b.b
q=e.a=b.c
if(r<=0||q<=0||s.length!==r*q*4)throw A.e(B.af)
p=r*q
o=p*3
n=new Uint8Array(o)
m=new Uint8Array(p)
for(l=s.length,k=0;k<p;++k){j=k*3
i=k*4
if(!(i<l))return A.a(s,i)
h=s[i]
if(!(j<o))return A.a(n,j)
n[j]=h
h=j+1
g=i+1
if(!(g<l))return A.a(s,g)
g=s[g]
if(!(h<o))return A.a(n,h)
n[h]=g
j+=2
g=i+2
if(!(g<l))return A.a(s,g)
g=s[g]
if(!(j<o))return A.a(n,j)
n[j]=g
i+=3
if(!(i<l))return A.a(s,i)
m[k]=s[i]}p=new A.kO(e)
f=B.e.a4(m,new A.kN())?a.b2(0,p.$1("/DeviceGray"),m):null
p=A.ci(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.b2(0,p,n)},
wP(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5.a,a0=a5.b,a1=A.b([],t.hR),a2=A.ap(t.S)
for(s=A.c3(a7,a7.r,A.h(a7).c),r=t.s,q=s.$ti.c,p=a.a;s.l();){o=s.d
if(o==null)o=q.a(o)
if(o>>>0!==o||o>=a0.length)return A.a(a0,o)
n=a0[o]
m=n.a
l=m.a
k=m.b
a2.I(0,n.w)
j=A.b([],r)
if(l==="'")j.push("T*")
if(l==='"'&&k.length>=3){i=k.length
h=i-3
if(!(h>=0))return A.a(k,h)
h=k[h]
h=B.l.ai(A.Z(p,h.b,h.c))
i=k.length
g=i-2
if(!(g>=0))return A.a(k,g)
g=k[g]
j.push(h+" Tw "+B.l.ai(A.Z(p,g.b,g.c))+" Tc T*")}if(n.b&&n.f)j.push(A.wN(a3,a6,a0,o))
B.b.p(a1,new A.dd(m.d,m.c," "+B.b.b4(j," ")+" "))}for(s=A.c3(a2,a2.r,a2.$ti.c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
o=a.gds()
if(q>>>0!==q||q>=o.length)return A.a(o,q)
f=A.wR(a4,a5,o[q])
if(f!=null)B.b.p(a1,f)}B.b.am(a1,new A.mz())
e=new A.d3($.di())
for(s=a1.length,d=0,c=0;c<a1.length;a1.length===s||(0,A.L)(a1),++c,d=b){r=a1[c]
b=r.a
e.p(0,A.Z(p,d,r.b))
e.p(0,B.o.a7(r.c))}e.p(0,A.Z(p,d,null))
return e.b5()},
wN(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.e(B.bs)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.pl(a,b[a0])
d=J.G(r)
s=d.gk(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.e(A.R(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.pl(a,b[e])
d=J.G(m)
s=d.gk(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.e(A.R(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.pd(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.pd(a,b[e])
if(typeof n!=="number")return n.a9()
if(typeof q!=="number")return q.a9()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.e(A.dP("The text has no size."))
if(typeof l!=="number")return l.bw()
if(typeof p!=="number")return A.P(p)
if(typeof k!=="number")return k.bw()
if(typeof o!=="number")return A.P(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aF(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
wR(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=null
if(c.a!=="BDC"||c.b.length<2)return h
s=b.a
r=B.b.gT(c.b)
if(r.a===B.a6){q=b.c.h(0,"Properties")
if(q instanceof A.D)q=a.h(0,q.a)
p=t.f
if(p.b(q)){o=q.h(0,B.h.aK(B.l.ai(A.Z(s.a,r.b,r.c)),1))
n=o instanceof A.D?a.h(0,o.a):o}else n=h
if(!p.b(n)||!B.b2.a4(0,new A.my(n)))return h
m=n.h(0,"MCID")
p=typeof m=="string"?"<</MCID "+m+">>":"<<>>"
return new A.dd(r.c,r.b,p)}p=A.b([],t.s)
for(o=r.d,l=s.a,k=0;j=k+1,i=o.length,j<i;k+=2){if(!(k<i))return A.a(o,k)
i=o[k]
if(!B.b2.G(0,B.l.ai(A.Z(l,i.b,i.c)))){if(!(k<o.length))return A.a(o,k)
i=o[k]
i=B.l.ai(A.Z(l,i.b,i.c))
if(!(j<o.length))return A.a(o,j)
j=o[j]
p.push(i+" "+B.l.ai(A.Z(l,j.b,j.c)))}}if(p.length===(i/2|0))return h
return new A.dd(r.c,r.b,"<<"+B.b.b4(p," ")+">>")},
wq(a,b){var s,r,q,p,o=a.b,n=new A.Y(o,A.h(o).i("Y<1>")).ad(0,B.a9)+1
o=A.b([],t.gY)
for(s=A.aP(b,0,t.du),r=J.C(s.a),q=s.b,s=new A.X(r,q,A.h(s).i("X<1>"));s.l();){p=s.c
p=p>=0?new A.F(q+p,r.gn()):A.r(A.V())
o.push(new A.dK(p.b.a,"/FlateDecode",n+p.a))}return o},
wh(a,b,c,d){return A.a8(A.aj(a,b),new A.lR(a,d,c),t.jZ)},
ve(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.l.ai(m)},
wT(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.E(a0,a0)
for(s=t.jT,r=A.aP(a4,0,s),q=J.C(r.a),p=r.b,r=new A.X(q,p,A.h(r).i("X<1>"));r.l();){o=r.c
o=o>=0?new A.F(p+o,q.gn()):A.r(A.V())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.E(a0,r)
for(p=a3.b,p=new A.aD(p,A.h(p).i("aD<1,2>")).gq(0);p.l();){o=p.d
q.m(0,o.a,A.hU(o.b,a1))}p=t.G
o=A.E(a0,p)
for(s=A.aP(a4,0,s),n=J.C(s.a),m=s.b,s=new A.X(n,m,A.h(s).i("X<1>")),l=a3.a,k=t.N;s.l();){j=s.c
j=j>=0?new A.F(m+j,n.gn()):A.r(A.V())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.hU(l[i].b,a1)
j.toString
p.a(j)
g=A.h5(k,r)
g.I(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.E(a0,t._)
f=new A.bI(a1)
e=A.ap(a0)
a0=a2.d
a0===$&&A.f()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.b.I(d,c.gaG())
else if(s.b(c))B.b.I(d,c)
else if(c instanceof A.D&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)m=q.h(0,b)
if(m==null)if(p.u(b)){m=p.h(0,b)
m.toString
m=new A.a0(n,m)
m.t()
m.t()
m.t()
m=m.U()}else m=null
d.push(m)}}for(s=new A.S(p,p.r,p.e,A.h(p).i("S<1>")),r=a2.c,m=t.h;s.l();){l=s.d
if(!e.G(0,l))continue
if(q.u(l))f.b2(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.Z(n,k,j)],m))}}for(a1=J.C(a4);a1.l();){s=a1.gn()
b=s.c
a=s.a
if(e.G(0,b))f.ba(0,b,o.h(0,b),a)}return f.aH(a0)},
vF(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=t.S,a=A.ap(b)
for(s=A.aP(A.nE(a0,a1),0,b),r=J.C(s.a),q=s.b,s=new A.X(r,q,A.h(s).i("X<1>")),p=a2.b;s.l();){o=s.c
o=o>=0?new A.F(q+o,r.gn()):A.r(A.V())
if(p.G(0,o.a))a.p(0,o.b)}n=A.aY(a0,a1).gip()
s=A.b([],t.dz)
for(r=t.a,m=0;m<a0.j("FPDFPage_CountObjects",A.b([a1],r),b);++m){l=a0.j("FPDFPage_GetObject",A.b([a1,m],r),b)
q=a.G(0,l)
if(!q){q=a0.j("FPDFPageObj_GetType",A.b([l],r),b)
s.push(new A.d9(A.mC(a0,l),q))}}for(b=a2.c,a=b.length,r=t.u,k=0;k<b.length;b.length===a||(0,A.L)(b),++k){j=b[k].b
q=J.G(j)
i=n.$4(q.h(j,0),q.h(j,1),q.h(j,2),q.h(j,3))
q=J.G(i)
if(q.gk(i)===6){h=q.h(i,0)
g=q.h(i,1)
f=q.h(i,2)
e=q.h(i,3)
d=q.h(i,4)
c=q.h(i,5)
s.push(new A.d9(A.b([d+Math.min(h,0)+Math.min(f,0),c+Math.min(g,0)+Math.min(e,0),d+Math.max(h,0)+Math.max(f,0),c+Math.max(g,0)+Math.max(e,0)],r),3))}}return s},
vu(a,b,c){return A.a8(A.aj(a,b),new A.l8(c,a),t.o)},
x8(a,b,c,d,e,f){return A.a8(A.aj(a,b),new A.mZ(c,a,d,e,f),t.C)},
h9:function h9(a,b,c){this.a=a
this.b=b
this.c=c},
n1:function n1(a,b,c){this.a=a
this.b=b
this.c=c},
n0:function n0(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
k8:function k8(a,b){this.a=a
this.b=b},
l1:function l1(a){this.a=a},
l2:function l2(){},
mn:function mn(){},
kO:function kO(a){this.a=a},
kN:function kN(){},
mz:function mz(){},
my:function my(a){this.a=a},
lR:function lR(a,b,c){this.a=a
this.b=b
this.c=c},
lQ:function lQ(a,b){this.a=a
this.b=b},
lO:function lO(a,b){this.a=a
this.b=b},
lP:function lP(a,b){this.a=a
this.b=b},
l8:function l8(a,b){this.a=a
this.b=b},
l7:function l7(a,b){this.a=a
this.b=b},
l6:function l6(a,b){this.a=a
this.b=b},
l5:function l5(a,b){this.a=a
this.b=b},
mZ:function mZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mX:function mX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mY:function mY(a){this.a=a},
mW:function mW(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bn:function bn(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nE(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dn.G(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
mC(a,b){return A.ae(a,16,new A.mD(a,b),t.H)},
pl(a,b){return A.ae(a,24,new A.nP(a,b),t.H)},
pd(a,b){return A.ae(a,4,new A.no(a,b),t.V)},
rS(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cG(r,t.S).ae(0,new A.nD(b,a,c))},
xB(a,b,c){return A.a8(A.aj(a,b),new A.o7(c,a),t.G)},
vD(a,b){var s,r,q=A.b7(a.bu(!0)),p=A.pm(q)
if(J.an(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.q9(q,J.T(p,b))
return s}catch(r){if(A.aU(r) instanceof A.aw)return null
else throw r}},
ro(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.G(b),f=g.gk(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.e(A.R(h))
r=a.bU(s,e,d,c)
g=r.length
f=g===4
q=i
p=i
o=i
if(f){if(0>=g)return A.a(r,0)
n=r[0]
if(1>=g)return A.a(r,1)
q=r[1]
if(2>=g)return A.a(r,2)
p=r[2]
if(3>=g)return A.a(r,3)
o=r[3]}else n=i
if(!f)throw A.e(A.R(h))
m=Math.max(A.aT(n),0)
l=Math.max(A.aT(q),0)
if(typeof n!=="number")return n.P()
if(typeof p!=="number")return A.P(p)
k=Math.min(n+p,a.gbA())
if(typeof q!=="number")return q.P()
if(typeof o!=="number")return A.P(o)
j=Math.min(q+o,a.gbp())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
wg(c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7="FPDFTextObj_GetTextRenderMode",b8=A.wf(c0,c1,c2),b9=A.b([],t.J)
for(s=t.S,r=A.aP(c3,0,s),q=J.C(r.a),p=r.b,r=new A.X(q,p,A.h(r).i("X<1>")),o=t.a,n=t.bJ,m=c4==null;r.l();){l=r.c
l=l>=0?new A.F(p+l,q.gn()):A.r(A.V())
k=l.a
j=l.b
if(c0.j("FPDFPageObj_GetType",A.b([j],o),s)!==1||c0.j(b7,A.b([j],o),s)>2)continue
if(m)l=b6
else{l=A.pV(c4.b,k,n)
l=l==null?b6:l.r}if(l===!0)continue
i=A.pl(c0,j)
l=J.G(i)
h=l.gk(i)===6
g=b6
f=b6
e=b6
d=b6
c=b6
if(h){b=l.h(i,0)
g=l.h(i,1)
f=l.h(i,2)
e=l.h(i,3)
d=l.h(i,4)
c=l.h(i,5)}else b=b6
if(!h)throw A.e(A.R("Pattern matching error"))
a=A.pd(c0,j)
a0=c2.be(d,c)
a1=a0.a
a2=a0.b
if(typeof d!=="number")return d.P()
if(typeof b!=="number")return A.P(b)
if(typeof c!=="number")return c.P()
if(typeof g!=="number")return A.P(g)
a3=c2.be(d+b,c+g)
if(typeof f!=="number")return A.P(f)
if(typeof e!=="number")return A.P(e)
a4=c2.be(d+f,c+e)
l=a3.a-a1
h=a3.b-a2
a5=Math.sqrt(l*l+h*h)
a6=a4.a-a1
a7=a4.b-a2
a8=Math.abs(a)*Math.sqrt(a6*a6+a7*a7)
if(!(a5>0&&a8>0.5))continue
a9=a<0?-1:1
b0=A.mC(c0,j)
b1=A.ro(c2,b0)
b2=J.G(b0)
b3=b2.h(b0,2)<=b2.h(b0,0)||b2.h(b0,3)<=b2.h(b0,1)
if(b1==null&&!b3)continue
b4=c0.j("FPDFTextObj_GetFont",A.b([j],o),s)
b2=Math.atan2(h*a9,l*a9)
b5=b8.h(0,j)
if(b5==null)b5=B.c9
B.b.p(b9,new A.a4(k,a1,a2,b2,l*a7-h*a6>0,a8,b1,b5,A.vw(c0,j),A.wj(c0,b4,c0.j(b7,A.b([j],o),s)===2)))}return A.xt(b9)},
vw(a,b){return A.ae(a,16,new A.l9(a,b),t.S)},
wj(a,b,c){var s,r,q,p,o,n
if(b===0)return new A.dL("plain",c,!1)
s=t.a
r=t.S
q=a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],s),r)
p=q<=1?"":A.ae(a,q,new A.lS(a,b,q),t.N).toLowerCase()
s=new A.lT(a.j("FPDFFont_GetFlags",A.b([b],s),r))
o=B.h.G(p,A.ak("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe"))
r=c||s.$1(262144)||B.h.G(p,A.ak("bold|black|heavy"))
n=s.$1(64)||B.h.G(p,A.ak("italic|oblique"))
if(s.$1(1)||B.h.G(p,A.ak("mono|courier|consolas|menlo")))s="fixed"
else{if(!o)s=s.$1(2)||B.h.G(p,A.ak("serif|times|georgia|garamond|cambria|palatino|roman|bookman"))
else s=!1
s=s?"serif":"plain"}return new A.dL(s,r,n)},
wf(a,b,c){var s,r=t.a,q=t.S,p=a.j("FPDFText_LoadPage",A.b([b],r),q)
if(J.z(p,0))return B.ci
s=A.E(q,t.ov)
try{q={}
q.a=!1
q.b=0
A.ae(a,48,new A.lN(q,a,p,c,s),t.P)}finally{a.j("FPDFText_ClosePage",A.b([A.k(p)],r),t.n)}return s},
mD:function mD(a,b){this.a=a
this.b=b},
nP:function nP(a,b){this.a=a
this.b=b},
no:function no(a,b){this.a=a
this.b=b},
nD:function nD(a,b,c){this.a=a
this.b=b
this.c=c},
o7:function o7(a,b){this.a=a
this.b=b},
o6:function o6(a,b){this.a=a
this.b=b},
o5:function o5(a){this.a=a},
l9:function l9(a,b){this.a=a
this.b=b},
lS:function lS(a,b,c){this.a=a
this.b=b
this.c=c},
lT:function lT(a){this.a=a},
lN:function lN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
rr(a,b){var s,r,q,p,o,n,m,l,k,j=null
if(a==null)return j
s=a.length
r=s===4
q=j
p=j
o=j
if(r){if(0>=s)return A.a(a,0)
n=a[0]
if(1>=s)return A.a(a,1)
q=a[1]
if(2>=s)return A.a(a,2)
p=a[2]
if(3>=s)return A.a(a,3)
o=a[3]}else n=j
if(!r)throw A.e(A.R("Pattern matching error"))
s=b.$2(n,q)
if(typeof n!=="number")return n.P()
if(typeof p!=="number")return A.P(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.P()
if(typeof o!=="number")return A.P(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.F(B.b.ad(k,B.a1),B.b.ad(k,B.O))},
xt(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=t.b0,b=A.b([],c),a=t.J,a0=A.b([],a)
for(s=a1.length,r=0;r<a1.length;a1.length===s||(0,A.L)(a1),++r){q=a1[r]
if(!q.gbZ()&&!q.geX())a0.push(q)}p=new A.nK()
B.b.am(a0,new A.nF(p))
for(s=t.as,o=t.hw,n=t.g,m=0;m<a0.length;m=l){l=m+1
for(;;){k=a0.length
j=!1
if(l<k){if(!(l>=0))return A.a(a0,l)
k=p.$1(a0[l])
if(!(m>=0&&m<a0.length))return A.a(a0,m)
if(J.z(k,p.$1(a0[m]))){k=a0.length
if(!(l<k))return A.a(a0,l)
i=a0[l]
if(!(m<k))return A.a(a0,m)
if(i.e===a0[m].e){k=i.gbb()
if(!(m<a0.length))return A.a(a0,m)
j=a0[m].gbb()
i=a0.length
if(!(m<i))return A.a(a0,m)
h=a0[m]
if(!(l<i))return A.a(a0,l)
h=k-j<0.15*Math.min(h.f,a0[l].f)
k=h}else k=j}else k=j}else k=j
if(!k)break;++l}g=B.b.bI(a0,m,l)
B.b.am(g,new A.nG())
f=A.b([],c)
for(k=g.length,r=0;r<g.length;g.length===k||(0,A.L)(g),++r){q=g[r]
e=A.pW(new A.a_(f,s.a(new A.nH(q)),o),n)
if(e==null)B.b.p(f,A.b([q],a))
else J.b_(e,q)}B.b.I(b,f)}d=A.b([],a)
for(c=a1.length,r=0;r<a1.length;a1.length===c||(0,A.L)(a1),++r){q=a1[r]
if(!q.gbZ()&&!q.geX())continue
e=A.wo(b,q)
if(e!=null)J.b_(e,q)
else if(!q.gbZ()&&q.r!=null)B.b.p(d,q)}B.b.I(b,A.wc(d))
c=A.b([],t.gK)
for(a=b.length,r=0;r<b.length;b.length===a||(0,A.L)(b),++r){e=b[r]
J.pG(e,new A.nI())
c.push(new A.bY(e))}B.b.am(c,new A.nJ())
return c},
r6(a){return J.i_(a,new A.lw(),t.V).ad(0,B.O)},
wo(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=a.length,r=t.V,q=b.d,p=null,o=1/0,n=0;n<a.length;a.length===s||(0,A.L)(a),++n){m=a[n]
l=J.ab(m)
k=l.ga3(m)
if(Math.abs(k.d-q)>0.02)continue
j=b.gaL()
i=(j.a+j.b)/2
j=k.f
h=j*(b.gbZ()?0.7:0.4)
if(i<l.aR(m,new A.lU(),r).ad(0,B.a1)-h||i>A.r6(m)+h)continue
g=Math.abs(b.gbb()-k.gbb())
if(g<j*(b.gbZ()?0.15:0.9)&&g<o){o=g
p=m}}return p},
wc(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.b0)
for(s=a.length,r=t.J,q=t.g,p=0;p<a.length;a.length===s||(0,A.L)(a),++p){o=a[p]
n=A.pX(i,q)
m=!1
if(n!=null){l=J.ab(n)
if(Math.abs(l.gT(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gT(n).gbb()-o.gbb())<0.15*k){j=o.gaL()
k=Math.max(j.a,l.gT(n).gaL().a)-Math.min(j.b,l.gT(n).gaL().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.b_(n,o)
else B.b.p(i,A.b([o],r))}return i},
ft(a){var s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
ra(a){var s=!0
if(!(a>=1424&&a<=2303&&!A.vZ(a)))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
vZ(a){var s=!0
if(!(a>=48&&a<=57))if(!(a>=1632&&a<=1641))s=a>=1776&&a<=1785
return s},
rb(a){var s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.ft(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
qN(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.rr(o,b.geD())
s.toString
break A}s=a.c
r=a.d
r=new A.F(b.bR(s,r),b.bR(s,r))
s=r
break A}return s},
r0(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
w2(a){var s
A.k(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
xK(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.a,a3=A.q(a2,t.B)
B.b.am(a3,new A.of())
s=t.jN
r=A.b([],s)
for(q=a3.length,p=t.t,o=0;o<a3.length;a3.length===q||(0,A.L)(a3),++o){n=a3[o]
for(m=n.w,l=m.length,k=null,j=0;j<m.length;m.length===l||(0,A.L)(m),++j,k=i){i=m[j]
if(k!=null&&k.c===i.c&&k.d===i.d&&k.b===i.b-1)B.b.gT(r).ig(0,i,n)
else{h=A.qN(i,n)
g=i.b
B.b.p(r,new A.ag(i,h.a,h.b,g,g,i.f,A.b([A.r0(i.a)],p)))}}}a3=t.gx
q=t.ar
f=new A.a_(r,a3.a(new A.og()),q).gk(0)
e=new A.a_(r,a3.a(new A.oh()),q).gk(0)
d=e>f
s=A.b([],s)
for(a3=r.length,o=0;o<r.length;r.length===a3||(0,A.L)(r),++o){c=r[o]
if(B.b.ae(c.w,A.xx()))s.push(c)}a3=J.ab(a2)
if(a3.a4(a2,new A.oi())&&r.length===0||s.length<r.length*0.8)return new A.F("",d)
b=a3.aR(a2,new A.oj(),t.V).ad(0,B.O)
if(e===0){for(a=1;a<s.length;++a){a2=s[a]
a2.r=A.rc(s[a-1],a2,b,!1)}a0=s}else a0=A.vP(s,b,d)
a1=new A.bD("")
for(a2=a0.length,o=0,a3="";o<a0.length;a0.length===a2||(0,A.L)(a0),++o){c=a0[o]
if(c.r)a1.a=a3+" "
a3=A.d1(c.w,0,null)
a3=a1.a+=a3}a2=B.h.dF(a1.A(0))
a3=A.ak(" {2,}")
return new A.F(A.aZ(a2,a3," "),d)},
rc(a,b,c,d){var s,r,q
if(a.gdw()||b.gdw())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.d<b.d?new A.F(a,b):new A.F(b,a)
q=r.b
if(q.d!==r.a.e+1)return s>c*0.25
if(B.b.a4(A.b([a,b],t.jN),new A.lD())&&d)return s>c*0.2
return q.f&&s>c*0.05},
ry(a){var s
switch(a){case 40:s=41
break
case 41:s=40
break
case 91:s=93
break
case 93:s=91
break
case 123:s=125
break
case 125:s=123
break
case 171:s=187
break
case 187:s=171
break
default:s=a
break}return s},
vP(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.jN,d=A.b([],e)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r){q=a[r]
if(!A.ft(q.a.a))d.push(q)}s=A.b([],e)
for(p=a.length,r=0;r<a.length;a.length===p||(0,A.L)(a),++r){q=a[r]
if(A.ft(q.a.a))s.push(q)}p=t.ar
o=A.q(new A.a_(d,t.gx.a(new A.lH()),p),p.i("d.E"))
if(o.length===0)return a
B.b.am(s,new A.lI())
for(p=s.length,r=0;r<s.length;s.length===p||(0,A.L)(s),++r){n=s[r]
B.b.I(B.b.ad(o,new A.lJ(new A.lG(n),n)).w,n.w)}B.b.am(d,new A.lK())
s=A.b([],t.oa)
for(p=d.length,r=0;r<d.length;d.length===p||(0,A.L)(d),++r){m=d[r].a.a
if(A.ra(m))m=!0
else{l=!0
if(!A.rb(m))if(!(m>=48&&m<=57))if(!(m>=1632&&m<=1641))m=m>=1776&&m<=1785
else m=l
else m=l
else m=l
m=m?!1:null}s.push(m)}for(k=0;p=s.length,k<p;++k){if(!(k>=0))return A.a(s,k)
if(s[k]!=null)continue
j=k
for(;;){m=j<p
if(!(m&&s[j]==null))break;++j}i=k>0?s[k-1]:c
B.b.az(s,k,j,i==(m?s[j]:c)?i:c)
k=j-1}h=A.b([],t.iX)
for(k=0;k<d.length;++k){if(!(k<s.length))return A.a(s,k)
p=s[k]
p.toString
if(p){m=d[k].w
if(0>=m.length)return A.a(m,0)
B.b.m(m,0,A.ry(m[0]))}if(k>0){m=k-1
l=d.length
if(!(m<l))return A.a(d,m)
m=d[m]
if(!(k<l))return A.a(d,k)
g=A.rc(m,d[k],b,!0)}else g=!1
if(k!==0){m=s.length
if(!(k<m))return A.a(s,k)
l=s[k]
f=k-1
if(!(f>=0&&f<m))return A.a(s,f)
f=l!=s[f]
m=f}else m=!0
if(m){if(!(k<d.length))return A.a(d,k)
B.b.p(h,new A.fb(g,A.b([d[k]],e)))}else{m=d.length
if(p){l=k-1
if(!(l>=0&&l<m))return A.a(d,l)
l=d[l]
m=l}else{if(!(k<m))return A.a(d,k)
m=d[k]}m.r=g
if(p){p=B.b.gT(h)
if(!(k<d.length))return A.a(d,k)
B.b.dr(p.b,0,d[k])}else{p=B.b.gT(h)
if(!(k<d.length))return A.a(d,k)
B.b.p(p.b,d[k])}}}for(k=1;k<h.length;++k){d=B.b.ga3(h[c?k-1:k].b)
if(!(k<h.length))return A.a(h,k)
d.r=h[k].a}e=A.b([],e)
d=J.C(c?new A.bq(h,t.l_):h)
while(d.l())B.b.I(e,d.gn().b)
return e},
bO:function bO(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
a4:function a4(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.Q=_.z=$},
jf:function jf(){},
jg:function jg(){},
bY:function bY(a){this.a=a},
j7:function j7(a){this.a=a},
j8:function j8(a){this.a=a},
j9:function j9(){},
ja:function ja(){},
jb:function jb(){},
jc:function jc(){},
jd:function jd(){},
je:function je(){},
nK:function nK(){},
nF:function nF(a){this.a=a},
nG:function nG(){},
nH:function nH(a){this.a=a},
nI:function nI(){},
nJ:function nJ(){},
lw:function lw(){},
lU:function lU(){},
ag:function ag(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=!1
_.w=g},
of:function of(){},
og:function og(){},
oh:function oh(){},
oi:function oi(){},
oj:function oj(){},
lD:function lD(){},
lH:function lH(){},
lI:function lI(){},
lG:function lG(a){this.a=a},
lJ:function lJ(a,b){this.a=a
this.b=b},
lK:function lK(){},
t4(a,b,c){var s,r,q,p,o,n,m,l,k=A.b7(a),j=A.ap(t.S)
for(s=k.b,r=new A.S(s,s.r,s.e,A.h(s).i("S<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a0(p,n)
n.t()
n.t()
n.t()
m=n.U()}else m=null
if(q.b(m)&&B.dm.G(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.b7(b.$0())
return A.rz(k,l,new A.ob(k,j,c,l))},
xC(a,b){var s=A.b7(a),r=s.b
if(!new A.Y(r,A.h(r).i("Y<1>")).a4(0,new A.o9(s)))return a
return A.rz(s,A.b7(b.$0()),new A.oa())},
rz(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.E(d,c),a=A.ap(d)
for(s=a0.b,r=A.h(s),q=new A.S(s,s.r,s.e,r.i("S<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a0(m,j)
j.t()
j.t()
j.t()
i=j.U()}else i=null
if(n.u(k)){j=n.h(0,k)
j.toString
j=new A.a0(l,j)
j.t()
j.t()
j.t()
h=j.U()}else h=null
if(!o.b(i)||!J.z(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.rl(a0,i)
f=a2.$3(i,g,A.rl(a1,h))
if(A.dg(f)===A.dg(g))continue
j=A.h5(p,c)
j.I(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cp(f,a)}if(b.a===0)return m
d=A.E(d,t._)
e=new A.bI(d)
e.eB(0,a0,b)
for(c=r.i("Y<1>"),c=a.ck(A.cj(new A.Y(s,c),c.i("d.E"))),c=A.c3(c,c.r,A.h(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.u(p)){o=n.h(0,p)
o.toString
o=new A.a0(l,o)
o.t()
o.t()
o.t()
o=o.U()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.m(0,p,A.b([A.Z(l,o,m)],q))}}d=a0.d
d===$&&A.f()
return e.aH(d)},
rl(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.D){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.U()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.D){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.U()
m=r}else m=null}++l}return B.x},
wk(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.D)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.C(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.D){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a0(p,n)
n.t()
n.t()
n.t()
n=n.U()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
ob:function ob(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o9:function o9(a){this.a=a},
oa:function oa(){},
pm(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.ap(t.S),h=a.d
h===$&&A.f()
h=h.h(0,"Root")
if(h instanceof A.D)h=a.h(0,h.a)
h.toString
s=t.f
r=[s.a(h).h(0,"Pages")]
for(h=t.j,q=a.b,p=a.a;o=r.length,o!==0;){if(0>=o)return A.a(r,-1)
n=r.pop()
if(!(n instanceof A.D)||!i.p(0,n.a))continue
o=n.a
if(q.u(o)){m=q.h(0,o)
m.toString
m=new A.a0(p,m)
m.t()
m.t()
m.t()
l=m.U()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.D){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a0(p,m)
m.t()
m.t()
m.t()
m=m.U()
k=m}else k=null}if(h.b(k))B.b.I(r,J.tH(k))
else B.b.p(j,o)}return j},
rU(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.D){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.U()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.D){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.U()
m=r}else m=null}++l}return B.x},
q9(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.D)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.C(r),o=a.b,n=a.a;p.l();){m=p.gn()
if(m instanceof A.D){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a0(n,l)
l.t()
l.t()
l.t()
l=l.U()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.r(B.dP))}else{k=f.h(0,g)
if(k instanceof A.D){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.d3($.di())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.L)(q),++h){i.p(0,A.xN(a,q[h]))
i.hJ(10)}return new A.kh(a,A.rU(a,f),new A.ha(i.b5())).iq()},
cN:function cN(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
iO:function iO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kh:function kh(a,b,c){this.a=a
this.b=b
this.c=c},
ki:function ki(a){this.a=a},
kj:function kj(a){this.a=a},
qF(a){return new A.aw(a)},
up(a){return a===32||a===10||a===13||a===9||a===12||a===0},
uo(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.up(a)
break A}return s},
xN(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.e(B.dL)
s=new A.ok(a,g)
if(g.u("F"))throw A.e(B.dK)
r=s.$1("DecodeParms")
q=a.bv(b)
for(p=t.X,o=A.aP(s.$1("Filter"),0,p),n=J.C(o.a),m=o.b,o=new A.X(n,m,A.h(o).i("X<1>")),l=a.b,k=a.a;o.l();q=j){j=o.c
j=j>=0?new A.F(m+j,n.gn()):A.r(A.V())
i=j.b
h=A.pV(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.D){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a0(k,j)
j.t()
j.t()
j.t()
j=j.U()}else j=null}j=!B.dr.G(0,j)}else j=!1
if(j)throw A.e(B.dR)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.vQ(q)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.vH(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.vG(q)
break A}j=A.r(A.qF("It is packed with "+A.N(i)+"."))}}return q},
vQ(a){var s,r,q,p
try{s=B.be.hQ(a,134217728)
if(J.an(s)===0&&a.length>16)throw A.e(B.dM)
return s}catch(q){p=A.aU(q)
if(p instanceof A.aw)throw q
else{r=p
p=A.qF("It is damaged: "+A.N(r))
throw A.e(p)}}},
vH(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.ac(a),r=s.i("p(B.E)").a(new A.lC()),s=new A.d2(B.e.gq(a),r,s.i("d2<B.E>"));s.l();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.eN(A.eO(r),16)
n.push(r==null?A.r(B.dQ):r)}}if((n.length&1)===1)B.b.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.H(o))},
vG(a){var s,r,q,p=new A.d3($.di()),o=A.b([],t.t),n=new A.lB(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.bV)
else if(q<33||q>117)throw A.e(B.dI)
else{B.b.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.b5()},
aw:function aw(a){this.a=a},
cm:function cm(a,b){this.a=a
this.b=b},
aL:function aL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eu:function eu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ha:function ha(a){this.a=a
this.b=0
this.c=$},
ok:function ok(a,b){this.a=a
this.b=b},
lC:function lC(){},
lB:function lB(a,b){this.a=a
this.b=b},
xF(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.r(B.bq)
s=$.pw()
if(!s.b.test(c))A.r(B.bn)
if(B.a2.a7(c).length>127)A.r(B.bi)}q.a=null
q.b=-4
r=A.a8(A.aj(a,b),new A.od(q,c,b,a),t.nh)
if(r==null)throw A.e(B.D)
q=p?null:A.uv(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.k9(r,q,new A.cq(p),A.E(s,s),A.b([],t.eL)).iv()},
od:function od(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uW(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.b.I(n,p)}n.push(41)
return new Uint8Array(A.H(n))},
qM(){return A.r(B.bF)},
aW(){return A.r(B.D)},
k9:function k9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
kc:function kc(a,b){this.a=a
this.b=b},
kd:function kd(){},
ka:function ka(a){this.a=a},
kb:function kb(){},
ae(a,b,c,d){var s,r=a.cd(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.k(r)],t.a),t.n)}},
bR(a,b,c,d){return A.ae(a,b.length,new A.iR(a,b,c,d),d)},
iS(a,b,c,d){return A.bR(a,J.bj(B.a_.gE(new Int32Array(A.H(b)))),c,d)},
hc(a,b,c,d){return A.bR(a,J.bj(B.y.gE(new Float32Array(A.H(b)))),c,d)},
dB(a,b,c,d){var s=A.q(B.a2.a7(b),t.S)
s.push(0)
return A.bR(a,new Uint8Array(A.H(s)),c,d)},
oI(a,b,c,d){var s=A.q(new A.ay(b),t.S)
s.push(0)
return A.bR(a,J.bj(B.q.gE(new Uint16Array(A.H(s)))),c,d)},
bp(a,b,c){return B.y.br(J.tB(B.e.gE(new Uint8Array(A.H(a.ag(b,c*4))))))},
dA(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.ae(a,s,new A.iQ(b,s,a),t.N)},
hb:function hb(){},
iR:function iR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iQ:function iQ(a,b,c){this.a=a
this.b=b
this.c=c},
eW:function eW(a,b){this.a=a
this.b=b},
jo:function jo(a,b){this.a=a
this.b=b},
jn:function jn(a,b,c){this.a=a
this.b=b
this.c=c},
jm:function jm(a,b){this.a=a
this.b=b},
jl:function jl(a,b){this.a=a
this.b=b},
xy(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.e(B.bJ)
s=A.rJ(a,B.ag,88)
r=B.o.a7("q "+(B.c.aF(c,2)+" 0 0 "+B.c.aF(b,2)+" 0 0")+" cm /P Do Q")
q=new A.cq(A.b([],t.h))
p=A.b([],t.t)
o=new A.nT(q)
n=new A.nS(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.c.aF(c,2)+" "+B.c.aF(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gk(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.L)(p),++k)o.$1(B.h.dC(B.a.A(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.b5()},
rJ(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.e(B.af)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.a.a6(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.eo()
s.fk(e,B.e.gE(r),0,e,B.p,0,0,B.bO,b,e,0,3,e,e,B.p,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.iz(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.c8(B.aT,B.a5)
q.f=q.c8(B.aO,B.a5)
q.r=q.c8(B.aH,B.aK)
q.w=q.c8(B.aL,B.aP)
q.ha()
q.fb(a1)
return q.hX(s,a0)},
nT:function nT(a){this.a=a},
nS:function nS(a,b,c){this.a=a
this.b=b
this.c=c},
xG(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.cl.h(0,c)
h.toString
s=A.a8(A.aj(a,b),new A.oe(a),t.iR)
r=s.a
q=s.b
p=A.E(t.S,t.gk)
for(o=A.wB(a,r).gb3(),o=o.gq(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.uX(r,l)
i=j==null?null:A.wC(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.rv(r,p):A.wJ(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
rv(a,b){var s,r,q,p,o,n,m,l,k,j=A.E(t.S,t._),i=new A.bI(j)
for(s=a.b,r=new A.S(s,s.r,s.e,A.h(s).i("S<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.Z(q,l,k)],o))}else i.ba(0,n,m.a,m.b)}j=a.d
j===$&&A.f()
return i.aH(j)},
wJ(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.rv(c,B.cj)
s=A.a8(A.aj(a,b),new A.ml(a,a0),t.m5)
r=c.b
q=A.h(r)
p=new A.Y(r,q.i("Y<1>")).ad(0,B.a9)
o=A.b([],t.t)
for(n=s.b,m=new A.S(n,n.r,n.e,A.h(n).i("S<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a0(k,i)
i.t()
i.t()
i.t()
i=i.U()}else i=null
i=l.b(i)&&J.z(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.b.bh(o)
if(o.length!==a0.a)throw A.e(B.D)
n=t.S
h=A.h5(n,n)
A.uf(h,new A.Y(a0,A.h(a0).i("Y<1>")),o)
n=A.E(n,t._)
g=new A.bI(n)
for(q=new A.S(r,r.r,r.e,q.i("S<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a0(o,i)
i.t()
i.t()
i.t()
f=i.U()}else f=null
if(!A.pn(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.Z(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.hU(f,h)
g.ba(0,j,i,d?c.bv(j):null)}}h.a0(0,new A.mm(s,g,a0))
r=c.d
r===$&&A.f()
return g.aH(r)},
wB(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.E(a,t._),a1=new A.bI(a0),a2=A.ap(a),a3=b.a=1
for(s=a5.b,r=new A.S(s,s.r,s.e,A.h(s).i("S<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a0(q,j)
j.t()
j.t()
j.t()
i=j.U()}else i=null
if(n.b(i)&&J.z(i.h(0,"Subtype"),"/Image")){j=A.ai(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.N(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.ba(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.Z(q,j,h)],o))}for(k=A.p2(i),j=k.$ti,k=new A.de(k.a(),j.i("de<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.vE(a5,h))return B.ck
for(h=h.gb3(),h=h.gq(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.dp.G(0,f))a5.cp(e,a2)
if(f==="UserUnit"){g=b.a
d=A.iV(A.N(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.E(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.f()
A.a8(A.aj(a4,new A.bd(a1.aH(a),null)),new A.me(b,a4,new A.mf(a4,a2,c)),t.P)
return c},
vE(a,b){return!b.u("G")&&B.b.a4(A.b(["TR","TR2"],t.s),new A.lx(a,b))},
p2(a){return new A.ct(A.wm(a),t.n3)},
wm(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$p2(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaG()
r=6
return b.eA(o.cm(o,A.t0(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.eA(J.tG(s,A.t0(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
uX(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.kf(a5,a4)
r=new A.kg(s)
if(J.z(s.$1("ImageMask"),"true")||a4.u("Mask")||a4.u("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.u("Matte")||!J.z(r.$1("SMaskInData"),0))return a3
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
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.an(o)===2){f="/ICCBased"===(k?l:J.T(o,0))
if(f){g=J.T(o,1)
i=g instanceof A.D}}if(i){i=f?g:J.T(o,1)
e=a5.h(0,t.a4.a(i).a)
B:{d=p.b(e)
c=a3
p=!1
if(d){b=e.h(0,"N")
a=b==null
if(a){c=e.u("N")
i=c}else i=!0
if(i)p="1"===b}else{b=a3
a=!1}if(p){p=n
break B}p=!1
if(d){if(b==null)n=a?c:e.u("N")
else n=!0
if(n)p="3"===b}if(p){p=!1
break B}p=a3
break B}break A}p=a3
break A}a0=r.$1("Width")
a1=r.$1("Height")
if(p==null||a0<=0||a1<=0||a0*a1>6e7)return a3
a2=new A.ke(a5,a6,a4,a0,a1,p)
if(a2.d_("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.b.G(B.c0,r.$1("BitsPerComponent"))?a2:a3},
wC(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bv(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.ao(s*q)):s
n=p?Math.max(1,B.c.ao(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.vA(a,b,o,n)
if(m==null)return j
l=A.rJ(m,p?B.bS:B.ag,e)
k=!b.d_("/DCTDecode")&&!b.d_("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.fi(o,n,l)},
vA(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.r5(a,b.eF(!0),b.d,b.e)
if(!A.rj(s)){if(!A.wF(s))return null
return c===s.b&&d===s.c?s:A.wz(a,s,c,d)}}r=A.r5(a,b.eF(!1),c,d)
return A.rj(r)?r:null},
r5(a,b,c,d){return A.a8(A.aj(a,new A.bd(b,null)),new A.lq(a,c,d),t.C)},
wz(a,b,c,d){return A.a8(A.dy(a),new A.mc(a,b,c,d),t.C)},
r4(a,b,c,d){return A.pb(a,c,d,new A.ln(a,b,c,d),!1)},
rj(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
wF(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bT(0,null,B.a.cM(s.byteLength,q))*q
if(B.a.a8(p,4)!==0)A.r(A.aN("The number of bytes to view must be a multiple of 4",null))
o=J.ou(B.e.gE(s),s.byteOffset+0*q,B.a.a6(p,4))
n=new A.mi(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.t.aa(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.t.az(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.i(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.t.aa(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.i(m)
m[g]=255}return k!=null},
oe:function oe(a){this.a=a},
ml:function ml(a,b){this.a=a
this.b=b},
mk:function mk(a,b,c){this.a=a
this.b=b
this.c=c},
mj:function mj(a,b,c){this.a=a
this.b=b
this.c=c},
mm:function mm(a,b,c){this.a=a
this.b=b
this.c=c},
mf:function mf(a,b,c){this.a=a
this.b=b
this.c=c},
mg:function mg(a,b,c){this.a=a
this.b=b
this.c=c},
mh:function mh(a,b){this.a=a
this.b=b},
me:function me(a,b,c){this.a=a
this.b=b
this.c=c},
md:function md(a,b,c){this.a=a
this.b=b
this.c=c},
lx:function lx(a,b){this.a=a
this.b=b},
ke:function ke(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kf:function kf(a,b){this.a=a
this.b=b},
kg:function kg(a){this.a=a},
lq:function lq(a,b,c){this.a=a
this.b=b
this.c=c},
lp:function lp(a,b,c){this.a=a
this.b=b
this.c=c},
mc:function mc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mb:function mb(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ln:function ln(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mi:function mi(a){this.a=a},
uv(a,b,c){var s,r,q,p,o,n=A.hg(32),m=new A.iY(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.dZ(A.oy(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.a.B(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.b.I(e,new A.ay("Tadb"))
B.b.I(e,A.hg(4))
r=A.fr(k)
q=A.fr(j)
p=A.fr(h)
o=A.fr(g)
return new A.iX(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.fr(A.qy(f,new Uint8Array(16),e))+">>")},
qy(a,b,c){var s,r=A.q(b,t.S)
B.b.I(r,c)
s=new Uint8Array(A.H(r))
a.dl(s)
return B.e.cJ(s,16)},
qz(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.q(a,f)
B.b.I(e,b)
B.b.I(e,c)
s=new Uint8Array(A.H(B.au.a7(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.q(a,f)
B.b.I(p,s)
B.b.I(p,c)
o=A.oy(A.Z(s,0,16))
n=A.Z(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.b.I(m,p)
p=A.q(n,f)
B.b.I(p,m)
k=new Uint8Array(A.H(p))
new A.dZ(o).dl(k)
j=new Uint8Array(k.subarray(16,A.oY(16,null,k.length)))
p=A.ac(j)
o=new A.bW(j,0,16,p.i("bW<B.E>"))
o.dL(j,0,16,p.i("B.E"))
i=B.a.a8(o.ad(0,new A.iZ()),3)
o=[B.au,B.bf,B.bg]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.ei()
g=o.bH(h)
if(g.w)A.r(A.R("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.dO(j,0,p)
g.bc()
s=new Uint8Array(A.H(h.a.a))
if(q>=64){if(p===0)A.r(A.V())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.oY(0,32,s.length)))}},
hg(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.te().im(4294967296))
return J.bj(B.t.gE(new Uint32Array(A.H(r))))},
fr(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
iX:function iX(a,b){this.a=a
this.b=b},
iY:function iY(a){this.a=a},
iZ:function iZ(){},
b7(a){var s=t.S
s=new A.b6(a,A.E(s,s),A.E(s,s))
s.fl(a)
return s},
dg(a){var s,r,q,p
A:{if(a instanceof A.D){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gb3(),r=r.gq(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.N(p)+" "+A.dg(a))}s="<<"+B.b.ie(s)+">>"
break A}if(t.j.b(a)){s="["+J.i_(a,A.xE(),t.N).b4(0," ")+"]"
break A}s=A.N(a)
break A}return s},
pn(a,b){var s
A:{if(a instanceof A.D){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gaG()
s=s.a4(s,new A.nU(b))
break A}if(t.j.b(a)){s=J.px(a,new A.nV(b))
break A}s=!1
break A}return s},
hU(a,b){var s,r,q
A:{if(a instanceof A.D){s=a.a
r=b.h(0,s)
r=new A.D(r==null?s:r)
break A}if(t.f.b(a)){r=a.f0(0,new A.o8(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.C(a);q.l();)r.push(A.hU(q.gn(),b))
break A}r=a
break A}return r},
uY(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
D:function D(a){this.a=a},
b6:function b6(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
j0:function j0(){},
bI:function bI(a){this.a=a},
nU:function nU(a){this.a=a},
nV:function nV(a){this.a=a},
o8:function o8(a){this.a=a},
a0:function a0(a,b){this.a=a
this.b=b},
nM(){var s=0,r=A.wl(t.o),q,p,o
var $async$nM=A.wS(function(a,b){if(a===1)return A.vj(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.vi(A.t1(A.cv(o.pdfAppStartPdfium()),t.X),$async$nM)
case 2:q=t.S
q=new A.nN(new A.eW(A.cv(o.pdfAppPdfium),A.E(q,q)))
if(typeof q=="function")A.r(A.aN("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.vo,q)
p[$.hW()]=q
o.onmessage=p
o.postMessage(A.pi(A.ai(["isReady",!0],t.N,t.y)),A.b([],t.A))
return A.vk(null,r)}})
return A.vl($async$nM,r)},
nN:function nN(a){this.a=a},
t6(a){return v.mangledGlobalNames[a]},
xe(a){var s=A.rN(a.dD(a.gk(0)).f3(),1)
return s},
rN(a,b){var s=A.vd(a,b)
return s},
vd(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
for(s=d,r=0;s>0;){q=s<3800?s:3800
s-=q
p=r+q
o=p-8
for(;r<=o;f=g){if(!(r>=0&&r<d))return A.a(a,r)
f+=a[r]
n=r+1
if(!(n<d))return A.a(a,n)
m=f+a[n]
n=r+2
if(!(n<d))return A.a(a,n)
l=m+a[n]
n=r+3
if(!(n<d))return A.a(a,n)
k=l+a[n]
n=r+4
if(!(n<d))return A.a(a,n)
j=k+a[n]
n=r+5
if(!(n<d))return A.a(a,n)
i=j+a[n]
n=r+6
if(!(n<d))return A.a(a,n)
h=i+a[n]
n=r+7
if(!(n<d))return A.a(a,n)
g=h+a[n]
e=e+f+m+l+k+j+i+h+g
r+=8}for(;r<p;++r){if(!(r>=0&&r<d))return A.a(a,r)
f+=a[r]
e+=f}f=B.a.a8(f,65521)
e=B.a.a8(e,65521)}return(e<<16|f)>>>0},
xf(a,b){var s,r,q,p=a.length
if(p>=32)return A.vy(a,b)
b^=4294967295
for(s=p,r=0;s>=8;){q=r+1
if(!(r<p))return A.a(a,r)
b=B.w[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.w[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.w[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.w[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.w[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.w[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.w[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.w[(b^a[q])&255]^b>>>8
s-=8}if(s>0)do{q=r+1
if(!(r<p))return A.a(a,r)
b=B.w[(b^a[r])&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
vn(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
vy(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.rw
if(c7==null)c7=$.rw=A.vn(B.w)
s=c8.length
r=J.py(B.e.gE(c8),c8.byteOffset,s)
q=c9^4294967295
p=s-32
for(o=0;o<=p;){n=q^r.getUint32(o,!0)
m=r.getUint32(o+4,!0)
l=r.getUint32(o+8,!0)
k=r.getUint32(o+12,!0)
j=r.getUint32(o+16,!0)
i=r.getUint32(o+20,!0)
h=r.getUint32(o+24,!0)
g=r.getUint32(o+28,!0)
f=c7[7936+(n&255)]
e=c7[7680+(n>>>8&255)]
d=c7[7424+(n>>>16&255)]
c=7168+(n>>>24)
if(!(c<8192))return A.a(c7,c)
c=c7[c]
b=c7[6912+(m&255)]
a=c7[6656+(m>>>8&255)]
a0=c7[6400+(m>>>16&255)]
a1=6144+(m>>>24)
if(!(a1<8192))return A.a(c7,a1)
a1=c7[a1]
a2=c7[5888+(l&255)]
a3=c7[5632+(l>>>8&255)]
a4=c7[5376+(l>>>16&255)]
a5=5120+(l>>>24)
if(!(a5<8192))return A.a(c7,a5)
a5=c7[a5]
a6=c7[4864+(k&255)]
a7=c7[4608+(k>>>8&255)]
a8=c7[4352+(k>>>16&255)]
a9=4096+(k>>>24)
if(!(a9<8192))return A.a(c7,a9)
a9=c7[a9]
b0=c7[3840+(j&255)]
b1=c7[3584+(j>>>8&255)]
b2=c7[3328+(j>>>16&255)]
b3=3072+(j>>>24)
if(!(b3<8192))return A.a(c7,b3)
b3=c7[b3]
b4=c7[2816+(i&255)]
b5=c7[2560+(i>>>8&255)]
b6=c7[2304+(i>>>16&255)]
b7=2048+(i>>>24)
if(!(b7<8192))return A.a(c7,b7)
b7=c7[b7]
b8=c7[1792+(h&255)]
b9=c7[1536+(h>>>8&255)]
c0=c7[1280+(h>>>16&255)]
c1=1024+(h>>>24)
if(!(c1<8192))return A.a(c7,c1)
c1=c7[c1]
c2=c7[768+(g&255)]
c3=c7[512+(g>>>8&255)]
c4=c7[256+(g>>>16&255)]
c5=g>>>24
if(!(c5<8192))return A.a(c7,c5)
q=f^e^d^c^b^a^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c7[c5]
o+=32}for(;o<s;o=c6){c6=o+1
q=c7[(q^c8[o])&255]^q>>>8}return(q^4294967295)>>>0},
bv(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gM(),l=a.gS(),k=l==null?null:l.gM()
if(k==null)k=a.gM()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.ga1():a.h(0,0)
b.m(0,0,A.dS(!B.b1.G(0,k)?B.c.bd(r):r,k,m))}else if(n===2){r=s>2?a.ga1():a.h(0,0)
b.m(0,0,A.dS(!B.b1.G(0,k)?B.c.bd(r):r,k,m))
b.m(0,1,A.dS(s===2?a.h(0,1):a.gD(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.dS(a.h(0,q),k,m))
else if(s===2){p=A.dS(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.dS(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.dS(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bw(a,b,c,d){var s,r=null,q=a.gS(),p=q==null?r:q.gM()
if(p==null)p=a.gM()
if(c==null)c=a.gM()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.a2()
return q}switch(c.a){case 3:s=new A.eg(new Uint8Array(d))
return A.bv(a,s,0)
case 0:return A.bv(a,new A.eb(d,0),0)
case 1:return A.bv(a,new A.ed(d,0),0)
case 2:q=d<3?1:2
s=new A.ef(d,new Uint8Array(q))
return A.bv(a,s,0)
case 4:s=new A.ec(new Uint16Array(d))
return A.bv(a,s,0)
case 5:s=new A.ee(new Uint32Array(d))
return A.bv(a,s,0)
case 6:s=new A.ea(new Int8Array(d))
return A.bv(a,s,0)
case 7:s=new A.e8(new Int16Array(d))
return A.bv(a,s,0)
case 8:s=new A.e9(new Int32Array(d))
return A.bv(a,s,0)
case 9:s=new A.e5(new Uint16Array(d))
return A.bv(a,s,0)
case 10:s=new A.e6(new Float32Array(d))
return A.bv(a,s,0)
case 11:s=new A.e7(new Float64Array(d))
return A.bv(a,s,0)}},
ad(a){return a.gk(a)<3?a.gH():0.299*a.gH()+0.587*a.gO()+0.114*a.gN()},
cb(a){var s,r,q,p=$.pv()
p.$flags&2&&A.i(p)
p[0]=a
p=$.tw()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.at==null)A.aI()
r=s>>>23&511
p=$.pR.bO()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.u2(s)},
u2(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.bF(o+(B.a.Z(1,s-1)-1)+(B.a.aZ(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aI(){var s,r,q,p,o,n=$.at
if(n!=null)return n
s=new Uint32Array(65536)
$.at=J.tC(B.t.gE(s),0,null)
n=new Uint16Array(512)
$.pR.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.u3(r)
n=$.at
n.toString
return n},
u3(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
xD(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
try{s=null
switch(b4){case"inspect":s=A.xp(b3,A.bo(b5.h(0,b0)))
break
case"arrange":r=A.b([],t.gy)
n=b5.h(0,"sources")
n.toString
l=t.j
n=J.C(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.h(0,"bytes")
e.toString
J.b_(r,new A.bd(i.a(e),A.fm(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.C(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
a3=J.pA(l.a(i),j)
i=a3.a
g=J.G(i)
e=g.gk(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.r(A.R(b2))
J.b_(p,new A.dz(J.ox(q),J.ox(a4),J.ox(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.wU(b3,r,p,A.oW(n))
break
case"copyForPrinter":s=A.x2(b3,A.bo(b5.h(0,b0)))
break
case"pictureToPdf":r=A.oJ(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.am(p)
n=b5.h(0,"height")
n.toString
s=A.xy(r,A.am(n),p)
break
case"readFields":s=A.xA(b3,A.bo(b5.h(0,b0)))
break
case"fill":r=A.bo(b5.h(0,b0))
n=A.b([],t.fT)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.C(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.G(j)
g=i.gk(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.r(A.R(b2))
b.toString
J.b_(n,new A.en(A.aB(b),A.fm(a6),A.qZ(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.xb(b3,r,n,A.uD(p,l.a(j)))
break
case"readComments":s=A.xz(b3,A.bo(b5.h(0,b0)))
break
case"changeComments":r=A.bo(b5.h(0,b0))
l=A.b([],t.kG)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.C(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.b_(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dh(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.cj(J.pA(n.a(i),g),g)
s=A.wY(b3,r,l,j,p)
break
case"shrink":r=A.bo(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.xG(b3,r,A.aB(p))
break
case"crop":r=A.bo(b5.h(0,b0))
i=A.E(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.C(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.T(n.a(j),0)
j.toString
j=B.c.v(A.am(j))
g=A.b([],l)
e=J.T(h,1)
e.toString
e=J.C(n.a(e))
while(e.l()){f=e.gn()
c=f
c.toString
J.b_(g,A.am(c))}J.dX(i,j,g)}s=A.x4(b3,r,i)
break
case"readPageItems":r=A.bo(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.xB(b3,r,B.c.v(A.am(p)))
break
case"editPages":r=A.bo(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.C(t.j.a(p))
while(p.l()){d=p.gn()
J.b_(e,A.un(d))}s=A.x9(b3,r,e)
break
case"drawWithout":r=A.bo(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.v(A.am(p))
c=A.ap(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.C(l.a(n))
while(n.l()){b=n.gn()
j=b
j.toString
J.b_(c,B.c.v(A.am(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.C(l.a(n))
while(n.l()){a0=n.gn()
l=a0
l.toString
J.b_(a,A.am(l))}n=b5.h(0,"scale")
n.toString
n=A.x8(b3,r,p,c,a,A.am(n))
s=A.ai(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.bo(b5.h(0,b0))
p=A.fm(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.xF(b3,r,p,A.oW(n))
break
default:r=A.dl(b4,"method",a9)
s=A.r(r)}a1=s
s=A.ai(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aU(a8)
if(s instanceof A.I){a2=s
s=a2
return A.ai(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.oE.prototype={}
J.fX.prototype={
R(a,b){return a===b},
gF(a){return A.eM(a)},
A(a){return"Instance of '"+A.hf(a)+"'"},
gaf(a){return A.c6(A.p0(this))}}
J.fZ.prototype={
A(a){return String(a)},
gF(a){return a?519018:218159},
gaf(a){return A.c6(t.y)},
$ia1:1,
$ip:1}
J.ev.prototype={
R(a,b){return null==b},
A(a){return"null"},
gF(a){return 0},
$ia1:1,
$iaq:1}
J.ex.prototype={$iaa:1}
J.ch.prototype={
gF(a){return 0},
A(a){return String(a)}}
J.hd.prototype={}
J.c0.prototype={}
J.bN.prototype={
A(a){var s=a[$.ta()]
if(s==null)s=a[$.hW()]
if(s==null)return this.fh(a)
return"JavaScript function for "+J.c8(s)},
$ibK:1}
J.du.prototype={
gF(a){return 0},
A(a){return String(a)}}
J.dv.prototype={
gF(a){return 0},
A(a){return String(a)}}
J.A.prototype={
cj(a,b){return new A.bE(a,A.W(a).i("@<1>").K(b).i("bE<1,2>"))},
p(a,b){A.W(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
it(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.j_(b,null))
return a.splice(b,1)[0]},
dr(a,b,c){A.W(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.j_(b,null))
a.splice(b,0,c)},
bg(a,b,c){var s,r,q
A.W(a).i("d<1>").a(c)
a.$flags&2&&A.i(a,"setAll")
A.ux(b,0,a.length,"index")
for(s=J.C(c);s.l();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
iu(a,b){A.W(a).i("p(1)").a(b)
a.$flags&1&&A.i(a,16)
this.ho(a,b,!0)},
ho(a,b,c){var s,r,q,p,o
A.W(a).i("p(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.a3(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
bt(a,b){var s=A.W(a)
return new A.a_(a,s.i("p(1)").a(b),s.i("a_<1>"))},
cm(a,b,c){var s=A.W(a)
return new A.bH(a,s.K(c).i("d<1>(2)").a(b),s.i("@<1>").K(c).i("bH<1,2>"))},
I(a,b){var s
A.W(a).i("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.fq(a,b)
return}for(s=J.C(b);s.l();)a.push(s.gn())},
fq(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.a3(a))
for(r=0;r<s;++r)a.push(b[r])},
bz(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a0(a,b){var s,r
A.W(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.a3(a))}},
aR(a,b,c){var s=A.W(a)
return new A.az(a,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("az<1,2>"))},
b4(a,b){var s,r=A.ez(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.N(a[s]))
return r.join(b)},
ie(a){return this.b4(a,"")},
cB(a,b){return A.cp(a,0,A.hP(b,"count",t.S),A.W(a).c)},
aC(a,b){return A.cp(a,b,null,A.W(a).c)},
ad(a,b){var s,r,q
A.W(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.e(A.V())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.e(A.a3(a))}return r},
Y(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
bI(a,b,c){var s=a.length
if(b>s)throw A.e(A.ar(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.e(A.ar(c,b,s,"end",null))
if(b===c)return A.b([],A.W(a))
return A.b(a.slice(b,c),A.W(a))},
cJ(a,b){return this.bI(a,b,null)},
ga3(a){if(a.length>0)return a[0]
throw A.e(A.V())},
gT(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.V())},
gcH(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.V())
throw A.e(A.u4())},
aa(a,b,c,d,e){var s,r,q,p
A.W(a).i("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bT(b,c,a.length)
s=c-b
if(s===0)return
A.av(e,"skipCount")
r=A.h(d)
r=A.e2(J.dj(d.a,e),r.c,r.y[1])
r=A.q(r,A.h(r).i("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.pU())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
az(a,b,c,d){var s,r,q=A.W(a)
q.i("1?").a(d)
a.$flags&2&&A.i(a,"fillRange")
A.bT(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
a4(a,b){var s,r
A.W(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.a3(a))}return!1},
ae(a,b){var s,r
A.W(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.a3(a))}return!0},
gf1(a){return new A.bq(a,A.W(a).i("bq<1>"))},
am(a,b){var s,r,q,p,o,n=A.W(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.vW()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aJ()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.dR(b,2))
if(p>0)this.hp(a,p)},
bh(a){return this.am(a,null)},
hp(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bX(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.z(a[s],b))return s}return-1},
G(a,b){var s
for(s=0;s<a.length;++s)if(J.z(a[s],b))return!0
return!1},
gJ(a){return a.length===0},
A(a){return A.oD(a,"[","]")},
gq(a){return new J.cA(a,a.length,A.W(a).i("cA<1>"))},
gF(a){return A.eM(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.ar(b,0,null,"newLength",null))
if(b>a.length)A.W(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.e(A.hQ(a,b))
return a[b]},
m(a,b,c){A.W(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.hQ(a,b))
a[b]=c},
$iaC:1,
$ix:1,
$id:1,
$il:1}
J.fY.prototype={
iB(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.hf(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.iy.prototype={}
J.cA.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.L(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iu:1}
J.cH.prototype={
an(a,b){var s
A.am(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcv(b)
if(this.gcv(a)===s)return 0
if(this.gcv(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcv(a){return a===0?1/a<0:a<0},
v(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aG(""+a+".toInt()"))},
aM(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.aG(""+a+".ceil()"))},
bd(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.aG(""+a+".floor()"))},
ao(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aG(""+a+".round()"))},
V(a,b,c){if(this.an(b,c)>0)throw A.e(A.cx(b))
if(this.an(a,b)<0)return b
if(this.an(a,c)>0)return c
return a},
aF(a,b){var s
if(b>20)throw A.e(A.ar(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcv(a))return"-"+s
return s},
A(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gF(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a8(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
cM(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.es(a,b)},
a6(a,b){return(a|0)===a?a/b|0:this.es(a,b)},
es(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aG("Result of truncating division is "+A.N(s)+": "+A.N(a)+" ~/ "+b))},
Z(a,b){if(b<0)throw A.e(A.cx(b))
return b>31?0:a<<b>>>0},
bm(a,b){return b>31?0:a<<b>>>0},
bF(a,b){var s
if(b<0)throw A.e(A.cx(b))
if(a>0)s=this.bn(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
B(a,b){var s
if(a>0)s=this.bn(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aZ(a,b){if(0>b)throw A.e(A.cx(b))
return this.bn(a,b)},
bn(a,b){return b>31?0:a>>>b},
gaf(a){return A.c6(t.q)},
$ibm:1,
$im:1,
$it:1}
J.dt.prototype={
f9(a){return-a},
geN(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a6(q,4294967296)
s+=32}return s-Math.clz32(q)},
gaf(a){return A.c6(t.S)},
$ia1:1,
$ic:1}
J.ew.prototype={
gaf(a){return A.c6(t.V)},
$ia1:1}
J.cf.prototype={
eC(a,b){return new A.hG(b,a,0)},
eS(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.aK(a,r-s)},
fc(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cI){s=b.e
s=!(s==null?b.e=b.fG():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.fO(a,b)}},
fO(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.ot(b,a),s=s.gq(s),r=0,q=1;s.l();){p=s.gn()
o=p.gcI()
n=p.gcl()
q=n-o
if(q===0&&r===o)continue
B.b.p(m,this.bi(a,r,o))
r=n}if(r<a.length||q>0)B.b.p(m,this.aK(a,r))
return m},
dJ(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bi(a,b,c){return a.substring(b,A.bT(b,c,a.length))},
aK(a,b){return this.bi(a,b,null)},
dF(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.u8(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.u9(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
a9(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.bd)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
dC(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a9(c,s)+a},
ih(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
G(a,b){return A.xH(a,b,0)},
an(a,b){var s
A.aB(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
A(a){return a},
gF(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gaf(a){return A.c6(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.e(A.hQ(a,b))
return a[b]},
$iaC:1,
$ia1:1,
$ibm:1,
$iiP:1,
$io:1}
A.d3.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.G(b)
r=s.gk(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.e3(q)
if(t.p.b(b))B.e.al(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.i(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
hJ(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.e3(q)
r=s.b
q=s.a
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
e3(a){var s,r,q,p=a*2
if(p<1024)p=1024
else{s=p-1
s|=B.a.B(s,1)
s|=s>>>2
s|=s>>>4
s|=s>>>8
p=((s|s>>>16)>>>0)+1}r=new Uint8Array(p)
q=this.b
B.e.al(r,0,q.length,q)
this.b=r},
b5(){var s,r=this
if(r.a===0)return $.di()
s=J.bk(B.e.gE(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.di()
return s},
gk(a){return this.a},
$ioB:1}
A.cq.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.H(b))
B.b.p(this.b,s)
this.a=this.a+s.length},
b5(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.di()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.b.bz(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.L)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.al(q,p,m,n)}l.a=0
B.b.bz(s)
return q},
gk(a){return this.a},
$ioB:1}
A.cr.prototype={
gq(a){return new A.e3(J.C(this.gaP()),A.h(this).i("e3<1,2>"))},
gk(a){return J.an(this.gaP())},
gJ(a){return J.pF(this.gaP())},
aC(a,b){var s=A.h(this)
return A.e2(J.dj(this.gaP(),b),s.c,s.y[1])},
Y(a,b){return A.h(this).y[1].a(J.hZ(this.gaP(),b))},
ga3(a){return A.h(this).y[1].a(J.dY(this.gaP()))},
gT(a){return A.h(this).y[1].a(J.ow(this.gaP()))},
G(a,b){return J.pC(this.gaP(),b)},
A(a){return J.c8(this.gaP())}}
A.e3.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iu:1}
A.cB.prototype={
gaP(){return this.a}}
A.eZ.prototype={$ix:1}
A.eY.prototype={
h(a,b){return this.$ti.y[1].a(J.T(this.a,b))},
m(a,b,c){var s=this.$ti
J.dX(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.tJ(this.a,b)},
p(a,b){var s=this.$ti
J.b_(this.a,s.c.a(s.y[1].a(b)))},
am(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.jM(this,b)
J.pG(this.a,s)},
aa(a,b,c,d,e){var s=this.$ti
J.tK(this.a,b,c,A.e2(s.i("d<2>").a(d),s.y[1],s.c),e)},
al(a,b,c,d){return this.aa(0,b,c,d,0)},
$ix:1,
$il:1}
A.jM.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.bE.prototype={
cj(a,b){return new A.bE(this.a,this.$ti.i("@<1>").K(b).i("bE<1,2>"))},
gaP(){return this.a}}
A.by.prototype={
dh(a,b,c){return new A.by(this.a,this.$ti.i("@<1,2>").K(b).K(c).i("by<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
I(a,b){var s=this.$ti
this.a.I(0,new A.by(s.i("v<3,4>").a(b),s.i("by<3,4,1,2>")))},
a0(a,b){this.a.a0(0,new A.i7(this,this.$ti.i("~(3,4)").a(b)))},
ga5(){var s=this.$ti
return A.e2(this.a.ga5(),s.c,s.y[2])},
gaG(){var s=this.$ti
return A.e2(this.a.gaG(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gb3(){var s=this.a.gb3(),r=this.$ti.i("U<3,4>"),q=A.h(s)
return A.h6(s,q.K(r).i("1(d.E)").a(new A.i6(this)),q.i("d.E"),r)}}
A.i7.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.i6.prototype={
$1(a){var s=this.a.$ti
s.i("U<1,2>").a(a)
return new A.U(s.y[2].a(a.a),s.y[3].a(a.b),s.i("U<3,4>"))},
$S(){return this.a.$ti.i("U<3,4>(U<1,2>)")}}
A.cg.prototype={
A(a){return"LateInitializationError: "+this.a}}
A.ay.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.j1.prototype={}
A.x.prototype={}
A.a5.prototype={
gq(a){var s=this
return new A.bP(s,s.gk(s),A.h(s).i("bP<a5.E>"))},
gJ(a){return this.gk(this)===0},
ga3(a){if(this.gk(this)===0)throw A.e(A.V())
return this.Y(0,0)},
gT(a){var s=this
if(s.gk(s)===0)throw A.e(A.V())
return s.Y(0,s.gk(s)-1)},
G(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.z(r.Y(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.a3(r))}return!1},
ae(a,b){var s,r,q=this
A.h(q).i("p(a5.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.Y(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.a3(q))}return!0},
a4(a,b){var s,r,q=this
A.h(q).i("p(a5.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.Y(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.a3(q))}return!1},
b4(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.N(p.Y(0,0))
if(o!==p.gk(p))throw A.e(A.a3(p))
for(r=s,q=1;q<o;++q){r=r+b+A.N(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.a3(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.N(p.Y(0,q))
if(o!==p.gk(p))throw A.e(A.a3(p))}return r.charCodeAt(0)==0?r:r}},
bt(a,b){return this.fg(0,A.h(this).i("p(a5.E)").a(b))},
aR(a,b,c){var s=A.h(this)
return new A.az(this,s.K(c).i("1(a5.E)").a(b),s.i("@<a5.E>").K(c).i("az<1,2>"))},
ad(a,b){var s,r,q,p=this
A.h(p).i("a5.E(a5.E,a5.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.V())
r=p.Y(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.Y(0,q))
if(s!==p.gk(p))throw A.e(A.a3(p))}return r},
aC(a,b){return A.cp(this,b,null,A.h(this).i("a5.E"))},
aU(a,b){var s=A.q(this,A.h(this).i("a5.E"))
return s},
br(a){return this.aU(0,!0)}}
A.bW.prototype={
dL(a,b,c,d){var s,r=this.b
A.av(r,"start")
s=this.c
if(s!=null){A.av(s,"end")
if(r>s)throw A.e(A.ar(r,0,s,"start",null))}},
gfT(){var s=J.an(this.a),r=this.c
if(r==null||r>s)return s
return r},
ghz(){var s=J.an(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.an(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
Y(a,b){var s=this,r=s.ghz()+b
if(b<0||r>=s.gfT())throw A.e(A.fT(b,s.gk(0),s,null,"index"))
return J.hZ(s.a,r)},
aC(a,b){var s,r,q=this
A.av(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bG(q.$ti.i("bG<1>"))
return A.cp(q.a,s,r,q.$ti.c)},
cB(a,b){var s,r,q,p=this
A.av(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.cp(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.cp(p.a,r,q,p.$ti.c)}},
aU(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.G(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.ix(0,n):J.pY(0,n)}r=A.ez(s,m.Y(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.b.m(r,q,m.Y(n,o+q))
if(m.gk(n)<l)throw A.e(A.a3(p))}return r},
br(a){return this.aU(0,!0)}}
A.bP.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.G(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.a3(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.Y(q,s);++r.c
return!0},
$iu:1}
A.bQ.prototype={
gq(a){var s=this.a
return new A.cK(s.gq(s),this.b,A.h(this).i("cK<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
ga3(a){var s=this.a
return this.b.$1(s.ga3(s))},
gT(a){var s=this.a
return this.b.$1(s.gT(s))},
Y(a,b){var s=this.a
return this.b.$1(s.Y(s,b))}}
A.cC.prototype={$ix:1}
A.cK.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iu:1}
A.az.prototype={
gk(a){return J.an(this.a)},
Y(a,b){return this.b.$1(J.hZ(this.a,b))}}
A.a_.prototype={
gq(a){return new A.c1(J.C(this.a),this.b,this.$ti.i("c1<1>"))},
aR(a,b,c){var s=this.$ti
return new A.bQ(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("bQ<1,2>"))}}
A.c1.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iu:1}
A.bH.prototype={
gq(a){return new A.em(J.C(this.a),this.b,B.ar,this.$ti.i("em<1,2>"))}}
A.em.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.C(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iu:1}
A.eU.prototype={
gq(a){return new A.d2(J.C(this.a),this.b,this.$ti.i("d2<1>"))}}
A.d2.prototype={
l(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.l()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iu:1}
A.bV.prototype={
aC(a,b){A.e_(b,"count",t.S)
A.av(b,"count")
return new A.bV(this.a,this.b+b,A.h(this).i("bV<1>"))},
gq(a){var s=this.a
return new A.eR(s.gq(s),this.b,A.h(this).i("eR<1>"))}}
A.dr.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
aC(a,b){A.e_(b,"count",t.S)
A.av(b,"count")
return new A.dr(this.a,this.b+b,this.$ti)},
$ix:1}
A.eR.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iu:1}
A.bG.prototype={
gq(a){return B.ar},
gJ(a){return!0},
gk(a){return 0},
ga3(a){throw A.e(A.V())},
gT(a){throw A.e(A.V())},
Y(a,b){throw A.e(A.ar(b,0,0,"index",null))},
G(a,b){return!1},
ae(a,b){this.$ti.i("p(1)").a(b)
return!0},
a4(a,b){this.$ti.i("p(1)").a(b)
return!1},
bt(a,b){this.$ti.i("p(1)").a(b)
return this},
aR(a,b,c){this.$ti.K(c).i("1(2)").a(b)
return new A.bG(c.i("bG<0>"))},
aC(a,b){A.av(b,"count")
return this},
aU(a,b){var s=J.ix(0,this.$ti.c)
return s},
br(a){return this.aU(0,!0)}}
A.ej.prototype={
l(){return!1},
gn(){throw A.e(A.V())},
$iu:1}
A.cF.prototype={
gk(a){return J.an(this.a)},
gJ(a){return J.pF(this.a)},
ga3(a){return new A.F(this.b,J.dY(this.a))},
Y(a,b){return new A.F(b+this.b,J.hZ(this.a,b))},
G(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.df(s)){A.k(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.bw()
n=J.dj(this.a,p-this.b)
q=n.gq(n)
return q.l()&&J.z(q.gn(),o)}return!1},
aC(a,b){A.e_(b,"count",t.S)
A.av(b,"count")
return new A.cF(J.dj(this.a,b),b+this.b,A.h(this).i("cF<1>"))},
gq(a){return new A.X(J.C(this.a),this.b,A.h(this).i("X<1>"))}}
A.dq.prototype={
gT(a){var s,r=this.a,q=J.G(r),p=q.gk(r)
if(p<=0)throw A.e(A.V())
s=q.gT(r)
if(p!==q.gk(r))throw A.e(A.a3(this))
return new A.F(p-1+this.b,s)},
G(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.df(s)){A.k(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.bw()
q=o-this.b
m=this.a
p=J.G(m)
return q<p.gk(m)&&J.z(p.Y(m,q),n)}return!1},
aC(a,b){A.e_(b,"count",t.S)
A.av(b,"count")
return new A.dq(J.dj(this.a,b),this.b+b,this.$ti)},
$ix:1}
A.X.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.F(this.b+s,this.a.gn()):A.r(A.V())},
$iu:1}
A.a9.prototype={
sk(a,b){throw A.e(A.aG("Cannot change the length of a fixed-length list"))},
p(a,b){A.ac(a).i("a9.E").a(b)
throw A.e(A.aG("Cannot add to a fixed-length list"))}}
A.bs.prototype={
m(a,b,c){A.h(this).i("bs.E").a(c)
throw A.e(A.aG("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.e(A.aG("Cannot change the length of an unmodifiable list"))},
p(a,b){A.h(this).i("bs.E").a(b)
throw A.e(A.aG("Cannot add to an unmodifiable list"))},
am(a,b){A.h(this).i("c(bs.E,bs.E)?").a(b)
throw A.e(A.aG("Cannot modify an unmodifiable list"))},
aa(a,b,c,d,e){A.h(this).i("d<bs.E>").a(d)
throw A.e(A.aG("Cannot modify an unmodifiable list"))},
al(a,b,c,d){return this.aa(0,b,c,d,0)}}
A.dE.prototype={}
A.bq.prototype={
gk(a){return J.an(this.a)},
Y(a,b){var s=this.a,r=J.G(s)
return r.Y(s,r.gk(s)-1-b)}}
A.fk.prototype={}
A.F.prototype={$r:"+(1,2)",$s:1}
A.d9.prototype={$r:"+bounds,type(1,2)",$s:2}
A.f8.prototype={$r:"+box,id(1,2)",$s:3}
A.f9.prototype={$r:"+bytes,dictionary(1,2)",$s:4}
A.fa.prototype={$r:"+dictionary,jpeg(1,2)",$s:5}
A.da.prototype={$r:"+dots,jpeg(1,2)",$s:6}
A.dJ.prototype={$r:"+height,width(1,2)",$s:7}
A.fb.prototype={$r:"+isAfterGap,places(1,2)",$s:8}
A.db.prototype={$r:"+isDownward,scale(1,2)",$s:9}
A.fc.prototype={$r:"+picture,rect(1,2)",$s:10}
A.dc.prototype={$r:"+(1,2,3)",$s:11}
A.dK.prototype={$r:"+bytes,filter,number(1,2,3)",$s:12}
A.dd.prototype={$r:"+end,start,text(1,2,3)",$s:13}
A.dL.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:14}
A.dn.prototype={
dh(a,b,c){var s=A.h(this)
return A.q5(this,s.c,s.y[1],b,c)},
gJ(a){return this.gk(this)===0},
A(a){return A.oH(this)},
m(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.pN()},
I(a,b){A.h(this).i("v<1,2>").a(b)
A.pN()},
gb3(){return new A.ct(this.hZ(),A.h(this).i("ct<U<1,2>>"))},
hZ(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gb3(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga5(),o=o.gq(o),n=A.h(s),m=n.y[1],n=n.i("U<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.U(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
f0(a,b,c,d){var s=A.E(c,d)
this.a0(0,new A.id(this,A.h(this).K(c).K(d).i("U<1,2>(3,4)").a(b),s))
return s},
$iv:1}
A.id.prototype={
$2(a,b){var s=A.h(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.h(this.a).i("~(1,2)")}}
A.aH.prototype={
gk(a){return this.b.length},
ge7(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
a0(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.ge7()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga5(){return new A.d6(this.ge7(),this.$ti.i("d6<1>"))},
gaG(){return new A.d6(this.b,this.$ti.i("d6<2>"))}}
A.d6.prototype={
gk(a){return this.a.length},
gJ(a){return 0===this.a.length},
gq(a){var s=this.a
return new A.c2(s,s.length,this.$ti.i("c2<1>"))}}
A.c2.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iu:1}
A.bA.prototype={
b8(){var s=this,r=s.$map
if(r==null){r=new A.cJ(s.$ti.i("cJ<1,2>"))
A.rL(s.a,r)
s.$map=r}return r},
u(a){return this.b8().u(a)},
h(a,b){return this.b8().h(0,b)},
a0(a,b){this.$ti.i("~(1,2)").a(b)
this.b8().a0(0,b)},
ga5(){var s=this.b8()
return new A.Y(s,A.h(s).i("Y<1>"))},
gaG(){var s=this.b8()
return new A.au(s,A.h(s).i("au<2>"))},
gk(a){return this.b8().a}}
A.dp.prototype={
p(a,b){A.h(this).c.a(b)
A.tW()}}
A.aV.prototype={
gk(a){return this.b},
gJ(a){return this.b===0},
gc_(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.c2(s,s.length,r.$ti.i("c2<1>"))},
G(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bb.prototype={
gk(a){return this.a.length},
gJ(a){return this.a.length===0},
gc_(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.c2(s,s.length,this.$ti.i("c2<1>"))},
b8(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cJ(o.$ti.i("cJ<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
G(a,b){return this.b8().u(b)}}
A.fW.prototype={
R(a,b){if(b==null)return!1
return b instanceof A.bM&&this.a.R(0,b.a)&&A.pf(this)===A.pf(b)},
gF(a){return A.iI(this.a,A.pf(this),B.C,B.C)},
A(a){var s=B.b.b4([A.c6(this.$ti.c)],", ")
return this.a.A(0)+" with "+("<"+s+">")}}
A.bM.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.xr(A.mH(this.a),this.$ti)}}
A.iU.prototype={
$0(){return B.c.bd(1000*this.a.now())},
$S:11}
A.eQ.prototype={}
A.jh.prototype={
aS(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.eL.prototype={
A(a){return"Null check operator used on a null value"}}
A.h0.prototype={
A(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.hp.prototype={
A(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.iH.prototype={
A(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.el.prototype={}
A.fe.prototype={
A(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ico:1}
A.aO.prototype={
A(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.t7(r==null?"unknown":r)+"'"},
$ibK:1,
giD(){return this},
$C:"$1",
$R:1,
$D:null}
A.fz.prototype={$C:"$0",$R:0}
A.fA.prototype={$C:"$2",$R:2}
A.hn.prototype={}
A.hm.prototype={
A(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.t7(s)+"'"}}
A.dm.prototype={
R(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dm))return!1
return this.$_target===b.$_target&&this.a===b.a},
gF(a){return(A.hT(this.a)^A.eM(this.$_target))>>>0},
A(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.hf(this.a)+"'")}}
A.hi.prototype={
A(a){return"RuntimeError: "+this.a}}
A.bc.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga5(){return new A.Y(this,A.h(this).i("Y<1>"))},
gaG(){return new A.au(this,A.h(this).i("au<2>"))},
gb3(){return new A.aD(this,A.h(this).i("aD<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.i8(a)},
i8(a){var s=this.d
if(s==null)return!1
return this.bY(this.dN(s,a),a)>=0},
I(a,b){A.h(this).i("v<1,2>").a(b).a0(0,new A.iA(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.i9(b)},
i9(a){var s,r,q=this.d
if(q==null)return null
s=this.dN(q,a)
r=this.bY(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.h(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.dM(s==null?q.b=q.d0():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.dM(r==null?q.c=q.d0():r,b,c)}else q.ib(b,c)},
ib(a,b){var s,r,q,p,o=this,n=A.h(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.d0()
r=o.cu(a)
q=s[r]
if(q==null)s[r]=[o.d1(a,b)]
else{p=o.bY(q,a)
if(p>=0)q[p].b=b
else q.push(o.d1(a,b))}},
aT(a,b){var s=this
if(typeof b=="string")return s.ej(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.ej(s.c,b)
else return s.ia(b)},
ia(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cu(a)
r=n[s]
q=o.bY(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.ex(p)
if(r.length===0)delete n[s]
return p.b},
a0(a,b){var s,r,q=this
A.h(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.a3(q))
s=s.c}},
dM(a,b,c){var s,r=A.h(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.d1(b,c)
else s.b=c},
ej(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.ex(s)
delete a[b]
return s.b},
eb(){this.r=this.r+1&1073741823},
d1(a,b){var s=this,r=A.h(s),q=new A.iC(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.eb()
return q},
ex(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.eb()},
cu(a){return J.b0(a)&1073741823},
dN(a,b){return a[this.cu(b)]},
bY(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.z(a[r].a,b))return r
return-1},
A(a){return A.oH(this)},
d0(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ioG:1}
A.iA.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.h(this.a).i("~(1,2)")}}
A.iC.prototype={}
A.Y.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.S(s,s.r,s.e,this.$ti.i("S<1>"))},
G(a,b){return this.a.u(b)},
a0(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.e(A.a3(s))
r=r.c}}}
A.S.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a3(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iu:1}
A.au.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aE(s,s.r,s.e,this.$ti.i("aE<1>"))},
a0(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.e(A.a3(s))
r=r.c}}}
A.aE.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a3(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iu:1}
A.aD.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.ey(s,s.r,s.e,this.$ti.i("ey<1,2>"))}}
A.ey.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a3(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.U(s.a,s.b,r.$ti.i("U<1,2>"))
r.c=s.c
return!0}},
$iu:1}
A.cJ.prototype={
cu(a){return A.x0(a)&1073741823},
bY(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.z(a[r].a,b))return r
return-1}}
A.nt.prototype={
$1(a){return this.a(a)},
$S:99}
A.nu.prototype={
$2(a,b){return this.a(a,b)},
$S:125}
A.nv.prototype={
$1(a){return this.a(A.aB(a))},
$S:124}
A.al.prototype={
A(a){return this.ev(!1)},
ev(a){var s,r,q,p,o,n=this.fZ(),m=this.cY(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.qu(o):l+A.N(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fZ(){var s,r=this.$s
while($.kk.length<=r)B.b.p($.kk,null)
s=$.kk[r]
if(s==null){s=this.fF()
B.b.m($.kk,r,s)}return s},
fF(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.iw(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.m(j,q,r[s])}}j=A.ud(j,!1,k)
j.$flags=3
return j}}
A.aR.prototype={
cY(){return[this.a,this.b]},
R(a,b){if(b==null)return!1
return b instanceof A.aR&&this.$s===b.$s&&J.z(this.a,b.a)&&J.z(this.b,b.b)},
gF(a){return A.iI(this.$s,this.a,this.b,B.C)}}
A.c4.prototype={
cY(){return[this.a,this.b,this.c]},
R(a,b){var s=this
if(b==null)return!1
return b instanceof A.c4&&s.$s===b.$s&&J.z(s.a,b.a)&&J.z(s.b,b.b)&&J.z(s.c,b.c)},
gF(a){var s=this
return A.iI(s.$s,s.a,s.b,s.c)}}
A.cI.prototype={
A(a){return"RegExp/"+this.a+"/"+this.b.flags},
gec(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.q_(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
fG(){var s,r=this.a
if(!B.h.G(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
dn(a){var s=this.b.exec(a)
if(s==null)return null
return new A.f3(s)},
eC(a,b){return new A.hr(this,b,0)},
fW(a,b){var s,r=this.gec()
if(r==null)r=A.fl(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.f3(s)},
$iiP:1,
$iuy:1}
A.f3.prototype={
gcI(){return this.b.index},
gcl(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$idw:1,
$ieP:1}
A.hr.prototype={
gq(a){return new A.hs(this.a,this.b,this.c)}}
A.hs.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.fW(l,s)
if(p!=null){m.d=p
o=p.gcl()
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
$iu:1}
A.eT.prototype={
gcl(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.e(A.j_(b,null))
return this.c},
$idw:1,
gcI(){return this.a}}
A.hG.prototype={
gq(a){return new A.hH(this.a,this.b,this.c)},
ga3(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.eT(r,s)
throw A.e(A.V())}}
A.hH.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.eT(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iu:1}
A.jN.prototype={
bO(){var s=this.b
if(s===this)throw A.e(A.iB(""))
return s}}
A.ck.prototype={
gaf(a){return B.dv},
ci(a,b,c){A.bu(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
eK(a){return this.ci(a,0,null)},
eI(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a6(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cg(a,b,c){A.bu(a,b,c)
if(c==null)c=B.a.a6(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
eJ(a){return this.cg(a,0,null)},
cf(a,b,c){A.bu(a,b,c)
c=B.a.a6(a.byteLength-b,4)
return new Float32Array(a,b,c)},
eG(a){return this.cf(a,0,null)},
hK(a,b,c){A.bu(a,b,c)
c=B.a.a6(a.byteLength-b,8)
return new Float64Array(a,b,c)},
eH(a){return this.hK(a,0,null)},
ce(a,b,c){A.bu(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
eE(a){return this.ce(a,0,null)},
$ia1:1,
$ick:1,
$ie0:1}
A.dx.prototype={$idx:1}
A.eG.prototype={
gE(a){if(((a.$flags|0)&2)!==0)return new A.hM(a.buffer)
else return a.buffer},
hb(a,b,c,d){var s=A.ar(b,0,c,d,null)
throw A.e(s)},
dU(a,b,c,d){if(b>>>0!==b||b>c)this.hb(a,b,c,d)}}
A.hM.prototype={
ci(a,b,c){var s=A.q7(this.a,b,c)
s.$flags=3
return s},
eK(a){return this.ci(0,0,null)},
eI(a,b,c){var s=A.uk(this.a,b,c)
s.$flags=3
return s},
cg(a,b,c){var s=A.ul(this.a,b,c)
s.$flags=3
return s},
eJ(a){return this.cg(0,0,null)},
cf(a,b,c){var s=A.ui(this.a,b,c)
s.$flags=3
return s},
eG(a){return this.cf(0,0,null)},
eH(a){var s=A.uj(this.a,0,null)
s.$flags=3
return s},
ce(a,b,c){var s=A.ug(this.a,b,c)
s.$flags=3
return s},
eE(a){return this.ce(0,0,null)},
$ie0:1}
A.eA.prototype={
gaf(a){return B.dw},
$ia1:1,
$ioA:1}
A.aF.prototype={
gk(a){return a.length},
en(a,b,c,d,e){var s,r,q=a.length
this.dU(a,b,q,"start")
this.dU(a,c,q,"end")
if(b>c)throw A.e(A.ar(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.aN(e,null))
r=d.length
if(r-e<s)throw A.e(A.R("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaC:1,
$ib3:1}
A.cl.prototype={
h(a,b){A.c5(b,a,a.length)
return a[b]},
m(a,b,c){A.a7(c)
a.$flags&2&&A.i(a)
A.c5(b,a,a.length)
a[b]=c},
aa(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.i(a,5)
if(t.dQ.b(d)){this.en(a,b,c,d,e)
return}this.dK(a,b,c,d,e)},
al(a,b,c,d){return this.aa(a,b,c,d,0)},
$ix:1,
$id:1,
$il:1}
A.b4.prototype={
m(a,b,c){A.k(c)
a.$flags&2&&A.i(a)
A.c5(b,a,a.length)
a[b]=c},
aa(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.aj.b(d)){this.en(a,b,c,d,e)
return}this.dK(a,b,c,d,e)},
al(a,b,c,d){return this.aa(a,b,c,d,0)},
$ix:1,
$id:1,
$il:1}
A.eB.prototype={
gaf(a){return B.dx},
$ia1:1,
$iij:1}
A.eC.prototype={
gaf(a){return B.dy},
$ia1:1,
$iik:1}
A.eD.prototype={
gaf(a){return B.dz},
h(a,b){A.c5(b,a,a.length)
return a[b]},
$ia1:1,
$iit:1}
A.eE.prototype={
gaf(a){return B.dA},
h(a,b){A.c5(b,a,a.length)
return a[b]},
$ia1:1,
$iiu:1}
A.eF.prototype={
gaf(a){return B.dB},
h(a,b){A.c5(b,a,a.length)
return a[b]},
$ia1:1,
$iiv:1}
A.eH.prototype={
gaf(a){return B.dD},
h(a,b){A.c5(b,a,a.length)
return a[b]},
$ia1:1,
$ijj:1}
A.eI.prototype={
gaf(a){return B.dE},
h(a,b){A.c5(b,a,a.length)
return a[b]},
$ia1:1,
$idD:1}
A.eJ.prototype={
gaf(a){return B.dF},
gk(a){return a.length},
h(a,b){A.c5(b,a,a.length)
return a[b]},
$ia1:1,
$ijk:1}
A.cL.prototype={
gaf(a){return B.dG},
gk(a){return a.length},
h(a,b){A.c5(b,a,a.length)
return a[b]},
bI(a,b,c){return new Uint8Array(a.subarray(b,A.oY(b,c,a.length)))},
cJ(a,b){return this.bI(a,b,null)},
$ia1:1,
$icL:1,
$iQ:1}
A.f4.prototype={}
A.f5.prototype={}
A.f6.prototype={}
A.f7.prototype={}
A.br.prototype={
i(a){return A.fi(v.typeUniverse,this,a)},
K(a){return A.qV(v.typeUniverse,this,a)}}
A.hx.prototype={}
A.hJ.prototype={
A(a){return A.aS(this.a,null)}}
A.hw.prototype={
A(a){return this.a}}
A.dM.prototype={$ibZ:1}
A.jJ.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:29}
A.jI.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:120}
A.jK.prototype={
$0(){this.a.$0()},
$S:36}
A.jL.prototype={
$0(){this.a.$0()},
$S:36}
A.ko.prototype={
fo(a,b){if(self.setTimeout!=null)self.setTimeout(A.dR(new A.kp(this,b),0),a)
else throw A.e(A.aG("`setTimeout()` not found."))}}
A.kp.prototype={
$0(){this.b.$0()},
$S:4}
A.ht.prototype={
di(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.dR(a)
else{s=r.a
if(q.i("cD<1>").b(a))s.dT(a)
else s.dV(a)}},
dj(a,b){var s
if(b==null)b=A.i5(a)
s=this.a
if(this.b)s.cR(new A.b9(a,b))
else s.cO(new A.b9(a,b))}}
A.kX.prototype={
$1(a){return this.a.$2(0,a)},
$S:20}
A.kY.prototype={
$2(a,b){this.a.$2(1,new A.el(a,t.l.a(b)))},
$S:96}
A.mA.prototype={
$2(a,b){this.a(A.k(a),b)},
$S:88}
A.de.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
hq(a,b){var s,r,q
a=A.k(a)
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
o.d=null}q=o.hq(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.qP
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
o.a=A.qP
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.R("sync*"))}return!1},
eA(a){var s,r,q=this
if(a instanceof A.ct){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.p(r,q.a)
q.a=s
return 2}else{q.d=J.C(a)
return 2}},
$iu:1}
A.ct.prototype={
gq(a){return new A.de(this.a(),this.$ti.i("de<1>"))}}
A.b9.prototype={
A(a){return A.N(this.a)},
$ia6:1,
gbG(){return this.b}}
A.hv.prototype={
dj(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.R("Future already completed"))
s.cO(A.vV(a,b))},
eQ(a){return this.dj(a,null)}}
A.eX.prototype={
di(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.R("Future already completed"))
s.dR(r.i("1/").a(a))}}
A.d4.prototype={
il(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dc(s,t.iW.a(this.d),a.a,t.y,t.K)},
i5(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.hr(l,q,m,a.b,o,n,t.l)
else p=l.dc(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aU(s))){if((r.c&1)!==0)throw A.e(A.aN("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aN("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ax.prototype={
f2(a,b,c){var s,r,q,p=this.$ti
p.K(c).i("1/(2)").a(a)
s=$.af
if(s===B.Q){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.e(A.dl(b,"onError",u.c))}else{r=p.c
a=s.ei(s,c.i("@<0/>").K(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.wu(b,s)}q=new A.ax(s,c.i("ax<0>"))
r=b==null?1:3
this.cN(new A.d4(q,r,a,b,p.i("@<1>").K(c).i("d4<1,2>")))
return q},
eu(a,b,c){var s,r=this.$ti
r.K(c).i("1/(2)").a(a)
s=new A.ax($.af,c.i("ax<0>"))
this.cN(new A.d4(s,19,a,b,r.i("@<1>").K(c).i("d4<1,2>")))
return s},
hw(a){this.a=this.a&1|16
this.c=a},
c7(a){this.a=a.a&30|this.a&1
this.c=a.c},
cN(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.cN(a)
return}r.c7(s)}q=r.b
q.bP(q,new A.jR(r,a))}},
ef(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.ef(a)
return}m.c7(n)}l.a=m.cc(a)
s=m.b
s.bP(s,new A.jV(l,m))}},
cb(){var s=t.F.a(this.c)
this.c=null
return this.cc(s)},
cc(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
dV(a){var s,r=this
r.$ti.c.a(a)
s=r.cb()
r.a=8
r.c=a
A.dG(r,s)},
fE(a){var s=this.cb()
this.c7(a)
A.dG(this,s)},
cR(a){var s=this.cb()
this.hw(a)
A.dG(this,s)},
dR(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("cD<1>").b(a)){this.dT(a)
return}this.fs(a)},
fs(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bP(s,new A.jT(r,a))},
dT(a){A.oN(this.$ti.i("cD<1>").a(a),this,!1)
return},
cO(a){var s
this.a^=2
s=this.b
s.bP(s,new A.jS(this,a))},
$icD:1}
A.jR.prototype={
$0(){A.dG(this.a,this.b)},
$S:4}
A.jV.prototype={
$0(){A.dG(this.b,this.a.a)},
$S:4}
A.jU.prototype={
$0(){A.oN(this.a.a,this.b,!0)},
$S:4}
A.jT.prototype={
$0(){this.a.dV(this.b)},
$S:4}
A.jS.prototype={
$0(){this.a.cR(this.b)},
$S:4}
A.jY.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.ek(p,t.mY.a(q.d),t.z)}catch(o){s=A.aU(o)
r=A.dT(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.i5(q)
n=k.a
n.c=new A.b9(q,p)
q=n}q.b=!0
return}if(j instanceof A.ax&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.ax){m=k.b.a
l=new A.ax(m.b,m.$ti)
j.f2(new A.jZ(l,m),new A.k_(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:4}
A.jZ.prototype={
$1(a){this.a.fE(this.b)},
$S:29}
A.k_.prototype={
$2(a,b){A.fl(a)
t.l.a(b)
this.a.cR(new A.b9(a,b))},
$S:75}
A.jX.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dc(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aU(k)
r=A.dT(k)
q=s
p=r
if(p==null)p=A.i5(q)
o=this.a
o.c=new A.b9(q,p)
o.b=!0}},
$S:4}
A.jW.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.il(s)&&p.a.e!=null){p.c=p.a.i5(s)
p.b=!1}}catch(o){r=A.aU(o)
q=A.dT(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.i5(p)
m=l.b
m.c=new A.b9(p,n)
p=m}p.b=!0}},
$S:4}
A.hu.prototype={}
A.hF.prototype={}
A.jt.prototype={
hL(a,b){return new A.ju(this,this.hn(this,b.i("0()").a(a),b),b)},
h(a,b){var s,r
while(!1){s=null.giK(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
e4(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.wx(b,c)
return}r=s.gdH()
q=r.giH()
p=$.af
try{$.af=q
s.i4(r,r.gd4(),a,b,c)
$.af=p}catch(m){o=A.aU(m)
n=A.dT(m)
$.af=p
l=b===o?c:n
q.e4(r,o,l)}},
ek(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.af
if(r===a)return b.$0()
s=r
$.af=a
try{r=b.$0()
return r}finally{$.af=s}q=null.gdH()
return null.iI(q,q.gd4(),a,b)},
dc(a,b,c,d,e){var s,r,q
d.i("@<0>").K(e).i("1(2)").a(b)
e.a(c)
r=$.af
if(r===a)return b.$1(c)
s=r
$.af=a
try{r=b.$1(c)
return r}finally{$.af=s}q=null.gdH()
return null.i4(q,q.gd4(),a,b,c)},
hr(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").K(f).K(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.af
if(r===a)return b.$2(c,d)
s=r
$.af=a
try{r=b.$2(c,d)
return r}finally{$.af=s}q=null.gdH()
return null.iJ(q,q.gd4(),a,b,c,d)},
hn(a,b,c){c.i("0()").a(b)
return b},
ei(a,b,c,d){c.i("@<0>").K(d).i("1(2)").a(b)
return b},
eh(a,b,c,d,e){c.i("@<0>").K(d).K(e).i("1(2,3)").a(b)
return b},
fU(a,b,c){return null},
bP(a,b){A.wy(a,t.O.a(b))
return}}
A.ju.prototype={
$0(){var s=this.a
return s.ek(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.m9.prototype={
$0(){A.u1(this.a,this.b)},
$S:4}
A.dH.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga5(){return new A.d5(this,this.$ti.i("d5<1>"))},
gaG(){var s=this.$ti
return A.h6(new A.d5(this,s.i("d5<1>")),new A.k1(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.fI(a)},
fI(a){var s=this.d
if(s==null)return!1
return this.bx(this.e2(s,a),a)>=0},
I(a,b){this.$ti.i("v<1,2>").a(b).a0(0,new A.k0(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.qH(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.qH(q,b)
return r}else return this.h2(b)},
h2(a){var s,r,q=this.d
if(q==null)return null
s=this.e2(q,a)
r=this.bx(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.dQ(s==null?m.b=A.oO():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.dQ(r==null?m.c=A.oO():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.oO()
p=A.hT(b)&1073741823
o=q[p]
if(o==null){A.oP(q,p,[b,c]);++m.a
m.e=null}else{n=m.bx(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
a0(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.dY()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.a3(m))}},
dY(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.ez(i.a,null,!1,t.z)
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
dQ(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.oP(a,b,c)},
e2(a,b){return a[A.hT(b)&1073741823]}}
A.k1.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.k0.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.dI.prototype={
bx(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.d5.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.f0(s,s.dY(),this.$ti.i("f0<1>"))},
G(a,b){return this.a.u(b)}}
A.f0.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.a3(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iu:1}
A.bg.prototype={
he(){return new A.bg(A.h(this).i("bg<1>"))},
gq(a){var s=this,r=new A.d7(s,s.r,A.h(s).i("d7<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gJ(a){return this.a===0},
gc_(a){return this.a!==0},
G(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.nF.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.nF.a(r[b])!=null}else return this.fH(b)},
fH(a){var s=this.d
if(s==null)return!1
return this.bx(s[this.dX(a)],a)>=0},
a0(a,b){var s,r,q=this,p=A.h(q)
p.i("~(1)").a(b)
s=q.e
r=q.r
for(p=p.c;s!=null;){b.$1(p.a(s.a))
if(r!==q.r)throw A.e(A.a3(q))
s=s.b}},
ga3(a){var s=this.e
if(s==null)throw A.e(A.R("No elements"))
return A.h(this).c.a(s.a)},
gT(a){var s=this.f
if(s==null)throw A.e(A.R("No elements"))
return A.h(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.dP(s==null?q.b=A.oR():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.dP(r==null?q.c=A.oR():r,b)}else return q.fp(b)},
fp(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.oR()
r=p.dX(a)
q=s[r]
if(q==null)s[r]=[p.cQ(a)]
else{if(p.bx(q,a)>=0)return!1
q.push(p.cQ(a))}return!0},
dP(a,b){A.h(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.cQ(b)
return!0},
fB(){this.r=this.r+1&1073741823},
cQ(a){var s,r=this,q=new A.hy(A.h(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.fB()
return q},
dX(a){return J.b0(a)&1073741823},
bx(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.z(a[r].a,b))return r
return-1},
$iq1:1}
A.hy.prototype={}
A.d7.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.a3(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iu:1}
A.B.prototype={
gq(a){return new A.bP(a,this.gk(a),A.ac(a).i("bP<B.E>"))},
Y(a,b){return this.h(a,b)},
gJ(a){return this.gk(a)===0},
ga3(a){if(this.gk(a)===0)throw A.e(A.V())
return this.h(a,0)},
gT(a){if(this.gk(a)===0)throw A.e(A.V())
return this.h(a,this.gk(a)-1)},
G(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.z(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.a3(a))}return!1},
a4(a,b){var s,r
A.ac(a).i("p(B.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.a3(a))}return!1},
bt(a,b){var s=A.ac(a)
return new A.a_(a,s.i("p(B.E)").a(b),s.i("a_<B.E>"))},
aR(a,b,c){var s=A.ac(a)
return new A.az(a,s.K(c).i("1(B.E)").a(b),s.i("@<B.E>").K(c).i("az<1,2>"))},
cm(a,b,c){var s=A.ac(a)
return new A.bH(a,s.K(c).i("d<1>(B.E)").a(b),s.i("@<B.E>").K(c).i("bH<1,2>"))},
ad(a,b){var s,r,q,p=this
A.ac(a).i("B.E(B.E,B.E)").a(b)
s=p.gk(a)
if(s===0)throw A.e(A.V())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gk(a))throw A.e(A.a3(a))}return r},
aC(a,b){return A.cp(a,b,null,A.ac(a).i("B.E"))},
cB(a,b){return A.cp(a,0,A.hP(b,"count",t.S),A.ac(a).i("B.E"))},
aU(a,b){var s,r,q,p,o=this
if(o.gJ(a)){s=J.ix(0,A.ac(a).i("B.E"))
return s}r=o.h(a,0)
q=A.ez(o.gk(a),r,!0,A.ac(a).i("B.E"))
for(p=1;p<o.gk(a);++p)B.b.m(q,p,o.h(a,p))
return q},
br(a){return this.aU(a,!0)},
p(a,b){var s
A.ac(a).i("B.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
cj(a,b){return new A.bE(a,A.ac(a).i("@<B.E>").K(b).i("bE<1,2>"))},
am(a,b){var s,r=A.ac(a)
r.i("c(B.E,B.E)?").a(b)
s=b==null?A.wZ():b
A.hl(a,0,this.gk(a)-1,s,r.i("B.E"))},
az(a,b,c,d){var s,r,q=A.ac(a)
q.i("B.E?").a(d)
s=d==null?q.i("B.E").a(d):d
A.bT(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
aa(a,b,c,d,e){var s,r,q,p,o
A.ac(a).i("d<B.E>").a(d)
A.bT(b,c,this.gk(a))
s=c-b
if(s===0)return
A.av(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dj(d,e).aU(0,!1)
r=0}p=J.G(q)
if(r+s>p.gk(q))throw A.e(A.pU())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
al(a,b,c,d){return this.aa(a,b,c,d,0)},
dq(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.z(this.h(a,s),b))return s
return-1},
bX(a,b){return this.dq(a,b,0)},
bg(a,b,c){var s,r
A.ac(a).i("d<B.E>").a(c)
if(t.j.b(c))this.al(a,b,b+c.length,c)
else for(s=J.C(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
gf1(a){return new A.bq(a,A.ac(a).i("bq<B.E>"))},
A(a){return A.oD(a,"[","]")},
$ix:1,
$id:1,
$il:1}
A.M.prototype={
dh(a,b,c){var s=A.h(this)
return A.q5(this,s.i("M.K"),s.i("M.V"),b,c)},
a0(a,b){var s,r,q,p=A.h(this)
p.i("~(M.K,M.V)").a(b)
for(s=this.ga5(),s=s.gq(s),p=p.i("M.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
I(a,b){A.h(this).i("v<M.K,M.V>").a(b).a0(0,new A.iD(this))},
f4(a,b,c){var s,r=this,q=A.h(r)
q.i("M.K").a(a)
q.i("M.V(M.V)").a(b)
q.i("M.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("M.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.dl(a,"key","Key not in map."))},
gb3(){var s=this.ga5(),r=A.h(this).i("U<M.K,M.V>"),q=A.h(s)
return A.h6(s,q.K(r).i("1(d.E)").a(new A.iE(this)),q.i("d.E"),r)},
f0(a,b,c,d){var s,r,q,p,o,n=A.h(this)
n.K(c).K(d).i("U<1,2>(M.K,M.V)").a(b)
s=A.E(c,d)
for(r=this.ga5(),r=r.gq(r),n=n.i("M.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
u(a){return this.ga5().G(0,a)},
gk(a){var s=this.ga5()
return s.gk(s)},
gJ(a){var s=this.ga5()
return s.gJ(s)},
gaG(){return new A.f1(this,A.h(this).i("f1<M.K,M.V>"))},
A(a){return A.oH(this)},
$iv:1}
A.iD.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.i("M.K").a(a),r.i("M.V").a(b))},
$S(){return A.h(this.a).i("~(M.K,M.V)")}}
A.iE.prototype={
$1(a){var s=this.a,r=A.h(s)
r.i("M.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("M.V").a(s)
return new A.U(a,s,r.i("U<M.K,M.V>"))},
$S(){return A.h(this.a).i("U<M.K,M.V>(M.K)")}}
A.iF.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.N(a)
r.a=(r.a+=s)+": "
s=A.N(b)
r.a+=s},
$S:74}
A.f1.prototype={
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
ga3(a){var s=this.a,r=s.ga5()
r=s.h(0,r.ga3(r))
return r==null?this.$ti.y[1].a(r):r},
gT(a){var s=this.a,r=s.ga5()
r=s.h(0,r.gT(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga5()
return new A.f2(r.gq(r),s,this.$ti.i("f2<1,2>"))}}
A.f2.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iu:1}
A.bU.prototype={
gJ(a){return this.gk(this)===0},
gc_(a){return this.gk(this)!==0},
I(a,b){var s
for(s=J.C(A.h(this).i("d<1>").a(b));s.l();)this.p(0,s.gn())},
aR(a,b,c){var s=A.h(this)
return new A.cC(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("cC<1,2>"))},
A(a){return A.oD(this,"{","}")},
bt(a,b){var s=A.h(this)
return new A.a_(this,s.i("p(1)").a(b),s.i("a_<1>"))},
a0(a,b){var s
A.h(this).i("~(1)").a(b)
for(s=this.gq(this);s.l();)b.$1(s.gn())},
ad(a,b){var s,r
A.h(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.V())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
ae(a,b){var s
A.h(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
a4(a,b){var s
A.h(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aC(a,b){return A.qB(this,b,A.h(this).c)},
ga3(a){var s=this.gq(this)
if(!s.l())throw A.e(A.V())
return s.gn()},
gT(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.V())
do s=r.gn()
while(r.l())
return s},
Y(a,b){var s,r
A.av(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.fT(b,b-r,this,null,"index"))},
$ix:1,
$id:1,
$ibe:1}
A.fd.prototype={
ck(a){var s,r,q,p=this,o=p.he()
for(s=A.c3(p,p.r,A.h(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.G(0,q))o.p(0,q)}return o}}
A.hL.prototype={
a7(a){var s,r,q=a.length,p=A.bT(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.dl(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.hK.prototype={
a7(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bT(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.il("Invalid value in input: "+p,null,null))
return this.fK(a,0,r)}}return A.d1(a,0,r)},
fK(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.eO((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.fy.prototype={$ibB:1}
A.e4.prototype={}
A.ao.prototype={
bH(a){A.h(this).i("bB<ao.T>").a(a)
throw A.e(A.aG("This converter does not support chunked conversions: "+this.A(0)))}}
A.fF.prototype={}
A.io.prototype={
A(a){return"element"}}
A.fK.prototype={
fJ(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.bD("")
if(r>b)q.a+=B.h.bi(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.bi(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.h1.prototype={
ai(a){var s
t.L.a(a)
s=B.bT.a7(a)
return s}}
A.h3.prototype={}
A.h2.prototype={}
A.hq.prototype={
a7(a){var s,r,q,p=a.length,o=A.bT(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.kr(s)
if(r.h_(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.df()}return B.e.bI(s,0,r.b)}}
A.kr.prototype={
df(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
hG(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.df()
return!1}},
h_(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.hG(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.df()}else if(n<=2047){m=k.b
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
A.fE.prototype={
$0(){var s=this
return A.r(A.aN("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:45}
A.b1.prototype={
R(a,b){if(b==null)return!1
return b instanceof A.b1&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gF(a){return A.iI(this.a,this.b,B.C,B.C)},
an(a,b){var s
t.cs.a(b)
s=B.a.an(this.a,b.a)
if(s!==0)return s
return B.a.an(this.b,b.b)},
iA(){var s=this
if(s.c)return s
return new A.b1(s.a,s.b,!0)},
A(a){var s=this,r=A.pO(A.he(s)),q=A.bF(A.qs(s)),p=A.bF(A.qo(s)),o=A.bF(A.qp(s)),n=A.bF(A.qr(s)),m=A.bF(A.qt(s)),l=A.ie(A.qq(s)),k=s.b,j=k===0?"":A.ie(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
iz(){var s=this,r=A.he(s)>=-9999&&A.he(s)<=9999?A.pO(A.he(s)):A.tZ(A.he(s)),q=A.bF(A.qs(s)),p=A.bF(A.qo(s)),o=A.bF(A.qp(s)),n=A.bF(A.qr(s)),m=A.bF(A.qt(s)),l=A.ie(A.qq(s)),k=s.b,j=k===0?"":A.ie(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ibm:1}
A.jP.prototype={
A(a){return this.aX()}}
A.a6.prototype={
gbG(){return A.ur(this)}}
A.fw.prototype={
A(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.ii(s)
return"Assertion failed"}}
A.bZ.prototype={}
A.bl.prototype={
gcU(){return"Invalid argument"+(!this.a?"(s)":"")},
gcT(){return""},
A(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.N(p),n=s.gcU()+q+o
if(!s.a)return n
return n+s.gcT()+": "+A.ii(s.gdt())},
gdt(){return this.b}}
A.bS.prototype={
gdt(){return A.oX(this.b)},
gcU(){return"RangeError"},
gcT(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.N(q):""
else if(q==null)s=": Not greater than or equal to "+A.N(r)
else if(q>r)s=": Not in inclusive range "+A.N(r)+".."+A.N(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.N(r)
return s}}
A.fS.prototype={
gdt(){return A.k(this.b)},
gcU(){return"RangeError"},
gcT(){if(A.k(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibS:1,
gk(a){return this.f}}
A.eV.prototype={
A(a){return"Unsupported operation: "+this.a}}
A.ho.prototype={
A(a){return"UnimplementedError: "+this.a}}
A.d0.prototype={
A(a){return"Bad state: "+this.a}}
A.fC.prototype={
A(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.ii(s)+"."}}
A.h8.prototype={
A(a){return"Out of Memory"},
gbG(){return null},
$ia6:1}
A.eS.prototype={
A(a){return"Stack Overflow"},
gbG(){return null},
$ia6:1}
A.jQ.prototype={
A(a){return"Exception: "+this.a}}
A.bJ.prototype={
A(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.h.bi(e,0,75)+"..."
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
k=""}return g+l+B.h.bi(e,i,j)+k+"\n"+B.h.a9(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.N(f)+")"):g}}
A.d.prototype={
cj(a,b){return A.e2(this,A.h(this).i("d.E"),b)},
aR(a,b,c){var s=A.h(this)
return A.h6(this,s.K(c).i("1(d.E)").a(b),s.i("d.E"),c)},
bt(a,b){var s=A.h(this)
return new A.a_(this,s.i("p(d.E)").a(b),s.i("a_<d.E>"))},
cm(a,b,c){var s=A.h(this)
return new A.bH(this,s.K(c).i("d<1>(d.E)").a(b),s.i("@<d.E>").K(c).i("bH<1,2>"))},
G(a,b){var s
for(s=this.gq(this);s.l();)if(J.z(s.gn(),b))return!0
return!1},
ad(a,b){var s,r
A.h(this).i("d.E(d.E,d.E)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.V())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
i0(a,b,c,d){var s,r
d.a(b)
A.h(this).K(d).i("1(1,d.E)").a(c)
for(s=this.gq(this),r=b;s.l();)r=c.$2(r,s.gn())
return r},
ae(a,b){var s
A.h(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
b4(a,b){var s,r,q=this.gq(this)
if(!q.l())return""
s=J.c8(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.c8(q.gn())
while(q.l())}else{r=s
do r=r+b+J.c8(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
a4(a,b){var s
A.h(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aU(a,b){var s=A.h(this).i("d.E")
if(b)s=A.q(this,s)
else{s=A.q(this,s)
s.$flags=1
s=s}return s},
br(a){return this.aU(0,!0)},
gk(a){var s,r=this.gq(this)
for(s=0;r.l();)++s
return s},
gJ(a){return!this.gq(this).l()},
aC(a,b){return A.qB(this,b,A.h(this).i("d.E"))},
ga3(a){var s=this.gq(this)
if(!s.l())throw A.e(A.V())
return s.gn()},
gT(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.V())
do s=r.gn()
while(r.l())
return s},
i_(a,b,c){var s,r=A.h(this)
r.i("p(d.E)").a(b)
r.i("d.E()?").a(c)
for(r=this.gq(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
Y(a,b){var s,r
A.av(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.fT(b,b-r,this,null,"index"))},
A(a){return A.u5(this,"(",")")}}
A.f_.prototype={
Y(a,b){var s=this.a
if(0>b||b>=s)A.r(A.fT(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.U.prototype={
A(a){return"MapEntry("+A.N(this.a)+": "+A.N(this.b)+")"}}
A.aq.prototype={
gF(a){return A.n.prototype.gF.call(this,0)},
A(a){return"null"}}
A.n.prototype={$in:1,
R(a,b){return this===b},
gF(a){return A.eM(this)},
A(a){return"Instance of '"+A.hf(this)+"'"},
gaf(a){return A.xj(this)},
toString(){return this.A(this)}}
A.hI.prototype={
A(a){return""},
$ico:1}
A.j5.prototype={
ghW(){var s,r=this.b
if(r==null)r=$.oK.$0()
s=r-this.a
if($.po()===1e6)return s
return s*1000}}
A.d_.prototype={
gq(a){return new A.hh(this.a)},
gT(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.e(A.R("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.r1(q,r)}return r}}
A.hh.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.r1(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iu:1}
A.bD.prototype={
gk(a){return this.a.length},
A(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.iG.prototype={
A(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.nL.prototype={
$1(a){var s,r,q,p
if(A.rn(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga5(),s=s.gq(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.b.I(p,J.i_(a,this,t.z))
return p}else return a},
$S:24}
A.nW.prototype={
$1(a){return this.a.di(this.b.i("0/?").a(a))},
$S:20}
A.nX.prototype={
$1(a){if(a==null)return this.a.eQ(new A.iG(a===undefined))
return this.a.eQ(a)},
$S:20}
A.mQ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.rm(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.b1(A.pP(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.aN("structured clone of RegExp",null))
if(a instanceof Promise)return A.t1(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.E(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.ab(o),q=s.gq(o);q.l();)n.push(A.rG(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.k(a.length)
for(s=J.G(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:24}
A.k4.prototype={
fm(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aG("No source of cryptographically secure random numbers available."))},
im(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.uw("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.k(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bk(B.co.gE(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.fG.prototype={}
A.ip.prototype={
fj(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.e(B.bL)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.e(B.bN)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.e(B.bM)
j=B.a.Z(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.jq.prototype={}
A.kJ.prototype={
hR(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.N
try{s=A.xl("zlib",!1,r,new A.kK(this,a,b,!1,!1))
return s}finally{a.sdg(q)}},
fN(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
h===$&&A.f()
if(i>=h)return!1
A:{s=j
r=j
h=a.b
if((h==null?0:h.length-i)<2)return!1
h.toString
q=a.c=i+1
p=h.length
if(!(i>=0&&i<p))return A.a(h,i)
o=h[i]
i=q+1
a.c=i
if(!(q>=0&&q<p))return A.a(h,q)
n=h[q]
if((o&15)!==8)return!1
if(o>>>4>7)return!1
if(B.a.a8(o*256+n,31)!==0)return!1
if((n>>>5&1)!==0){if(p-i<4)return!1
i=a.dE()
r=this.a
A.r(A.i4("zlib stream needs a preset dictionary"))
if(A.rN(r,1)!==i)A.r(A.i4("zlib stream needs another preset dictionary"))}m=b instanceof A.cn&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cn(new Uint8Array(i),B.B)}l=new A.ir(a,i,!0)
l.hv(r)
l.h6()
k=l.c.bC()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.dE()
break A}if(!l.f){b.aV(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.aV(k)
return!1}a.dE()
s=k
break A}if(s!=null)b.aV(s)
return!0}}
A.kK.prototype={
$0(){var s=this
return s.a.fN(s.b,s.c,s.d,s.e)},
$S:93}
A.js.prototype={}
A.kL.prototype={
hY(a,b,c,d,e){var s=b.a
b.a=B.N
try{this.hH(a,b,c,e)}finally{b.sdg(s)}},
hH(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.C(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.a.a8(q+o,31)!==0;)++p
b.C(o)
n=a.c
m=A.xe(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.u_(a,this.a,l,6,b,o)
b.aW(m)}}
A.dF.prototype={
aX(){return"_DeflateFlushMode."+this.b}}
A.ig.prototype={
h8(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.e(A.aN("Invalid Deflate parameters",null))
r=m.h3(a)
if(r==null)return!1
$.ca.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(c!=null&&c>=0){s=c+262
q=9
for(;;){if(!(q<d&&B.a.bm(1,q)<=s))break;++q}s=c+2
p=10
for(;;){if(!(p<14&&B.a.bm(1,p)<s))break;++p}o=p
d=q}else o=14
m.as=d
s=m.Q=B.a.bm(1,d)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.a.bm(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.cn=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.tv()
s=m.R8
s.a=m.p2
s.c=$.tu()
s=m.RG
s.a=m.p3
s.c=$.tt()
m.aw=m.av=0
m.bV=8
m.e5()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
fP(a){var s,r,q,p,o=this,n=o.x
n===$&&A.f()
if(n!==0)o.cW()
n=o.a
s=n.c
n=n.d
n===$&&A.f()
r=!0
if(s>=n){n=o.k2
n===$&&A.f()
if(n===0)n=a!==B.a8&&o.c!==666
else n=r}else n=r
if(n){switch($.ca.bO().e){case 0:q=o.fS(a)
break
case 1:q=o.fQ(a)
break
case 2:q=o.fR(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.dS){o.ab(2,3)
n=$.os()
o.by(256,n)
o.eM()
s=o.bV
s===$&&A.f()
r=o.aw
r===$&&A.f()
if(1+s+10-r<9){o.ab(2,3)
o.by(256,n)
o.eM()}o.bV=7}else{o.ew(0,0,!1)
if(a===B.dT){n=o.cy
n===$&&A.f()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.f()
s.$flags&2&&A.i(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.cW()}}if(a!==B.a0)return 0
return 1},
e5(){var s=this,r=s.p1
r===$&&A.f()
B.q.az(r,0,572,0)
r=s.p2
r===$&&A.f()
B.q.az(r,0,60,0)
r=s.p3
r===$&&A.f()
B.q.az(r,0,38,0)
r=s.p1
r.$flags&2&&A.i(r)
r[512]=1
s.y2=s.co=s.aQ=s.bB=0},
d8(a,b){var s,r,q,p,o,n,m=this.ry
if(!(b>=0&&b<573))return A.a(m,b)
s=m[b]
r=b<<1>>>0
q=m.$flags|0
p=this.x2
for(;;){o=this.to
o===$&&A.f()
if(!(r<=o))break
if(r<o){o=r+1
if(!(o>=0&&o<573))return A.a(m,o)
o=m[o]
if(!(r>=0&&r<573))return A.a(m,r)
o=A.pQ(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.pQ(a,s,m[r],p))break
o=m[r]
q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
el(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
if(1>=h)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}p=(b+1)*2+1
a.$flags&2&&A.i(a)
if(!(p>=0&&p<h))return A.a(a,p)
a[p]=65535
for(p=this.p3,o=0,n=-1,m=0;o<=b;s=k){++o
l=o*2+1
if(!(l<h))return A.a(a,l)
k=a[l];++m
if(m<r&&s===k)continue
else{j=3
if(m<q){p===$&&A.f()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.i(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.f()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.i(p)
p[l]=i+1}p===$&&A.f()
l=p[32]
p.$flags&2&&A.i(p)
p[32]=l+1}else if(m<=10){p===$&&A.f()
l=p[34]
p.$flags&2&&A.i(p)
p[34]=l+1}else{p===$&&A.f()
l=p[36]
p.$flags&2&&A.i(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
ft(){var s,r,q=this,p=q.p1
p===$&&A.f()
s=q.p4.b
s===$&&A.f()
q.el(p,s)
s=q.p2
s===$&&A.f()
p=q.R8.b
p===$&&A.f()
q.el(s,p)
q.RG.cP(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.f()
s=$.pr()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aQ
p===$&&A.f()
q.aQ=p+(3*(r+1)+5+5+4)
return r},
hs(a,b,c){var s,r,q,p,o=this
o.ab(a-257,5)
s=b-1
o.ab(s,5)
o.ab(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.f()
p=$.pr()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.ab(q[p],3)}q=o.p1
q===$&&A.f()
o.em(q,a-1)
q=o.p2
q===$&&A.f()
o.em(q,s)},
em(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
if(1>=f)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}for(p=0,o=-1,n=0;p<=b;s=l){++p
m=p*2+1
if(!(m<f))return A.a(a,m)
l=a[m];++n
if(n<r&&s===l)continue
else{k=3
if(n<q){m=s*2
j=m+1
do{i=g.p3
i===$&&A.f()
if(!(m<78))return A.a(i,m)
h=i[m]
if(!(j<78))return A.a(i,j)
g.ab(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.f()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.ab(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.f()
g.ab(m[32]&65535,m[33]&65535)
g.ab(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.f()
g.ab(m[34]&65535,m[35]&65535)
g.ab(n-3,3)}else{m===$&&A.f()
g.ab(m[36]&65535,m[37]&65535)
g.ab(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
hj(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.f()
r=q.x
r===$&&A.f()
B.e.aa(s,r,r+c,a,b)
q.x=q.x+c},
aD(a){var s,r=this.f
r===$&&A.f()
s=this.x
s===$&&A.f()
this.x=s+1
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
by(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.ab(s&65535,b[r]&65535)},
ab(a,b){var s,r=this,q=r.aw
q===$&&A.f()
s=r.av
if(q>16-b){s===$&&A.f()
q=r.av=(s|B.a.Z(a,q)&65535)>>>0
r.aD(q)
r.aD(A.aX(q,8))
r.av=A.aX(a,16-r.aw)
r.aw=r.aw+(b-16)}else{s===$&&A.f()
r.av=(s|B.a.Z(a,q)&65535)>>>0
r.aw=q+b}},
bQ(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.f()
s=n.cn
s===$&&A.f()
r=n.y2
r===$&&A.f()
r=s+r*2
s=A.aX(a,8)
m.$flags&2&&A.i(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cn
m=n.y2
r=r+m*2+1
s.$flags&2&&A.i(s)
q=s.length
if(!(r<q))return A.a(s,r)
s[r]=a
r=n.xr
r===$&&A.f()
r+=m
if(!(r<q))return A.a(s,r)
s[r]=b
n.y2=m+1
if(a===0){m=n.p1
m===$&&A.f()
s=b*2
if(!(s>=0&&s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.i(m)
m[s]=r+1}else{m=n.co
m===$&&A.f()
n.co=m+1
m=n.p1
m===$&&A.f()
s=$.pt()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.i(m)
m[s]=r+1
r=n.p2
r===$&&A.f()
s=A.qI(a-1)*2
if(!(s<122))return A.a(r,s)
m=r[s]
r.$flags&2&&A.i(r)
r[s]=m+1}m=n.y2
if((m&8191)===0){s=n.k4
s===$&&A.f()
s=s>2}else s=!1
if(s){p=m*8
m=n.id
m===$&&A.f()
s=n.fr
s===$&&A.f()
for(o=0;o<30;++o){r=n.p2
r===$&&A.f()
q=o*2
if(!(q<122))return A.a(r,q)
q=r[q]
r=$.or()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aX(p,3)
r=n.co
r===$&&A.f()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.f()
return m===s-1},
dW(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.f()
if(j!==0){s=0
do{j=k.f
j===$&&A.f()
r=k.cn
r===$&&A.f()
r+=s*2
q=j.length
if(!(r<q))return A.a(j,r)
p=j[r];++r
if(!(r<q))return A.a(j,r)
o=p<<8&65280|j[r]&255
r=k.xr
r===$&&A.f()
r+=s
if(!(r<q))return A.a(j,r)
n=j[r]&255;++s
if(o===0)k.by(n,a)
else{j=$.pt()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.by(m+256+1,a)
j=$.ps()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.tr()
if(!(m<j.length))return A.a(j,m)
k.ab(n-j[m],l)}--o
m=A.qI(o)
k.by(m,b)
j=$.or()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.tq()
if(!(m<j.length))return A.a(j,m)
k.ab(o-j[m],l)}}}while(s<k.y2)}k.by(256,a)
if(513>=a.length)return A.a(a,513)
k.bV=a[513]},
fa(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.f()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.f()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.f()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aX(o,2)?0:1},
eM(){var s=this,r=s.aw
r===$&&A.f()
if(r===16){r=s.av
r===$&&A.f()
s.aD(r)
s.aD(A.aX(r,8))
s.aw=s.av=0}else if(r>=8){r=s.av
r===$&&A.f()
s.aD(r)
s.av=A.aX(s.av,8)
s.aw=s.aw-8}},
dS(){var s=this,r=s.aw
r===$&&A.f()
if(r>8){r=s.av
r===$&&A.f()
s.aD(r)
s.aD(A.aX(r,8))}else if(r>0){r=s.av
r===$&&A.f()
s.aD(r)}s.aw=s.av=0},
b7(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.f()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.f()
m=r-m
r=n.k4
r===$&&A.f()
if(r>0){if(n.y===2)n.fa()
n.p4.cP(n)
n.R8.cP(n)
q=n.ft()
r=n.aQ
r===$&&A.f()
p=A.aX(r+3+7,3)
r=n.bB
r===$&&A.f()
o=A.aX(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.ew(s,m,a)
else if(o===p){n.ab(2+(a?1:0),3)
n.dW($.os(),$.pu())}else{n.ab(4+(a?1:0),3)
m=n.p4.b
m===$&&A.f()
s=n.R8.b
s===$&&A.f()
n.hs(m+1,s+1,q+1)
s=n.p1
s===$&&A.f()
m=n.p2
m===$&&A.f()
n.dW(s,m)}n.e5()
if(a)n.dS()
n.fr=n.id
n.cW()},
fS(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.f()
s=m-5
s=65535>s?s:65535
for(m=a===B.a8;;){r=n.k2
r===$&&A.f()
if(r<=1){n.cV()
r=n.k2
q=r===0
if(q&&m)return 0
if(q)break}q=n.id
q===$&&A.f()
r=n.id=q+r
n.k2=0
q=n.fr
q===$&&A.f()
p=q+s
if(r>=p){n.k2=r-p
n.id=p
n.b7(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.f()
if(r-q>=o-262)n.b7(!1)}m=a===B.a0
n.b7(m)
return m?3:1},
ew(a,b,c){var s,r=this
r.ab(c?1:0,3)
r.dS()
r.bV=8
r.aD(b)
r.aD(A.aX(b,8))
s=(~b>>>0)+65536&65535
r.aD(s)
r.aD(A.aX(s,8))
s=r.ax
s===$&&A.f()
r.hj(s,a,b)},
cV(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
do{s=h.ay
s===$&&A.f()
r=h.k2
r===$&&A.f()
q=h.id
q===$&&A.f()
p=s-r-q
if(p===0&&q===0&&r===0){s=h.Q
s===$&&A.f()
p=s}else{s=h.Q
s===$&&A.f()
if(q>=s+s-262){r=h.ax
r===$&&A.f()
B.e.aa(r,0,s,r,s)
s=h.k1
o=h.Q
h.k1=s-o
h.id=h.id-o
s=h.fr
s===$&&A.f()
h.fr=s-o
s=h.cy
s===$&&A.f()
r=h.CW
r===$&&A.f()
q=r.length
n=r.$flags|0
m=s
l=m
do{--m
if(!(m>=0&&m<q))return A.a(r,m)
k=r[m]&65535
s=k>=o?k-o:0
n&2&&A.i(r)
r[m]=s}while(--l,l!==0)
s=h.ch
s===$&&A.f()
r=s.length
q=s.$flags|0
m=o
l=m
do{--m
if(!(m>=0&&m<r))return A.a(s,m)
k=s[m]&65535
n=k>=o?k-o:0
q&2&&A.i(s)
s[m]=n}while(--l,l!==0)
p+=o}}s=g.c
r=g.d
r===$&&A.f()
if(s>=r)return
s=h.ax
s===$&&A.f()
l=h.hl(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.f()
i=B.a.Z(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.f()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
fQ(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.a8,r=0;;){q=i.k2
q===$&&A.f()
if(q<262){i.cV()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.f()
p=i.dy
p===$&&A.f()
p=B.a.Z(q,p)
q=i.ax
q===$&&A.f()
o=i.id
o===$&&A.f()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=i.dx
q===$&&A.f()
q=((p^n&255)&q)>>>0
i.cx=q
n=i.CW
n===$&&A.f()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=i.ch
m===$&&A.f()
l=i.at
l===$&&A.f()
l=(o&l)>>>0
m.$flags&2&&A.i(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.i(n)
n[q]=o}if(r!==0){q=i.id
q===$&&A.f()
p=i.Q
p===$&&A.f()
p=(q-r&65535)<=p-262
q=p}else q=!1
if(q){q=i.ok
q===$&&A.f()
if(q!==2)i.fx=i.ea(r)}q=i.fx
q===$&&A.f()
p=i.id
if(q>=3){p===$&&A.f()
k=i.bQ(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.ca.b
if(o===$.ca)A.r(A.iB(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.f()
n=i.dy
n===$&&A.f()
n=B.a.Z(o,n)
o=i.ax
o===$&&A.f()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=i.dx
o===$&&A.f()
o=((n^m&255)&o)>>>0
i.cx=o
m=i.CW
m===$&&A.f()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=i.ch
l===$&&A.f()
j=i.at
j===$&&A.f()
j=(p&j)>>>0
l.$flags&2&&A.i(l)
if(!(j>=0&&j<l.length))return A.a(l,j)
l[j]=n
m.$flags&2&&A.i(m)
m[o]=p}while(q=i.fx=q-1,q!==0)
i.id=p+1}else{q=i.id=i.id+p
i.fx=0
p=i.ax
p===$&&A.f()
o=p.length
if(!(q>=0&&q<o))return A.a(p,q)
n=p[q]&255
i.cx=n
m=i.dy
m===$&&A.f()
m=B.a.Z(n,m);++q
if(!(q<o))return A.a(p,q)
q=p[q]
p=i.dx
p===$&&A.f()
i.cx=((m^q&255)&p)>>>0}}else{q=i.ax
q===$&&A.f()
p===$&&A.f()
if(!(p>=0&&p<q.length))return A.a(q,p)
k=i.bQ(0,q[p]&255)
i.k2=i.k2-1
i.id=i.id+1}if(k)i.b7(!1)}s=a===B.a0
i.b7(s)
return s?3:1},
fR(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.a8,r=0;;){q=h.k2
q===$&&A.f()
if(q<262){h.cV()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.f()
p=h.dy
p===$&&A.f()
p=B.a.Z(q,p)
q=h.ax
q===$&&A.f()
o=h.id
o===$&&A.f()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=h.dx
q===$&&A.f()
q=((p^n&255)&q)>>>0
h.cx=q
n=h.CW
n===$&&A.f()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=h.ch
m===$&&A.f()
l=h.at
l===$&&A.f()
l=(o&l)>>>0
m.$flags&2&&A.i(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.i(n)
n[q]=o}q=h.fx
q===$&&A.f()
h.k3=q
h.fy=h.k1
h.fx=2
p=!1
if(r!==0){o=$.ca.b
if(o===$.ca)A.r(A.iB(""))
if(q<o.b){q=h.id
q===$&&A.f()
p=h.Q
p===$&&A.f()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.f()
if(q!==2){q=h.ea(r)
h.fx=q}else q=p
o=!1
if(q<=5)if(h.ok!==1){if(q===3){o=h.id
o===$&&A.f()
o=o-h.k1>4096}}else o=!0
if(o){h.fx=2
q=p}}else q=p
p=h.k3
if(p>=3&&q<=p){q=h.id
q===$&&A.f()
k=q+h.k2-3
j=h.bQ(q-1-h.fy,p-3)
p=h.k2
q=h.k3
h.k2=p-(q-1)
q=h.k3=q-2
do{p=h.id=h.id+1
if(p<=k){o=h.cx
o===$&&A.f()
n=h.dy
n===$&&A.f()
n=B.a.Z(o,n)
o=h.ax
o===$&&A.f()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=h.dx
o===$&&A.f()
o=((n^m&255)&o)>>>0
h.cx=o
m=h.CW
m===$&&A.f()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=h.ch
l===$&&A.f()
i=h.at
i===$&&A.f()
i=(p&i)>>>0
l.$flags&2&&A.i(l)
if(!(i>=0&&i<l.length))return A.a(l,i)
l[i]=n
m.$flags&2&&A.i(m)
m[o]=p}}while(q=h.k3=q-1,q!==0)
h.go=0
h.fx=2
h.id=p+1
if(j)h.b7(!1)}else{q=h.go
q===$&&A.f()
if(q!==0){q=h.ax
q===$&&A.f()
p=h.id
p===$&&A.f();--p
if(!(p>=0&&p<q.length))return A.a(q,p)
if(h.bQ(0,q[p]&255))h.b7(!1)
h.id=h.id+1
h.k2=h.k2-1}else{h.go=1
q=h.id
q===$&&A.f()
h.id=q+1
h.k2=h.k2-1}}}s=h.go
s===$&&A.f()
if(s!==0){s=h.ax
s===$&&A.f()
q=h.id
q===$&&A.f();--q
if(!(q>=0&&q<s.length))return A.a(s,q)
h.bQ(0,s[q]&255)
h.go=0}s=a===B.a0
h.b7(s)
return s?3:1},
ea(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.ca.bO().d,a0=b.id
a0===$&&A.f()
s=b.k3
s===$&&A.f()
r=b.Q
r===$&&A.f()
r-=262
q=a0>r?a0-r:0
p=$.ca.bO().c
r=b.at
r===$&&A.f()
o=b.ax
o===$&&A.f()
n=b.ch
n===$&&A.f()
m=b.id+258
l=a0+s
k=l-1
j=o.length
if(!(k>=0&&k<j))return A.a(o,k)
i=o[k]
if(!(l>=0&&l<j))return A.a(o,l)
h=o[l]
if(b.k3>=$.ca.bO().a)a=a>>>2
l=b.k2
l===$&&A.f()
if(p>l)p=l
l=n.length
g=m-258
f=s
e=a0
do{A:{a0=a1+f
if(!(a0>=0&&a0<j))return A.a(o,a0)
s=!0
if(o[a0]===h){--a0
if(!(a0>=0))return A.a(o,a0)
if(o[a0]===i){if(!(a1>=0&&a1<j))return A.a(o,a1)
a0=o[a1]
if(!(e>=0&&e<j))return A.a(o,e)
if(a0===o[e]){d=a1+1
if(!(d<j))return A.a(o,d)
a0=o[d]
s=e+1
if(!(s<j))return A.a(o,s)
s=a0!==o[s]
a0=s}else{a0=s
d=a1}}else{a0=s
d=a1}}else{a0=s
d=a1}if(a0)break A
e+=2;++d
do{++e
if(!(e>=0&&e<j))return A.a(o,e)
a0=o[e];++d
if(!(d>=0&&d<j))return A.a(o,d)
s=!1
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
a0=a0===o[d]&&e<m}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}while(a0)
c=258-(m-e)
if(c>f){b.k1=a1
if(c>=p){f=c
break}a0=g+c
s=a0-1
if(!(s>=0&&s<j))return A.a(o,s)
i=o[s]
if(!(a0<j))return A.a(o,a0)
h=o[a0]
f=c}e=g}a0=a1&r
if(!(a0>=0&&a0<l))return A.a(n,a0)
a1=n[a0]&65535
if(a1>q){--a
a0=a!==0}else a0=!1}while(a0)
a0=b.k2
if(f<=a0)return f
return a0},
hl(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.f()
s=r>=s}else s=!0
if(s)return 0
q=m.a.dD(c)
p=q.gk(0)
if(p===0)return 0
o=q.f3()
n=o.length
if(p>n)p=n
B.e.al(a,b,b+p,o)
m.e+=p
m.d=A.xf(o,m.d)
return p},
cW(){var s,r=this,q=r.x
q===$&&A.f()
s=r.f
s===$&&A.f()
r.b.c1(s,q)
s=r.w
s===$&&A.f()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
h3(a){switch(a){case 0:return new A.bf(0,0,0,0,0)
case 1:return new A.bf(4,4,8,4,1)
case 2:return new A.bf(4,5,16,8,1)
case 3:return new A.bf(4,6,32,32,1)
case 4:return new A.bf(4,4,16,16,2)
case 5:return new A.bf(8,16,32,32,2)
case 6:return new A.bf(8,16,128,128,2)
case 7:return new A.bf(8,32,128,256,2)
case 8:return new A.bf(32,128,258,1024,2)
case 9:return new A.bf(32,258,258,4096,2)}return null}}
A.bf.prototype={}
A.k3.prototype={
h1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
a3===$&&A.f()
s=a2.c
s===$&&A.f()
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a4.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.i(s)
s[m]=0}l=a4.ry
k=a4.x1
k===$&&A.f()
if(!(k>=0&&k<573))return A.a(l,k)
j=l[k]*2+1
a3.$flags&2&&A.i(a3)
i=a3.length
if(!(j>=0&&j<i))return A.a(a3,j)
a3[j]=0
for(h=k+1,k=r!=null,j=q.length,g=0;h<573;++h){f=l[h]
e=f*2
d=e+1
if(!(d>=0&&d<i))return A.a(a3,d)
c=a3[d]*2+1
if(!(c<i))return A.a(a3,c)
m=a3[c]+1
if(m>o){++g
m=o}a3.$flags&2&&A.i(a3)
a3[d]=m
c=a2.b
c===$&&A.f()
if(f>c)continue
if(!(m<16))return A.a(s,m)
c=s[m]
n&2&&A.i(s)
s[m]=c+1
if(f>=p){c=f-p
if(!(c>=0&&c<j))return A.a(q,c)
b=q[c]}else b=0
if(!(e>=0&&e<i))return A.a(a3,e)
a=a3[e]
e=a4.aQ
e===$&&A.f()
a4.aQ=e+a*(m+b)
if(k){e=a4.bB
e===$&&A.f()
if(!(d<r.length))return A.a(r,d)
a4.bB=e+a*(r[d]+b)}}if(g===0)return
m=o-1
do{a0=m
for(;;){if(!(a0>=0&&a0<16))return A.a(s,a0)
k=s[a0]
if(!(k===0))break;--a0}n&2&&A.i(s)
s[a0]=k-1
k=a0+1
if(!(k<16))return A.a(s,k)
s[k]=s[k]+2
if(!(o<16))return A.a(s,o)
s[o]=s[o]-1
g-=2}while(g>0)
for(m=o;m!==0;--m){if(!(m>=0))return A.a(s,m)
f=s[m]
while(f!==0){--h
if(!(h>=0&&h<573))return A.a(l,h)
a1=l[h]
n=a2.b
n===$&&A.f()
if(a1>n)continue
n=a1*2
k=n+1
if(!(k>=0&&k<i))return A.a(a3,k)
j=a3[k]
if(j!==m){e=a4.aQ
e===$&&A.f()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.aQ=e+(m-j)*a3[n]
a3.$flags&2&&A.i(a3)
a3[k]=m}--f}}},
cP(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0===$&&A.f()
s=a.c
s===$&&A.f()
r=s.a
q=s.d
a1.to=0
a1.x1=573
for(s=a0.length,p=a1.ry,o=p.$flags|0,n=a1.x2,m=n.$flags|0,l=a0.$flags|0,k=0,j=-1;k<q;++k){i=k*2
if(!(i<s))return A.a(a0,i)
if(a0[i]!==0){i=++a1.to
o&2&&A.i(p)
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k
m&2&&A.i(n)
if(!(k<573))return A.a(n,k)
n[k]=0
j=k}else{++i
l&2&&A.i(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=0}}for(i=r!=null;h=a1.to,h<2;){++h
a1.to=h
if(j<2){++j
g=j}else g=0
o&2&&A.i(p)
if(!(h>=0))return A.a(p,h)
p[h]=g
h=g*2
l&2&&A.i(a0)
if(!(h>=0&&h<s))return A.a(a0,h)
a0[h]=1
m&2&&A.i(n)
if(!(g>=0))return A.a(n,g)
n[g]=0
f=a1.aQ
f===$&&A.f()
a1.aQ=f-1
if(i){f=a1.bB
f===$&&A.f();++h
if(!(h<r.length))return A.a(r,h)
a1.bB=f-r[h]}}a.b=j
for(k=B.a.a6(h,2);k>=1;--k)a1.d8(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.i(p)
p[1]=i
a1.d8(a0,1)
e=p[1]
i=--a1.x1
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k;--i
a1.x1=i
if(!(i>=0))return A.a(p,i)
p[i]=e
i=g*2
h=k*2
if(!(h>=0&&h<s))return A.a(a0,h)
f=a0[h]
d=e*2
if(!(d>=0&&d<s))return A.a(a0,d)
c=a0[d]
l&2&&A.i(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=f+c
if(!(k>=0&&k<573))return A.a(n,k)
c=n[k]
if(!(e>=0&&e<573))return A.a(n,e)
f=n[e]
i=c>f?c:f
m&2&&A.i(n)
if(!(g<573))return A.a(n,g)
n[g]=i+1;++h;++d
if(!(d<s))return A.a(a0,d)
a0[d]=g
if(!(h<s))return A.a(a0,h)
a0[h]=g
b=g+1
p[1]=g
a1.d8(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.h1(a1)
A.uL(a0,j,a1.rx)}}
A.kn.prototype={}
A.ir.prototype={
hv(a){return},
fL(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gk(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.aV(A.Z(p,s,s+r))
if(b>r)q.c.cF(a,b-r)
return!0},
gaO(){var s=this.a
if(s==null)return s
s.d===$&&A.f()
return s},
h6(){var s,r,q,p=this
p.y=p.x=0
if(p.gaO()==null)return
s=p.c
if(!(s instanceof A.cn)){p.d=s
p.c=A.iN(B.B,32768)
p.w=0}try{for(;;){r=p.gaO()
q=r.c
r=r.d
r===$&&A.f()
if(!(q<r))break
if(!p.hf())return
p.e1(32768)}}finally{p.e1(0)
p.c=s
p.d=null}},
e1(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.lC.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bC()
o.aV(A.Z(q,0,r))
p=A.iN(B.B,2097152)
p.aV(A.Z(q,r,null))
this.c=p},
hf(){var s,r,q,p=this,o=p.gaO()
if(o!=null){s=o.c
r=o.d
r===$&&A.f()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aE(3)
s=(q&1)===0
switch(B.a.B(q,1)){case 0:if(p.hh()===-1)return!1
break
case 1:if(p.e_($.td(),$.tc())===-1)return!1
break
case 2:if(p.hg()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aE(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.y,s<a){s=o.gaO()
r=s.c
s=s.d
s===$&&A.f()
if(r>=s)return-1
s=o.gaO()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.x
r=o.y
o.x=(s|B.a.Z(q,r))>>>0
o.y=r+8}r=o.x
p=B.a.bm(1,a)
o.x=B.a.bn(r,a)
o.y=s-a
return(r&p-1)>>>0},
da(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.f()
s=a.b
while(m.y<s){r=m.gaO()
q=r.c
r=r.d
r===$&&A.f()
if(q>=r)break
r=m.gaO()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.x
q=m.y
m.x=(r|B.a.Z(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.a.Z(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.a.bn(r,n)
m.y-=n
return o&65535},
hh(){var s,r,q=this
q.y=q.x=0
s=q.aE(16)
if(s!==(q.aE(16)^65535)>>>0)return-1
if(s>q.gaO().gk(0))return-1
r=q.gaO().dD(s)
q.c.dG(r)
return 0},
hg(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aE(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aE(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aE(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aE(3)
if(o===-1)return-1
n=B.aQ[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.er(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bk(B.e.gE(l),0,f)
j=J.bk(B.e.gE(l),f,s)
if(g.h7(n,m,l)===-1)return-1
i=g.eq(k)
n=i==null
h=n?null:g.eq(j)
if(n||h==null)return-1
return g.e_(i,h)},
er(a,b){var s,r
t.L.a(a)
try{s=A.oC(a,b)
return s}catch(r){if(A.aU(r) instanceof A.bJ)throw r
else throw r}},
eq(a){return this.er(a,!1)},
e_(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.da(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.C(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.aS,r)
q=i.aE(B.aS[r])
if(q<0)return-1
if(!(r<29))return A.a(B.aR,r)
p=B.aR[r]+q
o=i.da(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.ah,o)
n=i.aE(B.ah[o])
if(n<0)return-1
m=B.ce[o]+n
if(m>=1){l=i.c
l=m>l.gk(l)-i.w}else l=!0
if(l){if(!i.fL(m,p))return-1
continue}i.c.cF(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gaO()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.f()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
h7(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.da(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aE(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aE(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aE(7)
if(o===-1)return-1
o+=11
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
default:if(q<0||q>15)return-1
l=r+1
c.$flags&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=q
r=l
s=q
break}}return 0}}
A.jp.prototype={
hQ(a,b){var s,r=null
t.L.a(a)
s=A.iN(B.B,b<32768?b:r)
this.hS(A.is(a,B.B,r,r),s,b,!1,r,!1)
return s.bC()},
hS(a,b,c,d,e,f){return A.x5(b,c,new A.jr(this,a,!1,!1,e))}}
A.jr.prototype={
$1(a){var s=this
return A.xO(null).hR(s.b,a,s.d,s.e,s.c)},
$S:97}
A.h4.prototype={
c6(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.e(A.oz("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
C(a){this.c6(1)
this.b.C(a)},
c1(a,b){t.L.a(a)
this.c6(a.length)
this.b.c1(a,b)},
aV(a){return this.c1(a,null)},
dG(a){this.c6(a.gk(0))
this.b.dG(a)},
cF(a,b){this.c6(b)
this.b.cF(a,b)},
cK(a,b){return this.b.cK(a,b)}}
A.dk.prototype={}
A.fu.prototype={}
A.fv.prototype={}
A.e1.prototype={
aX(){return"ByteOrder."+this.b}}
A.jO.prototype={}
A.fU.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
ff(a,b){var s,r=this,q=r.b
if(q==null)return A.is(A.b([],t.t),B.B,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.f()
a=s-b}return A.is(q,r.a,a,b)},
cA(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
f3(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.e(A.ar(q,0,r,"position",null))
return J.bk(B.e.gE(n),o.b.byteOffset+o.c,s)}}
A.fV.prototype={
dE(){var s=this,r=s.cA(),q=s.cA(),p=s.cA(),o=s.cA()
if(s.a===B.N)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dD(a){var s=this,r=s.ff(a,s.c)
s.c=s.c+r.gk(0)
return r},
sdg(a){this.a=t.aO.a(a)}}
A.cn.prototype={
bC(){return J.bk(B.e.gE(this.c),this.c.byteOffset,this.b)},
C(a){var s,r,q=this
if(q.b===q.c.length)q.fX()
s=q.c
r=q.b++
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
c1(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.c9(r-p)
B.e.al(q,s,r,a)
o.b+=b},
aV(a){return this.c1(a,null)},
dG(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.c9(r-p)
p=a.b
if(p!=null)B.e.aa(q,s,r,p,a.c)
o.b+=n
return},
cF(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.c9(r-p)
o=s-a
if(a>=b)B.e.aa(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.i(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
cK(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.bk(B.e.gE(s.c),s.c.byteOffset+a,b-a)},
c9(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.al(s,0,this.b,r)
this.c=s},
fX(){return this.c9(null)},
gk(a){return this.b}}
A.cM.prototype={
aW(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.N){s.C(q)
s.C(p)
s.C(o)
s.C(r)}else{s.C(r)
s.C(o)
s.C(p)
s.C(q)}},
bC(){return this.cK(0,this.gk(this))},
sdg(a){this.a=t.aO.a(a)}}
A.b2.prototype={
R(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.b2){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gF(a){return A.y(this.a)},
A(a){return A.vN(this.a)}}
A.ei.prototype={$ibB:1}
A.cE.prototype={
a7(a){var s,r,q,p
t.L.a(a)
s=new A.ei()
r=this.bH(s)
if(r.w)A.r(A.R("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.dO(a,0,p)
r.bc()
p=s.a
p.toString
return p}}
A.fJ.prototype={
dO(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.aa(r,s,o,a,p)
n.e=o
return}B.e.aa(r,s,q,a,p)
p+=q-s
n.d9()}},
d9(){var s,r=this,q=r.f,p=r.c,o=B.aa===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.i(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.f5(q)},
bc(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.r(A.aG("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.i(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.az(s,q,p,0)
j.d9()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.az(s,r,n,0)
m=B.a.a6(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.aa===s
p=n+4
k=r.$flags|0
if(s===B.P){k&2&&A.i(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.i(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.d9()
j.e=0
s=j.a
r=j.fu()
if(s.a!=null)A.r(A.R("add may only be called once."))
s.a=new A.b2(r)},
fu(){var s,r,q,p,o,n,m
if(this.b===$.tb())return J.bj(B.t.gE(this.gdk()))
s=this.gdk()
r=s.byteLength
q=new Uint8Array(r)
p=J.hY(B.e.gE(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.hz.prototype={
bH(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.H(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.hA(s,r,a,B.P,J.hY(B.e.gE(q)),q,p,8)}}
A.hB.prototype={
f5(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
for(d=l,p=0;p<64;p+=8){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.n[p]+s[p]>>>0)>>>0)>>>0
i=i+c>>>0
b=d&k
e=c+((((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))>>>0)+((b^d&j^k&j)>>>0)>>>0)>>>0
q=p+1
if(!(q<64))return A.a(B.n,q)
c=(f+(((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))>>>0)>>>0)+(((i&h^~i&g)>>>0)+(B.n[q]+s[q]>>>0)>>>0)>>>0
j=j+c>>>0
q=e&d
f=c+((((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))>>>0)+((q^e&k^b)>>>0)>>>0)>>>0
b=p+2
if(!(b<64))return A.a(B.n,b)
c=(g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)>>>0)+(((j&i^~j&h)>>>0)+(B.n[b]+s[b]>>>0)>>>0)>>>0
k=k+c>>>0
b=f&e
g=c+((((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((b^f&d^q)>>>0)>>>0)>>>0
q=p+3
if(!(q<64))return A.a(B.n,q)
c=(h+(((k>>>6|k<<26)^(k>>>11|k<<21)^(k>>>25|k<<7))>>>0)>>>0)+(((k&j^~k&i)>>>0)+(B.n[q]+s[q]>>>0)>>>0)>>>0
d=d+c>>>0
q=g&f
h=c+((((g>>>2|g<<30)^(g>>>13|g<<19)^(g>>>22|g<<10))>>>0)+((q^g&e^b)>>>0)>>>0)>>>0
b=p+4
if(!(b<64))return A.a(B.n,b)
c=(i+(((d>>>6|d<<26)^(d>>>11|d<<21)^(d>>>25|d<<7))>>>0)>>>0)+(((d&k^~d&j)>>>0)+(B.n[b]+s[b]>>>0)>>>0)>>>0
e=e+c>>>0
b=h&g
i=c+((((h>>>2|h<<30)^(h>>>13|h<<19)^(h>>>22|h<<10))>>>0)+((b^h&f^q)>>>0)>>>0)>>>0
q=p+5
if(!(q<64))return A.a(B.n,q)
c=(j+(((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))>>>0)>>>0)+(((e&d^~e&k)>>>0)+(B.n[q]+s[q]>>>0)>>>0)>>>0
f=f+c>>>0
q=i&h
j=c+((((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))>>>0)+((q^i&g^b)>>>0)>>>0)>>>0
b=p+6
if(!(b<64))return A.a(B.n,b)
c=(k+(((f>>>6|f<<26)^(f>>>11|f<<21)^(f>>>25|f<<7))>>>0)>>>0)+(((f&e^~f&d)>>>0)+(B.n[b]+s[b]>>>0)>>>0)>>>0
g=g+c>>>0
b=j&i
k=c+((((j>>>2|j<<30)^(j>>>13|j<<19)^(j>>>22|j<<10))>>>0)+((b^j&h^q)>>>0)>>>0)>>>0
q=p+7
if(!(q<64))return A.a(B.n,q)
c=(d+(((g>>>6|g<<26)^(g>>>11|g<<21)^(g>>>25|g<<7))>>>0)>>>0)+(((g&f^~g&e)>>>0)+(B.n[q]+s[q]>>>0)>>>0)>>>0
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
A.hA.prototype={
gdk(){return this.y}}
A.hC.prototype={
bH(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.H(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hj(s,r,q,a,B.P,J.hY(B.e.gE(p)),p,o,16)}}
A.hD.prototype={
bH(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.H(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hk(s,r,q,a,B.P,J.hY(B.e.gE(p)),p,o,16)}}
A.hE.prototype={
gdk(){return J.ou(B.t.gE(this.y),0,this.geR())},
f5(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
B.t.al(r,12,28,q)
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
i=$.tx()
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
A.hj.prototype={
geR(){return 12}}
A.hk.prototype={
geR(){return 16}}
A.a2.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iu:1}
A.bz.prototype={
aX(){return"ChannelOrder."+this.b}}
A.e5.prototype={
a2(){return new A.e5(new Uint16Array(A.H(this.a)))},
gM(){return B.K},
gk(a){return this.a.length},
gL(){return 1},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cb(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gH(){var s,r=this.a
if(!B.q.gJ(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.at
s=s!=null?s:A.aI()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga_(){return this.gD()/1},
ga1(){return this.a.length===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.e6.prototype={
a2(){return new A.e6(new Float32Array(A.H(this.a)))},
gM(){return B.H},
gk(a){return this.a.length},
gL(){return 1},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gH(){var s=this.a
if(!B.y.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga_(){return this.gD()/1},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.y.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.e7.prototype={
a2(){return new A.e7(new Float64Array(A.H(this.a)))},
gM(){return B.I},
gk(a){return this.a.length},
gL(){return 1},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gH(){var s=this.a
if(!B.ak.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga_(){return this.gD()/1},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.ak.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.e8.prototype={
a2(){return new A.e8(new Int16Array(A.H(this.a)))},
gM(){return B.X},
gk(a){return this.a.length},
gL(){return 32767},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gH(){var s=this.a
if(!B.al.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga_(){return this.gD()/32767},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.al.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.e9.prototype={
a2(){return new A.e9(new Int32Array(A.H(this.a)))},
gM(){return B.Y},
gk(a){return this.a.length},
gL(){return 2147483647},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gH(){var s=this.a
if(!B.a_.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga_(){return this.gD()/2147483647},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.a_.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.ea.prototype={
a2(){return new A.ea(new Int8Array(A.H(this.a)))},
gM(){return B.W},
gk(a){return this.a.length},
gL(){return 127},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gH(){var s=this.a
if(!B.am.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga_(){return this.gD()/127},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.am.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.eb.prototype={
a2(){var s=this.b
s===$&&A.f()
return new A.eb(this.a,s)},
gM(){return B.F},
gL(){return 1},
gS(){return null},
bj(a){var s
if(a<this.a){s=this.b
s===$&&A.f()
s=B.a.aZ(s,7-a)&1}else s=0
return s},
fC(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.f()
this.b=b!==0?(s|B.a.Z(1,a))>>>0:(s&~(B.a.Z(1,a)&255))>>>0},
h(a,b){return this.bj(b)},
m(a,b,c){return this.fC(b,c)},
gH(){return this.bj(0)},
gO(){return this.bj(this.a===2?0:1)},
gN(){return this.bj(this.a===2?0:2)},
gD(){return this.bj(this.a===2?1:3)},
ga_(){return this.bj(this.a===2?1:3)/1},
ga1(){return this.a===2?this.bj(0):A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1,
gk(a){return this.a}}
A.ec.prototype={
a2(){return new A.ec(new Uint16Array(A.H(this.a)))},
gM(){return B.U},
gk(a){return this.a.length},
gL(){return 65535},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gH(){var s=this.a
if(!B.q.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga_(){return this.gD()/65535},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.q.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.ed.prototype={
a2(){var s=this.b
s===$&&A.f()
return new A.ed(this.a,s)},
gM(){return B.G},
gL(){return 3},
gS(){return null},
bk(a){var s
if(a<this.a){s=this.b
s===$&&A.f()
s=B.a.aZ(s,6-(a<<1>>>0))&3}else s=0
return s},
fD(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aI,a)
s=B.aI[a]
r=B.c.v(b)
q=this.b
q===$&&A.f()
this.b=(q&s|B.a.Z(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bk(b)},
m(a,b,c){return this.fD(b,c)},
gH(){return this.bk(0)},
gO(){return this.bk(this.a===2?0:1)},
gN(){return this.bk(this.a===2?0:2)},
gD(){return this.bk(this.a===2?1:3)},
ga_(){return this.bk(this.a===2?1:3)/3},
ga1(){return this.a===2?this.bk(0):A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1,
gk(a){return this.a}}
A.ee.prototype={
a2(){return new A.ee(new Uint32Array(A.H(this.a)))},
gM(){return B.V},
gk(a){return this.a.length},
gL(){return 4294967295},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gH(){var s=this.a
if(!B.t.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga_(){return this.gD()/4294967295},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.t.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.ef.prototype={
a2(){return new A.ef(this.a,new Uint8Array(A.H(this.b)))},
gM(){return B.J},
gL(){return 15},
gS(){return null},
bl(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.aZ(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.aZ(s[1],4-((a&1)<<2))&15}}return s},
ht(a,b){var s,r,q,p
if(a>=this.a)return
s=B.a.V(B.c.v(b),0,15)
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
h(a,b){return this.bl(b)},
m(a,b,c){return this.ht(b,c)},
gH(){return this.bl(0)},
gO(){return this.bl(this.a===2?0:1)},
gN(){return this.bl(this.a===2?0:2)},
gD(){return this.bl(this.a===2?1:3)},
ga_(){return this.bl(this.a===2?1:3)/15},
ga1(){return this.a===2?this.bl(0):A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1,
gk(a){return this.a}}
A.eg.prototype={
a2(){return new A.eg(new Uint8Array(A.H(this.a)))},
gM(){return B.p},
gk(a){return this.a.length},
gL(){return 255},
gS(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gH(){var s=this.a
if(!B.e.gJ(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gD(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
ga_(){return this.gD()/255},
ga1(){var s=this.a,r=s.length
if(r===2)if(!B.e.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ad(this)
return s},
gq(a){return new A.a2(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.h(this).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.eh.prototype={
a2(){return new A.eh(this.a)},
gM(){return B.p},
gk(a){return 4},
gL(){return 255},
gS(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.bn((this.a&B.a.bm(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gH(){return this.h(0,0)},
gO(){return this.h(0,1)},
gN(){return this.h(0,2)},
gD(){return this.h(0,3)},
ga_(){return this.gD()/255},
ga1(){return A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===q.gk(q)){s=b.gF(b)
r=A.q(q,A.h(q).i("d.E"))
s=s===A.y(r)}return s},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
$iJ:1}
A.fD.prototype={
gD(){return 255},
ga_(){return 1},
gk(a){return 3}}
A.aJ.prototype={
aX(){return"Format."+this.b}}
A.fH.prototype={
c4(a){var s=$.tz()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
A(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.S(s,s.r,s.e,A.h(s).i("S<1>")),q=t.S,p=t.r,o=t.N,n=t.b,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.S(l,l.r,l.e,A.h(l).i("S<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.c4(j)+"\n"):m+("\t"+e.c4(j)+": "+i.A(0)+"\n")}for(l=k.b.a,j=new A.S(l,l.r,l.e,A.h(l).i("S<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.u(h))l.m(0,h,new A.cc(A.E(q,p),new A.bL(A.E(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.S(h,h.r,h.e,A.h(h).i("S<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.c4(f)+"\n"):m+("\t"+e.c4(f)+": "+i.A(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aH(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.aj(19789)
a8.aj(42)
a8.aW(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cc(A.E(t.S,t.r),new A.bL(A.E(t.N,t.b))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gJ(q)&&r!=null
if(p){r.m(0,513,A.pS(0))
r.m(0,514,A.pS(q.length))}else if(r!=null){o=r.a
o.aT(0,513)
o.aT(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.S(s,s.r,s.e,A.h(s).i("S<1>"));o.l();){m=o.d
if(m!=="ifd0")B.b.p(n,m)}o=t.N
m=t.S
l=A.E(o,m)
for(k=n.length,j=t.r,i=t.b,h=8,g=0;g<n.length;n.length===k||(0,A.L)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cd(c))}else e.a.aT(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cd(c))}else e.a.aT(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cd(c))}else e.a.aT(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aE(e,e.r,e.e,A.h(e).i("aE<2>"));e.l();){c=e.d
b=c.gb6().a
if(!(b<14))return A.a(B.A,b)
a=B.A[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.S(d,d.r,d.e,A.h(d).i("S<1>")),c=f+".";e.l();){b=e.d
if(!d.u(b))d.m(0,b,new A.cc(A.E(m,j),new A.bL(A.E(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aE(a0,a0.r,a0.e,A.h(a0).i("aE<2>"));b.l();){a0=b.d
a2=a0.gb6().a
if(!(a2<14))return A.a(B.A,a2)
a=B.A[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bD(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.u("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bD(c)}if(e.u("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bD(c)}if(e.u("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bD(c)}d=l.h(0,f)
d.toString
a6.ey(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.aW(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.aW(d)}a6.ez(a8,a5)
for(d=new A.S(e,e.r,e.e,A.h(e).i("S<1>")),c=f+".";d.l();){b=d.d
if(!e.u(b))e.m(0,b,new A.cc(A.E(m,j),new A.bL(A.E(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.ey(a8,a0,b+2+12*a0.a.a+4)
a8.aW(0)
a6.ez(a8,a0)}}if(p)a8.aV(q)
a8.b=a7},
ey(a,b,c){var s,r,q,p,o,n,m=b.a
a.aj(m.a)
for(m=new A.S(m,m.r,m.e,A.h(m).i("S<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gb6()===B.L?B.m:r.gb6()
o=q&&r.gb6()===B.L?1:r.gk(r)
a.aj(s)
a.aj(p.a)
a.aW(o)
s=r.gb6().a
if(!(s<14))return A.a(B.A,s)
n=B.A[s]*r.gk(r)
if(n<=4){r.aH(a)
while(n<4){a.C(0);++n}}else{a.aW(c)
c+=n}}return c},
ez(a,b){var s,r,q
for(s=b.a,s=new A.aE(s,s.r,s.e,A.h(s).i("aE<2>"));s.l();){r=s.d
q=r.gb6().a
if(!(q<14))return A.a(B.A,q)
if(B.A[q]*r.gk(r)>4)r.aH(a)}}}
A.fI.prototype={}
A.bL.prototype={
gJ(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aE(r,r.r,r.e,A.h(r).i("aE<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gJ(0)))return!1}return!0},
h(a,b){var s
A.aB(b)
s=this.a
if(!s.u(b))s.m(0,b,new A.cc(A.E(t.S,t.r),new A.bL(A.E(t.N,t.b))))
s=s.h(0,b)
s.toString
return s}}
A.cc.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.ce.prototype={
aX(){return"IfdValueType."+this.b}}
A.ds.prototype={
A(a){return""},
R(a,b){var s=this
if(b==null)return!1
return b instanceof A.ds&&s.gb6()===b.gb6()&&s.gk(s)===b.gk(b)&&s.gF(s)===b.gF(b)},
gF(a){return 0},
bD(a){}}
A.cd.prototype={
gb6(){return B.m},
gk(a){return this.a.length},
R(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cd){s=this.a
r=b.a
s=s.length===r.length&&A.y(s)===A.y(r)}else s=!1
return s},
gF(a){return A.y(this.a)},
bD(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aH(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.aW(r[s])},
A(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.N(s)
return s}}
A.ih.prototype={}
A.h_.prototype={
aX(){return"JpegChroma."+this.b}}
A.iz.prototype={
fb(a){a=B.a.v(B.a.V(a,1,100))
if(this.Q===a)return
this.h9(a<50?B.c.bd(5000/a):B.a.bd(200-a*2))
this.Q=a},
hX(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gcE()<1||b3.gct()<1||b3.a==null)A.r(A.pT("Cannot encode an empty image"))
s=A.q8(!0)
b2.b9(s,216)
b2.b9(s,224)
s.aj(16)
s.C(74)
s.C(70)
s.C(73)
s.C(70)
s.C(0)
s.C(1)
s.C(1)
s.C(0)
s.aj(1)
s.aj(1)
s.C(0)
s.C(0)
r=b3.e
b2.hE(s,r==null?b3.e=new A.fH(A.E(t.N,t.b)):r)
b2.hD(s)
r=b3.gcE()
q=b3.gct()
b2.b9(s,192)
s.aj(17)
s.C(8)
s.aj(q)
s.aj(r)
s.C(3)
s.C(1)
r=b4===B.ag
s.C(r?17:34)
s.C(0)
s.C(2)
s.C(17)
s.C(1)
s.C(3)
s.C(17)
s.C(1)
b2.hC(s)
b2.b9(s,218)
s.aj(12)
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
p=b3.gcE()
o=b3.gct()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.bJ(b3,g,h,p,o,n,m,l,B.R)
f=b2.e
f===$&&A.f()
e=b2.r
e===$&&A.f()
k=b2.aY(s,n,r,k,f,e)
e=b2.f
e===$&&A.f()
f=b2.w
f===$&&A.f()
j=b2.aY(s,m,q,j,e,f)
i=b2.aY(s,l,q,i,b2.f,b2.w)}}else{r=t.pk
n=J.iw(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.iw(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.iw(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.bJ(b3,g,h,p,o,e,a,a0,B.R)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.bJ(b3,a1,h,p,o,a2,a3,a4,B.R)
a5=n[2]
a6=m[2]
a7=l[2]
b2.bJ(b3,g,f,p,o,a5,a6,a7,B.R)
a8=n[3]
a9=m[3]
b0=l[3]
b2.bJ(b3,a1,f,p,o,a8,a9,b0,B.R)
b2.e0(c,a,a3,a6,a9)
b2.e0(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.f()
a7=b2.r
a7===$&&A.f()
k=b2.aY(s,a8,r,b2.aY(s,a5,r,b2.aY(s,a2,r,b2.aY(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.f()
b0=b2.w
b0===$&&A.f()
j=b2.aY(s,c,q,j,a7,b0)
i=b2.aY(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.b1(s,B.a.Z(1,b1)-1,b1)
b2.b9(s,217)
return J.bk(B.e.gE(s.c),0,s.a)},
bJ(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gM()===B.p){s=a.a
s=(s==null?c:s.gS())==null&&a.gdA()>=3}else s=!1
if(s){s=a.a
this.fv(J.bj(s.gE(s)),a.a.gaA(),a.gdA(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aB(m,n,q)
if(q==null)q=new A.dC()
l=q.gS()
l=l==null?c:l.gM()
k=(l==null?q.gM():l)!==B.p?q.au(B.p):q
j=B.c.v(k.gH())
i=k.gk(k)<3?j:B.c.v(k.gO())
h=k.gk(k)<3?j:B.c.v(k.gN())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.h(0,1)/k.gL():k.ga_()
f=1-g
j=B.a.V(B.c.ao(j*g+a6.h(0,0)*f),0,255)
i=B.a.V(B.c.ao(i*g+a6.h(0,1)*f),0,255)
h=B.a.V(B.c.ao(h*g+a6.h(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
l=s[j]
e=i+256
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+512
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.a.B(l+e+s[d],16)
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
l=B.a.B(d+e+s[l],16)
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
d=B.a.B(l+e+s[d],16)
a5.$flags&2&&A.i(a5)
if(!(p<64))return A.a(a5,p)
a5[p]=d-128}},
fv(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
h=B.a.V(B.c.ao(h*d+a1*c),0,255)
f=B.a.V(B.c.ao(f*d+a2*c),0,255)
e=B.a.V(B.c.ao(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
g=a0[h]
b=f+256
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+512
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.a.B(g+b+a0[a],16)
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
g=B.a.B(a+b+a0[g],16)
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
a=B.a.B(g+b+a0[a],16)
b3.$flags&2&&A.i(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
e0(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.a.a8(r,8)<4?b:c
else q=B.a.a8(r,8)<4?d:e
p=(B.a.a6(B.a.a8(r,32),8)<<4>>>0)+(B.a.a8(r,4)<<1>>>0)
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
b9(a,b){a.C(255)
a.C(b&255)},
h9(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bd((B.c7[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.Z[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bd((B.c_[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.Z[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.Z,i)
f=B.Z[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aJ[h]
c=B.aJ[g]
l&2&&A.i(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.i(k)
k[i]=1/(f*d*c*8);++i}},
c8(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.k2(l,s)},
ha(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
fY(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
o=d5>0?B.c.v(d5+0.5):B.c.v(d5-0.5)
s.$flags&2&&A.i(s)
s[q]=o}return s},
hE(a,b){var s,r
if(b.gJ(0))return
s=A.q8(!1)
b.aH(s)
r=J.bk(B.e.gE(s.c),0,s.a)
this.b9(a,225)
a.aj(r.length+8)
a.aW(1165519206)
a.aj(0)
a.aV(r)},
hD(a){var s,r,q
this.b9(a,219)
a.aj(132)
a.C(0)
for(s=this.a,r=0;r<64;++r)a.C(s[r])
a.C(1)
for(s=this.b,q=0;q<64;++q)a.C(s[q])},
hC(a){var s,r,q,p,o,n,m,l
this.b9(a,196)
a.aj(418)
a.C(0)
for(s=0;s<16;){++s
a.C(B.aT[s])}for(r=0;r<=11;++r)a.C(B.a5[r])
a.C(16)
for(q=0;q<16;){++q
a.C(B.aH[q])}for(p=0;p<=161;++p)a.C(B.aK[p])
a.C(1)
for(o=0;o<16;){++o
a.C(B.aO[o])}for(n=0;n<=11;++n)a.C(B.a5[n])
a.C(17)
for(m=0;m<16;){++m
a.C(B.aL[m])}for(l=0;l<=161;++l)a.C(B.aP[l])},
aY(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.fY(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.Z[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.b1(a,a2.a[0],a2.b[0])
else{n=B.a.geN(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.b1(a,q[n],a2.b[n])
e.b1(a,A.ua(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.b1(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.B(j,4)
for(h=1;h<=i;++h)e.b1(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.geN(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.b1(a,q[f],p[f])
e.b1(a,g>0?g:g+B.a.Z(1,n)-1,n)
l=k+1}if(m!==63)e.b1(a,q[0],p[0])
return s},
b1(a,b,c){var s,r,q=this
q.as=(B.a.Z(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.aZ(q.as,s)&255
a.C(r)
if(r===255)a.C(0)}q.as=(q.as&B.a.Z(1,s)-1)>>>0}}
A.k2.prototype={
gk(a){return this.b}}
A.im.prototype={
aX(){return"FrameType."+this.b}}
A.eo.prototype={
fk(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.b.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.e(A.pT("An Image can only have 1-4 channels."))
if(a8===3)a9=B.ac
else if(a8===4)a9=B.ab
else{s=a8===1?B.aA:B.az
a9=s}if(a8===1)a9=B.aA
else if(a8===2)a9=B.az
else if(a8===3){if(a9!==B.ac&&a9!==B.ay)a9=B.ac}else if(a8===4)if(a9!==B.av&&a9!==B.ab&&a9!==B.aw&&a9!==B.ax)a9=B.ab
if(b4<0||a5<0)A.r(A.aN("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.fM(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bj(s.gE(s))
q=J.bk(b,c,null)
if(a1===B.F)b2=B.c.aM(b4*a8/8)
else if(a1===B.G){s=B.c.aM(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.J)s=B.c.aM(s/2)
else{p=B.cn.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaA()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.al(r,m,m+n,A.Z(q,l,l+n))
if(a8===3&&a9===B.ay)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gH()
j.sH(j.gN())
j.sN(i)}else{s=a8===4
if(s&&a9===B.aw)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gH()
h=j.gO()
g=j.gN()
j.sH(j.gD())
j.sO(g)
j.sN(h)
j.sD(i)}else if(s&&a9===B.ax)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gH()
h=j.gO()
g=j.gN()
j.sH(j.gD())
j.sO(i)
j.sN(h)
j.sD(g)}else if(s&&a9===B.av)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gH()
h=j.gO()
g=j.gN()
f=j.gD()
j.sH(g)
j.sO(h)
j.sN(i)
j.sD(f)}}},
fM(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aM(a*d/8)
r=new A.ep(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aM(a/8)
r=new A.ep(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aM(a*(d<<1>>>0)/8)
r=new A.er(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aM(a/4)
r=new A.er(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aM(a*1.5):B.c.aM(a/2)
r=new A.es(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aM(a/2)
r=new A.es(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.et(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.et(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.eq(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.eq(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.fR(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.fQ(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.fO(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.fP(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.fL(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.fM(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.fN(new Float64Array(a*b*4*d),a,b,d)
break}},
A(a){var s=this
return"Image("+s.gcE()+", "+s.gct()+", "+s.gM().b+", "+s.gdA()+")"},
gcE(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gct(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gM(){var s=this.a
s=s==null?null:s.gM()
return s==null?B.p:s},
gq(a){var s=this.a
return s.gq(s)},
gdA(){var s=this.a
s=s==null?null:s.gS()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aK.prototype={
gS(){return null}}
A.fL.prototype={
gM(){return B.K},
gE(a){return B.q.gE(this.d)},
gaA(){return this.a*this.c*2},
gq(a){return A.qa(this)},
gk(a){return this.d.byteLength},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cO)||c.d!==this)c=A.qa(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.fM.prototype={
gM(){return B.H},
gE(a){return B.y.gE(this.d)},
gq(a){return A.qb(this)},
gk(a){return this.d.byteLength},
gaA(){return this.a*this.c*4},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cP)||c.d!==this)c=A.qb(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.fN.prototype={
gM(){return B.I},
gE(a){return B.ak.gE(this.d)},
gk(a){return this.d.byteLength},
gq(a){return A.qc(this)},
gaA(){return this.a*this.c*8},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cQ)||c.d!==this)c=A.qc(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.fO.prototype={
gM(){return B.X},
gE(a){return B.al.gE(this.d)},
gq(a){return A.qd(this)},
gk(a){return this.d.byteLength},
gaA(){return this.a*this.c*2},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cR)||c.d!==this)c=A.qd(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.fP.prototype={
gM(){return B.Y},
gE(a){return B.a_.gE(this.d)},
gaA(){return this.a*this.c*4},
gq(a){return A.qe(this)},
gk(a){return this.d.byteLength},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cS)||c.d!==this)c=A.qe(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.fQ.prototype={
gM(){return B.W},
gE(a){return B.am.gE(this.d)},
gaA(){return this.a*this.c},
gq(a){return A.qf(this)},
gk(a){return this.d.byteLength},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cT)||c.d!==this)c=A.qf(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.ep.prototype={
iE(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.hV()
this.d=s},
gM(){return B.F},
gk(a){var s=this.d
s===$&&A.f()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?1:s},
gE(a){var s=this.d
s===$&&A.f()
return B.e.gE(s)},
gq(a){return A.qg(this)},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cU)||c.f!==this)c=A.qg(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.a.B(s,3)
c.d=s&7
return c},
A(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gaA(){return this.e},
gS(){return this.f}}
A.eq.prototype={
gM(){return B.U},
gE(a){return B.q.gE(this.d)},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?65535:s},
gaA(){return this.a*this.c*2},
gq(a){return A.qh(this)},
gk(a){return this.d.byteLength},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cV)||c.d!==this)c=A.qh(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gS(){return this.e}}
A.er.prototype={
iF(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.hV()
this.d=s},
gM(){return B.G},
gE(a){var s=this.d
s===$&&A.f()
return B.e.gE(s)},
gq(a){return A.qi(this)},
gk(a){var s=this.d
s===$&&A.f()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?3:s},
aB(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cW)||c.f!==this)c=A.qi(this)
c.a=a
c.b=b
s=c.geO()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.a.B(q,3)
c.d=q&7
return c},
A(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaA(){return this.e},
gS(){return this.f}}
A.fR.prototype={
gM(){return B.V},
gE(a){return B.t.gE(this.d)},
gaA(){return this.a*this.c*4},
gq(a){return A.qj(this)},
gk(a){return this.d.byteLength},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cX)||c.d!==this)c=A.qj(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.es.prototype={
iG(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.hV()
this.d=s},
gM(){return B.J},
gE(a){var s=this.d
s===$&&A.f()
return B.e.gE(s)},
gq(a){return A.qk(this)},
gk(a){var s=this.d
s===$&&A.f()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?15:s},
aB(a,b,c){var s,r,q
if(c==null||!(c instanceof A.cY)||c.e!==this)c=A.qk(this)
c.a=a
c.b=b
s=c.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.a.B(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.a.B(a*r,3)}c.c=s
s=a*r
c.d=r>7?s&4:s&7
return c},
A(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gaA(){return this.e},
gS(){return this.f}}
A.et.prototype={
gM(){return B.p},
gE(a){return B.e.gE(this.d)},
gaA(){return this.a*this.c},
gq(a){return A.ql(this)},
gk(a){return this.d.byteLength},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?255:s},
aB(a,b,c){var s,r
if(c==null||!(c instanceof A.cZ)||c.d!==this)c=A.ql(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gS(){return this.e}}
A.cO.prototype={
a2(){var s=this
return new A.cO(s.a,s.b,s.c,s.d)},
gM(){return B.K},
gk(a){return this.d.c},
gS(){return null},
gL(){return 1},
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
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cb(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gH(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.at
r=r!=null?r:A.aI()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sH(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cb(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.at
s=s!=null?s:A.aI()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.at
s=s!=null?s:A.aI()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cb(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cb(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.at
s=s!=null?s:A.aI()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.at
s=s!=null?s:A.aI()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cb(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cb(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gD(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.at
s=s!=null?s:A.aI()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.at
s=s!=null?s:A.aI()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sD(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cb(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cb(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga_(){return this.gD()/1},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cO){s=A.q(n,A.h(n).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=J.G(b)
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
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cP.prototype={
a2(){var s=this
return new A.cP(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gS(){return null},
gL(){return 1},
gM(){return B.H},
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
gH(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sH(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gO(){var s=this.d,r=s.c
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
sO(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gN(){var s=this.d,r=s.c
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
sN(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gD(){var s=this.d,r=s.c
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
sD(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga_(){return this.gD()/1},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cP){s=A.q(n,A.h(n).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=J.G(b)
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
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cQ.prototype={
a2(){var s=this
return new A.cQ(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gS(){return null},
gL(){return 1},
gM(){return B.I},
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
gH(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sH(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gO(){var s=this.d,r=s.c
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
sO(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gN(){var s=this.d,r=s.c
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
sN(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gD(){var s=this.d,r=s.c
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
sD(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga_(){return this.gD()/1},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cQ){s=A.q(n,A.h(n).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=J.G(b)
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
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cR.prototype={
a2(){var s=this
return new A.cR(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gS(){return null},
gL(){return 32767},
gM(){return B.X},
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
r=B.c.v(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gH(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sH(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.v(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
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
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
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
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gD(){var s=this.d,r=s.c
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
sD(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga_(){return this.gD()/32767},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cR){s=A.q(n,A.h(n).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=J.G(b)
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
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cS.prototype={
a2(){var s=this
return new A.cS(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gS(){return null},
gL(){return 2147483647},
gM(){return B.Y},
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
r=B.c.v(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gH(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sH(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.v(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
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
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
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
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gD(){var s=this.d,r=s.c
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
sD(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga_(){return this.gD()/2147483647},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cS){s=A.q(n,A.h(n).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=J.G(b)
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
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cT.prototype={
a2(){var s=this
return new A.cT(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gS(){return null},
gL(){return 127},
gM(){return B.W},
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
r=B.c.v(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gH(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sH(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.v(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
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
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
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
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gD(){var s=this.d,r=s.c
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
sD(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga_(){return this.gD()/127},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cT){s=A.q(n,A.h(n).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=J.G(b)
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
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cU.prototype={
a2(){var s=this
return new A.cU(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gS(){return this.f.f},
gL(){var s=this.f.f
s=s==null?null:s.gL()
return s==null?1:s},
gM(){return B.F},
gn(){return this},
l(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.a.B(q,3)}q=r.c
p=p.d
p===$&&A.f()
return q<p.byteLength},
d5(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.f()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.aZ(s[q],p)&1},
ap(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.d5(a):0
else s=r.c2(this.d5(0),a)
return s},
bL(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.f()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.V(B.c.v(b),0,1)
if(!(r>=0&&r<8))return A.a(B.aN,r)
o=B.aN[r]
n=B.a.Z(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.ap(b)},
m(a,b,c){return this.bL(b,c)},
gH(){return this.ap(0)},
sH(a){this.bL(0,a)},
gO(){return this.f.c===2?this.ap(0):this.ap(1)},
sO(a){this.bL(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.ap(0):this.ap(2)},
sN(a){this.bL(this.f.c===2?0:2,a)},
gD(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c3(s.d5(0))
else{q=r.c
if(q===2)r=s.ap(1)
else r=q<4?r.gL():s.ap(3)}return r},
sD(a){this.bL(this.f.c===2?1:3,a)},
ga_(){return this.gD()/this.f.gL()},
ga1(){return this.f.c===2?this.ap(0):A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cU){s=A.q(p,A.h(p).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.ap(0)!==s.h(b,0))return!1
if(q>1){if(p.ap(1)!==s.h(b,1))return!1
if(q>2){if(p.ap(2)!==s.h(b,2))return!1
if(q>3)if(p.ap(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cV.prototype={
a2(){var s=this
return new A.cV(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gS(){return this.d.e},
gL(){var s=this.d.e
s=s==null?null:s.gL()
return s==null?65535:s},
gM(){return B.U},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aI(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.c2(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aI(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.v(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gH(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.f8(r[s])
r=s}return r},
sH(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.v(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s,r=this,q=r.d,p=q.e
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
s=p.f7(q[s])
q=s}return q},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s,r=this,q=r.d,p=q.e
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
s=p.f6(q[s])
q=s}return q},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gD(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>3){q=q.d
p=r.c+3
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=q.gL()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.c3(q[s])
q=s}return q},
sD(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga_(){return this.gD()/this.d.gL()},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cV){s=A.q(p,A.h(p).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.aI(0)!==s.h(b,0))return!1
if(q>1){if(p.aI(1)!==s.h(b,1))return!1
if(q>2){if(p.aI(2)!==s.h(b,2))return!1
if(q>3)if(p.aI(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cW.prototype={
a2(){var s=this
return new A.cW(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gS(){return this.f.f},
gL(){var s=this.f.f
s=s==null?null:s.gL()
return s==null?3:s},
gM(){return B.G},
geO(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.geO()
s.d=r&7
s.c=s.e+B.a.B(r,3)}r=s.c
q=q.d
q===$&&A.f()
return r<q.length},
d6(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.f()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aZ(s[r],q)&3},
aq(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.d6(a):0
else s=r.c2(this.d6(0),a)
return s},
bM(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.f()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.V(B.c.v(b),0,3)
o=B.a.B(r,1)
if(!(o<4))return A.a(B.aG,o)
n=B.aG[o]
o=B.a.Z(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aq(b)},
m(a,b,c){return this.bM(b,c)},
gH(){return this.aq(0)},
sH(a){this.bM(0,a)},
gO(){return this.f.c===2?this.aq(0):this.aq(1)},
sO(a){this.bM(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.aq(0):this.aq(2)},
sN(a){this.bM(this.f.c===2?0:2,a)},
gD(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c3(s.d6(0))
else{q=r.c
if(q===2)r=s.aq(1)
else r=q<4?r.gL():s.aq(3)}return r},
sD(a){this.bM(this.f.c===2?1:3,a)},
ga_(){return this.gD()/this.f.gL()},
ga1(){return this.f.c===2?this.aq(0):A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cW){s=A.q(p,A.h(p).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.aq(0)!==s.h(b,0))return!1
if(q>1){if(p.aq(1)!==s.h(b,1))return!1
if(q>2){if(p.aq(2)!==s.h(b,2))return!1
if(q>3)if(p.aq(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cX.prototype={
a2(){var s=this
return new A.cX(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gS(){return null},
gL(){return 4294967295},
gM(){return B.V},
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
r=B.c.v(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gH(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sH(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.v(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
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
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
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
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gD(){var s=this.d,r=s.c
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
sD(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga_(){return this.gD()/4294967295},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cX){s=A.q(n,A.h(n).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=J.G(b)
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
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cY.prototype={
a2(){var s=this
return new A.cY(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gS(){return this.e.f},
gL(){var s=this.e.f
s=s==null?null:s.gL()
return s==null?15:s},
gM(){return B.J},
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
o===$&&A.f()
return s<o.length},
d7(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.f()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.aZ(s[r],q)&15},
ar(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.d7(a):0
else s=r.c2(this.d7(0),a)
return s},
bN(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.f()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.V(B.c.v(b),0,15)
o=r===4?15:240
n=B.a.Z(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.ar(b)},
m(a,b,c){return this.bN(b,c)},
gH(){return this.ar(0)},
sH(a){this.bN(0,a)},
gO(){return this.e.c===2?this.ar(0):this.ar(1)},
sO(a){this.bN(this.e.c===2?0:1,a)},
gN(){return this.e.c===2?this.ar(0):this.ar(2)},
sN(a){this.bN(this.e.c===2?0:2,a)},
gD(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.c3(s.d7(0))
else{q=r.c
if(q===2)r=s.ar(1)
else r=q<4?r.gL():s.ar(3)}return r},
sD(a){this.bN(this.e.c===2?1:3,a)},
ga_(){return this.gD()/this.e.gL()},
ga1(){return this.e.c===2?this.ar(0):A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cY){s=A.q(p,A.h(p).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){q=p.e.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.ar(0)!==s.h(b,0))return!1
if(q>1){if(p.ar(1)!==s.h(b,1))return!1
if(q>2){if(p.ar(2)!==s.h(b,2))return!1
if(q>3)if(p.ar(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.cZ.prototype={
a2(){var s=this
return new A.cZ(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gS(){return this.d.e},
gL(){var s=this.d.e
s=s==null?null:s.gL()
return s==null?255:s},
gM(){return B.p},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aI(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.c2(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aI(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.v(B.c.V(c,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gH(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.f8(r[s])
r=s}return r},
sH(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.v(B.c.V(a,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s,r=this,q=r.d,p=q.e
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
s=p.f7(q[s])
q=s}return q},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.v(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s,r=this,q=r.d,p=q.e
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
s=p.f6(q[s])
q=s}return q},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.v(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.v(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gD(){var s,r=this,q=r.d,p=q.e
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
s=p.c3(q[s])
q=s}return q},
sD(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.v(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga_(){return this.gD()/this.d.gL()},
ga1(){return this.d.c===2?this.gH():A.ad(this)},
gq(a){return new A.a2(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cZ){s=A.q(p,A.h(p).i("d.E"))
s=A.y(s)
r=A.q(b,A.h(b).i("d.E"))
return s===A.y(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.G(b)
if(s.gk(b)!==q)return!1
if(p.aI(0)!==s.h(b,0))return!1
if(q>1){if(p.aI(1)!==s.h(b,1))return!1
if(q>2){if(p.aI(2)!==s.h(b,2))return!1
if(q>3)if(p.aI(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.h(this).i("d.E"))
return A.y(s)},
au(a){return A.bw(this,null,a,null)},
$iu:1,
$iJ:1,
$iw:1}
A.dC.prototype={
a2(){return new A.dC()},
gk(a){return 0},
gL(){return 0},
gM(){return B.p},
gS(){return null},
h(a,b){return 0},
m(a,b,c){},
gH(){return 0},
sH(a){},
gO(){return 0},
sO(a){},
gN(){return 0},
sN(a){},
gD(){return 0},
sD(a){},
ga_(){return 0},
ga1(){return 0},
gn(){return this},
l(){return!1},
R(a,b){if(b==null)return!1
return b instanceof A.dC},
gF(a){return 0},
gq(a){return new A.a2(this)},
au(a){return this},
$iu:1,
$iJ:1,
$iw:1}
A.iq.prototype={
A(a){return"ImageException: "+this.a}}
A.iM.prototype={
C(a){var s,r=this,q=r.a
if(q===r.c.length)r.ed(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
aV(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.ed(r)
r=p.c
q=p.a
B.e.al(r,q,q+s,a)
p.a+=s},
aj(a){var s=this
if(s.b){s.C(B.a.B(a,8)&255)
s.C(a&255)
return}s.C(a&255)
s.C(B.a.B(a,8)&255)},
aW(a){var s=this
if(s.b){s.C(B.a.B(a,24)&255)
s.C(B.a.B(a,16)&255)
s.C(B.a.B(a,8)&255)
s.C(a&255)
return}s.C(a&255)
s.C(B.a.B(a,8)&255)
s.C(B.a.B(a,16)&255)
s.C(B.a.B(a,24)&255)},
ed(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.al(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.K.prototype={
aX(){return"PdfEditReason."+this.b}}
A.dZ.prototype={
dl(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.oq(),b0=$.t9(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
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
r=A.c9(b6,0)
q=A.c9(b6,4)
p=A.c9(b6,8)
o=A.c9(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.c9(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.c9(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.c9(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.c9(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.i3(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.c5()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.c5()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.c5()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.c5()
o=(g^d)>>>0
A.i1(b6,k,a2)
A.i1(b6,j,a3)
A.i1(b6,i,a4)
A.i1(b6,h,o)}}}
A.i3.prototype={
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
$S:35}
A.i0.prototype={
$1(a){var s,r,q,p=$.oq(),o=a>>>24,n=p.length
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
A.i2.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:12}
A.fB.prototype={
A(a){return this.b.A(0)},
f_(a,b,c){var s=this,r=s.a.bs(a,b),q=r.a,p=r.b,o=new A.ic(),n=new A.ib()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cw(a,b){return this.f_(a,b,0)},
hV(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.i8(b)+" RG "+B.c.aF(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.L)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.f_(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.ah(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.b.cJ(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.R("Pattern matching error"))
if(typeof f!=="number")return f.P()
if(typeof h!=="number")return A.P(h)
if(typeof i!=="number")return i.P()
if(typeof g!=="number")return A.P(g)
e.bK(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.ah(o[l],B.b.gT(o),"l")
s.a+="S\n"}},
hT(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.i8(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.L)(a),++q){p=a[q]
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
if(typeof k!=="number")return k.a9()
p=B.c.aF(B.c.V(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.P()
p=m+k*c
A.a7(j)
this.ah(j,p,"m")
if(typeof l!=="number")return A.P(l)
this.ah(j+l,p,"l")
s.a+="S\n"}},
hU(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.e(A.R("Pattern matching error"))
n=new A.i9(f)
m=new A.ia(f)
h.cw(s,q)
h.cw(f.d+f.b,f.c+f.a)
s=h.b
r=A.i8(b)+" rg "+A.i8(A.tV(b))+" RG "+B.c.aF(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.ah(A.a7(r),A.a7(q),"m")
q=n.$1(16)
r=m.$1(1)
h.ah(A.a7(q),A.a7(r),g)
h.bK(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.ah(A.a7(r),A.a7(q),g)
h.bK(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.ah(A.a7(q),A.a7(r),g)
r=n.$1(5)
q=m.$1(19)
h.ah(A.a7(r),A.a7(q),g)
q=n.$1(5)
r=m.$1(15)
h.ah(A.a7(q),A.a7(r),g)
r=n.$1(4)
q=m.$1(15)
h.ah(A.a7(r),A.a7(q),g)
h.bK(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.ah(A.a7(q),A.a7(r),g)
h.bK(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dg,B.dh,B.df],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.ah(A.a7(j),A.a7(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.ah(A.a7(p),A.a7(i),g)}s.a+="S\n"},
bK(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.ah(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.ah(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.ah(c,d,"c")},
ah(a,b,c){var s,r,q
this.c=new A.F(a,b)
s=this.a.bs(a,b)
r=this.b
q=B.c.aF(s.a,3)+" "+B.c.aF(s.b,3)+" "+c+"\n"
r.a+=q}}
A.ic.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:49}
A.ib.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:49}
A.i9.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:13}
A.ia.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:13}
A.nZ.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.d)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cs(m))B.b.I(l,a.X(m,new A.nY(o,m),n))
return l},
$S:30}
A.nY.prototype={
$1(a){return A.wr(this.a,a,this.b)},
$S:123}
A.mF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.bE)
s=A.E(h,t.hW)
r=new A.mG(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.L)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.b.p(r.$1(B.c.v(A.am(n))).a,o)}for(h=this.b.gb3(),q=h.a,n=A.h(h),h=new A.cK(q.gq(q),h.b,n.i("cK<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.rp(l)
if(!q.G(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.c3(q,q.r,A.h(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.rp(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a0(0,new A.mE(a))
return a.ak()},
$S:7}
A.mG.prototype={
$1(a){var s,r
this.a.bS(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cs(A.b([],t.kG),A.E(r,t.N),A.ap(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:103}
A.mE.prototype={
$2(a,b){return A.vt(this.a,A.k(a),t.hW.a(b))},
$S:102}
A.cs.prototype={}
A.bt.prototype={
gcL(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.dV()
r.d=s
q=s}return q},
gc0(){var s=this.gcL(),r=B.aj.h(0,s)
if(r==null)s=B.dq.G(0,s)?"other":null
else s=r
return s},
geP(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gcL()!==3&&!s.cq("Cap")},
cq(a){return!J.z(A.dB(this.a,a,new A.jv(this),t.S),0)},
cC(a){return A.dB(this.a,a,new A.jH(this),t.N)},
bE(a,b){return!J.z(A.dB(this.a,a,new A.jB(this,b),t.S),0)},
geU(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gik(){return A.dA(this.a,new A.jy(this))},
dz(a){var s,r=this.a,q=t.S,p=A.dB(r,a,new A.jx(this),q)
if(J.z(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.k(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bf()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.k(p)],t.a),t.n)}},
ir(a){var s,r,q=null,p=this.a,o=A.ae(p,16,new A.jz(this),t.H),n=J.G(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.e(A.R("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bU(s,l,k,j)
r=a.be(Math.min(A.aT(s),A.aT(k)),Math.max(A.aT(l),A.aT(j)))
if(typeof s!=="number")return s.bw()
if(typeof k!=="number")return A.P(k)
if(typeof l!=="number")return l.bw()
if(typeof j!=="number")return A.P(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
ii(a){var s,r,q,p,o,n,m=A.b([],t.m)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.ae(s,32,new A.jw(this,n,a),o))
return m},
fe(a){var s,r,q,p,o,n,m,l=new A.jD(this,a),k=A.b([],t.m)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.an(n)
if(m!==0)k.push(n)}return k},
gfd(){return A.ae(this.a,12,new A.jC(this),t.V)},
iw(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.ae(s,16,new A.jF(this),r)},
bz(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cq(p))o.bE(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.jv.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.jH.prototype={
$1(a){var s=this.a
return A.dA(s.a,new A.jG(s,a))},
$S:19}
A.jG.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:6}
A.jB.prototype={
$1(a){var s=this.a
return A.oI(s.a,this.b,new A.jA(s,a),t.S)},
$S:1}
A.jA.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.jy.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:6}
A.jx.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.jz.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bp(r,a,4)},
$S:8}
A.jw.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bp(f,a,8)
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
B.b.bh(j)
i=A.b([r,p,n,l],g)
B.b.bh(i)
return this.c.bU(B.b.ga3(j),B.b.ga3(i),B.b.gT(j),B.b.gT(i))},
$S:8}
A.jD.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.ae(n,m*8,new A.jE(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.G(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.be(s.h(l,q),s.h(l,q+1))
B.b.I(n,A.b([p.a,p.b],o))}return n},
$S:8}
A.jE.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bp(r,a,q*2)},
$S:8}
A.jC.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.b.gT(A.bp(q,a,3))
r=A.ak("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s").dn(r.gik())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.x7(s)},
$S:38}
A.jF.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.ag(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.m_.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gc0()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cq("IRT")
r=a.dz("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cC("Contents")
p=A.ak("\\r\\n|\\r")
o=A.aZ(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.ir(n)
l=a.ii(n)
n=a.fe(n)
k=e==="drawing"?a.gfd():1
j=a.iw()
i=a.cC("T")
h=A.rs(a.cC("M"))
if(h==null)h=A.rs(a.cC("CreationDate"))
g.c.m(0,q,A.ai(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.geP(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:9}
A.l3.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.cj(new A.Y(r,A.h(r).i("Y<1>")),j),r.I(0,s.a),r=A.c3(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.a4)
if(!A.hO(l,a,p,new A.l0(s,p)))throw A.e(B.a4)}r=s.a
if(r.a!==0)A.wv(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.r(new A.cg("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.aY(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.L)(k),++n)A.v9(l,a,o,k[n])},
$S:3}
A.l0.prototype={
$1(a){var s,r,q,p
if(a.gc0()==null)throw A.e(B.a4)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.geP())A.r(B.bB)
r=A.ak("\\r\\n|\\n")
q=!1
if(a.bE("Contents",A.aZ(s,r,"\r")))if(a.bE("M",A.rA(new A.b1(Date.now(),0,!1)))){if(a.cq("RC")){p=B.b6.fJ(s,0,s.length)
r=p==null?s:p
r=a.bE("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.aZ(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.r(B.bw)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.bl)},
$S:9}
A.l4.prototype={
$1(a){return J.z(t.d2.a(a).h(0,"kind"),"highlight")},
$S:91}
A.m4.prototype={
$1(a){var s,r,q,p=this,o=a.dz(a.gcL()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.dz("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:9}
A.m5.prototype={
$2(a,b){A.k(a)
return A.k(b)-a},
$S:6}
A.m6.prototype={
$1(a){return a.bz(0)},
$S:9}
A.kQ.prototype={
$1(a){return B.aj.h(0,A.k(a))===this.a},
$S:0}
A.kR.prototype={
$0(){return A.r(B.v)},
$S:45}
A.kS.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.a.a6(J.an(this.c),2)],t.a),t.S)+1},
$S:1}
A.kT.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.kU.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.kV.prototype={
$2(a,b){A.aB(a)
A.aB(b)
if(b.length!==0&&!this.a.bE(a,b))throw A.e(B.v)},
$S:83}
A.kW.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.lt.prototype={
$1(a){return this.a.X(this.b,new A.lv(this.c,t.aG.a(a)),t.o)},
$S:80}
A.lv.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.hO(s,a,o,new A.lu(p,o))},
$S:2}
A.lu.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:9}
A.lr.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gc0()==null||b.geU())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:43}
A.ls.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.geU())throw A.e(B.v)},
$S:43}
A.lZ.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bi(s==null?""+b:s,null)},
$S:6}
A.lE.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.dz.prototype={}
A.kl.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.bo)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.aj(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
cG(a,b){var s=this.e,r=new A.F(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).X(b,new A.km(this),t.R)
s.m(0,r,q)
s=q}else s=q
return s},
bc(){var s,r,q,p,o,n,m,l,k=this.c
k=A.q(new A.au(k,A.h(k).i("au<2>")),t.nP)
B.b.I(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.L)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.aT(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.km.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.aY(s,a)},
$S:14}
A.lb.prototype={
$1(a){return A.k(a)+1},
$S:1}
A.lc.prototype={
$0(){return 0},
$S:11}
A.le.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.fn(r.b,a,r.c,null)
s=A.W(a)
B.b.I(r.d,new A.az(a,s.i("c(1)").a(new A.lk(r.a)),s.i("az<1,c>")))},
$S:21}
A.lk.prototype={
$1(a){var s
A.k(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.lf.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.G(a)
if(s.gJ(a))return
A.wO(r.b,r.c,a,new A.lg(a,r.d),b)
B.b.I(r.e,s.aR(a,new A.lh(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:73}
A.lg.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.G(s),q=0;q<r.gk(s);++q)p.push(q)
A.fn(a,p,this.b,null)},
$S:18}
A.lh.prototype={
$1(a){var s
A.k(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.li.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.br(a)
for(r=A.W(s),q=r.c,r=r.i("bW<1>"),p=0;p<s.length;p+=20){o=new A.bW(s,p,null,r)
o.dL(s,p,null,q)
b.$1(o.cB(0,20).br(0))}},
$S:71}
A.lj.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.ab(a),q=r.gq(a),p=n.b;q.l();){o=q.gn()
if(!p.G(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.bt(a,p.gbT(p)),n.d)},
$S:70}
A.ld.prototype={
$1(a){var s,r
t.L.a(a)
s=A.wQ(this.a,a)
r=A.W(a)
B.b.I(this.b,new A.a_(a,r.i("p(1)").a(new A.la(s)),r.i("a_<1>")))
this.c.$2$isTidy(s,!0)},
$S:21}
A.la.prototype={
$1(a){return!J.pC(this.a,A.k(a))},
$S:0}
A.mt.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(O)").a(c)
return A.a8(A.dy(this.a),new A.mu(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:69}
A.mu.prototype={
$1(a){A.fn(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(O)")}}
A.ms.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.G(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.rI(a,n)
if(a.X(n,new A.mp(q),p))B.b.p(c,n)
A.rM(a,n,null)}m=a.ak()
p=e.d
l=e.e
k=A.t4(m,new A.mq(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.aj(o.a,new A.bd(k,null))
B.b.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.C(p.$1$3(j,c,new A.mr(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.fn(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.rF(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:18}
A.mp.prototype={
$1(a){return A.nr(this.a,a)},
$S:0}
A.mq.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.mo(),t.p)},
$S:12}
A.mo.prototype={
$1(a){return a.ak()},
$S:7}
A.mr.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.aP(this.a,0,t.S),r=J.C(s.a),q=s.b,s=new A.X(r,q,A.h(s).i("X<1>")),p=this.b,o=this.c,n=J.G(o);s.l();){m=s.c
m=m>=0?new A.F(q+m,r.gn()):A.r(A.V())
l=m.b
m=A.fq(a,m.a,!1)
k=A.fq(p,n.h(o,l),!0)
if(!A.rR(A.pj(m),A.pj(k)))j.push(l)}return j},
$S:22}
A.mx.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.fn(p,o,a,null)
s=A.r3(a)
if(s===0)return B.ai
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.fq(a,q,!1))
for(q=0;q<o.length;++q)A.rI(a,q)
return A.a8(A.dy(p.a),new A.mw(a,o,s,r),t.L)},
$S:22}
A.mw.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.fn(m.a,k,a,null)
if(A.r3(a)===m.c)return B.ai
l=A.b([],l)
for(k=A.aP(s,0,t.S),s=J.C(k.a),q=k.b,k=new A.X(s,q,A.h(k).i("X<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.F(q+o,s.gn()):A.r(A.V())
r=o.a
n=A.fq(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.t5(n,p[r]))l.push(o.b)}return l},
$S:22}
A.lF.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.an(s.d),s.e],t.a),t.S)},
$S:1}
A.m8.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.X(p,new A.m7(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.z(r,0))throw A.e(B.aD)
try{n.j("FPDFPage_InsertObject",A.b([a,A.lV(n,r,s.bq(0,s.gbp()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.r(B.z)}finally{m.j("FPDF_CloseXObject",A.b([A.k(r)],l),t.n)}},
$S:2}
A.m7.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.aY(s,a)},
$S:66}
A.lo.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.nr(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gW()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gW()],s),r)
this.b.p(0,this.c)},
$S:3}
A.lA.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.ae(q,16,new A.lz(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.a.a8(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.lz.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:3}
A.m3.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.e(B.ae)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.E(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.aP(m,0,l),j=J.C(k.a),i=k.b,k=new A.X(j,i,A.h(k).i("X<1>"));k.l();){h=k.c
h=h>=0?new A.F(i+h,j.gn()):A.r(A.V())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.m(0,f.b,g)
else B.b.p(n,g)}if(!(m.length===q&&new A.aD(p,p.$ti.i("aD<1,2>")).ae(0,new A.m1()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.hM(e))k.push(e)
d=A.pW(new A.a_(k,t.gw.a(p.gbo()),t.o4),a6)
if(d!=null)throw A.e(A.ba(B.cZ,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.e(A.ba(B.d_,a2,a2,B.f,a2,B.b.ga3(k)+1))
if(k.length!==0)return A.oZ(s,m)}c=A.r2(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.b.I(a3,c)
b=A.rq(a7,a3)
a3=A.cj(n,a6)
a3.I(0,b)
for(a4=A.aP(m,0,l),a5=J.C(a4.a),a6=a4.b,a4=new A.X(a5,a6,A.h(a4).i("X<1>"));a4.l();){o=a4.c
o=o>=0?new A.F(a6+o,a5.gn()):A.r(A.V())
a=o.a
f=o.b
a0=f.c
if(!a3.G(0,a)&&B.a.a8(a0,4)===0)continue
A.r8(a7,a,s.cG(f.a,f.b),a0)}a1=b.a===0?a7.ak():A.xC(a7.ak(),new A.m2(s))
a3=s.c
return A.t8(a1,a7,new A.au(a3,A.h(a3).i("au<2>")))},
$S:7}
A.m1.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:64}
A.m2.prototype={
$0(){var s=this.a
return A.a8(A.aj(s.a,B.b.ga3(s.b)),new A.m0(),t.p)},
$S:12}
A.m0.prototype={
$1(a){return a.ak()},
$S:7}
A.lY.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.ly.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.rq(a,A.r2(o,n,A.cG(n.length,t.S),a,!0))
for(n=A.aP(n,0,t.aK),s=J.C(n.a),r=n.b,n=new A.X(s,r,A.h(n).i("X<1>"));n.l();){q=n.c
q=q>=0?new A.F(r+q,s.gn()):A.r(A.V())
p=q.b
A.r8(a,q.a,o.cG(p.a,p.b),p.c)}o=o.c
return A.t8(a.ak(),a,new A.au(o,A.h(o).i("au<2>")))},
$S:7}
A.en.prototype={}
A.bC.prototype={
i6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.j3(e,this)
p=new A.j4(e,this)
o=J.G(a)
n=Math.max(J.pD(q.$1(o.h(a,0))),0)
m=Math.min(J.pB(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.pD(p.$1(o.h(a,1))),0)
k=Math.min(J.pB(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.j2.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.G(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.e(A.R("Pattern matching error"))
n.toString
r=B.c.v(A.am(n))
q=A.b([],t.u)
p.toString
s=J.C(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.am(m))}s=this.a
o.toString
l=B.c.v(A.am(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bC(r,q,s[l])},
$S:61}
A.j3.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:13}
A.j4.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:13}
A.fj.prototype={
gi7(){return""+this.c+":"+this.d},
gc0(){var s=B.k.h(0,this.f)
s.toString
return s},
gic(){var s=this.f,r=B.k.h(0,s)
r.toString
if(r!=="comboBox"){s=B.k.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gbW(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gW(),q.e],t.a),t.S)
q.r!==$&&A.dV()
q.r=r
p=r}return p},
gdv(){return(this.gbW()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
geY(){var s=B.k.h(0,this.f)
s.toString
return s==="text"&&(this.gbW()&4096)!==0},
gdu(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gW(),this.e],t.a),t.S)!==0},
gaN(){var s,r=this,q=r.w
if(q===$){s=A.dA(r.a.a,new A.kF(r))
r.w!==$&&A.dV()
r.w=s
q=s}return q},
gix(){var s=this.f,r=B.k.h(0,s)
r.toString
if(r!=="checkBox"){s=B.k.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.dA(this.a.a,new A.kH(this)):""},
gdB(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
if(k===0){k=r.e=q.cz(m)
if(k===0)A.r(B.T)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.dA(q,new A.kG(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.dV()
h=i.x=j}return h},
gcD(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gdB(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cz(n)
if(k===0)A.r(B.T)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.k.h(0,s)
r.toString
if(r!=="checkBox"){s=B.k.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.dA(o,new A.kI(j))},
gi3(){return A.ae(this.a.a,4,new A.kE(this),t.jX)},
h4(a){return!J.z(A.dB(this.a.a,a,new A.kz(this),t.S),0)},
gee(){return A.dB(this.a.a,"MaxLen",new A.kB(this),t.I)},
hi(){var s,r,q,p=this
if(p.gdv()||(p.gbW()&8388608)!==0)return null
p.dd(B.h.a9("i",5000))
s=p.a
r=s.a
q=A.dA(r,new A.kC(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gW()],t.a),t.S)
return q>0&&q<5000?q:null},
cX(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gW(),this.e],t.a),t.S)===0)throw A.e(A.ba(B.cD,null,this.gaN(),B.f,null,null))},
dd(a){var s,r,q=this
q.cX()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gW(),q.b],t.a),t.S)
A.oI(r,a,new A.kD(q),t.o)},
hu(a){var s,r,q,p,o=this
if(o.gdu()===a)return
o.cX()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gW(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gW()],q),p)
if(o.gdu()===a)return
s=o.gc0()==="radioButton"&&!a?B.cF:B.aV
throw A.e(A.ba(s,null,o.gaN(),B.f,null,null))},
fA(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gdB(),h=B.b.bX(i,a)
if(h<0){i=B.k.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gbW()&262144)===0)throw A.e(A.ek('"'+a+'" is not one of the choices of "'+k.gaN()+'".'))
return k.eo(a)}k.cX()
if((k.gbW()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cz(n)
if(l===0)A.r(B.T)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gW(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gW()],r),q)
if(k.gcD()!==a)throw A.e(A.ba(B.aV,null,k.gaN(),B.f,null,null))},
eo(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ak("[\u2018\u2019\u201a\u2032]")
l=A.aZ(a,l,"'")
s=A.ak("[\u201c\u201d\u201e\u2033]")
l=A.aZ(l,s,'"')
s=A.ak("[\u2010-\u2015\u2212]")
l=A.aZ(l,s,"-")
s=A.ak("[\xa0\u2000-\u200a\u202f]")
l=A.aZ(l,s," ")
s=A.ak("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
l=A.aZ(l,s,"")
l=A.aZ(l,"\u2026","...")
s=A.ak(m)
r=o.geY()?"\r":" "
q=A.aZ(l,s,r)
if(o.gcD()===q)return
if(!o.fw(q)){l=o.gic()?B.cH:B.aW
throw A.e(A.ba(l,n,o.gaN(),B.f,n,n))}p=o.gee()
if(p!=null&&new A.d_(q).gk(0)>p)throw A.e(A.ba(B.cI,n,o.gaN(),B.f,p,n))
o.dd(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gW()],t.a),t.S)
l=o.gcD()
s=A.ak(m)
l=A.aZ(l,s,"\n")
s=A.ak(m)
if(l!==A.aZ(q,s,"\n"))throw A.e(A.ba(B.cJ,n,o.gaN(),B.f,n,n))},
fw(a){var s,r,q,p=new A.ky()
if(new A.d_(a).a4(0,new A.kt(p)))return!1
s=t.mO
r=s.i("a_<d.E>")
q=A.cj(new A.a_(new A.d_(a),s.i("p(d.E)").a(new A.ku(p)),r),r.i("d.E"))
if(q.a===0)return!0
p=new A.kw(this)
return q.ae(0,new A.kv(p.$1(" "),p))}}
A.kF.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gW(),s.e,a,b],t.a),t.S)},
$S:6}
A.kH.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gW(),s.e,a,b],t.a),t.S)},
$S:6}
A.kG.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gW(),s.e,this.b,a,b],t.a),t.S)},
$S:6}
A.kI.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gW(),s.e,a,b],t.a),t.S)},
$S:6}
A.kE.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gW(),r.e,a],t.a),t.S)===0)return null
s=B.b.gcH(A.bp(p,a,1))
return s>0?s:null},
$S:54}
A.kz.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.kB.prototype={
$1(a){var s=this.a
return A.ae(s.a.a,4,new A.kA(s,a),t.I)},
$S:52}
A.kA.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.v(B.b.gcH(A.bp(q,a,1)))
return s>0?s:null},
$S:52}
A.kC.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gW(),s.b,a,b],t.a),t.S)},
$S:6}
A.kD.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gW(),s.b,a],t.a),t.n)},
$S:2}
A.ky.prototype={
$1(a){return a<127},
$S:0}
A.kt.prototype={
$1(a){var s
A.k(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.ku.prototype={
$1(a){return!this.a.$1(A.k(a))},
$S:0}
A.kw.prototype={
$1(a){var s,r=this.a
r.dd(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gW()],t.a),t.S)
return A.rH(s,new A.kx(r))},
$S:53}
A.kx.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gW(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.kv.prototype={
$1(a){return!A.t5(this.a,this.b.$1(A.eO(A.k(a))))},
$S:0}
A.mv.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.nr(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gW()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gW()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gW()],s),r)}},
$S:2}
A.o3.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.d),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cs(r))continue
A.p7(a,r,new A.o1(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.z(o[s].h(0,"page"),r))break A
A.p7(a,r,new A.o2(p,a,r,o))}++r}return o},
$S:30}
A.o1.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.p_(s.b,a,q,new A.o0(s.d,q,r,A.aY(r,a)))},
$S:2}
A.o0.prototype={
$1(a){var s,r,q,p=this,o=a.gaN(),n=a.f,m=B.k.h(0,n)
m.toString
s=A.p8(p.c,a.e,p.d)
r=a.gcD()
q=B.k.h(0,n)
q.toString
if(q!=="checkBox"){n=B.k.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.gdu()
B.b.p(p.a,A.ai(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gix(),"options",a.gdB(),"isReadOnly",a.gdv(),"isMultiline",a.geY(),"fontSize",a.gi3()],t.N,t.X))},
$S:28}
A.o2.prototype={
$1(a){var s=this
A.p_(s.b,a,s.c,new A.o_(s.a,s.d))},
$S:2}
A.o_.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.k.h(0,a.f)
s.toString
if(s==="text"){s=a.gee()
if(s==null)s=a.h4("T")?null:a.hi()}else s=null
r.m(0,"maxLength",s)
return s},
$S:28}
A.n2.prototype={
$1(a){return isFinite(A.a7(a))},
$S:55}
A.n5.prototype={
$1$1(a,b){var s=this
b.i("0(O)").a(a)
return A.a8(A.aj(s.a,s.b),new A.n6(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:56}
A.n6.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.by)
s=this.a
if(s.length!==0)A.vr(a,s)
a.dm()
s=this.b
new A.Y(s,A.h(s).i("Y<1>")).a0(0,a.ghN())
return this.c.$1(a)},
$S(){return this.d.i("0(O)")}}
A.n8.prototype={
$2(a,b){var s,r,q,p,o=A.E(t.S,t.fu)
for(s=J.C(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.uN(a,q,p))}return o},
$S:57}
A.nb.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.nd(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.F(s.d.length===0?p:A.t4(p,new A.ne(r),!1),o)},
$S:58}
A.nd.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gJ(p)){s=q.c
s=new A.Y(s,A.h(s).i("Y<1>"))}else s=p
r=q.a.$2(a,s)
A.va(a,q.c,p)
a.dm()
return new A.F(a.ak(),r)},
$S:59}
A.ne.prototype={
$0(){return this.a.$1$1(new A.nc(),t.p)},
$S:12}
A.nc.prototype={
$1(a){return a.ak()},
$S:7}
A.n9.prototype={
$2(a,b){t.Y.a(b)
return A.a8(A.aj(this.a,new A.bd(a,this.b.b)),new A.na(this.c,b),t.e5)},
$S:60}
A.na.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:51}
A.n7.prototype={
$1(a){var s,r,q,p
A.k(a)
s=this.b
r=s.h(0,a)
r.toString
q=this.a
p=q.a.h(0,a)
p.toString
r=r.b
r===$&&A.f()
p=p.b
p===$&&A.f()
if(A.rR(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.eV(r,q)
s=q}else s=!0
return s},
$S:0}
A.n3.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:51}
A.n4.prototype={
$2(a,b){var s,r
A.k(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.eV(s,r))throw A.e(A.ba(B.cK,null,null,B.f,null,a+1))},
$S:62}
A.aA.prototype={
fn(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.X(b,new A.k6(a),t.R),f=A.fq(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.L)(c),++p){for(o=A.p5(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.b.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.L)(c),++p)for(s=A.p5(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.L)(s),++l){q=s[l]
B.e.az(f,q.a,q.b,0)}s=A.pj(f)
this.b!==$&&A.hV()
this.b=s},
eV(a,b){t.W.a(a)
return A.cG(a.length,t.S).a4(0,new A.k7(this,a,b))}}
A.k6.prototype={
$1(a){return A.aY(this.a.a,a)},
$S:14}
A.k7.prototype={
$1(a){var s,r
A.k(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.geW()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:0}
A.kM.prototype={
$2(a,b){var s,r,q,p,o,n
A.k(a)
t.W.a(b)
for(p=J.C(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.rY(n,r))}A.vc(n,a,b,o,this.c.G(0,a))},
$S:63}
A.l_.prototype={
$1(a){var s=this
A.p_(s.a,a,s.b,new A.kZ(s.c,s.d,s.e))},
$S:2}
A.kZ.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gdv())A.r(A.ba(B.cE,null,a.gaN(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.k.h(0,r)
o.toString
if(o!=="checkBox"){o=B.k.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.r(A.ek('"'+a.gaN()+'" can only be ticked or not.'))
a.hu(p)}else{if(q==null)A.r(A.ek('"'+a.gaN()+'" needs text.'))
o=B.k.h(0,r)
o.toString
if(o!=="comboBox"){r=B.k.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.fA(q)
else a.eo(q)}}catch(n){r=A.aU(n)
if(r instanceof A.I){s=r
if(s.a!==B.aW)throw A.e(s.eL(A.b([a.gi7()],t.s)))
this.c.m(0,l,s)}else throw n}m.aT(0,l)},
$S:28}
A.kP.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.aY(a,a1)
for(s=J.C(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.l();){m=s.gn()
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
e=a0.bq(f,i,h,g)
if(!o||A.qX(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.rP(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.lV(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.r(B.z)},
$S:3}
A.lm.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.aY(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.ab(s),q=r.gq(s);q.l();){p=q.gn()
for(o=A.qX(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.L)(o),++m){l=o[m]
k=l.b
if(p.i6(k))a3.push(new A.F(l.a,k))}}if(a3.length===0)return B.ap
j=A.pc(a0,a4,0,!0)
for(s=r.gq(s),r=this.c,q=t.a,p=t.n;s.l();){o=s.gn()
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
a1.j("FPDFPage_InsertObject",A.b([a4,A.lV(a1,o,a2.bq(d,g,f,e))],q),p)}c=A.pc(a0,a4,0,!0)
a0=A.ap(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.L)(a3),++m){s=a3[m]
b=A.p5(a2,s.b,-1)
if(b.length!==0&&B.b.ae(b,new A.ll(j,c)))a0.p(0,s.a)}return a0},
$S:128}
A.ll.prototype={
$1(a){return A.w7(this.a,this.b,t.k.a(a))},
$S:65}
A.ma.prototype={
$1(a){return B.c.v(B.c.V(a,0,600))},
$S:27}
A.om.prototype={
$1(a){return!this.a.G(0,A.k(a))},
$S:0}
A.oo.prototype={
$1(a){A.k(a)
return this.a.ck(this.b).G(0,A.dg(this.c.h(0,a)))},
$S:0}
A.ol.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.D))return b
this.a.m(0,a.a,b)
return a},
$S:67}
A.op.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.cj(A.lX(this.a,a),t.S),r.I(0,b),r=A.c3(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.D(p==null?q.a(p):p))}return s},
$S:68}
A.on.prototype={
$1(a){return!this.a.$1(A.k(a))},
$S:0}
A.lM.prototype={
$1(a){var s=this.a.h(0,A.k(a))
return J.z((t.G.b(s)?s:B.x).h(0,"Type"),"/OCG")},
$S:0}
A.I.prototype={
eL(a){var s=this
return new A.I(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
A(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.N(r==null?"":r)}}
A.bd.prototype={}
A.O.prototype={
gW(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cd(512)
r=n.ag(s,4)
r.$flags&2&&A.i(r)
if(0>=r.length)return A.a(r,0)
r[0]=2
r=t.a
q=n.j("FPDFDOC_InitFormFillEnvironment",A.b([o.b,s],r),t.S)
p=q===0
if(p)n.j("free",A.b([s],r),t.n)
else n.b.m(0,q,s)
o.e=q
if(p)throw A.e(B.T)
n=q}return n},
dm(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.aT(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
bS(a){A.k(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.ek("There is no page "+(a+1)+"."))},
X(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.z(s,0))throw A.e(A.ba(B.db,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.k(s)],q),t.n)}},
cs(a){return A.ae(this.a,8,new A.iL(this,a),t.y)},
hM(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bu(a){var s,r,q=this.a,p=this.b,o=q.dI(p,a)
if(o==null)throw A.e(B.D)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.vO(o))throw A.e(B.bh)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.fz(o)
return o},
ak(){return this.bu(!1)},
fz(a){var s,r=this,q=null
try{q=A.a8(A.aj(r.a,new A.bd(a,r.d)),new A.iK(r),t.I)}catch(s){if(!(A.aU(s) instanceof A.I))throw s}if(J.z(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.e(B.bD)},
bc(){var s,r,q,p,o=this
o.dm()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.iJ.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.iL.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.iK.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:48}
A.o4.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.bx)
s=A.bp(k,a,4)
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
return new A.bn(m,n,o,p,B.a.a8(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:14}
A.nz.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.nA(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.a.V(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.rB(a0),b=l.$1(16),a=A.hN(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.hN(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.wp(r,q)}else r=!1
q=A.xd(a0)
p=this.b.a
p=A.vY(p)||A.vM(p)
return A.ai(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:47}
A.nA.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.aQ.prototype={
geW(){return A.cG(this.b*this.c,t.S).ae(0,new A.iT(this))}}
A.iT.prototype={
$1(a){var s=this.a.a,r=A.k(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.nx.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.ag(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bf()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.P()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dX(k,r,q[p])
p=i
if(typeof p!=="number")return p.P()
q=h.c
r=i
if(typeof r!=="number")return r.P();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.dX(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.P()
J.dX(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.P()
q=h.c
p=i
if(typeof p!=="number")return p.P()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dX(k,r+3,q[p])
if(j){r=h.c
q=i
if(typeof q!=="number")return q.P()
q+=3
if(q>>>0!==q||q>=r.length)return A.a(r,q)
o=r[q]===255}else o=!1
j=o
r=i
if(typeof r!=="number")return r.P()
i=r+4}l=h.b
h=h.a
r=j?3:4
q=t.a
p=t.S
s=m.j("FPDFBitmap_CreateEx",A.b([l,h,r,a,l*4],q),p)
if(J.z(s,0))throw A.e(B.bt)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.k(s)],q),p)===0)throw A.e(B.S)}finally{m.j("FPDFBitmap_Destroy",A.b([A.k(s)],q),t.n)}},
$S:3}
A.ny.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.nR.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.X(0,new A.nQ(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.e(B.S)
return s},
$S:48}
A.nQ.prototype={
$1(a){A.rQ(this.a,a,this.b,B.aM)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.r(B.z)},
$S:3}
A.lW.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.nw.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mB.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bp(s,a,4)},
$S:8}
A.ns.prototype={
$1(a){return A.hS(this.a,this.b,A.k(a))},
$S:0}
A.nm.prototype={
$1(a){return A.nr(this.a,a)},
$S:0}
A.nn.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.iS(m,A.b([l],t.t),new A.ni(m,a,k),j)
q=n.d
p=t.P
a.X(0,new A.nj(m,q),p)
s=a.X(0,new A.nk(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.z(r,0))throw A.e(B.aB)
try{k.X(l,new A.nl(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.k(r)],o),t.n)}},
$S:46}
A.ni.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.nj.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.p4(n,a,new A.nh(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.r(B.z)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.aB)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:3}
A.nh.prototype={
$1(a){var s=this.a
return s==null?!A.hS(this.b,this.c,a):!s.G(0,a)},
$S:0}
A.nk.prototype={
$1(a){return A.aY(this.a,a)},
$S:14}
A.nl.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.p4(n,a,new A.nf(n,a))
else A.rd(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.hc(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.ng(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.k(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.r(B.z)},
$S:3}
A.nf.prototype={
$1(a){return A.hS(this.a,this.b,a)},
$S:0}
A.ng.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mL.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.aY(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gW()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.hS(g,a,p)){n=q==null?null:q.G(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.p8(g,m,f)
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
n=new A.mM(Math.min(4,4000/Math.max(A.aT(j),A.aT(i))))
k=n.$1(j)
if(typeof k!=="number")return k.bf()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.bf()
k=k<1}else k=!0
if(k)continue
h=A.pb(g,n.$1(j),n.$1(i),new A.mJ(o,n,f,g,e,a),!1)
if(!h.geW())B.b.p(s,new A.F(h,f.bq(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gW()],d),c)
return s},
$S:72}
A.mM.prototype={
$1(a){return B.c.ao(a*this.a)},
$S:27}
A.mJ.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbA()),o=r.$1(q.gbp())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gW(),a,s.f,J.dW(r.$1(q.b)),J.dW(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.mK.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.p4(j,a,new A.mI(j,a))
else A.rd(j,a,k)
for(k=J.C(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.rY(o,m)
try{A.rP(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.k(r)],q),p)}}},
$S:3}
A.mI.prototype={
$1(a){return A.hS(this.a,this.b,a)},
$S:0}
A.n_.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.z)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.z)},
$S:3}
A.oc.prototype={
$1(a){var s,r
A.k(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.mS.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.az(h.b.ag(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.z(s,0))throw A.e(B.ad)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.k(s)],o),t.n)}o=h.c
n=new Uint8Array(A.H(r.ag(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.i(n)
n[l]=i
n[j]=k}return new A.aQ(n,q,p)},
$S:15}
A.nC.prototype={
$1(a){var s
A.k(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.mU.prototype={
$1(a){return A.pc(this.a,a,this.b,this.c)},
$S:44}
A.mT.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gW()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gW(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gW()],n),m)}},
$S:2}
A.mV.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.az(p.ag(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.z(s,0))throw A.e(B.ad)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.k(s)],r),t.n)}return new Uint8Array(A.H(p.ag(a,q)))},
$S:44}
A.mP.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.ae)
s=this.a
s.a0(0,new A.mO(a,s,this.b))
return a.ak()},
$S:7}
A.mO.prototype={
$2(a,b){var s
A.k(a)
t.H.a(b)
s=this.a
s.bS(a)
if(this.b.a>1&&!s.cs(a))return
s.X(a,new A.mN(this.c,a,b),t.o)},
$S:42}
A.mN.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.aY(c,a5),a0=J.G(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.r(A.R(d))
r=Math.max(A.aT(s),0)
q=Math.max(A.aT(a2),0)
if(typeof s!=="number")return s.P()
if(typeof a3!=="number")return A.P(a3)
p=Math.min(s+a3,a.gbA())
if(typeof a2!=="number")return a2.P()
if(typeof a4!=="number")return A.P(a4)
o=Math.min(a2+a4,a.gbp())
a0=p-r
if(!(a0>=3&&o-q>=3))A.r(A.ba(B.d1,e,e,B.f,e,this.b+1))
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
if(!a1)A.r(A.R(d))
if(typeof j!=="number")return j.P()
if(typeof h!=="number")return A.P(h)
if(typeof l!=="number")return A.P(l)
g=j+h+l
if(typeof i!=="number")return i.P()
if(typeof m!=="number")return A.P(m)
if(typeof k!=="number")return A.P(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.h9.prototype={}
A.n1.prototype={
$1(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="FPDF_GetPageCount",b=a2.a,a=a2.b,a0=t.a,a1=t.S
if(b.j("FPDF_GetFormType",A.b([a],a0),a1)===2)throw A.e(B.ae)
s=b.j("FPDF_GetSecurityHandlerRevision",A.b([a],a0),a1)>=0
r=A.b7(a2.bu(!0))
q=s?A.b7(a2.ak()):r
p=A.pm(r)
o=A.b([],t.jY)
n=new A.k8(o,A.E(a1,t.G))
m=t.d0
l=A.E(a1,m)
for(k=d.a,j=k.length,i=d.b,h=0;h<k.length;k.length===j||(0,A.L)(k),++h){g=k[h]
f=g.a
if(f<0||f>=b.j(c,A.b([a],a0),a1))A.r(A.ek("There is no page "+(f+1)+"."))
if(p.length!==b.j(c,A.b([a],a0),a1))throw A.e(A.dP("The pages are not in order."))
l.m(0,f,a2.X(f,new A.n0(p,f,a2,r,q,g,n,i),m))}e=A.wT(q,n,s?A.wh(i,d.c,q,o):A.wq(q,o))
A.vu(i,new A.bd(e,d.c.b),l)
return e},
$S:7}
A.n0.prototype={
$1(a){var s,r=this,q=r.a,p=r.b
if(!(p>=0&&p<q.length))return A.a(q,p)
s=r.f
A.vs(r.c,a,r.d,r.e,q[p],s,r.r)
return A.vF(r.w,a,s)},
$S:76}
A.k8.prototype={
b2(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.iN(B.N,r<32768?r+64:p)
B.dV.hY(A.is(c,B.B,p,p),q,p,!1,15)
B.b.p(s,new A.f9(q.bC(),b))
return new A.D(-s.length)}}
A.l1.prototype={
$1(a){A.k(a)
return a<0||a>=this.a.length},
$S:0}
A.l2.prototype={
$1(a){return B.c.aF(A.a7(a),4)},
$S:77}
A.mn.prototype={
$1(a){return t.f.b(a)&&J.z(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:5}
A.kO.prototype={
$1(a){var s=this.a
return A.ai(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:78}
A.kN.prototype={
$1(a){return A.k(a)<255},
$S:0}
A.mz.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:79}
A.my.prototype={
$1(a){return this.a.u(B.h.aK(A.aB(a),1))},
$S:41}
A.lR.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.X(0,new A.lQ(s,o),t.P)
m=A.b7(a.ak())
o=m.h(0,B.b.ga3(A.pm(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.D?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.h(n).i("Y<1>")
k=A.cj(new A.Y(n,l),l.i("d.E"))
l=A.b([],t.gY)
for(q=J.C(q),n=m.b,j=m.a;q.l();){i=q.gn()
if(i instanceof A.D){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.U()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.D){h=g.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.U()
g=h}else g=b}f=b
h=!1
if(r.b(g)){e=g.h(0,"N")
if(e==null)d=g.u("N")
else d=!0
if(d)if(e instanceof A.D){f=e.a
h=!k.G(0,f)}}if(h){if(n.u(f)){h=n.h(0,f)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.U()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.D){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.U()
c=h}else c=b}h=m.bv(f)
d=[]
if(o.b(c))B.b.I(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.dK(h,d,f))}}if(l.length!==s.length)throw A.e(B.D)
return l},
$S:81}
A.lQ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.L)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.z(r,0))throw A.e(B.D)
try{if(!J.z(A.bR(n,J.bj(B.y.gE(new Float32Array(A.H(A.b([0,1,1,0],k))))),new A.lO(n,r),j),0)){h=A.q(new A.ay(A.ve(s.a)),j)
h.push(0)
g=!J.z(A.bR(n,J.bj(B.q.gE(new Uint16Array(A.H(h)))),new A.lP(n,r),j),0)}else g=!1
q=g
if(!q)throw A.e(B.D)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.k(r)],m),l)}}},
$S:3}
A.lO.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.lP.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.l8.prototype={
$1(a){this.a.a0(0,new A.l7(a,this.b))},
$S:18}
A.l7.prototype={
$2(a,b){this.a.X(A.k(a),new A.l6(this.b,t.d0.a(b)),t.P)},
$S:82}
A.l6.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=t.a,k=t.S,j=m.j("FPDFPage_CountObjects",A.b([a],l),k),i=this.b,h=J.G(i)
if(j!==h.gk(i))throw A.e(A.dP(""+j+" objects instead of "+h.gk(i)))
for(i=A.aP(i,0,t.bb),h=J.C(i.a),s=i.b,i=new A.X(h,s,A.h(i).i("X<1>"));i.l();){r={}
q=i.c
q=q>=0?new A.F(s+q,h.gn()):A.r(A.V())
r.a=null
p=q.a
o=q.b
r.a=o
q=m.j("FPDFPage_GetObject",A.b([a,p],l),k)
n=m.j("FPDFPageObj_GetType",A.b([q],l),k)
q=A.mC(m,q)
if(!(n===o.b&&A.cG(4,k).ae(0,new A.l5(r,new A.d9(q,n)))))throw A.e(A.dP("Object "+p+" is at "+A.N(q)+" and not "+A.N(r.a.a)))}},
$S:3}
A.l5.prototype={
$1(a){A.k(a)
return Math.abs(J.T(this.b.a,a)-J.T(this.a.a.a,a))<0.2},
$S:0}
A.mZ.prototype={
$1(a){var s=this,r=s.a
a.bS(r)
return a.X(r,new A.mX(s.b,s.c,s.d,s.e,a),t.C)},
$S:25}
A.mX.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.nE(g,a)
for(s=i.b,s=A.c3(s,s.r,A.h(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.l();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.e(B.aE)
if(n>>>0!==n||n>=f.length)return A.a(f,n)
if(g.j("FPDFPage_RemoveObject",A.b([a,f[n]],r),q)!==0){if(n>>>0!==n||n>=f.length)return A.a(f,n)
g.j("FPDFPageObj_Destroy",A.b([f[n]],r),o)}}m=A.aY(g,a)
h.a=h.b=null
l=i.c
s=l.length
r=s===4
k=null
j=null
if(r){if(0>=s)return A.a(l,0)
h.b=l[0]
if(1>=s)return A.a(l,1)
h.a=l[1]
if(2>=s)return A.a(l,2)
k=l[2]
if(3>=s)return A.a(l,3)
j=l[3]}if(!r)throw A.e(A.R("Pattern matching error"))
s=new A.mY(i.d)
return A.pb(g,Math.max(1,A.aT(s.$1(k))),Math.max(1,A.aT(s.$1(j))),new A.mW(h,s,m,g,a,i.e),!0)},
$S:15}
A.mY.prototype={
$1(a){return B.c.ao(a*this.a)},
$S:27}
A.mW.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbA()),j=m.$1(l.gbp())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.dW(m.$1(r.b)),J.dW(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.gW()],q),p)
l.j("FPDF_FFLDraw",A.b([o.gW(),a,s,J.dW(m.$1(r.b)),J.dW(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.gW()],q),p)}},
$S:2}
A.bn.prototype={
bs(a,b){var s,r=this
switch(B.a.a8(r.e,4)){case 0:s=new A.F(r.a+a,r.d-b)
break
case 1:s=new A.F(r.a+b,r.b+a)
break
case 2:s=new A.F(r.c-a,r.b+b)
break
default:s=new A.F(r.c-b,r.d-a)
break}return s},
be(a,b){var s,r=this
switch(B.a.a8(r.e,4)){case 0:s=new A.F(a-r.a,r.d-b)
break
case 1:s=new A.F(b-r.b,a-r.a)
break
case 2:s=new A.F(r.c-a,b-r.b)
break
default:s=new A.F(r.d-b,r.c-a)
break}return s},
gbA(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbp(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bU(a,b,c,d){var s=this.be(a,b),r=s.a,q=s.b,p=this.be(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bq(a,b,c,d){var s=b+d,r=this.bs(a,s),q=r.a,p=r.b,o=this.bs(a+c,s),n=this.bs(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.mD.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.bU:A.bp(s,a,4)},
$S:8}
A.nP.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.cc:A.bp(s,a,6)},
$S:8}
A.no.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.b.gcH(A.bp(s,a,1))},
$S:38}
A.nD.prototype={
$1(a){var s,r
A.k(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.o7.prototype={
$1(a){var s,r=this.a
a.bS(r)
s=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.vD(a,r)
return a.X(r,new A.o6(this.b,s),t.G)},
$S:47}
A.o6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=A.aY(h,a),f=A.nE(h,a),e=this.b,d=e!=null&&A.rS(h,e,f),c=A.wg(h,a,g,f,e)
e=A.b([],t.ax)
for(s=t.S,r=A.aP(f,0,s),q=J.C(r.a),p=r.b,r=new A.X(q,p,A.h(r).i("X<1>")),o=t.a;r.l();){n=r.c
n=n>=0?new A.F(p+n,q.gn()):A.r(A.V())
m=n.b
if(h.j("FPDFPageObj_GetType",A.b([m],o),s)!==1){l=A.ro(g,A.mC(h,m))
if(l!=null)e.push(new A.f8(l,n.a))}}h=g.gbA()
s=g.gbp()
h=c.length===0&&B.b.a4(e,new A.o5(h*s))
s=A.b([],t.d)
if(d)for(r=c.length,k=0;k<c.length;c.length===r||(0,A.L)(c),++k)s.push(c[k].iy())
r=A.b([],t.ic)
if(d)for(q=e.length,p=t.N,o=t.K,k=0;k<e.length;e.length===q||(0,A.L)(e),++k){n=e[k]
j=n.a
i=J.G(j)
if(Math.min(i.h(j,2),i.h(j,3))>=3)r.push(A.ai(["id",n.b,"box",j],p,o))}return A.ai(["canEdit",d,"isScan",h,"lines",s,"pictures",r],t.N,t.X)},
$S:107}
A.o5.prototype={
$1(a){var s=t.bi.a(a).a,r=J.G(s)
return r.h(s,2)*r.h(s,3)>this.a*0.8},
$S:86}
A.l9.prototype={
$1(a){var s,r,q,p,o,n=this.a
if(n.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.pz(B.e.gE(new Uint8Array(A.H(n.ag(a,16)))))
n=s.length
r=n===4
q=null
p=null
if(r){if(0>=n)return A.a(s,0)
o=s[0]
if(1>=n)return A.a(s,1)
q=s[1]
if(2>=n)return A.a(s,2)
p=s[2]}else o=null
if(!r)throw A.e(A.R("Pattern matching error"))
if(typeof o!=="number")return o.Z()
if(typeof q!=="number")return q.Z()
if(typeof p!=="number")return A.P(p)
return(o<<16|q<<8|p|4278190080)>>>0},
$S:1}
A.lS.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.d1(s.ag(a,r-1),0,null)},
$S:19}
A.lT.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.lN.prototype={
$1(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=0,b=d.b,a=d.c,a0=t.a,a1=t.S,a2=d.a,a3=d.d,a4=d.e,a5=b3+8,a6=b3+16,a7=b3+24,a8=b3+32,a9=b3+40,b0=b.a,b1=t.eb,b2=t.k5
for(;;){f=c
e=b.j("FPDFText_CountChars",A.b([a],a0),a1)
if(typeof f!=="number")return f.bf()
if(!(f<e))break
A:{s=b.j("FPDFText_GetUnicode",A.b([a,A.k(c)],a0),a1)
r=b.j("FPDFText_IsGenerated",A.b([a,A.k(c)],a0),a1)===1?0:b.j("FPDFText_GetTextObject",A.b([a,A.k(c)],a0),a1)
if(J.z(r,0)){a2.a=a2.a||J.z(s,32)
break A}f=b1.a(A.cv(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
B.e.az(f,0,48,0)
b.j("FPDFText_GetCharBox",A.b([a,A.k(c),b3,a5,a6,a7],a0),a1)
b.j("FPDFText_GetCharOrigin",A.b([a,A.k(c),a8,a9],a0),a1)
q=null
p=null
o=null
n=null
m=null
l=null
f=b1.a(A.cv(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
k=J.tD(B.e.gE(new Uint8Array(A.H(f))))
f=J.an(k)===6
if(f){q=J.T(k,0)
p=J.T(k,1)
o=J.T(k,2)
n=J.T(k,3)
m=J.T(k,4)
l=J.T(k,5)}if(!f)throw A.e(A.R("Pattern matching error"))
j=null
i=null
h=a3.be(m,l)
j=h.a
i=h.b
g=b.j("FPDFText_HasUnicodeMapError",A.b([a,A.k(c)],a0),a1)===1
f=a4.h(0,r)
if(f==null){f=A.b([],b2)
a4.m(0,r,f)}e=g?0:s
B.b.p(f,new A.bO(e,a2.b++,j,i,a3.bU(q,o,p,n),a2.a))
a2.a=!1}f=c
if(typeof f!=="number")return f.P()
c=f+1}},
$S:3}
A.bO.prototype={}
A.a4.prototype={
bR(a,b){var s=this.d
return a*Math.cos(s)+b*Math.sin(s)},
gbb(){var s,r,q=this,p=q.z
if(p===$){s=q.d
r=Math.cos(s)
s=Math.sin(s)
q.z!==$&&A.dV()
p=q.z=q.c*r-q.b*s}return p},
gaL(){var s,r,q,p=this,o=p.Q
if(o===$){s=A.rr(p.r,p.geD())
if(s==null){r=p.b
q=p.c
s=new A.F(p.bR(r,q),p.bR(r,q))}p.Q!==$&&A.dV()
o=p.Q=s}return o},
gbZ(){return this.r==null&&B.b.ae(this.w,new A.jf())},
geX(){return B.b.ae(this.w,new A.jg())}}
A.jf.prototype={
$1(a){var s=t.iM.a(a).a
return s<=32||s===160},
$S:40}
A.jg.prototype={
$1(a){return A.ft(t.iM.a(a).a)},
$S:40}
A.bY.prototype={
iy(){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.E(t.fz,t.S)
for(s=this.a,r=J.ab(s),q=r.gq(s);q.l();){p=q.gn()
g.f4(new A.F(p.x,p.y),new A.j7(p),new A.j8(p))}o=new A.aD(g,g.$ti.i("aD<1,2>")).ad(0,new A.j9()).a
n=o.b
m=r.ad(s,new A.ja())
l=A.xK(this)
q=A.b([],t.m)
for(p=r.gq(s);p.l();){k=p.gn().r
if(k!=null)q.push(k)}p=t.lg
k=t.nE
j=new A.az(q,p.a(new A.jb()),k).ad(0,B.a1)
i=new A.az(q,p.a(new A.jc()),k).ad(0,B.a1)
h=A.b([],t.t)
for(s=r.gq(s);s.l();)h.push(s.gn().a)
s=A.b([j,i,new A.az(q,p.a(new A.jd()),k).ad(0,B.O)-j,new A.az(q,p.a(new A.je()),k).ad(0,B.O)-i],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.ai(["ids",h,"text",l.a,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.j7.prototype={
$1(a){return A.k(a)+this.a.w.length},
$S:1}
A.j8.prototype={
$0(){return this.a.w.length},
$S:11}
A.j9.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:89}
A.ja.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return b.w.length>a.w.length?b:a},
$S:90}
A.jb.prototype={
$1(a){return J.T(t.H.a(a),0)},
$S:16}
A.jc.prototype={
$1(a){return J.T(t.H.a(a),1)},
$S:16}
A.jd.prototype={
$1(a){var s
t.H.a(a)
s=J.G(a)
return s.h(a,0)+s.h(a,2)},
$S:16}
A.je.prototype={
$1(a){var s
t.H.a(a)
s=J.G(a)
return s.h(a,1)+s.h(a,3)},
$S:16}
A.nK.prototype={
$1(a){return B.c.ao(a.d*50)},
$S:92}
A.nF.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.bw()
if(typeof p!=="number")return A.P(p)
r=s-p
if(r!==0)return r
q=B.c.an(a.gbb(),b.gbb())
return q!==0?q:a.a-b.a},
$S:17}
A.nG.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.an(a.gaL().a,b.gaL().a)},
$S:17}
A.nH.prototype={
$1(a){var s,r,q,p
t.g.a(a)
s=this.a
r=J.ab(a)
q=s.f
p=Math.max(r.gT(a).f,q)
return p<Math.min(r.gT(a).f,q)*1.7&&s.gaL().a-A.r6(a)<p*1.3},
$S:94}
A.nI.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:17}
A.nJ.prototype={
$2(a,b){var s=t.p3
s.a(a)
s.a(b)
return J.dY(a.a).a-J.dY(b.a).a},
$S:95}
A.lw.prototype={
$1(a){return t.B.a(a).gaL().b},
$S:23}
A.lU.prototype={
$1(a){return t.B.a(a).gaL().a},
$S:23}
A.ag.prototype={
ig(a,b,c){var s,r,q,p,o=this,n=A.qN(b,c)
o.b=Math.min(o.b,n.a)
o.c=Math.max(o.c,n.b)
o.e=b.b
s=o.w
r=b.a
B.b.p(s,A.r0(r))
q=o.a.a
if(!(A.ft(q)&&!A.ft(r)))p=(q===1575||q===1570||q===1571||q===1573)&&r===1604
else p=!0
if(!p)return
o.a=b
r=A.W(s).i("bq<1>")
r=A.q(new A.bq(s,r),r.i("a5.E"))
B.b.bg(s,0,r)},
gdw(){var s=this.a.a
return s===32||s===160||s===9}}
A.of.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.an(a.gaL().a,b.gaL().a)},
$S:17}
A.og.prototype={
$1(a){return A.rb(t.x.a(a).a.a)},
$S:10}
A.oh.prototype={
$1(a){return A.ra(t.x.a(a).a.a)},
$S:10}
A.oi.prototype={
$1(a){return t.B.a(a).w.length===0},
$S:98}
A.oj.prototype={
$1(a){return t.B.a(a).f},
$S:23}
A.lD.prototype={
$1(a){var s=t.x.a(a).a.a
return A.ry(s)!==s},
$S:10}
A.lH.prototype={
$1(a){return!t.x.a(a).gdw()},
$S:10}
A.lI.prototype={
$2(a,b){var s=t.x
return s.a(a).d-s.a(b).d},
$S:37}
A.lG.prototype={
$1(a){var s=a.b,r=this.a
r=(r.b+r.c)/2
return Math.max(0,Math.max(s-r,r-a.c))},
$S:100}
A.lJ.prototype={
$2(a,b){var s,r,q,p=t.x
p.a(a)
p.a(b)
p=this.a
s=J.ov(p.$1(b),p.$1(a))
if(s!==0)return s<0?b:a
p=b.b
r=b.c
q=this.b
q=(q.b+q.c)/2
return Math.abs((p+r)/2-q)<Math.abs((a.b+a.c)/2-q)?b:a},
$S:101}
A.lK.prototype={
$2(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.an((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.d-b.d},
$S:37}
A.ob.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.ap(t.S)
r=f.a
q=[b]
B.b.I(q,A.wk(r,a))
r.cp(q,s)
q=f.b
if(!s.a4(0,q.gbT(q)))return b
q=t.N
p=t.X
o=A.ci(b,q,p)
n=J.C(f.c?B.c3:c.ga5())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.l()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.D){h=i.a
if(l.u(h)){h=l.h(0,h)
h.toString
h=new A.a0(m,h)
h.t()
h.t()
h.t()
h=h.U()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.D){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a0(r,h)
h.t()
h.t()
h.t()
h=h.U()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga5().ae(0,g.gbo())
else h=!1
if(h){h=A.h5(q,p)
h.I(0,i)
if(e.b(g))h.I(0,g)
o.m(0,j,h)}}return o},
$S:34}
A.o9.prototype={
$1(a){var s=this.a.h(0,A.k(a))
return t.f.b(s)&&J.z(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.oa.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:34}
A.cN.prototype={}
A.iO.prototype={}
A.kh.prototype={
e9(a,b){var s,r=this.a,q=this.b.h(0,a)
if(q instanceof A.D)q=r.h(0,q.a)
A:{if(t.f.b(q)){s=q.h(0,B.h.aK(b,1))
r=s instanceof A.D?r.h(0,s.a):s
break A}r=null
break A}return r},
iq(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=A.b([],t.pl),b1=a8.c,b2=b1.gds(),b3=A.b([],t.nb),b4=A.b([],t.t),b5=new A.db(!1,1)
for(s=A.aP(b2,0,t.a7),r=J.C(s.a),q=s.b,s=new A.X(r,q,A.h(s).i("X<1>")),p=t.w,o=b1.geT(),n=t.f,m=b1.a,l=t.S,k=a8.a,j=k.b,k=k.a,i=0,h=!1;s.l();){g=s.c
g=g>=0?new A.F(q+g,r.gn()):A.r(A.V())
f=g.a
e=g.b
d=e.a
c=e.b
b=A.pX(c,p)
if("q"===d){B.b.p(b3,b5)
continue}a="Q"===d
if(a&&b3.length===0){++i
continue}if(a){if(0>=b3.length)return A.a(b3,-1)
b5=b3.pop()
continue}if("BT"===d){h=!0
continue}if("ET"===d){h=!1
continue}if("Tz"===d&&b!=null){if(b.a===B.an){g=A.iV(B.l.ai(A.Z(m,b.b,b.c)))
if(g==null)g=0}else g=0
b5=new A.db(b5.a,g/100)
continue}if("Tf"===d){g=c.length
g=g>1&&c[g-2].a===B.a6}else g=!1
if(g){g=c.length
a0=g-2
if(!(a0>=0))return A.a(c,a0)
a0=c[a0]
a1=a8.e9("Font",B.l.ai(A.Z(m,a0.b,a0.c)))
a2=a9
if(n.b(a1)){g=a1.h(0,"Encoding")
if(g instanceof A.D){g=g.a
if(j.u(g)){g=j.h(0,g)
g.toString
g=new A.a0(k,g)
g.t()
g.t()
g.t()
g=g.U()}else g=a2
a2=g}else a2=g}a3=n.b(a2)?a2.h(0,"WMode"):a9
g=B.h.eS(A.N(a2),"-V")||J.z(a3,"1")
b5=new A.db(g,b5.b)
continue}if("BMC"===d||"BDC"===d){B.b.p(b4,f)
continue}if("EMC"===d){g=b4.length
if(g!==0){if(0>=g)return A.a(b4,-1)
b4.pop()}continue}g=!1
if("Tj"===d||"'"===d||'"'===d||"TJ"===d)if(b!=null)g=b.a===B.a7?B.b.a4(b.d,o):b1.cr(b)
if(g){a4=a8.h0(f)
g=a8.e8(b)
a0=A.q(b4,l)
B.b.p(b0,new A.cN(e,!0,b5.b,g,a4.a,a4.b,b5.a,a0,a9))
continue}if("BI"===d){g=A.q(b4,l)
B.b.p(b0,new A.cN(e,!1,1,0,0,!1,!1,g,a9))
continue}if("Do"===d)g=(b==null?a9:b.a)===B.a6
else g=!1
if(g){a5=B.l.ai(A.Z(m,b.b,b.c))
a6=a8.e9("XObject",a5)
g=!1
if(n.b(a6)){a7=a6.h(0,"Subtype")
if(a7==null)a0=a6.u("Subtype")
else a0=!0
if(a0)g="/Image"===a7}if(g){g=A.q(b4,l)
B.b.p(b0,new A.cN(e,!1,1,0,0,!1,!1,g,B.h.aK(a5,1)))}}}s=B.h.a9("q\n",i+1)
r=h?"ET\n":""
return new A.iO(b1,b0,a8.b,s,"\n"+r+B.h.a9("EMC\n",b4.length)+B.h.a9("Q\n",b3.length+1))},
e8(a){var s,r
if(a.a!==B.a7)return 0
s=a.d
r=A.W(s)
return new A.eU(s,r.i("p(1)").a(new A.ki(this)),r.i("eU<1>")).i0(0,0,new A.kj(this),t.V)},
h0(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gds(),r=A.cp(r,a+1,null,A.W(r).c),q=r.$ti,r=new A.bP(r,r.gk(0),q.i("bP<a5.E>")),q=q.i("a5.E"),p=s.geT(),o=0;r.l();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.du.G(0,m))return B.b0
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.e8(B.b.gT(l))
n=B.b.gT(l)
if(n.a===B.a7?B.b.a4(n.d,p):s.cr(n))return new A.F(o,!0)}return B.b0}}
A.ki.prototype={
$1(a){return!this.a.c.cr(t.w.a(a))},
$S:33}
A.kj.prototype={
$2(a,b){return A.a7(a)+this.a.c.io(t.w.a(b))},
$S:104}
A.aw.prototype={
A(a){return this.a}}
A.cm.prototype={
aX(){return"OperandKind."+this.b}}
A.aL.prototype={}
A.eu.prototype={}
A.ha.prototype={
gds(){var s,r=this,q=r.c
if(q===$){s=r.hk()
r.c!==$&&A.dV()
r.c=s
q=s}return q},
io(a){var s
if(a.a===B.an){s=A.iV(B.l.ai(A.Z(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cr(a){var s,r,q,p,o
t.w.a(a)
if(a.a!==B.ao)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
hk(){var s,r,q,p,o,n,m=this,l=A.b([],t.fI),k=t.D,j=A.b([],k)
for(s=m.a,r=s.length;;){m.d3()
q=m.b
if(q>=r)return l
p=m.d2(0)
if(p!=null){B.b.p(j,p)
continue}o=m.b
n=B.l.ai(A.Z(s,q,o===q?m.b=o+1:o))
if(n==="BI")m.hx()
q=j.length===0?q:B.b.ga3(j).b
B.b.p(l,new A.eu(n,j,q,m.b))
j=A.b([],k)}},
d2(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.e(B.dH)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.ep()
return new A.aL(B.a6,s,j.b,B.M)}if(40===p){j.hy()
return new A.aL(B.ao,s,j.b,B.M)}if(91===p){j.b=s+1
o=j.e6(93,a)
return new A.aL(B.a7,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.e6(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.aL(B.cw,s,r?j.b=m+1:m,o)}if(n){l=B.e.dq(r,62,s)
if(l<0)throw A.e(B.b5)
r=l+1
j.b=r
return new A.aL(B.ao,s,r,B.M)}j.ep()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.aL(B.an,s,q,B.M)
return B.dl.G(0,B.l.ai(A.Z(r,s,q)))?new A.aL(B.aU,s,j.b,B.M):null},
e6(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.D)
for(s=b+1,r=m.a,q=r.length;;){m.d3()
p=m.b
if(p>=q)throw A.e(B.dO)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.d2(s)
n=m.b
if(n===p)throw A.e(B.dN)
B.b.p(l,o==null?new A.aL(B.aU,p,n,B.M):o)}},
d3(){var s,r,q,p,o=this
for(s=o.a,r=s.length;q=o.b,q<r;){if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(p===37)for(;;){if(q<r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p!==10&&p!==13}else p=!1
if(!p)break;++q
o.b=q}else if(p===32||p===10||p===13||p===9||p===12||p===0)o.b=q+1
else return}},
ep(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(s<p){if(!(s>=0&&s<p))return A.a(q,s)
r=!A.uo(q[s])}else r=!1
if(!r)break
this.b=s+1}},
hy(){var s,r,q,p,o,n,m=this
for(s=m.a,r=s.length,q=0;p=m.b,p<r;){o=p+1
m.b=o
if(!(p>=0&&p<r))return A.a(s,p)
n=s[p]
if(n===92)m.b=o+1
if(n===40)++q
if(n===41){--q
p=q===0}else p=!1
if(p)return}throw A.e(B.b5)},
hx(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.d3()
q=n.b
if(q>=r)throw A.e(B.b4)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.d2(0)
p=n.b
if(p===q)n.b=p+1}for(q=n.b+=3;p=q+1,p<r;q=++n.b){if(!(q>=0&&q<r))return A.a(s,q)
o=!1
if(s[q]===69){if(!(p>=0))return A.a(s,p)
if(s[p]===73){p=q-1
if(!(p>=0))return A.a(s,p)
p=s[p]
if(p===32||p===10||p===13||p===9||p===12||p===0){q+=2
if(q!==r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p===32||p===10||p===13||p===9||p===12||p===0}else p=!0
q=p&&n.hc(q,12)}else q=o
o=q}}if(!o)continue
n.b+=2
return}throw A.e(B.b4)},
hc(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.ok.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.D)m=n.h(0,m.a)
A:{if(m==null){n=B.c8
break A}if(t.j.b(m)){s=[]
for(r=J.C(m),q=n.b,n=n.a;r.l();){p=r.gn()
if(p instanceof A.D){o=p.a
if(q.u(o)){o=q.h(0,o)
o.toString
o=new A.a0(n,o)
o.t()
o.t()
o.t()
o=o.U()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:105}
A.lC.prototype={
$1(a){return A.k(a)!==62},
$S:0}
A.lB.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.e(B.dJ)
while(s=n.length,s<5)B.b.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aF,o)
s.push(B.a.a8(B.a.cM(r,B.aF[o]),256))}this.b.p(0,s)
B.b.bz(n)},
$S:4}
A.od.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.hN(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.e(B.bK)
s=n.b
if(s!=null&&A.hN(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.r(B.bp)
l=$.pw()
if(!l.b.test(q)||B.a2.a7(q).length>127)A.r(B.bH)}return n.d.dI(k,!0)},
$S:106}
A.k9.prototype={
iv(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.hm(),g=i.b0(h.h(0,"Root")),f=i.b0(h.h(0,"Info")),e=i.b0(h.h(0,"ID"))
if(g.length===0||e.length===0)A.aW()
s=t.S
r=A.E(s,s)
s=i.c
s.p(0,new Uint8Array(A.H(new A.ay("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.S(q,q.r,q.e,A.h(q).i("S<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.hF(p,g===A.N(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.Y(r,r.$ti.i("Y<1>")).gT(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bD(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.dC(A.N(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.h.eS(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.p(0,new Uint8Array(A.H(new A.ay(l.A(0)))))
return s.b5()},
hm(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.d1(l,k<100?0:k-100,m)
l=A.ak("startxref\\s+(\\d+)\\s+%%EOF\\s*$").dn(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.aW()
n.f=A.bi(s,m)
if(n.ac()!=="xref")A.aW()
for(r=n.ac(),l=n.d;r!=="trailer";r=n.ac()){q=A.bi(r,m)
for(k=q+A.bi(n.ac(),m),p=q;p<k;++p){o=A.bi(n.ac(),m)
n.ac()
if(n.ac()==="n")l.m(0,p,o)}}return n.cS()},
hF(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.b.bz(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.ac()!==s)A.aW()
if(e.ac()!=="0")A.aW()
if(e.ac()!=="obj")A.aW()
e.b_()
r=e.f
q=e.gcZ()
p=q?e.cS():B.ch
if(!q)e.de()
o=e.f
n=e.ac()==="stream"
m=e.b0(p.h(0,"Type"))
l=e.b0(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.b0(p.h(0,"EFF"))!==e.b0(p.h(0,"StmF")))A.qM()
return!1}k=new A.kc(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.H(new A.ay(s+" 0 obj\r\n"))))
e.dZ(r,o)
d.p(0,new Uint8Array(A.H(new A.ay("\r\nendobj\r\n"))))
return!0}if(B.h.G(l,"/Crypt"))A.qM()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.aW()
h=A.Z(e.a,j,j+e.hB(i))
g=h.length
e.f=j+g
if(e.ac()!=="endstream")A.aW()
if(m==="/Metadata"&&l.length===0&&!B.e.gJ(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.eZ(h)
h=f==null?h:f
B.b.p(d,new A.dc(i.a,i.b,new Uint8Array(A.H(new A.ay(""+h.length)))))
B.b.am(d,new A.kd())
d=e.c
d.p(0,new Uint8Array(A.H(new A.ay(s+" 0 obj\r\n"))))
e.dZ(r,o)
d.p(0,new Uint8Array(A.H(new A.ay("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.H(new A.ay("\r\nendstream\r\nendobj\r\n"))))
return!0},
dZ(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.L)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.Z(p,o,m.a))
q.p(0,m.c)}q.p(0,A.Z(p,o,b))},
hB(a){var s,r,q,p,o=this,n=o.b0(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bi(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bi(r,null))
o.f=q==null?A.aW():q
if(0>=m)return A.a(n,0)
if(o.ac()!==r)A.aW()
if(o.ac()!=="0")A.aW()
if(o.ac()!=="obj")A.aW()
p=A.bi(o.ac(),null)
o.f=s
return p},
b0(a){return a==null?"":A.d1(this.a,a.a,a.b)},
cS(){var s,r,q,p,o,n,m,l=this,k=A.E(t.N,t.k)
l.b_()
if(!l.gcZ())A.aW()
l.f+=2
l.b_()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.aW()
o=B.h.aK(l.ac(),1)
l.b_()
n=l.f
l.de()
k.m(0,o,new A.F(n,l.f))
l.b_()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.u("ByteRange")||B.dt.G(0,l.b0(k.h(0,"Type")))
else s=!1
if(s)B.b.iu(l.e,new A.ka(m))
return k},
de(){var s,r,q,p,o,n,m,l,k,j=this
j.b_()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gcZ()
else n=!0
if(n){m=o?j.hd():j.h5()
s=j.b
l=s==null?null:s.eZ(m)
if(l!=null){s=j.f
q=o?A.uW(l):new Uint8Array(A.H(new A.ay(A.fr(l))))
B.b.p(j.e,new A.dc(r,s,q))}}else if(p===60)j.cS()
else if(p===91){++j.f
j.b_()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.de()
j.b_()}j.f=r+1}else{if(j.ac().length===0)A.aW()
if(p<48||p>57)return
k=j.f
if(j.ac()!=="0"||j.ac()!=="R")j.f=k}},
h5(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bi(A.eO(s),16)
if(l==null)l=r
else{B.b.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.b.p(p,l<<4>>>0)
return new Uint8Array(A.H(p))},
hd(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.fV(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.b.p(l,10)}else B.b.p(l,o)}m.f=s+1
return new Uint8Array(A.H(l))},
fV(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.kb()
if(o.$1(p)){n=p-48
m=0
for(;;){if(m<2){r=l.f+1
if(!(r>=0&&r<q))return A.a(s,r)
r=o.$1(s[r])}else r=!1
if(!r)break
r=++l.f
if(!(r>=0&&r<q))return A.a(s,r)
n=n*8+s[r]-48;++m}B.b.p(a,n&255)}else if(p===13){r=l.f+1
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===10)l.f=r}else if(p!==10){switch(A.eO(p)){case"n":s=10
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
break}B.b.p(a,s)}},
ac(){var s,r,q,p,o=this
o.b_()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.ds.G(0,p)))break
p=++o.f}return A.d1(r,s,o.f)},
b_(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gcZ(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.kc.prototype={
$1(a){var s=this.b+2
return B.b.dr(this.a.e,0,new A.dc(s,s,new Uint8Array(A.H(new A.ay(a)))))},
$S:50}
A.kd.prototype={
$2(a,b){var s=t.kW
return B.a.an(s.a(a).a,s.a(b).a)},
$S:108}
A.ka.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:109}
A.kb.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.hb.prototype={}
A.iR.prototype={
$1(a){var s=this.b
B.e.bg(this.a.ag(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.iQ.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.tE(B.e.gE(new Uint8Array(A.H(this.c.ag(a,q)))),0,B.a.a6(q,2))
r=B.q.bX(s,0)
return A.d1(s,0,r<0?s.length:r)},
$S:19}
A.eW.prototype={
j(a,b,c){var s,r,q,p,o
A.p9(c,t.n,"T","_call")
t.oT.a(b)
s=A.cv(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.L)(b),++p)r.push(b[p])
o=A.r_(s[a].apply(s,r))
return c.a(o==null?null:A.k(o))},
cd(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(B.ad)
return s},
ag(a,b){return A.q7(t.eb.a(A.cv(this.a.memory).buffer),a,b)},
cz(a){var s,r=this,q=r.cd(512),p=r.ag(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
dI(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cq(n)
n=new A.jo(o,m)
q=o.a
if(typeof n=="function")A.r(A.aN("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.vp,n)
p[$.hW()]=n
s=A.k(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.z(A.iS(o,A.b([1,s],t.t),new A.jn(o,a,r),t.S),0)?m.b5():null
return n}finally{q.removeFunction(s)}},
hP(a){return this.j("FPDF_CloseXObject",A.b([A.k(a)],t.a),t.n)},
ij(a,b,c){var s,r,q=this,p=new A.jm(q,b),o=q.a
if(typeof p=="function")A.r(A.aN("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.vq,p)
r[$.hW()]=p
s=A.k(o.addFunction(r,"iiiii"))
try{p=A.iS(q,A.b([c,s,0],t.t),new A.jl(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.jo.prototype={
$3(a,b,c){A.k(a)
this.b.p(0,new Uint8Array(A.H(this.a.ag(A.k(b),A.k(c)))))
return 1},
$S:110}
A.jn.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.jm.prototype={
$4(a,b,c,d){var s
A.k(a)
A.k(b)
A.k(c)
A.k(d)
s=this.a
B.e.bg(s.ag(c,d),0,s.ag(this.b+b,d))
return 1},
$S:35}
A.jl.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.nT.prototype={
$1(a){return this.a.p(0,B.o.a7(a))},
$S:50}
A.nS.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.b.p(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:111}
A.oe.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.br)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.b7(a.bu(!0))
return new A.F(r,s>=0?A.b7(a.ak()):null)},
$S:112}
A.ml.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.X(0,new A.mk(this.b,o,a),t.P)
return A.b7(a.ak())},
$S:113}
A.mk.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aE(s,s.r,s.e,A.h(s).i("aE<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.bR(r,m.b,new A.mj(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.r(B.z)},
$S:3}
A.mj.prototype={
$1(a){return this.a.ij(this.b,a,this.c.b.length)},
$S:1}
A.mm.prototype={
$2(a,b){var s,r
A.k(a)
A.k(b)
s=this.a.bv(b)
r=A.ci(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.ba(0,b,r,s)},
$S:114}
A.mf.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.ae(s,24,new A.mg(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.ae(s,8,new A.mh(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.R(c))
if(l!==1000003||e.b.G(0,k))return
b=J.G(o)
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
if(f==null)f=new A.dJ(0,0)
if(typeof g!=="number")return g.a9()
if(typeof j!=="number")return j.a9()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.a9()
if(typeof h!=="number")return h.a9()
b.m(0,k,new A.dJ(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:42}
A.mg.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bp(f,a,4)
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
if(!q)A.r(A.R(g))
f=J.G(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.r(A.R(g))
if(typeof m!=="number")return m.a9()
if(typeof i!=="number")return A.P(i)
if(typeof p!=="number")return p.a9()
if(typeof k!=="number")return A.P(k)
if(typeof l!=="number")return A.P(l)
if(typeof j!=="number")return A.P(j)
if(typeof o!=="number")return o.a9()
if(typeof n!=="number")return n.a9()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:8}
A.mh.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.pz(B.e.gE(new Uint8Array(A.H(s.ag(a,8)))))},
$S:115}
A.me.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.X(k,new A.md(o,n,m),l)},
$S:46}
A.md.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:3}
A.lx.prototype={
$1(a){var s,r=this.b.h(0,A.aB(a))
if(r instanceof A.D)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:41}
A.ke.prototype={
d_(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.D)r=this.a.h(0,r.a)
s=J.cy(r)
if(!s.R(r,a))s=t.j.b(r)&&s.G(r,a)
else s=!0
return s},
eF(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bv(a2),a4=t.N,a5=t.X,a6=A.E(a4,a5)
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
m=A.q3([a2],s)
a1.cp(a6,m)
l=m.ad(0,B.a9)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.H(new A.ay("/P Do")))
s=A.E(s,t._)
g=new A.bI(s)
r=t.K
g.b2(0,l,A.ai(["Type","/Catalog","Pages",new A.D(k)],a4,r))
g.b2(0,k,A.ai(["Type","/Pages","Count","1","Kids",A.b([new A.D(j)],t.cH)],a4,r))
g.b2(0,j,A.ai(["Type","/Page","Parent",new A.D(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.D(i),"Resources",A.ai(["XObject",A.ai(["P",new A.D(a2)],a4,t.a4)],a4,t.bS)],a4,r))
g.ba(0,i,A.ai(["Length",""+h.length],a4,a4),h)
for(r=A.c3(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.Z(n,c,b)],e))}}g.ba(0,a2,a6,a3)
return g.aH(A.ai(["Root",new A.D(l)],a4,a5))},
fi(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.E(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.fa(k,c)}}
A.kf.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.D?this.a.h(0,s.a):s},
$S:116}
A.kg.prototype={
$1(a){var s=A.eN(A.N(this.a.$1(a)),null)
return s==null?0:s},
$S:117}
A.lq.prototype={
$1(a){return a.X(0,new A.lp(this.a,this.b,this.c),t.C)},
$S:25}
A.lp.prototype={
$1(a){return A.r4(this.a,a,this.b,this.c)},
$S:15}
A.mc.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.X(0,new A.mb(a,s.b,r,s.c,s.d),t.C)},
$S:25}
A.mb.prototype={
$1(a){var s=this
A.rQ(s.a,a,s.b,B.aM)
return A.r4(s.c,a,s.d,s.e)},
$S:15}
A.ln.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.mi.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.iX.prototype={
eZ(a){var s,r,q=a.length,p=16-B.a.a8(q,16),o=A.hg(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bg(r,0,o)
B.e.bg(r,16,a)
B.e.az(r,q,s,p)
this.a.dl(r)
return r}}
A.iY.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a2.a7(a)
r=A.hg(8)
q=A.hg(8)
p=A.q(A.qz(s,r,b),t.S)
B.b.I(p,r)
B.b.I(p,q)
o=new Uint8Array(A.H(p))
p=A.oy(A.qz(s,q,b))
return new A.F(o,A.qy(new A.dZ(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.ai)},
$S:118}
A.iZ.prototype={
$2(a,b){return A.k(a)+A.k(b)},
$S:6}
A.D.prototype={}
A.b6.prototype={
fl(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.l.ai(A.Z(j,i<64?0:i-64,k)),g=A.bi(B.b.ga3(B.h.fc(B.h.dF(B.h.aK(h,B.h.ih(h,"startxref")+9)),A.ak("\\s"))),k),f=new A.a0(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bi(s,k)
q=A.bi(f.t(),k)
for(p=0;p<q;++p){o=A.bi(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.U()))
l.d!==$&&A.hV()
l.d=i
i=A.h(j).i("aD<1,2>")
n=A.q(new A.aD(j,i),i.i("d.E"))
B.b.am(n,new A.j0())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.eg(b).U():null},
i2(a){return a instanceof A.D?this.h(0,a.a):a},
bv(a){var s,r,q=this.eg(a)
q.U()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.Z(this.a,s+2,r-21)},
cp(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.D){n=m.a
if(b.G(0,n))continue
if(p.u(n)){l=p.h(0,n)
l.toString
l=new A.a0(o,l)
l.t()
l.t()
l.t()
k=l.U()}else k=null
if(q.b(k)&&B.b.G(B.cd,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.b.I(s,m.gaG())
else if(r.b(m))B.b.I(s,m)}},
eg(a){var s=this.b.h(0,a)
s.toString
s=new A.a0(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.j0.prototype={
$2(a,b){var s=t.p6
return B.a.an(s.a(a).b,s.a(b).b)},
$S:119}
A.bI.prototype={
ba(a,b,c,d){var s=t.h,r=A.b([B.o.a7(""+b+" 0 obj\r\n"),B.o.a7(A.dg(c))],s)
if(d!=null)B.b.I(r,A.b([B.o.a7("stream\r\n"),d,B.o.a7("\r\nendstream")],s))
r.push(B.o.a7("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
b2(a,b,c){return this.ba(0,b,c,null)},
eB(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.S(s,s.r,s.e,A.h(s).i("S<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.u(m))this.b2(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.Z(q,l,k)],n))}}},
aH(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cq(A.b([],t.h))
s.p(0,B.o.a7("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.h(r).i("Y<1>")
p=A.q(new A.Y(r,q),q.i("d.E"))
B.b.bh(p)
o=new A.bD("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.dC(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.b.a0(q,s.ghI(s))}j=s.gk(0)
r=A.ci(a,t.N,t.X)
r.m(0,"Size",""+(B.b.gT(p)+1))
r="trailer\r\n"+A.dg(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.o.a7(o.A(0)))
return s.b5()}}
A.nU.prototype={
$1(a){return A.pn(a,this.a)},
$S:32}
A.nV.prototype={
$1(a){return A.pn(a,this.a)},
$S:32}
A.o8.prototype={
$2(a,b){return new A.U(A.aB(a),A.hU(b,this.a),t.eB)},
$S:121}
A.a0.prototype={
ca(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.ca()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.uY(o)}else o=!1
if(!o)break;++r
n.b=r}return B.l.ai(A.Z(q,s,r))},
U(){var s,r,q,p,o,n,m,l,k=this,j=A.eO(k.ca()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.E(t.N,t.X)
while(k.ca()!==62)q.m(0,B.h.aK(k.t(),1),k.U())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.ca()!==93)p.push(k.U());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.dq(s,62,o)+1
k.b=r
return B.l.ai(A.Z(s,o,r))}if("("===j)return k.hA()
n=k.t()
m=A.eN(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.D(m)
k.b=l
return n},
hA(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.l.ai(A.Z(o,p,s))}}
A.nN.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.rG(A.cv(a).data)
k.toString
s=t.d2.a(k)
r=J.T(s,"id")
try{k=J.T(s,"method")
k.toString
A.aB(k)
m=J.T(s,"request")
m.toString
q=A.xD(this.a,k,t.f.a(m))
p=J.T(q,"value")
k=t.A
o=t.p.b(p)?A.b([A.cv(p.buffer)],k):A.b([],k)
v.G.postMessage(A.pi(A.ai(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aU(l)
v.G.postMessage(A.pi(A.ai(["id",r,"crash",A.N(n)],t.N,t.X)),A.b([],t.A))}},
$S:122};(function aliases(){var s=J.ch.prototype
s.fh=s.A
s=A.B.prototype
s.dK=s.aa
s=A.d.prototype
s.fg=s.bt})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"vW","u7",31)
r(A.cq.prototype,"ghI","p",21)
q(A.by.prototype,"gbo","u",5)
p(A,"wd","uq",11)
q(A.aH.prototype,"gbo","u",5)
q(A.bA.prototype,"gbo","u",5)
r(A.aV.prototype,"gbT","G",5)
r(A.bb.prototype,"gbT","G",5)
var k
q(k=A.bc.prototype,"gbo","u",5)
r(k,"gis","aT","2?(n?)")
o(A,"wV","uH",26)
o(A,"wW","uI",26)
o(A,"wX","uJ",26)
p(A,"rD","wG",4)
s(A,"wZ","uc",31)
q(A.dH.prototype,"gbo","u",5)
r(A.bg.prototype,"gbT","G",5)
q(A.M.prototype,"gbo","u",5)
o(A,"rE","uK",1)
n(A,"xw",2,null,["$1$2","$2"],["rX",function(a,b){return A.rX(a,b,t.q)}],39,0)
n(A,"rV",2,null,["$1$2","$2"],["rW",function(a,b){return A.rW(a,b,t.q)}],39,0)
o(A,"x_","rf",126)
q(A.O.prototype,"ghN","bS",2)
o(A,"rZ","re",5)
m(A.bn.prototype,"gip",0,4,null,["$4"],["bq"],84,0,0)
o(A,"xx","w2",0)
l(A.a4.prototype,"geD","bR",87)
q(A.ha.prototype,"geT","cr",33)
q(A.eW.prototype,"ghO","hP",2)
o(A,"t0","p2",127)
o(A,"xE","dg",85)
q(A.b6.prototype,"gi1","i2",24)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.n,null)
q(A.n,[A.oE,J.fX,A.eQ,J.cA,A.d3,A.cq,A.d,A.e3,A.aO,A.M,A.a6,A.B,A.j1,A.bP,A.cK,A.c1,A.em,A.d2,A.eR,A.ej,A.X,A.a9,A.bs,A.al,A.dn,A.c2,A.bU,A.jh,A.iH,A.el,A.fe,A.iC,A.S,A.aE,A.ey,A.cI,A.f3,A.hs,A.eT,A.hH,A.jN,A.hM,A.br,A.hx,A.hJ,A.ko,A.ht,A.de,A.b9,A.hv,A.d4,A.ax,A.hu,A.hF,A.jt,A.f0,A.hy,A.d7,A.f2,A.ao,A.fy,A.e4,A.io,A.kr,A.b1,A.jP,A.h8,A.eS,A.jQ,A.bJ,A.U,A.aq,A.hI,A.j5,A.hh,A.bD,A.iG,A.k4,A.fG,A.ip,A.jq,A.js,A.ig,A.bf,A.k3,A.kn,A.ir,A.jp,A.cM,A.jO,A.fV,A.b2,A.ei,A.a2,A.bL,A.fI,A.cc,A.ds,A.ih,A.k2,A.iq,A.iM,A.dZ,A.fB,A.cs,A.bt,A.dz,A.kl,A.en,A.bC,A.fj,A.aA,A.I,A.bd,A.O,A.aQ,A.h9,A.k8,A.bn,A.bO,A.a4,A.bY,A.ag,A.cN,A.iO,A.kh,A.aw,A.aL,A.eu,A.ha,A.k9,A.hb,A.ke,A.iX,A.D,A.b6,A.bI,A.a0])
q(J.fX,[J.fZ,J.ev,J.ex,J.du,J.dv,J.cH,J.cf])
q(J.ex,[J.ch,J.A,A.ck,A.eG])
q(J.ch,[J.hd,J.c0,J.bN])
r(J.fY,A.eQ)
r(J.iy,J.A)
q(J.cH,[J.dt,J.ew])
q(A.d,[A.cr,A.x,A.bQ,A.a_,A.bH,A.eU,A.bV,A.cF,A.d6,A.hr,A.hG,A.ct,A.d_,A.e5,A.e6,A.e7,A.e8,A.e9,A.ea,A.eb,A.ec,A.ed,A.ee,A.ef,A.eg,A.eh,A.eo,A.aK,A.cO,A.cP,A.cQ,A.cR,A.cS,A.cT,A.cU,A.cV,A.cW,A.cX,A.cY,A.cZ,A.dC])
q(A.cr,[A.cB,A.fk])
r(A.eZ,A.cB)
r(A.eY,A.fk)
q(A.aO,[A.fA,A.i6,A.fW,A.fz,A.hn,A.nt,A.nv,A.jJ,A.jI,A.kX,A.jZ,A.k1,A.iE,A.nL,A.nW,A.nX,A.mQ,A.jr,A.i3,A.i0,A.i9,A.ia,A.nZ,A.nY,A.mF,A.mG,A.jv,A.jH,A.jB,A.jA,A.jx,A.jz,A.jw,A.jD,A.jE,A.jC,A.jF,A.m_,A.l3,A.l0,A.l4,A.m4,A.m6,A.kQ,A.kS,A.kT,A.kU,A.kW,A.lt,A.lv,A.lu,A.lE,A.km,A.lb,A.le,A.lk,A.lf,A.lg,A.lh,A.lj,A.ld,A.la,A.mt,A.mu,A.ms,A.mp,A.mo,A.mr,A.mx,A.mw,A.lF,A.m8,A.m7,A.lo,A.lA,A.lz,A.m3,A.m1,A.m0,A.lY,A.ly,A.j2,A.j3,A.j4,A.kE,A.kz,A.kB,A.kA,A.kD,A.ky,A.kt,A.ku,A.kw,A.kx,A.kv,A.mv,A.o3,A.o1,A.o0,A.o2,A.o_,A.n2,A.n5,A.n6,A.nb,A.nd,A.nc,A.na,A.n7,A.n3,A.k6,A.k7,A.l_,A.kZ,A.kP,A.lm,A.ll,A.ma,A.om,A.oo,A.on,A.lM,A.iJ,A.iL,A.iK,A.o4,A.nz,A.nA,A.iT,A.nx,A.ny,A.nR,A.nQ,A.lW,A.nw,A.mB,A.ns,A.nm,A.nn,A.ni,A.nj,A.nh,A.nk,A.nl,A.nf,A.ng,A.mL,A.mM,A.mJ,A.mK,A.mI,A.n_,A.oc,A.mS,A.nC,A.mU,A.mT,A.mV,A.mP,A.mN,A.n1,A.n0,A.l1,A.l2,A.mn,A.kO,A.kN,A.my,A.lR,A.lQ,A.lO,A.lP,A.l8,A.l6,A.l5,A.mZ,A.mX,A.mY,A.mW,A.mD,A.nP,A.no,A.nD,A.o7,A.o6,A.o5,A.l9,A.lS,A.lT,A.lN,A.jf,A.jg,A.j7,A.jb,A.jc,A.jd,A.je,A.nK,A.nH,A.lw,A.lU,A.og,A.oh,A.oi,A.oj,A.lD,A.lH,A.lG,A.ob,A.o9,A.oa,A.ki,A.ok,A.lC,A.od,A.kc,A.ka,A.kb,A.iR,A.iQ,A.jo,A.jn,A.jm,A.jl,A.nT,A.nS,A.oe,A.ml,A.mk,A.mj,A.mg,A.mh,A.me,A.md,A.lx,A.kf,A.kg,A.lq,A.lp,A.mc,A.mb,A.ln,A.mi,A.iY,A.nU,A.nV,A.nN])
q(A.fA,[A.jM,A.i7,A.id,A.iA,A.nu,A.kY,A.mA,A.k_,A.k0,A.iD,A.iF,A.ic,A.ib,A.mE,A.jG,A.jy,A.m5,A.kV,A.lr,A.ls,A.lZ,A.li,A.kF,A.kH,A.kG,A.kI,A.kC,A.n8,A.n9,A.n4,A.kM,A.ol,A.op,A.mO,A.mz,A.l7,A.j9,A.ja,A.nF,A.nG,A.nI,A.nJ,A.of,A.lI,A.lJ,A.lK,A.kj,A.kd,A.mm,A.mf,A.iZ,A.j0,A.o8])
r(A.bE,A.eY)
q(A.M,[A.by,A.bc,A.dH])
q(A.a6,[A.cg,A.bZ,A.h0,A.hp,A.hi,A.hw,A.fw,A.bl,A.eV,A.ho,A.d0,A.fC])
r(A.dE,A.B)
r(A.ay,A.dE)
q(A.x,[A.a5,A.bG,A.Y,A.au,A.aD,A.d5,A.f1])
q(A.a5,[A.bW,A.az,A.bq,A.f_])
r(A.cC,A.bQ)
r(A.dr,A.bV)
r(A.dq,A.cF)
q(A.al,[A.aR,A.c4])
q(A.aR,[A.F,A.d9,A.f8,A.f9,A.fa,A.da,A.dJ,A.fb,A.db,A.fc])
q(A.c4,[A.dc,A.dK,A.dd,A.dL])
q(A.dn,[A.aH,A.bA])
q(A.bU,[A.dp,A.fd])
q(A.dp,[A.aV,A.bb])
r(A.bM,A.fW)
q(A.fz,[A.iU,A.jK,A.jL,A.kp,A.jR,A.jV,A.jU,A.jT,A.jS,A.jY,A.jX,A.jW,A.ju,A.m9,A.fE,A.kK,A.i2,A.kR,A.lc,A.mq,A.m2,A.ne,A.j8,A.lB])
r(A.eL,A.bZ)
q(A.hn,[A.hm,A.dm])
r(A.cJ,A.bc)
r(A.dx,A.ck)
q(A.eG,[A.eA,A.aF])
q(A.aF,[A.f4,A.f6])
r(A.f5,A.f4)
r(A.cl,A.f5)
r(A.f7,A.f6)
r(A.b4,A.f7)
q(A.cl,[A.eB,A.eC])
q(A.b4,[A.eD,A.eE,A.eF,A.eH,A.eI,A.eJ,A.cL])
r(A.dM,A.hw)
r(A.eX,A.hv)
r(A.dI,A.dH)
r(A.bg,A.fd)
q(A.ao,[A.hL,A.hK,A.fK,A.hq,A.cE])
r(A.fF,A.e4)
r(A.h1,A.fF)
r(A.h3,A.hL)
r(A.h2,A.hK)
q(A.bl,[A.bS,A.fS])
r(A.kJ,A.jq)
r(A.kL,A.js)
q(A.jP,[A.dF,A.e1,A.bz,A.aJ,A.ce,A.h_,A.im,A.K,A.cm])
q(A.cM,[A.h4,A.cn])
r(A.dk,A.bJ)
q(A.dk,[A.fu,A.fv])
r(A.fU,A.fV)
r(A.fJ,A.fy)
q(A.cE,[A.hz,A.hC,A.hD])
q(A.fJ,[A.hB,A.hE])
r(A.hA,A.hB)
q(A.hE,[A.hj,A.hk])
r(A.fD,A.eh)
r(A.fH,A.bL)
r(A.cd,A.ds)
r(A.iz,A.ih)
q(A.aK,[A.fL,A.fM,A.fN,A.fO,A.fP,A.fQ,A.ep,A.eq,A.er,A.fR,A.es,A.et])
r(A.eW,A.hb)
s(A.dE,A.bs)
s(A.fk,A.B)
s(A.f4,A.B)
s(A.f5,A.a9)
s(A.f6,A.B)
s(A.f7,A.a9)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",m:"double",t:"num",o:"String",p:"bool",aq:"Null",l:"List",n:"Object",v:"Map",aa:"JSObject"},mangledNames:{},types:["p(c)","c(c)","~(c)","aq(c)","~()","p(n?)","c(c,c)","Q(O)","l<m>(c)","~(bt)","p(ag)","c()","Q()","m(m)","bn(c)","aQ(c)","m(l<m>)","c(a4,a4)","~(O)","o(c)","~(@)","~(l<c>)","l<c>(O)","m(a4)","n?(n?)","aQ(O)","~(~())","c(m)","~(fj)","aq(@)","l<v<o,n?>>(O)","c(@,@)","p(@)","p(aL)","v<o,n?>(v<o,n?>,v<o,n?>,v<o,n?>)","c(c,c,c,c)","aq()","c(ag,ag)","m(c)","0^(0^,0^)<t>","p(bO)","p(o)","~(c,l<m>)","~(c,bt)","Q(c)","0&()","aq(O)","v<o,n?>(O)","c(O)","m(m?,m)","~(o)","v<c,aA>(O)","c?(c)","Q(o)","m?(c)","p(m)","0^(0^(O))<n?>","v<c,aA>(O,d<c>)","+(Q,v<c,aA>)({onTop!be<c>})","+(Q,v<c,aA>)(O)","v<c,aA>(Q,d<c>)","bC(n?)","~(c,aA)","~(c,l<bC>)","p(U<c,c>)","p(+(c,c))","bn?(c)","n?(n?,v<o,n?>)","l<n?>(n?,d<c>)","0^(O,l<c>,0^(O))<n?>","~(d<c>)","~(d<c>,~(l<c>))","l<+(aQ,l<m>)>(c)","~(l<c>{isTidy:p})","~(n?,n?)","aq(n,co)","l<+bounds,type(l<m>,c)>(c)","o(m)","v<o,n?>(o)","c(+end,start,text(c,c,o),+end,start,text(c,c,o))","~(~(c,bt))","l<+bytes,filter,number(Q,n,c)>(O)","~(c,l<+bounds,type(l<m>,c)>)","~(o,o)","l<m>(m,m,m,m)","o(n?)","p(+box,id(l<m>,c))","m(m,m)","~(c,@)","U<+(c,+family,isBold,isItalic(o,p,p)),c>(U<+(c,+family,isBold,isItalic(o,p,p)),c>,U<+(c,+family,isBold,isItalic(o,p,p)),c>)","a4(a4,a4)","p(v<n?,n?>)","c(a4)","p()","p(l<a4>)","c(bY,bY)","aq(@,co)","p(cM)","p(a4)","@(@)","m(ag)","ag(ag,ag)","~(c,cs)","cs(c)","m(m,aL)","l<n?>(o)","Q?(O)","v<o,n?>(c)","c(+(c,c,Q),+(c,c,Q))","p(+(c,c,Q))","c(c,c,c)","~(o[Q?])","+(b6,b6?)(O)","b6(O)","~(c,c)","dD(c)","n?(o)","c(o)","+(Q,Q)(o[l<c>])","c(U<c,c>,U<c,c>)","aq(~())","U<o,n?>(@,@)","~(aa)","l<v<o,n?>>(c)","@(o)","@(@,o)","p(l<m>)","d<v<o,n?>>(n?)","be<c>(c)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.F&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.d9&&a.b(c.a)&&b.b(c.b),"2;box,id":(a,b)=>c=>c instanceof A.f8&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.f9&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fa&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.da&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.dJ&&a.b(c.a)&&b.b(c.b),"2;isAfterGap,places":(a,b)=>c=>c instanceof A.fb&&a.b(c.a)&&b.b(c.b),"2;isDownward,scale":(a,b)=>c=>c instanceof A.db&&a.b(c.a)&&b.b(c.b),"2;picture,rect":(a,b)=>c=>c instanceof A.fc&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.dc&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.dK&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.dd&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dL&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.v6(v.typeUniverse,JSON.parse('{"bN":"ch","hd":"ch","c0":"ch","xW":"ck","fZ":{"p":[],"a1":[]},"ev":{"aq":[],"a1":[]},"ex":{"aa":[]},"ch":{"aa":[]},"A":{"l":["1"],"x":["1"],"aa":[],"d":["1"],"aC":["1"]},"fY":{"eQ":[]},"iy":{"A":["1"],"l":["1"],"x":["1"],"aa":[],"d":["1"],"aC":["1"]},"cA":{"u":["1"]},"cH":{"m":[],"t":[],"bm":["t"]},"dt":{"m":[],"c":[],"t":[],"bm":["t"],"a1":[]},"ew":{"m":[],"t":[],"bm":["t"],"a1":[]},"cf":{"o":[],"bm":["o"],"iP":[],"aC":["@"],"a1":[]},"d3":{"oB":[]},"cq":{"oB":[]},"cr":{"d":["2"]},"e3":{"u":["2"]},"cB":{"cr":["1","2"],"d":["2"],"d.E":"2"},"eZ":{"cB":["1","2"],"cr":["1","2"],"x":["2"],"d":["2"],"d.E":"2"},"eY":{"B":["2"],"l":["2"],"cr":["1","2"],"x":["2"],"d":["2"]},"bE":{"eY":["1","2"],"B":["2"],"l":["2"],"cr":["1","2"],"x":["2"],"d":["2"],"B.E":"2","d.E":"2"},"by":{"M":["3","4"],"v":["3","4"],"M.K":"3","M.V":"4"},"cg":{"a6":[]},"ay":{"B":["c"],"bs":["c"],"l":["c"],"x":["c"],"d":["c"],"B.E":"c","bs.E":"c"},"x":{"d":["1"]},"a5":{"x":["1"],"d":["1"]},"bW":{"a5":["1"],"x":["1"],"d":["1"],"d.E":"1","a5.E":"1"},"bP":{"u":["1"]},"bQ":{"d":["2"],"d.E":"2"},"cC":{"bQ":["1","2"],"x":["2"],"d":["2"],"d.E":"2"},"cK":{"u":["2"]},"az":{"a5":["2"],"x":["2"],"d":["2"],"d.E":"2","a5.E":"2"},"a_":{"d":["1"],"d.E":"1"},"c1":{"u":["1"]},"bH":{"d":["2"],"d.E":"2"},"em":{"u":["2"]},"eU":{"d":["1"],"d.E":"1"},"d2":{"u":["1"]},"bV":{"d":["1"],"d.E":"1"},"dr":{"bV":["1"],"x":["1"],"d":["1"],"d.E":"1"},"eR":{"u":["1"]},"bG":{"x":["1"],"d":["1"],"d.E":"1"},"ej":{"u":["1"]},"cF":{"d":["+(c,1)"],"d.E":"+(c,1)"},"dq":{"cF":["1"],"x":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"X":{"u":["+(c,1)"]},"dE":{"B":["1"],"bs":["1"],"l":["1"],"x":["1"],"d":["1"]},"bq":{"a5":["1"],"x":["1"],"d":["1"],"d.E":"1","a5.E":"1"},"F":{"aR":[],"al":[]},"d9":{"aR":[],"al":[]},"f8":{"aR":[],"al":[]},"f9":{"aR":[],"al":[]},"fa":{"aR":[],"al":[]},"da":{"aR":[],"al":[]},"dJ":{"aR":[],"al":[]},"fb":{"aR":[],"al":[]},"db":{"aR":[],"al":[]},"fc":{"aR":[],"al":[]},"dc":{"c4":[],"al":[]},"dK":{"c4":[],"al":[]},"dd":{"c4":[],"al":[]},"dL":{"c4":[],"al":[]},"dn":{"v":["1","2"]},"aH":{"dn":["1","2"],"v":["1","2"]},"d6":{"d":["1"],"d.E":"1"},"c2":{"u":["1"]},"bA":{"dn":["1","2"],"v":["1","2"]},"dp":{"bU":["1"],"be":["1"],"x":["1"],"d":["1"]},"aV":{"dp":["1"],"bU":["1"],"be":["1"],"x":["1"],"d":["1"]},"bb":{"dp":["1"],"bU":["1"],"be":["1"],"x":["1"],"d":["1"]},"fW":{"aO":[],"bK":[]},"bM":{"aO":[],"bK":[]},"eL":{"bZ":[],"a6":[]},"h0":{"a6":[]},"hp":{"a6":[]},"fe":{"co":[]},"aO":{"bK":[]},"fz":{"aO":[],"bK":[]},"fA":{"aO":[],"bK":[]},"hn":{"aO":[],"bK":[]},"hm":{"aO":[],"bK":[]},"dm":{"aO":[],"bK":[]},"hi":{"a6":[]},"bc":{"M":["1","2"],"oG":["1","2"],"v":["1","2"],"M.K":"1","M.V":"2"},"Y":{"x":["1"],"d":["1"],"d.E":"1"},"S":{"u":["1"]},"au":{"x":["1"],"d":["1"],"d.E":"1"},"aE":{"u":["1"]},"aD":{"x":["U<1,2>"],"d":["U<1,2>"],"d.E":"U<1,2>"},"ey":{"u":["U<1,2>"]},"cJ":{"bc":["1","2"],"M":["1","2"],"oG":["1","2"],"v":["1","2"],"M.K":"1","M.V":"2"},"aR":{"al":[]},"c4":{"al":[]},"cI":{"uy":[],"iP":[]},"f3":{"eP":[],"dw":[]},"hr":{"d":["eP"],"d.E":"eP"},"hs":{"u":["eP"]},"eT":{"dw":[]},"hG":{"d":["dw"],"d.E":"dw"},"hH":{"u":["dw"]},"dx":{"ck":[],"aa":[],"e0":[],"a1":[]},"ck":{"aa":[],"e0":[],"a1":[]},"eG":{"aa":[]},"hM":{"e0":[]},"eA":{"oA":[],"aa":[],"a1":[]},"aF":{"b3":["1"],"aa":[],"aC":["1"]},"cl":{"B":["m"],"aF":["m"],"l":["m"],"b3":["m"],"x":["m"],"aa":[],"aC":["m"],"d":["m"],"a9":["m"]},"b4":{"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"]},"eB":{"cl":[],"ij":[],"B":["m"],"aF":["m"],"l":["m"],"b3":["m"],"x":["m"],"aa":[],"aC":["m"],"d":["m"],"a9":["m"],"a1":[],"B.E":"m","a9.E":"m"},"eC":{"cl":[],"ik":[],"B":["m"],"aF":["m"],"l":["m"],"b3":["m"],"x":["m"],"aa":[],"aC":["m"],"d":["m"],"a9":["m"],"a1":[],"B.E":"m","a9.E":"m"},"eD":{"b4":[],"it":[],"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"],"a1":[],"B.E":"c","a9.E":"c"},"eE":{"b4":[],"iu":[],"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"],"a1":[],"B.E":"c","a9.E":"c"},"eF":{"b4":[],"iv":[],"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"],"a1":[],"B.E":"c","a9.E":"c"},"eH":{"b4":[],"jj":[],"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"],"a1":[],"B.E":"c","a9.E":"c"},"eI":{"b4":[],"dD":[],"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"],"a1":[],"B.E":"c","a9.E":"c"},"eJ":{"b4":[],"jk":[],"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"],"a1":[],"B.E":"c","a9.E":"c"},"cL":{"b4":[],"Q":[],"B":["c"],"aF":["c"],"l":["c"],"b3":["c"],"x":["c"],"aa":[],"aC":["c"],"d":["c"],"a9":["c"],"a1":[],"B.E":"c","a9.E":"c"},"hw":{"a6":[]},"dM":{"bZ":[],"a6":[]},"de":{"u":["1"]},"ct":{"d":["1"],"d.E":"1"},"b9":{"a6":[]},"eX":{"hv":["1"]},"ax":{"cD":["1"]},"dH":{"M":["1","2"],"v":["1","2"]},"dI":{"dH":["1","2"],"M":["1","2"],"v":["1","2"],"M.K":"1","M.V":"2"},"d5":{"x":["1"],"d":["1"],"d.E":"1"},"f0":{"u":["1"]},"bg":{"bU":["1"],"q1":["1"],"be":["1"],"x":["1"],"d":["1"]},"d7":{"u":["1"]},"B":{"l":["1"],"x":["1"],"d":["1"]},"M":{"v":["1","2"]},"f1":{"x":["2"],"d":["2"],"d.E":"2"},"f2":{"u":["2"]},"bU":{"be":["1"],"x":["1"],"d":["1"]},"fd":{"bU":["1"],"be":["1"],"x":["1"],"d":["1"]},"hL":{"ao":["o","l<c>"]},"hK":{"ao":["l<c>","o"]},"fy":{"bB":["l<c>"]},"fF":{"e4":["o","l<c>"]},"fK":{"ao":["o","o"],"ao.T":"o"},"h1":{"e4":["o","l<c>"]},"h3":{"ao":["o","l<c>"],"ao.T":"l<c>"},"h2":{"ao":["l<c>","o"],"ao.T":"o"},"hq":{"ao":["o","l<c>"],"ao.T":"l<c>"},"b1":{"bm":["b1"]},"m":{"t":[],"bm":["t"]},"c":{"t":[],"bm":["t"]},"l":{"x":["1"],"d":["1"]},"t":{"bm":["t"]},"eP":{"dw":[]},"be":{"x":["1"],"d":["1"]},"o":{"bm":["o"],"iP":[]},"fw":{"a6":[]},"bZ":{"a6":[]},"bl":{"a6":[]},"bS":{"a6":[]},"fS":{"bS":[],"a6":[]},"eV":{"a6":[]},"ho":{"a6":[]},"d0":{"a6":[]},"fC":{"a6":[]},"h8":{"a6":[]},"eS":{"a6":[]},"f_":{"a5":["1"],"x":["1"],"d":["1"],"d.E":"1","a5.E":"1"},"hI":{"co":[]},"d_":{"d":["c"],"d.E":"c"},"hh":{"u":["c"]},"iv":{"l":["c"],"x":["c"],"d":["c"]},"Q":{"l":["c"],"x":["c"],"d":["c"]},"jk":{"l":["c"],"x":["c"],"d":["c"]},"it":{"l":["c"],"x":["c"],"d":["c"]},"jj":{"l":["c"],"x":["c"],"d":["c"]},"iu":{"l":["c"],"x":["c"],"d":["c"]},"dD":{"l":["c"],"x":["c"],"d":["c"]},"ij":{"l":["m"],"x":["m"],"d":["m"]},"ik":{"l":["m"],"x":["m"],"d":["m"]},"h4":{"cM":[]},"fU":{"fV":[]},"cn":{"cM":[]},"ei":{"bB":["b2"]},"cE":{"ao":["l<c>","b2"]},"fJ":{"bB":["l<c>"]},"hz":{"cE":[],"ao":["l<c>","b2"],"ao.T":"b2"},"hB":{"bB":["l<c>"]},"hA":{"bB":["l<c>"]},"hC":{"cE":[],"ao":["l<c>","b2"],"ao.T":"b2"},"hD":{"cE":[],"ao":["l<c>","b2"],"ao.T":"b2"},"hE":{"bB":["l<c>"]},"hj":{"bB":["l<c>"]},"hk":{"bB":["l<c>"]},"a2":{"u":["t"]},"e5":{"J":[],"d":["t"],"d.E":"t"},"e6":{"J":[],"d":["t"],"d.E":"t"},"e7":{"J":[],"d":["t"],"d.E":"t"},"e8":{"J":[],"d":["t"],"d.E":"t"},"e9":{"J":[],"d":["t"],"d.E":"t"},"ea":{"J":[],"d":["t"],"d.E":"t"},"eb":{"J":[],"d":["t"],"d.E":"t"},"ec":{"J":[],"d":["t"],"d.E":"t"},"ed":{"J":[],"d":["t"],"d.E":"t"},"ee":{"J":[],"d":["t"],"d.E":"t"},"ef":{"J":[],"d":["t"],"d.E":"t"},"eg":{"J":[],"d":["t"],"d.E":"t"},"eh":{"J":[],"d":["t"],"d.E":"t"},"fD":{"J":[],"d":["t"],"d.E":"t"},"fH":{"bL":[]},"cd":{"ds":[]},"eo":{"d":["w"],"d.E":"w"},"aK":{"d":["w"]},"fL":{"aK":[],"d":["w"],"d.E":"w"},"fM":{"aK":[],"d":["w"],"d.E":"w"},"fN":{"aK":[],"d":["w"],"d.E":"w"},"fO":{"aK":[],"d":["w"],"d.E":"w"},"fP":{"aK":[],"d":["w"],"d.E":"w"},"fQ":{"aK":[],"d":["w"],"d.E":"w"},"ep":{"aK":[],"d":["w"],"d.E":"w"},"eq":{"aK":[],"d":["w"],"d.E":"w"},"er":{"aK":[],"d":["w"],"d.E":"w"},"fR":{"aK":[],"d":["w"],"d.E":"w"},"es":{"aK":[],"d":["w"],"d.E":"w"},"et":{"aK":[],"d":["w"],"d.E":"w"},"cO":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cP":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cQ":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cR":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cS":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cT":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cU":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cV":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cW":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cX":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cY":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"cZ":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"dC":{"w":[],"J":[],"d":["t"],"u":["w"],"d.E":"t"},"eW":{"hb":[]},"w":{"J":[],"u":["w"],"d":["t"]}}'))
A.v5(v.typeUniverse,JSON.parse('{"dE":1,"fk":2,"aF":1,"fd":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aM
return{v:s("b9"),lo:s("e0"),fW:s("oA"),aO:s("e1"),i:s("J"),bP:s("bm<@>"),M:s("aV<o>"),cs:s("b1"),U:s("x<@>"),mF:s("I"),Q:s("a6"),ga:s("en"),pk:s("ij"),kI:s("ik"),Z:s("bK"),aD:s("bA<aJ,c>"),mj:s("bA<c,o>"),e:s("bb<c>"),b:s("cc"),r:s("ds"),id:s("bM<m>"),a7:s("eu"),m6:s("it"),bW:s("iu"),jx:s("iv"),bx:s("d<v<o,n?>>"),kk:s("d<m>"),e7:s("d<@>"),Y:s("d<c>"),fT:s("A<en>"),f0:s("A<eo>"),fI:s("A<eu>"),A:s("A<aa>"),k5:s("A<bO>"),b0:s("A<l<a4>>"),m:s("A<l<m>>"),ic:s("A<v<o,n>>"),d:s("A<v<o,n?>>"),kG:s("A<v<n?,n?>>"),e1:s("A<O>"),D:s("A<aL>"),aq:s("A<h9>"),bw:s("A<dz>"),gy:s("A<bd>"),cY:s("A<aQ>"),pl:s("A<cN>"),dz:s("A<+bounds,type(l<m>,c)>"),ax:s("A<+box,id(l<m>,c)>"),lU:s("A<+(aQ,l<m>)>"),lj:s("A<+picture,rect(aQ,l<m>)>"),jY:s("A<+bytes,dictionary(Q,v<o,n?>)>"),iX:s("A<+isAfterGap,places(p,l<ag>)>"),nb:s("A<+isDownward,scale(p,m)>"),hV:s("A<+(c,l<m>)>"),hD:s("A<+(c,c)>"),gY:s("A<+bytes,filter,number(Q,n,c)>"),eL:s("A<+(c,c,Q)>"),hR:s("A<+end,start,text(c,c,o)>"),cH:s("A<D>"),ne:s("A<be<c>>"),a5:s("A<bC>"),s:s("A<o>"),gK:s("A<bY>"),J:s("A<a4>"),h:s("A<Q>"),jN:s("A<ag>"),u:s("A<m>"),dG:s("A<@>"),t:s("A<c>"),dM:s("A<n?>"),oa:s("A<p?>"),kN:s("A<c?>"),a:s("A<t>"),iy:s("aC<@>"),T:s("ev"),bp:s("aa"),dY:s("bN"),dX:s("b3<@>"),iM:s("bO"),ov:s("l<bO>"),jj:s("l<l<m>>"),fS:s("l<v<o,n?>>"),d0:s("l<+bounds,type(l<m>,c)>"),iU:s("l<+(aQ,l<m>)>"),jZ:s("l<+bytes,filter,number(Q,n,c)>"),W:s("l<bC>"),bF:s("l<o>"),g:s("l<a4>"),_:s("l<Q>"),H:s("l<m>"),j:s("l<@>"),L:s("l<c>"),oT:s("l<t>"),p6:s("U<c,c>"),aw:s("U<+(c,+family,isBold,isItalic(o,p,p)),c>"),eB:s("U<o,n?>"),bS:s("v<o,D>"),f:s("v<@,@>"),e5:s("v<c,aA>"),mV:s("v<c,c>"),G:s("v<o,n?>"),o_:s("v<c,n?>"),d2:s("v<n?,n?>"),nE:s("az<l<m>,m>"),eb:s("dx"),dQ:s("cl"),aj:s("b4"),ho:s("cL"),P:s("aq"),K:s("n"),nP:s("O"),w:s("aL"),lC:s("cn"),aK:s("dz"),R:s("bn"),C:s("aQ"),bJ:s("cN"),f7:s("bS"),lZ:s("xZ"),dN:s("+()"),bb:s("+bounds,type(l<m>,c)"),bi:s("+box,id(l<m>,c)"),gk:s("+dictionary,jpeg(v<o,n?>,Q)"),iR:s("+(b6,b6?)"),gm:s("+(Q,v<c,aA>)"),du:s("+bytes,dictionary(Q,v<o,n?>)"),kM:s("+height,width(m,m)"),fz:s("+(c,+family,isBold,isItalic(o,p,p))"),k:s("+(c,c)"),fe:s("+(n?,n?)"),jT:s("+bytes,filter,number(Q,n,c)"),kW:s("+(c,c,Q)"),cV:s("+end,start,text(c,c,o)"),a4:s("D"),lu:s("eP"),l_:s("bq<+isAfterGap,places(p,l<ag>)>"),mO:s("d_"),m5:s("b6"),nO:s("be<c>"),E:s("bB<b2>"),l:s("co"),fb:s("bC"),N:s("o"),p3:s("bY"),B:s("a4"),aJ:s("a1"),do:s("bZ"),hM:s("jj"),mC:s("dD"),nn:s("jk"),p:s("Q"),cx:s("c0"),hw:s("a_<l<a4>>"),ar:s("a_<ag>"),o4:s("a_<c>"),c:s("ax<@>"),mp:s("dI<n?,n?>"),fu:s("aA"),hW:s("cs"),x:s("ag"),n3:s("ct<v<o,n?>>"),y:s("p"),as:s("p(l<a4>)"),iW:s("p(n)"),gx:s("p(ag)"),gw:s("p(c)"),V:s("m"),lg:s("m(l<m>)"),z:s("@"),mY:s("@()"),mq:s("@(n)"),ng:s("@(n,co)"),S:s("c"),cX:s("cD<aq>?"),mU:s("aa?"),X:s("n?"),iI:s("bn?"),jv:s("o?"),nh:s("Q?"),F:s("d4<@,@>?"),nF:s("hy?"),fU:s("p?"),jX:s("m?"),I:s("c?"),n:s("t?"),q:s("t"),o:s("~"),O:s("~()"),fM:s("~(l<c>)"),aG:s("~(c,bt)"),lD:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bP=J.fX.prototype
B.b=J.A.prototype
B.a=J.dt.prototype
B.c=J.cH.prototype
B.h=J.cf.prototype
B.bQ=J.bN.prototype
B.bR=J.ex.prototype
B.co=A.eA.prototype
B.y=A.eB.prototype
B.ak=A.eC.prototype
B.al=A.eD.prototype
B.a_=A.eE.prototype
B.am=A.eF.prototype
B.q=A.eH.prototype
B.t=A.eI.prototype
B.e=A.cL.prototype
B.aZ=J.hd.prototype
B.aq=J.c0.prototype
B.B=new A.e1(0,"littleEndian")
B.N=new A.e1(1,"bigEndian")
B.O=new A.bM(A.rV(),t.id)
B.a9=new A.bM(A.rV(),A.aM("bM<c>"))
B.a1=new A.bM(A.xw(),t.id)
B.ar=new A.ej(A.aM("ej<0&>"))
B.P=new A.fG()
B.aa=new A.fG()
B.dW=new A.io()
B.b6=new A.fK()
B.as=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.b7=function() {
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
B.bc=function(getTagFallback) {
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
B.b8=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bb=function(hooks) {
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
B.ba=function(hooks) {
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
B.b9=function(hooks) {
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
B.at=function(hooks) { return hooks; }

B.l=new A.h1()
B.o=new A.h3()
B.bd=new A.h8()
B.C=new A.j1()
B.a2=new A.hq()
B.be=new A.jp()
B.Q=new A.jt()
B.au=new A.hz()
B.bf=new A.hC()
B.bg=new A.hD()
B.a3=new A.hI()
B.ab=new A.bz(0,"rgba")
B.av=new A.bz(1,"bgra")
B.aw=new A.bz(2,"abgr")
B.ax=new A.bz(3,"argb")
B.ac=new A.bz(4,"rgb")
B.ay=new A.bz(5,"bgr")
B.az=new A.bz(6,"grayAlpha")
B.aA=new A.bz(7,"red")
B.R=new A.fD(4294967295)
B.cV=new A.K(34,"commentNotAdded")
B.f=s([],t.s)
B.v=new A.I(B.cV,null,null,null,B.f,null)
B.cy=new A.K(10,"formUnchangeable")
B.bh=new A.I(B.cy,null,null,null,B.f,null)
B.cL=new A.K(24,"pictureNotAdded")
B.S=new A.I(B.cL,null,null,null,B.f,null)
B.d9=new A.K(49,"passwordTooLong")
B.bi=new A.I(B.d9,null,null,null,B.f,null)
B.cx=new A.K(1,"emptyFile")
B.bj=new A.I(B.cx,null,null,null,B.f,null)
B.d0=new A.K(40,"orderFailed")
B.bk=new A.I(B.d0,null,null,null,B.f,null)
B.cR=new A.K(30,"commentLocked")
B.bl=new A.I(B.cR,null,null,null,B.f,null)
B.cU=new A.K(33,"commentNotRemoved")
B.bm=new A.I(B.cU,null,null,null,B.f,null)
B.d8=new A.K(48,"passwordLetters")
B.bn=new A.I(B.d8,null,null,null,B.f,null)
B.u=new A.K(0,"unexpected")
B.bo=new A.I(B.u,null,null,null,B.f,"A chosen page has no file.")
B.cN=new A.K(27,"formNotCopied")
B.aB=new A.I(B.cN,null,null,null,B.f,null)
B.d6=new A.K(46,"isOwnerPassword")
B.bp=new A.I(B.d6,null,null,null,B.f,null)
B.d7=new A.K(47,"passwordMissing")
B.bq=new A.I(B.d7,null,null,null,B.f,null)
B.d2=new A.K(42,"formPicturesFixed")
B.br=new A.I(B.d2,null,null,null,B.f,null)
B.bs=new A.I(B.u,null,null,null,B.f,"The next text is missing.")
B.cM=new A.K(25,"pictureTooLarge")
B.bt=new A.I(B.cM,null,null,null,B.f,null)
B.cz=new A.K(11,"noMemory")
B.ad=new A.I(B.cz,null,null,null,B.f,null)
B.dd=new A.K(8,"notWritten")
B.D=new A.I(B.dd,null,null,null,B.f,null)
B.bu=new A.I(B.u,null,null,null,B.f,"The comment has no place on the page.")
B.bv=new A.I(B.u,null,null,null,B.f,"The comment has no size on the page.")
B.d3=new A.K(43,"notAllowed")
B.aC=new A.I(B.d3,null,null,null,B.f,null)
B.cT=new A.K(32,"commentTextFailed")
B.bw=new A.I(B.cT,null,null,null,B.f,null)
B.dc=new A.K(7,"pageWithoutSize")
B.bx=new A.I(B.dc,null,null,null,B.f,null)
B.cY=new A.K(37,"formPagesFixed")
B.ae=new A.I(B.cY,null,null,null,B.f,null)
B.cB=new A.K(13,"formNotFillable")
B.by=new A.I(B.cB,null,null,null,B.f,null)
B.bz=new A.I(B.u,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.aX=new A.K(26,"pageUnchangeable")
B.z=new A.I(B.aX,null,null,null,B.f,null)
B.cC=new A.K(14,"noFields")
B.bA=new A.I(B.cC,null,null,null,B.f,null)
B.af=new A.I(B.u,null,null,null,B.f,"The picture is not valid.")
B.cS=new A.K(31,"commentTextLocked")
B.bB=new A.I(B.cS,null,null,null,B.f,null)
B.bC=new A.I(B.u,null,null,null,B.f,"The picture has no size on the page.")
B.de=new A.K(9,"unusualLock")
B.bD=new A.I(B.de,null,null,null,B.f,null)
B.cO=new A.K(28,"noCommentsInForm")
B.bE=new A.I(B.cO,null,null,null,B.f,null)
B.cX=new A.K(36,"pageNotCopied")
B.aD=new A.I(B.cX,null,null,null,B.f,null)
B.cP=new A.K(29,"commentMissing")
B.a4=new A.I(B.cP,null,null,null,B.f,null)
B.aY=new A.K(4,"unknownProtection")
B.bF=new A.I(B.aY,null,null,null,B.f,null)
B.aE=new A.I(B.u,null,null,null,B.f,"There is no such text or picture.")
B.cW=new A.K(35,"noPages")
B.bG=new A.I(B.cW,null,null,null,B.f,null)
B.d5=new A.K(45,"limitsWouldGetLost")
B.bH=new A.I(B.d5,null,null,null,B.f,null)
B.bI=new A.I(B.u,null,null,null,B.f,"Could not make a new PDF.")
B.bJ=new A.I(B.u,null,null,null,B.f,"The page size is not valid.")
B.d4=new A.K(44,"limits")
B.bK=new A.I(B.d4,null,null,null,B.f,null)
B.cA=new A.K(12,"formNotOpened")
B.T=new A.I(B.cA,null,null,null,B.f,null)
B.bL=new A.bJ("Invalid Huffman code length",null,null)
B.bM=new A.bJ("Incomplete Huffman table",null,null)
B.bN=new A.bJ("Oversubscribed Huffman table",null,null)
B.F=new A.aJ(0,"uint1")
B.G=new A.aJ(1,"uint2")
B.H=new A.aJ(10,"float32")
B.I=new A.aJ(11,"float64")
B.J=new A.aJ(2,"uint4")
B.p=new A.aJ(3,"uint8")
B.U=new A.aJ(4,"uint16")
B.V=new A.aJ(5,"uint32")
B.W=new A.aJ(6,"int8")
B.X=new A.aJ(7,"int16")
B.Y=new A.aJ(8,"int32")
B.K=new A.aJ(9,"float16")
B.bO=new A.im(2,"sequence")
B.d=new A.ce(0,"none")
B.j=new A.ce(2,"ascii")
B.i=new A.ce(3,"short")
B.m=new A.ce(4,"long")
B.r=new A.ce(5,"rational")
B.L=new A.ce(7,"undefined")
B.ag=new A.h_(0,"yuv444")
B.bS=new A.h_(1,"yuv420")
B.bT=new A.h2(!1)
B.bU=s([0,0,0,0],t.u)
B.bV=s([0,0,0,0],t.t)
B.aF=s([16777216,65536,256,1],t.t)
B.bW=s([16,8,0],t.t)
B.bX=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.aG=s([252,243,207,63],t.t)
B.aH=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.bY=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.bZ=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.aI=s([63,207,243,252],t.t)
B.c_=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.a5=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.c0=s([8,16],t.t)
B.c1=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.aJ=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.c2=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.aK=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.A=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.Z=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.c3=s(["Font"],t.s)
B.aL=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.c4=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.n=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.ah=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.aM=s([1,0,0,1,0,0],t.u)
B.aN=s([254,253,251,247,239,223,191,127],t.t)
B.c5=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.c6=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.aO=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.aP=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.c7=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.c9=s([],t.k5)
B.ca=s([],t.d)
B.M=s([],t.D)
B.ai=s([],t.t)
B.c8=s([],t.dM)
B.cb=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.cc=s([0,0,0,0,0,0],t.u)
B.cd=s(["/Page","/Pages"],t.s)
B.w=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.aQ=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.aR=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.ce=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.cf=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cg=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.aS=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.aT=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.k=new A.bA([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.aj=new A.bA([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.E={}
B.x=new A.aH(B.E,[],A.aM("aH<o,n?>"))
B.ch=new A.aH(B.E,[],A.aM("aH<o,+(c,c)>"))
B.ci=new A.aH(B.E,[],A.aM("aH<c,l<bO>>"))
B.cj=new A.aH(B.E,[],A.aM("aH<c,+dictionary,jpeg(v<o,n?>,Q)>"))
B.ck=new A.aH(B.E,[],A.aM("aH<c,+height,width(m,m)>"))
B.cr={high:0,medium:1,low:2}
B.dk=new A.da(200,85)
B.dj=new A.da(150,75)
B.di=new A.da(100,60)
B.cl=new A.aH(B.cr,[B.dk,B.dj,B.di],A.aM("aH<o,+dots,jpeg(c,c)>"))
B.cm=new A.bA([B.F,1,B.G,3,B.J,15,B.p,255,B.U,65535,B.V,4294967295,B.W,127,B.X,32767,B.Y,2147483647,B.K,1,B.H,1,B.I,1],t.aD)
B.cn=new A.bA([B.F,1,B.G,1,B.J,1,B.p,1,B.U,2,B.V,4,B.W,1,B.X,2,B.Y,4,B.K,2,B.H,4,B.I,8],t.aD)
B.an=new A.cm(0,"number")
B.a6=new A.cm(1,"name")
B.ao=new A.cm(2,"string")
B.a7=new A.cm(3,"list")
B.cw=new A.cm(4,"dictionary")
B.aU=new A.cm(5,"other")
B.cD=new A.K(15,"fieldNotFillable")
B.cE=new A.K(16,"fieldReadOnly")
B.aV=new A.K(17,"fieldUnchangeable")
B.cF=new A.K(18,"choiceStays")
B.aW=new A.K(19,"letters")
B.cG=new A.K(2,"needsPassword")
B.cH=new A.K(20,"choiceLetters")
B.cI=new A.K(21,"tooManyLetters")
B.cJ=new A.K(22,"textTooLong")
B.cK=new A.K(23,"stampHidden")
B.cQ=new A.K(3,"wrongPassword")
B.cZ=new A.K(38,"deleteDamagedPageToo")
B.d_=new A.K(39,"pagesFixedByDamage")
B.d1=new A.K(41,"cropTooSmall")
B.da=new A.K(5,"notPdf")
B.db=new A.K(6,"pageDamaged")
B.b_=new A.F(0,0)
B.b0=new A.F(0,!1)
B.df=new A.F(11,11)
B.dg=new A.F(5,15)
B.dh=new A.F(8,15)
B.cu={true:0,false:1,null:2}
B.dl=new A.aV(B.cu,3,t.M)
B.cp={"/Form":0,"/Type3":1}
B.dm=new A.aV(B.cp,2,t.M)
B.dn=new A.bb([1,3],t.e)
B.b1=new A.bb([B.K,B.H,B.I],A.aM("bb<aJ>"))
B.cq={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.dp=new A.aV(B.cq,8,t.M)
B.dq=new A.bb([3,4,5,6,7,8,11,13,14,17,18,28],t.e)
B.dr=new A.bb([null,"1"],A.aM("bb<o?>"))
B.ds=new A.bb([40,41,47,60,62,91,93],t.e)
B.cs={"/ActualText":0,"/Alt":1,"/E":2}
B.b2=new A.aV(B.cs,3,t.M)
B.b3=new A.aV(B.E,0,t.M)
B.ap=new A.aV(B.E,0,A.aM("aV<c>"))
B.cv={"/Sig":0,"/DocTimeStamp":1}
B.dt=new A.aV(B.cv,2,t.M)
B.ct={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.du=new A.aV(B.ct,8,t.M)
B.dv=A.bx("e0")
B.dw=A.bx("oA")
B.dx=A.bx("ij")
B.dy=A.bx("ik")
B.dz=A.bx("it")
B.dA=A.bx("iu")
B.dB=A.bx("iv")
B.dC=A.bx("n")
B.dD=A.bx("jj")
B.dE=A.bx("dD")
B.dF=A.bx("jk")
B.dG=A.bx("Q")
B.dH=new A.aw("Lists are too deep.")
B.dI=new A.aw("This is not base 85.")
B.b4=new A.aw("A picture has no end.")
B.dJ=new A.aw("The last letters are missing.")
B.dK=new A.aw("It is in another file.")
B.dL=new A.aw("This is not a stream.")
B.dM=new A.aw("It is damaged.")
B.b5=new A.aw("A string has no end.")
B.dN=new A.aw("A list has a wrong bracket.")
B.dO=new A.aw("A list has no end.")
B.dP=new A.aw("A part is missing.")
B.dQ=new A.aw("This is not a hex digit.")
B.dR=new A.aw("It is packed like a picture.")
B.a8=new A.dF(0,"none")
B.dS=new A.dF(1,"partial")
B.dT=new A.dF(2,"full")
B.a0=new A.dF(3,"finish")
B.dU=new A.kJ(null)
B.dV=new A.kL(null)})();(function staticFields(){$.k5=null
$.b8=A.b([],A.aM("A<n>"))
$.qn=null
$.iW=0
$.oK=A.wd()
$.pK=null
$.pJ=null
$.rO=null
$.rC=null
$.t2=null
$.mR=null
$.nB=null
$.pg=null
$.kk=A.b([],A.aM("A<l<n>?>"))
$.dN=null
$.fo=null
$.fp=null
$.p1=!1
$.af=B.Q
$.ca=A.oM()
$.rw=null
$.oV=null
$.at=null
$.pR=A.oM()})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"xS","ta",()=>A.np("_$dart_dartClosure"))
s($,"xR","hW",()=>A.np("_$dart_dartClosure_dartJSInterop"))
s($,"yc","di",()=>A.um(0))
s($,"yv","ty",()=>A.b([new J.fY()],A.aM("A<eQ>")))
s($,"y1","tg",()=>A.c_(A.ji({
toString:function(){return"$receiver$"}})))
s($,"y2","th",()=>A.c_(A.ji({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"y3","ti",()=>A.c_(A.ji(null)))
s($,"y4","tj",()=>A.c_(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"y7","tm",()=>A.c_(A.ji(void 0)))
s($,"y8","tn",()=>A.c_(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"y6","tl",()=>A.c_(A.qD(null)))
s($,"y5","tk",()=>A.c_(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"ya","tp",()=>A.c_(A.qD(void 0)))
s($,"y9","to",()=>A.c_(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"yb","pp",()=>A.uG())
s($,"ys","hX",()=>A.hT(B.dC))
s($,"y_","po",()=>{A.us()
return $.iW})
s($,"xY","tf",()=>{var r=new A.k4(new DataView(new ArrayBuffer(A.vv(8))))
r.fm()
return r})
s($,"xT","tb",()=>A.tP(B.q.gE(A.h7(A.b([1],t.t))),0,null).getInt8(0)===1?B.aa:B.P)
s($,"yj","ps",()=>A.eK(B.bX))
s($,"yi","or",()=>A.eK(B.ah))
s($,"yh","ts",()=>A.eK(B.bZ))
s($,"yg","pr",()=>A.eK(B.aQ))
s($,"yd","pq",()=>A.eK(B.c2))
s($,"yk","pt",()=>A.eK(B.c4))
s($,"yf","tr",()=>A.h7(B.bY))
s($,"ye","tq",()=>A.h7(B.c1))
s($,"yp","os",()=>A.h7(B.c5))
s($,"yn","pu",()=>A.h7(B.c6))
s($,"yo","tv",()=>A.oS($.os(),$.ps(),257,286,15))
s($,"ym","tu",()=>A.oS($.pu(),$.or(),0,30,15))
s($,"yl","tt",()=>A.oS(null,$.ts(),0,19,7))
s($,"xV","td",()=>A.oC(B.cg,!1))
s($,"xU","tc",()=>A.oC(B.cb,!1))
s($,"yu","tx",()=>A.q6(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"yx","tz",()=>{var r=null,q="ISOSpeed"
return A.ai([11,A.j("ProcessingSoftware",B.j,r),254,A.j("SubfileType",B.m,1),255,A.j("OldSubfileType",B.m,1),256,A.j("ImageWidth",B.m,1),257,A.j("ImageLength",B.m,1),258,A.j("BitsPerSample",B.i,1),259,A.j("Compression",B.i,1),262,A.j("PhotometricInterpretation",B.i,1),263,A.j("Thresholding",B.i,1),264,A.j("CellWidth",B.i,1),265,A.j("CellLength",B.i,1),266,A.j("FillOrder",B.i,1),269,A.j("DocumentName",B.j,r),270,A.j("ImageDescription",B.j,r),271,A.j("Make",B.j,r),272,A.j("Model",B.j,r),273,A.j("StripOffsets",B.m,r),274,A.j("Orientation",B.i,1),277,A.j("SamplesPerPixel",B.i,1),278,A.j("RowsPerStrip",B.m,1),279,A.j("StripByteCounts",B.m,1),280,A.j("MinSampleValue",B.i,1),281,A.j("MaxSampleValue",B.i,1),282,A.j("XResolution",B.r,1),283,A.j("YResolution",B.r,1),284,A.j("PlanarConfiguration",B.i,1),285,A.j("PageName",B.j,r),286,A.j("XPosition",B.r,1),287,A.j("YPosition",B.r,1),290,A.j("GrayResponseUnit",B.i,1),291,A.j("GrayResponseCurve",B.d,r),292,A.j("T4Options",B.d,r),293,A.j("T6Options",B.d,r),296,A.j("ResolutionUnit",B.i,1),297,A.j("PageNumber",B.i,2),300,A.j("ColorResponseUnit",B.d,r),301,A.j("TransferFunction",B.i,768),305,A.j("Software",B.j,r),306,A.j("DateTime",B.j,r),315,A.j("Artist",B.j,r),316,A.j("HostComputer",B.j,r),317,A.j("Predictor",B.i,1),318,A.j("WhitePoint",B.r,2),319,A.j("PrimaryChromaticities",B.r,6),320,A.j("ColorMap",B.i,r),321,A.j("HalftoneHints",B.i,2),322,A.j("TileWidth",B.m,1),323,A.j("TileLength",B.m,1),324,A.j("TileOffsets",B.m,r),325,A.j("TileByteCounts",B.m,r),326,A.j("BadFaxLines",B.d,r),327,A.j("CleanFaxData",B.d,r),328,A.j("ConsecutiveBadFaxLines",B.d,r),332,A.j("InkSet",B.d,r),333,A.j("InkNames",B.d,r),334,A.j("NumberofInks",B.d,r),336,A.j("DotRange",B.d,r),337,A.j("TargetPrinter",B.j,r),338,A.j("ExtraSamples",B.i,r),339,A.j("SampleFormat",B.i,1),340,A.j("SMinSampleValue",B.d,r),341,A.j("SMaxSampleValue",B.d,r),342,A.j("TransferRange",B.d,r),343,A.j("ClipPath",B.d,r),512,A.j("JPEGProc",B.d,r),513,A.j("JPEGInterchangeFormat",B.d,r),514,A.j("JPEGInterchangeFormatLength",B.d,r),529,A.j("YCbCrCoefficients",B.r,3),530,A.j("YCbCrSubSampling",B.i,1),531,A.j("YCbCrPositioning",B.i,1),532,A.j("ReferenceBlackWhite",B.r,6),700,A.j("ApplicationNotes",B.i,1),18246,A.j("Rating",B.i,1),33421,A.j("CFARepeatPatternDim",B.d,r),33422,A.j("CFAPattern",B.d,r),33423,A.j("BatteryLevel",B.d,r),33432,A.j("Copyright",B.j,r),33434,A.j("ExposureTime",B.r,1),33437,A.j("FNumber",B.r,r),33723,A.j("IPTC-NAA",B.m,1),34665,A.j("ExifOffset",B.d,r),34675,A.j("InterColorProfile",B.d,r),34850,A.j("ExposureProgram",B.i,1),34852,A.j("SpectralSensitivity",B.j,r),34853,A.j("GPSOffset",B.d,r),34855,A.j(q,B.m,1),34856,A.j("OECF",B.d,r),34864,A.j("SensitivityType",B.i,1),34866,A.j("RecommendedExposureIndex",B.m,1),34867,A.j(q,B.m,1),36864,A.j("ExifVersion",B.L,r),36867,A.j("DateTimeOriginal",B.j,r),36868,A.j("DateTimeDigitized",B.j,r),36880,A.j("OffsetTime",B.j,r),36881,A.j("OffsetTimeOriginal",B.j,r),36882,A.j("OffsetTimeDigitized",B.j,r),37121,A.j("ComponentsConfiguration",B.L,r),37122,A.j("CompressedBitsPerPixel",B.d,r),37377,A.j("ShutterSpeedValue",B.d,r),37378,A.j("ApertureValue",B.d,r),37379,A.j("BrightnessValue",B.d,r),37380,A.j("ExposureBiasValue",B.d,r),37381,A.j("MaxApertureValue",B.d,r),37382,A.j("SubjectDistance",B.d,r),37383,A.j("MeteringMode",B.d,r),37384,A.j("LightSource",B.d,r),37385,A.j("Flash",B.d,r),37386,A.j("FocalLength",B.d,r),37396,A.j("SubjectArea",B.d,r),37500,A.j("MakerNote",B.L,r),37510,A.j("UserComment",B.L,r),37520,A.j("SubSecTime",B.d,r),37521,A.j("SubSecTimeOriginal",B.d,r),37522,A.j("SubSecTimeDigitized",B.d,r),40091,A.j("XPTitle",B.d,r),40092,A.j("XPComment",B.d,r),40093,A.j("XPAuthor",B.d,r),40094,A.j("XPKeywords",B.d,r),40095,A.j("XPSubject",B.d,r),40960,A.j("FlashPixVersion",B.d,r),40961,A.j("ColorSpace",B.i,1),40962,A.j("ExifImageWidth",B.i,1),40963,A.j("ExifImageLength",B.i,1),40964,A.j("RelatedSoundFile",B.d,r),40965,A.j("InteroperabilityOffset",B.d,r),41483,A.j("FlashEnergy",B.d,r),41484,A.j("SpatialFrequencyResponse",B.d,r),41486,A.j("FocalPlaneXResolution",B.d,r),41487,A.j("FocalPlaneYResolution",B.d,r),41488,A.j("FocalPlaneResolutionUnit",B.d,r),41492,A.j("SubjectLocation",B.d,r),41493,A.j("ExposureIndex",B.d,r),41495,A.j("SensingMethod",B.d,r),41728,A.j("FileSource",B.d,r),41729,A.j("SceneType",B.d,r),41730,A.j("CVAPattern",B.d,r),41985,A.j("CustomRendered",B.d,r),41986,A.j("ExposureMode",B.d,r),41987,A.j("WhiteBalance",B.d,r),41988,A.j("DigitalZoomRatio",B.d,r),41989,A.j("FocalLengthIn35mmFilm",B.d,r),41990,A.j("SceneCaptureType",B.d,r),41991,A.j("GainControl",B.d,r),41992,A.j("Contrast",B.d,r),41993,A.j("Saturation",B.d,r),41994,A.j("Sharpness",B.d,r),41995,A.j("DeviceSettingDescription",B.d,r),41996,A.j("SubjectDistanceRange",B.d,r),42016,A.j("ImageUniqueID",B.d,r),42032,A.j("CameraOwnerName",B.j,r),42033,A.j("BodySerialNumber",B.j,r),42034,A.j("LensSpecification",B.d,r),42035,A.j("LensMake",B.j,r),42036,A.j("LensModel",B.j,r),42037,A.j("LensSerialNumber",B.j,r),42240,A.j("Gamma",B.r,1),50341,A.j("PrintIM",B.d,r),59932,A.j("Padding",B.d,r),59933,A.j("OffsetSchema",B.d,r),65e3,A.j("OwnerName",B.j,r),65001,A.j("SerialNumber",B.j,r)],t.S,A.aM("fI"))})
s($,"yq","pv",()=>A.uh(1))
s($,"yr","tw",()=>A.uF(B.y.gE($.pv()),0,null))
s($,"xP","oq",()=>new A.i2().$0())
s($,"xQ","t9",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aM("A<dD>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.oq(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.tM((A.pH(k)<<24|k<<16|k<<8|A.pH(k)^k)>>>0,m))}j.push(A.q6(p))}return j})
s($,"yt","pw",()=>A.ak("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"xX","te",()=>$.tf())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.ck,ArrayBuffer:A.dx,ArrayBufferView:A.eG,DataView:A.eA,Float32Array:A.eB,Float64Array:A.eC,Int16Array:A.eD,Int32Array:A.eE,Int8Array:A.eF,Uint16Array:A.eH,Uint32Array:A.eI,Uint8ClampedArray:A.eJ,CanvasPixelArray:A.eJ,Uint8Array:A.cL})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aF.$nativeSuperclassTag="ArrayBufferView"
A.f4.$nativeSuperclassTag="ArrayBufferView"
A.f5.$nativeSuperclassTag="ArrayBufferView"
A.cl.$nativeSuperclassTag="ArrayBufferView"
A.f6.$nativeSuperclassTag="ArrayBufferView"
A.f7.$nativeSuperclassTag="ArrayBufferView"
A.b4.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.nM
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()