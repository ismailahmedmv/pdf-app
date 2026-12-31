// Built by tool/build_engine_worker.dart. Source 19f0b629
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
if(a[b]!==s){A.CH(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.tZ(b)
return new s(c,this)}:function(){if(s===null)s=A.tZ(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.tZ(a).prototype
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
ub(a,b,c,d){return{i:a,p:b,e:c,x:d}},
qS(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.u5==null){A.C7()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.vs("Return interceptor for "+A.N(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.ln
if(o==null)o=$.ln=A.qR(n)
p=q[o]}if(p!=null)return p
p=A.Ce(a)
if(p!=null)return p
if(typeof a=="function")return B.ca
s=Object.getPrototypeOf(a)
if(s==null)return B.bd
if(s===Object.prototype)return B.bd
if(typeof q=="function"){o=$.ln
if(o==null)o=$.ln=A.qR(n)
Object.defineProperty(q,o,{value:B.aC,enumerable:false,writable:true,configurable:true})
return B.aC}return B.aC},
uL(a,b){if(a<0||a>4294967295)throw A.f(A.an(a,0,4294967295,"length",null))
return J.yf(new Array(a),b)},
jq(a,b){if(a<0)throw A.f(A.b3("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("z<0>"))},
jp(a,b){if(a<0)throw A.f(A.b3("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("z<0>"))},
yf(a,b){var s=A.b(a,b.i("z<0>"))
s.$flags=1
return s},
yg(a,b){var s=t.bP
return J.ut(s.a(a),s.a(b))},
uM(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
yh(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.uM(r))break;++b}return b},
yi(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.uM(q))break}return b},
d0(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dZ.prototype
return J.eZ.prototype}if(typeof a=="string")return J.cK.prototype
if(a==null)return J.eY.prototype
if(typeof a=="boolean")return J.hP.prototype
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ce.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qS(a)},
u(a){if(typeof a=="string")return J.cK.prototype
if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ce.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qS(a)},
a7(a){if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ce.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qS(a)},
C0(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dZ.prototype
return J.eZ.prototype}if(a==null)return a
if(!(a instanceof A.p))return J.cm.prototype
return a},
u3(a){if(typeof a=="number")return J.db.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cm.prototype
return a},
C1(a){if(typeof a=="number")return J.db.prototype
if(typeof a=="string")return J.cK.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cm.prototype
return a},
C2(a){if(typeof a=="string")return J.cK.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cm.prototype
return a},
cA(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.ce.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qS(a)},
E(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.d0(a).U(a,b)},
er(a){if(typeof a=="number")return-a
return J.C0(a).h2(a)},
Y(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.Cc(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.u(a).h(a,b)},
d3(a,b,c){return J.a7(a).m(a,b,c)},
aV(a,b){return J.a7(a).p(a,b)},
xG(a,b){return J.a7(a).C(a,b)},
t7(a,b){return J.C2(a).cA(a,b)},
bu(a,b){return J.a7(a).K(a,b)},
iS(a){return J.cA(a).fj(a)},
uo(a,b,c){return J.cA(a).cC(a,b,c)},
xH(a){return J.cA(a).fl(a)},
xI(a,b,c){return J.cA(a).cD(a,b,c)},
up(a){return J.cA(a).fm(a)},
xJ(a,b,c){return J.cA(a).fn(a,b,c)},
uq(a){return J.cA(a).fo(a)},
t8(a,b,c){return J.cA(a).cE(a,b,c)},
bE(a){return J.cA(a).fp(a)},
bF(a,b,c){return J.cA(a).cF(a,b,c)},
ur(a,b){return J.a7(a).cG(a,b)},
us(a){return J.u3(a).aU(a)},
ut(a,b){return J.C1(a).ac(a,b)},
t9(a,b){return J.u(a).v(a,b)},
iT(a,b){return J.a7(a).a2(a,b)},
hh(a,b){return J.a7(a).a0(a,b)},
xK(a,b,c){return J.a7(a).cH(a,b,c)},
uu(a){return J.u3(a).bz(a)},
ta(a,b,c,d){return J.a7(a).bH(a,b,c,d)},
uv(a,b){return J.a7(a).a3(a,b)},
xL(a){return J.u(a).gaV(a)},
d4(a){return J.a7(a).gF(a)},
bg(a){return J.d0(a).gH(a)},
hi(a){return J.u(a).gM(a)},
hj(a){return J.u(a).gab(a)},
t(a){return J.a7(a).gq(a)},
tb(a){return J.a7(a).gI(a)},
a8(a){return J.u(a).gl(a)},
xM(a){return J.a7(a).gfS(a)},
xN(a){return J.d0(a).gap(a)},
xO(a,b,c){return J.a7(a).bJ(a,b,c)},
iU(a,b,c){return J.a7(a).aN(a,b,c)},
xP(a,b){return J.a7(a).W(a,b)},
xQ(a,b){return J.u(a).sl(a,b)},
xR(a,b,c,d,e){return J.a7(a).ai(a,b,c,d,e)},
dP(a,b){return J.a7(a).au(a,b)},
uw(a,b){return J.a7(a).a5(a,b)},
xS(a,b,c){return J.a7(a).ah(a,b,c)},
xT(a,b){return J.a7(a).cX(a,b)},
tc(a){return J.u3(a).A(a)},
cB(a){return J.d0(a).B(a)},
td(a,b){return J.a7(a).bn(a,b)},
hN:function hN(){},
hP:function hP(){},
eY:function eY(){},
f_:function f_(){},
cM:function cM(){},
i1:function i1(){},
cm:function cm(){},
ce:function ce(){},
e_:function e_(){},
e0:function e0(){},
z:function z(a){this.$ti=a},
hO:function hO(){},
jr:function jr(a){this.$ti=a},
d6:function d6(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
db:function db(){},
dZ:function dZ(){},
eZ:function eZ(){},
cK:function cK(){}},A={tl:function tl(){},
dT(a,b,c){if(t.V.b(a))return new A.ft(a,b.i("@<0>").N(c).i("ft<1,2>"))
return new A.d7(a,b.i("@<0>").N(c).i("d7<1,2>"))},
uO(a){return new A.cL("Field '"+a+"' has been assigned during initialization.")},
ju(a){return new A.cL("Field '"+a+"' has not been initialized.")},
yk(a){return new A.cL("Field '"+a+"' has already been initialized.")},
cj(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
k1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
ha(a,b,c){return a},
u7(a){var s,r
for(s=$.bs.length,r=0;r<s;++r)if(a===$.bs[r])return!0
return!1},
aK(a,b,c,d){A.aF(b,"start")
if(c!=null){A.aF(c,"end")
if(b>c)A.q(A.an(b,0,c,"start",null))}return new A.bM(a,b,c,d.i("bM<0>"))},
jA(a,b,c,d){if(t.V.b(a))return new A.c7(a,b,c.i("@<0>").N(d).i("c7<1,2>"))
return new A.bI(a,b,c.i("@<0>").N(d).i("bI<1,2>"))},
tv(a,b,c){var s="takeCount"
A.dR(b,s,t.S)
A.aF(b,s)
if(t.V.b(a))return new A.eM(a,b,c.i("eM<0>"))
return new A.dw(a,b,c.i("dw<0>"))},
vo(a,b,c){var s="count"
if(t.V.b(a)){A.dR(b,s,t.S)
A.aF(b,s)
return new A.dX(a,b,c.i("dX<0>"))}A.dR(b,s,t.S)
A.aF(b,s)
return new A.ci(a,b,c.i("ci<0>"))},
a1(a,b,c){return new A.dW(a,b,c.i("dW<0>"))},
J(){return new A.dv("No element")},
yc(){return new A.dv("Too many elements")},
uJ(){return new A.dv("Too few elements")},
i8(a,b,c,d,e){if(c-b<=32)A.yL(a,b,c,d,e)
else A.yK(a,b,c,d,e)},
yL(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.u(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.am()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
yK(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a6(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a6(a4+a5,2),f=g-j,e=g+j,d=J.u(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.am()
if(a2>0){s=a1
a1=a0
a0=s}d.m(a3,i,c)
d.m(a3,g,a)
d.m(a3,h,a1)
d.m(a3,f,d.h(a3,a4))
d.m(a3,e,d.h(a3,a5))
r=a4+1
q=a5-1
p=J.E(a6.$2(b,a0),0)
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
A.i8(a3,a4,r-2,a6,a7)
A.i8(a3,q+2,a5,a6,a7)
if(p)return
if(r<i&&q>h){while(J.E(a6.$2(d.h(a3,r),b),0))++r
while(J.E(a6.$2(d.h(a3,q),a0),0))--q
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
break}}A.i8(a3,r,q,a6,a7)}else A.i8(a3,r,q,a6,a7)},
dz:function dz(a){this.a=0
this.b=a},
cU:function cU(a){this.a=0
this.b=a},
cn:function cn(){},
ew:function ew(a,b){this.a=a
this.$ti=b},
d7:function d7(a,b){this.a=a
this.$ti=b},
ft:function ft(a,b){this.a=a
this.$ti=b},
fs:function fs(){},
kY:function kY(a,b){this.a=a
this.b=b},
c5:function c5(a,b){this.a=a
this.$ti=b},
bU:function bU(a,b){this.a=a
this.$ti=b},
j1:function j1(a,b){this.a=a
this.b=b},
j0:function j0(a){this.a=a},
cL:function cL(a){this.a=a},
ay:function ay(a){this.a=a},
jX:function jX(){},
I:function I(){},
Z:function Z(){},
bM:function bM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
at:function at(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bI:function bI(a,b,c){this.a=a
this.b=b
this.$ti=c},
c7:function c7(a,b,c){this.a=a
this.b=b
this.$ti=c},
de:function de(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
U:function U(a,b,c){this.a=a
this.b=b
this.$ti=c},
bO:function bO(a,b,c){this.a=a
this.b=b
this.$ti=c},
bk:function bk(a,b,c){this.a=a
this.b=b
this.$ti=c},
eQ:function eQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dw:function dw(a,b,c){this.a=a
this.b=b
this.$ti=c},
eM:function eM(a,b,c){this.a=a
this.b=b
this.$ti=c},
fo:function fo(a,b,c){this.a=a
this.b=b
this.$ti=c},
dx:function dx(a,b,c){this.a=a
this.b=b
this.$ti=c},
dy:function dy(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
ci:function ci(a,b,c){this.a=a
this.b=b
this.$ti=c},
dX:function dX(a,b,c){this.a=a
this.b=b
this.$ti=c},
fl:function fl(a,b,c){this.a=a
this.b=b
this.$ti=c},
c8:function c8(a){this.$ti=a},
eN:function eN(a){this.$ti=a},
da:function da(a,b,c){this.a=a
this.b=b
this.$ti=c},
dW:function dW(a,b,c){this.a=a
this.b=b
this.$ti=c},
A:function A(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
ak:function ak(){},
bN:function bN(){},
ea:function ea(){},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
h5:function h5(){},
ti(){throw A.f(A.aL("Cannot modify unmodifiable Map"))},
y3(){throw A.f(A.aL("Cannot modify constant Set"))},
xb(a){var s=A.xa(a)
if(s!=null)return s
return"minified:"+a},
Cc(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
N(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cB(a)
return s},
ff(a){var s,r=$.v8
if(r==null)r=$.v8=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
e8(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.f(A.an(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
fg(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.ci(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
i3(a){var s,r,q,p
if(a instanceof A.p)return A.b7(A.ae(a),null)
s=J.d0(a)
if(s===B.c9||s===B.cb||t.cx.b(a)){r=B.aE(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.b7(A.ae(a),null)},
vf(a){var s,r,q
if(a==null||typeof a=="number"||A.oo(a))return J.cB(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.b4)return a.B(0)
if(a instanceof A.a5)return a.fb(!0)
s=$.xC()
for(r=0;r<1;++r){q=s[r].jI(a)
if(q!=null)return q}return"Instance of '"+A.i3(a)+"'"},
yz(){return Date.now()},
yB(){var s,r
if($.jQ!==0)return
$.jQ=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.jQ=1e6
$.ts=new A.jP(r)},
v7(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
yC(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r){q=a[r]
if(!A.dJ(q))throw A.f(A.d_(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.D(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.f(A.d_(q))}return A.v7(p)},
vg(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dJ(q))throw A.f(A.d_(q))
if(q<0)throw A.f(A.d_(q))
if(q>65535)return A.yC(a)}return A.v7(a)},
yD(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
bZ(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.D(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.an(a,0,1114111,null,null))},
vi(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.ag(h,1000)
g+=B.b.a6(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
bp(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
i2(a){return a.c?A.bp(a).getUTCFullYear()+0:A.bp(a).getFullYear()+0},
vd(a){return a.c?A.bp(a).getUTCMonth()+1:A.bp(a).getMonth()+1},
v9(a){return a.c?A.bp(a).getUTCDate()+0:A.bp(a).getDate()+0},
va(a){return a.c?A.bp(a).getUTCHours()+0:A.bp(a).getHours()+0},
vc(a){return a.c?A.bp(a).getUTCMinutes()+0:A.bp(a).getMinutes()+0},
ve(a){return a.c?A.bp(a).getUTCSeconds()+0:A.bp(a).getSeconds()+0},
vb(a){return a.c?A.bp(a).getUTCMilliseconds()+0:A.bp(a).getMilliseconds()+0},
yA(a){var s=a.$thrownJsError
if(s==null)return null
return A.dL(s)},
vh(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.au(a,s)
a.$thrownJsError=s
s.stack=b.B(0)}},
B(a){throw A.f(A.d_(a))},
a(a,b){if(a==null)J.a8(a)
throw A.f(A.iK(a,b))},
iK(a,b){var s,r="index"
if(!A.dJ(b))return new A.bG(!0,b,r,null)
s=A.m(J.a8(a))
if(b<0||b>=s)return A.hJ(b,s,a,null,r)
return A.jU(b,r)},
BR(a,b,c){if(a>c)return A.an(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.an(b,a,c,"end",null)
return new A.bG(!0,b,"end",null)},
d_(a){return new A.bG(!0,a,null,null)},
aS(a){return a},
f(a){return A.au(a,new Error())},
au(a,b){var s
if(a==null)a=new A.ck()
b.dartException=a
s=A.CI
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
CI(){return J.cB(this.dartException)},
q(a,b){throw A.au(a,b==null?new Error():b)},
k(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.q(A.zU(a,b,c),s)},
zU(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.fp("'"+s+"': Cannot "+o+" "+l+k+n)},
y(a){throw A.f(A.ab(a))},
cl(a){var s,r,q,p,o,n
a=A.ue(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kj(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kk(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
vr(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
tm(a,b){var s=b==null,r=s?null:b.method
return new A.hR(a,r,s?null:b.receiver)},
aE(a){var s
if(a==null)return new A.jD(a)
if(a instanceof A.eP){s=a.a
return A.d2(a,s==null?A.h6(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.d2(a,a.dartException)
return A.Bu(a)},
d2(a,b){if(t.W.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
Bu(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.D(r,16)&8191)===10)switch(q){case 438:return A.d2(a,A.tm(A.N(s)+" (Error "+q+")",null))
case 445:case 5007:A.N(s)
return A.d2(a,new A.fd())}}if(a instanceof TypeError){p=$.xk()
o=$.xl()
n=$.xm()
m=$.xn()
l=$.xq()
k=$.xr()
j=$.xp()
$.xo()
i=$.xt()
h=$.xs()
g=p.b6(s)
if(g!=null)return A.d2(a,A.tm(A.aq(s),g))
else{g=o.b6(s)
if(g!=null){g.method="call"
return A.d2(a,A.tm(A.aq(s),g))}else if(n.b6(s)!=null||m.b6(s)!=null||l.b6(s)!=null||k.b6(s)!=null||j.b6(s)!=null||m.b6(s)!=null||i.b6(s)!=null||h.b6(s)!=null){A.aq(s)
return A.d2(a,new A.fd())}}return A.d2(a,new A.ic(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fm()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.d2(a,new A.bG(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fm()
return a},
dL(a){var s
if(a instanceof A.eP)return a.b
if(a==null)return new A.h_(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.h_(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hg(a){if(a==null)return J.bg(a)
if(typeof a=="object")return A.ff(a)
return J.bg(a)},
BL(a){if(typeof a=="number")return B.c.gH(a)
if(a instanceof A.iz)return A.ff(a)
if(a instanceof A.a5)return a.gH(a)
return A.hg(a)},
wH(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
BX(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
An(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.l1("Unsupported number of arguments for wrapped closure"))},
eo(a,b){var s=a.$identity
if(!!s)return s
s=A.BM(a,b)
a.$identity=s
return s},
BM(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.An)},
y1(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.i9().constructor.prototype):Object.create(new A.dS(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.uC(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.xY(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.uC(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
xY(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.xV)}throw A.f("Error in functionType of tearoff")},
xZ(a,b,c,d){var s=A.uB
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
uC(a,b,c,d){if(c)return A.y0(a,b,d)
return A.xZ(b.length,d,a,b)},
y_(a,b,c,d){var s=A.uB,r=A.xW
switch(b?-1:a){case 0:throw A.f(new A.i5("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
y0(a,b,c){var s,r
if($.uz==null)$.uz=A.uy("interceptor")
if($.uA==null)$.uA=A.uy("receiver")
s=b.length
r=A.y_(s,c,a,b)
return r},
tZ(a){return A.y1(a)},
xV(a,b){return A.h3(v.typeUniverse,A.ae(a.a),b)},
uB(a){return a.a},
xW(a){return a.b},
uy(a){var s,r,q,p=new A.dS("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.b3("Field name "+a+" not found.",null))},
qR(a){return v.getIsolateTag(a)},
Dy(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
Ce(a){var s,r,q,p,o,n=A.aq($.wK.$1(a)),m=$.qg[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.r3[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.ek($.wy.$2(a,n))
if(q!=null){m=$.qg[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.r3[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.ri(s)
$.qg[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.r3[n]=s
return s}if(p==="-"){o=A.ri(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.x3(a,s)
if(p==="*")throw A.f(A.vs(n))
if(v.leafTags[n]===true){o=A.ri(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.x3(a,s)},
x3(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ub(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
ri(a){return J.ub(a,!1,null,!!a.$ibm)},
Cf(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.ri(s)
else return J.ub(s,c,null,null)},
C7(){if(!0===$.u5)return
$.u5=!0
A.C8()},
C8(){var s,r,q,p,o,n,m,l
$.qg=Object.create(null)
$.r3=Object.create(null)
A.C6()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.x7.$1(o)
if(n!=null){m=A.Cf(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
C6(){var s,r,q,p,o,n,m=B.bp()
m=A.en(B.bq,A.en(B.br,A.en(B.aF,A.en(B.aF,A.en(B.bs,A.en(B.bt,A.en(B.bu(B.aE),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.wK=new A.qW(p)
$.wy=new A.qX(o)
$.x7=new A.qY(n)},
en(a,b){return a(b)||b},
zc(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.E(r,b[s]))return!1}return!0},
BO(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
uN(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.je("Illegal RegExp pattern ("+String(o)+")",a,null))},
Cz(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.dc){s=B.h.aA(a,c)
return b.b.test(s)}else return!J.t7(b,B.h.aA(a,c)).gM(0)},
u1(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
CD(a,b,c,d){var s=b.eD(a,d)
if(s==null)return a
return A.CF(a,s.b.index,s.gbO(),c)},
ue(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bf(a,b,c){var s
if(typeof b=="string")return A.CC(a,b,c)
if(b instanceof A.dc){s=b.geQ()
s.lastIndex=0
return a.replace(s,A.u1(c))}return A.CB(a,b,c)},
CB(a,b,c){var s,r,q,p
for(s=J.t7(b,a),s=s.gq(s),r=0,q="";s.k();){p=s.gn()
q=q+a.substring(r,p.gd3())+c
r=p.gbO()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
CC(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ue(b),"g"),A.u1(c))},
AT(a){var s=a.h(0,0)
s.toString
return s},
wq(a){return a},
CA(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.AJ()
for(s=b.cA(0,a),s=new A.eb(s.a,s.b,s.c),r=t.lu,q=0,p="";s.k();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.N(A.wq(B.h.bb(a,q,m)))+A.N(c.$1(o))
q=m+n[0].length}s=p+A.N(A.wq(B.h.aA(a,q)))
return s.charCodeAt(0)==0?s:s},
CE(a,b,c,d){return d===0?a.replace(b.b,A.u1(c)):A.CD(a,b,c,d)},
CF(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
v:function v(a,b){this.a=a
this.b=b},
fD:function fD(a,b){this.a=a
this.b=b},
fE:function fE(a,b){this.a=a
this.b=b},
cW:function cW(a,b){this.a=a
this.b=b},
cr:function cr(a,b){this.a=a
this.b=b},
fF:function fF(a,b){this.a=a
this.b=b},
fG:function fG(a,b){this.a=a
this.b=b},
fH:function fH(a,b){this.a=a
this.b=b},
dE:function dE(a,b){this.a=a
this.b=b},
eg:function eg(a,b){this.a=a
this.b=b},
fI:function fI(a,b){this.a=a
this.b=b},
cs:function cs(a,b,c){this.a=a
this.b=b
this.c=c},
fJ:function fJ(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a,b,c){this.a=a
this.b=b
this.c=c},
eh:function eh(a,b,c){this.a=a
this.b=b
this.c=c},
fK:function fK(a,b,c){this.a=a
this.b=b
this.c=c},
ct:function ct(a,b,c){this.a=a
this.b=b
this.c=c},
dG:function dG(a,b,c){this.a=a
this.b=b
this.c=c},
dH:function dH(a,b,c){this.a=a
this.b=b
this.c=c},
fL:function fL(a,b,c){this.a=a
this.b=b
this.c=c},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
fN:function fN(a,b,c){this.a=a
this.b=b
this.c=c},
ei:function ei(a,b,c){this.a=a
this.b=b
this.c=c},
fO:function fO(a){this.a=a},
fP:function fP(a){this.a=a},
fQ:function fQ(a){this.a=a},
fR:function fR(a){this.a=a},
fS:function fS(a){this.a=a},
fT:function fT(a){this.a=a},
fU:function fU(a){this.a=a},
fV:function fV(a){this.a=a},
fW:function fW(a){this.a=a},
dU:function dU(){},
j7:function j7(a,b,c){this.a=a
this.b=b
this.c=c},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
dC:function dC(a,b){this.a=a
this.$ti=b},
co:function co(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bW:function bW(a,b){this.a=a
this.$ti=b},
dV:function dV(){},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
b9:function b9(a,b){this.a=a
this.$ti=b},
hM:function hM(){},
cd:function cd(a,b){this.a=a
this.$ti=b},
jP:function jP(a){this.a=a},
fj:function fj(){},
kj:function kj(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fd:function fd(){},
hR:function hR(a,b,c){this.a=a
this.b=b
this.c=c},
ic:function ic(a){this.a=a},
jD:function jD(a){this.a=a},
eP:function eP(a,b){this.a=a
this.b=b},
h_:function h_(a){this.a=a
this.b=null},
b4:function b4(){},
ho:function ho(){},
hp:function hp(){},
ia:function ia(){},
i9:function i9(){},
dS:function dS(a,b){this.a=a
this.b=b},
i5:function i5(a){this.a=a},
bx:function bx(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jt:function jt(a){this.a=a},
jw:function jw(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a9:function a9(a,b){this.a=a
this.$ti=b},
a_:function a_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aB:function aB(a,b){this.a=a
this.$ti=b},
aw:function aw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aI:function aI(a,b){this.a=a
this.$ti=b},
f0:function f0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dd:function dd(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
qW:function qW(a){this.a=a},
qX:function qX(a){this.a=a},
qY:function qY(a){this.a=a},
a5:function a5(){},
b2:function b2(){},
aR:function aR(){},
bd:function bd(){},
dc:function dc(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fy:function fy(a){this.b=a},
ig:function ig(a,b,c){this.a=a
this.b=b
this.c=c},
eb:function eb(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fn:function fn(a,b){this.a=a
this.c=b},
iv:function iv(a,b,c){this.a=a
this.b=b
this.c=c},
iw:function iw(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
CH(a){throw A.au(A.uO(a),new Error())},
j(){throw A.au(A.ju(""),new Error())},
dN(){throw A.au(A.yk(""),new Error())},
av(){throw A.au(A.uO(""),new Error())},
ty(){var s=new A.kZ()
return s.b=s},
kZ:function kZ(){this.b=null},
zP(a){return a},
bQ(a,b,c){},
O(a){var s,r,q
if(t.iy.b(a))return a
s=J.u(a)
r=A.bX(s.gl(a),null,!1,t.z)
for(q=0;q<s.gl(a);++q)B.a.m(r,q,s.h(a,q))
return r},
yp(a,b,c){A.bQ(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
yq(a){return new Float32Array(a)},
yr(a,b,c){A.bQ(a,b,c)
c=B.b.a6(a.byteLength-b,4)
return new Float32Array(a,b,c)},
ys(a,b,c){A.bQ(a,b,c)
c=B.b.a6(a.byteLength-b,8)
return new Float64Array(a,b,c)},
hW(a){return new Uint16Array(A.O(a))},
yt(a,b,c){A.bQ(a,b,c)
if(c==null)c=B.b.a6(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
uT(a){return new Uint32Array(A.O(a))},
yu(a,b,c){A.bQ(a,b,c)
if(c==null)c=B.b.a6(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
yv(a){return new Uint8Array(a)},
fc(a){return new Uint8Array(A.O(a))},
uU(a,b,c){A.bQ(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cv(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.iK(b,a))},
c4(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.BR(a,b,c))
if(b==null)return c
return b},
cN:function cN(){},
e2:function e2(){},
f8:function f8(){},
iC:function iC(a){this.a=a},
f2:function f2(){},
aP:function aP(){},
cO:function cO(){},
bn:function bn(){},
f3:function f3(){},
f4:function f4(){},
f5:function f5(){},
f6:function f6(){},
f7:function f7(){},
f9:function f9(){},
fa:function fa(){},
fb:function fb(){},
df:function df(){},
fz:function fz(){},
fA:function fA(){},
fB:function fB(){},
fC:function fC(){},
tt(a,b){var s=b.c
return s==null?b.c=A.h1(a,"d8",[b.x]):s},
vm(a){var s=a.w
if(s===6||s===7)return A.vm(a.x)
return s===11||s===12},
yI(a){return a.as},
d1(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aT(a){return A.md(v.typeUniverse,a,!1)},
Cb(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cZ(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cZ(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cZ(a1,s,a3,a4)
if(r===s)return a2
return A.vI(a1,r,!0)
case 7:s=a2.x
r=A.cZ(a1,s,a3,a4)
if(r===s)return a2
return A.vH(a1,r,!0)
case 8:q=a2.y
p=A.em(a1,q,a3,a4)
if(p===q)return a2
return A.h1(a1,a2.x,p)
case 9:o=a2.x
n=A.cZ(a1,o,a3,a4)
m=a2.y
l=A.em(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.tG(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.em(a1,j,a3,a4)
if(i===j)return a2
return A.vJ(a1,k,i)
case 11:h=a2.x
g=A.cZ(a1,h,a3,a4)
f=a2.y
e=A.Bp(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.vG(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.em(a1,d,a3,a4)
o=a2.x
n=A.cZ(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.tH(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.hm("Attempted to substitute unexpected RTI kind "+a0))}},
em(a,b,c,d){var s,r,q,p,o=b.length,n=A.mf(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cZ(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
Bq(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.mf(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cZ(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
Bp(a,b,c,d){var s,r=b.a,q=A.em(a,r,c,d),p=b.b,o=A.em(a,p,c,d),n=b.c,m=A.Bq(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.il()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
q6(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.C4(s)
return a.$S()}return null},
Ca(a,b){var s
if(A.vm(b))if(a instanceof A.b4){s=A.q6(a)
if(s!=null)return s}return A.ae(a)},
ae(a){if(a instanceof A.p)return A.h(a)
if(Array.isArray(a))return A.F(a)
return A.tM(J.d0(a))},
F(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.tM(a)},
tM(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.Aj(a,s)},
Aj(a,b){var s=a instanceof A.b4?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.zo(v.typeUniverse,s.name)
b.$ccache=r
return r},
C4(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.md(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
C3(a){return A.cz(A.h(a))},
u4(a){var s=A.q6(a)
return A.cz(s==null?A.ae(a):s)},
tV(a){var s
if(a instanceof A.a5)return A.BV(a.$r,a.ct())
s=a instanceof A.b4?A.q6(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.xN(a).a
if(Array.isArray(a))return A.F(a)
return A.ae(a)},
cz(a){var s=a.r
return s==null?a.r=new A.iz(a):s},
BV(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.h3(v.typeUniverse,A.tV(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.vL(v.typeUniverse,s,A.tV(q[r]))}return A.h3(v.typeUniverse,s,a)},
bT(a){return A.cz(A.md(v.typeUniverse,a,!1))},
Ai(a){var s=this
s.b=A.Bk(s)
return s.b(a)},
Bk(a){var s,r,q,p,o
if(a===t.K)return A.Ax
if(A.dM(a))return A.AD
s=a.w
if(s===6)return A.Aa
if(s===1)return A.w9
if(s===7)return A.Ar
r=A.Bi(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dM)){a.f="$i"+q
if(q==="i")return A.Av
if(a===t.bp)return A.At
return A.AC}}else if(s===10){p=A.BO(a.x,a.y)
o=p==null?A.w9:p
return o==null?A.h6(o):o}return A.A8},
Bi(a){if(a.w===8){if(a===t.S)return A.dJ
if(a===t.i||a===t.q)return A.Aw
if(a===t.N)return A.AB
if(a===t.y)return A.oo}return null},
Ah(a){var s=this,r=A.A7
if(A.dM(s))r=A.zz
else if(s===t.K)r=A.h6
else if(A.eq(s)){r=A.A9
if(s===t.I)r=A.zx
else if(s===t.jv)r=A.ek
else if(s===t.o9)r=A.vQ
else if(s===t.n)r=A.iD
else if(s===t.jX)r=A.vR
else if(s===t.mU)r=A.zy}else if(s===t.S)r=A.m
else if(s===t.N)r=A.aq
else if(s===t.y)r=A.c3
else if(s===t.q)r=A.ap
else if(s===t.i)r=A.a3
else if(s===t.bp)r=A.cY
s.a=r
return s.a(a)},
A8(a){var s=this
if(a==null)return A.eq(s)
return A.wP(v.typeUniverse,A.Ca(a,s),s)},
Aa(a){if(a==null)return!0
return this.x.b(a)},
AC(a){var s,r=this
if(a==null)return A.eq(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d0(a)[s]},
Av(a){var s,r=this
if(a==null)return A.eq(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d0(a)[s]},
At(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
w7(a){if(typeof a=="object"){if(a instanceof A.p)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
A7(a){var s=this
if(a==null){if(A.eq(s))return a}else if(s.b(a))return a
throw A.au(A.vY(a,s),new Error())},
A9(a){var s=this
if(a==null||s.b(a))return a
throw A.au(A.vY(a,s),new Error())},
vY(a,b){return new A.ej("TypeError: "+A.vv(a,A.b7(b,null)))},
tY(a,b,c,d){if(A.wP(v.typeUniverse,a,b))return a
throw A.au(A.zg("The type argument '"+A.b7(a,null)+"' is not a subtype of the type variable bound '"+A.b7(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
vv(a,b){return A.jb(a)+": type '"+A.b7(A.tV(a),null)+"' is not a subtype of type '"+b+"'"},
zg(a){return new A.ej("TypeError: "+a)},
bC(a,b){return new A.ej("TypeError: "+A.vv(a,b))},
Ar(a){var s=this
return s.x.b(a)||A.tt(v.typeUniverse,s).b(a)},
Ax(a){return a!=null},
h6(a){if(a!=null)return a
throw A.au(A.bC(a,"Object"),new Error())},
AD(a){return!0},
zz(a){return a},
w9(a){return!1},
oo(a){return!0===a||!1===a},
c3(a){if(!0===a)return!0
if(!1===a)return!1
throw A.au(A.bC(a,"bool"),new Error())},
vQ(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.au(A.bC(a,"bool?"),new Error())},
a3(a){if(typeof a=="number")return a
throw A.au(A.bC(a,"double"),new Error())},
vR(a){if(typeof a=="number")return a
if(a==null)return a
throw A.au(A.bC(a,"double?"),new Error())},
dJ(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.au(A.bC(a,"int"),new Error())},
zx(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.au(A.bC(a,"int?"),new Error())},
Aw(a){return typeof a=="number"},
ap(a){if(typeof a=="number")return a
throw A.au(A.bC(a,"num"),new Error())},
iD(a){if(typeof a=="number")return a
if(a==null)return a
throw A.au(A.bC(a,"num?"),new Error())},
AB(a){return typeof a=="string"},
aq(a){if(typeof a=="string")return a
throw A.au(A.bC(a,"String"),new Error())},
ek(a){if(typeof a=="string")return a
if(a==null)return a
throw A.au(A.bC(a,"String?"),new Error())},
cY(a){if(A.w7(a))return a
throw A.au(A.bC(a,"JSObject"),new Error())},
zy(a){if(a==null)return a
if(A.w7(a))return a
throw A.au(A.bC(a,"JSObject?"),new Error())},
wn(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.b7(a[q],b)
return s},
B6(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.wn(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.b7(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
w0(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.b([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.p(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.b7(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.b7(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.b7(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.b7(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.b7(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
b7(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.b7(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.b7(a.x,b)+">"
if(l===8){p=A.Bt(a.x)
o=a.y
return o.length>0?p+("<"+A.wn(o,b)+">"):p}if(l===10)return A.B6(a,b)
if(l===11)return A.w0(a,b,null)
if(l===12)return A.w0(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
Bt(a){var s=A.xa(a)
if(s!=null)return s
return"minified:"+a},
zp(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
zo(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.md(a,b,!1)
else if(typeof m=="number"){s=m
r=A.h2(a,5,"#")
q=A.mf(s)
for(p=0;p<s;++p)q[p]=r
o=A.h1(a,b,q)
n[b]=o
return o}else return m},
zn(a,b){return A.vM(a.tR,b)},
zm(a,b){return A.vM(a.eT,b)},
md(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.vK(a,null,b,!1)
r.set(b,s)
return s},
h3(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.vK(a,b,c,!0)
q.set(c,r)
return r},
vL(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.tG(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
vK(a,b,c,d){return A.z7(A.z1(a,b,c,d))},
cX(a,b){b.a=A.Ah
b.b=A.Ai
return b},
h2(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bK(null,null)
s.w=b
s.as=c
r=A.cX(a,s)
a.eC.set(c,r)
return r},
vI(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.zk(a,b,r,c)
a.eC.set(r,s)
return s},
zk(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dM(b))if(!(b===t.P||b===t.E))if(s!==6)r=s===7&&A.eq(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bK(null,null)
q.w=6
q.x=b
q.as=c
return A.cX(a,q)},
vH(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.zi(a,b,r,c)
a.eC.set(r,s)
return s},
zi(a,b,c,d){var s,r
if(d){s=b.w
if(A.dM(b)||b===t.K)return b
else if(s===1)return A.h1(a,"d8",[b])
else if(b===t.P||b===t.E)return t.gK}r=new A.bK(null,null)
r.w=7
r.x=b
r.as=c
return A.cX(a,r)},
zl(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bK(null,null)
s.w=13
s.x=b
s.as=q
r=A.cX(a,s)
a.eC.set(q,r)
return r},
h0(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
zh(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
h1(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.h0(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bK(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cX(a,r)
a.eC.set(p,q)
return q},
tG(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.h0(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bK(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cX(a,o)
a.eC.set(q,n)
return n},
vJ(a,b,c){var s,r,q="+"+(b+"("+A.h0(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bK(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cX(a,s)
a.eC.set(q,r)
return r},
vG(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.h0(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.h0(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.zh(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bK(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cX(a,p)
a.eC.set(r,o)
return o},
tH(a,b,c,d){var s,r=b.as+("<"+A.h0(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.zj(a,b,c,r,d)
a.eC.set(r,s)
return s},
zj(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.mf(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cZ(a,b,r,0)
m=A.em(a,c,r,0)
return A.tH(a,n,m,c!==m)}}l=new A.bK(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cX(a,l)},
z1(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
z7(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.z3(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.vy(a,r,l,k,!1)
else if(q===46)r=A.vy(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dD(a.u,a.e,k.pop()))
break
case 94:k.push(A.zl(a.u,k.pop()))
break
case 35:k.push(A.h2(a.u,5,"#"))
break
case 64:k.push(A.h2(a.u,2,"@"))
break
case 126:k.push(A.h2(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.z5(a,k)
break
case 38:A.z4(a,k)
break
case 63:p=a.u
k.push(A.vI(p,A.dD(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.vH(p,A.dD(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.z2(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.vz(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.z8(a.u,a.e,o)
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
return A.dD(a.u,a.e,m)},
z3(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
vy(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.zp(s,o.x)[p]
if(n==null)A.q('No "'+p+'" in "'+A.yI(o)+'"')
d.push(A.h3(s,o,n))}else d.push(p)
return m},
z5(a,b){var s,r=a.u,q=A.vx(a,b),p=b.pop()
if(typeof p=="string")b.push(A.h1(r,p,q))
else{s=A.dD(r,a.e,p)
switch(s.w){case 11:b.push(A.tH(r,s,q,a.n))
break
default:b.push(A.tG(r,s,q))
break}}},
z2(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.vx(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dD(p,a.e,o)
q=new A.il()
q.a=s
q.b=n
q.c=m
b.push(A.vG(p,r,q))
return
case-4:b.push(A.vJ(p,b.pop(),s))
return
default:throw A.f(A.hm("Unexpected state under `()`: "+A.N(o)))}},
z4(a,b){var s=b.pop()
if(0===s){b.push(A.h2(a.u,1,"0&"))
return}if(1===s){b.push(A.h2(a.u,4,"1&"))
return}throw A.f(A.hm("Unexpected extended operation "+A.N(s)))},
vx(a,b){var s=b.splice(a.p)
A.vz(a.u,a.e,s)
a.p=b.pop()
return s},
dD(a,b,c){if(typeof c=="string")return A.h1(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.z6(a,b,c)}else return c},
vz(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dD(a,b,c[s])},
z8(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dD(a,b,c[s])},
z6(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.hm("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.hm("Bad index "+c+" for "+b.B(0)))},
wP(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.aG(a,b,null,c,null)
r.set(c,s)}return s},
aG(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dM(d))return!0
s=b.w
if(s===4)return!0
if(A.dM(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.aG(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.E){if(q===7)return A.aG(a,b,c,d.x,e)
return d===p||d===t.E||q===6}if(d===t.K){if(s===7)return A.aG(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.aG(a,b.x,c,d,e))return!1
return A.aG(a,A.tt(a,b),c,d,e)}if(s===6)return A.aG(a,p,c,d,e)&&A.aG(a,b.x,c,d,e)
if(q===7){if(A.aG(a,b,c,d.x,e))return!0
return A.aG(a,b,c,A.tt(a,d),e)}if(q===6)return A.aG(a,b,c,p,e)||A.aG(a,b,c,d.x,e)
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
if(!A.aG(a,j,c,i,e)||!A.aG(a,i,e,j,c))return!1}return A.w6(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.w6(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.As(a,b,c,d,e)}if(o&&q===10)return A.Az(a,b,c,d,e)
return!1},
w6(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.aG(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.aG(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.aG(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.aG(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.aG(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
As(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.h3(a,b,r[o])
return A.vP(a,p,null,c,d.y,e)}return A.vP(a,b.y,null,c,d.y,e)},
vP(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.aG(a,b[s],d,e[s],f))return!1
return!0},
Az(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.aG(a,r[s],c,q[s],e))return!1
return!0},
eq(a){var s=a.w,r=!0
if(!(a===t.P||a===t.E))if(!A.dM(a))if(s!==6)r=s===7&&A.eq(a.x)
return r},
dM(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
vM(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
mf(a){return a>0?new Array(a):v.typeUniverse.sEA},
bK:function bK(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
il:function il(){this.c=this.b=this.a=null},
iz:function iz(a){this.a=a},
ik:function ik(){},
ej:function ej(a){this.a=a},
yT(){var s,r,q
if(self.scheduleImmediate!=null)return A.BE()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.eo(new A.kV(s),1)).observe(r,{childList:true})
return new A.kU(s,r,q)}else if(self.setImmediate!=null)return A.BF()
return A.BG()},
yU(a){self.scheduleImmediate(A.eo(new A.kW(t.M.a(a)),0))},
yV(a){self.setImmediate(A.eo(new A.kX(t.M.a(a)),0))},
yW(a){A.vq(B.bz,t.M.a(a))},
vq(a,b){var s=B.b.a6(a.a,1000)
return A.zf(s<0?0:s,b)},
zf(a,b){var s=new A.mb()
s.hh(a,b)
return s},
AQ(a){return new A.ih(new A.aM($.ar,a.i("aM<0>")),a.i("ih<0>"))},
zD(a,b){a.$2(0,null)
b.b=!0
return b.a},
zA(a,b){A.zE(a,b)},
zC(a,b){b.dT(a)},
zB(a,b){b.dU(A.aE(a),A.dL(a))},
zE(a,b){var s,r,q=new A.mR(b),p=new A.mS(b)
if(a instanceof A.aM)a.fa(q,p,t.z)
else{s=t.z
if(a instanceof A.aM)a.fT(q,p,s)
else{r=new A.aM($.ar,t.j_)
r.a=8
r.c=a
r.fa(q,p,s)}}},
BA(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.ar
return r.eY(r,t.m0.a(new A.pW(s)),t.o,t.S,t.z)},
vF(a,b,c){return 0},
j_(a){var s
if(t.W.b(a)){s=a.gbZ()
if(s!=null)return s}return B.aa},
Ak(a,b){var s=$.ar
if(s===B.H)return null
s.hM(s,a,b)
return null},
Al(a,b){if($.ar!==B.H)A.Ak(a,b)
if(b==null)if(t.W.b(a)){b=a.gbZ()
if(b==null){A.vh(a,B.aa)
b=B.aa}}else b=B.aa
else if(t.W.b(a))A.vh(a,b)
return new A.bv(a,b)},
tz(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.j_;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.yM()
b.de(new A.bv(new A.bG(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.eV(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.cw()
b.cq(n.a)
A.ed(b,p)
return}b.a^=2
o=b.b
o.c7(o,new A.l5(n,b))},
ed(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.A,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.dt(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.ed(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.ar
if(h!==i)$.ar=i
else h=null
d=d.c
if((d&15)===8)new A.l9(q,e,n).$0()
else if(o){if((d&1)!==0)new A.l8(q,j).$0()}else if((d&2)!==0)new A.l7(e,q).$0()
if(h!=null)$.ar=h
d=q.c
if(d instanceof A.aM){p=q.a.$ti
p=p.i("d8<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cz(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.tz(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cz(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
B8(a,b){var s=t.ng
if(s.b(a))return b.eY(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.f_(b,s.a(a),t.z,t.K)
throw A.f(A.d5(a,"onError",u.c))},
AU(){var s,r
for(s=$.el;s!=null;s=$.el){$.h9=null
r=s.b
$.el=r
if(r==null)$.h8=null
s.a.$0()}},
Bn(){$.tO=!0
try{A.AU()}finally{$.h9=null
$.tO=!1
if($.el!=null)$.ug().$1(A.wz())}},
wp(a){var s=new A.ii(a),r=$.h8
if(r==null){$.el=$.h8=s
if(!$.tO)$.ug().$1(A.wz())}else $.h8=r.b=s},
Bf(a){var s,r,q,p=$.el
if(p==null){A.wp(a)
$.h9=$.h8
return}s=new A.ii(a)
r=$.h9
if(r==null){s.b=p
$.el=$.h9=s}else{q=r.b
s.b=q
$.h9=r.b=s
if(q==null)$.h8=s}},
D0(a,b){A.ha(a,"stream",t.K)
return new A.iu(b.i("iu<0>"))},
yP(a,b){var s=$.ar
if(s===B.H)return s.ez(s,a,t.M.a(b))
return s.ez(s,a,t.M.a(s.iH(b)))},
Bc(a,b){A.Bf(new A.p9(a,b))},
Bd(a,b){if(B.H!==a)b=a.ft(b,t.o)
A.wp(b)},
kV:function kV(a){this.a=a},
kU:function kU(a,b,c){this.a=a
this.b=b
this.c=c},
kW:function kW(a){this.a=a},
kX:function kX(a){this.a=a},
mb:function mb(){this.b=null},
mc:function mc(a,b){this.a=a
this.b=b},
ih:function ih(a,b){this.a=a
this.b=!1
this.$ti=b},
mR:function mR(a){this.a=a},
mS:function mS(a){this.a=a},
pW:function pW(a){this.a=a},
cu:function cu(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
c2:function c2(a,b){this.a=a
this.$ti=b},
bv:function bv(a,b){this.a=a
this.b=b},
ij:function ij(){},
fr:function fr(a,b){this.a=a
this.$ti=b},
dA:function dA(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
aM:function aM(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
l2:function l2(a,b){this.a=a
this.b=b},
l6:function l6(a,b){this.a=a
this.b=b},
l5:function l5(a,b){this.a=a
this.b=b},
l4:function l4(a,b){this.a=a
this.b=b},
l3:function l3(a,b){this.a=a
this.b=b},
l9:function l9(a,b,c){this.a=a
this.b=b
this.c=c},
la:function la(a,b){this.a=a
this.b=b},
lb:function lb(a){this.a=a},
l8:function l8(a,b){this.a=a
this.b=b},
l7:function l7(a,b){this.a=a
this.b=b},
ii:function ii(a){this.a=a
this.b=null},
iu:function iu(a){this.$ti=a},
kE:function kE(){},
kG:function kG(a,b,c){this.a=a
this.b=b
this.c=c},
kF:function kF(a,b){this.a=a
this.b=b},
p9:function p9(a,b){this.a=a
this.b=b},
tA(a,b){var s=a[b]
return s===a?null:s},
tC(a,b,c){if(c==null)a[b]=a
else a[b]=c},
tB(){var s=Object.create(null)
A.tC(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
e1(a,b){return new A.bx(a.i("@<0>").N(b).i("bx<1,2>"))},
ai(a,b,c){return b.i("@<0>").N(c).i("tn<1,2>").a(A.wH(a,new A.bx(b.i("@<0>").N(c).i("bx<1,2>"))))},
x(a,b){return new A.bx(a.i("@<0>").N(b).i("bx<1,2>"))},
uQ(a){return new A.bB(a.i("bB<0>"))},
a0(a){return new A.bB(a.i("bB<0>"))},
uR(a,b){return b.i("uP<0>").a(A.BX(a,new A.bB(b.i("bB<0>"))))},
tE(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aD(a,b,c){var s=new A.cp(a,b,c.i("cp<0>"))
s.c=a.e
return s},
uK(a,b){var s=J.t(a.a)
if(new A.bO(s,a.b,a.$ti.i("bO<1>")).k())return s.gn()
return null},
jo(a,b){if(a.length===0)return null
return B.a.gI(a)},
yd(a,b,c){var s
A.aF(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
bH(a,b,c){var s=A.e1(b,c)
s.C(0,a)
return s},
f1(a,b){var s,r,q=A.uQ(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)q.p(0,b.a(a[r]))
return q},
b_(a,b){var s=A.uQ(b)
s.C(0,a)
return s},
yl(a,b){var s=t.bP
return J.ut(s.a(a),s.a(b))},
to(a){var s,r
if(A.u7(a))return"{...}"
s=new A.ba("")
try{r={}
B.a.p($.bs,a)
s.a+="{"
r.a=!0
a.a3(0,new A.jz(r,s))
s.a+="}"}finally{if(0>=$.bs.length)return A.a($.bs,-1)
$.bs.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
yo(a,b,c){var s,r,q,p,o,n=b.a,m=new A.a_(n,n.r,n.e,b.$ti.i("a_<1>"))
n=A.F(c)
s=new J.d6(c,c.length,n.i("d6<1>"))
r=m.k()
q=s.k()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.k()
q=s.k()}if(r||q)throw A.f(A.b3("Iterables do not have same length.",null))},
ee:function ee(){},
lj:function lj(a){this.a=a},
li:function li(a){this.a=a},
ef:function ef(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
dB:function dB(a,b){this.a=a
this.$ti=b},
fv:function fv(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bB:function bB(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
im:function im(a){this.a=a
this.c=this.b=null},
cp:function cp(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
H:function H(){},
S:function S(){},
jx:function jx(a){this.a=a},
jy:function jy(a){this.a=a},
jz:function jz(a,b){this.a=a
this.b=b},
fw:function fw(a,b){this.a=a
this.$ti=b},
fx:function fx(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
ch:function ch(){},
fY:function fY(){},
iB:function iB(){},
iA:function iA(){},
hn:function hn(){},
ex:function ex(){},
aA:function aA(){},
hu:function hu(){},
jg:function jg(){},
hA:function hA(){},
hS:function hS(){},
hU:function hU(){},
hT:function hT(a){this.a=a},
ie:function ie(){},
me:function me(a){this.b=0
this.c=a},
bt(a,b){var s=A.e8(a,b)
if(s!=null)return s
throw A.f(A.je(a,null,null))},
BS(a){var s=A.fg(a)
if(s!=null)return s
throw A.f(A.je("Invalid double",a,null))},
y8(a,b){a=A.au(a,new Error())
if(a==null)a=A.h6(a)
a.stack=b.B(0)
throw a},
bX(a,b,c,d){var s,r=c?J.jq(a,d):J.uL(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
ym(a,b,c){var s,r,q=A.b([],c.i("z<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
yn(a,b,c){var s
if(b)s=A.r(a,c)
else{s=A.r(a,c)
s.$flags=1
s=s}return s},
r(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("z<0>"))
s=A.b([],b.i("z<0>"))
for(r=J.t(a);r.k();)B.a.p(s,r.gn())
return s},
bL(a,b,c){var s,r,q,p,o
A.aF(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.f(A.an(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.vg(b>0||c<o?p.slice(b,c):p)}if(t.hp.b(a))return A.yO(a,b,c)
if(r)a=J.xT(a,c)
if(b>0)a=J.dP(a,b)
s=A.r(a,t.S)
return A.vg(s)},
yO(a,b,c){var s=a.length
if(b>=s)return""
return A.yD(a,b,c==null||c>s?s:c)},
ad(a,b,c,d){return new A.dc(a,A.uN(a,!1,b,d,c,""))},
yH(a){return A.ue(A.aq(a))},
tu(a,b,c){var s=J.t(b)
if(!s.k())return a
if(c.length===0){do a+=A.N(s.gn())
while(s.k())}else{a+=A.N(s.gn())
while(s.k())a=a+c+A.N(s.gn())}return a},
yM(){return A.dL(new Error())},
uE(a,b){var s="microsecond"
if(b>999)throw A.f(A.an(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.f(A.an(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.f(A.d5(b,s,"Time including microseconds is outside valid range"))
return a},
y4(a,b,c,d,e,f){var s=A.vi(a,b,c,d,e,f,0,0,!1)
return new A.bi(s==null?new A.ht(a,b,c,d,e,f,0,0).$0():s,0,!1)},
y5(a,b,c,d,e,f){var s=A.vi(a,b,c,d,e,f,0,0,!0)
return new A.bi(s==null?new A.ht(a,b,c,d,e,f,0,0).$0():s,0,!0)},
uD(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
y6(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
j8(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
c6(a){if(a>=10)return""+a
return"0"+a},
jb(a){if(typeof a=="number"||A.oo(a)||a==null)return J.cB(a)
if(typeof a=="string")return JSON.stringify(a)
return A.vf(a)},
y9(a,b){A.ha(a,"error",t.K)
A.ha(b,"stackTrace",t.l)
A.y8(a,b)},
hm(a){return new A.hl(a)},
b3(a,b){return new A.bG(!1,null,b,a)},
d5(a,b,c){return new A.bG(!0,a,b,c)},
dR(a,b,c){return a},
yF(a){var s=null
return new A.cg(s,s,!1,s,s,a)},
jU(a,b){return new A.cg(null,null,!0,a,b,"Value not in range")},
an(a,b,c,d,e){return new A.cg(b,c,!0,a,d,"Invalid value")},
vl(a,b,c,d){if(a<b||a>c)throw A.f(A.an(a,b,c,d,null))
return a},
bq(a,b,c){if(0>a||a>c)throw A.f(A.an(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.an(b,a,c,"end",null))
return b}return c},
aF(a,b){if(a<0)throw A.f(A.an(a,0,null,b,null))
return a},
hJ(a,b,c,d,e){return new A.hI(b,!0,a,e,"Index out of range")},
aL(a){return new A.fp(a)},
vs(a){return new A.ib(a)},
M(a){return new A.dv(a)},
ab(a){return new A.hr(a)},
je(a,b,c){return new A.ca(a,b,c)},
cJ(a,b){if(a<=0)return new A.c8(b.i("c8<0>"))
if(!b.i("0(c)").b(A.wB()))throw A.f(A.b3("Generator must be supplied or element type must allow integers","generator"))
return new A.fu(a,A.wB(),b.i("fu<0>"))},
ye(a,b,c){var s,r
if(A.u7(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bs,a)
try{A.AF(a,s)}finally{if(0>=$.bs.length)return A.a($.bs,-1)
$.bs.pop()}r=A.tu(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
tk(a,b,c){var s,r
if(A.u7(a))return b+"..."+c
s=new A.ba(b)
B.a.p($.bs,a)
try{r=s
r.a=A.tu(r.a,a,", ")}finally{if(0>=$.bs.length)return A.a($.bs,-1)
$.bs.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
yX(a){return A.m(a)},
AF(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.k())return
s=A.N(l.gn())
B.a.p(b,s)
k+=s.length+2;++j}if(!l.k()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.k()){if(j<=4){B.a.p(b,A.N(p))
return}r=A.N(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.k();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.p(b,"...")
return}}q=A.N(p)
r=A.N(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.p(b,m)
B.a.p(b,q)
B.a.p(b,r)},
uS(a,b,c,d,e){return new A.bU(a,b.i("@<0>").N(c).N(d).N(e).i("bU<1,2,3,4>"))},
hX(a,b,c,d){var s
if(B.B===c){s=J.bg(a)
b=J.bg(b)
return A.k1(A.cj(A.cj($.iR(),s),b))}if(B.B===d){s=J.bg(a)
b=J.bg(b)
c=J.bg(c)
return A.k1(A.cj(A.cj(A.cj($.iR(),s),b),c))}s=J.bg(a)
b=J.bg(b)
c=J.bg(c)
d=J.bg(d)
d=A.k1(A.cj(A.cj(A.cj(A.cj($.iR(),s),b),c),d))
return d},
K(a){var s,r,q=$.iR()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)q=A.cj(q,J.bg(a[r]))
return A.k1(q)},
vT(a,b){return 65536+((a&1023)<<10)+(b&1023)},
ht:function ht(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
bi:function bi(a,b,c){this.a=a
this.b=b
this.c=c},
cE:function cE(a){this.a=a},
l0:function l0(){},
ah:function ah(){},
hl:function hl(a){this.a=a},
ck:function ck(){},
bG:function bG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cg:function cg(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hI:function hI(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fp:function fp(a){this.a=a},
ib:function ib(a){this.a=a},
dv:function dv(a){this.a=a},
hr:function hr(a){this.a=a},
hY:function hY(){},
fm:function fm(){},
l1:function l1(a){this.a=a},
ca:function ca(a,b,c){this.a=a
this.b=b
this.c=c},
e:function e(){},
fu:function fu(a,b,c){this.a=a
this.b=b
this.$ti=c},
a4:function a4(a,b,c){this.a=a
this.b=b
this.$ti=c},
aC:function aC(){},
p:function p(){},
ix:function ix(){},
k0:function k0(){this.b=this.a=0},
cS:function cS(a){this.a=a},
fi:function fi(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
ba:function ba(a){this.a=a},
jC:function jC(a){this.a=a},
zH(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
zI(a,b,c,d,e){t.Z.a(a)
A.m(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
zJ(a,b,c,d,e,f){t.Z.a(a)
A.m(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
wi(a){return a==null||A.oo(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.p3.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
u8(a){if(A.wi(a))return a
return new A.re(new A.ef(t.mp)).$1(a)},
x6(a,b){var s=new A.aM($.ar,b.i("aM<0>")),r=new A.fr(s,b.i("fr<0>"))
a.then(A.eo(new A.rs(r,b),1),A.eo(new A.rt(r),1))
return s},
wh(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
wD(a){if(A.wh(a))return a
return new A.qf(new A.ef(t.mp)).$1(a)},
re:function re(a){this.a=a},
rs:function rs(a,b){this.a=a
this.b=b},
rt:function rt(a){this.a=a},
qf:function qf(a){this.a=a},
wW(a,b,c){A.tY(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
wV(a,b,c){A.tY(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
lm:function lm(a){this.a=a},
xX(a,b,c){return J.uo(a,b,c)},
a2(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bq(b,c,B.b.d8(a.byteLength,s))
return J.bF(B.e.gJ(a),a.byteOffset+b*s,(c-b)*s)},
yQ(a,b,c){return J.t8(a,b,c)},
hv:function hv(){},
tj(a,b){var s=new A.jh()
s.ha(a,b)
return s},
jh:function jh(){this.a=$
this.b=0
this.c=2147483647},
kB:function kB(){},
CO(a){return B.ev},
mw:function mw(a){this.a=a},
mx:function mx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kD:function kD(){},
my:function my(a){this.a=a},
y7(a,b,c,d,e,f){var s=A.tD(),r=A.tD(),q=A.tD(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.j9(a,e,s,r,q,p,o,n)
s.i_(d,b,c,f)
s.hH(B.a7)
return s},
uF(a,b,c,d){var s,r=b*2,q=a.length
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
tD(){return new A.ll()},
yZ(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.z_(n,m)
a.$flags&2&&A.k(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
z_(a,b){var s,r=0
do{s=A.be(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.be(r,1)},
vw(a){var s,r
if(a<256){s=$.uh()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.uh()
r=256+A.be(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
tF(a,b,c,d,e){return new A.ma(a,b,c,d,e)},
be(a,b){if(a>=0)return B.b.bY(a,b)
else return B.b.bY(a,b)+B.b.bF(2,(~b>>>0)+65536&65535)},
ec:function ec(a,b){this.a=a
this.b=b},
j9:function j9(a,b,c,d,e,f,g,h){var _=this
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
_.aL=_.aK=_.cb=_.cJ=_.bP=_.b4=_.cI=_.y2=_.y1=_.xr=$},
bA:function bA(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ll:function ll(){this.c=this.b=this.a=$},
ma:function ma(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jj:function jj(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
kA:function kA(){},
kC:function kC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
BQ(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.f(A.d5(b,"maxOutputSize","is negative"))
s=new A.hV(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.f(A.tf(p+b+" bytes allowed"))
throw q}if(s.e)throw A.f(A.tf(p+b+" bytes allowed"))
return r},
hV:function hV(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
iZ(a){return new A.dQ(a,null,null)},
tf(a){return new A.et(a,null,null)},
dQ:function dQ(a,b,c){this.a=a
this.b=b
this.c=c},
hk:function hk(){},
et:function et(a,b,c){this.a=a
this.b=b
this.c=c},
ev:function ev(a,b){this.a=a
this.b=b},
C5(a,b,c,d){var s,r,q,p=!1,o=new A.l_($.tI)
$.tI=o
try{if(d.$0())return!0
if(p){r=A.iZ("Invalid "+a+" data")
throw A.f(r)}return!1}catch(q){s=A.aE(q)
r=s
if(!(r instanceof A.dQ||r instanceof A.hk||r instanceof A.ca||t.b0.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.et
if(r)throw q
if(s instanceof A.hk)return!1
if(s instanceof A.dQ){if(p)throw q
return!1}if(p){r=A.iZ("Invalid "+a+" data: "+A.N(s))
throw A.f(r)}return!1}finally{$.tI=o.a}},
l_:function l_(a){this.a=a},
jk(a,b,c,d){var s,r,q,p,o=new A.hK(b)
if(d==null)d=0
A.aF(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.O(a))
p=J.bF(B.e.gJ(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
hK:function hK(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hL:function hL(){},
jI(a,b){var s=b==null?32768:b
return new A.cQ(new Uint8Array(s),a)},
cQ:function cQ(a,b){this.b=0
this.c=a
this.a=b},
dg:function dg(){},
Ad(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bL(l,0,null)},
bj:function bj(a){this.a=a},
eL:function eL(){this.a=null},
d9:function d9(){},
hz:function hz(){},
io:function io(){},
iq:function iq(){},
ip:function ip(a,b,c,d,e,f,g,h){var _=this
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
ir:function ir(){},
is:function is(){},
it:function it(){},
i6:function i6(a,b,c,d,e,f,g,h,i){var _=this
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
i7:function i7(a,b,c,d,e,f,g,h,i){var _=this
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
ac:function ac(a){this.a=-1
this.b=a},
bV:function bV(a,b){this.a=a
this.b=b},
ey:function ey(a){this.a=a},
ez:function ez(a){this.a=a},
eA:function eA(a){this.a=a},
eB:function eB(a){this.a=a},
eC:function eC(a){this.a=a},
eD:function eD(a){this.a=a},
eE:function eE(a,b){this.a=a
this.b=b},
eF:function eF(a){this.a=a},
eG:function eG(a,b){this.a=a
this.b=b},
eH:function eH(a){this.a=a},
eI:function eI(a,b){this.a=a
this.b=b},
eJ:function eJ(a){this.a=a},
eK:function eK(a){this.a=a},
hs:function hs(a){this.a=a},
ep(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cK.h(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.b.D(A.m(a),1)
case 7:return a*10922+B.b.D(A.m(a),1)
case 8:return a*715827882+B.b.D(A.m(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.D(A.m(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.b.D(A.m(a),1)
case 7:return a*2184+B.b.D(A.m(a),1)
case 8:return a*143165576+B.b.D(A.m(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.D(A.m(a),6)
case 2:return B.b.D(A.m(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.b.D(A.m(a),1)
case 7:return a*128+B.b.D(A.m(a),1)
case 8:return a*8421504+B.b.D(A.m(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.D(A.m(a),14)
case 2:return B.b.D(A.m(a),12)
case 3:return B.b.D(A.m(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.b.D(A.m(a),9)
case 7:return B.b.D(A.m(a),1)
case 8:return a*32768+B.b.D(A.m(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.D(A.m(a),30)
case 2:return B.b.D(A.m(a),28)
case 3:return B.b.D(A.m(a),24)
case 4:return B.b.D(A.m(a),16)
case 5:return a
case 6:return B.b.D(A.m(a),25)
case 7:return B.b.D(A.m(a),17)
case 8:return B.b.D(A.m(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.D(A.m(a),5)
case 2:return a<=0?0:B.b.D(A.m(a),3)
case 3:return a<=0?0:a*2+B.b.D(A.m(a),6)
case 4:return a<=0?0:a*516+B.b.D(A.m(a),5)
case 5:return a<=0?0:a*33818640+B.b.D(A.m(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.b.D(A.m(a),6)
case 8:return a<0?a*16777216:a*16909320+B.b.D(A.m(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.D(A.m(a),13)
case 2:return a<=0?0:B.b.D(A.m(a),11)
case 3:return a<=0?0:B.b.D(A.m(a),7)
case 4:return a<=0?0:a*2+B.b.D(A.m(a),14)
case 5:return a<=0?0:a*131076+B.b.D(A.m(a),13)
case 6:return B.b.D(A.m(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.b.D(A.m(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.D(A.m(a),29)
case 2:return a<=0?0:B.b.D(A.m(a),27)
case 3:return a<=0?0:B.b.D(A.m(a),23)
case 4:return a<=0?0:B.b.D(A.m(a),15)
case 5:return a<=0?0:a*2+B.b.D(A.m(a),30)
case 6:return B.b.D(A.m(a),24)
case 7:return B.b.D(A.m(a),16)
case 8:return a
case 9:case 10:case 11:return a<0?a/2147483648:a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a<=0?0:1
case 1:return B.c.A(B.c.Y(a,0,1)*3)
case 2:return B.c.A(B.c.Y(a,0,1)*15)
case 3:return B.c.A(B.c.Y(a,0,1)*255)
case 4:return B.c.A(B.c.Y(a,0,1)*65535)
case 5:return B.c.A(B.c.Y(a,0,1)*4294967295)
case 6:return B.c.A(a<0?B.c.Y(a,-1,1)*128:B.c.Y(a,-1,1)*127)
case 7:return B.c.A(a<0?B.c.Y(a,-1,1)*32768:B.c.Y(a,-1,1)*32767)
case 8:return B.c.A(a<0?B.c.Y(a,-1,1)*2147483648:B.c.Y(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
aY:function aY(a,b){this.a=a
this.b=b},
hw:function hw(a){this.b=null
this.a=a},
o(a,b,c){return new A.hx(a,b)},
hx:function hx(a,b){this.a=a
this.b=b},
cc:function cc(a){this.a=a},
cG:function cG(a,b){this.a=a
this.b=b},
uH(a){var s=new Uint32Array(1)
s[0]=a
return new A.cH(s)},
cI:function cI(a,b){this.a=a
this.b=b},
dY:function dY(){},
cH:function cH(a){this.a=a},
ja:function ja(){},
yj(a,b){return a>0?a:a+B.b.a1(1,b)-1},
hQ:function hQ(a,b){this.a=a
this.b=b},
js:function js(a,b,c,d,e,f,g){var _=this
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
lk:function lk(a,b){this.a=a
this.b=b},
jf:function jf(a,b){this.a=a
this.b=b},
eS:function eS(){var _=this
_.e=_.c=_.a=null
_.x=$},
aZ:function aZ(){},
hB:function hB(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hC:function hC(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hD:function hD(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hE:function hE(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hF:function hF(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hG:function hG(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eT:function eT(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eU:function eU(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eV:function eV(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
hH:function hH(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eW:function eW(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eX:function eX(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
uW(a){return new A.di(-1,0,-a.c,a)},
di:function di(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uX(a){return new A.dj(-1,0,-a.c,a)},
dj:function dj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uY(a){return new A.dk(-1,0,-a.c,a)},
dk:function dk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uZ(a){return new A.dl(-1,0,-a.c,a)},
dl:function dl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
v_(a){return new A.dm(-1,0,-a.c,a)},
dm:function dm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
v0(a){return new A.dn(-1,0,-a.c,a)},
dn:function dn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
v1(a){return new A.dp(-1,0,0,-1,0,a)},
dp:function dp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
v2(a){return new A.dq(-1,0,-a.c,a)},
dq:function dq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
v3(a){return new A.dr(-1,0,0,-2,0,a)},
dr:function dr(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
v4(a){return new A.ds(-1,0,-a.c,a)},
ds:function ds(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
v5(a){return new A.dt(-1,0,0,-(a.c<<2>>>0),a)},
dt:function dt(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
v6(a){return new A.du(-1,0,-a.c,a)},
du:function du(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
e7:function e7(){},
uI(a){return new A.ji(a)},
ji:function ji(a){this.a=a},
uV(a){return new A.jH(a,new Uint8Array(8192))},
jH:function jH(a,b){this.a=0
this.b=a
this.c=b},
T:function T(a,b){this.a=a
this.b=b},
cC(a,b){var s,r,q,p,o=a.length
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
iW(a,b,c){var s,r
a.$flags&2&&A.k(a)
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
te(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.f(A.d5(l,"key length",null))
s=new A.iV()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.cC(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.ag(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.co()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.ag(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
ux(a){return(a<<1^B.b.D(a,7)*283)&255},
xU(a,b){return(B.b.bG(a,b)|B.b.a1(a,32-b))>>>0},
es:function es(a){this.a=a},
iY:function iY(a){this.a=a},
iV:function iV(){},
iX:function iX(){},
y2(a){var s=B.b.D(a,16),r=B.b.D(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.ar(s)<<16|B.c.ar(r*0.3)<<8|B.c.ar(q*0.3))>>>0},
j2(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aD((B.b.D(a,B.ch[s])&255)/255,3))
return B.a.ao(r," ")},
hq:function hq(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
j6:function j6(){},
j5:function j5(){},
j3:function j3(a){this.a=a},
j4:function j4(a){this.a=a},
Cp(a,b){return A.aj(A.ax(a,b),new A.rv(a),t.fS)},
BH(a,b,c,d,e){return A.aj(A.ax(a,b),new A.q_(c,e,d),t.p)},
wj(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.e8(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.dJ(n)
if(m){o=n==null?A.m(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.dJ(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.v(o,l==null?A.m(l):l)
break A}k=A.q(B.ab)}return k},
iJ(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.E(r,0))return!1
try{d.$1(new A.bP(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(r)],s),t.n)}return!0},
B4(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cx
s=A.aU(a,b)
r=t.G
q=A.x(h,r)
p=A.x(h,h)
for(o=0;o<g;++o)A.iJ(a,b,o,new A.oV(p,o,q,c,s))
for(n=q.$ti,m=new A.aI(q,n.i("aI<1,2>")).gq(0);m.k();){l=m.d
o=l.a
k=l.b
j=A.uR([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.r(new A.aB(q,n.i("aB<2>")),r)
return h},
zM(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.ty()
a.a_(b,new A.n_(r,a.a,s),t.P)
if(B.a.K(r.c,new A.n0())){r=s.b
if(r===s)A.q(new A.cL("Local '' has not been initialized."))
A.zX(a,b,r)}},
B9(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.a0(m))
for(s=0;s<l;++s)A.iJ(a,b,s,new A.p4(k,s))
r=A.b_(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].K(0,r.gaV(r)))r.p(0,s)}}while(r.a>q)
k=A.r(r,A.h(r).c)
B.a.a5(k,new A.p5())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.y)(k),++p){o=k[p]
A.iJ(a,b,o,new A.p6())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.f(B.bG)}},
zq(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.aq(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.A(A.ap(c4))
q=A.tR(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.t(a2.a(a1))
while(a1.k())a0.push(A.tR(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.t(a2.a(a0))
while(a0.k()){a3=A.tR(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.ap(c4)
a4=A.iD(c8.h(0,"changedAt"))
m=A.ww(a4==null?new A.bi(Date.now(),0,!1):new A.bi(A.uE(B.c.A(a4),0),0,!1))
switch(s){case"note":c4=A.w5(q)
break
case"drawing":if(J.a8(o)!==0){c4=n
if(typeof c4!=="number")return c4.am()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.a8(p)!==0&&J.hh(p,A.BK())
break}if(!c4)throw A.f(B.bQ)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.ax.ga8().iZ(0,new A.mD(s),new A.mE())],c4),a0)
if(J.E(l,0))throw A.f(B.y)
try{k=new A.bP(c5,c6,l)
if(J.E(s,"note")){a1=J.Y(q,0)
a2=J.Y(q,1)
a3=c7.bl(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.hq(new A.bJ(a5,a6,a5,a6,0),new A.ba(""),B.be)}else a7=new A.hq(c7,new A.ba(""),B.be)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.iR(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.iS(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.y)(h),++a8){i=h[a8]
if(A.cf(c5,J.bE(B.C.gJ(new Float32Array(A.O(A.wt(c7,i))))),new A.mF(c5,l,i),a0)===0)A.q(B.y)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.m(l),0,0,A.a3(n)],c4),a0)===0)A.q(B.y)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.E(s,c3)){a1=J.E(s,"underline")?0.92:0.56
j.iQ(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.y)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.a8(c)===4
if(b0){g=J.Y(c,0)
f=J.Y(c,1)
e=J.Y(c,2)
d=J.Y(c,3)}if(!b0){h=A.M("Pattern matching error")
throw A.f(h)}b0=j
b0.cT(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.O()
if(typeof b2!=="number")return A.B(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.O()
if(typeof b4!=="number")return A.B(b4)
b0.cT(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.O()
if(typeof b1!=="number")return A.B(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.O()
if(typeof b7!=="number")return A.B(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.O()
if(typeof b9!=="number")return A.B(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.O()
if(typeof c1!=="number")return A.B(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.cf(c5,J.bE(B.C.gJ(new Float32Array(A.O(A.wt(c7,b))))),new A.mG(c5,l),a0)===0)A.q(B.y)}}h=r
if(typeof h!=="number")return h.bY()
h=B.c.D(h,16)
a1=r
if(typeof a1!=="number")return a1.bY()
a1=B.c.D(a1,8)
a2=r
if(typeof a2!=="number")return a2.jJ()
if(c5.j("FPDFAnnot_SetColor",A.b([A.m(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.q(B.y)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.i0(c5,A.b([a1,a2,a9,h],t.u),new A.mH(c5,l),a0)===0)A.q(B.y)
h=c8.h(0,"text")
h.toString
A.aq(h)
a1=A.ad("\\r\\n|\\n",!0,!1,!1)
h=A.bf(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ai(["Contents",h,"T",A.aq(a1),"CreationDate",m,"M",m],a2,a2)
J.uv(a,new A.mI(k))
if(!J.E(s,c3))if(A.tq(c5,A.N(j),new A.mJ(c5,l),a0)===0)A.q(B.y)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.m(l)],c4),t.n)}},
tR(a){var s,r,q=A.b([],t.u)
a.toString
s=J.t(t.j.a(a))
while(s.k()){r=s.gn()
r.toString
A.ap(r)
q.push(isFinite(r)?r:A.q(B.bP))}return q},
w5(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,2)>0&&s.h(a,3)>0},
wt(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.u(b),r=0;r<s.gl(b);r+=2){q=a.bl(s.h(b,r),s.h(b,r+1))
B.a.C(o,A.b([q.a,q.b],p))}return o},
zX(a,b,c){var s=t.S,r=A.x(s,s)
s=new A.nL(a,b,a.a)
s.$1(new A.nJ(c,r))
A.hb(a,b,!1)
s.$1(new A.nK(r,c))},
ww(a){var s=B.h.bb(a.jH().jG(),0,19),r=A.ad("[-T:]",!0,!1,!1)
return"D:"+A.bf(s,r,"")+"+00'00'"},
wm(a){var s,r,q,p,o,n,m,l,k,j=A.ad("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?",!0,!1,!1).cL(a)
if(j==null)return null
s=new A.oU(j)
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
if(k)return A.y4(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.a4()
s=s.$2(10,0)
if(typeof s!=="number")return A.B(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.y5(r,q,p,o,n-(k*60+s)*l,m).a},
rv:function rv(a){this.a=a},
ru:function ru(a,b){this.a=a
this.b=b},
q_:function q_(a,b,c){this.a=a
this.b=b
this.c=c},
q0:function q0(a,b){this.a=a
this.b=b},
pZ:function pZ(a){this.a=a},
cV:function cV(a,b,c){this.a=a
this.b=b
this.c=c},
bP:function bP(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
kH:function kH(a){this.a=a},
kT:function kT(a){this.a=a},
kS:function kS(a,b){this.a=a
this.b=b},
kN:function kN(a,b){this.a=a
this.b=b},
kM:function kM(a,b){this.a=a
this.b=b},
kK:function kK(a){this.a=a},
kJ:function kJ(a){this.a=a},
kL:function kL(a){this.a=a},
kI:function kI(a,b,c){this.a=a
this.b=b
this.c=c},
kP:function kP(a,b){this.a=a
this.b=b},
kQ:function kQ(a,b,c){this.a=a
this.b=b
this.c=c},
kO:function kO(a){this.a=a},
kR:function kR(a){this.a=a},
oV:function oV(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
n_:function n_(a,b,c){this.a=a
this.b=b
this.c=c},
mV:function mV(a,b){this.a=a
this.b=b},
n0:function n0(){},
p4:function p4(a,b){this.a=a
this.b=b},
p5:function p5(){},
p6:function p6(){},
mD:function mD(a){this.a=a},
mE:function mE(){},
mF:function mF(a,b,c){this.a=a
this.b=b
this.c=c},
mG:function mG(a,b){this.a=a
this.b=b},
mH:function mH(a,b){this.a=a
this.b=b},
mI:function mI(a){this.a=a},
mJ:function mJ(a,b){this.a=a
this.b=b},
nL:function nL(a,b,c){this.a=a
this.b=b
this.c=c},
nN:function nN(a,b){this.a=a
this.b=b},
nM:function nM(a,b){this.a=a
this.b=b},
nJ:function nJ(a,b){this.a=a
this.b=b},
nK:function nK(a,b){this.a=a
this.b=b},
oU:function oU(a){this.a=a},
BY(a){var s,r,q,p,o,n,m=new A.k0()
$.uf()
s=$.ts.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.giT()<2e5))break
if(!a.cO(n))s.push(n);++n}return s},
Aq(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.iL(a,"xref",s)))q=116===r&&A.iL(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.iL(a,"endobj",s))return!0}return!1},
Ab(a){var s,r,q,p=new A.o7(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
o7:function o7(a){this.a=a},
BD(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.f(B.c0)
s=A.vD(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.y)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.Y(s,q)
h=A.m(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.q(A.eO("There is no page "+(h+1)+"."))
n=i
m=d&&J.E(q,0)
if(!m){h=n
h=A.iG(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.f(B.aP)}r=d?A.B5(s,c):A.tJ(s,c)
return r}finally{s.bu()}},
BN(a,b){var s,r,q,p,o,n,m,l=A.vD(a,A.b([b],t.gy))
try{s=J.Y(l,0)
if(!A.wx(s))throw A.f(B.aP)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.ba()
if(!(n<m))break
J.aV(r,new A.e4(0,q,0))
n=q
if(typeof n!=="number")return n.O()
q=n+1}r=A.tJ(l,r)
return r}finally{l.bu()}},
vD(a,b){return new A.m5(a,b,A.x(t.S,t.nP),A.b([],t.e1),A.x(t.m,t.R))},
vU(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.m,a2=A.x(a1,t.mV),a3=t.S,a4=A.x(a1,a3)
for(a1=J.t(a7);a1.k();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.v(q,a4.fW(new A.v(q,p),new A.ns(),new A.nt()))
n=a2.h(0,o)
if(n==null){n=A.x(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aI(a2,a2.$ti.i("aI<1,2>")).gq(0),o=t.a;s.k();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.ga8(),n=n.gq(n);n.k();)a5.d1(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.zW(j,l.a.ga8()):B.T
g=new A.nw(l,a5,j,a8,m)
f=A.a0(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.y)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.nz()
a=new A.nA(new A.nv(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga8())
continue}a0=A.b([],a1)
b.$2(l.a.ga8(),new A.nu(j,a0,g))
a.$1(a0)}return m},
Bw(a,b,c,d,e){var s=a.a,r=new A.pO(s)
r.$1$3(b,c,new A.pN(c,e,s,r,b,a,d),t.o)},
Bz(a,b){return A.aj(A.e3(a.a),new A.pS(a,b),t.L)},
vV(a){var s,r,q,p,o=a.aw()
for(s=0,r=0;r<2;++r){q=B.cC[r]
for(p=A.hd(o,q,0);p>=0;p=A.hd(o,q,p+1))++s}return s},
h7(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.jN(q,b,new A.oa(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.a8(b))throw A.f(B.aQ)
for(p=A.a1(b,0,n),o=J.t(p.a),n=p.b,p=new A.A(o,n,A.h(p).i("A<1>"));p.k();){s=p.c
s=s>=0?new A.v(n+s,o.gn()):A.q(A.J())
A.Bb(a,s.b,c,l+s.a)}},
Bb(a,b,c,d){return c.a_(d,new A.p8(c,a,b),t.o)},
zW(a,b){var s,r,q,p=A.a0(t.S)
for(s=b.gq(b),r=t.P;s.k();){q=s.gn()
a.a_(q,new A.nG(a,p,q),r)}return p},
w_(a,b,c,d){return a.a_(b,new A.nY(a,c,d),t.o)},
B5(a,b){return A.aj(A.ax(a.a,B.a.gF(a.b)),new A.p1(a,b),t.p)},
wk(a,b){var s,r,q,p,o,n,m=a.a,l=A.AN(b),k=A.f1(b,A.F(b).c).bw(l),j=A.r(k,A.h(k).c)
B.a.aY(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.y)(j),++q){p=j[q]
o=B.a.aM(b,p)
B.a.jx(b,o)
n=p===0?0:B.a.aM(b,p-1)+1
B.a.dZ(b,n,p)
if(o===n)continue
if(A.cf(m,J.bE(B.a6.gJ(new Int32Array(A.O(A.b([o],s))))),new A.oP(m,a,n),r)===0)throw A.f(B.bE)}return A.f1(j,A.F(j).c)},
AN(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.bX(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a6(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.a.m(h,s,k[r])}if(o===k.length)B.a.p(k,s)
else B.a.m(k,o,s)}l=A.a0(i)
s=k.length===0?-1:B.a.gI(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
tJ(a,b){return A.aj(A.e3(a.a),new A.nP(a,b),t.p)},
e4:function e4(a,b,c){this.a=a
this.b=b
this.c=c},
m5:function m5(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
m6:function m6(a){this.a=a},
ns:function ns(){},
nt:function nt(){},
nv:function nv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nB:function nB(a){this.a=a},
nw:function nw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nx:function nx(a,b){this.a=a
this.b=b},
ny:function ny(a){this.a=a},
nz:function nz(){},
nA:function nA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nu:function nu(a,b,c){this.a=a
this.b=b
this.c=c},
nr:function nr(a){this.a=a},
pO:function pO(a){this.a=a},
pP:function pP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pN:function pN(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
pK:function pK(a){this.a=a},
pL:function pL(a,b,c){this.a=a
this.b=b
this.c=c},
pJ:function pJ(){},
pM:function pM(a,b,c){this.a=a
this.b=b
this.c=c},
pS:function pS(a,b){this.a=a
this.b=b},
pR:function pR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oa:function oa(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
p8:function p8(a,b,c){this.a=a
this.b=b
this.c=c},
p7:function p7(a){this.a=a},
nG:function nG(a,b,c){this.a=a
this.b=b
this.c=c},
nY:function nY(a,b,c){this.a=a
this.b=b
this.c=c},
nX:function nX(a,b,c){this.a=a
this.b=b
this.c=c},
p1:function p1(a,b){this.a=a
this.b=b},
p_:function p_(){},
p0:function p0(a){this.a=a},
oZ:function oZ(){},
oP:function oP(a,b,c){this.a=a
this.b=b
this.c=c},
nP:function nP(a,b){this.a=a
this.b=b},
yN(a,b){var s,r=A.b([],t.cY)
for(s=J.t(b);s.k();)r.push(A.tr(s.gn()))
r=J.iU(a,new A.jY(r),t.fb)
r=A.r(r,r.$ti.i("Z.E"))
return r},
tK(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.ba()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.m(i)],l),k)
if(J.E(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.m(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.m(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cU(g)
if(o===0)A.q(B.Y)}r=new A.h4(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.l.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.m(s)],l),h)}}q=i
if(typeof q!=="number")return q.O()
i=q+1}},
tW(a,b,c){return a.a_(b,new A.pQ(a,c),t.o)},
Cq(a,b){return A.aj(A.ax(a,b),new A.rA(a),t.fS)},
BW(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.x(t.S,t.jK)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.y)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.a0(o,new A.qs())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.f(B.bX)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.qv(a,b,a0,c)
r=new A.qy(c)
o=new A.qB(s,r,c,a1)
n=new A.qz(a,b,r)
d.a=null
l=o.$1$onTop(B.T)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("a9<1>")
j=new A.qx(d,n.$2(k,new A.a9(c,m)),c)
i=m.i("U<e.E>")
h=A.r(new A.U(new A.a9(c,m),m.i("l(e.E)").a(j),i),i.i("e.E"))
if(h.length===0)return k
d.a.C(0,s.$1$1(new A.qt(r,h),t.e5))
s=A.F(h)
r=s.i("U<1>")
g=A.b_(new A.U(h,s.i("l(1)").a(j),r),r.i("e.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.uv(n.$2(e,g),new A.qu(d,c))
return e},
z0(a,b,c){var s=new A.aN(A.b([],t.t))
s.he(a,b,c)
return s},
zr(a,b,c){var s,r=A.x(t.C,t.S)
try{b.a3(0,new A.mz(r,a,c))}finally{s=r
new A.aB(s,A.h(s).i("aB<2>")).a3(0,a.a.giK())}},
zK(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.f(B.bV)
s=t.N
r=A.x(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.y)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.a0(t.I)
for(n=new A.a_(r,r.r,r.e,r.$ti.i("a_<1>"));n.k();)q.p(0,A.e8(B.a.gF(n.d.split(":")),null))
m=A.x(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.v(0,j))continue
A.tW(a,j,new A.mU(a,j,r,k,m))}}if(r.a!==0)throw A.f(B.bU)
if(m.a!==0)throw A.f(m.gaQ().gF(0).fq(A.yn(m.ga8(),!0,s)))},
zt(a,b,c,d,e){var s=A.zR(a,b,c,d)
if(s.gab(s))if(e)A.wC(a,b,a,b,s)
else A.wI(a,b,s)
a.a_(b,new A.mC(a,c,e,d),t.P)},
zR(a,b,c,d){return a.a_(b,new A.nD(a,c,d),t.nO)},
vO(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.f(A.M(a2))
s=A.b([],t.hV)
r=0
a7=t.a
a8=t.S
g=t.n
f=t.u
e=t.i
for(;;){d=r
c=a9.j("FPDFPage_GetAnnotCount",A.b([b0],a7),a8)
if(typeof d!=="number")return d.ba()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.m(r)],a7),a8)
if(J.E(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],a7),a8)
if(J.E(p,20)!==b3||J.E(p,2)||J.E(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.m(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.tX(a9,q,b1)
d=J.a8(k)===4
if(d){o=J.Y(k,0)
n=J.Y(k,1)
m=J.Y(k,2)
l=J.Y(k,3)}if(!d){d=A.M(a2)
throw A.f(d)}d=a3
c=o
c=Math.max(A.aS(d),A.aS(c))
d=a4
b=n
j=A.b([c,Math.max(A.aS(d),A.aS(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.O()
if(typeof d!=="number")return A.B(d)
c=o
a=m
if(typeof c!=="number")return c.O()
if(typeof a!=="number")return A.B(a)
a=Math.min(b+d,c+a)
c=J.Y(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.O()
if(typeof b!=="number")return A.B(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.O()
if(typeof a1!=="number")return A.B(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.Y(j,1)],f)
if(J.Y(i,0)>0&&J.Y(i,1)>0){d=r
c=A.r(j,e)
h=c
J.xG(h,i)
J.aV(s,new A.v(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.m(q)],a7),g)}}d=r
if(typeof d!=="number")return d.O()
r=d+1}return s},
tT(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.u(b),h=i.gl(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.f(A.M("Pattern matching error"))
r=600/a.gby()
q=600/a.gbi()
p=new A.pa()
if(typeof s!=="number")return s.a4()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.B(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.a4()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.B(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.v((h+o)*4,(h+n)*4))}return i},
AA(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
eR:function eR(a,b,c){this.a=a
this.b=b
this.c=c},
c0:function c0(a,b,c){this.a=a
this.b=b
this.c=c},
jY:function jY(a){this.a=a},
jZ:function jZ(a,b){this.a=a
this.b=b},
k_:function k_(a,b){this.a=a
this.b=b},
h4:function h4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
ms:function ms(a){this.a=a},
mu:function mu(a){this.a=a},
mt:function mt(a,b){this.a=a
this.b=b},
mv:function mv(a){this.a=a},
mr:function mr(a){this.a=a},
mm:function mm(a){this.a=a},
mo:function mo(a){this.a=a},
mn:function mn(a,b){this.a=a
this.b=b},
mp:function mp(a){this.a=a},
mq:function mq(a){this.a=a},
ml:function ml(){},
mg:function mg(a){this.a=a},
mh:function mh(a){this.a=a},
mj:function mj(a){this.a=a},
mk:function mk(a){this.a=a},
mi:function mi(a,b){this.a=a
this.b=b},
pQ:function pQ(a,b){this.a=a
this.b=b},
rA:function rA(a){this.a=a},
ry:function ry(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rx:function rx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rz:function rz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rw:function rw(a,b){this.a=a
this.b=b},
qs:function qs(){},
qv:function qv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qw:function qw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qy:function qy(a){this.a=a},
qB:function qB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qD:function qD(a,b,c){this.a=a
this.b=b
this.c=c},
qE:function qE(a){this.a=a},
qC:function qC(){},
qz:function qz(a,b,c){this.a=a
this.b=b
this.c=c},
qA:function qA(a,b){this.a=a
this.b=b},
qx:function qx(a,b,c){this.a=a
this.b=b
this.c=c},
qt:function qt(a,b){this.a=a
this.b=b},
qu:function qu(a,b){this.a=a
this.b=b},
aN:function aN(a){this.a=a
this.b=$},
lo:function lo(a){this.a=a},
lp:function lp(a,b,c){this.a=a
this.b=b
this.c=c},
mz:function mz(a,b,c){this.a=a
this.b=b
this.c=c},
mU:function mU(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mT:function mT(a,b,c){this.a=a
this.b=b
this.c=c},
mC:function mC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nD:function nD(a,b,c){this.a=a
this.b=b
this.c=c},
nC:function nC(a,b){this.a=a
this.b=b},
pa:function pa(){},
u9(a){var s,r,q,p
a.toString
t.f.a(a)
s=a.h(0,"number")
s.toString
r=B.c.A(A.ap(s))
q=a.h(0,"bytes")
if(t.p.b(q)){A.qQ()
$.nW=new A.fG(q,r)}p=$.nW
if(p==null||p.b!==r)throw A.f(B.bn)
s=$.o3
if(s!=null)s.fz()
$.o3=A.yP(B.bA,A.Cd())
return new A.bo(p.a,A.ek(a.h(0,"password")))},
qQ(){var s=$.o3
if(s!=null)s.fz()
$.oO=$.nW=$.o3=null},
x5(a,b){var s,r,q,p=b.a,o=b.b,n=$.oO,m=!1
if(n!=null){m=n.a
m=m[0]===p&&m[3]==o
s=n}else s=null
if(m){m=s.a
return new A.v(m[1],m[2])}$.oO=null
r=A.bz(a.bV(!0))
q=A.wZ(r)
m=$.nW
if(p===(m==null?null:m.a))$.oO=new A.fQ([p,r,q,o])
return new A.v(r,q)},
hy:function hy(){},
xc(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.hd(b2,"/Type/OCG",0)<0)return b2
s=A.bz(b2)
r=s.d
r===$&&A.j()
q=r.h(0,"Root")
q.toString
p=t.a4.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.A
n=o.h(0,b0)
m=n instanceof A.w?s.h(0,n.a):n
m=q.b(m)?m:B.A
l=A.oF(s,m.h(0,b1))
k=A.we(s)
j=k.$ti
i=j.i("U<e.E>")
h=A.r(new A.U(k,j.i("l(e.E)").a(new A.rW(l)),i),i.i("e.E"))
if(h.length===0)return b2
k=t.N
g=A.a0(k)
f=A.a0(k)
for(j=b4.a,j=new A.aw(j,j.r,j.e,b4.$ti.i("aw<1>"));j.k();){e=A.bz(j.d.bV(!0))
i=e.d
i===$&&A.j()
i=i.h(0,"Root")
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a6(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9}i=(q.b(i)?i:B.A).h(0,b0)
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a6(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.A).h(0,"D")
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a6(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.A
a=A.oF(e,b.h(0,"ON"))
a0=A.oF(e,b.h(0,"OFF"))
for(i=A.we(e),d=J.t(i.a),i=new A.bO(d,i.b,i.$ti.i("bO<1>")),a1=e.b,a2=e.a;i.k();){a3=d.gn()
if(!a0.v(0,a3))a4=!J.E(b.h(0,"BaseState"),"/OFF")||a.v(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a6(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.V()}else a3=a9
a5.p(0,A.cy(a3))}}j=t.S
i=new A.rY(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bz(b3.bV(!0)):s)
d=t.X
a6=A.x(j,d)
a1=new A.rV(a6)
a2=new A.rZ(s)
a3=m.h(0,"D")
b=a3 instanceof A.w?s.h(0,a3.a):a3
b=q.b(b)?b:B.A
q=m.h(0,"D")
a3=A.bH(b,k,d)
a5=A.F(h)
a7=a5.i("l(1)")
a5=a5.i("U<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.U(h,a7.a(new A.rX(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.U(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.bH(o,k,d)
d=A.bH(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.c9(A.x(j,t._))
j.fi(0,s,a6)
return j.aW(r)},
we(a){var s=a.b,r=A.h(s).i("a9<1>")
return new A.U(new A.a9(s,r),r.i("l(e.E)").a(new A.or(a)),r.i("U<e.E>"))},
oF(a,b){var s,r,q=A.a0(t.S),p=b instanceof A.w?a.h(0,b.a):b
if(t.j.b(p))for(s=J.t(p);s.k();){r=s.gn()
if(r instanceof A.w)q.p(0,r.a)}return q},
rW:function rW(a){this.a=a},
rY:function rY(a,b,c){this.a=a
this.b=b
this.c=c},
rV:function rV(a){this.a=a},
rZ:function rZ(a){this.a=a},
rX:function rX(a){this.a=a},
or:function or(a){this.a=a},
bw(a,b,c,d,e,f){return new A.P(a,f,c,e,d,b)},
eO(a){return new A.P(B.x,null,null,null,B.f,a)},
cR(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bo(t.p.a(s),A.ek(a.h(0,"password")))},
e3(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.f(B.c2)
return new A.W(a,s,0,null)},
ax(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.f(B.bD)
s=a.cB(k)
B.e.bo(a.al(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.e6(a,r,new A.jE(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.d6:B.dg
break
case 5:k=B.bc
break
default:k=B.dC
break}throw A.f(A.bw(k,m,m,B.f,m,m))}return new A.W(a,o,s,r)},
Ae(a){var s,r,q,p,o,n,m
for(s=A.hd(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.hd(a,"/XFA",p)){p=s+4
if(p<r){o=new A.ay(" [<")
if(!(p<r))return A.a(a,p)
o=!o.v(o,a[p])}else o=!0
if(o)continue
n=A.AK(a," obj",s)
m=n<0?-1:A.hd(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.k(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
hd(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.iL(a,b,r))return r
return-1},
AK(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.iL(a,b,s))return s
return-1},
iL(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
aj(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bu()}},
aU(a,b){return A.am(a,16,new A.rB(a,b),t.R)},
iG(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
wx(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
AX(a,b){var s
try{A.ax(a,new A.bo(b.a,null)).bu()
return!1}catch(s){if(A.aE(s) instanceof A.P)return!0
else throw s}},
C9(a,b){return A.aj(A.ax(a,b),new A.r1(a,b),t.G)},
P:function P(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bo:function bo(a,b){this.a=a
this.b=b},
W:function W(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
jE:function jE(a,b,c){this.a=a
this.b=b
this.c=c},
jG:function jG(a,b){this.a=a
this.b=b},
jF:function jF(a){this.a=a},
rB:function rB(a,b){this.a=a
this.b=b},
r1:function r1(a,b){this.a=a
this.b=b},
r2:function r2(a,b){this.a=a
this.b=b},
tr(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.c.A(A.ap(r))
q=a.h(0,"height")
q.toString
return new A.b5(s,r,B.c.A(A.ap(q)))},
wN(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.f(B.ao)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.am(j,s,new A.r_(k,j,s,r),t.P)
A.i0(j,d,new A.r0(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.m(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.m(r)],m),t.n)}},
wY(a,b){return A.aj(A.e3(a.a),new A.rl(a,b),t.S)},
oD(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.i0(a,c,new A.oE(a,r),s)
return r},
wM(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.E(a6,0))throw A.f(B.X)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.a8(m)===6
if(h){s=J.Y(m,0)
r=J.Y(m,1)
q=J.Y(m,2)
p=J.Y(m,3)
o=J.Y(m,4)
n=J.Y(m,5)}if(!h){a5=A.M("Pattern matching error")
throw A.f(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.O()
if(typeof f!=="number")return A.B(f)
e=o
d=q
if(typeof e!=="number")return e.O()
if(typeof d!=="number")return A.B(d)
c=o
b=s
if(typeof c!=="number")return c.O()
if(typeof b!=="number")return A.B(b)
a=q
if(typeof a!=="number")return A.B(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.a.aY(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.O()
if(typeof c!=="number")return A.B(c)
d=n
e=p
if(typeof d!=="number")return d.O()
if(typeof e!=="number")return A.B(e)
f=n
g=r
if(typeof f!=="number")return f.O()
if(typeof g!=="number")return A.B(g)
h=p
if(typeof h!=="number")return A.B(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.a.aY(a2)
k=a2
j=!J.E(A.i0(a3,A.b([J.d4(l),J.tb(k),J.tb(l),J.d4(k)],a0),new A.qZ(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.m(a6),196],a4),a5)!==0
if(!j)throw A.f(B.X)
i=A.oD(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.m(a6),A.m(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.m(i)],a4),t.n)
throw A.f(B.X)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.m(a6)],a4),t.n)}},
iM(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.E(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(q)],s),t.n)}},
tX(a,b,c){var s,r=null,q=A.am(a,16,new A.pX(a,b),t.H),p=J.u(q),o=p.gl(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.f(A.M("Pattern matching error"))
return c.bx(s,l,m,n)},
qU(a,b){var s=t.S
return A.cJ(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).K(0,new A.qV(a,b))},
tS(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
w3(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.k();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
wI(a,b,c){var s=a.a
if(!a.a_(b,new A.qM(s),t.y))return
A.aj(A.e3(s),new A.qN(s,b,a,c),t.P)},
wC(a,b,c,d,e){var s=c.a
c.a_(d,new A.q9(e,s,a.a_(b,new A.qa(s,a,e),t.iU),c),t.P)},
wF(a,b){a.a_(b,new A.qp(a.a),t.P)},
x9(a,b){var s=a.length
return s===b.length&&A.cJ(s,t.S).a0(0,new A.rL(a,b))},
u_(a,b,c,d,e){var s=b*c*4
return A.am(a,s,new A.qh(e,a,s,b,c,d),t.C)},
ua(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
for(s=a.length,r=0;r<600;++r)for(q=r*600,p=0;p<600;++p){o=(q+p)*4
n=B.b.a6(r,6)*100+B.b.a6(p,6)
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
wO(a,b){return A.cJ(1e4,t.S).a0(0,new A.r4(a,b))},
hb(a,b,c){return a.a_(b,new A.qj(a,0,c),t.p)},
u0(a,b,c,d){return A.wE(a,new A.qi(a,b,B.b.ag(-c,4),d))},
wE(a,b){var s=a.a
return A.am(s,144e4,new A.qk(s,b),t.p)},
b5:function b5(a,b,c){this.a=a
this.b=b
this.c=c},
jO:function jO(a){this.a=a},
r_:function r_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r0:function r0(a,b){this.a=a
this.b=b},
rl:function rl(a,b){this.a=a
this.b=b},
rk:function rk(a,b,c){this.a=a
this.b=b
this.c=c},
oE:function oE(a,b){this.a=a
this.b=b},
qZ:function qZ(a,b){this.a=a
this.b=b},
pX:function pX(a,b){this.a=a
this.b=b},
qV:function qV(a,b){this.a=a
this.b=b},
qM:function qM(a){this.a=a},
qN:function qN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qI:function qI(a,b,c){this.a=a
this.b=b
this.c=c},
qJ:function qJ(a,b){this.a=a
this.b=b},
qH:function qH(a,b,c){this.a=a
this.b=b
this.c=c},
qK:function qK(a){this.a=a},
qL:function qL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qF:function qF(a,b){this.a=a
this.b=b},
qG:function qG(a,b){this.a=a
this.b=b},
qa:function qa(a,b,c){this.a=a
this.b=b
this.c=c},
qb:function qb(a){this.a=a},
q8:function q8(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
q9:function q9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
q7:function q7(a,b){this.a=a
this.b=b},
qp:function qp(a){this.a=a},
rL:function rL(a,b){this.a=a
this.b=b},
qh:function qh(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
r4:function r4(a,b){this.a=a
this.b=b},
qj:function qj(a,b,c){this.a=a
this.b=b
this.c=c},
qi:function qi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qk:function qk(a,b){this.a=a
this.b=b},
BP(a,b,c){return A.aj(A.ax(a,b),new A.qe(c,a),t.p)},
qe:function qe(a,b){this.a=a
this.b=b},
qd:function qd(a,b,c){this.a=a
this.b=b
this.c=c},
qc:function qc(a,b,c){this.a=a
this.b=b
this.c=c},
yw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
a.toString
s=t.j
s.a(a)
r=J.u(a)
q=r.gl(a)===3
p=d
o=d
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=d
if(!q)throw A.f(A.M("Pattern matching error"))
n.toString
r=B.c.A(A.ap(n))
q=A.a0(t.S)
p.toString
m=J.t(s.a(p))
while(m.k()){l=m.gn()
l.toString
q.p(0,B.c.A(A.ap(l)))}m=A.b([],t.nQ)
o.toString
k=J.t(s.a(o))
j=t.u
while(k.k()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.u(i)
f=g.h(i,0)
f.toString
f=J.t(s.a(f))
while(f.k()){e=f.gn()
e.toString
h.push(A.ap(e))}f=A.tr(g.h(i,1))
m.push(new A.fM(g.h(i,2)==null?d:A.yS(g.h(i,2)),f,h))}return new A.fe(r,q,m)},
BU(a,b,c){var s=A.b([],t.jY),r=t.S,q=t.gi,p=new A.lq(s,A.x(r,t.X),new A.jv(A.x(r,q),A.a0(r),A.a0(r),A.a0(r),A.x(r,q),A.x(r,q))),o=A.x(r,t.db),n=A.aj(A.ax(a,b),new A.qr(b,c,o,a,p),t.eu),m=n.a,l=A.BB(m,p,n.b?A.AM(a,b,m,s):A.AY(m,s))
A.zO(a,new A.bo(l,b.b),o)
return l},
cx(a){return new A.P(B.aB,null,null,null,B.f,a)},
B3(a,b){var s,r,q
try{r=A.tp(a,b,null)
return r}catch(q){r=A.aE(q)
if(r instanceof A.ao){s=r
throw A.f(A.cx(s.a))}else throw q}},
zL(d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Properties",d0="Font",d1="FPDF_GetSecurityHandlerRevision",d2="Resources",d3="Its lists hold locked text.",d4={},d5=d9.a,d6=d5,d7=A.he(d6,e0),d8=e5.b
if(d8.a!==0&&!A.u6(d6,e1,d7))throw A.f(A.cx("The page is drawn in another way than its instructions say."))
if(d8.K(0,new A.mW(d7)))throw A.f(B.aR)
l=A.By(d6,e2,e1,d7,d8)
k=e3.h(0,e4)
k.toString
j=t.G
j.a(k)
i=t.N
h=t.X
s=A.bH(k,i,h)
if(d8.a!==0){g=s
f=J.a7(g)
f.af(g,"Thumb")
f.af(g,"PieceInfo")}g=A.x(i,h)
f=e1.c
e=f.h(0,"XObject")
if(e instanceof A.w)e=e2.h(0,e.a)
if(j.b(e))g.C(0,e)
d=A.wT(e3,k)
c=new A.n1(e3,d)
b=c.$1(c9)
a=c.$1(d0)
a0=A.AV(e2,e1,d8)
a1=A.wX(e1,d8).bw(a0)
j=e6.c
j.e.m(0,e4,a1)
a2=!A.wL(e2,f)
f=A.a0(i)
for(a3=A.aD(d8,d8.r,A.h(d8).c),a4=e1.b,a5=a3.$ti.c;a3.k();){a6=a3.d
if(a6==null)a6=a5.a(a6)
if(a6>>>0!==a6||a6>=a4.length)return A.a(a4,a6)
a7=a4[a6].x
if(a7!=null){a6=a2&&!a1.v(0,a7)
a8=a7}else{a8=c8
a6=!1}if(a6)f.p(0,a8)}for(a3=A.aD(f,f.r,f.$ti.c),a4=a3.$ti.c,a5=j.b;a3.k();){a6=a3.d
a9=g.af(0,a6==null?a4.a(a6):a6)
if(a9 instanceof A.w)a5.p(0,a9.a)}for(a3=A.aD(a0,a0.r,A.h(a0).c),a4=a3.$ti.c,a5=j.c;a3.k();){a6=a3.d
b0=b.af(0,a6==null?a4.a(a6):a6)
if(b0 instanceof A.w)a5.p(0,b0.a)}b1=A.B_(e1,d8)
for(a3=A.aD(b1,b1.r,A.h(b1).c),a4=a3.$ti.c,a5=j.d;a3.k();){a6=a3.d
b2=A.wR(d0,a.af(0,a6==null?a4.a(a6):a6))
if(b2!=null)a5.p(0,b2)}j.f.m(0,e4,A.u2(e1,d8))
d4.a=b1.a!==0
j.a.m(0,e4,A.AS(e2,e1,d8))
b3=new A.dz($.dO())
j=e5.c
if(j.length===0)b3.p(0,l)
else{b4={}
b5=A.aU(d6,e0)
b3.p(0,B.o.ae(e1.d))
b3.p(0,l)
b3.p(0,B.o.ae(e1.e))
b4.a=0
for(a3=j.length,b6=0;b6<j.length;j.length===a3||(0,A.y)(j),++b6){a4=j[b6]
b7=a4.c
b8=a4.a
do a8="New"+b4.a++
while(g.u(a8))
g.m(0,a8,A.zs(e6,a4.b))
a4=J.u(b7)
a5=a4.gl(b7)===4
b9=c8
c0=c8
c1=c8
if(a5){c2=a4.h(b7,0)
b9=a4.h(b7,1)
c0=a4.h(b7,2)
c1=a4.h(b7,3)}else c2=c8
if(!a5)throw A.f(A.M("Pattern matching error"))
a4=b5.bB(c2,b9,c0,c1)
a5=A.F(a4)
a6=a5.i("n(1)").a(new A.mX())
c3=b8==null||b8.z.length===0?c8:A.CN(b8,b7,b5,new A.mY(b4,d4,a,e6))
c4=c3==null
c5=c4?c8:c3.b
if(c5==null)c5=""
a5=new A.V(a4,a6,a5.i("V<1,n>")).ao(0," ")
a4=c4?c8:c3.a
if(a4==null)a4=""
b3.p(0,B.o.ae(c5+"q "+a5+" cm /"+a8+" Do Q\n"+a4))}}J.d3(s,"Contents",e6.b_(0,A.x(i,h),b3.bk()))
if(j.length!==0||f.a!==0||a0.a!==0||b1.a!==0){f=d9.b
a3=t.a
a4=t.S
if(d5.j(d1,A.b([f],a3),a4)>=0&&!k.u(d2)||k.h(0,d2) instanceof A.w)if(d5.j(d1,A.b([f],a3),a4)>=0&&A.tL(d))throw A.f(A.cx(d3))
for(k=[new A.v(d0,d4.a),new A.v(c9,a0.a!==0)],a5=k.length,b6=0;b6<a5;++b6){a6=k[b6]
c6=a6.a
if(a6.b&&d5.j(d1,A.b([f],a3),a4)>=0&&d.h(0,c6) instanceof A.w&&A.tL(c.$1(c6)))throw A.f(A.cx(d3))}k=A.bH(d,i,h)
k.m(0,"XObject",g)
if(d4.a)k.m(0,d0,a)
if(a0.a!==0)k.m(0,c9,b)
J.d3(s,d2,k)}if(d8.a!==0)try{d8=A.aU(d6,e0)
r=A.b([],t.nk)
for(k=j.length,b6=0;b6<j.length;j.length===k||(0,A.y)(j),++b6){q=j[b6]
p=null
o=q
p=o.a
n=p
if(n!=null)J.aV(r,n)}A.BI(e6.b,e3,d8,r,e4,s,e2,new A.mZ(d6,e0,e5,e1))}catch(c7){r=A.aE(c7)
if(r instanceof A.ao){m=r
throw A.f(A.cx(m.a))}else throw c7}e6.b.m(0,e4,s)},
tL(a){var s
A:{if(t.f.b(a)){s=a.gaQ()
s=s.K(s,A.x_())
break A}if(t.j.b(a)){s=J.bu(a,A.x_())
break A}if(typeof a=="string"){s=B.h.d4(a,"(")||B.h.d4(a,"<")
break A}s=!1
break A}return s},
B_(a,b){var s,r,q,p,o,n,m,l,k=A.a0(t.N)
for(s=A.aD(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.k();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o=r[p]
n=o.gcf()
m=null
p=!1
l=o.y
if(l!=null){m=l==null?A.aq(l):l
p=n.K(0,new A.oG(a))}if(p)k.p(0,m)}return k.a===0?k:k.bw(A.u2(a,b))},
wg(a,b){var s,r,q,p,o=A.a0(t.S)
for(s=A.aD(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.k();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o.C(0,r[p].gcf())}s=o.$ti
r=s.i("c7<1,bl>")
return new A.U(new A.c7(o,s.i("bl(1)").a(new A.oz(a)),r),r.i("l(e.E)").a(new A.oA()),r.i("U<e.E>"))},
AS(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.a0(k)
for(s=A.wg(b,c),r=J.t(s.a),s=new A.bO(r,s.b,s.$ti.i("bO<1>")),q=b.a.a;s.k();){p=r.gn().b
if(B.a.gI(p).a===B.K){o=A.vZ(a,b,B.a.gI(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.C(0,A.a0(k))}else for(n=0;m=n+1,m<B.a.gI(p).d.length;n+=2){l=B.a.gI(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.j.ad(A.a2(q,l.b,l.c))==="/MCID"){l=B.a.gI(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.j.ad(A.a2(q,m.b,m.c)))}}}return j},
AV(a,b,c){var s,r,q,p,o,n,m,l=A.b_(A.wg(b,c),t.a7),k=new A.oB(b),j=t.N,i=A.a0(j)
for(s=b.a.gb5(),r=s.length,q=0;q<s.length;s.length===r||(0,A.y)(s),++q){p=s[q]
if(!l.v(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.a0(j)
for(l=A.aD(l,l.r,A.h(l).c),s=l.$ti.c;l.k();){r=l.d
if(r==null)r=s.a(r)
if(A.wv(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.v(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
vZ(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.w)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.aA(B.j.ad(A.a2(b.a.a,c.b,c.c)),1))
q=r instanceof A.w?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.cG},
zs(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
e.a=e.b=null
s=b.a
r=e.b=b.b
q=e.a=b.c
if(r<=0||q<=0||s.length!==r*q*4)throw A.f(B.ao)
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
m[k]=s[i]}p=new A.mB(e)
f=B.e.K(m,new A.mA())?a.b_(0,p.$1("/DeviceGray"),m):null
p=A.bH(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.b_(0,p,n)},
By(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a9.a,a2=a9.b,a3=A.b([],t.hR),a4=t.S,a5=A.a0(a4),a6=A.a0(a4)
for(a4=A.t2(a9),s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.y)(a4),++r){q={}
p=a4[r]
q.a=null
p=p.a
o=p[1]
q.a=p[3]
n=p[4]
m=p[0]
if(!b1.iM(o))continue
a6.C(0,o)
p=B.a.h(a2,J.d4(o)).gcf()
a5.C(0,p.ee(0,p.$ti.i("l(Z.E)").a(new A.pU(q))))
B.a.p(a3,new A.ct(m,n," "))}for(a4=b1.bw(a6),a4=A.aD(a4,a4.r,A.h(a4).c),s=t.s,p=a4.$ti.c,l=a1.a;a4.k();){k=a4.d
if(k==null)k=p.a(k)
if(k>>>0!==k||k>=a2.length)return A.a(a2,k)
j=a2[k]
i=j.a
h=i.a
g=i.b
a5.C(0,j.gcf())
f=A.b([],s)
if(h==="'")f.push("T*")
if(h==='"'&&g.length>=3){e=g.length
d=e-3
if(!(d>=0))return A.a(g,d)
d=g[d]
d=B.j.ad(A.a2(l,d.b,d.c))
e=g.length
c=e-2
if(!(c>=0))return A.a(g,c)
c=g[c]
f.push(d+" Tw "+B.j.ad(A.a2(l,c.b,c.c))+" Tc T*")}if(j.b&&j.f)f.push(A.Bv(a7,b0,a2,k))
B.a.p(a3,new A.ct(i.d,i.c," "+B.a.ao(f," ")+" "))}for(a4=A.aD(a5,a5.r,a5.$ti.c),s=a4.$ti.c;a4.k();){p=a4.d
if(p==null)p=s.a(p)
k=a1.gb5()
if(p>>>0!==p||p>=k.length)return A.a(k,p)
b=A.wv(a8,a9,k[p])
if(b!=null)B.a.p(a3,b)}B.a.a5(a3,new A.pV())
a=new A.dz($.dO())
for(a4=a3.length,a0=0,r=0;r<a3.length;a3.length===a4||(0,A.y)(a3),++r,a0=m){s=a3[r]
m=s.a
a.p(0,A.a2(l,a0,s.b))
a.p(0,B.o.ae(s.c))}a.p(0,A.a2(l,a0,null))
return a.bk()},
Bv(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.f(B.bM)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.hf(a,b[a0])
d=J.u(r)
s=d.gl(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.f(A.M(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.hf(a,b[e])
d=J.u(m)
s=d.gl(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.f(A.M(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.qO(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.qO(a,b[e])
if(typeof n!=="number")return n.a4()
if(typeof q!=="number")return q.a4()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.f(A.cx("The text has no size."))
if(typeof l!=="number")return l.aB()
if(typeof p!=="number")return A.B(p)
if(typeof k!=="number")return k.aB()
if(typeof o!=="number")return A.B(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aD(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
wv(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gI(c.b)
if(A.wQ(s,c))return new A.ct(r.c,r.b,"<<>>")
if(r.a===B.K){q=A.vZ(a,b,r)
if(!B.bj.K(0,new A.pT(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.ct(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.bj.v(0,B.j.ad(A.a2(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.j.ad(A.a2(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.j.ad(A.a2(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.ct(r.c,r.b,"<<"+B.a.ao(o," ")+">>")},
AY(a,b){var s,r,q,p,o=a.b,n=new A.a9(o,A.h(o).i("a9<1>")).W(0,B.ai)+1
o=A.b([],t.gY)
for(s=A.a1(b,0,t.du),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
o.push(new A.eh(p.b.a,"/FlateDecode",n+p.a))}return o},
AM(a,b,c,d){return A.aj(A.ax(a,b),new A.ox(a,d,c),t.jZ)},
zw(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.j.ad(m)},
BB(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.x(a0,a0)
for(s=t.jT,r=A.a1(a4,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>"));r.k();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.J())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.x(a0,r)
for(p=a3.b,p=new A.aI(p,A.h(p).i("aI<1,2>")).gq(0);p.k();){o=p.d
q.m(0,o.a,A.iP(o.b,a1))}p=t.G
o=A.x(a0,p)
for(s=A.a1(a4,0,s),n=J.t(s.a),m=s.b,s=new A.A(n,m,A.h(s).i("A<1>")),l=a3.a,k=t.N;s.k();){j=s.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.J())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.iP(l[i].b,a1)
j.toString
p.a(j)
g=A.e1(k,r)
g.C(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.x(a0,t._)
f=new A.c9(a1)
e=A.a0(a0)
a0=a2.d
a0===$&&A.j()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.C(d,c.gaQ())
else if(s.b(c))B.a.C(d,c)
else if(c instanceof A.w&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.u(b))m=q.h(0,b)
else if(p.u(b)){m=p.h(0,b)
m.toString
m=new A.a6(n,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null
d.push(m)}}for(s=new A.a_(p,p.r,p.e,A.h(p).i("a_<1>")),r=a2.c,m=t.h;s.k();){l=s.d
if(!e.v(0,l))continue
if(q.u(l))f.b_(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.a2(n,k,j)],m))}}for(a1=J.t(a4);a1.k();){s=a1.gn()
b=s.c
a=s.a
if(e.v(0,b))f.bt(0,b,o.h(0,b),a)}return f.aW(a0)},
A0(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.a0(a)
for(s=A.a1(A.he(a1,a2),0,a),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),p=a3.b;s.k();){o=s.c
o=o>=0?new A.v(q+o,r.gn()):A.q(A.J())
if(p.v(0,o.a))a0.p(0,o.b)}n=A.aU(a1,a2).gju()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.v(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.cW(A.bD(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.y)(a),++k){p=a[k]
j=p.c
i=p.a
p=A.b([],s)
o=J.u(j)
h=n.$4(o.h(j,0),o.h(j,1),o.h(j,2),o.h(j,3))
o=J.u(h)
if(o.gl(h)===6){g=o.h(h,0)
f=o.h(h,1)
e=o.h(h,2)
d=o.h(h,3)
c=o.h(h,4)
b=o.h(h,5)
p.push(new A.cW(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<B.c.aU(A.vS(i).length/255);++m)p.push(new A.cW(null,1))
B.a.C(r,p)}return r},
zO(a,b,c){return A.aj(A.ax(a,b),new A.nh(c,a),t.o)},
BT(a,b,c,d,e,f){return A.aj(A.ax(a,b),new A.qo(c,a,d,e,f),t.C)},
fe:function fe(a,b,c){this.a=a
this.b=b
this.c=c},
qr:function qr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qq:function qq(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
lq:function lq(a,b,c){this.a=a
this.b=b
this.c=c},
mW:function mW(a){this.a=a},
n1:function n1(a,b){this.a=a
this.b=b},
mX:function mX(){},
mY:function mY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mZ:function mZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oG:function oG(a){this.a=a},
oz:function oz(a){this.a=a},
oA:function oA(){},
oB:function oB(a){this.a=a},
mB:function mB(a){this.a=a},
mA:function mA(){},
pU:function pU(a){this.a=a},
pV:function pV(){},
pT:function pT(a){this.a=a},
ox:function ox(a,b,c){this.a=a
this.b=b
this.c=c},
ow:function ow(a,b){this.a=a
this.b=b},
ou:function ou(a,b){this.a=a
this.b=b},
ov:function ov(a,b){this.a=a
this.b=b},
nh:function nh(a,b){this.a=a
this.b=b},
ng:function ng(a,b){this.a=a
this.b=b},
nf:function nf(a,b){this.a=a
this.b=b},
ne:function ne(a,b){this.a=a
this.b=b},
qo:function qo(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qm:function qm(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qn:function qn(a){this.a=a},
ql:function ql(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bJ:function bJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
he(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dP.v(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
bD(a,b){return A.am(a,16,new A.pY(a,b),t.H)},
hf(a,b){return A.am(a,24,new A.rj(a,b),t.H)},
qO(a,b){return A.am(a,4,new A.qP(a,b),t.i)},
CM(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="FPDFPageObj_GetType"
if(a1.a===0||!A.u6(a,a2,a0))return a1
s=A.t2(a2)
r=t.S
q=A.a0(r)
for(p=s.length,o=0;o<s.length;s.length===p||(0,A.y)(s),++o)q.C(0,s[o].a[1])
p=A.a0(r)
for(n=A.aD(a1,a1.r,A.h(a1).c),m=n.$ti.c;n.k();){l=n.d
if(l==null)l=m.a(l)
if(l>=0&&l<a0.length)p.p(0,l)}for(n=s.length,o=0;o<s.length;s.length===n||(0,A.y)(s),++o){m=s[o].a
if(J.bu(m[1],a1.gaV(a1)))p.C(0,m[1])}k=A.aU(a,b)
n=A.b([],t.t)
for(m=A.a1(a0,0,r),l=J.t(m.a),j=m.b,m=new A.A(l,j,A.h(m).i("A<1>")),i=t.a;m.k();){h=m.c
h=h>=0?new A.v(j+h,l.gn()):A.q(A.J())
g=h.a
f=h.b
if(!p.v(0,g)&&!q.v(0,g)&&a.j(c,A.b([f],i),r)===1)if(A.iI(a,k,f)===B.a8)n.push(g)}if(n.length===0){r=A.b_(a1,r)
r.C(0,p)
return r}m=A.b_(a1,r)
m.C(0,p)
l=A.a0(r)
for(j=A.aD(p,p.r,p.$ti.c),h=j.$ti.c;j.k();){e=j.d
if(e==null)e=h.a(e)
if(!q.v(0,e)){if(e>>>0!==e||e>=a0.length)return A.a(a0,e)
d=a.j(c,A.b([a0[e]],i),r)!==1}else d=!1
if(d)l.p(0,e)}m.C(0,A.Bs(a,a0,n,l))
m.C(0,A.zQ(a,b,k,a0,n,p,q))
return m},
Bs(a,b,c,d){var s,r,q,p=A.b([],t.b)
for(s=A.aD(d,d.r,A.h(d).c),r=s.$ti.c;s.k();){q=s.d
if(q==null)q=r.a(q)
if(q>>>0!==q||q>=b.length)return A.a(b,q)
p.push(A.bD(a,b[q]))}s=A.F(c)
return new A.U(c,s.i("l(1)").a(new A.pI(a,b,p)),s.i("U<1>"))},
zQ(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null
if(!a7.K(0,new A.nn(a2,a5)))return B.T
s=A.tP(a2,a3,a4)
r=A.f1(a6,A.F(a6).c)
q=r.gaV(r)
r=t.v
p=A.b([],r)
o=A.b([],r)
for(r=t.S,n=A.a1(a5,0,r),m=J.t(n.a),l=n.b,n=new A.A(m,l,A.h(n).i("A<1>")),k=s==null,j=t.a;n.k();){i=n.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.J())
h=i.a
g=i.b
if(a2.j("FPDFPageObj_GetType",A.b([g],j),r)!==1)f=a1
else if(q.$1(h))f=o
else{i=a7.v(0,h)||a8.v(0,h)||A.iI(a2,a4,g)===B.ah?p:a1
f=i}if(f!=null)B.a.p(f,A.iH(a2,a4,h,g,k?a1:s.h(0,g),!0))}e=A.iN(p,A.wo(a2,a3,a4))
d=new A.nq(e)
c=A.vu(o,d.$1(new A.no(a7)))
if(k||e==null)b=a1
else{n=A.b([],t.bz)
for(m=d.$1(new A.np(a7)),l=m.length,a=0;a<m.length;m.length===l||(0,A.y)(m),++a)n.push(c.fB(m[a]))
b=n}if(b==null||B.a.v(b,a1))throw A.f(B.bO)
r=A.a0(r)
for(n=b.length,a=0;a<b.length;b.length===n||(0,A.y)(b),++a){a0=b[a]
if(a0!=null)r.C(0,a0)}return r},
Cw(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="FPDFPageObj_GetType",a=A.aU(a2,a3),a0=A.he(a2,a3),a1=A.tP(a2,a3,a)
if(a1==null)throw A.f(B.eg)
s=t.S
r=A.a0(s)
for(q=A.t2(a5),p=q.length,o=0;o<q.length;q.length===p||(0,A.y)(q),++o)r.C(0,q[o].a[1])
n=A.b([],t.v)
m=A.b([],t.cI)
q=t.b
l=A.b([],q)
k=A.b([],q)
for(q=A.a1(a0,0,s),p=J.t(q.a),j=q.b,q=new A.A(p,j,A.h(q).i("A<1>")),i=t.a;q.k();){h=q.c
h=h>=0?new A.v(j+h,p.gn()):A.q(A.J())
g=h.a
f=h.b
if(a2.j(b,A.b([f],i),s)!==1){if(r.v(0,g))continue
e=A.dK(a,A.bD(a2,f))
if(e!=null)B.a.p(a4.v(0,g)?l:k,e)}else if(r.v(0,g)||A.iI(a2,a,f)!==B.a8)if(a4.v(0,g))B.a.p(n,A.iH(a2,a,g,f,a1.h(0,f),!0))
else{h=a1.h(0,f)
B.a.p(m,h==null?B.at:h)}}a1.a3(0,new A.rM(A.f1(a0,A.F(a0).c),a2,m))
for(d=0;d<a2.j("FPDFPage_CountObjects",A.b([a3],i),s);++d){f=a2.j("FPDFPage_GetObject",A.b([a3,d],i),s)
if(a2.j(b,A.b([f],i),s)!==5)continue
c=A.dK(a,A.bD(a2,f))
if(c!=null)B.a.p(k,c)}return A.yJ(l,n,k,m)},
u6(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cJ(r,t.S).a0(0,new A.r5(b,a,c))},
w2(a,b,c){return B.a.K(c,new A.o9(a,b,b.gby()*b.gbi()))},
Cr(a,b,c){return A.aj(A.ax(a,b),new A.rF(c,b,a),t.G)},
BC(d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Pattern matching error",d0=A.x(t.S,t.G)
for(s=A.t2(d4),r=s.length,q=t.N,p=t.X,o=d2.d-d2.b,n=(d2.e&1)===0,m=d2.c-d2.a,l=0;l<s.length;s.length===r||(0,A.y)(s),++l){k=s[l].a
j=k[1]
i=k[2]
k=J.a7(j)
h=A.bD(d1,B.a.h(d3,k.gF(j)))
g=A.dK(d2,h)
if(g==null)continue
f=A.hf(d1,B.a.h(d3,k.gF(j)))
e=J.u(f)
d=e.gl(f)===6
c=c8
b=c8
a=c8
a0=c8
a1=c8
if(d){a2=e.h(f,0)
c=e.h(f,1)
b=e.h(f,2)
a=e.h(f,3)
a0=e.h(f,4)
a1=e.h(f,5)}else a2=c8
if(!d)throw A.f(A.M(c9))
a3=d2.aP(a0,a1)
a4=a3.a
a5=a3.b
if(typeof a0!=="number")return a0.O()
if(typeof a2!=="number")return A.B(a2)
if(typeof a1!=="number")return a1.O()
if(typeof c!=="number")return A.B(c)
a6=d2.aP(a0+a2,a1+c)
a7=a6.a
if(typeof b!=="number")return A.B(b)
if(typeof a!=="number")return A.B(a)
a8=d2.aP(a0+b,a1+a)
a9=a8.b
e=J.u(h)
d=e.gl(h)===4
b0=c8
b1=c8
b2=c8
if(d){b3=e.h(h,0)
b0=e.h(h,1)
b1=e.h(h,2)
b2=e.h(h,3)}else b3=c8
if(!d)throw A.f(A.M(c9))
b4=i.$1(d2.bx(b3,b0,b1,b2))
b5=b4.b
e=b5.length
d=e===4
b6=c8
b7=c8
b8=c8
if(d){if(0>=e)return A.a(b5,0)
b9=b5[0]
if(1>=e)return A.a(b5,1)
b6=b5[1]
if(2>=e)return A.a(b5,2)
b7=b5[2]
if(3>=e)return A.a(b5,3)
b8=b5[3]}else b9=c8
if(!d)throw A.f(A.M(c9))
e=g.length
d=e===4
c0=c8
c1=c8
c2=c8
if(d){if(0>=e)return A.a(g,0)
c3=g[0]
if(1>=e)return A.a(g,1)
c0=g[1]
if(2>=e)return A.a(g,2)
c1=g[2]
if(3>=e)return A.a(g,3)
c2=g[3]}else c3=c8
if(!d)throw A.f(A.M(c9))
e=n?m:o
if(typeof c3!=="number")return c3.aB()
if(typeof b9!=="number")return b9.am()
c4=!1
if(b9>c3-e){e=n?o:m
if(typeof c0!=="number")return c0.aB()
if(typeof b6!=="number")return b6.am()
if(b6>c0-e){if(typeof b7!=="number")return A.B(b7)
if(typeof c1!=="number")return A.B(c1)
e=n?m:o
if(b9+b7<c3+c1+e){if(typeof b8!=="number")return A.B(b8)
if(typeof c2!=="number")return A.B(c2)
e=n?o:m
if(b6+b8<c0+c2+e){e=b4.d
e=e>=0.1&&e<2000}else e=c4}else e=c4
c4=e}}c5=c4&&a7>a4&&a9<a5&&Math.abs(a6.b-a5)<0.01*(a7-a4)&&Math.abs(a8.a-a4)<0.01*(a5-a9)
k=k.gF(j)
e=b4.a
d=b4.x
c6=b4.y
c7=c5?b5:g
d0.m(0,k,A.ai(["ids",j,"text",e,"isRightToLeft",d,"isRightAligned",c6,"box",c7,"area",g,"baseline",b4.c,"isLevel",c5,"size",b4.d,"color",b4.e,"isBold",b4.r,"isItalic",b4.w,"family",b4.f],q,p))}return d0},
zY(a,b,c){var s,r,q=null,p=null,o=A.x5(a,b)
q=o.a
p=o.b
if(J.a8(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.tp(q,J.Y(p,c),null)
return s}catch(r){s=A.aE(r)
if(s instanceof A.c1)throw r
else if(s instanceof A.ao)return null
else throw r}},
dK(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.u(b),f=g.gl(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.f(A.M(h))
r=a.bx(s,e,d,c)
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
if(!f)throw A.f(A.M(h))
m=Math.max(A.aS(n),0)
l=Math.max(A.aS(q),0)
if(typeof n!=="number")return n.O()
if(typeof p!=="number")return A.B(p)
k=Math.min(n+p,a.gby())
if(typeof q!=="number")return q.O()
if(typeof o!=="number")return A.B(o)
j=Math.min(q+o,a.gbi())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
AL(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=A.b([],t.v)
for(s=t.S,r=A.a1(d,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.a,n=e.b;r.k();){m=r.c
m=m>=0?new A.v(p+m,q.gn()):A.q(A.J())
l=m.a
k=m.b
if(a.j("FPDFPageObj_GetType",A.b([k],o),s)===1){if(!(l>=0&&l<n.length))return A.a(n,l)
m=!n[l].r}else m=!1
if(m)if(A.iI(a,c,k)===B.ah)j.push(A.iH(a,c,l,k,f.h(0,k),!1))}return A.iN(j,A.wo(a,b,c))},
wo(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3="Pattern matching error",b4=A.b([],t.kd),b5=t.a,b6=t.S,b7=t.H,b8=t.y,b9=1e5,c0=0
for(;;){if(!(c0<c1.j("FPDFPage_CountObjects",A.b([c2],b5),b6)&&b9>0))break
A:{s=c1.j("FPDFPage_GetObject",A.b([c2,c0],b5),b6)
if(c1.j("FPDFPageObj_GetType",A.b([s],b5),b6)!==2)break A;--b9
r=A.bD(c1,s)
q=J.u(r)
p=q.gl(r)===4
o=b2
n=b2
m=b2
if(p){l=q.h(r,0)
o=q.h(r,1)
n=q.h(r,2)
m=q.h(r,3)}else l=b2
if(!p)throw A.f(A.M(b3))
if(typeof n!=="number")return n.aB()
if(typeof l!=="number")return A.B(l)
k=n-l
if(typeof m!=="number")return m.aB()
if(typeof o!=="number")return A.B(o)
j=m-o
if(Math.max(k,j)<4)break A
i=new A.pc(c3,b4)
if(k<=3){q=(l+n)/2
i.$5$isLine(q,o,q,m,!0)
break A}else if(j<=3){q=(o+m)/2
i.$5$isLine(l,q,n,q,!0)
break A}h=A.am(c1,8,new A.pd(c1,s),b8)
g=A.hf(c1,s)
q=J.u(g)
p=q.gl(g)===6
f=b2
e=b2
d=b2
c=b2
b=b2
if(p){a=q.h(g,0)
f=q.h(g,1)
e=q.h(g,2)
d=q.h(g,3)
c=q.h(g,4)
b=q.h(g,5)}else a=b2
if(!p)throw A.f(A.M(b3))
a0=Math.min(b9,c1.j("FPDFPath_CountSegments",A.b([s],b5),b6))
b9-=a0
for(a1=b2,a2=a1,a3=0;a3<a0;++a3,a1=a9,a2=a8){a4=c1.j("FPDFPath_GetPathSegment",A.b([s,a3],b5),b6)
a5=A.am(c1,8,new A.pe(c1,a4),b7)
q=J.u(a5)
p=q.gl(a5)===2
if(p){a6=q.h(a5,0)
a7=q.h(a5,1)}else{a7=b2
a6=a7}if(!p)throw A.f(A.M(b3))
if(typeof a!=="number")return a.a4()
if(typeof a6!=="number")return A.B(a6)
if(typeof e!=="number")return e.a4()
if(typeof a7!=="number")return A.B(a7)
if(typeof c!=="number")return A.B(c)
a8=a*a6+e*a7+c
if(typeof f!=="number")return f.a4()
if(typeof d!=="number")return d.a4()
if(typeof b!=="number")return A.B(b)
a9=f*a6+d*a7+b
if(a2!=null&&a1!=null&&c1.j("FPDFPathSegment_GetType",A.b([a4],b5),b6)===0){b0=Math.abs(a8-a2)
b1=Math.abs(a9-a1)
if(Math.min(b0,b1)<0.5&&Math.max(b0,b1)>=4)i.$5$isLine(a2,a1,a8,a9,h)}}}++c0}return b4},
A2(a,b,c,d){var s,r,q,p,o,n,m,l="FPDFTextObj_GetTextRenderMode",k=A.f1(c,A.F(c).c),j=A.b([],t.v)
for(s=t.S,r=A.a1(c,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.a;r.k();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.J())
m=n.b
if(a.j("FPDFPageObj_GetType",A.b([m],o),s)===1&&a.j(l,A.b([m],o),s)===7)j.push(A.iH(a,b,n.a,m,d.h(0,m),!0))}for(r=d.gaJ(),r=r.gq(r);r.k();){q=r.gn()
m=q.a
d=q.b
if(!k.v(0,m))if(B.bi.v(0,a.j(l,A.b([m],o),s))||A.nl(a,m)>>>24===0||J.hh(d,new A.nZ(b)))j.push(A.B0(m,d))}return j},
Ap(a,b){return B.bi.v(0,a.j("FPDFTextObj_GetTextRenderMode",A.b([b],t.a),t.S))||A.nl(a,b)>>>24===0},
B0(a,b){var s,r,q,p,o,n,m=J.a7(b),l=m.gF(b),k=l.c,j=l.d,i=m.gI(b).c-k,h=m.gI(b).d-j
if(i<0){i=-i
h=-h}s=A.b([],t.b)
for(m=m.gq(b);m.k();)s.push(m.gn().e)
m=t.lg
r=t.nE
q=new A.V(s,m.a(new A.oH()),r).W(0,B.r)
p=new A.V(s,m.a(new A.oI()),r).W(0,B.r)
o=new A.V(s,m.a(new A.oJ()),r).W(0,B.n)-q
n=new A.V(s,m.a(new A.oK()),r).W(0,B.n)-p
r=Math.atan2(h,i)
m=i>=Math.abs(h)?n:o
s=o>0&&n>0?A.b([q,p,o,n],t.u):null
return A.tw(r,s,0,a,!1,b,new A.dG("plain",!1,!1),m,k,j)},
iI(a,b,c){var s,r,q,p,o,n,m,l,k=null,j=a.j("FPDFTextObj_GetTextRenderMode",A.b([c],t.a),t.S)
if(j!==3)s=j===0&&A.nl(a,c)>>>24===0
else s=!0
if(s)return B.a8
if(j>3)return B.eu
r=A.hf(a,c)
s=J.u(r)
q=s.gl(r)===6
p=k
o=k
n=k
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=k
if(!q)throw A.f(A.M("Pattern matching error"))
if(!(Math.sqrt(m*m+p*p)>0&&Math.abs(A.qO(a,c))*Math.sqrt(o*o+n*n)>0.5))return B.a8
l=A.bD(a,c)
s=J.u(l)
return s.h(l,2)<=s.h(l,0)||s.h(l,3)<=s.h(l,1)||A.dK(b,l)!=null?B.ah:B.a8},
iH(b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=A.hf(b7,c0),b0=J.u(a9),b1=b0.gl(a9)===6,b2=a7,b3=a7,b4=a7,b5=a7,b6=a7
if(b1){s=b0.h(a9,0)
b2=b0.h(a9,1)
b3=b0.h(a9,2)
b4=b0.h(a9,3)
b5=b0.h(a9,4)
b6=b0.h(a9,5)}else s=a7
if(!b1)throw A.f(A.M(a8))
r=A.qO(b7,c0)
q=b8.aP(b5,b6)
p=q.a
o=q.b
if(typeof b5!=="number")return b5.O()
if(typeof s!=="number")return A.B(s)
if(typeof b6!=="number")return b6.O()
if(typeof b2!=="number")return A.B(b2)
n=b8.aP(b5+s,b6+b2)
if(typeof b3!=="number")return A.B(b3)
if(typeof b4!=="number")return A.B(b4)
m=b8.aP(b5+b3,b6+b4)
l=r<0?-1:1
k=A.bD(b7,c0)
b0=J.u(k)
b1=b0.gl(k)===4
j=a7
i=a7
h=a7
if(b1){g=b0.h(k,0)
j=b0.h(k,1)
i=b0.h(k,2)
h=b0.h(k,3)}else g=a7
if(!b1)throw A.f(A.M(a8))
b0=t.a
b1=t.S
f=b7.j("FPDFTextObj_GetFont",A.b([c0],b0),b1)
e=A.A3(b7,f)
d=n.b-o
c=n.a-p
b=Math.atan2(d*l,c*l)
a=m.b-o
a0=m.a-p
a1=Math.sqrt(a0*a0+a*a)
if(!c2)a2=A.dK(b8,k)
else{if(typeof i!=="number")return i.am()
if(typeof g!=="number")return A.B(g)
if(i>g){if(typeof h!=="number")return h.am()
if(typeof j!=="number")return A.B(j)
a2=h>j}else a2=!1
a2=a2?b8.bx(g,j,i,h):a7}a3=$.xD()
if(!a3.b.test(e))a3=c1==null?B.at:c1
else{a3=A.b([],t.k5)
a4=J.t(c1==null?B.at:c1)
while(a4.k()){a5=a4.gn()
a6=a5.a
a3.push(a6>32&&a6<256?new A.ag(0,a5.b,a5.c,a5.d,a5.e,a5.f):a5)}}return A.tw(b,a2,A.nl(b7,c0),b9,c*a-d*a0>0,a3,A.AO(b7,f,e,b7.j("FPDFTextObj_GetTextRenderMode",A.b([c0],b0),b1)===2),Math.abs(r)*a1,p,o)},
nl(a,b){return A.am(a,16,new A.nm(a,b),t.S)},
A3(a,b){var s=b===0?0:a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],t.a),t.S)
if(s<=1)return""
return A.am(a,s,new A.o_(a,b,s),t.N)},
AO(a,b,c,d){var s,r,q,p
if(b===0)return new A.dG("plain",d,!1)
s=new A.oy(a.j("FPDFFont_GetFlags",A.b([b],t.a),t.S))
r=B.h.v(c,A.ad("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe",!0,!1,!1))
q=d||s.$1(262144)||B.h.v(c,A.ad("bold|black|heavy",!0,!1,!1))
p=s.$1(64)||B.h.v(c,A.ad("italic|oblique",!0,!1,!1))
if(s.$1(1)||B.h.v(c,A.ad("mono|courier|consolas|menlo",!0,!1,!1)))s="fixed"
else{if(!r)s=s.$1(2)||B.h.v(c,A.ad("serif|times|georgia|garamond|cambria|palatino|roman|bookman",!0,!1,!1))
else s=!1
s=s?"serif":"plain"}return new A.dG(s,q,p)},
tP(a,b,c){var s,r,q,p,o,n,m,l,k=t.a,j=t.S,i=a.j("FPDFText_LoadPage",A.b([b],k),j)
if(J.E(i,0))return B.cF
s=A.x(j,t.ov)
try{n={}
r=a.j("FPDFText_CountChars",A.b([A.m(i)],k),j)
m=r
if(typeof m!=="number")return m.am()
if(m>2e5)return null
q=A.b([],t.t)
p=0
for(;;){m=p
l=r
if(typeof m!=="number")return m.ba()
if(typeof l!=="number")return A.B(l)
if(!(m<l))break
m=p
J.aV(q,a.j("FPDFText_GetUnicode",A.b([A.m(i),A.m(m)],k),j))
m=p
if(typeof m!=="number")return m.O()
p=m+1}o=q
n.a=!1
n.b=0
A.am(a,48,new A.os(n,a,i,o,c,s),t.P)
q=s
A.Ch(new A.aB(q,A.h(q).i("aB<2>")))}finally{a.j("FPDFText_ClosePage",A.b([A.m(i)],k),t.n)}return s},
pY:function pY(a,b){this.a=a
this.b=b},
rj:function rj(a,b){this.a=a
this.b=b},
qP:function qP(a,b){this.a=a
this.b=b},
pI:function pI(a,b,c){this.a=a
this.b=b
this.c=c},
pH:function pH(a,b){this.a=a
this.b=b},
nn:function nn(a,b){this.a=a
this.b=b},
nq:function nq(a){this.a=a},
no:function no(a){this.a=a},
np:function np(a){this.a=a},
rM:function rM(a,b,c){this.a=a
this.b=b
this.c=c},
r5:function r5(a,b,c){this.a=a
this.b=b
this.c=c},
o9:function o9(a,b,c){this.a=a
this.b=b
this.c=c},
rF:function rF(a,b,c){this.a=a
this.b=b
this.c=c},
rE:function rE(a,b){this.a=a
this.b=b},
rC:function rC(a,b){this.a=a
this.b=b},
rD:function rD(){},
pc:function pc(a,b){this.a=a
this.b=b},
pd:function pd(a,b){this.a=a
this.b=b},
pb:function pb(){},
pe:function pe(a,b){this.a=a
this.b=b},
nZ:function nZ(a){this.a=a},
oH:function oH(){},
oI:function oI(){},
oJ:function oJ(){},
oK:function oK(){},
fZ:function fZ(a,b){this.a=a
this.b=b},
nm:function nm(a,b){this.a=a
this.b=b},
o_:function o_(a,b,c){this.a=a
this.b=b
this.c=c},
oy:function oy(a){this.a=a},
os:function os(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ot:function ot(a,b,c){this.a=a
this.b=b
this.c=c},
wR(a,b){var s,r,q,p,o,n="ToUnicode"
A:{s=null
if(b instanceof A.w){r=b.a
s=r
break A}q=!1
if(t.f.b(b)){p=b.h(0,n)
if(p==null)o=b.u(n)
else o=!0
if(o)if(p instanceof A.w){r=p.a
q=a==="Font"}else r=s
else r=s}else r=s
if(q){s=r
break A}break A}return s},
u2(a,b){var s,r,q,p,o=A.a0(t.N)
for(s=A.a1(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
if(!b.v(0,p.a)){p=p.b.y
if(p!=null)o.p(0,p)}}return o},
wX(a,b){var s,r,q,p,o,n,m,l=A.a0(t.N)
for(s=A.a1(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
if(!b.v(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb5(),q=r.length,p=t.w,s=s.a,o=0;o<r.length;r.length===q||(0,A.y)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.jo(m,p)
n=(n==null?null:n.a)===B.K}else n=!1
if(n){n=B.a.gI(m)
l.p(0,B.h.aA(B.j.ad(A.a2(s,n.b,n.c)),1))}}return l},
Cs(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=a.a
if(new A.aB(j,A.h(j).i("aB<2>")).K(0,new A.rH()))A.Ba(j,e,c,b)
for(j=[new A.v("XObject",a.b),new A.v("Properties",a.c),new A.v("Font",a.d)],s=j.length,r=a.e,q=a.f,p=0;p<s;++p){o=j[p]
n=o.a
m=o.b
if(m.gM(m))continue
for(o=m.bw(A.Bo(n,m,n==="Font"?q:r,e,d,b)),l=A.h(o),k=new A.cp(o,o.r,l.i("cp<1>")),k.c=o.e,l=l.c;k.k();){o=k.d
b.m(0,o==null?l.a(o):o,null)}}},
Ba(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
a4===$&&A.j()
a4=a4.h(0,"Root")
if(a4 instanceof A.w)a4=a6.h(0,a4.a)
a4.toString
s=t.f
r=s.a(a4).h(0,"StructTreeRoot")
if(r instanceof A.w)r=a6.h(0,r.a)
if(!s.b(r))return
q=A.b([],t.mr)
a4=t.S
p=A.a0(a4)
o=A.a0(a4)
a4=t.i5
n=A.b([new A.dF(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.p3(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.w
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a6(k,d)
d.t()
d.t()
d.t()
d=d.V()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.t(c);d.k();){b=d.gn()
j.push(new A.dF(i.a,f,b))}B.a.C(n,j)}else if(s.b(c))if(c.u("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.w){d=d.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a6(k,d)
d.t()
d.t()
d.t()
d=d.V()}else d=a3}e.$2(j,d)}else if(c.u("K")){j=j?g.a:a3
B.a.p(q,new A.fJ(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dF(q.length-1,d,j))}}for(a4=A.aD(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.k();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.bg.K(0,a0.c.gbv()))continue
if(a1==null)throw A.f(B.ef)
if(k.u(a1)){a=k.h(0,a1)
a.toString
a=new A.a6(d,a)
a.t()
a.t()
a.t()
a=a.V()}else a=a3
a.toString
s.a(a)
a2=A.e1(m,l)
a2.C(0,a)
a2.cg(0,new A.p2())
a8.m(0,a1,a2)}},
Bo(c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=new A.pA(d4,d2),c3=t.S,c4=A.a0(c3),c5=A.b_(d3,c3),c6=A.a0(c3),c7=new A.px(new A.pB(),A.x(c3,t.dV),c9,new A.pw(c2),d0,A.x(c3,t.y),d2),c8=A.x(c3,t.X)
c3=t.K
s=A.x(c3,t.hC)
r=A.x(c3,t.gi)
q=A.a0(c3)
for(c3=d3.length,p=t.t,o=t.f,n=d2.b,m=t.G,l=d2.a,k=0;k<d3.length;d3.length===c3||(0,A.y)(d3),++k){j=d3[k]
i={}
i.a=null
h=new A.w(j)
g=0
for(;;){f=!1
if(!(h instanceof A.w&&g<100))break
e=h.a
d=e===j
if(d)c=c2.$1(e)
else{b=c8.h(0,e)
if(b==null){b=c2.$1(e)
c8.m(0,e,b)
c=b}else c=b}if(!o.b(c))break
a=c.h(0,"Resources")
b=a instanceof A.w
if(b){a0=a.a
if(c8.h(0,a0)==null)c8.m(0,a0,c2.$1(a0))}a1=b?c8.h(0,a.a):a
if(m.b(a1)){c5.p(0,e)
if(b)c6.p(0,a.a)
f=b||!d
i.a=a1
break}h=c.h(0,"Parent");++g}d=i.a
if(d==null)continue
a2=d.h(0,c9)
if(a2 instanceof A.w)c6.p(0,a2.a)
i.b=null
d=i.a
if(f){b=s.h(0,d)
if(b==null){b=c7.$1(i.a)
s.m(0,d,b)
a3=b}else a3=b}else a3=c7.$1(d)
a4=i.b=a3.b
a5=a3.a
if(a4.gM(a4))continue
if(n.u(j)){d=n.h(0,j)
d.toString
d=new A.a6(l,d)
d.t()
d.t()
d.t()
d=d.V()}else d=null
d.toString
a6=A.cy(o.a(d).h(0,"Contents"))
a7=d1.h(0,j)
if(a7==null)if(a5)a7=null
else{d=i.a
d=new A.v(a6,f?d:A.cy(d))
b=r.h(0,d)
if(b==null){b=new A.pC(i,d2,j,c9).$0()
r.m(0,d,b)
d=b}else d=b
a7=d}if(!q.p(0,new A.v(i.b,a7)))continue
d=A.b([],p)
for(b=i.b.gaJ(),b=b.gq(b),a0=!a5;b.k();){a8=b.gn()
a9=a8.a
e=a8.b
if(!a0||a7.v(0,a9))d.push(e)}c4.C(0,d)}for(c3=new A.a_(n,n.r,n.e,A.h(n).i("a_<1>")),p=t.j,n=c9==="Font",m=t.N,l=t.aA;c3.k();){d=c3.d
b0=A.b([new A.v(c2.$1(d),B.f)],l)
while(b=b0.length,b!==0){if(0>=b)return A.a(b0,-1)
b1=b0.pop()
b2=b1.a
b3=b1.b
if(n){b=J.u(b3)
b4=b.gl(b3)>1&&J.E(b.gI(b3),"ToUnicode")}else b4=!1
if(b4){b=J.u(b3)
b5=b.ah(b3,0,b.gl(b3)-1)}else b5=b3
if(o.b(b2)){b=A.b([],l)
for(a0=b2.gaJ(),a0=a0.gq(a0);a0.k();){a8=a0.gn()
b6=a8.a
b2=a8.b
a8=A.r(b3,m)
a8.push(A.N(b6))
b.push(new A.v(b2,a8))}B.a.C(b0,b)}else if(p.b(b2)){b=A.b([],l)
for(a0=J.t(b2);a0.k();){b7=a0.gn()
a8=A.r(b3,m)
a8.push("")
b.push(new A.v(b7,a8))}B.a.C(b0,b)}else if(b2 instanceof A.w){b8=c5.v(0,d)
b9=c6.v(0,d)
b=b2.a
if(d0.v(0,b)){if(b8){a0=J.u(b5)
a0=a0.gl(b5)===3&&a0.h(b5,0)==="Resources"&&a0.h(b5,1)===c9}else a0=!1
c0=!0
if(!a0)if(b9){a0=J.u(b5)
if(a0.gl(b5)!==1)a0=a0.gl(b5)===2&&a0.h(b5,0)===c9
else a0=c0
c0=a0}else c0=!1
if(!c0)c4.p(0,b)}else if(c6.v(0,b)){b=!1
if(b8){a0=J.u(b5)
if(a0.h(b5,0)==="Resources")if(a0.gl(b5)!==1)b=a0.gl(b5)===2&&a0.h(b5,1)===c9
else b=!0}if(!b)if(b9){b=J.u(b5)
b=b.gl(b5)===1&&b.h(b5,0)===c9
c1=b}else c1=!1
else c1=!0
if(!c1)return d0}}}}return c4},
wL(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.w)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gaQ()
s=s.aN(s,a.gj_(),t.X).K(0,new A.qT())
break A}s=!1
break A}return s},
jv:function jv(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
rH:function rH(){},
p3:function p3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p2:function p2(){},
pA:function pA(a,b){this.a=a
this.b=b},
pw:function pw(a){this.a=a},
pB:function pB(){},
px:function px(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
py:function py(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pz:function pz(a,b){this.a=a
this.b=b},
pC:function pC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qT:function qT(){},
tw(a,b,c,d,e,f,g,h,i,j){return new A.R(d,i,j,a,e,h,b,f,c,g)},
vp(a){var s,r,q
t.T.a(a)
s=a.e
r=s.length
if(2>=r)return A.a(s,2)
q=!1
if(s[2]>0){if(3>=r)return A.a(s,3)
if(s[3]>0){s=a.a
s=s!==32&&s!==160}else s=q}else s=q
return s},
iO(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(!r)throw A.f(A.M("Pattern matching error"))
s=b.$2(n,q)
if(typeof n!=="number")return n.O()
if(typeof p!=="number")return A.B(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.O()
if(typeof o!=="number")return A.B(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.v(B.a.W(k,B.r),B.a.W(k,B.n))},
iN(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=A.Bx(a2),a=A.b([],t.c),a0=t.v,a1=A.b([],a0)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.y)(b),++r){q=b[r]
if(!q.gbR()&&!q.gfJ())a1.push(q)}s=t.B
p=t.S
o=A.x(s,p)
for(B.a.a5(a1,new A.r7()),s=A.a1(a1,0,s),n=J.t(s.a),m=s.b,s=new A.A(n,m,A.h(s).i("A<1>"));s.k();){l=s.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.J())
o.m(0,l.b,l.a)}k=new A.rd()
B.a.a5(a1,new A.r8(k))
j=A.b([],t.cU)
i=new A.m2(a3,A.x(p,t.fL))
for(h=0;h<a1.length;h=g){g=h+1
for(;;){s=a1.length
n=!1
if(g<s){if(!(g>=0))return A.a(a1,g)
s=k.$1(a1[g])
if(!(h>=0&&h<a1.length))return A.a(a1,h)
if(J.E(s,k.$1(a1[h]))){s=a1.length
if(!(g<s))return A.a(a1,g)
m=a1[g]
if(!(h<s))return A.a(a1,h)
if(m.e===a1[h].e){s=m.gan()
if(!(h<a1.length))return A.a(a1,h)
n=a1[h].gan()
if(!(h<a1.length))return A.a(a1,h)
if(a1[h].gfL()){if(!(g<a1.length))return A.a(a1,g)
m=a1[g].gfL()}else m=!1
m=m?0.3:0.15
l=a1.length
if(!(h<l))return A.a(a1,h)
f=a1[h]
if(!(g<l))return A.a(a1,g)
f=s-n<m*Math.min(f.f,a1[g].f)
s=f}else s=n}else s=n}else s=n
if(!s)break;++g}s=B.a.ah(a1,h,g)
B.a.a5(s,new A.r9())
B.a.p(j,A.zd(s,o))}for(a1=A.cJ(j.length,p),a1=a1.gq(a1);a1.k();)B.a.C(a,A.AG(j,a1.gn(),i))
if(a.length>5000)return null
e=A.b([],a0)
d=A.yY(a)
for(a0=b.length,r=0;r<b.length;b.length===a0||(0,A.y)(b),++r){q=b[r]
if(!q.gbR()&&!q.gfJ())continue
c=d.jr(q)
if(c!=null)J.aV(c,q)
else if(!q.gbR()&&q.r!=null)B.a.p(e,q)}B.a.C(a,A.AH(e))
if(a.length>5000||B.a.K(a,new A.ra()))return null
a0=A.b([],t.D)
for(a1=a.length,r=0;r<a.length;a.length===a1||(0,A.y)(a),++r){c=a[r]
J.uw(c,new A.rb())
a0.push(new A.b6(c))}B.a.a5(a0,new A.rc())
return a0},
Bx(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=A.x(t.S,t.H)
for(s=t.B,r=A.a1(a8,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.u;r.k();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.J())
m=n.a
l=n.b
if(J.hj(l.w)||l.r==null)continue
for(n=[m-1,m+1],k=n.length,j=l.gc9(),i=null,h=0,g=0;g<k;++g){f=n[g]
e=!0
if(f>=0){d=a8.length
if(f<d){if(!(f>=0&&f<d))return A.a(a8,f)
e=!a8[f].gji()}}if(e)continue
if(!(f>=0&&f<a8.length))return A.a(a8,f)
c=A.iO(a8[f].r,j)
b=c.a
a=c.b
e=l.gaE()
a0=Math.min(a,e.b)-Math.max(b,e.a)
if(a0>h){h=a0
i=f}}if(i!=null){n=a7.h(0,i)
if(n==null){if(i>>>0!==i||i>=a8.length)return A.a(a8,i)
n=a8[i].r
n.toString}k=l.r
k.toString
j=n.length
if(0>=j)return A.a(n,0)
e=n[0]
d=k.length
if(0>=d)return A.a(k,0)
a1=k[0]
a2=Math.min(e,a1)
if(1>=j)return A.a(n,1)
a3=n[1]
if(1>=d)return A.a(k,1)
a4=k[1]
a5=Math.min(a3,a4)
if(2>=j)return A.a(n,2)
a6=n[2]
if(2>=d)return A.a(k,2)
a1=Math.max(e+a6,a1+k[2])
if(3>=j)return A.a(n,3)
n=n[3]
if(3>=d)return A.a(k,3)
a7.m(0,i,A.b([a2,a5,a1-a2,Math.max(a3+n,a4+k[3])-a5],o))}}if(a7.a===0)s=a8
else{r=A.b([],t.v)
for(s=A.a1(a8,0,s),q=J.t(s.a),p=s.b,s=new A.A(q,p,A.h(s).i("A<1>"));s.k();){o=s.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.J())
m=o.a
l=o.b
if(a7.u(m)){o=a7.h(0,m)
o.toString
o=l.iX(o)}else o=l
r.push(o)}s=r}return s},
zd(a,b){var s=t.gp,r=t.B
r=new A.fX(a,A.b([],s),A.b([],s),A.x(r,t.g),A.b([],t.u),A.x(r,t.S))
r.hf(a,b)
return r},
vC(a,b,c){var s=a.a,r=b.a,q=c*0.2
return Math.abs(s[5]-r[5])>q||Math.abs(s[0]-r[0])>q},
ze(a){var s=new A.lI(a)
return s.$1(A.Ck())&&!s.$1(A.x1())&&!s.$1(A.uc())},
AG(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=t.ho
q=A.b([],r)
p=A.b([],r)
for(r=s.a,o=r.length,n=t.v,m=t.o1,l=p.$flags|0,k=t.dL,j=t.cL,i=0;i<r.length;r.length===o||(0,A.y)(r),++i){h=r[i]
g=m.a(new A.op(h))
l&1&&A.k(p,16)
B.a.f1(p,g,!0)
f=A.uK(new A.U(p,m.a(new A.oq(h)),k),j)
if(f!=null&&!A.Ay(a,b,f,h,c)){B.a.p(f.b,h)
f.c=Math.max(f.c,h.gbj())}else{B.a.af(p,f)
B.a.p(q,new A.cq(s,A.b([h],n),h.gbj()))
B.a.p(p,B.a.gI(q))}}r=A.b([],t.c)
for(o=q.length,i=0;i<q.length;q.length===o||(0,A.y)(q),++i)B.a.C(r,A.Bl(s,q[i].b))
return r},
Ay(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(!(a0>=0&&a0<a.length))return A.a(a,a0)
s=a[a0]
r=B.a.gI(a1.b)
q=Math.max(r.f,a2.f)
p=s.cW(r,a2,a1.c)
if(a3.jg(a2,a1.c,p>=0.45))return!0
if(A.Ao(a,a0,a1.c,a2))return!0
o=p>=0.35
if(o){n=s.w
m=n.h(0,r)
m.toString
n=n.h(0,a2)
n.toString
l=p>=0.6?0:5
if(Math.abs(m-n)>l)return!0
if(p<0.6&&s.jj(p))return!1}k=s.f.h(0,a2)
if(k==null)return!1
for(n=q*12,m=a2.d,j=0,i=0,h=0,g=0;g<2;++g){f=B.b3[g]
e=a0+f
for(;;){if(!(e>=0&&e<a.length&&Math.abs(e-a0)<=3))break
if(!(e>=0&&e<a.length))return A.a(a,e)
d=a[e]
l=d.a
if(Math.abs(B.a.gF(l).d-m)>0.02)break
if(Math.abs(B.a.gF(l).gan()-a2.gan())>n)break
c=d.j7(k,q)
b=d.j5(k,q)
if(c)++j
if(b)++i
if(c||b)++h
if(o)l=j===2||i===2
else l=h===3
if(l)return!0
e+=f}}return!1},
Ao(a,b,c,d){var s,r,q,p,o,n,m,l=d.f,k=l*0.1
for(s=c-k,l*=0.6,r=d.d,q=0;q<2;++q){p=B.b3[q]
o=b+p
for(;;){if(!(o>=0&&o<a.length&&Math.abs(o-b)<=20))break
if(!(o>=0&&o<a.length))return A.a(a,o)
n=a[o]
m=n.a
if(Math.abs(B.a.gF(m).d-r)>0.02)break
if(Math.abs(B.a.gF(m).gan()-d.gan())>l)break
if(n.j4(s,d.gb0()+k))return!0
o+=p}}return!1},
Bl(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b([],t.u),a1=B.a.gF(a3).gbj()
for(s=A.a1(a3,0,t.B).au(0,1),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
o=p.b
p=p.a-1
if(!(p>=0&&p<a3.length))return A.a(a3,p)
B.a.p(a0,a2.cW(a3[p],o,a1))
a1=Math.max(a1,o.gbj())}if(B.a.a0(a0,new A.ps()))return A.b([a3],t.c)
n=new A.pq()
m=n.$1(a0)
s=A.F(a3)
l=n.$1(new A.bk(a3,s.i("e<d>(1)").a(a2.gjy()),s.i("bk<1,d>")))
k=new A.pt()
s=t.v
j=A.b([A.b([B.a.gF(a3)],s)],t.c)
for(r=A.a1(a0,0,t.i),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),i=J.u(m),h=J.u(l);r.k();){g=r.c
g=g>=0?new A.v(p+g,q.gn()):A.q(A.J())
f=g.b
e=i.gl(m)+h.gl(l)-1
d=f*0.7
c=k.$2(l,d)
d=k.$2(m,d)
if(typeof d!=="number")return d.O()
b=d+c-1
if(!(e>=2&&i.gF(m)>f*0.9&&i.gI(m)<f*1.1&&h.gl(l)===0))a=(b>=3||c>0)&&b*3>=e*2
else a=!0
d=f<0.6||a
g=g.a+1
if(d){d=B.a.gI(j)
if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(d,a3[g])}else{if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(j,A.b([a3[g]],s))}}return j},
cw(a,b,c){var s,r,q=a.length
for(s=0;s<q;){r=B.b.a6(s+q,2)
if(!(r<a.length))return A.a(a,r)
if(b.$1(a[r]))s=r+1
else q=r}return s},
yY(a){var s,r,q,p,o,n,m,l=A.b([],t.iP)
for(s=a.length,r=t.i,q=0;q<a.length;a.length===s||(0,A.y)(a),++q){p=a[q]
o=J.a7(p)
n=o.gF(p)
m=o.aN(p,new A.ld(),r).W(0,B.r)
l.push(new A.fR([o.aN(p,new A.le(),r).W(0,B.n),n,p,m]))}B.a.a5(l,new A.lf())
return new A.lc(l,B.a.bH(a,0,new A.lg(),r))},
AH(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.c)
for(s=a.length,r=t.v,q=t.hI,p=0;p<a.length;a.length===s||(0,A.y)(a),++p){o=a[p]
n=A.jo(i,q)
m=!1
if(n!=null){l=J.a7(n)
if(Math.abs(l.gI(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gI(n).gan()-o.gan())<0.15*k){j=o.gaE()
k=Math.max(j.a,l.gI(n).gaE().a)-Math.min(j.b,l.gI(n).gaE().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.aV(n,o)
else B.a.p(i,A.b([o],r))}return i},
b8(a){var s
A.m(a)
s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
iE(a){var s
A.m(a)
s=!0
if(!(a>=1424&&a<=2303&&!A.tN(a)))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
tN(a){var s=!0
if(!(a>=48&&a<=57))if(!(a>=1632&&a<=1641))s=a>=1776&&a<=1785
return s},
iF(a){var s
A.m(a)
s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.b8(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
w4(a){A.m(a)
return a>=1568&&a<=1749&&!A.b8(a)&&!A.tN(a)},
Au(a){var s
A.m(a)
if(!(a>=1569&&a<=1573))s=a>=1583&&a<=1586||B.dV.v(0,a)
else s=!0
return s},
vB(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.iO(o,b.gc9())
s.toString
break A}s=a.c
r=a.d
r=new A.v(b.bh(s,r),b.bh(s,r))
s=r
break A}return s},
ni(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
w8(a){var s
A.m(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
CG(a){var s,r,q,p,o,n,m,l,k,j=A.wl(a),i=j.c,h=j.b
if(!j.a)return new A.v("",h)
s=new A.rQ()
r=A.F(i)
q=r.i("U<1>")
r=A.r(new A.U(i,r.i("l(1)").a(new A.rP(s)),q),q.i("e.E"))
p=A.Bj(r,a)
o=new A.ba("")
for(r=i.length,n=!1,m=0,l=0;l<i.length;i.length===r||(0,A.y)(i),++l){k=i[l]
n=n||k.x||s.$1(k)
if(s.$1(k))continue
if(m>0){q=p.h(0,m)
if(q==null)q=n?1:0
q=B.h.a4(" ",q)
o.a+=q}q=A.bL(k.y,0,null)
o.a+=q;++m
n=!1}return new A.v(B.h.ci(o.B(0)),h)},
Bj(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
if(a7.length===0)return B.b7
s=a8.a
r=t.i
q=J.a7(s)
p=q.aN(s,new A.pn(),r).W(0,B.n)
o=t.cb
n=A.r(A.a1(a7,0,t.x),o)
B.a.a5(n,new A.po())
m=A.b([0],t.u)
l=B.a.gF(n).b.c
for(k=A.aK(n,1,null,A.F(n).c),j=k.$ti,k=new A.at(k,k.gl(0),j.i("at<Z.E>")),j=j.i("Z.E");k.k();){i=k.d
h=(i==null?j.a(i):i).b
B.a.p(m,(h.b-l)/p)
l=Math.max(l,h.c)}if(!B.a.K(m,new A.pp()))return B.b7
k=a7.length
j=t.S
g=A.bX(k,0,!1,j)
for(o=A.a1(n,0,o),n=J.t(o.a),i=o.b,o=new A.A(n,i,A.h(o).i("A<1>"));o.k();){f=o.c
f=f>=0?new A.v(i+f,n.gn()):A.q(A.J())
B.a.m(g,f.b.a,f.a)}o=a7.length+1
e=A.bX(o,0,!1,j)
n=a7.length+1
d=A.bX(n,0,!1,j)
for(c=1;c<a7.length;++c){i=c-1
if(!(i<k))return A.a(g,i)
i=g[i]
if(!(c<k))return A.a(g,c)
f=g[c]
b=Math.min(i,f)+1
a=Math.max(i,f)+1
if(b>>>0!==b||b>=o)return A.a(e,b)
B.a.m(e,b,e[b]+1)
if(a>>>0!==a||a>=o)return A.a(e,a)
B.a.m(e,a,e[a]-1)
if(b>>>0!==b||b>=n)return A.a(d,b)
B.a.m(d,b,d[b]+c)
if(a>>>0!==a||a>=n)return A.a(d,a)
B.a.m(d,a,d[a]-c)}a0=q.gF(s).y.a==="fixed"?0.6:0.25
a1=A.x(j,j)
for(s=A.a1(m,0,r),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),a2=0,a3=0,a4=0;s.k();){k=s.c
k=k>=0?new A.v(q+k,r.gn()):A.q(A.J())
a5=k.a
a6=k.b
if(!(a5>=0&&a5<o))return A.a(e,a5)
a2+=e[a5]
if(!(a5<n))return A.a(d,a5)
a3+=d[a5]
if(a6>1.3&&a2===1&&a4<=1e4){k=B.c.ar(Math.min(1000,a6/a0))
a1.m(0,a3,k)
a4+=k}}return a1},
wS(a){var s=A.wl(a).c,r=A.F(s)
return new A.V(s,r.i("+box,ids,isAfterGap,text(i<d>,i<c>,l,n)(1)").a(new A.rf()),r.i("V<1,+box,ids,isAfterGap,text(i<d>,i<c>,l,n)>"))},
wl(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=A.r(a5,t.B)
B.a.a5(a6,new A.oW())
s=t.t
r=A.b([],s)
for(q=a6.length,p=0;p<a6.length;a6.length===q||(0,A.y)(a6),++p)for(o=J.t(a6[p].w);o.k();)r.push(o.gn().a)
q=t.gw
o=t.fT
n=new A.U(r,q.a(A.x1()),o).gl(0)
m=new A.U(r,q.a(A.uc()),o).gl(0)
l=m>n
o=t.jN
k=A.b([],o)
for(r=a6.length,q=m>0,p=0;p<a6.length;a6.length===r||(0,A.y)(a6),++p){j=a6[p]
for(i=J.t(j.w),h=j.a,g=null,f=null;i.k();){e=i.gn()
d=!1
if(q)if(g!=null)if(e.a===32){d=e.e
if(2>=d.length)return A.a(d,2)
d=d[2]===0}if(d){f=B.a.gI(k)
continue}c=!1
if(g!=null)if(f==null){if(g.c===e.c)if(g.d===e.d)d=g.b===e.b-1||A.b8(g.a)||A.b8(e.a)
else d=c
else d=c
c=d}if(c)B.a.gI(k).jk(0,e,j)
else{b=A.vB(e,j)
d=A.b([h],s)
a=e.b
a=new A.af(e,b.a,b.b,d,a,a,e.f,A.b([A.ni(e.a)],s))
a.w=f
B.a.p(k,a)}g=e
f=null}}for(a6=k.length,p=0;p<k.length;k.length===a6||(0,A.y)(k),++p)k[p].jt()
a6=A.b([],o)
for(s=k.length,p=0;r=k.length,p<r;k.length===s||(0,A.y)(k),++p){a0=k[p]
if(B.a.a0(a0.y,A.Cl()))a6.push(a0)}a1=r!==0&&!J.bu(a5,new A.oX())
s=A.b([],t.u)
for(r=J.a7(a5),q=r.gq(a5);q.k();){o=q.gn()
if(o.gbR()&&J.hi(o.w))s.push(o.gaE().a)}B.a.aY(s)
a2=r.aN(a5,new A.oY(),t.i).W(0,B.n)
if(m===0){for(a3=1;a3<a6.length;++a3){a5=a6[a3]
a5.x=A.w1(a6[a3-1],a5,a2,!1)}a4=a6}else a4=A.Af(a6,s,a2,l)
return new A.fL(a1,l,a4)},
w1(a,b,c,d){var s,r,q,p
if(a.gbA()||b.gbA())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.e<b.e?new A.v(a,b):new A.v(b,a)
q=r.b
if(q.e!==r.a.f+1)return s>c*0.25
if(B.a.K(A.b([a,b],t.jN),new A.o6())&&d)return s>c*0.2
if(q.r)p=s>c*(d?0.1:0.05)
else p=!1
return p},
CJ(a,b){var s,r,q,p,o,n,m,l,k,j,i
for(s=A.F(a),r=s.c,s=s.i("bM<1>"),q=0;q<a.length;q=p+1){p=B.a.jb(a,new A.rS(),q)
if(p<0)p=a.length
A.bq(q,p,a.length)
o=new A.bM(a,q,p,s)
o.d9(a,q,p,r)
if(!o.K(0,A.uc()))continue
for(o=p-1,n=q,m=null;n<p;++n){if(!(n>=0&&n<a.length))return A.a(a,n)
l=a[n]
if(A.iE(l))m=!0
if(A.iF(l))m=!1
k=B.a.aM(B.v,l)
if(k<0)j=l
else{l=(k^1)>>>0
if(!(l<12))return A.a(B.v,l)
l=B.v[l]
j=l}k=B.a.aM(B.aq,j)
if(!(k<0)){l=(k^1)>>>0
if(!(l<6))return A.a(B.aq,l)
j=B.aq[l]}if(!(n<a.length))return A.a(a,n)
if(j===a[n])continue
if(m==null){l=b.$1(B.a.jm(a,new A.rT(),o))
i=b.$1(n)
if(typeof l!=="number")return l.ba()
if(typeof i!=="number")return A.B(i)
m=l<i}if(m)B.a.m(a,n,j)}}},
Ch(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],t.c7),f=new A.rm()
for(s=a.a,s=new A.aw(s,s.r,s.e,a.$ti.i("aw<1>")),r=t.t,q=0;s.k();){p=s.d
for(o=J.u(p),n=0;n<o.gl(p);n=k){m=o.h(p,n)
l=n+1
k=l
for(;;){if(!(k<o.gl(p)&&A.Ac(m,o.h(p,k))))break;++k}if(k===l)continue
j=A.b([],r)
for(i=o.bJ(p,n,k),i=i.gq(i);i.k();)j.push(i.gn().a)
if(!B.a.K(j,A.Cj()))continue
h=A.AE(j)
j=h==null
if(j)B.a.p(g,new A.cs(p,n,k))
if(!j)q+=h?1:-1
if(h===!0)f.$1(new A.cs(p,n,k))}}if(q>0)B.a.a3(g,f)},
Ac(a,b){var s,r,q,p,o=!1
if(a.c===b.c)if(a.d===b.d){o=A.b([],t.e)
for(s=a.e,r=b.e,q=0;q<4;++q){if(!(q<s.length))return A.a(s,q)
p=s[q]
if(!(q<r.length))return A.a(r,q)
o.push(p===r[q])}o=B.a.a0(o,new A.o8())}return o},
AE(a){var s,r,q,p,o,n
if(A.b8(B.a.gF(a))!==A.b8(B.a.gI(a)))return A.b8(B.a.gF(a))
s=A.b([],t.t)
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.y)(a),++q){p=a[q]
if(!A.b8(p))s.push(p)}if(s.length>2&&B.a.gF(s)===1607)return!0
if(s.length>2&&B.a.gI(s)===1607)return!1
r=t.S
o=A.aK(s,0,A.ha(s.length-1,"count",r),r).K(0,A.x2())
n=!A.aK(s,1,null,r).K(0,A.x2())
return!o===n?null:n},
CK(a){return A.AZ(B.v,A.m(a))},
AZ(a,b){var s,r=B.a.aM(a,b)
if(r<0)s=b
else{s=(r^1)>>>0
if(!(s<a.length))return A.a(a,s)
s=a[s]}return s},
zG(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.ac((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.e-b.e},
AW(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.cw(a,new A.oC(b),t.x),i=j-1,h=a.length,g=c/2,f=null,e=1/0,d=1/0
for(;;){s=i>=0
if(!(s||j<h))break
if(j!==h)if(s){if(!(i<h))return A.a(a,i)
s=a[i]
r=s.b
s=s.c
if(!(j<h))return A.a(a,j)
q=a[j]
q=b-(r+s)/2<=(q.b+q.c)/2-b
p=q}else p=!1
else p=!0
if(p){o=i-1
s=i
i=o}else{n=j+1
s=j
j=n}if(!(s>=0&&s<h))return A.a(a,s)
m=a[s]
s=m.b
r=m.c
l=Math.abs((s+r)/2-b)
q=f!=null
if(q&&l-g>e)break
k=Math.max(0,Math.max(s-b,b-r))
s=!0
if(q)if(!(k<e))s=k===e&&l<d
if(s){d=l
e=k
f=m}}f.toString
return f},
Af(b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=t.jN,b1=A.b([],b0),b2=A.b([],b0)
for(s=b3.length,r=0;r<b3.length;b3.length===s||(0,A.y)(b3),++r){q=b3[r]
B.a.p(A.b8(q.a.a)?b2:b1,q)}s=t.ar
p=A.r(new A.U(b1,t.gx.a(new A.oc()),s),s.i("e.E"))
B.a.a5(p,A.x0())
if(p.length===0)return b3
s=A.F(p)
o=new A.V(p,s.i("d(1)").a(new A.od()),s.i("V<1,d>")).W(0,B.n)
B.a.a5(b2,new A.oe())
for(s=b2.length,r=0;r<b2.length;b2.length===s||(0,A.y)(b2),++r){n=b2[r]
m=A.AW(p,(n.b+n.c)/2,o)
B.a.C(m.y,n.y)
B.a.C(m.d,n.d)}B.a.a5(b1,A.x0())
s=A.b([],t.oa)
for(l=b1.length,r=0;r<b1.length;b1.length===l||(0,A.y)(b1),++r){k=b1[r].a.a
if(A.iE(k))k=!0
else{j=!0
if(!A.iF(k))if(!(k>=48&&k<=57))if(!(k>=1632&&k<=1641))k=k>=1776&&k<=1785
else k=j
else k=j
else k=j
k=k?!1:null}s.push(k)}i=new A.ok(b4,b5,b4.length!==0||B.a.K(b1,new A.of()))
h=new A.ob(b1,i,s)
l=t.t
k=A.b([],l)
for(j=A.a1(b1,0,t.x),g=J.t(j.a),f=j.b,j=new A.A(g,f,A.h(j).i("A<1>"));j.k();){e=j.c
e=e>=0?new A.v(f+e,g.gn()):A.q(A.J())
if(B.a.v(B.v,B.a.gF(e.b.y)))k.push(e.a)}d=new A.on(b1)
if(!b6){c=k
b=b6}else{j=A.b([],l)
for(g=k.length,r=0;r<k.length;k.length===g||(0,A.y)(k),++r){a=k[r]
if(B.a.K(A.b([-1,1],l),new A.og(h,a,s)))j.push(a)}c=j
b=!0}if(B.a.a0(c,new A.om(d,b6,h))&&B.a.K(c,d)&&!B.a.a0(c,d))for(l=k.length,j=!b,r=0;r<k.length;k.length===l||(0,A.y)(k),++r){a=k[r]
if(!(a>=0&&a<b1.length))return A.a(b1,a)
n=B.a.gF(b1[a].y)
if(j)g=n!==60&&n!==62
else g=!0
if(g){if(!(a<b1.length))return A.a(b1,a)
g=b1[a]
q=B.a.aM(B.v,n)
if(q<0)f=n
else{f=(q^1)>>>0
if(!(f<12))return A.a(B.v,f)
f=B.v[f]}B.a.sF(g.y,f)}}if(b){a0=A.x(t.S,t.y)
for(l=k.length,r=0;r<k.length;k.length===l||(0,A.y)(k),++r){a=k[r]
if(J.E(h.$2(a,1),2)){j=a+1
if(!(j>=0&&j<s.length))return A.a(s,j)
j=s[j]
j.toString
a1=!j}else a1=!1
if(J.E(h.$2(a,-1),2)){j=a-1
if(!(j>=0&&j<s.length))return A.a(s,j)
j=s[j]
j.toString
a2=!j}else a2=!1
if(a1||a2)a0.m(0,a,!(d.$1(a)?a1:a2))}a0.a3(0,new A.oh(s))}l=b1.length
a3=A.bX(l,!1,!1,t.y)
a=0
for(;;){k=s.length
if(!(a<k&&b))break
a4=a
for(;;){if(a4<k){if(!(a4>=0))return A.a(s,a4)
j=s[a4]!==!0}else j=!1
if(!j)break;++a4}if(!B.a.K(B.a.ah(b1,a,a4),new A.oi()))B.a.aC(a3,a,a4,!0)
a=a4+1}for(a=0;k=s.length,a<k;++a){if(!(a>=0))return A.a(s,a)
if(s[a]!=null)continue
a4=a
for(;;){j=a4<k
if(!(j&&s[a4]==null))break;++a4}a5=a>0?s[a-1]:b
a6=j?s[a4]:b
if(!(a<l))return A.a(a3,a)
a7=a3[a]&&B.a.K(B.a.ah(b1,a,a4),new A.oj())
B.a.aC(s,a,a4,a5==a6&&!a7?a5:b)
a=a4-1}a8=A.b([],t.iX)
for(a=0;a<b1.length;++a){if(!(a<s.length))return A.a(s,a)
k=s[a]
k.toString
a9=a>0&&i.$2(b1[a-1],b1[a])
if(a!==0){j=s.length
if(!(a<j))return A.a(s,a)
g=s[a]
f=a-1
if(!(f>=0&&f<j))return A.a(s,f)
if(g==s[f]){j=!1
if(a9)if(!k){if(!(a<l))return A.a(a3,a)
j=a3[a]}}else j=!0}else j=!0
if(j){if(!(a<b1.length))return A.a(b1,a)
B.a.p(a8,new A.fI(a9,A.b([b1[a]],b0)))}else{j=b1.length
if(k){g=a-1
if(!(g>=0&&g<j))return A.a(b1,g)
g=b1[g]
j=g}else{if(!(a<j))return A.a(b1,a)
j=b1[a]}j.x=a9
if(k){k=B.a.gI(a8)
if(!(a<b1.length))return A.a(b1,a)
B.a.dZ(k.b,0,b1[a])}else{k=B.a.gI(a8)
if(!(a<b1.length))return A.a(b1,a)
B.a.p(k.b,b1[a])}}}for(a=1;a<a8.length;++a){s=B.a.gF(a8[b?a-1:a].b)
if(!(a<a8.length))return A.a(a8,a)
s.x=a8[a].a}b0=A.b([],b0)
s=J.t(b?new A.aQ(a8,t.l_):a8)
while(s.k())B.a.C(b0,s.gn().b)
return b0},
ag:function ag(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
R:function R(a,b,c,d,e,f,g,h,i,j){var _=this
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
_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=$},
kc:function kc(a){this.a=a},
ka:function ka(){},
kb:function kb(a){this.a=a},
kd:function kd(){},
ki:function ki(){},
ke:function ke(){},
kf:function kf(){},
kg:function kg(a){this.a=a},
kh:function kh(){},
b6:function b6(a){this.a=a},
k2:function k2(a){this.a=a},
k3:function k3(a){this.a=a},
k4:function k4(){},
k5:function k5(){},
k6:function k6(){},
k7:function k7(){},
k8:function k8(){},
k9:function k9(){},
r7:function r7(){},
rd:function rd(){},
r8:function r8(a){this.a=a},
r9:function r9(){},
ra:function ra(){},
r6:function r6(){},
rb:function rb(){},
rc:function rc(){},
fX:function fX(a,b,c,d,e,f){var _=this
_.a=a
_.c=_.b=$
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f},
lL:function lL(){},
lM:function lM(){},
lN:function lN(){},
lO:function lO(){},
lP:function lP(){},
lQ:function lQ(a){this.a=a},
lX:function lX(a,b){this.a=a
this.b=b},
lY:function lY(a,b){this.a=a
this.b=b},
lZ:function lZ(a,b,c){this.a=a
this.b=b
this.c=c},
lU:function lU(a,b){this.a=a
this.b=b},
lV:function lV(a,b){this.a=a
this.b=b},
lW:function lW(a,b){this.a=a
this.b=b},
lI:function lI(a){this.a=a},
lK:function lK(a){this.a=a},
lJ:function lJ(a){this.a=a},
lR:function lR(a){this.a=a},
lS:function lS(a){this.a=a},
lT:function lT(a){this.a=a},
m_:function m_(a){this.a=a},
m0:function m0(a){this.a=a},
m1:function m1(a,b){this.a=a
this.b=b},
op:function op(a){this.a=a},
oq:function oq(a){this.a=a},
ps:function ps(){},
pq:function pq(){},
pr:function pr(){},
pt:function pt(){},
pu:function pu(a){this.a=a},
cq:function cq(a,b,c){this.a=a
this.b=b
this.c=c},
m2:function m2(a,b){this.a=a
this.b=b
this.c=0},
m3:function m3(){},
m4:function m4(a){this.a=a},
lc:function lc(a,b){this.a=a
this.b=b},
ld:function ld(){},
le:function le(){},
lf:function lf(){},
lg:function lg(){},
lh:function lh(a,b,c){this.a=a
this.b=b
this.c=c},
af:function af(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=null
_.x=!1
_.y=h
_.z=null},
lz:function lz(){},
lA:function lA(a){this.a=a},
lB:function lB(a){this.a=a},
lC:function lC(){},
rQ:function rQ(){},
rR:function rR(){},
rP:function rP(a){this.a=a},
pn:function pn(){},
po:function po(){},
pp:function pp(){},
rf:function rf(){},
oW:function oW(){},
oX:function oX(){},
oY:function oY(){},
o6:function o6(){},
rS:function rS(){},
rT:function rT(){},
rm:function rm(){},
o8:function o8(){},
oC:function oC(a){this.a=a},
oc:function oc(){},
od:function od(){},
oe:function oe(){},
of:function of(){},
ok:function ok(a,b,c){this.a=a
this.b=b
this.c=c},
ol:function ol(a){this.a=a},
ob:function ob(a,b,c){this.a=a
this.b=b
this.c=c},
on:function on(a){this.a=a},
om:function om(a,b,c){this.a=a
this.b=b
this.c=c},
og:function og(a,b,c){this.a=a
this.b=b
this.c=c},
oh:function oh(a){this.a=a},
oi:function oi(){},
oj:function oj(){},
yJ(a,b,c,d){var s,r=A.iN(b,B.au)
if(r==null)r=B.a5
s=A.F(b)
return new A.fk(r,A.vn(new A.V(b,s.i("i<ag>(1)").a(new A.jW()),s.i("V<1,i<ag>>"))),a,A.vn(d),c)},
vn(a){var s,r,q,p,o=A.b([],t.b)
for(s=J.t(a);s.k();)for(r=J.t(s.gn());r.k();){q=r.gn().e
p=q.length
if(2>=p)return A.a(q,2)
if(q[2]>0){if(3>=p)return A.a(q,3)
p=q[3]>0}else p=!1
if(p)o.push(q)}return o},
BI(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Annots",e={},d=a5.h(0,f),c=d instanceof A.w,b=c?a1.h(0,d.a):d,a=t.j
if(!a.b(b))return
s=a6.h(0,a4)
s.toString
s=t.f.a(s).h(0,f)
if(s instanceof A.w)s=a6.h(0,s.a)
s.toString
a.a(s)
a=A.x(t.S,t.hv)
for(r=A.a1(s,0,t.z),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.G,n=a6.b,m=a6.a;r.k();){l=r.c
l=l>=0?new A.v(p+l,q.gn()):A.q(A.J())
k=l.b
if(k instanceof A.w){j=k.a
if(n.u(j)){j=n.h(0,j)
j.toString
j=new A.a6(m,j)
j.t()
j.t()
j.t()
j=j.V()
i=j}else i=null}else i=k
if(o.b(i)){j=J.E(i.h(0,"Subtype"),"/Link")
h=i}else{h=null
j=!1}if(j)a.m(0,l.a,A.B2(a6,h,a2))}a.cg(0,new A.q2())
if(a.a===0)return
g=a7.$0()
e.a=0
r=A.r(b,t.X)
e.b=!0
a.a3(0,new A.q3(e,a1,b,a6,s,g,a3,new A.q5(e),a2,a0,r))
if(e.b)return
B.a.cg(r,new A.q4())
if(c)a0.m(0,d.a,r)
else a5.m(0,f,r)},
B2(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h="QuadPoints",g={},f=new A.oS(a),e=new A.oQ(c),d=f.$1(b.h(0,"Rect"))
if(d==null||J.a8(d)!==4)return B.a4
s=e.$1(d)
r=f.$1(b.h(0,h))
if(r!=null){q=J.u(r)
q=q.gl(r)===0||B.b.ag(q.gl(r),8)!==0}else q=!0
if(q)return A.b([new A.cr(s,null)],t.J)
q=A.b([],t.kJ)
for(p=J.u(r),o=t.j,n=a.b,m=a.a,l=0;l<p.gl(r);l=k){k=l+8
j=e.$1(p.ah(r,l,k))
i=b.h(0,h)
if(i instanceof A.w){i=i.a
if(n.u(i)){i=n.h(0,i)
i.toString
i=new A.a6(m,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null}i.toString
q.push(new A.cr(j,J.xS(o.a(i),l,k)))}g.a=g.b=g.c=g.d=null
p=J.u(s)
o=p.gl(s)===4
if(o){g.d=p.h(s,0)
g.c=p.h(s,1)
g.b=p.h(s,2)
g.a=p.h(s,3)}if(!o)throw A.f(A.M("Pattern matching error"))
return B.a.a0(q,new A.oR(g))?q:A.b([new A.cr(s,null)],t.J)},
zN(a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=J.u(a9),a5=a4.gl(a9),a6=b0.r
if(a6===$)a6=b0.r=b0.c.length+b0.e.length+(b0.d.length+b0.f.length+b0.a.length)*5
b2.$1(a5*a6+b1.length)
s=new A.nc(a9)
a5=b0.c
r=A.F(a5)
q=r.i("U<1>")
p=A.r(new A.U(a5,r.i("l(1)").a(s),q),q.i("e.E"))
a5=b0.d
r=A.F(a5)
o=new A.U(a5,r.i("l(1)").a(new A.n6(a9)),r.i("U<1>"))
n=B.a.K(a5,new A.n7(a9))
if(p.length===0&&!o.gq(0).k()&&!n)return a3
a5=b0.e
r=A.F(a5)
q=r.i("U<1>")
m=A.r(new A.U(a5,r.i("l(1)").a(s),q),q.i("e.E"))
a5=t.b
r=A.b([],a5)
for(q=b0.f,l=q.length,k=0;k<q.length;q.length===l||(0,A.y)(q),++k){j=q[k]
if(a4.K(a9,new A.n8(j)))r.push(j)}if(r.length===0){a4=m.length
a4=a4*10>p.length+a4}else a4=!0
if(a4){if(!o.gq(0).k()){a4=p.length
a4=a4*10<=a4+m.length}else a4=!1
if(a4)return a3
a4=A.r(m,t.H)
B.a.C(a4,r)
return A.zT(a9,a4)}if(p.length===0)return B.a4
a4=A.b([],t.D)
for(r=b0.a,q=r.length,k=0;k<r.length;r.length===q||(0,A.y)(r),++k){i=r[k]
if(J.bu(i.a,new A.n9(s)))a4.push(i)}a5=A.b([],a5)
for(r=a4.length,k=0;k<a4.length;a4.length===r||(0,A.y)(a4),++k)for(q=J.t(a4[k].a);q.k();){l=q.gn().r
if(l!=null)a5.push(l)}if(a5.length===0)return B.a4
h=A.mM(a5)
a5=A.b([],t.nk)
for(r=b1.length,k=0;k<b1.length;b1.length===r||(0,A.y)(b1),++k){i=b1[k]
if(A.mL(i.b,h)>0)a5.push(i)}B.a.a5(a5,new A.na(h))
if(a5.length===0)return B.a4
g=a8.h(0,"A")
if(g instanceof A.w)g=a7.h(0,g.a)
r=t.f.b(g)
if(r?J.E(g.h(0,"S"),"/GoTo"):a8.u("Dest"))return a3
if(r){r=g.h(0,"URI")
f=A.zu(r instanceof A.w?a7.h(0,r.a):r)}else f=a3
if(B.a.K(a4,new A.nb()))e=""
else{r=A.b([],t.s)
for(q=a4.length,k=0;k<a4.length;a4.length===q||(0,A.y)(a4),++k){i=a4[k]
for(l=b0.giw().h(0,i),d=l.length,c=0;c<l.length;l.length===d||(0,A.y)(l),++c){b=l[c].a
a=b[3]
a0=b[2]
if(s.$1(b[0]))r.push((a0?" ":"")+a)}}e=B.a.cS(r)}a4=A.b([e],t.s)
if(f!=null)a4.push(f)
r=a4.length
k=0
for(;k<a4.length;a4.length===r||(0,A.y)(a4),++k){a1=a4[k]
b2.$1(a1.length*B.a.gF(a5).z.length)
a2=A.B1(a1,B.a.gF(a5))
if(a2!=null)return A.b([new A.cr(a2,a3)],t.J)}return B.a4},
zT(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=t.J,a=A.b([],b)
for(s=J.a7(a0),r=s.gq(a0);r.k();){q=r.gn()
if(B.a.K(a1,new A.nE(q)))a.push(q)}if(s.gl(a0)>1&&a.length!==0)return a.length<s.gl(a0)?a:c
p=A.mM(a1)
o=c
n=c
m=c
l=p[0]
o=p[1]
n=p[2]
m=p[3]
a=A.b([],t.b)
for(s=s.gq(a0);s.k();)a.push(s.gn().a)
k=A.mM(a)
j=c
i=c
h=c
g=k[0]
j=k[1]
i=k[2]
h=k[3]
if(typeof l!=="number")return l.aB()
f=Math.max(l-1,A.aS(g))
if(typeof o!=="number")return o.aB()
e=Math.max(o-1,A.aS(j))
if(typeof n!=="number")return A.B(n)
if(typeof g!=="number")return g.O()
if(typeof i!=="number")return A.B(i)
d=Math.min(l+n+1,g+i)
if(typeof m!=="number")return A.B(m)
if(typeof j!=="number")return j.O()
if(typeof h!=="number")return A.B(h)
return A.b([new A.cr(A.b([f,e,d-f,Math.min(o+m+1,j+h)-e],t.u),c)],b)},
B1(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=B.h.ed(B.h.ci(a),A.ad("\\s+",!0,!1,!1)),f=A.F(g)
g=new A.U(g,f.i("l(1)").a(new A.oL()),f.i("U<1>"))
f.i("n(1)").a(A.wA())
if(g.gM(0))return null
s=new A.ba("")
r=A.b([],t.t)
for(q=b.z,p=A.a1(q,0,t.ce),o=J.t(p.a),n=p.b,p=new A.A(o,n,A.h(p).i("A<1>")),m=t.S;p.k();){l=p.c
l=l>=0?new A.v(n+l,o.gn()):A.q(A.J())
k=l.b.a[3]
s.a+=k
B.a.C(r,A.bX(k.length,l.a,!1,m))}j=A.ad("(?<![\\p{L}\\p{N}\\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?"+new A.bI(g,A.wA(),f.i("bI<1,n>")).ao(0,"\\s*")+"(?!/?[\\p{L}\\p{N}\\p{M}@_%+=&#~-]|[.:?][\\p{L}\\p{N}])",!1,!1,!0).cL(s.B(0))
if(j==null)return null
g=j.b.index
f=r.length
if(!(g>=0&&g<f))return A.a(r,g)
g=r[g]
p=j.gbO()-1
if(!(p>=0&&p<f))return A.a(r,p)
i=B.a.ah(q,g,r[p]+1)
p=A.F(i)
g=p.i("d(1)")
p=p.i("V<1,d>")
h=new A.V(i,g.a(new A.oM()),p).W(0,B.r)
q=b.b
if(1>=q.length)return A.a(q,1)
f=q[1]
p=new A.V(i,g.a(new A.oN()),p).W(0,B.n)
if(3>=q.length)return A.a(q,3)
return A.b([h,f,p-h,q[3]],t.u)},
zu(a){var s,r,q,p,o,n,m
if(typeof a!="string"||a.length<2)return null
s=B.h.bb(a,1,a.length-1)
if(B.h.d4(a,"<")){r=A.b([],t.t)
for(q=A.ad("[0-9a-fA-F]{2}",!0,!1,!1).cA(0,s),q=new A.eb(q.a,q.b,q.c),p=t.lu;q.k();){o=q.d
n=(o==null?p.a(o):o).b
if(0>=n.length)return A.a(n,0)
n=n[0]
n.toString
r.push(A.bt(n,16))}m=A.bL(r,0,null)}else m=A.CA(s,A.ad("\\\\([0-7]{1,3}|.)",!0,!0,!1),t.jt.a(t.po.a(new A.mK())),null)
return B.h.fR(B.h.fR(m,A.ad("^(https?://|mailto:)",!1,!1,!1),""),A.ad("/$",!0,!1,!1),"")},
B7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=A.b([],t.b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)d.push(a[r].a)
q=A.mM(d)
p=e
o=e
n=e
m=q[0]
p=q[1]
o=q[2]
n=q[3]
l=b.bl(m,p)
k=l.a
j=l.b
if(typeof m!=="number")return m.O()
if(typeof o!=="number")return A.B(o)
if(typeof p!=="number")return p.O()
if(typeof n!=="number")return A.B(n)
i=b.bl(m+o,p+n)
h=i.a
g=i.b
d=A.b([],t.s)
for(s=[Math.min(k,h),Math.min(j,g),Math.max(k,h),Math.max(j,g)],f=s.length,r=0;r<f;++r)d.push(B.c.aD(s[r],3))
return d},
wa(a,b){var s=J.u(b),r=J.u(a),q=s.h(b,0)+s.h(b,2)/2-r.h(a,0),p=s.h(b,1)+s.h(b,3)/2-r.h(a,1)
return q>=0&&p>=0&&q<=r.h(a,2)&&p<=r.h(a,3)},
mL(a,b){var s=J.u(a),r=J.u(b)
return Math.max(0,Math.min(s.h(a,0)+s.h(a,2),r.h(b,0)+r.h(b,2))-Math.max(s.h(a,0),r.h(b,0)))*Math.max(0,Math.min(s.h(a,1)+s.h(a,3),r.h(b,1)+r.h(b,3))-Math.max(s.h(a,1),r.h(b,1)))},
ph(a,b){var s=J.u(a),r=s.h(a,2)*s.h(a,3)
return r===0?0:A.mL(a,b)/r},
mM(a){var s,r,q=A.F(a),p=q.i("d(1)")
q=q.i("V<1,d>")
s=new A.V(a,p.a(new A.mN()),q).W(0,B.r)
r=new A.V(a,p.a(new A.mO()),q).W(0,B.r)
return A.b([s,r,new A.V(a,p.a(new A.mP()),q).W(0,B.n)-s,new A.V(a,p.a(new A.mQ()),q).W(0,B.n)-r],t.u)},
fk:function fk(a,b,c,d,e){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=$},
jW:function jW(){},
q2:function q2(){},
q5:function q5(a){this.a=a},
q3:function q3(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
_.z=k},
q1:function q1(){},
q4:function q4(){},
oS:function oS(a){this.a=a},
oT:function oT(){},
oQ:function oQ(a){this.a=a},
oR:function oR(a){this.a=a},
nc:function nc(a){this.a=a},
nd:function nd(a){this.a=a},
n6:function n6(a){this.a=a},
n5:function n5(a){this.a=a},
n7:function n7(a){this.a=a},
n4:function n4(a){this.a=a},
n8:function n8(a){this.a=a},
n9:function n9(a){this.a=a},
n3:function n3(a){this.a=a},
na:function na(a){this.a=a},
nb:function nb(){},
n2:function n2(){},
nE:function nE(a){this.a=a},
oL:function oL(){},
oM:function oM(){},
oN:function oN(){},
mK:function mK(){},
mN:function mN(){},
mO:function mO(){},
mP:function mP(){},
mQ:function mQ(){},
x8(a,b,c){var s,r,q,p,o,n,m,l,k=A.bz(a),j=A.a0(t.S)
for(s=k.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=t.G,p=k.a;r.k();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a6(p,n)
n.t()
n.t()
n.t()
m=n.V()}else m=null
if(q.b(m)&&B.dO.v(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bz(b.$0())
return A.wu(k,l,new A.rK(k,j,c,l))},
Ct(a,b){var s=A.bz(a),r=s.b
if(!new A.a9(r,A.h(r).i("a9<1>")).K(0,new A.rI(s)))return a
return A.wu(s,A.bz(b.$0()),new A.rJ())},
wu(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.x(d,c),a=A.a0(d)
for(s=a0.b,r=A.h(s),q=new A.a_(s,s.r,s.e,r.i("a_<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.k();){k=q.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a6(m,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.u(k)){j=n.h(0,k)
j.toString
j=new A.a6(l,j)
j.t()
j.t()
j.t()
h=j.V()}else h=null
if(!o.b(i)||!J.E(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.wf(a0,i)
f=a2.$3(i,g,A.wf(a1,h))
if(A.cy(f)===A.cy(g))continue
j=A.e1(p,c)
j.C(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cK(f,a)}if(b.a===0)return m
d=A.x(d,t._)
e=new A.c9(d)
e.fi(0,a0,b)
for(c=r.i("a9<1>"),c=a.bw(A.b_(new A.a9(s,c),c.i("e.E"))),c=A.aD(c,c.r,A.h(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.k();){p=c.d
if(p==null)p=s.a(p)
if(n.u(p)){o=n.h(0,p)
o.toString
o=new A.a6(l,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.m(0,p,A.b([A.a2(l,o,m)],q))}}d=a0.d
d===$&&A.j()
return e.aW(d)},
wf(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.w){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a6(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.w){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a6(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.A},
AP(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.w)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.t(k),r=t.G,q=a.b,p=a.a;s.k();){o=s.gn()
if(o instanceof A.w){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a6(p,n)
n.t()
n.t()
n.t()
n=n.V()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
rK:function rK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rI:function rI(a){this.a=a},
rJ:function rJ(){},
wZ(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.a0(t.S),h=a.d
h===$&&A.j()
h=h.h(0,"Root")
if(h instanceof A.w)h=a.h(0,h.a)
h.toString
s=t.f
r=[s.a(h).h(0,"Pages")]
for(h=t.j,q=a.b,p=a.a;o=r.length,o!==0;){if(0>=o)return A.a(r,-1)
n=r.pop()
if(!(n instanceof A.w)||!i.p(0,n.a))continue
o=n.a
if(q.u(o)){m=q.h(0,o)
m.toString
m=new A.a6(p,m)
m.t()
m.t()
m.t()
l=m.V()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.w){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a6(p,m)
m.t()
m.t()
m.t()
m=m.V()
k=m}else k=null}if(h.b(k))B.a.C(r,J.xM(k))
else B.a.p(j,o)}return j},
wT(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.w){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a6(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.w){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a6(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.A},
tp(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.w)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.t(r),o=a.b,n=a.a;p.k();){m=p.gn()
if(m instanceof A.w){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a6(n,l)
l.t()
l.t()
l.t()
l=l.V()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.q(B.ep))}else{k=f.h(0,g)
if(k instanceof A.w){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dz($.dO())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.y)(q),++h){i.p(0,A.CL(a,q[h],Math.max(0,33554432-i.gl(0))))
i.iF(10)}f=c==null?A.wT(a,f):c
s=t.N
q=t.y
return new A.lD(a,f,new A.hZ(i.bk()),A.x(s,q),A.x(s,q)).jv()},
jB:function jB(a,b,c){this.a=a
this.b=b
this.c=c},
dh:function dh(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
jJ:function jJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lD:function lD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=d
_.r=e},
lE:function lE(a,b){this.a=a
this.b=b},
lF:function lF(a){this.a=a},
lG:function lG(a){this.a=a},
vt(a){return new A.ao(a)},
yy(a){return a===32||a===10||a===13||a===9||a===12||a===0},
yx(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.yy(a)
break A}return s},
CL(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.f(B.el)
s=new A.rU(a,g)
if(g.u("F"))throw A.f(B.ej)
r=s.$1("DecodeParms")
q=a.bK(b)
for(p=t.X,o=A.a1(s.$1("Filter"),0,p),n=J.t(o.a),m=o.b,o=new A.A(n,m,A.h(o).i("A<1>")),l=a.b,k=a.a;o.k();q=j){j=o.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.J())
i=j.b
h=A.yd(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.w){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a6(k,j)
j.t()
j.t()
j.t()
j=j.V()}else j=null}j=!B.dT.v(0,j)}else j=!1
if(j)throw A.f(B.er)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.Ag(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.A6(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.A5(q)
break A}j=A.q(A.vt("It is packed with "+A.N(i)+"."))}}if(q.length>c)throw A.f(B.bk)
return q},
Ag(a,b){var s,r,q,p
try{s=B.bw.iN(a,b)
if(J.a8(s)===0&&a.length>16)throw A.f(B.em)
return s}catch(q){p=A.aE(q)
if(p instanceof A.ao)throw q
else if(p instanceof A.et)throw A.f(B.bk)
else{r=p
p=A.vt("It is damaged: "+A.N(r))
throw A.f(p)}}},
A6(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.ae(a),r=s.i("l(H.E)").a(new A.o5()),s=new A.dy(B.e.gq(a),r,s.i("dy<H.E>"));s.k();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.e8(A.bZ(r),16)
n.push(r==null?A.q(B.eq):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.O(o))},
A5(a){var s,r,q,p=new A.dz($.dO()),o=A.b([],t.t),n=new A.o4(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.cg)
else if(q<33||q>117)throw A.f(B.eh)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.bk()},
ao:function ao(a){this.a=a},
c1:function c1(a){this.a=a},
cP:function cP(a,b){this.a=a
this.b=b},
b0:function b0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bl:function bl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hZ:function hZ(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
rU:function rU(a,b){this.a=a
this.b=b},
o5:function o5(){},
o4:function o4(a,b){this.a=a
this.b=b},
Cx(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.q(B.bK)
s=$.un()
if(!s.b.test(c))A.q(B.bH)
if(B.a9.ae(c).length>127)A.q(B.bC)}q.a=null
q.b=-4
r=A.aj(A.ax(a,b),new A.rN(q,c,b,a),t.nh)
if(r==null)throw A.f(B.I)
q=p?null:A.yE(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.lr(r,q,new A.cU(p),A.x(s,s),A.b([],t.eL)).jA()},
rN:function rN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
z9(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.C(n,p)}n.push(41)
return new Uint8Array(A.O(n))},
vA(){return A.q(B.c_)},
bc(){return A.q(B.I)},
lr:function lr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
lu:function lu(a,b){this.a=a
this.b=b},
lv:function lv(){},
ls:function ls(a){this.a=a},
lt:function lt(){},
am(a,b,c,d){var s,r=a.cB(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.m(r)],t.a),t.n)}},
cf(a,b,c,d){return A.am(a,b.length,new A.jM(a,b,c,d),d)},
jN(a,b,c,d){return A.cf(a,J.bE(B.a6.gJ(new Int32Array(A.O(b)))),c,d)},
i0(a,b,c,d){return A.cf(a,J.bE(B.C.gJ(new Float32Array(A.O(b)))),c,d)},
e6(a,b,c,d){var s=A.r(B.a9.ae(b),t.S)
s.push(0)
return A.cf(a,new Uint8Array(A.O(s)),c,d)},
tq(a,b,c,d){var s=A.r(new A.ay(b),t.S)
s.push(0)
return A.cf(a,J.bE(B.t.gJ(new Uint16Array(A.O(s)))),c,d)},
by(a,b,c){return B.C.bI(J.xH(B.e.gJ(new Uint8Array(A.O(a.al(b,c*4))))))},
e5(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.am(a,s,new A.jL(b,s,a),t.N)},
i_:function i_(){},
jM:function jM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jL:function jL(a,b,c){this.a=a
this.b=b
this.c=c},
fq:function fq(a,b){this.a=a
this.b=b},
ky:function ky(a,b){this.a=a
this.b=b},
kx:function kx(a,b,c){this.a=a
this.b=b
this.c=c},
kw:function kw(a,b){this.a=a
this.b=b},
kv:function kv(a,b){this.a=a
this.b=b},
Co(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(d==null)d=e
if(c==null)c=b
if(!(e>0&&b>0&&d>=e&&c>=b)||!isFinite(d)||!isFinite(c))throw A.f(B.c3)
s=A.wG(a,B.ap,88)
r=new A.rn()
q=B.o.ae("q "+new A.V(A.b([e,0,0,b,(d-e)/2,(c-b)/2],t.u),t.n4.a(r),t.mK).ao(0," ")+" cm /P Do Q")
p=new A.cU(A.b([],t.h))
o=A.b([],t.t)
n=new A.rp(p)
m=new A.ro(o,p,n)
n.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
m.$1("<</Type/Catalog/Pages 2 0 R>>")
m.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
m.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+A.N(r.$1(d))+" "+A.N(r.$1(c))+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
m.$2("<</Length "+q.length+">>",q)
m.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
l=p.gl(0)
n.$1("xref\n0 "+(o.length+1)+"\n0000000000 65535 f \n")
for(k=o.length,j=0;i=o.length,j<i;o.length===k||(0,A.y)(o),++j)n.$1(B.h.bT(B.b.B(o[j]),10,"0")+" 00000 n \n")
n.$1("trailer\n<</Size "+(i+1)+"/Root 1 0 R>>\nstartxref\n"+l+"\n%%EOF\n")
return p.bk()},
wG(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.f(B.ao)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.b.a6(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.eS()
s.hb(e,B.e.gJ(r),0,e,B.q,0,0,B.c8,b,e,0,3,e,e,B.q,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.js(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cr(B.b6,B.ac)
q.f=q.cr(B.b0,B.ac)
q.r=q.cr(B.aU,B.aX)
q.w=q.cr(B.aY,B.b1)
q.i1()
q.h4(a1)
return q.iU(s,a0)},
rn:function rn(){},
rp:function rp(a){this.a=a},
ro:function ro(a,b,c){this.a=a
this.b=b
this.c=c},
Cy(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.cJ.h(0,c)
h.toString
s=A.aj(A.ax(a,b),new A.rO(a),t.iR)
r=s.a
q=s.b
p=A.x(t.S,t.gk)
for(o=A.Bg(a,r).gaJ(),o=o.gq(o),n=h.a,h=h.b;o.k();){m=o.gn()
l=m.a
k=m.b
j=A.za(r,l)
i=j==null?null:A.Bh(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.wr(r,p):A.Br(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
wr(a,b){var s,r,q,p,o,n,m,l,k,j=A.x(t.S,t._),i=new A.c9(j)
for(s=a.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=a.a,p=a.c,o=t.h;r.k();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.a2(q,l,k)],o))}else i.bt(0,n,m.a,m.b)}j=a.d
j===$&&A.j()
return i.aW(j)},
Br(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.wr(c,B.cH)
s=A.aj(A.ax(a,b),new A.pF(a,a0),t.m5)
r=c.b
q=A.h(r)
p=new A.a9(r,q.i("a9<1>")).W(0,B.ai)
o=A.b([],t.t)
for(n=s.b,m=new A.a_(n,n.r,n.e,A.h(n).i("a_<1>")),l=t.f,k=s.a;m.k();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a6(k,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null
i=l.b(i)&&J.E(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.aY(o)
if(o.length!==a0.a)throw A.f(B.I)
n=t.S
h=A.e1(n,n)
A.yo(h,new A.a9(a0,A.h(a0).i("a9<1>")),o)
n=A.x(n,t._)
g=new A.c9(n)
for(q=new A.a_(r,r.r,r.e,q.i("a_<1>")),o=c.a,m=c.c,k=t.h;q.k();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a6(o,i)
i.t()
i.t()
i.t()
f=i.V()}else f=null
if(!A.ud(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.a2(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.iP(f,h)
g.bt(0,j,i,d?c.bK(j):null)}}h.a3(0,new A.pG(s,g,a0))
r=c.d
r===$&&A.j()
return g.aW(r)},
Bg(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.x(a,t._),a1=new A.c9(a0),a2=A.a0(a),a3=b.a=1
for(s=a5.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.k();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a6(q,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.b(i)&&J.E(i.h(0,"Subtype"),"/Image")){j=A.ai(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.N(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.bt(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.a2(q,j,h)],o))}for(k=A.tQ(i),j=k.$ti,k=new A.cu(k.a(),j.i("cu<1>")),j=j.c;k.k();){h=k.b
if(h==null)h=j.a(h)
if(A.A_(a5,h))return B.cI
for(h=h.gaJ(),h=h.gq(h);h.k();){g=h.gn()
f=g.a
e=g.b
if(B.dQ.v(0,f))a5.cK(e,a2)
if(f==="UserUnit"){g=b.a
d=A.fg(A.N(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.x(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.j()
A.aj(A.ax(a4,new A.bo(a1.aW(a),null)),new A.pj(b,a4,new A.pk(a4,a2,c)),t.P)
return c},
A_(a,b){return!b.u("G")&&B.a.K(A.b(["TR","TR2"],t.s),new A.nO(a,b))},
tQ(a){return new A.c2(A.AR(a),t.n3)},
AR(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$tQ(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaQ()
r=6
return b.fg(o.cH(o,A.x4(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.fg(J.xK(s,A.x4(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
za(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.lx(a5,a4)
r=new A.ly(s)
if(J.E(s.$1("ImageMask"),"true")||a4.u("Mask")||a4.u("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.u("Matte")||!J.E(r.$1("SMaskInData"),0))return a3
o=s.$1("ColorSpace")
A:{n=!0
if("/DeviceGray"===o){p=n
break A}m=a3
l=a3
k=!1
if("/DeviceRGB"!==o){j=t.j.b(o)
i=!1
if(j){h=J.u(o)
m=h.gl(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.a8(o)===2){f="/ICCBased"===(k?l:J.Y(o,0))
if(f){g=J.Y(o,1)
i=g instanceof A.w}}if(i){i=f?g:J.Y(o,1)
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
a2=new A.lw(a5,a6,a4,a0,a1,p)
if(a2.dv("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.a.v(B.cn,r.$1("BitsPerComponent"))?a2:a3},
Bh(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bK(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.ar(s*q)):s
n=p?Math.max(1,B.c.ar(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.zV(a,b,o,n)
if(m==null)return j
l=A.wG(m,p?B.cc:B.ap,e)
k=!b.dv("/DCTDecode")&&!b.dv("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.h9(o,n,l)},
zV(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.vX(a,b.fk(!0),b.d,b.e)
if(!A.wb(s)){if(!A.Bm(s))return null
return c===s.b&&d===s.c?s:A.Be(a,s,c,d)}}r=A.vX(a,b.fk(!1),c,d)
return A.wb(r)?r:null},
vX(a,b,c,d){return A.aj(A.ax(a,new A.bo(b,null)),new A.nI(a,c,d),t.C)},
Be(a,b,c,d){return A.aj(A.e3(a),new A.pg(a,b,c,d),t.C)},
vW(a,b,c,d){return A.u_(a,c,d,new A.nF(a,b,c,d),!1)},
wb(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
Bm(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bq(0,null,B.b.d8(s.byteLength,q))*q
if(B.b.ag(p,4)!==0)A.q(A.b3("The number of bytes to view must be a multiple of 4",null))
o=J.t8(B.e.gJ(s),s.byteOffset+0*q,B.b.a6(p,4))
n=new A.pv(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.w.ai(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.w.aC(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.k(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.w.ai(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.k(m)
m[g]=255}return k!=null},
rO:function rO(a){this.a=a},
pF:function pF(a,b){this.a=a
this.b=b},
pE:function pE(a,b,c){this.a=a
this.b=b
this.c=c},
pD:function pD(a,b,c){this.a=a
this.b=b
this.c=c},
pG:function pG(a,b,c){this.a=a
this.b=b
this.c=c},
pk:function pk(a,b,c){this.a=a
this.b=b
this.c=c},
pl:function pl(a,b,c){this.a=a
this.b=b
this.c=c},
pm:function pm(a,b){this.a=a
this.b=b},
pj:function pj(a,b,c){this.a=a
this.b=b
this.c=c},
pi:function pi(a,b,c){this.a=a
this.b=b
this.c=c},
nO:function nO(a,b){this.a=a
this.b=b},
lw:function lw(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
lx:function lx(a,b){this.a=a
this.b=b},
ly:function ly(a){this.a=a},
nI:function nI(a,b,c){this.a=a
this.b=b
this.c=c},
nH:function nH(a,b,c){this.a=a
this.b=b
this.c=c},
pg:function pg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pf:function pf(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nF:function nF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pv:function pv(a){this.a=a},
yE(a,b,c){var s,r,q,p,o,n=A.i4(32),m=new A.jS(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.es(A.te(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.D(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.C(e,new A.ay("Tadb"))
B.a.C(e,A.i4(4))
r=A.hc(k)
q=A.hc(j)
p=A.hc(h)
o=A.hc(g)
return new A.jR(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.hc(A.vj(f,new Uint8Array(16),e))+">>")},
vj(a,b,c){var s,r=A.r(b,t.S)
B.a.C(r,c)
s=new Uint8Array(A.O(r))
a.dW(s)
return B.e.cn(s,16)},
vk(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.r(a,f)
B.a.C(e,b)
B.a.C(e,c)
s=new Uint8Array(A.O(B.aG.ae(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.r(a,f)
B.a.C(p,s)
B.a.C(p,c)
o=A.te(A.a2(s,0,16))
n=A.a2(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.C(m,p)
p=A.r(n,f)
B.a.C(p,m)
k=new Uint8Array(A.O(p))
new A.es(o).dW(k)
j=new Uint8Array(k.subarray(16,A.c4(16,null,k.length)))
p=A.ae(j)
o=new A.bM(j,0,16,p.i("bM<H.E>"))
o.d9(j,0,16,p.i("H.E"))
i=B.b.ag(o.W(0,new A.jT()),3)
o=[B.aG,B.bx,B.by]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.eL()
g=o.c_(h)
if(g.w)A.q(A.M("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.ei(j,0,p)
g.bu()
s=new Uint8Array(A.O(h.a.a))
if(q>=64){if(p===0)A.q(A.J())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.c4(0,32,s.length)))}},
i4(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.xi().js(4294967296))
return J.bE(B.w.gJ(new Uint32Array(A.O(r))))},
hc(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
jR:function jR(a,b){this.a=a
this.b=b},
jS:function jS(a){this.a=a},
jT:function jT(){},
bz(a){var s=t.S
s=new A.b1(a,A.x(s,s),A.x(s,s))
s.hc(a)
return s},
cy(a){var s,r,q,p
A:{if(a instanceof A.w){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaJ(),r=r.gq(r);r.k();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.N(p)+" "+A.cy(a))}s="<<"+B.a.cS(s)+">>"
break A}if(t.j.b(a)){s="["+J.iU(a,A.Cv(),t.N).ao(0," ")+"]"
break A}s=A.N(a)
break A}return s},
ud(a,b){var s
A:{if(a instanceof A.w){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gaQ()
s=s.K(s,new A.rq(b))
break A}if(t.j.b(a)){s=J.bu(a,new A.rr(b))
break A}s=!1
break A}return s},
iP(a,b){var s,r,q
A:{if(a instanceof A.w){s=a.a
r=b.h(0,s)
r=new A.w(r==null?s:r)
break A}if(t.f.b(a)){r=a.fO(0,new A.rG(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.t(a);q.k();)r.push(A.iP(q.gn(),b))
break A}r=a
break A}return r},
zb(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
w:function w(a){this.a=a},
b1:function b1(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jV:function jV(){},
c9:function c9(a){this.a=a},
rq:function rq(a){this.a=a},
rr:function rr(a){this.a=a},
rG:function rG(a){this.a=a},
a6:function a6(a,b){this.a=a
this.b=b},
vu(a,b){var s,r,q=A.b([],t.oO)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.y)(b),++r)q.push(A.vE(b[r]))
return new A.id(a,q,A.x(t.B,t.eN))},
tx(a){return J.ta(a,0,new A.kt(),t.S)},
yR(a,b){var s,r,q,p,o,n,m,l
if(a==null||b==null)return!1
s=a.length
if(0>=s)return A.a(a,0)
r=a[0]
if(2>=s)return A.a(a,2)
q=a[2]
p=b.length
if(0>=p)return A.a(b,0)
o=b[0]
if(2>=p)return A.a(b,2)
n=b[2]
m=Math.min(r+q,o+n)
o=Math.max(r,o)
r=a[1]
if(3>=s)return A.a(a,3)
s=a[3]
l=b[1]
if(3>=p)return A.a(b,3)
return Math.min(r+s,l+b[3])-Math.max(r,l)>0&&m-o>Math.min(q,n)/2},
vE(a){var s=new A.br(a,J.xP(a.a,new A.m9()))
s.hg(a)
return s},
wc(a){var s=$.wd.h(0,a)
if(s==null){s=$.xE()
s=s.b.test(a)
$.wd.m(0,a,s)}return s},
vN(a){var s=new A.dI(A.b([],t.e),A.b([],t.fC))
s.da(a)
return s},
id:function id(a,b,c){var _=this
_.a=a
_.b=b
_.w=_.r=_.f=_.e=_.d=_.c=$
_.x=c
_.y=0},
kt:function kt(){},
ku:function ku(a){this.a=a},
kr:function kr(a,b){this.a=a
this.b=b},
ks:function ks(a,b){this.a=a
this.b=b},
kq:function kq(a){this.a=a},
ko:function ko(){},
kp:function kp(a,b,c){this.a=a
this.b=b
this.c=c},
kn:function kn(a){this.a=a},
iy:function iy(){},
br:function br(a,b){var _=this
_.a=a
_.b=b
_.c=1/0
_.d=-1/0
_.f=_.e=$},
m9:function m9(){},
m8:function m8(a){this.a=a},
m7:function m7(a,b){this.a=a
this.b=b},
dI:function dI(a,b){this.a=$
this.b=a
this.c=b},
rg(){var s=0,r=A.AQ(t.o),q,p,o
var $async$rg=A.BA(function(a,b){if(a===1)return A.zB(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.zA(A.x6(A.cY(o.pdfAppStartPdfium()),t.X),$async$rg)
case 2:q=t.S
q=new A.rh(new A.fq(A.cY(o.pdfAppPdfium),A.x(q,q)))
if(typeof q=="function")A.q(A.b3("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.zH,q)
p[$.iQ()]=q
o.onmessage=p
o.postMessage(A.u8(A.ai(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.zC(null,r)}})
return A.zD($async$rg,r)},
rh:function rh(a){this.a=a},
yS(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a0.toString
t.f.a(a0)
s=new A.kz()
r=a0.h(0,"text")
r.toString
A.aq(r)
q=A.b([],t.u)
p=a0.h(0,"box")
p.toString
o=t.j
p=J.t(o.a(p))
while(p.k())q.push(s.$1(p.gn()))
p=s.$1(a0.h(0,"baseline"))
n=s.$1(a0.h(0,"size"))
m=a0.h(0,"color")
m.toString
m=B.c.A(A.ap(m))
l=a0.h(0,"family")
l.toString
A.aq(l)
k=a0.h(0,"isBold")
k.toString
A.c3(k)
j=a0.h(0,"isItalic")
j.toString
A.c3(j)
i=a0.h(0,"isRightToLeft")
i.toString
A.c3(i)
h=a0.h(0,"isRightAligned")
h.toString
A.c3(h)
g=A.b([],t.ip)
f=a0.h(0,"letters")
f.toString
f=J.t(o.a(f))
while(f.k()){e=f.gn()
e.toString
o.a(e)
d=J.u(e)
c=d.h(e,0)
c.toString
A.aq(c)
b=s.$1(d.h(e,1))
a=s.$1(d.h(e,2))
d=d.h(e,3)
d.toString
g.push(new A.fT([A.c3(d),b,a,c]))}return new A.bb(r,q,p,n,m,l,k,j,i,h,g)},
CN(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="Pattern matching error",a4=J.u(b0),a5=a4.gl(b0)===4,a6=a2,a7=a2,a8=a2
if(a5){s=a4.h(b0,0)
a6=a4.h(b0,1)
a7=a4.h(b0,2)
a8=a4.h(b0,3)}else s=a2
if(!a5)throw A.f(A.M(a3))
r=a9.b
a4=r.length
a5=a4===4
q=a2
p=a2
o=a2
if(a5){if(0>=a4)return A.a(r,0)
n=r[0]
if(1>=a4)return A.a(r,1)
q=r[1]
if(2>=a4)return A.a(r,2)
p=r[2]
if(3>=a4)return A.a(r,3)
o=r[3]}else n=a2
if(!a5)throw A.f(A.M(a3))
m=new A.t1()
a4=new A.ay(A.tU(a9.a))
a4=a4.ao(a4," ")
if(typeof n!=="number")return n.aB()
if(typeof s!=="number")return A.B(s)
if(typeof a7!=="number")return A.B(a7)
if(typeof q!=="number")return q.aB()
if(typeof a6!=="number")return A.B(a6)
if(typeof a8!=="number")return A.B(a8)
if(typeof p!=="number")return p.fZ()
if(typeof o!=="number")return o.fZ()
a5=a9.c
l=a9.d
k=t.s
j=A.b(["/Text ["+a4+"]","/Box ["+new A.V(A.b([(n-s)/a7,(q-a6)/a8,p/a7,o/a8],t.u),t.n4.a(m),t.mK).ao(0," ")+"]","/Baseline "+A.N(m.$1((a5-a6)/a8)),"/Size "+A.N(m.$1(l/a8)),"/Color "+(a9.e>>>0),"/Look ["+B.a.aM(B.aw,a9.f)+" "+new A.V(A.b([a9.r,a9.w,a9.x,a9.y],t.e),t.nZ.a(new A.t_()),t.iS).ao(0," ")+"]"],k)
i=new A.ba("")
h=A.vS(a9)
for(a4=a5-1,g=0;a5=h.length,g<a5;g=f){f=g+255
e=B.a.ah(h,g,Math.min(f,a5))
d=b2.$1(A.A4(a9,e))
a5=b1.bB(B.a.gF(e).a,a4,1,1)
c=A.F(a5)
b=c.i("n(1)").a(new A.t0())
a=A.b([],k)
for(a0=1;a0<=e.length;++a0)a.push(B.h.bT(B.b.fU(a0,16),2,"0"))
a1=B.a.cS(a)
a5="q BT 3 Tr /"+d+" "+B.c.aD(l,4)+" Tf "+new A.V(a5,b,c.i("V<1,n>")).ao(0," ")+" Tm <"+a1+"> Tj ET Q\n"
i.a+=a5}a4=B.a.ao(j," ")
return new A.fD(i.B(0)+"EMC\n","/EditedLine <<"+a4+">> BDC\n")},
tU(a){var s,r,q,p=A.b([],t.t)
for(s=new A.fi(a);s.k();){r=s.d
if(r>=55296&&r<=57343)p.push(65533)
else{if(r>=32)q=r>=127&&r<=159||r===8232||r===8233
else q=!0
if(!q)p.push(r)}}return A.bL(p,0,null)},
vS(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.cy,a0=A.r(A.a1(a1.z,0,t.ce),a)
B.a.a5(a0,new A.nj())
s=A.b([],t.lr)
for(a=A.a1(a0,0,a),r=J.t(a.a),q=a.b,a=new A.A(r,q,A.h(a).i("A<1>")),p=t.S,o=t.t;a.k();){n=a.c
n=n>=0?new A.v(q+n,r.gn()):A.q(A.J())
m=n.b.b
n=n.a+1
l=a0.length
if(n<l){if(!(n>=0))return A.a(a0,n)
k=a0[n].b.a[1]}else k=m.a[2]
n=m.a
j=Math.max(k-n[1],0)
l=A.r(new A.cS(A.tU(n[3])),p)
i=n[0]&&B.a.K(l,new A.nk())?A.b([32],o):l
if(n[0]){l=A.F(i).i("aQ<1>")
h=l.i("V<Z.E,c>")
g=A.r(new A.V(new A.aQ(i,l),l.i("c(Z.E)").a(A.Cn()),h),h.i("Z.E"))}else g=i
f=n[0]?g.length-1:0
e=n[1]
for(n=A.a1(g,0,p),l=J.t(n.a),h=n.b,n=new A.A(l,h,A.h(n).i("A<1>"));n.k();){d=n.c
d=d>=0?new A.v(h+d,l.gn()):A.q(A.J())
c=d.a===f
b=c?j:0
B.a.p(s,new A.fN(e,d.b,b))
if(c)e+=j}}return s},
A4(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.o2(a7),a4=a7.b,a5=a4.length,a6=a5===4
if(a6){if(1>=a5)return A.a(a4,1)
s=a4[1]
if(3>=a5)return A.a(a4,3)
r=a4[3]}else{s=null
r=null}if(!a6)throw A.f(A.M("Pattern matching error"))
if(typeof s!=="number")return A.B(s)
a5=a7.c-s
if(typeof r!=="number")return A.B(r)
q=a3.$1(a5-r)
p=a3.$1(a5)
a5=A.F(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.V(a8,a5.i("d(1)").a(new A.o0()),a5.i("V<1,d>")).W(0,B.n)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ai(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.y)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ai(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.cj,"Resources",B.A,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.o1()
a5=A.b([],a6)
for(o=A.a1(a8,0,t.iH),m=J.t(o.a),l=o.b,o=new A.A(m,l,A.h(o).i("A<1>")),k=t.gS,j=k.i("at<H.E>"),k=k.i("H.E");o.k();){i=o.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.J())
e=A.N(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.ay(A.bZ(i.b.b)),i=new A.at(i,i.gl(0),j);i.k();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.cS(d)+">")}b=new A.ba(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.ah(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.ao(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.o.ae(b.B(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.y)(a8),++h){l=A.N(Math.max(1,B.c.ar(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.fK(g,a5,a6)},
wQ(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gF(s)
r=B.j.ad(A.a2(a.a,r.b,r.c))==="/EditedLine"}}return r},
t2(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={}
a0.a=null
s=a1.a
r=a1.b
a0.a=r
q=t.S
p=A.x(q,t.L)
o=A.x(q,t.y)
for(q=A.a1(r,0,t.bJ),n=J.t(q.a),m=q.b,q=new A.A(n,m,A.h(q).i("A<1>")),l=s.a,k=t.t;q.k();){j=q.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.J())
i=j.a
for(j=j.b.gcf(),h=j.$ti,j=new A.at(j,j.gl(0),h.i("at<Z.E>")),h=h.i("Z.E");j.k();){g=j.d
if(g==null)g=h.a(g)
f=o.h(0,g)
if(f==null){f=s.gb5()
if(g>>>0!==g||g>=f.length)return A.a(f,g)
f=f[g]
e=!1
if(f.a==="BDC"){f=f.b
if(f.length>1){f=B.a.gF(f)
f=B.j.ad(A.a2(l,f.b,f.c))==="/EditedLine"}else f=e}else f=e
o.m(0,g,f)}if(f){f=p.h(0,g)
if(f==null){f=A.b([],k)
p.m(0,g,f)
g=f}else g=f
J.aV(g,i)}}}q=A.b([],t.gC)
for(n=new A.aI(p,p.$ti.i("aI<1,2>")).gq(0);n.k();){m=n.d
d=m.a
c=m.b
m=J.a7(c)
if(!B.a.h(a0.a,m.gF(c)).b&&m.au(c,1).a0(0,new A.t3(a0))){m=s.gb5()
if(!(d>=0&&d<m.length))return A.a(m,d)
b=A.A1(s,B.a.gI(m[d].b))
if(b!=null){a=A.zZ(s,d)
if(a!=null){if(!(d<m.length))return A.a(m,d)
q.push(new A.fU([a,c,b,d,m[d].c]))}}}}return q},
zZ(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb5(),s=A.aK(s,b+1,l,A.F(s).c),r=s.$ti,s=new A.at(s,s.gl(0),r.i("at<Z.E>")),r=r.i("Z.E"),q=0,p=!1;s.k();){o=s.d
if(o==null)o=r.a(o)
n=o.a
m=o.d
if("q"===n){++q
continue}if("Q"===n){--q
if(q<0)return l
continue}if("BT"===n||"ET"===n){p=n==="BT"
continue}if("BMC"===n||"BDC"===n)return l
if("EMC"===n)return q===0&&!p?m:l
if(q===0)return l}return l},
A1(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
if(a0.a!==B.b8)return b
s=A.x(t.N,t.w)
for(r=a0.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.j.ad(A.a2(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.m(0,n,r[o])}m=new A.nU(s,a)
l=new A.nT(s,a)
k=m.$1("/Text")
j=m.$1("/Box")
i=m.$1("/Look")
h=l.$1("/Baseline")
g=l.$1("/Size")
f=l.$1("/Color")
s=J.u(k)
e=!1
if(s.gl(k)!==0)if(s.a0(k,new A.nQ())){s=J.u(j)
if(s.gl(j)===4)if(s.a0(j,new A.nR()))if(s.h(j,2)>0)if(s.h(j,3)>0)if(h>-2)if(h<2)if(g>0)if(g<1000)if(f>=0)if(f<=4294967295){s=J.u(i)
s=s.gl(i)===5&&s.h(i,0)>=0&&s.h(i,0)<3}else s=e
else s=e
else s=e
else s=e
else s=e
else s=e
else s=e
else s=e
else s=e
else s=e
e=s}if(!e)return b
s=A.b([],t.t)
for(r=k.length,d=0;d<k.length;k.length===r||(0,A.y)(k),++d)s.push(B.c.A(k[d]))
c=A.bL(s,0,b)
if(c!==A.tU(c))return b
return new A.nS(c,j,h,new A.nV(),g,f,i)},
bb:function bb(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
_.z=k},
kz:function kz(){},
t1:function t1(){},
t_:function t_(){},
t0:function t0(){},
nj:function nj(){},
nk:function nk(){},
o2:function o2(a){this.a=a},
o0:function o0(){},
o1:function o1(){},
t3:function t3(a){this.a=a},
nU:function nU(a,b){this.a=a
this.b=b},
nT:function nT(a,b){this.a=a
this.b=b},
nQ:function nQ(){},
nR:function nR(){},
nV:function nV(){},
nS:function nS(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
xa(a){return v.mangledGlobalNames[a]},
BZ(a){var s=A.wJ(a.e5(a.gl(0)).fV(),1)
return s},
wJ(a,b){var s=A.zv(a,b)
return s},
zv(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.b.ag(f,65521)
e=B.b.ag(e,65521)}return(e<<16|f)>>>0},
C_(a,b){var s,r,q,p=a.length
if(p>=32)return A.zS(a,b)
b^=4294967295
for(s=p,r=0;s>=8;){q=r+1
if(!(r<p))return A.a(a,r)
b=B.z[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.z[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.z[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.z[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.z[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.z[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.z[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.z[(b^a[q])&255]^b>>>8
s-=8}if(s>0)do{q=r+1
if(!(r<p))return A.a(a,r)
b=B.z[(b^a[r])&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
zF(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
zS(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.ws
if(c7==null)c7=$.ws=A.zF(B.z)
s=c8.length
r=J.uo(B.e.gJ(c8),c8.byteOffset,s)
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
bR(a,b,c){var s,r,q,p,o,n=b.gl(b),m=b.gR(),l=a.gX(),k=l==null?null:l.gR()
if(k==null)k=a.gR()
s=a.gl(a)
if(n===1){r=a.gl(a)>2?a.ga9():a.h(0,0)
b.m(0,0,A.ep(!B.bh.v(0,k)?B.c.bz(r):r,k,m))}else if(n===2){r=s>2?a.ga9():a.h(0,0)
b.m(0,0,A.ep(!B.bh.v(0,k)?B.c.bz(r):r,k,m))
b.m(0,1,A.ep(s===2?a.h(0,1):a.gG(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.ep(a.h(0,q),k,m))
else if(s===2){p=A.ep(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.ep(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.ep(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bS(a,b,c,d){var s,r=null,q=a.gX(),p=q==null?r:q.gR()
if(p==null)p=a.gR()
if(c==null)c=a.gR()
d=a.gl(a)
if(c===p&&d===a.gl(a)){q=a.aa()
return q}switch(c.a){case 3:s=new A.eJ(new Uint8Array(d))
return A.bR(a,s,0)
case 0:return A.bR(a,new A.eE(d,0),0)
case 1:return A.bR(a,new A.eG(d,0),0)
case 2:q=d<3?1:2
s=new A.eI(d,new Uint8Array(q))
return A.bR(a,s,0)
case 4:s=new A.eF(new Uint16Array(d))
return A.bR(a,s,0)
case 5:s=new A.eH(new Uint32Array(d))
return A.bR(a,s,0)
case 6:s=new A.eD(new Int8Array(d))
return A.bR(a,s,0)
case 7:s=new A.eB(new Int16Array(d))
return A.bR(a,s,0)
case 8:s=new A.eC(new Int32Array(d))
return A.bR(a,s,0)
case 9:s=new A.ey(new Uint16Array(d))
return A.bR(a,s,0)
case 10:s=new A.ez(new Float32Array(d))
return A.bR(a,s,0)
case 11:s=new A.eA(new Float64Array(d))
return A.bR(a,s,0)}},
as(a){return a.gl(a)<3?a.gL():0.299*a.gL()+0.587*a.gT()+0.114*a.gS()},
cF(a){var s,r,q,p=$.um()
p.$flags&2&&A.k(p)
p[0]=a
p=$.xA()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.aH==null)A.aX()
r=s>>>23&511
p=$.uG.c6()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.ya(s)},
ya(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.bY(o+(B.b.a1(1,s-1)-1)+(B.b.bd(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aX(){var s,r,q,p,o,n=$.aH
if(n!=null)return n
s=new Uint32Array(65536)
$.aH=J.xI(B.w.gJ(s),0,null)
n=new Uint16Array(512)
$.uG.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.yb(r)
n=$.aH
n.toString
return n},
yb(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
Cu(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
if(!B.dR.v(0,b4))A.qQ()
try{s=null
switch(b4){case"inspect":s=A.C9(b3,A.cR(b5.h(0,b0)))
break
case"arrange":r=A.b([],t.gy)
n=b5.h(0,"sources")
n.toString
l=t.j
n=J.t(l.a(n))
j=t.f
i=t.p
while(n.k()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.h(0,"bytes")
e.toString
J.aV(r,new A.bo(i.a(e),A.ek(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.t(l.a(n))
j=t.q
while(n.k()){o=n.gn()
i=o
i.toString
a3=J.ur(l.a(i),j)
i=a3.a
g=J.u(i)
e=g.gl(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.q(A.M(b2))
J.aV(p,new A.e4(J.tc(q),J.tc(a4),J.tc(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.BD(b3,r,p,A.c3(n))
break
case"copyForPrinter":s=A.BN(b3,A.cR(b5.h(0,b0)))
break
case"pictureToPdf":r=A.tr(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.ap(p)
n=b5.h(0,"height")
n.toString
A.ap(n)
l=A.iD(b5.h(0,"pageWidth"))
if(l==null)l=a9
j=A.iD(b5.h(0,"pageHeight"))
s=A.Co(r,n,j==null?a9:j,l,p)
break
case"readFields":s=A.Cq(b3,A.cR(b5.h(0,b0)))
break
case"fill":r=A.cR(b5.h(0,b0))
n=A.b([],t.o4)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.t(l.a(p))
while(p.k()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.u(j)
g=i.gl(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.q(A.M(b2))
b.toString
J.aV(n,new A.eR(A.aq(b),A.ek(a6),A.vQ(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.BW(b3,r,n,A.yN(p,l.a(j)))
break
case"readComments":s=A.Cp(b3,A.cR(b5.h(0,b0)))
break
case"changeComments":r=A.cR(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.t(n.a(p))
i=t.f
while(p.k()){k=p.gn()
g=k
g.toString
J.aV(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dS(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.b_(J.ur(n.a(i),g),g)
s=A.BH(b3,r,l,j,p)
break
case"shrink":r=A.cR(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.Cy(b3,r,A.aq(p))
break
case"crop":r=A.cR(b5.h(0,b0))
i=A.x(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.t(n.a(p))
l=t.u
while(p.k()){h=p.gn()
j=h
j.toString
j=J.Y(n.a(j),0)
j.toString
j=B.c.A(A.ap(j))
g=A.b([],l)
e=J.Y(h,1)
e.toString
e=J.t(n.a(e))
while(e.k()){f=e.gn()
c=f
c.toString
J.aV(g,A.ap(c))}J.d3(i,j,g)}s=A.BP(b3,r,i)
break
case"readPageItems":r=A.u9(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.Cr(b3,r,B.c.A(A.ap(p)))
break
case"editPages":r=A.u9(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.t(t.j.a(p))
while(p.k()){d=p.gn()
J.aV(e,A.yw(d))}s=A.BU(b3,r,e)
break
case"drawWithout":r=A.u9(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.A(A.ap(p))
c=A.a0(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.t(l.a(n))
while(n.k()){b=n.gn()
j=b
j.toString
J.aV(c,B.c.A(A.ap(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.t(l.a(n))
while(n.k()){a0=n.gn()
l=a0
l.toString
J.aV(a,A.ap(l))}n=b5.h(0,"scale")
n.toString
n=A.BT(b3,r,p,c,a,A.ap(n))
s=A.ai(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.cR(b5.h(0,b0))
p=A.ek(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.Cx(b3,r,p,A.c3(n))
break
default:r=A.d5(b4,"method",a9)
s=A.q(r)}a1=s
s=A.ai(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aE(a8)
if(s instanceof A.P){a2=s
s=a2
return A.ai(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else if(s instanceof A.hy)return A.ai(["isFileGone",!0],t.N,t.X)
else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.tl.prototype={}
J.hN.prototype={
U(a,b){return a===b},
gH(a){return A.ff(a)},
B(a){return"Instance of '"+A.i3(a)+"'"},
gap(a){return A.cz(A.tM(this))}}
J.hP.prototype={
B(a){return String(a)},
gH(a){return a?519018:218159},
gap(a){return A.cz(t.y)},
$iaa:1,
$il:1}
J.eY.prototype={
U(a,b){return null==b},
B(a){return"null"},
gH(a){return 0},
$iaa:1,
$iaC:1}
J.f_.prototype={$ial:1}
J.cM.prototype={
gH(a){return 0},
B(a){return String(a)}}
J.i1.prototype={}
J.cm.prototype={}
J.ce.prototype={
B(a){var s=a[$.xe()]
if(s==null)s=a[$.iQ()]
if(s==null)return this.h8(a)
return"JavaScript function for "+J.cB(s)},
$icb:1}
J.e_.prototype={
gH(a){return 0},
B(a){return String(a)}}
J.e0.prototype={
gH(a){return 0},
B(a){return String(a)}}
J.z.prototype={
cG(a,b){return new A.c5(a,A.F(a).i("@<1>").N(b).i("c5<1,2>"))},
p(a,b){A.F(a).c.a(b)
a.$flags&1&&A.k(a,29)
a.push(b)},
jx(a,b){a.$flags&1&&A.k(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.jU(b,null))
return a.splice(b,1)[0]},
dZ(a,b,c){A.F(a).c.a(c)
a.$flags&1&&A.k(a,"insert",2)
if(b<0||b>a.length)throw A.f(A.jU(b,null))
a.splice(b,0,c)},
bo(a,b,c){var s,r,q
A.F(a).i("e<1>").a(c)
a.$flags&2&&A.k(a,"setAll")
A.vl(b,0,a.length,"index")
for(s=J.t(c);s.k();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
af(a,b){var s
a.$flags&1&&A.k(a,"remove",1)
for(s=0;s<a.length;++s)if(J.E(a[s],b)){a.splice(s,1)
return!0}return!1},
cg(a,b){A.F(a).i("l(1)").a(b)
a.$flags&1&&A.k(a,16)
this.f1(a,b,!0)},
f1(a,b,c){var s,r,q,p,o
A.F(a).i("l(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.f(A.ab(a))}o=s.length
if(o===r)return
this.sl(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
bn(a,b){var s=A.F(a)
return new A.U(a,s.i("l(1)").a(b),s.i("U<1>"))},
cH(a,b,c){var s=A.F(a)
return new A.bk(a,s.N(c).i("e<1>(2)").a(b),s.i("@<1>").N(c).i("bk<1,2>"))},
C(a,b){var s
A.F(a).i("e<1>").a(b)
a.$flags&1&&A.k(a,"addAll",2)
if(Array.isArray(b)){this.hj(a,b)
return}for(s=J.t(b);s.k();)a.push(s.gn())},
hj(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.ab(a))
for(r=0;r<s;++r)a.push(b[r])},
bN(a){a.$flags&1&&A.k(a,"clear","clear")
a.length=0},
a3(a,b){var s,r
A.F(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.f(A.ab(a))}},
aN(a,b,c){var s=A.F(a)
return new A.V(a,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("V<1,2>"))},
ao(a,b){var s,r=A.bX(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.N(a[s]))
return r.join(b)},
cS(a){return this.ao(a,"")},
cX(a,b){return A.aK(a,0,A.ha(b,"count",t.S),A.F(a).c)},
au(a,b){return A.aK(a,b,null,A.F(a).c)},
W(a,b){var s,r,q
A.F(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.f(A.J())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.f(A.ab(a))}return r},
bH(a,b,c,d){var s,r,q
d.a(b)
A.F(a).N(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.f(A.ab(a))}return r},
a2(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ah(a,b,c){if(b<0||b>a.length)throw A.f(A.an(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.f(A.an(c,b,a.length,"end",null))
if(b===c)return A.b([],A.F(a))
return A.b(a.slice(b,c),A.F(a))},
cn(a,b){return this.ah(a,b,null)},
bJ(a,b,c){A.bq(b,c,a.length)
return A.aK(a,b,c,A.F(a).c)},
gF(a){if(a.length>0)return a[0]
throw A.f(A.J())},
gI(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.J())},
gd2(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.J())
throw A.f(A.yc())},
ai(a,b,c,d,e){var s,r,q,p
A.F(a).i("e<1>").a(d)
a.$flags&2&&A.k(a,5)
A.bq(b,c,a.length)
s=c-b
if(s===0)return
A.aF(e,"skipCount")
r=A.h(d)
r=A.dT(J.dP(d.a,e),r.c,r.y[1])
r=A.r(r,A.h(r).i("e.E"))
r.$flags=1
q=r
if(s>q.length)throw A.f(A.uJ())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aC(a,b,c,d){var s,r,q=A.F(a)
q.i("1?").a(d)
a.$flags&2&&A.k(a,"fillRange")
A.bq(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
K(a,b){var s,r
A.F(a).i("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.ab(a))}return!1},
a0(a,b){var s,r
A.F(a).i("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.ab(a))}return!0},
gfS(a){return new A.aQ(a,A.F(a).i("aQ<1>"))},
a5(a,b){var s,r,q,p,o,n=A.F(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.k(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.Am()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.am()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.eo(b,2))
if(p>0)this.ih(a,p)},
aY(a){return this.a5(a,null)},
ih(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
aM(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.E(a[s],b))return s}return-1},
v(a,b){var s
for(s=0;s<a.length;++s)if(J.E(a[s],b))return!0
return!1},
gM(a){return a.length===0},
gab(a){return a.length!==0},
B(a){return A.tk(a,"[","]")},
gq(a){return new J.d6(a,a.length,A.F(a).i("d6<1>"))},
gH(a){return A.ff(a)},
gl(a){return a.length},
sl(a,b){a.$flags&1&&A.k(a,"set length","change the length of")
if(b<0)throw A.f(A.an(b,0,null,"newLength",null))
if(b>a.length)A.F(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.f(A.iK(a,b))
return a[b]},
m(a,b,c){A.F(a).c.a(c)
a.$flags&2&&A.k(a)
if(!(b>=0&&b<a.length))throw A.f(A.iK(a,b))
a[b]=c},
jb(a,b,c){var s
A.F(a).i("l(1)").a(b)
if(c>=a.length)return-1
if(c<0)c=0
for(s=c;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
jm(a,b,c){var s
A.F(a).i("l(1)").a(b)
if(c==null)c=a.length-1
if(c<0)return-1
for(s=c;s>=0;--s){if(!(s<a.length))return A.a(a,s)
if(b.$1(a[s]))return s}return-1},
sF(a,b){var s
A.F(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.J())
a.$flags&2&&A.k(a)
if(0>=s)return A.a(a,0)
a[0]=b},
sI(a,b){var s,r
A.F(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.J())
r=s-1
a.$flags&2&&A.k(a)
if(!(r>=0))return A.a(a,r)
a[r]=b},
$iaO:1,
$iI:1,
$ie:1,
$ii:1}
J.hO.prototype={
jI(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.i3(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jr.prototype={}
J.d6.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.y(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iG:1}
J.db.prototype={
ac(a,b){var s
A.ap(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcR(b)
if(this.gcR(a)===s)return 0
if(this.gcR(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcR(a){return a===0?1/a<0:a<0},
A(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.aL(""+a+".toInt()"))},
aU(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.aL(""+a+".ceil()"))},
bz(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.aL(""+a+".floor()"))},
ar(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.aL(""+a+".round()"))},
jz(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
Y(a,b,c){if(this.ac(b,c)>0)throw A.f(A.d_(b))
if(this.ac(a,b)<0)return b
if(this.ac(a,c)>0)return c
return a},
aD(a,b){var s
if(b>20)throw A.f(A.an(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcR(a))return"-"+s
return s},
fU(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.f(A.an(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.q(A.aL("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.h.a4("0",o)},
B(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gH(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ag(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
d8(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.f9(a,b)},
a6(a,b){return(a|0)===a?a/b|0:this.f9(a,b)},
f9(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aL("Result of truncating division is "+A.N(s)+": "+A.N(a)+" ~/ "+b))},
a1(a,b){if(b<0)throw A.f(A.d_(b))
return b>31?0:a<<b>>>0},
bF(a,b){return b>31?0:a<<b>>>0},
bY(a,b){var s
if(b<0)throw A.f(A.d_(b))
if(a>0)s=this.bG(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
D(a,b){var s
if(a>0)s=this.bG(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bd(a,b){if(0>b)throw A.f(A.d_(b))
return this.bG(a,b)},
bG(a,b){return b>31?0:a>>>b},
gap(a){return A.cz(t.q)},
$ibh:1,
$id:1,
$iD:1}
J.dZ.prototype={
h2(a){return-a},
gfu(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a6(q,4294967296)
s+=32}return s-Math.clz32(q)},
gap(a){return A.cz(t.S)},
$iaa:1,
$ic:1}
J.eZ.prototype={
gap(a){return A.cz(t.i)},
$iaa:1}
J.cK.prototype={
dQ(a,b,c){var s=b.length
if(c>s)throw A.f(A.an(c,0,s,null,null))
return new A.iv(b,a,c)},
cA(a,b){return this.dQ(a,b,0)},
fD(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.aA(a,r-s)},
fR(a,b,c){A.vl(0,0,a.length,"startIndex")
return A.CE(a,b,c,0)},
ed(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.dc){s=b.e
s=!(s==null?b.e=b.hv():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.hG(a,b)}},
hG(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.t7(b,a),s=s.gq(s),r=0,q=1;s.k();){p=s.gn()
o=p.gd3()
n=p.gbO()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.bb(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.aA(a,r))
return m},
d4(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bb(a,b,c){return a.substring(b,A.bq(b,c,a.length))},
aA(a,b){return this.bb(a,b,null)},
ci(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.yh(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.yi(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
a4(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.bv)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bT(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a4(c,s)+a},
bQ(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.an(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
aM(a,b){return this.bQ(a,b,0)},
jl(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
v(a,b){return A.Cz(a,b,0)},
ac(a,b){var s
A.aq(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
B(a){return a},
gH(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gap(a){return A.cz(t.N)},
gl(a){return a.length},
h(a,b){if(b>=a.length)throw A.f(A.iK(a,b))
return a[b]},
$iaO:1,
$iaa:1,
$ibh:1,
$ijK:1,
$in:1}
A.dz.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.u(b)
r=s.gl(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.eF(q)
if(t.p.b(b))B.e.az(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.k(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
iF(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.eF(q)
r=s.b
q=s.a
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
eF(a){var s,r,q,p=a*2
if(p<1024)p=1024
else{s=p-1
s|=B.b.D(s,1)
s|=s>>>2
s|=s>>>4
s|=s>>>8
p=((s|s>>>16)>>>0)+1}r=new Uint8Array(p)
q=this.b
B.e.az(r,0,q.length,q)
this.b=r},
bk(){var s,r=this
if(r.a===0)return $.dO()
s=J.bF(B.e.gJ(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dO()
return s},
gl(a){return this.a},
$ith:1}
A.cU.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.O(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
bk(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dO()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bN(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.y)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.az(q,p,m,n)}l.a=0
B.a.bN(s)
return q},
gl(a){return this.a},
$ith:1}
A.cn.prototype={
gq(a){return new A.ew(J.t(this.gaZ()),A.h(this).i("ew<1,2>"))},
gl(a){return J.a8(this.gaZ())},
gM(a){return J.hi(this.gaZ())},
gab(a){return J.hj(this.gaZ())},
au(a,b){var s=A.h(this)
return A.dT(J.dP(this.gaZ(),b),s.c,s.y[1])},
a2(a,b){return A.h(this).y[1].a(J.iT(this.gaZ(),b))},
gF(a){return A.h(this).y[1].a(J.d4(this.gaZ()))},
gI(a){return A.h(this).y[1].a(J.tb(this.gaZ()))},
v(a,b){return J.t9(this.gaZ(),b)},
B(a){return J.cB(this.gaZ())}}
A.ew.prototype={
k(){return this.a.k()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iG:1}
A.d7.prototype={
gaZ(){return this.a}}
A.ft.prototype={$iI:1}
A.fs.prototype={
h(a,b){return this.$ti.y[1].a(J.Y(this.a,b))},
m(a,b,c){var s=this.$ti
J.d3(this.a,b,s.c.a(s.y[1].a(c)))},
sl(a,b){J.xQ(this.a,b)},
p(a,b){var s=this.$ti
J.aV(this.a,s.c.a(s.y[1].a(b)))},
a5(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.kY(this,b)
J.uw(this.a,s)},
bJ(a,b,c){var s=this.$ti
return A.dT(J.xO(this.a,b,c),s.c,s.y[1])},
ai(a,b,c,d,e){var s=this.$ti
J.xR(this.a,b,c,A.dT(s.i("e<2>").a(d),s.y[1],s.c),e)},
az(a,b,c,d){return this.ai(0,b,c,d,0)},
$iI:1,
$ii:1}
A.kY.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.c5.prototype={
cG(a,b){return new A.c5(this.a,this.$ti.i("@<1>").N(b).i("c5<1,2>"))},
gaZ(){return this.a}}
A.bU.prototype={
dS(a,b,c){return new A.bU(this.a,this.$ti.i("@<1,2>").N(b).N(c).i("bU<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
C(a,b){var s=this.$ti
this.a.C(0,new A.bU(s.i("C<3,4>").a(b),s.i("bU<3,4,1,2>")))},
af(a,b){return this.$ti.i("4?").a(this.a.af(0,b))},
a3(a,b){this.a.a3(0,new A.j1(this,this.$ti.i("~(3,4)").a(b)))},
ga8(){var s=this.$ti
return A.dT(this.a.ga8(),s.c,s.y[2])},
gaQ(){var s=this.$ti
return A.dT(this.a.gaQ(),s.y[1],s.y[3])},
gl(a){var s=this.a
return s.gl(s)},
gM(a){var s=this.a
return s.gM(s)},
gab(a){var s=this.a
return s.gab(s)},
gaJ(){var s=this.a.gaJ(),r=this.$ti.i("a4<3,4>"),q=A.h(s)
return A.jA(s,q.N(r).i("1(e.E)").a(new A.j0(this)),q.i("e.E"),r)}}
A.j1.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.j0.prototype={
$1(a){var s=this.a.$ti
s.i("a4<1,2>").a(a)
return new A.a4(s.y[2].a(a.a),s.y[3].a(a.b),s.i("a4<3,4>"))},
$S(){return this.a.$ti.i("a4<3,4>(a4<1,2>)")}}
A.cL.prototype={
B(a){return"LateInitializationError: "+this.a}}
A.ay.prototype={
gl(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.jX.prototype={}
A.I.prototype={}
A.Z.prototype={
gq(a){var s=this
return new A.at(s,s.gl(s),A.h(s).i("at<Z.E>"))},
gM(a){return this.gl(this)===0},
gF(a){if(this.gl(this)===0)throw A.f(A.J())
return this.a2(0,0)},
gI(a){var s=this
if(s.gl(s)===0)throw A.f(A.J())
return s.a2(0,s.gl(s)-1)},
v(a,b){var s,r=this,q=r.gl(r)
for(s=0;s<q;++s){if(J.E(r.a2(0,s),b))return!0
if(q!==r.gl(r))throw A.f(A.ab(r))}return!1},
a0(a,b){var s,r,q=this
A.h(q).i("l(Z.E)").a(b)
s=q.gl(q)
for(r=0;r<s;++r){if(!b.$1(q.a2(0,r)))return!1
if(s!==q.gl(q))throw A.f(A.ab(q))}return!0},
K(a,b){var s,r,q=this
A.h(q).i("l(Z.E)").a(b)
s=q.gl(q)
for(r=0;r<s;++r){if(b.$1(q.a2(0,r)))return!0
if(s!==q.gl(q))throw A.f(A.ab(q))}return!1},
ao(a,b){var s,r,q,p=this,o=p.gl(p)
if(b.length!==0){if(o===0)return""
s=A.N(p.a2(0,0))
if(o!==p.gl(p))throw A.f(A.ab(p))
for(r=s,q=1;q<o;++q){r=r+b+A.N(p.a2(0,q))
if(o!==p.gl(p))throw A.f(A.ab(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.N(p.a2(0,q))
if(o!==p.gl(p))throw A.f(A.ab(p))}return r.charCodeAt(0)==0?r:r}},
bn(a,b){return this.ee(0,A.h(this).i("l(Z.E)").a(b))},
aN(a,b,c){var s=A.h(this)
return new A.V(this,s.N(c).i("1(Z.E)").a(b),s.i("@<Z.E>").N(c).i("V<1,2>"))},
W(a,b){var s,r,q,p=this
A.h(p).i("Z.E(Z.E,Z.E)").a(b)
s=p.gl(p)
if(s===0)throw A.f(A.J())
r=p.a2(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a2(0,q))
if(s!==p.gl(p))throw A.f(A.ab(p))}return r},
au(a,b){return A.aK(this,b,null,A.h(this).i("Z.E"))},
b7(a,b){var s=A.r(this,A.h(this).i("Z.E"))
return s},
bI(a){return this.b7(0,!0)}}
A.bM.prototype={
d9(a,b,c,d){var s,r=this.b
A.aF(r,"start")
s=this.c
if(s!=null){A.aF(s,"end")
if(r>s)throw A.f(A.an(r,0,s,"start",null))}},
ghL(){var s=J.a8(this.a),r=this.c
if(r==null||r>s)return s
return r},
git(){var s=J.a8(this.a),r=this.b
if(r>s)return s
return r},
gl(a){var s,r=J.a8(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a2(a,b){var s=this,r=s.git()+b
if(b<0||r>=s.ghL())throw A.f(A.hJ(b,s.gl(0),s,null,"index"))
return J.iT(s.a,r)},
au(a,b){var s,r,q=this
A.aF(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.c8(q.$ti.i("c8<1>"))
return A.aK(q.a,s,r,q.$ti.c)},
cX(a,b){var s,r,q,p=this
A.aF(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.aK(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.aK(p.a,r,q,p.$ti.c)}},
b7(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.u(n),l=m.gl(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jq(0,n):J.uL(0,n)}r=A.bX(s,m.a2(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a2(n,o+q))
if(m.gl(n)<l)throw A.f(A.ab(p))}return r},
bI(a){return this.b7(0,!0)}}
A.at.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=J.u(q),o=p.gl(q)
if(r.b!==o)throw A.f(A.ab(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a2(q,s);++r.c
return!0},
$iG:1}
A.bI.prototype={
gq(a){var s=this.a
return new A.de(s.gq(s),this.b,A.h(this).i("de<1,2>"))},
gl(a){var s=this.a
return s.gl(s)},
gM(a){var s=this.a
return s.gM(s)},
gF(a){var s=this.a
return this.b.$1(s.gF(s))},
gI(a){var s=this.a
return this.b.$1(s.gI(s))},
a2(a,b){var s=this.a
return this.b.$1(s.a2(s,b))}}
A.c7.prototype={$iI:1}
A.de.prototype={
k(){var s=this,r=s.b
if(r.k()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iG:1}
A.V.prototype={
gl(a){return J.a8(this.a)},
a2(a,b){return this.b.$1(J.iT(this.a,b))}}
A.U.prototype={
gq(a){return new A.bO(J.t(this.a),this.b,this.$ti.i("bO<1>"))},
aN(a,b,c){var s=this.$ti
return new A.bI(this,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("bI<1,2>"))}}
A.bO.prototype={
k(){var s,r
for(s=this.a,r=this.b;s.k();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iG:1}
A.bk.prototype={
gq(a){return new A.eQ(J.t(this.a),this.b,B.aD,this.$ti.i("eQ<1,2>"))}}
A.eQ.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
k(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.k();){q.d=null
if(s.k()){q.c=null
p=J.t(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iG:1}
A.dw.prototype={
gq(a){var s=this.a
return new A.fo(s.gq(s),this.b,A.h(this).i("fo<1>"))}}
A.eM.prototype={
gl(a){var s=this.a,r=s.gl(s)
s=this.b
if(r>s)return s
return r},
$iI:1}
A.fo.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iG:1}
A.dx.prototype={
gq(a){return new A.dy(J.t(this.a),this.b,this.$ti.i("dy<1>"))}}
A.dy.prototype={
k(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.k()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iG:1}
A.ci.prototype={
au(a,b){A.dR(b,"count",t.S)
A.aF(b,"count")
return new A.ci(this.a,this.b+b,A.h(this).i("ci<1>"))},
gq(a){var s=this.a
return new A.fl(s.gq(s),this.b,A.h(this).i("fl<1>"))}}
A.dX.prototype={
gl(a){var s=this.a,r=s.gl(s)-this.b
if(r>=0)return r
return 0},
au(a,b){A.dR(b,"count",t.S)
A.aF(b,"count")
return new A.dX(this.a,this.b+b,this.$ti)},
$iI:1}
A.fl.prototype={
k(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.k()
this.b=0
return s.k()},
gn(){return this.a.gn()},
$iG:1}
A.c8.prototype={
gq(a){return B.aD},
gM(a){return!0},
gl(a){return 0},
gF(a){throw A.f(A.J())},
gI(a){throw A.f(A.J())},
a2(a,b){throw A.f(A.an(b,0,0,"index",null))},
v(a,b){return!1},
a0(a,b){this.$ti.i("l(1)").a(b)
return!0},
K(a,b){this.$ti.i("l(1)").a(b)
return!1},
bn(a,b){this.$ti.i("l(1)").a(b)
return this},
aN(a,b,c){this.$ti.N(c).i("1(2)").a(b)
return new A.c8(c.i("c8<0>"))},
au(a,b){A.aF(b,"count")
return this},
b7(a,b){var s=J.jq(0,this.$ti.c)
return s},
bI(a){return this.b7(0,!0)}}
A.eN.prototype={
k(){return!1},
gn(){throw A.f(A.J())},
$iG:1}
A.da.prototype={
gl(a){return J.a8(this.a)},
gM(a){return J.hi(this.a)},
gab(a){return J.hj(this.a)},
gF(a){return new A.v(this.b,J.d4(this.a))},
a2(a,b){return new A.v(b+this.b,J.iT(this.a,b))},
v(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.dJ(s)){A.m(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.aB()
n=J.dP(this.a,p-this.b)
q=n.gq(n)
return q.k()&&J.E(q.gn(),o)}return!1},
au(a,b){A.dR(b,"count",t.S)
A.aF(b,"count")
return new A.da(J.dP(this.a,b),b+this.b,A.h(this).i("da<1>"))},
gq(a){return new A.A(J.t(this.a),this.b,A.h(this).i("A<1>"))}}
A.dW.prototype={
gI(a){var s,r=this.a,q=J.u(r),p=q.gl(r)
if(p<=0)throw A.f(A.J())
s=q.gI(r)
if(p!==q.gl(r))throw A.f(A.ab(this))
return new A.v(p-1+this.b,s)},
v(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.dJ(s)){A.m(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.aB()
q=o-this.b
m=this.a
p=J.u(m)
return q<p.gl(m)&&J.E(p.a2(m,q),n)}return!1},
au(a,b){A.dR(b,"count",t.S)
A.aF(b,"count")
return new A.dW(J.dP(this.a,b),this.b+b,this.$ti)},
$iI:1}
A.A.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.v(this.b+s,this.a.gn()):A.q(A.J())},
$iG:1}
A.ak.prototype={
sl(a,b){throw A.f(A.aL("Cannot change the length of a fixed-length list"))},
p(a,b){A.ae(a).i("ak.E").a(b)
throw A.f(A.aL("Cannot add to a fixed-length list"))}}
A.bN.prototype={
m(a,b,c){A.h(this).i("bN.E").a(c)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
sl(a,b){throw A.f(A.aL("Cannot change the length of an unmodifiable list"))},
p(a,b){A.h(this).i("bN.E").a(b)
throw A.f(A.aL("Cannot add to an unmodifiable list"))},
a5(a,b){A.h(this).i("c(bN.E,bN.E)?").a(b)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
ai(a,b,c,d,e){A.h(this).i("e<bN.E>").a(d)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
az(a,b,c,d){return this.ai(0,b,c,d,0)}}
A.ea.prototype={}
A.aQ.prototype={
gl(a){return J.a8(this.a)},
a2(a,b){var s=this.a,r=J.u(s)
return r.a2(s,r.gl(s)-1-b)}}
A.h5.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.fD.prototype={$r:"+after,before(1,2)",$s:2}
A.fE.prototype={$r:"+borrows,here(1,2)",$s:3}
A.cW.prototype={$r:"+bounds,type(1,2)",$s:4}
A.cr.prototype={$r:"+box,points(1,2)",$s:5}
A.fF.prototype={$r:"+bytes,dictionary(1,2)",$s:6}
A.fG.prototype={$r:"+bytes,number(1,2)",$s:7}
A.fH.prototype={$r:"+dictionary,jpeg(1,2)",$s:8}
A.dE.prototype={$r:"+dots,jpeg(1,2)",$s:9}
A.eg.prototype={$r:"+height,width(1,2)",$s:10}
A.fI.prototype={$r:"+isAfterGap,places(1,2)",$s:11}
A.cs.prototype={$r:"+(1,2,3)",$s:12}
A.fJ.prototype={$r:"+above,number,object(1,2,3)",$s:13}
A.dF.prototype={$r:"+above,page,value(1,2,3)",$s:14}
A.eh.prototype={$r:"+bytes,filter,number(1,2,3)",$s:15}
A.fK.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:16}
A.ct.prototype={$r:"+end,start,text(1,2,3)",$s:17}
A.dG.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:18}
A.dH.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:19}
A.fL.prototype={$r:"+isKnown,isRightToLeft,places(1,2,3)",$s:20}
A.fM.prototype={$r:"+line,picture,rect(1,2,3)",$s:21}
A.fN.prototype={$r:"+start,unicode,width(1,2,3)",$s:22}
A.ei.prototype={$r:"+start,unit,width(1,2,3)",$s:23}
A.fO.prototype={$r:"+at,bottom,isLine,top(1,2,3,4)",$s:24}
A.fP.prototype={$r:"+box,ids,isAfterGap,text(1,2,3,4)",$s:25}
A.fQ.prototype={$r:"+bytes,file,pages,password(1,2,3,4)",$s:26}
A.fR.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:27}
A.fS.prototype={$r:"+end,gaps,origin,start(1,2,3,4)",$s:28}
A.fT.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:29}
A.fU.prototype={$r:"+end,ids,line,mark,start(1,2,3,4,5)",$s:30}
A.fV.prototype={$r:"+isLine,x1,x2,y1,y2(1,2,3,4,5)",$s:31}
A.fW.prototype={$r:"+end,isNumber,next,room,start,word(1,2,3,4,5,6)",$s:32}
A.dU.prototype={
dS(a,b,c){var s=A.h(this)
return A.uS(this,s.c,s.y[1],b,c)},
gM(a){return this.gl(this)===0},
gab(a){return this.gl(this)!==0},
B(a){return A.to(this)},
m(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.ti()},
af(a,b){A.ti()},
C(a,b){A.h(this).i("C<1,2>").a(b)
A.ti()},
gaJ(){return new A.c2(this.iW(),A.h(this).i("c2<a4<1,2>>"))},
iW(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga8(),o=o.gq(o),n=A.h(s),m=n.y[1],n=n.i("a4<1,2>")
case 2:if(!o.k()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.a4(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fO(a,b,c,d){var s=A.x(c,d)
this.a3(0,new A.j7(this,A.h(this).N(c).N(d).i("a4<1,2>(3,4)").a(b),s))
return s},
$iC:1}
A.j7.prototype={
$2(a,b){var s=A.h(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.h(this.a).i("~(1,2)")}}
A.az.prototype={
gl(a){return this.b.length},
geL(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
a3(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geL()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga8(){return new A.dC(this.geL(),this.$ti.i("dC<1>"))},
gaQ(){return new A.dC(this.b,this.$ti.i("dC<2>"))}}
A.dC.prototype={
gl(a){return this.a.length},
gM(a){return 0===this.a.length},
gab(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.co(s,s.length,this.$ti.i("co<1>"))}}
A.co.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iG:1}
A.bW.prototype={
br(){var s=this,r=s.$map
if(r==null){r=new A.dd(s.$ti.i("dd<1,2>"))
A.wH(s.a,r)
s.$map=r}return r},
u(a){return this.br().u(a)},
h(a,b){return this.br().h(0,b)},
a3(a,b){this.$ti.i("~(1,2)").a(b)
this.br().a3(0,b)},
ga8(){var s=this.br()
return new A.a9(s,A.h(s).i("a9<1>"))},
gaQ(){var s=this.br()
return new A.aB(s,A.h(s).i("aB<2>"))},
gl(a){return this.br().a}}
A.dV.prototype={
p(a,b){A.h(this).c.a(b)
A.y3()}}
A.aW.prototype={
gl(a){return this.b},
gM(a){return this.b===0},
gab(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.co(s,s.length,r.$ti.i("co<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
e8(a){return A.b_(this,this.$ti.c)}}
A.b9.prototype={
gl(a){return this.a.length},
gM(a){return this.a.length===0},
gab(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.co(s,s.length,this.$ti.i("co<1>"))},
br(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.dd(o.$ti.i("dd<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.y)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
v(a,b){return this.br().u(b)},
e8(a){return A.b_(this,this.$ti.c)}}
A.hM.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.cd&&this.a.U(0,b.a)&&A.u4(this)===A.u4(b)},
gH(a){return A.hX(this.a,A.u4(this),B.B,B.B)},
B(a){var s=B.a.ao([A.cz(this.$ti.c)],", ")
return this.a.B(0)+" with "+("<"+s+">")}}
A.cd.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.Cb(A.q6(this.a),this.$ti)}}
A.jP.prototype={
$0(){return B.c.bz(1000*this.a.now())},
$S:25}
A.fj.prototype={}
A.kj.prototype={
b6(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.fd.prototype={
B(a){return"Null check operator used on a null value"}}
A.hR.prototype={
B(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ic.prototype={
B(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.jD.prototype={
B(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.eP.prototype={}
A.h_.prototype={
B(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$icT:1}
A.b4.prototype={
B(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.xb(r==null?"unknown":r)+"'"},
$icb:1,
gjK(){return this},
$C:"$1",
$R:1,
$D:null}
A.ho.prototype={$C:"$0",$R:0}
A.hp.prototype={$C:"$2",$R:2}
A.ia.prototype={}
A.i9.prototype={
B(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.xb(s)+"'"}}
A.dS.prototype={
U(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dS))return!1
return this.$_target===b.$_target&&this.a===b.a},
gH(a){return(A.hg(this.a)^A.ff(this.$_target))>>>0},
B(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.i3(this.a)+"'")}}
A.i5.prototype={
B(a){return"RuntimeError: "+this.a}}
A.bx.prototype={
gl(a){return this.a},
gM(a){return this.a===0},
gab(a){return this.a!==0},
ga8(){return new A.a9(this,A.h(this).i("a9<1>"))},
gaQ(){return new A.aB(this,A.h(this).i("aB<2>"))},
gaJ(){return new A.aI(this,A.h(this).i("aI<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.jc(a)},
jc(a){var s=this.d
if(s==null)return!1
return this.cd(this.eh(s,a),a)>=0},
C(a,b){A.h(this).i("C<1,2>").a(b).a3(0,new A.jt(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.jd(b)},
jd(a){var s,r,q=this.d
if(q==null)return null
s=this.eh(q,a)
r=this.cd(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.h(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.eg(s==null?q.b=q.dz():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.eg(r==null?q.c=q.dz():r,b,c)}else q.jf(b,c)},
jf(a,b){var s,r,q,p,o=this,n=A.h(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.dz()
r=o.cQ(a)
q=s[r]
if(q==null)s[r]=[o.dA(a,b)]
else{p=o.cd(q,a)
if(p>=0)q[p].b=b
else q.push(o.dA(a,b))}},
af(a,b){var s=this
if(typeof b=="string")return s.f0(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.f0(s.c,b)
else return s.je(b)},
je(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cQ(a)
r=n[s]
q=o.cd(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.fd(p)
if(r.length===0)delete n[s]
return p.b},
a3(a,b){var s,r,q=this
A.h(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.ab(q))
s=s.c}},
eg(a,b,c){var s,r=A.h(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.dA(b,c)
else s.b=c},
f0(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.fd(s)
delete a[b]
return s.b},
eP(){this.r=this.r+1&1073741823},
dA(a,b){var s=this,r=A.h(s),q=new A.jw(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.eP()
return q},
fd(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.eP()},
cQ(a){return J.bg(a)&1073741823},
eh(a,b){return a[this.cQ(b)]},
cd(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1},
B(a){return A.to(this)},
dz(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$itn:1}
A.jt.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.h(this.a).i("~(1,2)")}}
A.jw.prototype={}
A.a9.prototype={
gl(a){return this.a.a},
gM(a){return this.a.a===0},
gq(a){var s=this.a
return new A.a_(s,s.r,s.e,this.$ti.i("a_<1>"))},
v(a,b){return this.a.u(b)},
a3(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.f(A.ab(s))
r=r.c}}}
A.a_.prototype={
gn(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ab(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iG:1}
A.aB.prototype={
gl(a){return this.a.a},
gM(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aw(s,s.r,s.e,this.$ti.i("aw<1>"))},
a3(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.f(A.ab(s))
r=r.c}}}
A.aw.prototype={
gn(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ab(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iG:1}
A.aI.prototype={
gl(a){return this.a.a},
gM(a){return this.a.a===0},
gq(a){var s=this.a
return new A.f0(s,s.r,s.e,this.$ti.i("f0<1,2>"))}}
A.f0.prototype={
gn(){var s=this.d
s.toString
return s},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ab(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a4(s.a,s.b,r.$ti.i("a4<1,2>"))
r.c=s.c
return!0}},
$iG:1}
A.dd.prototype={
cQ(a){return A.BL(a)&1073741823},
cd(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1}}
A.qW.prototype={
$1(a){return this.a(a)},
$S:74}
A.qX.prototype={
$2(a,b){return this.a(a,b)},
$S:153}
A.qY.prototype={
$1(a){return this.a(A.aq(a))},
$S:185}
A.a5.prototype={
B(a){return this.fb(!1)},
fb(a){var s,r,q,p,o,n=this.hQ(),m=this.ct(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.vf(o):l+A.N(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hQ(){var s,r=this.$s
while($.lH.length<=r)B.a.p($.lH,null)
s=$.lH[r]
if(s==null){s=this.hu()
B.a.m($.lH,r,s)}return s},
hu(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.jp(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.ym(j,!1,k)
j.$flags=3
return j}}
A.b2.prototype={
ct(){return[this.a,this.b]},
U(a,b){if(b==null)return!1
return b instanceof A.b2&&this.$s===b.$s&&J.E(this.a,b.a)&&J.E(this.b,b.b)},
gH(a){return A.hX(this.$s,this.a,this.b,B.B)}}
A.aR.prototype={
ct(){return[this.a,this.b,this.c]},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.aR&&s.$s===b.$s&&J.E(s.a,b.a)&&J.E(s.b,b.b)&&J.E(s.c,b.c)},
gH(a){var s=this
return A.hX(s.$s,s.a,s.b,s.c)}}
A.bd.prototype={
ct(){return this.a},
U(a,b){if(b==null)return!1
return b instanceof A.bd&&this.$s===b.$s&&A.zc(this.a,b.a)},
gH(a){return A.hX(this.$s,A.K(this.a),B.B,B.B)}}
A.dc.prototype={
B(a){return"RegExp/"+this.a+"/"+this.b.flags},
geQ(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.uN(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
hv(){var s,r=this.a
if(!B.h.v(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cL(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fy(s)},
dQ(a,b,c){var s=b.length
if(c>s)throw A.f(A.an(c,0,s,null,null))
return new A.ig(this,b,c)},
cA(a,b){return this.dQ(0,b,0)},
eD(a,b){var s,r=this.geQ()
if(r==null)r=A.h6(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fy(s)},
$ijK:1,
$iyG:1}
A.fy.prototype={
gd3(){return this.b.index},
gbO(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ibY:1,
$ifh:1}
A.ig.prototype={
gq(a){return new A.eb(this.a,this.b,this.c)}}
A.eb.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
k(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.eD(l,s)
if(p!=null){m.d=p
o=p.gbO()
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
$iG:1}
A.fn.prototype={
gbO(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.f(A.jU(b,null))
return this.c},
$ibY:1,
gd3(){return this.a}}
A.iv.prototype={
gq(a){return new A.iw(this.a,this.b,this.c)},
gF(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.fn(r,s)
throw A.f(A.J())}}
A.iw.prototype={
k(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fn(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iG:1}
A.kZ.prototype={
c6(){var s=this.b
if(s===this)throw A.f(A.ju(""))
return s}}
A.cN.prototype={
gap(a){return B.e3},
cF(a,b,c){A.bQ(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fp(a){return this.cF(a,0,null)},
fn(a,b,c){A.bQ(a,b,c)
if(c==null)c=B.b.a6(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cE(a,b,c){A.bQ(a,b,c)
if(c==null)c=B.b.a6(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fo(a){return this.cE(a,0,null)},
cD(a,b,c){A.bQ(a,b,c)
c=B.b.a6(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fl(a){return this.cD(a,0,null)},
iG(a,b,c){A.bQ(a,b,c)
c=B.b.a6(a.byteLength-b,8)
return new Float64Array(a,b,c)},
fm(a){return this.iG(a,0,null)},
cC(a,b,c){A.bQ(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
fj(a){return this.cC(a,0,null)},
$iaa:1,
$icN:1,
$ieu:1}
A.e2.prototype={$ie2:1}
A.f8.prototype={
gJ(a){if(((a.$flags|0)&2)!==0)return new A.iC(a.buffer)
else return a.buffer},
i2(a,b,c,d){var s=A.an(b,0,c,d,null)
throw A.f(s)},
eq(a,b,c,d){if(b>>>0!==b||b>c)this.i2(a,b,c,d)}}
A.iC.prototype={
cF(a,b,c){var s=A.uU(this.a,b,c)
s.$flags=3
return s},
fp(a){return this.cF(0,0,null)},
fn(a,b,c){var s=A.yt(this.a,b,c)
s.$flags=3
return s},
cE(a,b,c){var s=A.yu(this.a,b,c)
s.$flags=3
return s},
fo(a){return this.cE(0,0,null)},
cD(a,b,c){var s=A.yr(this.a,b,c)
s.$flags=3
return s},
fl(a){return this.cD(0,0,null)},
fm(a){var s=A.ys(this.a,0,null)
s.$flags=3
return s},
cC(a,b,c){var s=A.yp(this.a,b,c)
s.$flags=3
return s},
fj(a){return this.cC(0,0,null)},
$ieu:1}
A.f2.prototype={
gap(a){return B.e4},
$iaa:1,
$itg:1}
A.aP.prototype={
gl(a){return a.length},
f4(a,b,c,d,e){var s,r,q=a.length
this.eq(a,b,q,"start")
this.eq(a,c,q,"end")
if(b>c)throw A.f(A.an(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.b3(e,null))
r=d.length
if(r-e<s)throw A.f(A.M("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaO:1,
$ibm:1}
A.cO.prototype={
h(a,b){A.cv(b,a,a.length)
return a[b]},
m(a,b,c){A.a3(c)
a.$flags&2&&A.k(a)
A.cv(b,a,a.length)
a[b]=c},
ai(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.k(a,5)
if(t.dQ.b(d)){this.f4(a,b,c,d,e)
return}this.ef(a,b,c,d,e)},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
$iI:1,
$ie:1,
$ii:1}
A.bn.prototype={
m(a,b,c){A.m(c)
a.$flags&2&&A.k(a)
A.cv(b,a,a.length)
a[b]=c},
ai(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.k(a,5)
if(t.aj.b(d)){this.f4(a,b,c,d,e)
return}this.ef(a,b,c,d,e)},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
$iI:1,
$ie:1,
$ii:1}
A.f3.prototype={
gap(a){return B.e5},
ah(a,b,c){return new Float32Array(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ijc:1}
A.f4.prototype={
gap(a){return B.e6},
ah(a,b,c){return new Float64Array(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ijd:1}
A.f5.prototype={
gap(a){return B.e7},
h(a,b){A.cv(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int16Array(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ijl:1}
A.f6.prototype={
gap(a){return B.e8},
h(a,b){A.cv(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int32Array(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ijm:1}
A.f7.prototype={
gap(a){return B.e9},
h(a,b){A.cv(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int8Array(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ijn:1}
A.f9.prototype={
gap(a){return B.eb},
h(a,b){A.cv(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint16Array(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ikl:1}
A.fa.prototype={
gap(a){return B.ec},
h(a,b){A.cv(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint32Array(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ie9:1}
A.fb.prototype={
gap(a){return B.ed},
gl(a){return a.length},
h(a,b){A.cv(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.c4(b,c,a.length)))},
$iaa:1,
$ikm:1}
A.df.prototype={
gap(a){return B.ee},
gl(a){return a.length},
h(a,b){A.cv(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8Array(a.subarray(b,A.c4(b,c,a.length)))},
cn(a,b){return this.ah(a,b,null)},
$iaa:1,
$idf:1,
$iX:1}
A.fz.prototype={}
A.fA.prototype={}
A.fB.prototype={}
A.fC.prototype={}
A.bK.prototype={
i(a){return A.h3(v.typeUniverse,this,a)},
N(a){return A.vL(v.typeUniverse,this,a)}}
A.il.prototype={}
A.iz.prototype={
B(a){return A.b7(this.a,null)}}
A.ik.prototype={
B(a){return this.a}}
A.ej.prototype={$ick:1}
A.kV.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:61}
A.kU.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:145}
A.kW.prototype={
$0(){this.a.$0()},
$S:58}
A.kX.prototype={
$0(){this.a.$0()},
$S:58}
A.mb.prototype={
hh(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.eo(new A.mc(this,b),0),a)
else throw A.f(A.aL("`setTimeout()` not found."))},
fz(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.aL("Canceling a timer."))}}
A.mc.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:5}
A.ih.prototype={
dT(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.el(a)
else{s=r.a
if(q.i("d8<1>").b(a))s.ep(a)
else s.eu(a)}},
dU(a,b){var s
if(b==null)b=A.j_(a)
s=this.a
if(this.b)s.di(new A.bv(a,b))
else s.de(new A.bv(a,b))}}
A.mR.prototype={
$1(a){return this.a.$2(0,a)},
$S:32}
A.mS.prototype={
$2(a,b){this.a.$2(1,new A.eP(a,t.l.a(b)))},
$S:116}
A.pW.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:120}
A.cu.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
ii(a,b){var s,r,q
a=A.m(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
k(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.k()){o.b=s.gn()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.ii(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.vF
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
o.a=A.vF
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.M("sync*"))}return!1},
fg(a){var s,r,q=this
if(a instanceof A.c2){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.t(a)
return 2}},
$iG:1}
A.c2.prototype={
gq(a){return new A.cu(this.a(),this.$ti.i("cu<1>"))}}
A.bv.prototype={
B(a){return A.N(this.a)},
$iah:1,
gbZ(){return this.b}}
A.ij.prototype={
dU(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.de(A.Al(a,b))},
fA(a){return this.dU(a,null)}}
A.fr.prototype={
dT(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.el(r.i("1/").a(a))}}
A.dA.prototype={
jq(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dL(s,t.iW.a(this.d),a.a,t.y,t.K)},
j3(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.ij(l,q,m,a.b,o,n,t.l)
else p=l.dL(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aE(s))){if((r.c&1)!==0)throw A.f(A.b3("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.b3("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aM.prototype={
fT(a,b,c){var s,r,q,p=this.$ti
p.N(c).i("1/(2)").a(a)
s=$.ar
if(s===B.H){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.f(A.d5(b,"onError",u.c))}else{r=p.c
a=s.f_(s,c.i("@<0/>").N(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.B8(b,s)}q=new A.aM(s,c.i("aM<0>"))
r=b==null?1:3
this.dd(new A.dA(q,r,a,b,p.i("@<1>").N(c).i("dA<1,2>")))
return q},
fa(a,b,c){var s,r=this.$ti
r.N(c).i("1/(2)").a(a)
s=new A.aM($.ar,c.i("aM<0>"))
this.dd(new A.dA(s,19,a,b,r.i("@<1>").N(c).i("dA<1,2>")))
return s},
ip(a){this.a=this.a&1|16
this.c=a},
cq(a){this.a=a.a&30|this.a&1
this.c=a.c},
dd(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.j_.a(r.c)
if((s.a&24)===0){s.dd(a)
return}r.cq(s)}q=r.b
q.c7(q,new A.l2(r,a))}},
eV(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.j_.a(m.c)
if((n.a&24)===0){n.eV(a)
return}m.cq(n)}l.a=m.cz(a)
s=m.b
s.c7(s,new A.l6(l,m))}},
cw(){var s=t.F.a(this.c)
this.c=null
return this.cz(s)},
cz(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
eu(a){var s,r=this
r.$ti.c.a(a)
s=r.cw()
r.a=8
r.c=a
A.ed(r,s)},
ht(a){var s=this.cw()
this.cq(a)
A.ed(this,s)},
di(a){var s=this.cw()
this.ip(a)
A.ed(this,s)},
el(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("d8<1>").b(a)){this.ep(a)
return}this.hk(a)},
hk(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.c7(s,new A.l4(r,a))},
ep(a){A.tz(this.$ti.i("d8<1>").a(a),this,!1)
return},
de(a){var s
this.a^=2
s=this.b
s.c7(s,new A.l3(this,a))},
$id8:1}
A.l2.prototype={
$0(){A.ed(this.a,this.b)},
$S:5}
A.l6.prototype={
$0(){A.ed(this.b,this.a.a)},
$S:5}
A.l5.prototype={
$0(){A.tz(this.a.a,this.b,!0)},
$S:5}
A.l4.prototype={
$0(){this.a.eu(this.b)},
$S:5}
A.l3.prototype={
$0(){this.a.di(this.b)},
$S:5}
A.l9.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dM(p,t.mY.a(q.d),t.z)}catch(o){s=A.aE(o)
r=A.dL(o)
if(k.c&&t.A.a(k.b.a.c).a===s){q=k.a
q.c=t.A.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.j_(q)
n=k.a
n.c=new A.bv(q,p)
q=n}q.b=!0
return}if(j instanceof A.aM&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.A.a(j.c)
q.b=!0}return}if(j instanceof A.aM){m=k.b.a
l=new A.aM(m.b,m.$ti)
j.fT(new A.la(l,m),new A.lb(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:5}
A.la.prototype={
$1(a){this.a.ht(this.b)},
$S:61}
A.lb.prototype={
$2(a,b){A.h6(a)
t.l.a(b)
this.a.di(new A.bv(a,b))},
$S:121}
A.l8.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dL(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aE(k)
r=A.dL(k)
q=s
p=r
if(p==null)p=A.j_(q)
o=this.a
o.c=new A.bv(q,p)
o.b=!0}},
$S:5}
A.l7.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.A.a(l.a.a.c)
p=l.b
if(p.a.jq(s)&&p.a.e!=null){p.c=p.a.j3(s)
p.b=!1}}catch(o){r=A.aE(o)
q=A.dL(o)
p=t.A.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.j_(p)
m=l.b
m.c=new A.bv(p,n)
p=m}p.b=!0}},
$S:5}
A.ii.prototype={}
A.iu.prototype={}
A.kE.prototype={
jB(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.dM(o,a,t.o)
return q}catch(p){s=A.aE(p)
r=A.dL(p)
o.dt(o,s,r)}},
ft(a,b){return new A.kG(this,this.eZ(this,b.i("0()").a(a),b),b)},
iH(a){return new A.kF(this,this.eZ(this,t.M.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.gjR(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
dt(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.Bc(b,c)
return}r=s.gea()
q=r.gjO()
p=$.ar
try{$.ar=q
s.j2(r,r.gdD(),a,b,c)
$.ar=p}catch(m){o=A.aE(m)
n=A.dL(m)
$.ar=p
l=b===o?c:n
q.dt(r,o,l)}},
dM(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.ar
if(r===a)return b.$0()
s=r
$.ar=a
try{r=b.$0()
return r}finally{$.ar=s}q=null.gea()
return null.jP(q,q.gdD(),a,b)},
dL(a,b,c,d,e){var s,r,q
d.i("@<0>").N(e).i("1(2)").a(b)
e.a(c)
r=$.ar
if(r===a)return b.$1(c)
s=r
$.ar=a
try{r=b.$1(c)
return r}finally{$.ar=s}q=null.gea()
return null.j2(q,q.gdD(),a,b,c)},
ij(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").N(f).N(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.ar
if(r===a)return b.$2(c,d)
s=r
$.ar=a
try{r=b.$2(c,d)
return r}finally{$.ar=s}q=null.gea()
return null.jQ(q,q.gdD(),a,b,c,d)},
eZ(a,b,c){c.i("0()").a(b)
return b},
f_(a,b,c,d){c.i("@<0>").N(d).i("1(2)").a(b)
return b},
eY(a,b,c,d,e){c.i("@<0>").N(d).N(e).i("1(2,3)").a(b)
return b},
hM(a,b,c){return null},
c7(a,b){A.Bd(a,t.M.a(b))
return},
ez(a,b,c){t.M.a(c)
return A.vq(b,B.H!==a?a.ft(c,t.o):c)}}
A.kG.prototype={
$0(){var s=this.a
return s.dM(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.kF.prototype={
$0(){return this.a.jB(this.b)},
$S:5}
A.p9.prototype={
$0(){A.y9(this.a,this.b)},
$S:5}
A.ee.prototype={
gl(a){return this.a},
gM(a){return this.a===0},
gab(a){return this.a!==0},
ga8(){return new A.dB(this,this.$ti.i("dB<1>"))},
gaQ(){var s=this.$ti
return A.jA(new A.dB(this,s.i("dB<1>")),new A.lj(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.hx(a)},
hx(a){var s=this.d
if(s==null)return!1
return this.bp(this.eE(s,a),a)>=0},
C(a,b){this.$ti.i("C<1,2>").a(b).a3(0,new A.li(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.tA(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.tA(q,b)
return r}else return this.hU(b)},
hU(a){var s,r,q=this.d
if(q==null)return null
s=this.eE(q,a)
r=this.bp(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.ek(s==null?m.b=A.tB():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.ek(r==null?m.c=A.tB():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.tB()
p=A.hg(b)&1073741823
o=q[p]
if(o==null){A.tC(q,p,[b,c]);++m.a
m.e=null}else{n=m.bp(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c1(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c1(s.c,b)
else return s.dK(b)},
dK(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.hg(a)&1073741823
r=n[s]
q=o.bp(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
a3(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.ew()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.ab(m))}},
ew(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.bX(i.a,null,!1,t.z)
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
ek(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.tC(a,b,c)},
c1(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.tA(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
eE(a,b){return a[A.hg(b)&1073741823]}}
A.lj.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.li.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ef.prototype={
bp(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.dB.prototype={
gl(a){return this.a.a},
gM(a){return this.a.a===0},
gab(a){return this.a.a!==0},
gq(a){var s=this.a
return new A.fv(s,s.ew(),this.$ti.i("fv<1>"))},
v(a,b){return this.a.u(b)}}
A.fv.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.ab(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iG:1}
A.bB.prototype={
eR(){return new A.bB(A.h(this).i("bB<1>"))},
gq(a){var s=this,r=new A.cp(s,s.r,A.h(s).i("cp<1>"))
r.c=s.e
return r},
gl(a){return this.a},
gM(a){return this.a===0},
gab(a){return this.a!==0},
v(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.nF.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.nF.a(r[b])!=null}else return this.hw(b)},
hw(a){var s=this.d
if(s==null)return!1
return this.bp(s[this.dj(a)],a)>=0},
gF(a){var s=this.e
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
gI(a){var s=this.f
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.ej(s==null?q.b=A.tE():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.ej(r==null?q.c=A.tE():r,b)}else return q.hi(b)},
hi(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.tE()
r=p.dj(a)
q=s[r]
if(q==null)s[r]=[p.dh(a)]
else{if(p.bp(q,a)>=0)return!1
q.push(p.dh(a))}return!0},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c1(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c1(s.c,b)
else return s.dK(b)},
dK(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.dj(a)
r=n[s]
q=o.bp(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.es(p)
return!0},
ej(a,b){A.h(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.dh(b)
return!0},
c1(a,b){var s
if(a==null)return!1
s=t.nF.a(a[b])
if(s==null)return!1
this.es(s)
delete a[b]
return!0},
er(){this.r=this.r+1&1073741823},
dh(a){var s,r=this,q=new A.im(A.h(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.er()
return q},
es(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.er()},
dj(a){return J.bg(a)&1073741823},
bp(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1},
$iuP:1}
A.im.prototype={}
A.cp.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.ab(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iG:1}
A.H.prototype={
gq(a){return new A.at(a,this.gl(a),A.ae(a).i("at<H.E>"))},
a2(a,b){return this.h(a,b)},
gM(a){return this.gl(a)===0},
gab(a){return!this.gM(a)},
gF(a){if(this.gl(a)===0)throw A.f(A.J())
return this.h(a,0)},
gI(a){if(this.gl(a)===0)throw A.f(A.J())
return this.h(a,this.gl(a)-1)},
v(a,b){var s,r=this.gl(a)
for(s=0;s<r;++s){if(J.E(this.h(a,s),b))return!0
if(r!==this.gl(a))throw A.f(A.ab(a))}return!1},
a0(a,b){var s,r
A.ae(a).i("l(H.E)").a(b)
s=this.gl(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gl(a))throw A.f(A.ab(a))}return!0},
K(a,b){var s,r
A.ae(a).i("l(H.E)").a(b)
s=this.gl(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gl(a))throw A.f(A.ab(a))}return!1},
ao(a,b){var s
if(this.gl(a)===0)return""
s=A.tu("",a,b)
return s.charCodeAt(0)==0?s:s},
bn(a,b){var s=A.ae(a)
return new A.U(a,s.i("l(H.E)").a(b),s.i("U<H.E>"))},
aN(a,b,c){var s=A.ae(a)
return new A.V(a,s.N(c).i("1(H.E)").a(b),s.i("@<H.E>").N(c).i("V<1,2>"))},
cH(a,b,c){var s=A.ae(a)
return new A.bk(a,s.N(c).i("e<1>(H.E)").a(b),s.i("@<H.E>").N(c).i("bk<1,2>"))},
W(a,b){var s,r,q,p=this
A.ae(a).i("H.E(H.E,H.E)").a(b)
s=p.gl(a)
if(s===0)throw A.f(A.J())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gl(a))throw A.f(A.ab(a))}return r},
bH(a,b,c,d){var s,r,q
d.a(b)
A.ae(a).N(d).i("1(1,H.E)").a(c)
s=this.gl(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gl(a))throw A.f(A.ab(a))}return r},
au(a,b){return A.aK(a,b,null,A.ae(a).i("H.E"))},
cX(a,b){return A.aK(a,0,A.ha(b,"count",t.S),A.ae(a).i("H.E"))},
b7(a,b){var s,r,q,p,o=this
if(o.gM(a)){s=J.jq(0,A.ae(a).i("H.E"))
return s}r=o.h(a,0)
q=A.bX(o.gl(a),r,!0,A.ae(a).i("H.E"))
for(p=1;p<o.gl(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bI(a){return this.b7(a,!0)},
p(a,b){var s
A.ae(a).i("H.E").a(b)
s=this.gl(a)
this.sl(a,s+1)
this.m(a,s,b)},
cG(a,b){return new A.c5(a,A.ae(a).i("@<H.E>").N(b).i("c5<1,2>"))},
a5(a,b){var s,r=A.ae(a)
r.i("c(H.E,H.E)?").a(b)
s=b==null?A.BJ():b
A.i8(a,0,this.gl(a)-1,s,r.i("H.E"))},
ah(a,b,c){var s,r=this.gl(a)
if(c==null)c=r
A.bq(b,c,r)
s=A.r(this.bJ(a,b,c),A.ae(a).i("H.E"))
return s},
bJ(a,b,c){A.bq(b,c,this.gl(a))
return A.aK(a,b,c,A.ae(a).i("H.E"))},
aC(a,b,c,d){var s,r,q=A.ae(a)
q.i("H.E?").a(d)
s=d==null?q.i("H.E").a(d):d
A.bq(b,c,this.gl(a))
for(r=b;r<c;++r)this.m(a,r,s)},
ai(a,b,c,d,e){var s,r,q,p,o
A.ae(a).i("e<H.E>").a(d)
A.bq(b,c,this.gl(a))
s=c-b
if(s===0)return
A.aF(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dP(d,e).b7(0,!1)
r=0}p=J.u(q)
if(r+s>p.gl(q))throw A.f(A.uJ())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
bQ(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gl(a);++s)if(J.E(this.h(a,s),b))return s
return-1},
aM(a,b){return this.bQ(a,b,0)},
bo(a,b,c){var s,r
A.ae(a).i("e<H.E>").a(c)
if(t.j.b(c))this.az(a,b,b+c.length,c)
else for(s=J.t(c);s.k();b=r){r=b+1
this.m(a,b,s.gn())}},
gfS(a){return new A.aQ(a,A.ae(a).i("aQ<H.E>"))},
B(a){return A.tk(a,"[","]")},
$iI:1,
$ie:1,
$ii:1}
A.S.prototype={
dS(a,b,c){var s=A.h(this)
return A.uS(this,s.i("S.K"),s.i("S.V"),b,c)},
a3(a,b){var s,r,q,p=A.h(this)
p.i("~(S.K,S.V)").a(b)
for(s=this.ga8(),s=s.gq(s),p=p.i("S.V");s.k();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
C(a,b){A.h(this).i("C<S.K,S.V>").a(b).a3(0,new A.jx(this))},
fW(a,b,c){var s,r=this,q=A.h(r)
q.i("S.K").a(a)
q.i("S.V(S.V)").a(b)
q.i("S.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("S.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.f(A.d5(a,"key","Key not in map."))},
gaJ(){var s=this.ga8(),r=A.h(this).i("a4<S.K,S.V>"),q=A.h(s)
return A.jA(s,q.N(r).i("1(e.E)").a(new A.jy(this)),q.i("e.E"),r)},
fO(a,b,c,d){var s,r,q,p,o,n=A.h(this)
n.N(c).N(d).i("a4<1,2>(S.K,S.V)").a(b)
s=A.x(c,d)
for(r=this.ga8(),r=r.gq(r),n=n.i("S.V");r.k();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
cg(a,b){var s,r,q,p,o,n=this,m=A.h(n)
m.i("l(S.K,S.V)").a(b)
s=A.b([],m.i("z<S.K>"))
for(r=n.ga8(),r=r.gq(r),m=m.i("S.V");r.k();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.y)(s),++o)n.af(0,s[o])},
u(a){return this.ga8().v(0,a)},
gl(a){var s=this.ga8()
return s.gl(s)},
gM(a){var s=this.ga8()
return s.gM(s)},
gab(a){var s=this.ga8()
return s.gab(s)},
gaQ(){return new A.fw(this,A.h(this).i("fw<S.K,S.V>"))},
B(a){return A.to(this)},
$iC:1}
A.jx.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.i("S.K").a(a),r.i("S.V").a(b))},
$S(){return A.h(this.a).i("~(S.K,S.V)")}}
A.jy.prototype={
$1(a){var s=this.a,r=A.h(s)
r.i("S.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("S.V").a(s)
return new A.a4(a,s,r.i("a4<S.K,S.V>"))},
$S(){return A.h(this.a).i("a4<S.K,S.V>(S.K)")}}
A.jz.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.N(a)
r.a=(r.a+=s)+": "
s=A.N(b)
r.a+=s},
$S:57}
A.fw.prototype={
gl(a){var s=this.a
return s.gl(s)},
gM(a){var s=this.a
return s.gM(s)},
gab(a){var s=this.a
return s.gab(s)},
gF(a){var s=this.a,r=s.ga8()
r=s.h(0,r.gF(r))
return r==null?this.$ti.y[1].a(r):r},
gI(a){var s=this.a,r=s.ga8()
r=s.h(0,r.gI(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga8()
return new A.fx(r.gq(r),s,this.$ti.i("fx<1,2>"))}}
A.fx.prototype={
k(){var s=this,r=s.a
if(r.k()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iG:1}
A.ch.prototype={
gM(a){return this.gl(this)===0},
gab(a){return this.gl(this)!==0},
C(a,b){var s
for(s=J.t(A.h(this).i("e<1>").a(b));s.k();)this.p(0,s.gn())},
iM(a){var s
for(s=J.t(a);s.k();)if(!this.v(0,s.gn()))return!1
return!0},
bw(a){var s,r,q=this.e8(0)
for(s=this.gq(this);s.k();){r=s.gn()
if(a.v(0,r))q.af(0,r)}return q},
aN(a,b,c){var s=A.h(this)
return new A.c7(this,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("c7<1,2>"))},
B(a){return A.tk(this,"{","}")},
bn(a,b){var s=A.h(this)
return new A.U(this,s.i("l(1)").a(b),s.i("U<1>"))},
W(a,b){var s,r
A.h(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.k())throw A.f(A.J())
r=s.gn()
while(s.k())r=b.$2(r,s.gn())
return r},
a0(a,b){var s
A.h(this).i("l(1)").a(b)
for(s=this.gq(this);s.k();)if(!b.$1(s.gn()))return!1
return!0},
K(a,b){var s
A.h(this).i("l(1)").a(b)
for(s=this.gq(this);s.k();)if(b.$1(s.gn()))return!0
return!1},
au(a,b){return A.vo(this,b,A.h(this).c)},
gF(a){var s=this.gq(this)
if(!s.k())throw A.f(A.J())
return s.gn()},
gI(a){var s,r=this.gq(this)
if(!r.k())throw A.f(A.J())
do s=r.gn()
while(r.k())
return s},
a2(a,b){var s,r
A.aF(b,"index")
s=this.gq(this)
for(r=b;s.k();){if(r===0)return s.gn();--r}throw A.f(A.hJ(b,b-r,this,null,"index"))},
$iI:1,
$ie:1,
$iaJ:1}
A.fY.prototype={
bw(a){var s,r,q,p=this,o=p.eR()
for(s=A.aD(p,p.r,A.h(p).c),r=s.$ti.c;s.k();){q=s.d
if(q==null)q=r.a(q)
if(!a.v(0,q))o.p(0,q)}return o},
e8(a){var s=this.eR()
s.C(0,this)
return s}}
A.iB.prototype={
ae(a){var s,r,q=a.length,p=A.bq(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.f(A.d5(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.iA.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bq(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.f(A.je("Invalid value in input: "+p,null,null))
return this.hz(a,0,r)}}return A.bL(a,0,r)},
hz(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.bZ((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.hn.prototype={$ic_:1}
A.ex.prototype={}
A.aA.prototype={
c_(a){A.h(this).i("c_<aA.T>").a(a)
throw A.f(A.aL("This converter does not support chunked conversions: "+this.B(0)))}}
A.hu.prototype={}
A.jg.prototype={
B(a){return"element"}}
A.hA.prototype={
hy(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.ba("")
if(r>b)q.a+=B.h.bb(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.bb(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.hS.prototype={
ad(a){var s
t.L.a(a)
s=B.cd.ae(a)
return s}}
A.hU.prototype={}
A.hT.prototype={}
A.ie.prototype={
ae(a){var s,r,q,p=a.length,o=A.bq(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.me(s)
if(r.hR(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dP()}return B.e.ah(s,0,r.b)}}
A.me.prototype={
dP(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.k(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
iC(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.k(r)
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
return!0}else{n.dP()
return!1}},
hR(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.k(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.iC(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.dP()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.k(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.k(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.ht.prototype={
$0(){var s=this
return A.q(A.b3("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:55}
A.bi.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.bi&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gH(a){return A.hX(this.a,this.b,B.B,B.B)},
ac(a,b){var s
t.cs.a(b)
s=B.b.ac(this.a,b.a)
if(s!==0)return s
return B.b.ac(this.b,b.b)},
jH(){var s=this
if(s.c)return s
return new A.bi(s.a,s.b,!0)},
B(a){var s=this,r=A.uD(A.i2(s)),q=A.c6(A.vd(s)),p=A.c6(A.v9(s)),o=A.c6(A.va(s)),n=A.c6(A.vc(s)),m=A.c6(A.ve(s)),l=A.j8(A.vb(s)),k=s.b,j=k===0?"":A.j8(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
jG(){var s=this,r=A.i2(s)>=-9999&&A.i2(s)<=9999?A.uD(A.i2(s)):A.y6(A.i2(s)),q=A.c6(A.vd(s)),p=A.c6(A.v9(s)),o=A.c6(A.va(s)),n=A.c6(A.vc(s)),m=A.c6(A.ve(s)),l=A.j8(A.vb(s)),k=s.b,j=k===0?"":A.j8(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ibh:1}
A.cE.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.cE&&this.a===b.a},
gH(a){return B.b.gH(this.a)},
ac(a,b){return B.b.ac(this.a,t.jS.a(b).a)},
B(a){var s,r,q,p,o,n=this.a,m=B.b.a6(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.b.a6(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.b.a6(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.h.bT(B.b.B(n%1e6),6,"0")},
$ibh:1}
A.l0.prototype={
B(a){return this.b2()}}
A.ah.prototype={
gbZ(){return A.yA(this)}}
A.hl.prototype={
B(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.jb(s)
return"Assertion failed"}}
A.ck.prototype={}
A.bG.prototype={
gdn(){return"Invalid argument"+(!this.a?"(s)":"")},
gdm(){return""},
B(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.N(p),n=s.gdn()+q+o
if(!s.a)return n
return n+s.gdm()+": "+A.jb(s.ge_())},
ge_(){return this.b}}
A.cg.prototype={
ge_(){return A.iD(this.b)},
gdn(){return"RangeError"},
gdm(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.N(q):""
else if(q==null)s=": Not greater than or equal to "+A.N(r)
else if(q>r)s=": Not in inclusive range "+A.N(r)+".."+A.N(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.N(r)
return s}}
A.hI.prototype={
ge_(){return A.m(this.b)},
gdn(){return"RangeError"},
gdm(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$icg:1,
gl(a){return this.f}}
A.fp.prototype={
B(a){return"Unsupported operation: "+this.a}}
A.ib.prototype={
B(a){return"UnimplementedError: "+this.a}}
A.dv.prototype={
B(a){return"Bad state: "+this.a}}
A.hr.prototype={
B(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.jb(s)+"."}}
A.hY.prototype={
B(a){return"Out of Memory"},
gbZ(){return null},
$iah:1}
A.fm.prototype={
B(a){return"Stack Overflow"},
gbZ(){return null},
$iah:1}
A.l1.prototype={
B(a){return"Exception: "+this.a}}
A.ca.prototype={
B(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.h.bb(e,0,75)+"..."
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
k=""}return g+l+B.h.bb(e,i,j)+k+"\n"+B.h.a4(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.N(f)+")"):g}}
A.e.prototype={
cG(a,b){return A.dT(this,A.h(this).i("e.E"),b)},
aN(a,b,c){var s=A.h(this)
return A.jA(this,s.N(c).i("1(e.E)").a(b),s.i("e.E"),c)},
bn(a,b){var s=A.h(this)
return new A.U(this,s.i("l(e.E)").a(b),s.i("U<e.E>"))},
cH(a,b,c){var s=A.h(this)
return new A.bk(this,s.N(c).i("e<1>(e.E)").a(b),s.i("@<e.E>").N(c).i("bk<1,2>"))},
v(a,b){var s
for(s=this.gq(this);s.k();)if(J.E(s.gn(),b))return!0
return!1},
W(a,b){var s,r
A.h(this).i("e.E(e.E,e.E)").a(b)
s=this.gq(this)
if(!s.k())throw A.f(A.J())
r=s.gn()
while(s.k())r=b.$2(r,s.gn())
return r},
bH(a,b,c,d){var s,r
d.a(b)
A.h(this).N(d).i("1(1,e.E)").a(c)
for(s=this.gq(this),r=b;s.k();)r=c.$2(r,s.gn())
return r},
a0(a,b){var s
A.h(this).i("l(e.E)").a(b)
for(s=this.gq(this);s.k();)if(!b.$1(s.gn()))return!1
return!0},
ao(a,b){var s,r,q=this.gq(this)
if(!q.k())return""
s=J.cB(q.gn())
if(!q.k())return s
if(b.length===0){r=s
do r+=J.cB(q.gn())
while(q.k())}else{r=s
do r=r+b+J.cB(q.gn())
while(q.k())}return r.charCodeAt(0)==0?r:r},
K(a,b){var s
A.h(this).i("l(e.E)").a(b)
for(s=this.gq(this);s.k();)if(b.$1(s.gn()))return!0
return!1},
b7(a,b){var s=A.h(this).i("e.E")
if(b)s=A.r(this,s)
else{s=A.r(this,s)
s.$flags=1
s=s}return s},
bI(a){return this.b7(0,!0)},
gl(a){var s,r=this.gq(this)
for(s=0;r.k();)++s
return s},
gM(a){return!this.gq(this).k()},
gab(a){return!this.gM(this)},
jD(a,b){var s=A.h(this)
return new A.dx(this,s.i("l(e.E)").a(b),s.i("dx<e.E>"))},
au(a,b){return A.vo(this,b,A.h(this).i("e.E"))},
gF(a){var s=this.gq(this)
if(!s.k())throw A.f(A.J())
return s.gn()},
gI(a){var s,r=this.gq(this)
if(!r.k())throw A.f(A.J())
do s=r.gn()
while(r.k())
return s},
iZ(a,b,c){var s,r=A.h(this)
r.i("l(e.E)").a(b)
r.i("e.E()?").a(c)
for(r=this.gq(this);r.k();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a2(a,b){var s,r
A.aF(b,"index")
s=this.gq(this)
for(r=b;s.k();){if(r===0)return s.gn();--r}throw A.f(A.hJ(b,b-r,this,null,"index"))},
B(a){return A.ye(this,"(",")")}}
A.fu.prototype={
a2(a,b){var s=this.a
if(0>b||b>=s)A.q(A.hJ(b,s,this,null,"index"))
return this.b.$1(b)},
gl(a){return this.a}}
A.a4.prototype={
B(a){return"MapEntry("+A.N(this.a)+": "+A.N(this.b)+")"}}
A.aC.prototype={
gH(a){return A.p.prototype.gH.call(this,0)},
B(a){return"null"}}
A.p.prototype={$ip:1,
U(a,b){return this===b},
gH(a){return A.ff(this)},
B(a){return"Instance of '"+A.i3(this)+"'"},
gap(a){return A.C3(this)},
toString(){return this.B(this)}}
A.ix.prototype={
B(a){return""},
$icT:1}
A.k0.prototype={
giT(){var s,r=this.b
if(r==null)r=$.ts.$0()
s=r-this.a
if($.uf()===1e6)return s
return s*1000}}
A.cS.prototype={
gq(a){return new A.fi(this.a)},
gI(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.f(A.M("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.vT(q,r)}return r}}
A.fi.prototype={
gn(){return this.d},
k(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.vT(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iG:1}
A.ba.prototype={
gl(a){return this.a.length},
B(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.jC.prototype={
B(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.re.prototype={
$1(a){var s,r,q,p
if(A.wi(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga8(),s=s.gq(s);s.k();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.C(p,J.iU(a,this,t.z))
return p}else return a},
$S:23}
A.rs.prototype={
$1(a){return this.a.dT(this.b.i("0/?").a(a))},
$S:32}
A.rt.prototype={
$1(a){if(a==null)return this.a.fA(new A.jC(a===undefined))
return this.a.fA(a)},
$S:32}
A.qf.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.wh(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.bi(A.uE(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.f(A.b3("structured clone of RegExp",null))
if(a instanceof Promise)return A.x6(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.x(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.a7(o),q=s.gq(o);q.k();)n.push(A.wD(q.gn()))
for(m=0;m<s.gl(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.m(a.length)
for(s=J.u(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:23}
A.lm.prototype={
hd(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.f(A.aL("No source of cryptographically secure random numbers available."))},
js(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.f(A.yF("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.k(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.m(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bF(B.cM.gJ(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.hv.prototype={}
A.jh.prototype={
ha(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.f(B.c5)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.f(B.c7)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.f(B.c6)
j=B.b.a1(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.kB.prototype={}
A.mw.prototype={
iO(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.U
try{s=A.C5("zlib",!1,r,new A.mx(this,a,b,!1,!1))
return s}finally{a.sdR(q)}},
hF(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
h===$&&A.j()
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
if(B.b.ag(o*256+n,31)!==0)return!1
if((n>>>5&1)!==0){if(p-i<4)return!1
i=a.e6()
r=this.a
A.q(A.iZ("zlib stream needs a preset dictionary"))
if(A.wJ(r,1)!==i)A.q(A.iZ("zlib stream needs another preset dictionary"))}m=b instanceof A.cQ&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cQ(new Uint8Array(i),B.G)}l=new A.jj(a,i,!0)
l.io(r)
l.hY()
k=l.c.bU()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.e6()
break A}if(!l.f){b.b8(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.b8(k)
return!1}a.e6()
s=k
break A}if(s!=null)b.b8(s)
return!0}}
A.mx.prototype={
$0(){var s=this
return s.a.hF(s.b,s.c,s.d,s.e)},
$S:35}
A.kD.prototype={}
A.my.prototype={
iV(a,b,c,d,e){var s=b.a
b.a=B.U
try{this.iD(a,b,c,e)}finally{b.sdR(s)}},
iD(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.E(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.ag(q+o,31)!==0;)++p
b.E(o)
n=a.c
m=A.BZ(a)
a.c=n
o=d==null?15:d
l=a.gl(0)
A.y7(a,this.a,l,6,b,o)
b.b9(m)}}
A.ec.prototype={
b2(){return"_DeflateFlushMode."+this.b}}
A.j9.prototype={
i_(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.f(A.b3("Invalid Deflate parameters",null))
r=m.hV(a)
if(r==null)return!1
$.cD.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(c!=null&&c>=0){s=c+262
q=9
for(;;){if(!(q<d&&B.b.bF(1,q)<=s))break;++q}s=c+2
p=10
for(;;){if(!(p<14&&B.b.bF(1,p)<s))break;++p}o=p
d=q}else o=14
m.as=d
s=m.Q=B.b.bF(1,d)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.b.bF(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.cI=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.xz()
s=m.R8
s.a=m.p2
s.c=$.xy()
s=m.RG
s.a=m.p3
s.c=$.xx()
m.aL=m.aK=0
m.cb=8
m.eH()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
hH(a){var s,r,q,p,o=this,n=o.x
n===$&&A.j()
if(n!==0)o.dr()
n=o.a
s=n.c
n=n.d
n===$&&A.j()
r=!0
if(s>=n){n=o.k2
n===$&&A.j()
if(n===0)n=a!==B.ag&&o.c!==666
else n=r}else n=r
if(n){switch($.cD.c6().e){case 0:q=o.hK(a)
break
case 1:q=o.hI(a)
break
case 2:q=o.hJ(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.es){o.aj(2,3)
n=$.t6()
o.bL(256,n)
o.fs()
s=o.cb
s===$&&A.j()
r=o.aL
r===$&&A.j()
if(1+s+10-r<9){o.aj(2,3)
o.bL(256,n)
o.fs()}o.cb=7}else{o.fc(0,0,!1)
if(a===B.et){n=o.cy
n===$&&A.j()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.j()
s.$flags&2&&A.k(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.dr()}}if(a!==B.a7)return 0
return 1},
eH(){var s=this,r=s.p1
r===$&&A.j()
B.t.aC(r,0,572,0)
r=s.p2
r===$&&A.j()
B.t.aC(r,0,60,0)
r=s.p3
r===$&&A.j()
B.t.aC(r,0,38,0)
r=s.p1
r.$flags&2&&A.k(r)
r[512]=1
s.y2=s.cJ=s.b4=s.bP=0},
dH(a,b){var s,r,q,p,o,n,m=this.ry
if(!(b>=0&&b<573))return A.a(m,b)
s=m[b]
r=b<<1>>>0
q=m.$flags|0
p=this.x2
for(;;){o=this.to
o===$&&A.j()
if(!(r<=o))break
if(r<o){o=r+1
if(!(o>=0&&o<573))return A.a(m,o)
o=m[o]
if(!(r>=0&&r<573))return A.a(m,r)
o=A.uF(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.uF(a,s,m[r],p))break
o=m[r]
q&2&&A.k(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.k(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
f2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
if(1>=h)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}p=(b+1)*2+1
a.$flags&2&&A.k(a)
if(!(p>=0&&p<h))return A.a(a,p)
a[p]=65535
for(p=this.p3,o=0,n=-1,m=0;o<=b;s=k){++o
l=o*2+1
if(!(l<h))return A.a(a,l)
k=a[l];++m
if(m<r&&s===k)continue
else{j=3
if(m<q){p===$&&A.j()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.k(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.j()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.k(p)
p[l]=i+1}p===$&&A.j()
l=p[32]
p.$flags&2&&A.k(p)
p[32]=l+1}else if(m<=10){p===$&&A.j()
l=p[34]
p.$flags&2&&A.k(p)
p[34]=l+1}else{p===$&&A.j()
l=p[36]
p.$flags&2&&A.k(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
hl(){var s,r,q=this,p=q.p1
p===$&&A.j()
s=q.p4.b
s===$&&A.j()
q.f2(p,s)
s=q.p2
s===$&&A.j()
p=q.R8.b
p===$&&A.j()
q.f2(s,p)
q.RG.dg(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.j()
s=$.ui()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b4
p===$&&A.j()
q.b4=p+(3*(r+1)+5+5+4)
return r},
ik(a,b,c){var s,r,q,p,o=this
o.aj(a-257,5)
s=b-1
o.aj(s,5)
o.aj(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.j()
p=$.ui()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.aj(q[p],3)}q=o.p1
q===$&&A.j()
o.f3(q,a-1)
q=o.p2
q===$&&A.j()
o.f3(q,s)},
f3(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
i===$&&A.j()
if(!(m<78))return A.a(i,m)
h=i[m]
if(!(j<78))return A.a(i,j)
g.aj(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.j()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.aj(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.j()
g.aj(m[32]&65535,m[33]&65535)
g.aj(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.j()
g.aj(m[34]&65535,m[35]&65535)
g.aj(n-3,3)}else{m===$&&A.j()
g.aj(m[36]&65535,m[37]&65535)
g.aj(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
ib(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.j()
r=q.x
r===$&&A.j()
B.e.ai(s,r,r+c,a,b)
q.x=q.x+c},
aS(a){var s,r=this.f
r===$&&A.j()
s=this.x
s===$&&A.j()
this.x=s+1
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bL(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.aj(s&65535,b[r]&65535)},
aj(a,b){var s,r=this,q=r.aL
q===$&&A.j()
s=r.aK
if(q>16-b){s===$&&A.j()
q=r.aK=(s|B.b.a1(a,q)&65535)>>>0
r.aS(q)
r.aS(A.be(q,8))
r.aK=A.be(a,16-r.aL)
r.aL=r.aL+(b-16)}else{s===$&&A.j()
r.aK=(s|B.b.a1(a,q)&65535)>>>0
r.aL=q+b}},
c8(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.j()
s=n.cI
s===$&&A.j()
r=n.y2
r===$&&A.j()
r=s+r*2
s=A.be(a,8)
m.$flags&2&&A.k(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cI
m=n.y2
r=r+m*2+1
s.$flags&2&&A.k(s)
q=s.length
if(!(r<q))return A.a(s,r)
s[r]=a
r=n.xr
r===$&&A.j()
r+=m
if(!(r<q))return A.a(s,r)
s[r]=b
n.y2=m+1
if(a===0){m=n.p1
m===$&&A.j()
s=b*2
if(!(s>=0&&s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.k(m)
m[s]=r+1}else{m=n.cJ
m===$&&A.j()
n.cJ=m+1
m=n.p1
m===$&&A.j()
s=$.uk()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.k(m)
m[s]=r+1
r=n.p2
r===$&&A.j()
s=A.vw(a-1)*2
if(!(s<122))return A.a(r,s)
m=r[s]
r.$flags&2&&A.k(r)
r[s]=m+1}m=n.y2
if((m&8191)===0){s=n.k4
s===$&&A.j()
s=s>2}else s=!1
if(s){p=m*8
m=n.id
m===$&&A.j()
s=n.fr
s===$&&A.j()
for(o=0;o<30;++o){r=n.p2
r===$&&A.j()
q=o*2
if(!(q<122))return A.a(r,q)
q=r[q]
r=$.t5()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.be(p,3)
r=n.cJ
r===$&&A.j()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.j()
return m===s-1},
ev(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.j()
if(j!==0){s=0
do{j=k.f
j===$&&A.j()
r=k.cI
r===$&&A.j()
r+=s*2
q=j.length
if(!(r<q))return A.a(j,r)
p=j[r];++r
if(!(r<q))return A.a(j,r)
o=p<<8&65280|j[r]&255
r=k.xr
r===$&&A.j()
r+=s
if(!(r<q))return A.a(j,r)
n=j[r]&255;++s
if(o===0)k.bL(n,a)
else{j=$.uk()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bL(m+256+1,a)
j=$.uj()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.xv()
if(!(m<j.length))return A.a(j,m)
k.aj(n-j[m],l)}--o
m=A.vw(o)
k.bL(m,b)
j=$.t5()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.xu()
if(!(m<j.length))return A.a(j,m)
k.aj(o-j[m],l)}}}while(s<k.y2)}k.bL(256,a)
if(513>=a.length)return A.a(a,513)
k.cb=a[513]},
h3(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.be(o,2)?0:1},
fs(){var s=this,r=s.aL
r===$&&A.j()
if(r===16){r=s.aK
r===$&&A.j()
s.aS(r)
s.aS(A.be(r,8))
s.aL=s.aK=0}else if(r>=8){r=s.aK
r===$&&A.j()
s.aS(r)
s.aK=A.be(s.aK,8)
s.aL=s.aL-8}},
en(){var s=this,r=s.aL
r===$&&A.j()
if(r>8){r=s.aK
r===$&&A.j()
s.aS(r)
s.aS(A.be(r,8))}else if(r>0){r=s.aK
r===$&&A.j()
s.aS(r)}s.aL=s.aK=0},
bq(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.j()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.j()
m=r-m
r=n.k4
r===$&&A.j()
if(r>0){if(n.y===2)n.h3()
n.p4.dg(n)
n.R8.dg(n)
q=n.hl()
r=n.b4
r===$&&A.j()
p=A.be(r+3+7,3)
r=n.bP
r===$&&A.j()
o=A.be(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.fc(s,m,a)
else if(o===p){n.aj(2+(a?1:0),3)
n.ev($.t6(),$.ul())}else{n.aj(4+(a?1:0),3)
m=n.p4.b
m===$&&A.j()
s=n.R8.b
s===$&&A.j()
n.ik(m+1,s+1,q+1)
s=n.p1
s===$&&A.j()
m=n.p2
m===$&&A.j()
n.ev(s,m)}n.eH()
if(a)n.en()
n.fr=n.id
n.dr()},
hK(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.j()
s=m-5
s=65535>s?s:65535
for(m=a===B.ag;;){r=n.k2
r===$&&A.j()
if(r<=1){n.dq()
r=n.k2
q=r===0
if(q&&m)return 0
if(q)break}q=n.id
q===$&&A.j()
r=n.id=q+r
n.k2=0
q=n.fr
q===$&&A.j()
p=q+s
if(r>=p){n.k2=r-p
n.id=p
n.bq(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.j()
if(r-q>=o-262)n.bq(!1)}m=a===B.a7
n.bq(m)
return m?3:1},
fc(a,b,c){var s,r=this
r.aj(c?1:0,3)
r.en()
r.cb=8
r.aS(b)
r.aS(A.be(b,8))
s=(~b>>>0)+65536&65535
r.aS(s)
r.aS(A.be(s,8))
s=r.ax
s===$&&A.j()
r.ib(s,a,b)},
dq(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
do{s=h.ay
s===$&&A.j()
r=h.k2
r===$&&A.j()
q=h.id
q===$&&A.j()
p=s-r-q
if(p===0&&q===0&&r===0){s=h.Q
s===$&&A.j()
p=s}else{s=h.Q
s===$&&A.j()
if(q>=s+s-262){r=h.ax
r===$&&A.j()
B.e.ai(r,0,s,r,s)
s=h.k1
o=h.Q
h.k1=s-o
h.id=h.id-o
s=h.fr
s===$&&A.j()
h.fr=s-o
s=h.cy
s===$&&A.j()
r=h.CW
r===$&&A.j()
q=r.length
n=r.$flags|0
m=s
l=m
do{--m
if(!(m>=0&&m<q))return A.a(r,m)
k=r[m]&65535
s=k>=o?k-o:0
n&2&&A.k(r)
r[m]=s}while(--l,l!==0)
s=h.ch
s===$&&A.j()
r=s.length
q=s.$flags|0
m=o
l=m
do{--m
if(!(m>=0&&m<r))return A.a(s,m)
k=s[m]&65535
n=k>=o?k-o:0
q&2&&A.k(s)
s[m]=n}while(--l,l!==0)
p+=o}}s=g.c
r=g.d
r===$&&A.j()
if(s>=r)return
s=h.ax
s===$&&A.j()
l=h.ie(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.j()
i=B.b.a1(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.j()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
hI(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.ag,r=0;;){q=i.k2
q===$&&A.j()
if(q<262){i.dq()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.j()
p=i.dy
p===$&&A.j()
p=B.b.a1(q,p)
q=i.ax
q===$&&A.j()
o=i.id
o===$&&A.j()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=i.dx
q===$&&A.j()
q=((p^n&255)&q)>>>0
i.cx=q
n=i.CW
n===$&&A.j()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=i.ch
m===$&&A.j()
l=i.at
l===$&&A.j()
l=(o&l)>>>0
m.$flags&2&&A.k(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.k(n)
n[q]=o}if(r!==0){q=i.id
q===$&&A.j()
p=i.Q
p===$&&A.j()
p=(q-r&65535)<=p-262
q=p}else q=!1
if(q){q=i.ok
q===$&&A.j()
if(q!==2)i.fx=i.eO(r)}q=i.fx
q===$&&A.j()
p=i.id
if(q>=3){p===$&&A.j()
k=i.c8(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.cD.b
if(o===$.cD)A.q(A.ju(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.j()
n=i.dy
n===$&&A.j()
n=B.b.a1(o,n)
o=i.ax
o===$&&A.j()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=i.dx
o===$&&A.j()
o=((n^m&255)&o)>>>0
i.cx=o
m=i.CW
m===$&&A.j()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=i.ch
l===$&&A.j()
j=i.at
j===$&&A.j()
j=(p&j)>>>0
l.$flags&2&&A.k(l)
if(!(j>=0&&j<l.length))return A.a(l,j)
l[j]=n
m.$flags&2&&A.k(m)
m[o]=p}while(q=i.fx=q-1,q!==0)
i.id=p+1}else{q=i.id=i.id+p
i.fx=0
p=i.ax
p===$&&A.j()
o=p.length
if(!(q>=0&&q<o))return A.a(p,q)
n=p[q]&255
i.cx=n
m=i.dy
m===$&&A.j()
m=B.b.a1(n,m);++q
if(!(q<o))return A.a(p,q)
q=p[q]
p=i.dx
p===$&&A.j()
i.cx=((m^q&255)&p)>>>0}}else{q=i.ax
q===$&&A.j()
p===$&&A.j()
if(!(p>=0&&p<q.length))return A.a(q,p)
k=i.c8(0,q[p]&255)
i.k2=i.k2-1
i.id=i.id+1}if(k)i.bq(!1)}s=a===B.a7
i.bq(s)
return s?3:1},
hJ(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.ag,r=0;;){q=h.k2
q===$&&A.j()
if(q<262){h.dq()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.j()
p=h.dy
p===$&&A.j()
p=B.b.a1(q,p)
q=h.ax
q===$&&A.j()
o=h.id
o===$&&A.j()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=h.dx
q===$&&A.j()
q=((p^n&255)&q)>>>0
h.cx=q
n=h.CW
n===$&&A.j()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=h.ch
m===$&&A.j()
l=h.at
l===$&&A.j()
l=(o&l)>>>0
m.$flags&2&&A.k(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.k(n)
n[q]=o}q=h.fx
q===$&&A.j()
h.k3=q
h.fy=h.k1
h.fx=2
p=!1
if(r!==0){o=$.cD.b
if(o===$.cD)A.q(A.ju(""))
if(q<o.b){q=h.id
q===$&&A.j()
p=h.Q
p===$&&A.j()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.j()
if(q!==2){q=h.eO(r)
h.fx=q}else q=p
o=!1
if(q<=5)if(h.ok!==1){if(q===3){o=h.id
o===$&&A.j()
o=o-h.k1>4096}}else o=!0
if(o){h.fx=2
q=p}}else q=p
p=h.k3
if(p>=3&&q<=p){q=h.id
q===$&&A.j()
k=q+h.k2-3
j=h.c8(q-1-h.fy,p-3)
p=h.k2
q=h.k3
h.k2=p-(q-1)
q=h.k3=q-2
do{p=h.id=h.id+1
if(p<=k){o=h.cx
o===$&&A.j()
n=h.dy
n===$&&A.j()
n=B.b.a1(o,n)
o=h.ax
o===$&&A.j()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=h.dx
o===$&&A.j()
o=((n^m&255)&o)>>>0
h.cx=o
m=h.CW
m===$&&A.j()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=h.ch
l===$&&A.j()
i=h.at
i===$&&A.j()
i=(p&i)>>>0
l.$flags&2&&A.k(l)
if(!(i>=0&&i<l.length))return A.a(l,i)
l[i]=n
m.$flags&2&&A.k(m)
m[o]=p}}while(q=h.k3=q-1,q!==0)
h.go=0
h.fx=2
h.id=p+1
if(j)h.bq(!1)}else{q=h.go
q===$&&A.j()
if(q!==0){q=h.ax
q===$&&A.j()
p=h.id
p===$&&A.j();--p
if(!(p>=0&&p<q.length))return A.a(q,p)
if(h.c8(0,q[p]&255))h.bq(!1)
h.id=h.id+1
h.k2=h.k2-1}else{h.go=1
q=h.id
q===$&&A.j()
h.id=q+1
h.k2=h.k2-1}}}s=h.go
s===$&&A.j()
if(s!==0){s=h.ax
s===$&&A.j()
q=h.id
q===$&&A.j();--q
if(!(q>=0&&q<s.length))return A.a(s,q)
h.c8(0,s[q]&255)
h.go=0}s=a===B.a7
h.bq(s)
return s?3:1},
eO(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cD.c6().d,a0=b.id
a0===$&&A.j()
s=b.k3
s===$&&A.j()
r=b.Q
r===$&&A.j()
r-=262
q=a0>r?a0-r:0
p=$.cD.c6().c
r=b.at
r===$&&A.j()
o=b.ax
o===$&&A.j()
n=b.ch
n===$&&A.j()
m=b.id+258
l=a0+s
k=l-1
j=o.length
if(!(k>=0&&k<j))return A.a(o,k)
i=o[k]
if(!(l>=0&&l<j))return A.a(o,l)
h=o[l]
if(b.k3>=$.cD.c6().a)a=a>>>2
l=b.k2
l===$&&A.j()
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
ie(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.j()
s=r>=s}else s=!0
if(s)return 0
q=m.a.e5(c)
p=q.gl(0)
if(p===0)return 0
o=q.fV()
n=o.length
if(p>n)p=n
B.e.az(a,b,b+p,o)
m.e+=p
m.d=A.C_(o,m.d)
return p},
dr(){var s,r=this,q=r.x
q===$&&A.j()
s=r.f
s===$&&A.j()
r.b.cj(s,q)
s=r.w
s===$&&A.j()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hV(a){switch(a){case 0:return new A.bA(0,0,0,0,0)
case 1:return new A.bA(4,4,8,4,1)
case 2:return new A.bA(4,5,16,8,1)
case 3:return new A.bA(4,6,32,32,1)
case 4:return new A.bA(4,4,16,16,2)
case 5:return new A.bA(8,16,32,32,2)
case 6:return new A.bA(8,16,128,128,2)
case 7:return new A.bA(8,32,128,256,2)
case 8:return new A.bA(32,128,258,1024,2)
case 9:return new A.bA(32,258,258,4096,2)}return null}}
A.bA.prototype={}
A.ll.prototype={
hT(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
a3===$&&A.j()
s=a2.c
s===$&&A.j()
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a4.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.k(s)
s[m]=0}l=a4.ry
k=a4.x1
k===$&&A.j()
if(!(k>=0&&k<573))return A.a(l,k)
j=l[k]*2+1
a3.$flags&2&&A.k(a3)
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
m=o}a3.$flags&2&&A.k(a3)
a3[d]=m
c=a2.b
c===$&&A.j()
if(f>c)continue
if(!(m<16))return A.a(s,m)
c=s[m]
n&2&&A.k(s)
s[m]=c+1
if(f>=p){c=f-p
if(!(c>=0&&c<j))return A.a(q,c)
b=q[c]}else b=0
if(!(e>=0&&e<i))return A.a(a3,e)
a=a3[e]
e=a4.b4
e===$&&A.j()
a4.b4=e+a*(m+b)
if(k){e=a4.bP
e===$&&A.j()
if(!(d<r.length))return A.a(r,d)
a4.bP=e+a*(r[d]+b)}}if(g===0)return
m=o-1
do{a0=m
for(;;){if(!(a0>=0&&a0<16))return A.a(s,a0)
k=s[a0]
if(!(k===0))break;--a0}n&2&&A.k(s)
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
n===$&&A.j()
if(a1>n)continue
n=a1*2
k=n+1
if(!(k>=0&&k<i))return A.a(a3,k)
j=a3[k]
if(j!==m){e=a4.b4
e===$&&A.j()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.b4=e+(m-j)*a3[n]
a3.$flags&2&&A.k(a3)
a3[k]=m}--f}}},
dg(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0===$&&A.j()
s=a.c
s===$&&A.j()
r=s.a
q=s.d
a1.to=0
a1.x1=573
for(s=a0.length,p=a1.ry,o=p.$flags|0,n=a1.x2,m=n.$flags|0,l=a0.$flags|0,k=0,j=-1;k<q;++k){i=k*2
if(!(i<s))return A.a(a0,i)
if(a0[i]!==0){i=++a1.to
o&2&&A.k(p)
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k
m&2&&A.k(n)
if(!(k<573))return A.a(n,k)
n[k]=0
j=k}else{++i
l&2&&A.k(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=0}}for(i=r!=null;h=a1.to,h<2;){++h
a1.to=h
if(j<2){++j
g=j}else g=0
o&2&&A.k(p)
if(!(h>=0))return A.a(p,h)
p[h]=g
h=g*2
l&2&&A.k(a0)
if(!(h>=0&&h<s))return A.a(a0,h)
a0[h]=1
m&2&&A.k(n)
if(!(g>=0))return A.a(n,g)
n[g]=0
f=a1.b4
f===$&&A.j()
a1.b4=f-1
if(i){f=a1.bP
f===$&&A.j();++h
if(!(h<r.length))return A.a(r,h)
a1.bP=f-r[h]}}a.b=j
for(k=B.b.a6(h,2);k>=1;--k)a1.dH(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.k(p)
p[1]=i
a1.dH(a0,1)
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
l&2&&A.k(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=f+c
if(!(k>=0&&k<573))return A.a(n,k)
c=n[k]
if(!(e>=0&&e<573))return A.a(n,e)
f=n[e]
i=c>f?c:f
m&2&&A.k(n)
if(!(g<573))return A.a(n,g)
n[g]=i+1;++h;++d
if(!(d<s))return A.a(a0,d)
a0[d]=g
if(!(h<s))return A.a(a0,h)
a0[h]=g
b=g+1
p[1]=g
a1.dH(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hT(a1)
A.yZ(a0,j,a1.rx)}}
A.ma.prototype={}
A.jj.prototype={
io(a){return},
hB(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gl(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.b8(A.a2(p,s,s+r))
if(b>r)q.c.d0(a,b-r)
return!0},
gb3(){var s=this.a
if(s==null)return s
s.d===$&&A.j()
return s},
hY(){var s,r,q,p=this
p.y=p.x=0
if(p.gb3()==null)return
s=p.c
if(!(s instanceof A.cQ)){p.d=s
p.c=A.jI(B.G,32768)
p.w=0}try{for(;;){r=p.gb3()
q=r.c
r=r.d
r===$&&A.j()
if(!(q<r))break
if(!p.i7())return
p.eC(32768)}}finally{p.eC(0)
p.c=s
p.d=null}},
eC(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.lC.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bU()
o.b8(A.a2(q,0,r))
p=A.jI(B.G,2097152)
p.b8(A.a2(q,r,null))
this.c=p},
i7(){var s,r,q,p=this,o=p.gb3()
if(o!=null){s=o.c
r=o.d
r===$&&A.j()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aT(3)
s=(q&1)===0
switch(B.b.D(q,1)){case 0:if(p.i9()===-1)return!1
break
case 1:if(p.eA($.xh(),$.xg())===-1)return!1
break
case 2:if(p.i8()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aT(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.y,s<a){s=o.gb3()
r=s.c
s=s.d
s===$&&A.j()
if(r>=s)return-1
s=o.gb3()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.x
r=o.y
o.x=(s|B.b.a1(q,r))>>>0
o.y=r+8}r=o.x
p=B.b.bF(1,a)
o.x=B.b.bG(r,a)
o.y=s-a
return(r&p-1)>>>0},
dJ(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.j()
s=a.b
while(m.y<s){r=m.gb3()
q=r.c
r=r.d
r===$&&A.j()
if(q>=r)break
r=m.gb3()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.x
q=m.y
m.x=(r|B.b.a1(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.a1(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bG(r,n)
m.y-=n
return o&65535},
i9(){var s,r,q=this
q.y=q.x=0
s=q.aT(16)
if(s!==(q.aT(16)^65535)>>>0)return-1
if(s>q.gb3().gl(0))return-1
r=q.gb3().e5(s)
q.c.e9(r)
return 0},
i8(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aT(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aT(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aT(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aT(3)
if(o===-1)return-1
n=B.b2[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.f8(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bF(B.e.gJ(l),0,f)
j=J.bF(B.e.gJ(l),f,s)
if(g.hZ(n,m,l)===-1)return-1
i=g.f7(k)
n=i==null
h=n?null:g.f7(j)
if(n||h==null)return-1
return g.eA(i,h)},
f8(a,b){var s,r
t.L.a(a)
try{s=A.tj(a,b)
return s}catch(r){if(A.aE(r) instanceof A.ca)throw r
else throw r}},
f7(a){return this.f8(a,!1)},
eA(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dJ(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.E(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.b5,r)
q=i.aT(B.b5[r])
if(q<0)return-1
if(!(r<29))return A.a(B.b4,r)
p=B.b4[r]+q
o=i.dJ(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.ar,o)
n=i.aT(B.ar[o])
if(n<0)return-1
m=B.cB[o]+n
if(m>=1){l=i.c
l=m>l.gl(l)-i.w}else l=!0
if(l){if(!i.hB(m,p))return-1
continue}i.c.d0(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gb3()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.j()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
hZ(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.dJ(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aT(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aT(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aT(7)
if(o===-1)return-1
o+=11
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
default:if(q<0||q>15)return-1
l=r+1
c.$flags&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=q
r=l
s=q
break}}return 0}}
A.kA.prototype={
iN(a,b){var s,r=null
t.L.a(a)
s=A.jI(B.G,b>=0&&b<32768?b:r)
this.iP(A.jk(a,B.G,r,r),s,b,!1,r,!1)
return s.bU()},
iP(a,b,c,d,e,f){return A.BQ(b,c,new A.kC(this,a,!1,!1,e))}}
A.kC.prototype={
$1(a){var s=this
return A.CO(null).iO(s.b,a,s.d,s.e,s.c)},
$S:93}
A.hV.prototype={
cp(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.f(A.tf("The decoded data is larger than the "+s+" bytes allowed"))}},
gl(a){return this.b.b},
E(a){this.cp(1)
this.b.E(a)},
cj(a,b){t.L.a(a)
this.cp(a.length)
this.b.cj(a,b)},
b8(a){return this.cj(a,null)},
e9(a){this.cp(a.gl(0))
this.b.e9(a)},
d0(a,b){this.cp(b)
this.b.d0(a,b)},
d5(a,b){return this.b.d5(a,b)}}
A.dQ.prototype={}
A.hk.prototype={}
A.et.prototype={}
A.ev.prototype={
b2(){return"ByteOrder."+this.b}}
A.l_.prototype={}
A.hK.prototype={
gl(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
h7(a,b){var s,r=this,q=r.b
if(q==null)return A.jk(A.b([],t.t),B.G,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.j()
a=s-b}return A.jk(q,r.a,a,b)},
cV(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
fV(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gl(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.f(A.an(q,0,r,"position",null))
return J.bF(B.e.gJ(n),o.b.byteOffset+o.c,s)}}
A.hL.prototype={
e6(){var s=this,r=s.cV(),q=s.cV(),p=s.cV(),o=s.cV()
if(s.a===B.U)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
e5(a){var s=this,r=s.h7(a,s.c)
s.c=s.c+r.gl(0)
return r},
sdR(a){this.a=t.aO.a(a)}}
A.cQ.prototype={
bU(){return J.bF(B.e.gJ(this.c),this.c.byteOffset,this.b)},
E(a){var s,r,q=this
if(q.b===q.c.length)q.hO()
s=q.c
r=q.b++
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
cj(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.cs(r-p)
B.e.az(q,s,r,a)
o.b+=b},
b8(a){return this.cj(a,null)},
e9(a){var s,r,q,p,o=this,n=a.gl(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.cs(r-p)
p=a.b
if(p!=null)B.e.ai(q,s,r,p,a.c)
o.b+=n
return},
d0(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.cs(r-p)
o=s-a
if(a>=b)B.e.ai(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.k(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
d5(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.bF(B.e.gJ(s.c),s.c.byteOffset+a,b-a)},
cs(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.az(s,0,this.b,r)
this.c=s},
hO(){return this.cs(null)},
gl(a){return this.b}}
A.dg.prototype={
b9(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.U){s.E(q)
s.E(p)
s.E(o)
s.E(r)}else{s.E(r)
s.E(o)
s.E(p)
s.E(q)}},
bU(){return this.d5(0,this.gl(this))},
sdR(a){this.a=t.aO.a(a)}}
A.bj.prototype={
U(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.bj){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gH(a){return A.K(this.a)},
B(a){return A.Ad(this.a)}}
A.eL.prototype={$ic_:1}
A.d9.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=new A.eL()
r=this.c_(s)
if(r.w)A.q(A.M("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.ei(a,0,p)
r.bu()
p=s.a
p.toString
return p}}
A.hz.prototype={
ei(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.ai(r,s,o,a,p)
n.e=o
return}B.e.ai(r,s,q,a,p)
p+=q-s
n.dI()}},
dI(){var s,r=this,q=r.f,p=r.c,o=B.aj===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.k(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.fX(q)},
bu(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.q(A.aL("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.k(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.aC(s,q,p,0)
j.dI()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.aC(s,r,n,0)
m=B.b.a6(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.aj===s
p=n+4
k=r.$flags|0
if(s===B.V){k&2&&A.k(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.k(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.dI()
j.e=0
s=j.a
r=j.hm()
if(s.a!=null)A.q(A.M("add may only be called once."))
s.a=new A.bj(r)},
hm(){var s,r,q,p,o,n,m
if(this.b===$.xf())return J.bE(B.w.gJ(this.gdV()))
s=this.gdV()
r=s.byteLength
q=new Uint8Array(r)
p=J.iS(B.e.gJ(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.k(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.io.prototype={
c_(a){var s,r,q,p
t.bL.a(a)
s=new Uint32Array(A.O(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.ip(s,r,a,B.V,J.iS(B.e.gJ(q)),q,p,8)}}
A.iq.prototype={
fX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
if(15>=b)return A.a(a,15)
s=this.z
r=this.y
if(7>=r.length)return A.a(r,7)
for(q=s.$flags|0,p=0;p<16;++p){if(!(p<b))return A.a(a,p)
o=a[p]
q&2&&A.k(s)
s[p]=o}for(p=16;p<64;++p){b=s[p-2]
o=s[p-7]
n=s[p-15]
m=s[p-16]
q&2&&A.k(s)
s[p]=((((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)>>>0)+o>>>0)+((((n>>>7|n<<25)^(n>>>18|n<<14)^n>>>3)>>>0)+m>>>0)>>>0}l=r[0]
k=r[1]
j=r[2]
i=r[3]
h=r[4]
g=r[5]
f=r[6]
e=r[7]
for(d=l,p=0;p<64;p+=8){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.p[p]+s[p]>>>0)>>>0)>>>0
i=i+c>>>0
b=d&k
e=c+((((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))>>>0)+((b^d&j^k&j)>>>0)>>>0)>>>0
q=p+1
if(!(q<64))return A.a(B.p,q)
c=(f+(((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))>>>0)>>>0)+(((i&h^~i&g)>>>0)+(B.p[q]+s[q]>>>0)>>>0)>>>0
j=j+c>>>0
q=e&d
f=c+((((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))>>>0)+((q^e&k^b)>>>0)>>>0)>>>0
b=p+2
if(!(b<64))return A.a(B.p,b)
c=(g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)>>>0)+(((j&i^~j&h)>>>0)+(B.p[b]+s[b]>>>0)>>>0)>>>0
k=k+c>>>0
b=f&e
g=c+((((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((b^f&d^q)>>>0)>>>0)>>>0
q=p+3
if(!(q<64))return A.a(B.p,q)
c=(h+(((k>>>6|k<<26)^(k>>>11|k<<21)^(k>>>25|k<<7))>>>0)>>>0)+(((k&j^~k&i)>>>0)+(B.p[q]+s[q]>>>0)>>>0)>>>0
d=d+c>>>0
q=g&f
h=c+((((g>>>2|g<<30)^(g>>>13|g<<19)^(g>>>22|g<<10))>>>0)+((q^g&e^b)>>>0)>>>0)>>>0
b=p+4
if(!(b<64))return A.a(B.p,b)
c=(i+(((d>>>6|d<<26)^(d>>>11|d<<21)^(d>>>25|d<<7))>>>0)>>>0)+(((d&k^~d&j)>>>0)+(B.p[b]+s[b]>>>0)>>>0)>>>0
e=e+c>>>0
b=h&g
i=c+((((h>>>2|h<<30)^(h>>>13|h<<19)^(h>>>22|h<<10))>>>0)+((b^h&f^q)>>>0)>>>0)>>>0
q=p+5
if(!(q<64))return A.a(B.p,q)
c=(j+(((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))>>>0)>>>0)+(((e&d^~e&k)>>>0)+(B.p[q]+s[q]>>>0)>>>0)>>>0
f=f+c>>>0
q=i&h
j=c+((((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))>>>0)+((q^i&g^b)>>>0)>>>0)>>>0
b=p+6
if(!(b<64))return A.a(B.p,b)
c=(k+(((f>>>6|f<<26)^(f>>>11|f<<21)^(f>>>25|f<<7))>>>0)>>>0)+(((f&e^~f&d)>>>0)+(B.p[b]+s[b]>>>0)>>>0)>>>0
g=g+c>>>0
b=j&i
k=c+((((j>>>2|j<<30)^(j>>>13|j<<19)^(j>>>22|j<<10))>>>0)+((b^j&h^q)>>>0)>>>0)>>>0
q=p+7
if(!(q<64))return A.a(B.p,q)
c=(d+(((g>>>6|g<<26)^(g>>>11|g<<21)^(g>>>25|g<<7))>>>0)>>>0)+(((g&f^~g&e)>>>0)+(B.p[q]+s[q]>>>0)>>>0)>>>0
h=h+c>>>0
d=c+((((k>>>2|k<<30)^(k>>>13|k<<19)^(k>>>22|k<<10))>>>0)+((k&j^k&i^b)>>>0)>>>0)>>>0}r.$flags&2&&A.k(r)
r[0]=d+l>>>0
r[1]=k+r[1]>>>0
r[2]=j+r[2]>>>0
r[3]=i+r[3]>>>0
r[4]=h+r[4]>>>0
r[5]=g+r[5]>>>0
r[6]=f+r[6]>>>0
r[7]=e+r[7]>>>0}}
A.ip.prototype={
gdV(){return this.y}}
A.ir.prototype={
c_(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.O(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i6(s,r,q,a,B.V,J.iS(B.e.gJ(p)),p,o,16)}}
A.is.prototype={
c_(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.O(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i7(s,r,q,a,B.V,J.iS(B.e.gJ(p)),p,o,16)}}
A.it.prototype={
gdV(){return J.t8(B.w.gJ(this.y),0,this.gfC())},
fX(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
for(s=this.z,r=a5.length,q=s.$flags|0,p=0;p<32;++p){if(!(p<r))return A.a(a5,p)
o=a5[p]
q&2&&A.k(s)
s[p]=o}for(r=this.Q,o=r.$flags|0,p=32;p<160;p+=2){n=p-4
m=s[n]
o&2&&A.k(r)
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
q&2&&A.k(s)
if(!(m<160))return A.a(s,m)
s[m]=k+j
j=r[30]
k=r[32]
n=s[m]<r[31]?1:0
s[p]=j+k+n}q=this.y
B.w.az(r,12,28,q)
for(p=0;p<160;p+=2){n=r[20]
o&2&&A.k(r)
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
i=$.xB()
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
q.$flags&2&&A.k(q)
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
A.i6.prototype={
gfC(){return 12}}
A.i7.prototype={
gfC(){return 16}}
A.ac.prototype={
k(){var s=this.b
return++this.a<s.gl(s)},
gn(){return this.b.h(0,this.a)},
$iG:1}
A.bV.prototype={
b2(){return"ChannelOrder."+this.b}}
A.ey.prototype={
aa(){return new A.ey(new Uint16Array(A.O(this.a)))},
gR(){return B.Q},
gl(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cF(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s,r=this.a
if(!B.t.gM(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.aH
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga7(){return this.gG()/1},
ga9(){return this.a.length===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.ez.prototype={
aa(){return new A.ez(new Float32Array(A.O(this.a)))},
gR(){return B.N},
gl(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.k(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gL(){var s=this.a
if(!B.C.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga7(){return this.gG()/1},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.C.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eA.prototype={
aa(){return new A.eA(new Float64Array(A.O(this.a)))},
gR(){return B.O},
gl(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.k(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gL(){var s=this.a
if(!B.ad.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga7(){return this.gG()/1},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.ad.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eB.prototype={
aa(){return new A.eB(new Int16Array(A.O(this.a)))},
gR(){return B.a1},
gl(a){return this.a.length},
gP(){return 32767},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.ay.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga7(){return this.gG()/32767},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.ay.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eC.prototype={
aa(){return new A.eC(new Int32Array(A.O(this.a)))},
gR(){return B.a2},
gl(a){return this.a.length},
gP(){return 2147483647},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.a6.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga7(){return this.gG()/2147483647},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.a6.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eD.prototype={
aa(){return new A.eD(new Int8Array(A.O(this.a)))},
gR(){return B.a0},
gl(a){return this.a.length},
gP(){return 127},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.az.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga7(){return this.gG()/127},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.az.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eE.prototype={
aa(){var s=this.b
s===$&&A.j()
return new A.eE(this.a,s)},
gR(){return B.L},
gP(){return 1},
gX(){return null},
bC(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bd(s,7-a)&1}else s=0
return s},
hr(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.j()
this.b=b!==0?(s|B.b.a1(1,a))>>>0:(s&~(B.b.a1(1,a)&255))>>>0},
h(a,b){return this.bC(b)},
m(a,b,c){return this.hr(b,c)},
gL(){return this.bC(0)},
gT(){return this.bC(this.a===2?0:1)},
gS(){return this.bC(this.a===2?0:2)},
gG(){return this.bC(this.a===2?1:3)},
ga7(){return this.bC(this.a===2?1:3)/1},
ga9(){return this.a===2?this.bC(0):A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1,
gl(a){return this.a}}
A.eF.prototype={
aa(){return new A.eF(new Uint16Array(A.O(this.a)))},
gR(){return B.Z},
gl(a){return this.a.length},
gP(){return 65535},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.t.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga7(){return this.gG()/65535},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.t.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eG.prototype={
aa(){var s=this.b
s===$&&A.j()
return new A.eG(this.a,s)},
gR(){return B.M},
gP(){return 3},
gX(){return null},
bD(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bd(s,6-(a<<1>>>0))&3}else s=0
return s},
hs(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aV,a)
s=B.aV[a]
r=B.c.A(b)
q=this.b
q===$&&A.j()
this.b=(q&s|B.b.a1(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bD(b)},
m(a,b,c){return this.hs(b,c)},
gL(){return this.bD(0)},
gT(){return this.bD(this.a===2?0:1)},
gS(){return this.bD(this.a===2?0:2)},
gG(){return this.bD(this.a===2?1:3)},
ga7(){return this.bD(this.a===2?1:3)/3},
ga9(){return this.a===2?this.bD(0):A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1,
gl(a){return this.a}}
A.eH.prototype={
aa(){return new A.eH(new Uint32Array(A.O(this.a)))},
gR(){return B.a_},
gl(a){return this.a.length},
gP(){return 4294967295},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.w.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga7(){return this.gG()/4294967295},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.w.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eI.prototype={
aa(){return new A.eI(this.a,new Uint8Array(A.O(this.b)))},
gR(){return B.P},
gP(){return 15},
gX(){return null},
bE(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.bd(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.bd(s[1],4-((a&1)<<2))&15}}return s},
il(a,b){var s,r,q,p
if(a>=this.a)return
s=B.b.Y(B.c.A(b),0,15)
if(a>1){a&=1
r=1}else r=0
if(a===0){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.k(q)
q[r]=(p&15|s<<4)>>>0}else if(a===1){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.k(q)
q[r]=(p&240|s)>>>0}},
h(a,b){return this.bE(b)},
m(a,b,c){return this.il(b,c)},
gL(){return this.bE(0)},
gT(){return this.bE(this.a===2?0:1)},
gS(){return this.bE(this.a===2?0:2)},
gG(){return this.bE(this.a===2?1:3)},
ga7(){return this.bE(this.a===2?1:3)/15},
ga9(){return this.a===2?this.bE(0):A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1,
gl(a){return this.a}}
A.eJ.prototype={
aa(){return new A.eJ(new Uint8Array(A.O(this.a)))},
gR(){return B.q},
gl(a){return this.a.length},
gP(){return 255},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.e.gM(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
ga7(){return this.gG()/255},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.e.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.eK.prototype={
aa(){return new A.eK(this.a)},
gR(){return B.q},
gl(a){return 4},
gP(){return 255},
gX(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.b.bG((this.a&B.b.bF(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gL(){return this.h(0,0)},
gT(){return this.h(0,1)},
gS(){return this.h(0,2)},
gG(){return this.h(0,3)},
ga7(){return this.gG()/255},
ga9(){return A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===q.gl(q)){s=b.gH(b)
r=A.r(q,A.h(q).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iQ:1}
A.hs.prototype={
gG(){return 255},
ga7(){return 1},
gl(a){return 3}}
A.aY.prototype={
b2(){return"Format."+this.b}}
A.hw.prototype={
cm(a){var s=$.xF()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
B(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=t.S,p=t.r,o=t.N,n=t.d,m="";r.k();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.a_(l,l.r,l.e,A.h(l).i("a_<1>"));l.k();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.cm(j)+"\n"):m+("\t"+e.cm(j)+": "+i.B(0)+"\n")}for(l=k.b.a,j=new A.a_(l,l.r,l.e,A.h(l).i("a_<1>"));j.k();){h=j.d
m+=h+"\n"
if(!l.u(h))l.m(0,h,new A.cG(A.x(q,p),new A.cc(A.x(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.a_(h,h.r,h.e,A.h(h).i("a_<1>"));h.k();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.cm(f)+"\n"):m+("\t"+e.cm(f)+": "+i.B(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aW(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.av(19789)
a8.av(42)
a8.b9(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cG(A.x(t.S,t.r),new A.cc(A.x(t.N,t.d))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gM(q)&&r!=null
if(p){r.m(0,513,A.uH(0))
r.m(0,514,A.uH(q.length))}else if(r!=null){o=r.a
o.af(0,513)
o.af(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>"));o.k();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.x(o,m)
for(k=n.length,j=t.r,i=t.d,h=8,g=0;g<n.length;n.length===k||(0,A.y)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cH(c))}else e.a.af(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cH(c))}else e.a.af(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cH(c))}else e.a.af(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aw(e,e.r,e.e,A.h(e).i("aw<2>"));e.k();){c=e.d
b=c.gbm().a
if(!(b<14))return A.a(B.E,b)
a=B.E[b]*c.gl(c)
if(a>4)h+=a}for(e=new A.a_(d,d.r,d.e,A.h(d).i("a_<1>")),c=f+".";e.k();){b=e.d
if(!d.u(b))d.m(0,b,new A.cG(A.x(m,j),new A.cc(A.x(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aw(a0,a0.r,a0.e,A.h(a0).i("aw<2>"));b.k();){a0=b.d
a2=a0.gbm().a
if(!(a2<14))return A.a(B.E,a2)
a=B.E[a2]*a0.gl(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bW(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.u("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bW(c)}if(e.u("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bW(c)}if(e.u("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bW(c)}d=l.h(0,f)
d.toString
a6.fe(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.b9(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.b9(d)}a6.ff(a8,a5)
for(d=new A.a_(e,e.r,e.e,A.h(e).i("a_<1>")),c=f+".";d.k();){b=d.d
if(!e.u(b))e.m(0,b,new A.cG(A.x(m,j),new A.cc(A.x(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.fe(a8,a0,b+2+12*a0.a.a+4)
a8.b9(0)
a6.ff(a8,a0)}}if(p)a8.b8(q)
a8.b=a7},
fe(a,b,c){var s,r,q,p,o,n,m=b.a
a.av(m.a)
for(m=new A.a_(m,m.r,m.e,A.h(m).i("a_<1>"));m.k();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gbm()===B.R?B.m:r.gbm()
o=q&&r.gbm()===B.R?1:r.gl(r)
a.av(s)
a.av(p.a)
a.b9(o)
s=r.gbm().a
if(!(s<14))return A.a(B.E,s)
n=B.E[s]*r.gl(r)
if(n<=4){r.aW(a)
while(n<4){a.E(0);++n}}else{a.b9(c)
c+=n}}return c},
ff(a,b){var s,r,q
for(s=b.a,s=new A.aw(s,s.r,s.e,A.h(s).i("aw<2>"));s.k();){r=s.d
q=r.gbm().a
if(!(q<14))return A.a(B.E,q)
if(B.E[q]*r.gl(r)>4)r.aW(a)}}}
A.hx.prototype={}
A.cc.prototype={
gM(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aw(r,r.r,r.e,A.h(r).i("aw<2>"));r.k();){s=r.d
if(!(s.a.a===0&&s.b.gM(0)))return!1}return!0},
h(a,b){var s
A.aq(b)
s=this.a
if(!s.u(b))s.m(0,b,new A.cG(A.x(t.S,t.r),new A.cc(A.x(t.N,t.d))))
s=s.h(0,b)
s.toString
return s}}
A.cG.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.cI.prototype={
b2(){return"IfdValueType."+this.b}}
A.dY.prototype={
B(a){return""},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.dY&&s.gbm()===b.gbm()&&s.gl(s)===b.gl(b)&&s.gH(s)===b.gH(b)},
gH(a){return 0},
bW(a){}}
A.cH.prototype={
gbm(){return B.m},
gl(a){return this.a.length},
U(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cH){s=this.a
r=b.a
s=s.length===r.length&&A.K(s)===A.K(r)}else s=!1
return s},
gH(a){return A.K(this.a)},
bW(a){var s=this.a
s.$flags&2&&A.k(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aW(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.b9(r[s])},
B(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.N(s)
return s}}
A.ja.prototype={}
A.hQ.prototype={
b2(){return"JpegChroma."+this.b}}
A.js.prototype={
h4(a){a=B.b.A(B.b.Y(a,1,100))
if(this.Q===a)return
this.i0(a<50?B.c.bz(5000/a):B.b.bz(200-a*2))
this.Q=a},
iU(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gd_()<1||b3.gcP()<1||b3.a==null)A.q(A.uI("Cannot encode an empty image"))
s=A.uV(!0)
b2.bs(s,216)
b2.bs(s,224)
s.av(16)
s.E(74)
s.E(70)
s.E(73)
s.E(70)
s.E(0)
s.E(1)
s.E(1)
s.E(0)
s.av(1)
s.av(1)
s.E(0)
s.E(0)
r=b3.e
b2.iA(s,r==null?b3.e=new A.hw(A.x(t.N,t.d)):r)
b2.iz(s)
r=b3.gd_()
q=b3.gcP()
b2.bs(s,192)
s.av(17)
s.E(8)
s.av(q)
s.av(r)
s.E(3)
s.E(1)
r=b4===B.ap
s.E(r?17:34)
s.E(0)
s.E(2)
s.E(17)
s.E(1)
s.E(3)
s.E(17)
s.E(1)
b2.iy(s)
b2.bs(s,218)
s.av(12)
s.E(3)
s.E(1)
s.E(0)
s.E(2)
s.E(17)
s.E(3)
s.E(17)
s.E(0)
s.E(63)
s.E(0)
b2.at=b2.as=0
p=b3.gd_()
o=b3.gcP()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.c0(b3,g,h,p,o,n,m,l,B.W)
f=b2.e
f===$&&A.j()
e=b2.r
e===$&&A.j()
k=b2.bc(s,n,r,k,f,e)
e=b2.f
e===$&&A.j()
f=b2.w
f===$&&A.j()
j=b2.bc(s,m,q,j,e,f)
i=b2.bc(s,l,q,i,b2.f,b2.w)}}else{r=t.p3
n=J.jp(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.jp(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.jp(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.c0(b3,g,h,p,o,e,a,a0,B.W)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.c0(b3,a1,h,p,o,a2,a3,a4,B.W)
a5=n[2]
a6=m[2]
a7=l[2]
b2.c0(b3,g,f,p,o,a5,a6,a7,B.W)
a8=n[3]
a9=m[3]
b0=l[3]
b2.c0(b3,a1,f,p,o,a8,a9,b0,B.W)
b2.eB(c,a,a3,a6,a9)
b2.eB(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.j()
a7=b2.r
a7===$&&A.j()
k=b2.bc(s,a8,r,b2.bc(s,a5,r,b2.bc(s,a2,r,b2.bc(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.j()
b0=b2.w
b0===$&&A.j()
j=b2.bc(s,c,q,j,a7,b0)
i=b2.bc(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.bg(s,B.b.a1(1,b1)-1,b1)
b2.bs(s,217)
return J.bF(B.e.gJ(s.c),0,s.a)},
c0(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gR()===B.q){s=a.a
s=(s==null?c:s.gX())==null&&a.ge3()>=3}else s=!1
if(s){s=a.a
this.hn(J.bE(s.gJ(s)),a.a.gaO(),a.ge3(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aR(m,n,q)
if(q==null)q=new A.e7()
l=q.gX()
l=l==null?c:l.gR()
k=(l==null?q.gR():l)!==B.q?q.aI(B.q):q
j=B.c.A(k.gL())
i=k.gl(k)<3?j:B.c.A(k.gT())
h=k.gl(k)<3?j:B.c.A(k.gS())
if(k.gl(k)===2||k.gl(k)>3){g=k.gl(k)===2?k.h(0,1)/k.gP():k.ga7()
f=1-g
j=B.b.Y(B.c.ar(j*g+a6.h(0,0)*f),0,255)
i=B.b.Y(B.c.ar(i*g+a6.h(0,1)*f),0,255)
h=B.b.Y(B.c.ar(h*g+a6.h(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
l=s[j]
e=i+256
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+512
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.b.D(l+e+s[d],16)
a3.$flags&2&&A.k(a3)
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
l=B.b.D(d+e+s[l],16)
a4.$flags&2&&A.k(a4)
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
d=B.b.D(l+e+s[d],16)
a5.$flags&2&&A.k(a5)
if(!(p<64))return A.a(a5,p)
a5[p]=d-128}},
hn(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
h=B.b.Y(B.c.ar(h*d+a1*c),0,255)
f=B.b.Y(B.c.ar(f*d+a2*c),0,255)
e=B.b.Y(B.c.ar(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
g=a0[h]
b=f+256
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+512
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.b.D(g+b+a0[a],16)
b1.$flags&2&&A.k(b1)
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
g=B.b.D(a+b+a0[g],16)
b2.$flags&2&&A.k(b2)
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
a=B.b.D(g+b+a0[a],16)
b3.$flags&2&&A.k(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
eB(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.b.ag(r,8)<4?b:c
else q=B.b.ag(r,8)<4?d:e
p=(B.b.a6(B.b.ag(r,32),8)<<4>>>0)+(B.b.ag(r,4)<<1>>>0)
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
s&2&&A.k(a)
if(!(r<64))return A.a(a,r)
a[r]=(o+n+m+l)/4}},
bs(a,b){a.E(255)
a.E(b&255)},
i0(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bz((B.cu[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a3[q]
r&2&&A.k(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bz((B.cm[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a3[n]
o&2&&A.k(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a3,i)
f=B.a3[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aW[h]
c=B.aW[g]
l&2&&A.k(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.k(k)
k[i]=1/(f*d*c*8);++i}},
cr(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.lk(l,s)},
i1(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.k(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
hP(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
s&2&&A.k(d6)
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
s&2&&A.k(d6)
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
o=d5>0?B.c.A(d5+0.5):B.c.A(d5-0.5)
s.$flags&2&&A.k(s)
s[q]=o}return s},
iA(a,b){var s,r
if(b.gM(0))return
s=A.uV(!1)
b.aW(s)
r=J.bF(B.e.gJ(s.c),0,s.a)
this.bs(a,225)
a.av(r.length+8)
a.b9(1165519206)
a.av(0)
a.b8(r)},
iz(a){var s,r,q
this.bs(a,219)
a.av(132)
a.E(0)
for(s=this.a,r=0;r<64;++r)a.E(s[r])
a.E(1)
for(s=this.b,q=0;q<64;++q)a.E(s[q])},
iy(a){var s,r,q,p,o,n,m,l
this.bs(a,196)
a.av(418)
a.E(0)
for(s=0;s<16;){++s
a.E(B.b6[s])}for(r=0;r<=11;++r)a.E(B.ac[r])
a.E(16)
for(q=0;q<16;){++q
a.E(B.aU[q])}for(p=0;p<=161;++p)a.E(B.aX[p])
a.E(1)
for(o=0;o<16;){++o
a.E(B.b0[o])}for(n=0;n<=11;++n)a.E(B.ac[n])
a.E(17)
for(m=0;m<16;){++m
a.E(B.aY[m])}for(l=0;l<=161;++l)a.E(B.b1[l])},
bc(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.hP(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a3[r]
p=d[r]
s&2&&A.k(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.bg(a,a2.a[0],a2.b[0])
else{n=B.b.gfu(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.bg(a,q[n],a2.b[n])
e.bg(a,A.yj(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.bg(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.D(j,4)
for(h=1;h<=i;++h)e.bg(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.gfu(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.bg(a,q[f],p[f])
e.bg(a,g>0?g:g+B.b.a1(1,n)-1,n)
l=k+1}if(m!==63)e.bg(a,q[0],p[0])
return s},
bg(a,b,c){var s,r,q=this
q.as=(B.b.a1(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.bd(q.as,s)&255
a.E(r)
if(r===255)a.E(0)}q.as=(q.as&B.b.a1(1,s)-1)>>>0}}
A.lk.prototype={
gl(a){return this.b}}
A.jf.prototype={
b2(){return"FrameType."+this.b}}
A.eS.prototype={
hb(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.f(A.uI("An Image can only have 1-4 channels."))
if(a8===3)a9=B.al
else if(a8===4)a9=B.ak
else{s=a8===1?B.aN:B.aM
a9=s}if(a8===1)a9=B.aN
else if(a8===2)a9=B.aM
else if(a8===3){if(a9!==B.al&&a9!==B.aL)a9=B.al}else if(a8===4)if(a9!==B.aI&&a9!==B.ak&&a9!==B.aJ&&a9!==B.aK)a9=B.ak
if(b4<0||a5<0)A.q(A.b3("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.hE(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bE(s.gJ(s))
q=J.bF(b,c,null)
if(a1===B.L)b2=B.c.aU(b4*a8/8)
else if(a1===B.M){s=B.c.aU(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.P)s=B.c.aU(s/2)
else{p=B.cL.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaO()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.az(r,m,m+n,A.a2(q,l,l+n))
if(a8===3&&a9===B.aL)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gL()
j.sL(j.gS())
j.sS(i)}else{s=a8===4
if(s&&a9===B.aJ)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gL()
h=j.gT()
g=j.gS()
j.sL(j.gG())
j.sT(g)
j.sS(h)
j.sG(i)}else if(s&&a9===B.aK)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gL()
h=j.gT()
g=j.gS()
j.sL(j.gG())
j.sT(i)
j.sS(h)
j.sG(g)}else if(s&&a9===B.aI)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gL()
h=j.gT()
g=j.gS()
f=j.gG()
j.sL(g)
j.sT(h)
j.sS(i)
j.sG(f)}}},
hE(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aU(a*d/8)
r=new A.eT(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aU(a/8)
r=new A.eT(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aU(a*(d<<1>>>0)/8)
r=new A.eV(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aU(a/4)
r=new A.eV(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aU(a*1.5):B.c.aU(a/2)
r=new A.eW(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aU(a/2)
r=new A.eW(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.eX(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.eX(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.eU(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.eU(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.hH(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.hG(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.hE(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.hF(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.hB(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.hC(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.hD(new Float64Array(a*b*4*d),a,b,d)
break}},
B(a){var s=this
return"Image("+s.gd_()+", "+s.gcP()+", "+s.gR().b+", "+s.ge3()+")"},
gd_(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gcP(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gR(){var s=this.a
s=s==null?null:s.gR()
return s==null?B.q:s},
gq(a){var s=this.a
return s.gq(s)},
ge3(){var s=this.a
s=s==null?null:s.gX()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aZ.prototype={
gX(){return null}}
A.hB.prototype={
gR(){return B.Q},
gJ(a){return B.t.gJ(this.d)},
gaO(){return this.a*this.c*2},
gq(a){return A.uW(this)},
gl(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.di)||c.d!==this)c=A.uW(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.hC.prototype={
gR(){return B.N},
gJ(a){return B.C.gJ(this.d)},
gq(a){return A.uX(this)},
gl(a){return this.d.byteLength},
gaO(){return this.a*this.c*4},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dj)||c.d!==this)c=A.uX(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.hD.prototype={
gR(){return B.O},
gJ(a){return B.ad.gJ(this.d)},
gl(a){return this.d.byteLength},
gq(a){return A.uY(this)},
gaO(){return this.a*this.c*8},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dk)||c.d!==this)c=A.uY(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.hE.prototype={
gR(){return B.a1},
gJ(a){return B.ay.gJ(this.d)},
gq(a){return A.uZ(this)},
gl(a){return this.d.byteLength},
gaO(){return this.a*this.c*2},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dl)||c.d!==this)c=A.uZ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.hF.prototype={
gR(){return B.a2},
gJ(a){return B.a6.gJ(this.d)},
gaO(){return this.a*this.c*4},
gq(a){return A.v_(this)},
gl(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dm)||c.d!==this)c=A.v_(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.hG.prototype={
gR(){return B.a0},
gJ(a){return B.az.gJ(this.d)},
gaO(){return this.a*this.c},
gq(a){return A.v0(this)},
gl(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dn)||c.d!==this)c=A.v0(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.eT.prototype={
jL(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dN()
this.d=s},
gR(){return B.L},
gl(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?1:s},
gJ(a){var s=this.d
s===$&&A.j()
return B.e.gJ(s)},
gq(a){return A.v1(this)},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dp)||c.f!==this)c=A.v1(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.b.D(s,3)
c.d=s&7
return c},
B(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gaO(){return this.e},
gX(){return this.f}}
A.eU.prototype={
gR(){return B.Z},
gJ(a){return B.t.gJ(this.d)},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?65535:s},
gaO(){return this.a*this.c*2},
gq(a){return A.v2(this)},
gl(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dq)||c.d!==this)c=A.v2(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.eV.prototype={
jM(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dN()
this.d=s},
gR(){return B.M},
gJ(a){var s=this.d
s===$&&A.j()
return B.e.gJ(s)},
gq(a){return A.v3(this)},
gl(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?3:s},
aR(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dr)||c.f!==this)c=A.v3(this)
c.a=a
c.b=b
s=c.gfv()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.b.D(q,3)
c.d=q&7
return c},
B(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaO(){return this.e},
gX(){return this.f}}
A.hH.prototype={
gR(){return B.a_},
gJ(a){return B.w.gJ(this.d)},
gaO(){return this.a*this.c*4},
gq(a){return A.v4(this)},
gl(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.ds)||c.d!==this)c=A.v4(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.eW.prototype={
jN(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dN()
this.d=s},
gR(){return B.P},
gJ(a){var s=this.d
s===$&&A.j()
return B.e.gJ(s)},
gq(a){return A.v5(this)},
gl(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?15:s},
aR(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dt)||c.e!==this)c=A.v5(this)
c.a=a
c.b=b
s=c.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.b.D(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.b.D(a*r,3)}c.c=s
s=a*r
c.d=r>7?s&4:s&7
return c},
B(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gaO(){return this.e},
gX(){return this.f}}
A.eX.prototype={
gR(){return B.q},
gJ(a){return B.e.gJ(this.d)},
gaO(){return this.a*this.c},
gq(a){return A.v6(this)},
gl(a){return this.d.byteLength},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?255:s},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.du)||c.d!==this)c=A.v6(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.di.prototype={
aa(){var s=this
return new A.di(s.a,s.b,s.c,s.d)},
gR(){return B.Q},
gl(a){return this.d.c},
gX(){return null},
gP(){return 1},
gn(){return this},
k(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
h(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cF(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aH
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cF(a)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aH
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aH
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cF(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cF(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aH
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aH
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cF(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cF(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aH
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aH
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cF(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cF(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/1},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.di){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
r=n.d
q=r.c
if(s.gl(b)!==q)return!1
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dj.prototype={
aa(){var s=this
return new A.dj(s.a,s.b,s.c,s.d)},
gl(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.N},
gn(){return this},
k(){var s,r=this,q=r.d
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
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gT(){var s=this.d,r=s.c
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
sT(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gS(){var s=this.d,r=s.c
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
sS(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gG(){var s=this.d,r=s.c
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
sG(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga7(){return this.gG()/1},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dj){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
r=n.d
q=r.c
if(s.gl(b)!==q)return!1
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dk.prototype={
aa(){var s=this
return new A.dk(s.a,s.b,s.c,s.d)},
gl(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.O},
gn(){return this},
k(){var s,r=this,q=r.d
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
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gT(){var s=this.d,r=s.c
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
sT(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gS(){var s=this.d,r=s.c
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
sS(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gG(){var s=this.d,r=s.c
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
sG(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga7(){return this.gG()/1},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dk){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
r=n.d
q=r.c
if(s.gl(b)!==q)return!1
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dl.prototype={
aa(){var s=this
return new A.dl(s.a,s.b,s.c,s.d)},
gl(a){return this.d.c},
gX(){return null},
gP(){return 32767},
gR(){return B.a1},
gn(){return this},
k(){var s,r=this,q=r.d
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(a)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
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
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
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
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/32767},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dl){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
r=n.d
q=r.c
if(s.gl(b)!==q)return!1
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dm.prototype={
aa(){var s=this
return new A.dm(s.a,s.b,s.c,s.d)},
gl(a){return this.d.c},
gX(){return null},
gP(){return 2147483647},
gR(){return B.a2},
gn(){return this},
k(){var s,r=this,q=r.d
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(a)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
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
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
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
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/2147483647},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dm){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
r=n.d
q=r.c
if(s.gl(b)!==q)return!1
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dn.prototype={
aa(){var s=this
return new A.dn(s.a,s.b,s.c,s.d)},
gl(a){return this.d.c},
gX(){return null},
gP(){return 127},
gR(){return B.a0},
gn(){return this},
k(){var s,r=this,q=r.d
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(a)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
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
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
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
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/127},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dn){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
r=n.d
q=r.c
if(s.gl(b)!==q)return!1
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dp.prototype={
aa(){var s=this
return new A.dp(s.a,s.b,s.c,s.d,s.e,s.f)},
gl(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?1:s},
gR(){return B.L},
gn(){return this},
k(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.b.D(q,3)}q=r.c
p=p.d
p===$&&A.j()
return q<p.byteLength},
dE(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.j()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.b.bd(s[q],p)&1},
aF(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dE(a):0
else s=r.ck(this.dE(0),a)
return s},
c3(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.j()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.Y(B.c.A(b),0,1)
if(!(r>=0&&r<8))return A.a(B.b_,r)
o=B.b_[r]
n=B.b.a1(p,r)
m.$flags&2&&A.k(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aF(b)},
m(a,b,c){return this.c3(b,c)},
gL(){return this.aF(0)},
sL(a){this.c3(0,a)},
gT(){return this.f.c===2?this.aF(0):this.aF(1)},
sT(a){this.c3(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aF(0):this.aF(2)},
sS(a){this.c3(this.f.c===2?0:2,a)},
gG(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cl(s.dE(0))
else{q=r.c
if(q===2)r=s.aF(1)
else r=q<4?r.gP():s.aF(3)}return r},
sG(a){this.c3(this.f.c===2?1:3,a)},
ga7(){return this.gG()/this.f.gP()},
ga9(){return this.f.c===2?this.aF(0):A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dp){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gl(b)!==q)return!1
if(p.aF(0)!==s.h(b,0))return!1
if(q>1){if(p.aF(1)!==s.h(b,1))return!1
if(q>2){if(p.aF(2)!==s.h(b,2))return!1
if(q>3)if(p.aF(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dq.prototype={
aa(){var s=this
return new A.dq(s.a,s.b,s.c,s.d)},
gl(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?65535:s},
gR(){return B.Z},
gn(){return this},
k(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aX(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.ck(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aX(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.h1(r[s])
r=s}return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(a)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s,r=this,q=r.d,p=q.e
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
s=p.h0(q[s])
q=s}return q},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s,r=this,q=r.d,p=q.e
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
s=p.h_(q[s])
q=s}return q},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>3){q=q.d
p=r.c+3
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=q.gP()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.cl(q[s])
q=s}return q},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/this.d.gP()},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dq){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gl(b)!==q)return!1
if(p.aX(0)!==s.h(b,0))return!1
if(q>1){if(p.aX(1)!==s.h(b,1))return!1
if(q>2){if(p.aX(2)!==s.h(b,2))return!1
if(q>3)if(p.aX(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dr.prototype={
aa(){var s=this
return new A.dr(s.a,s.b,s.c,s.d,s.e,s.f)},
gl(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?3:s},
gR(){return B.M},
gfv(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
k(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gfv()
s.d=r&7
s.c=s.e+B.b.D(r,3)}r=s.c
q=q.d
q===$&&A.j()
return r<q.length},
dF(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.j()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bd(s[r],q)&3},
aG(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dF(a):0
else s=r.ck(this.dF(0),a)
return s},
c4(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.j()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.Y(B.c.A(b),0,3)
o=B.b.D(r,1)
if(!(o<4))return A.a(B.aT,o)
n=B.aT[o]
o=B.b.a1(p,r)
m.$flags&2&&A.k(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aG(b)},
m(a,b,c){return this.c4(b,c)},
gL(){return this.aG(0)},
sL(a){this.c4(0,a)},
gT(){return this.f.c===2?this.aG(0):this.aG(1)},
sT(a){this.c4(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aG(0):this.aG(2)},
sS(a){this.c4(this.f.c===2?0:2,a)},
gG(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cl(s.dF(0))
else{q=r.c
if(q===2)r=s.aG(1)
else r=q<4?r.gP():s.aG(3)}return r},
sG(a){this.c4(this.f.c===2?1:3,a)},
ga7(){return this.gG()/this.f.gP()},
ga9(){return this.f.c===2?this.aG(0):A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dr){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gl(b)!==q)return!1
if(p.aG(0)!==s.h(b,0))return!1
if(q>1){if(p.aG(1)!==s.h(b,1))return!1
if(q>2){if(p.aG(2)!==s.h(b,2))return!1
if(q>3)if(p.aG(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.ds.prototype={
aa(){var s=this
return new A.ds(s.a,s.b,s.c,s.d)},
gl(a){return this.d.c},
gX(){return null},
gP(){return 4294967295},
gR(){return B.a_},
gn(){return this},
k(){var s,r=this,q=r.d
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(a)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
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
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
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
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/4294967295},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ds){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
r=n.d
q=r.c
if(s.gl(b)!==q)return!1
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.dt.prototype={
aa(){var s=this
return new A.dt(s.a,s.b,s.c,s.d,s.e)},
gl(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.e.f},
gP(){var s=this.e.f
s=s==null?null:s.gP()
return s==null?15:s},
gR(){return B.P},
gn(){return this},
k(){var s,r,q,p=this,o=p.e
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
o===$&&A.j()
return s<o.length},
dG(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.j()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bd(s[r],q)&15},
aH(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dG(a):0
else s=r.ck(this.dG(0),a)
return s},
c5(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.j()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.Y(B.c.A(b),0,15)
o=r===4?15:240
n=B.b.a1(p,r)
m.$flags&2&&A.k(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aH(b)},
m(a,b,c){return this.c5(b,c)},
gL(){return this.aH(0)},
sL(a){this.c5(0,a)},
gT(){return this.e.c===2?this.aH(0):this.aH(1)},
sT(a){this.c5(this.e.c===2?0:1,a)},
gS(){return this.e.c===2?this.aH(0):this.aH(2)},
sS(a){this.c5(this.e.c===2?0:2,a)},
gG(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.cl(s.dG(0))
else{q=r.c
if(q===2)r=s.aH(1)
else r=q<4?r.gP():s.aH(3)}return r},
sG(a){this.c5(this.e.c===2?1:3,a)},
ga7(){return this.gG()/this.e.gP()},
ga9(){return this.e.c===2?this.aH(0):A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dt){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){q=p.e.c
s=J.u(b)
if(s.gl(b)!==q)return!1
if(p.aH(0)!==s.h(b,0))return!1
if(q>1){if(p.aH(1)!==s.h(b,1))return!1
if(q>2){if(p.aH(2)!==s.h(b,2))return!1
if(q>3)if(p.aH(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.du.prototype={
aa(){var s=this
return new A.du(s.a,s.b,s.c,s.d)},
gl(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?255:s},
gR(){return B.q},
gn(){return this},
k(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aX(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.ck(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aX(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(B.c.Y(c,0,255))
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.h1(r[s])
r=s}return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(B.c.Y(a,0,255))
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s,r=this,q=r.d,p=q.e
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
s=p.h0(q[s])
q=s}return q},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s,r=this,q=r.d,p=q.e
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
s=p.h_(q[s])
q=s}return q},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s,r=this,q=r.d,p=q.e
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
s=p.cl(q[s])
q=s}return q},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/this.d.gP()},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.du){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gl(b)!==q)return!1
if(p.aX(0)!==s.h(b,0))return!1
if(q>1){if(p.aX(1)!==s.h(b,1))return!1
if(q>2){if(p.aX(2)!==s.h(b,2))return!1
if(q>3)if(p.aX(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aI(a){return A.bS(this,null,a,null)},
$iG:1,
$iQ:1,
$iL:1}
A.e7.prototype={
aa(){return new A.e7()},
gl(a){return 0},
gP(){return 0},
gR(){return B.q},
gX(){return null},
h(a,b){return 0},
m(a,b,c){},
gL(){return 0},
sL(a){},
gT(){return 0},
sT(a){},
gS(){return 0},
sS(a){},
gG(){return 0},
sG(a){},
ga7(){return 0},
ga9(){return 0},
gn(){return this},
k(){return!1},
U(a,b){if(b==null)return!1
return b instanceof A.e7},
gH(a){return 0},
gq(a){return new A.ac(this)},
aI(a){return this},
$iG:1,
$iQ:1,
$iL:1}
A.ji.prototype={
B(a){return"ImageException: "+this.a}}
A.jH.prototype={
E(a){var s,r=this,q=r.a
if(q===r.c.length)r.eS(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.k(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
b8(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.eS(r)
r=p.c
q=p.a
B.e.az(r,q,q+s,a)
p.a+=s},
av(a){var s=this
if(s.b){s.E(B.b.D(a,8)&255)
s.E(a&255)
return}s.E(a&255)
s.E(B.b.D(a,8)&255)},
b9(a){var s=this
if(s.b){s.E(B.b.D(a,24)&255)
s.E(B.b.D(a,16)&255)
s.E(B.b.D(a,8)&255)
s.E(a&255)
return}s.E(a&255)
s.E(B.b.D(a,8)&255)
s.E(B.b.D(a,16)&255)
s.E(B.b.D(a,24)&255)},
eS(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.az(q,0,this.a,s)
this.c=q},
gl(a){return this.a}}
A.T.prototype={
b2(){return"PdfEditReason."+this.b}}
A.es.prototype={
dW(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.t4(),b0=$.xd(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.f(A.M("Pattern matching error"))
r=A.cC(b6,0)
q=A.cC(b6,4)
p=A.cC(b6,8)
o=A.cC(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.cC(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.cC(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.cC(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.cC(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.iY(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.co()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.co()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.co()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.co()
o=(g^d)>>>0
A.iW(b6,k,a2)
A.iW(b6,j,a3)
A.iW(b6,i,a4)
A.iW(b6,h,o)}}}
A.iY.prototype={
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
$S:59}
A.iV.prototype={
$1(a){var s,r,q,p=$.t4(),o=a>>>24,n=p.length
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
A.iX.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:21}
A.hq.prototype={
B(a){return this.b.B(0)},
fN(a,b,c){var s=this,r=s.a.bl(a,b),q=r.a,p=r.b,o=new A.j6(),n=new A.j5()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cT(a,b){return this.fN(a,b,0)},
iS(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.j2(b)+" RG "+B.c.aD(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.y)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fN(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.aq(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.a.cn(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.f(A.M("Pattern matching error"))
if(typeof f!=="number")return f.O()
if(typeof h!=="number")return A.B(h)
if(typeof i!=="number")return i.O()
if(typeof g!=="number")return A.B(g)
e.c2(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.aq(o[l],B.a.gI(o),"l")
s.a+="S\n"}},
iQ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.j2(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.y)(a),++q){p=a[q]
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
if(!n)throw A.f(A.M("Pattern matching error"))
if(typeof k!=="number")return k.a4()
p=B.c.aD(B.c.Y(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.O()
p=m+k*c
A.a3(j)
this.aq(j,p,"m")
if(typeof l!=="number")return A.B(l)
this.aq(j+l,p,"l")
s.a+="S\n"}},
iR(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.f(A.M("Pattern matching error"))
n=new A.j3(f)
m=new A.j4(f)
h.cT(s,q)
h.cT(f.d+f.b,f.c+f.a)
s=h.b
r=A.j2(b)+" rg "+A.j2(A.y2(b))+" RG "+B.c.aD(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.aq(A.a3(r),A.a3(q),"m")
q=n.$1(16)
r=m.$1(1)
h.aq(A.a3(q),A.a3(r),g)
h.c2(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.aq(A.a3(r),A.a3(q),g)
h.c2(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.aq(A.a3(q),A.a3(r),g)
r=n.$1(5)
q=m.$1(19)
h.aq(A.a3(r),A.a3(q),g)
q=n.$1(5)
r=m.$1(15)
h.aq(A.a3(q),A.a3(r),g)
r=n.$1(4)
q=m.$1(15)
h.aq(A.a3(r),A.a3(q),g)
h.c2(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.aq(A.a3(q),A.a3(r),g)
h.c2(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dI,B.dJ,B.dH],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.aq(A.a3(j),A.a3(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.aq(A.a3(p),A.a3(i),g)}s.a+="S\n"},
c2(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.aq(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.aq(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.aq(c,d,"c")},
aq(a,b,c){var s,r,q
this.c=new A.v(a,b)
s=this.a.bl(a,b)
r=this.b
q=B.c.aD(s.a,3)+" "+B.c.aD(s.b,3)+" "+c+"\n"
r.a+=q}}
A.j6.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:52}
A.j5.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:52}
A.j3.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:14}
A.j4.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:14}
A.rv.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.ke)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cO(m))B.a.C(l,a.a_(m,new A.ru(o,m),n))
return l},
$S:51}
A.ru.prototype={
$1(a){return A.B4(this.a,a,this.b)},
$S:73}
A.q_.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.f(B.bZ)
s=A.x(h,t.hW)
r=new A.q0(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.y)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.A(A.ap(n))).a,o)}for(h=this.b.gaJ(),q=h.a,n=A.h(h),h=new A.de(q.gq(q),h.b,n.i("de<1,2>")),q=this.c,n=n.y[1];h.k();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.wj(l)
if(!q.v(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aD(q,q.r,A.h(q).c),q=h.$ti.c;h.k();){n=h.d
i=A.wj(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a3(0,new A.pZ(a))
return a.aw()},
$S:13}
A.q0.prototype={
$1(a){var s,r
this.a.ca(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cV(A.b([],t.hd),A.x(r,t.N),A.a0(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:75}
A.pZ.prototype={
$2(a,b){return A.zM(this.a,A.m(a),t.hW.a(b))},
$S:79}
A.cV.prototype={}
A.bP.prototype={
gd6(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.av()
r.d=s
q=s}return q},
gce(){var s=this.gd6(),r=B.ax.h(0,s)
if(r==null)s=B.dS.v(0,s)?"other":null
else s=r
return s},
gfw(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gd6()!==3&&!s.cM("Cap")},
cM(a){return!J.E(A.e6(this.a,a,new A.kH(this),t.S),0)},
cY(a){return A.e6(this.a,a,new A.kT(this),t.N)},
bX(a,b){return!J.E(A.e6(this.a,a,new A.kN(this,b),t.S),0)},
gfF(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gjp(){return A.e5(this.a,new A.kK(this))},
e2(a){var s,r=this.a,q=t.S,p=A.e6(r,a,new A.kJ(this),q)
if(J.E(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.m(p)],t.a),q)
q=s
if(typeof q!=="number")return q.ba()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.m(p)],t.a),t.n)}},
jw(a){var s,r,q=null,p=this.a,o=A.am(p,16,new A.kL(this),t.H),n=J.u(o),m=n.gl(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.f(A.M("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bx(s,l,k,j)
r=a.aP(Math.min(A.aS(s),A.aS(k)),Math.max(A.aS(l),A.aS(j)))
if(typeof s!=="number")return s.aB()
if(typeof k!=="number")return A.B(k)
if(typeof l!=="number")return l.aB()
if(typeof j!=="number")return A.B(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
jn(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.am(s,32,new A.kI(this,n,a),o))
return m},
h6(a){var s,r,q,p,o,n,m,l=new A.kP(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.a8(n)
if(m!==0)k.push(n)}return k},
gh5(){return A.am(this.a,12,new A.kO(this),t.i)},
jC(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.am(s,16,new A.kR(this),r)},
bN(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cM(p))o.bX(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.kH.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kT.prototype={
$1(a){var s=this.a
return A.e5(s.a,new A.kS(s,a))},
$S:28}
A.kS.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:9}
A.kN.prototype={
$1(a){var s=this.a
return A.tq(s.a,this.b,new A.kM(s,a),t.S)},
$S:1}
A.kM.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.kK.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:9}
A.kJ.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kL.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.by(r,a,4)},
$S:11}
A.kI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.by(f,a,8)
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
if(!f)throw A.f(A.M("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.a.aY(j)
i=A.b([r,p,n,l],g)
B.a.aY(i)
return this.c.bx(B.a.gF(j),B.a.gF(i),B.a.gI(j),B.a.gI(i))},
$S:11}
A.kP.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.am(n,m*8,new A.kQ(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.u(l),r=this.b,q=0;q<s.gl(l);q+=2){p=r.aP(s.h(l,q),s.h(l,q+1))
B.a.C(n,A.b([p.a,p.b],o))}return n},
$S:11}
A.kQ.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.by(r,a,q*2)},
$S:11}
A.kO.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gI(A.by(q,a,3))
r=A.ad("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s",!0,!1,!1).cL(r.gjp())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.BS(s)},
$S:31}
A.kR.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.al(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.oV.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gce()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cM("IRT")
r=a.e2("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cY("Contents")
p=A.ad("\\r\\n|\\r",!0,!1,!1)
o=A.bf(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.jw(n)
l=a.jn(n)
n=a.h6(n)
k=e==="drawing"?a.gh5():1
j=a.jC()
i=a.cY("T")
h=A.wm(a.cY("M"))
if(h==null)h=A.wm(a.cY("CreationDate"))
g.c.m(0,q,A.ai(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gfw(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:18}
A.n_.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.b_(new A.a9(r,A.h(r).i("a9<1>")),j),r.C(0,s.a),r=A.aD(r,r.r,A.h(r).c),q=r.$ti.c;r.k();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.f(B.ab)
if(!A.iJ(l,a,p,new A.mV(s,p)))throw A.f(B.ab)}r=s.a
if(r.a!==0)A.B9(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.q(new A.cL("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.aU(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.y)(k),++n)A.zq(l,a,o,k[n])},
$S:4}
A.mV.prototype={
$1(a){var s,r,q,p
if(a.gce()==null)throw A.f(B.ab)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gfw())A.q(B.bW)
r=A.ad("\\r\\n|\\n",!0,!1,!1)
q=!1
if(a.bX("Contents",A.bf(s,r,"\r")))if(a.bX("M",A.ww(new A.bi(Date.now(),0,!1)))){if(a.cM("RC")){p=B.bo.hy(s,0,s.length)
r=p==null?s:p
r=a.bX("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.bf(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.q(B.bR)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.f(B.bF)},
$S:18}
A.n0.prototype={
$1(a){return J.E(t.d2.a(a).h(0,"kind"),"highlight")},
$S:158}
A.p4.prototype={
$1(a){var s,r,q,p=this,o=a.e2(a.gd6()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.e2("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:18}
A.p5.prototype={
$2(a,b){A.m(a)
return A.m(b)-a},
$S:9}
A.p6.prototype={
$1(a){return a.bN(0)},
$S:18}
A.mD.prototype={
$1(a){return B.ax.h(0,A.m(a))===this.a},
$S:0}
A.mE.prototype={
$0(){return A.q(B.y)},
$S:55}
A.mF.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a6(J.a8(this.c),2)],t.a),t.S)+1},
$S:1}
A.mG.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mH.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mI.prototype={
$2(a,b){A.aq(a)
A.aq(b)
if(b.length!==0&&!this.a.bX(a,b))throw A.f(B.y)},
$S:186}
A.mJ.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.nL.prototype={
$1(a){return this.a.a_(this.b,new A.nN(this.c,t.aG.a(a)),t.o)},
$S:188}
A.nN.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.iJ(s,a,o,new A.nM(p,o))},
$S:2}
A.nM.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:18}
A.nJ.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gce()==null||b.gfF())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:48}
A.nK.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gfF())throw A.f(B.y)},
$S:48}
A.oU.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bt(s==null?""+b:s,null)},
$S:9}
A.o7.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.e4.prototype={}
A.m5.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.f(B.bI)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.ax(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
d1(a,b){var s=this.e,r=new A.v(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).a_(b,new A.m6(this),t.R)
s.m(0,r,q)
s=q}else s=q
return s},
bu(){var s,r,q,p,o,n,m,l,k=this.c
k=A.r(new A.aB(k,A.h(k).i("aB<2>")),t.nP)
B.a.C(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.y)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.af(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.m6.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.aU(s,a)},
$S:24}
A.ns.prototype={
$1(a){return A.m(a)+1},
$S:1}
A.nt.prototype={
$0(){return 0},
$S:25}
A.nv.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.h7(r.b,a,r.c,null)
s=A.F(a)
B.a.C(r.d,new A.V(a,s.i("c(1)").a(new A.nB(r.a)),s.i("V<1,c>")))},
$S:30}
A.nB.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nw.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.u(a)
if(s.gM(a))return
A.Bw(r.b,r.c,a,new A.nx(a,r.d),b)
B.a.C(r.e,s.aN(a,new A.ny(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:78}
A.nx.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.u(s),q=0;q<r.gl(s);++q)p.push(q)
A.h7(a,p,this.b,null)},
$S:33}
A.ny.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nz.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bI(a)
for(r=A.F(s),q=r.c,r=r.i("bM<1>"),p=0;p<s.length;p+=20){o=new A.bM(s,p,null,r)
o.d9(s,p,null,q)
b.$1(o.cX(0,20).bI(0))}},
$S:86}
A.nA.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.a7(a),q=r.gq(a),p=n.b;q.k();){o=q.gn()
if(!p.v(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.bn(a,p.gaV(p)),n.d)},
$S:89}
A.nu.prototype={
$1(a){var s,r
t.L.a(a)
s=A.Bz(this.a,a)
r=A.F(a)
B.a.C(this.b,new A.U(a,r.i("l(1)").a(new A.nr(s)),r.i("U<1>")))
this.c.$2$isTidy(s,!0)},
$S:30}
A.nr.prototype={
$1(a){return!J.t9(this.a,A.m(a))},
$S:0}
A.pO.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(W)").a(c)
return A.aj(A.e3(this.a),new A.pP(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:91}
A.pP.prototype={
$1(a){A.h7(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.pN.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.u(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gl(s);++n){if(o)A.wF(a,n)
if(a.a_(n,new A.pK(q),p))B.a.p(c,n)
A.wI(a,n,null)}m=a.aw()
p=e.d
l=e.e
k=A.x8(m,new A.pL(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.ax(o.a,new A.bo(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.t(p.$1$3(j,c,new A.pM(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.k();){f=p.gn()
A.h7(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.wC(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:33}
A.pK.prototype={
$1(a){return A.qU(this.a,a)},
$S:0}
A.pL.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.pJ(),t.p)},
$S:21}
A.pJ.prototype={
$1(a){return a.aw()},
$S:13}
A.pM.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.a1(this.a,0,t.S),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),p=this.b,o=this.c,n=J.u(o);s.k();){m=s.c
m=m>=0?new A.v(q+m,r.gn()):A.q(A.J())
l=m.b
m=A.hb(a,m.a,!1)
k=A.hb(p,n.h(o,l),!0)
if(!A.wO(A.ua(m),A.ua(k)))j.push(l)}return j},
$S:34}
A.pS.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.h7(p,o,a,null)
s=A.vV(a)
if(s===0)return B.av
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.hb(a,q,!1))
for(q=0;q<o.length;++q)A.wF(a,q)
return A.aj(A.e3(p.a),new A.pR(a,o,s,r),t.L)},
$S:34}
A.pR.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.h7(m.a,k,a,null)
if(A.vV(a)===m.c)return B.av
l=A.b([],l)
for(k=A.a1(s,0,t.S),s=J.t(k.a),q=k.b,k=new A.A(s,q,A.h(k).i("A<1>")),p=m.d;k.k();){o=k.c
o=o>=0?new A.v(q+o,s.gn()):A.q(A.J())
r=o.a
n=A.hb(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.x9(n,p[r]))l.push(o.b)}return l},
$S:34}
A.oa.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.a8(s.d),s.e],t.a),t.S)},
$S:1}
A.p8.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.a_(p,new A.p7(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.E(r,0))throw A.f(B.aQ)
try{n.j("FPDFPage_InsertObject",A.b([a,A.oD(n,r,s.bB(0,s.gbi()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.q(B.D)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],l),t.n)}},
$S:2}
A.p7.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.aU(s,a)},
$S:98}
A.nG.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.qU(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gZ()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gZ()],s),r)
this.b.p(0,this.c)},
$S:4}
A.nY.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.am(q,16,new A.nX(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.ag(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.nX.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:4}
A.p1.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.f(B.an)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.x(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.a1(m,0,l),j=J.t(k.a),i=k.b,k=new A.A(j,i,A.h(k).i("A<1>"));k.k();){h=k.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.J())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aI(p,p.$ti.i("aI<1,2>")).a0(0,new A.p_()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.iI(e))k.push(e)
d=A.uK(new A.U(k,t.gw.a(p.gbv()),t.fT),a6)
if(d!=null)throw A.f(A.bw(B.dq,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.f(A.bw(B.dr,a2,a2,B.f,a2,B.a.gF(k)+1))
if(k.length!==0)return A.tJ(s,m)}c=A.vU(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.C(a3,c)
b=A.wk(a7,a3)
a3=A.b_(n,a6)
a3.C(0,b)
for(a4=A.a1(m,0,l),a5=J.t(a4.a),a6=a4.b,a4=new A.A(a5,a6,A.h(a4).i("A<1>"));a4.k();){o=a4.c
o=o>=0?new A.v(a6+o,a5.gn()):A.q(A.J())
a=o.a
f=o.b
a0=f.c
if(!a3.v(0,a)&&B.b.ag(a0,4)===0)continue
A.w_(a7,a,s.d1(f.a,f.b),a0)}a1=b.a===0?a7.aw():A.Ct(a7.aw(),new A.p0(s))
a3=s.c
return A.xc(a1,a7,new A.aB(a3,A.h(a3).i("aB<2>")))},
$S:13}
A.p_.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:99}
A.p0.prototype={
$0(){var s=this.a
return A.aj(A.ax(s.a,B.a.gF(s.b)),new A.oZ(),t.p)},
$S:21}
A.oZ.prototype={
$1(a){return a.aw()},
$S:13}
A.oP.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.nP.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.wk(a,A.vU(o,n,A.cJ(n.length,t.S),a,!0))
for(n=A.a1(n,0,t.aK),s=J.t(n.a),r=n.b,n=new A.A(s,r,A.h(n).i("A<1>"));n.k();){q=n.c
q=q>=0?new A.v(r+q,s.gn()):A.q(A.J())
p=q.b
A.w_(a,q.a,o.d1(p.a,p.b),p.c)}o=o.c
return A.xc(a.aw(),a,new A.aB(o,A.h(o).i("aB<2>")))},
$S:13}
A.eR.prototype={}
A.c0.prototype={
j6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.jZ(e,this)
p=new A.k_(e,this)
o=J.u(a)
n=Math.max(J.uu(q.$1(o.h(a,0))),0)
m=Math.min(J.us(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.uu(p.$1(o.h(a,1))),0)
k=Math.min(J.us(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.jY.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.u(a)
q=r.gl(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.f(A.M("Pattern matching error"))
n.toString
r=B.c.A(A.ap(n))
q=A.b([],t.u)
p.toString
s=J.t(s.a(p))
while(s.k()){m=s.gn()
m.toString
q.push(A.ap(m))}s=this.a
o.toString
l=B.c.A(A.ap(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.c0(r,q,s[l])},
$S:112}
A.jZ.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:14}
A.k_.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:14}
A.h4.prototype={
gja(){return""+this.c+":"+this.d},
gce(){var s=B.l.h(0,this.f)
s.toString
return s},
gjh(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="comboBox"){s=B.l.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gcc(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gZ(),q.e],t.a),t.S)
q.r!==$&&A.av()
q.r=r
p=r}return p},
ge1(){return(this.gcc()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfK(){var s=B.l.h(0,this.f)
s.toString
return s==="text"&&(this.gcc()&4096)!==0},
ge0(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gZ(),this.e],t.a),t.S)!==0},
gb1(){var s,r=this,q=r.w
if(q===$){s=A.e5(r.a.a,new A.ms(r))
r.w!==$&&A.av()
r.w=s
q=s}return q},
gjE(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.e5(this.a.a,new A.mu(this)):""},
ge4(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h===$){s=i.f
r=B.l.h(0,s)
r.toString
if(r!=="comboBox"){s=B.l.h(0,s)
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
if(k===0){k=r.e=q.cU(m)
if(k===0)A.q(B.Y)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.e5(q,new A.mt(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.av()
h=i.x=j}return h},
gcZ(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.ge4(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cU(n)
if(k===0)A.q(B.Y)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.e5(o,new A.mv(j))},
gj1(){return A.am(this.a.a,4,new A.mr(this),t.jX)},
hW(a){return!J.E(A.e6(this.a.a,a,new A.mm(this),t.S),0)},
geT(){return A.e6(this.a.a,"MaxLen",new A.mo(this),t.I)},
ia(){var s,r,q,p=this
if(p.ge1()||(p.gcc()&8388608)!==0)return null
p.dN(B.h.a4("i",5000))
s=p.a
r=s.a
q=A.e5(r,new A.mp(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gZ()],t.a),t.S)
return q>0&&q<5000?q:null},
ds(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gZ(),this.e],t.a),t.S)===0)throw A.f(A.bw(B.d3,null,this.gb1(),B.f,null,null))},
dN(a){var s,r,q=this
q.ds()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gZ(),q.b],t.a),t.S)
A.tq(r,a,new A.mq(q),t.o)},
im(a){var s,r,q,p,o=this
if(o.ge0()===a)return
o.ds()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gZ(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gZ()],q),p)
if(o.ge0()===a)return
s=o.gce()==="radioButton"&&!a?B.d5:B.ba
throw A.f(A.bw(s,null,o.gb1(),B.f,null,null))},
hq(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.ge4(),h=B.a.aM(i,a)
if(h<0){i=B.l.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gcc()&262144)===0)throw A.f(A.eO('"'+a+'" is not one of the choices of "'+k.gb1()+'".'))
return k.f5(a)}k.ds()
if((k.gcc()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cU(n)
if(l===0)A.q(B.Y)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gZ(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gZ()],r),q)
if(k.gcZ()!==a)throw A.f(A.bw(B.ba,null,k.gb1(),B.f,null,null))},
f5(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ad("[\u2018\u2019\u201a\u2032]",!0,!1,!1)
l=A.bf(a,l,"'")
s=A.ad("[\u201c\u201d\u201e\u2033]",!0,!1,!1)
l=A.bf(l,s,'"')
s=A.ad("[\u2010-\u2015\u2212]",!0,!1,!1)
l=A.bf(l,s,"-")
s=A.ad("[\xa0\u2000-\u200a\u202f]",!0,!1,!1)
l=A.bf(l,s," ")
s=A.ad("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]",!0,!1,!1)
l=A.bf(l,s,"")
l=A.bf(l,"\u2026","...")
s=A.ad(m,!0,!1,!1)
r=o.gfK()?"\r":" "
q=A.bf(l,s,r)
if(o.gcZ()===q)return
if(!o.ho(q)){l=o.gjh()?B.d7:B.bb
throw A.f(A.bw(l,n,o.gb1(),B.f,n,n))}p=o.geT()
if(p!=null&&new A.cS(q).gl(0)>p)throw A.f(A.bw(B.d8,n,o.gb1(),B.f,p,n))
o.dN(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gZ()],t.a),t.S)
l=o.gcZ()
s=A.ad(m,!0,!1,!1)
l=A.bf(l,s,"\n")
s=A.ad(m,!0,!1,!1)
if(l!==A.bf(q,s,"\n"))throw A.f(A.bw(B.d9,n,o.gb1(),B.f,n,n))},
ho(a){var s,r,q,p=new A.ml()
if(new A.cS(a).K(0,new A.mg(p)))return!1
s=t.mO
r=s.i("U<e.E>")
q=A.b_(new A.U(new A.cS(a),s.i("l(e.E)").a(new A.mh(p)),r),r.i("e.E"))
if(q.a===0)return!0
p=new A.mj(this)
return q.a0(0,new A.mi(p.$1(" "),p))}}
A.ms.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:9}
A.mu.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:9}
A.mt.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gZ(),s.e,this.b,a,b],t.a),t.S)},
$S:9}
A.mv.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:9}
A.mr.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gZ(),r.e,a],t.a),t.S)===0)return null
s=B.a.gd2(A.by(p,a,1))
return s>0?s:null},
$S:113}
A.mm.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.mo.prototype={
$1(a){var s=this.a
return A.am(s.a.a,4,new A.mn(s,a),t.I)},
$S:47}
A.mn.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.A(B.a.gd2(A.by(q,a,1)))
return s>0?s:null},
$S:47}
A.mp.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gZ(),s.b,a,b],t.a),t.S)},
$S:9}
A.mq.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gZ(),s.b,a],t.a),t.n)},
$S:2}
A.ml.prototype={
$1(a){return a<127},
$S:0}
A.mg.prototype={
$1(a){var s
A.m(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.mh.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.mj.prototype={
$1(a){var s,r=this.a
r.dN(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gZ()],t.a),t.S)
return A.wE(s,new A.mk(r))},
$S:119}
A.mk.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gZ(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.mi.prototype={
$1(a){return!A.x9(this.a,this.b.$1(A.bZ(A.m(a))))},
$S:0}
A.pQ.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.qU(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gZ()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gZ()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gZ()],s),r)}},
$S:2}
A.rA.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.ke),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cO(r))continue
A.tW(a,r,new A.ry(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.E(o[s].h(0,"page"),r))break A
A.tW(a,r,new A.rz(p,a,r,o))}++r}return o},
$S:51}
A.ry.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.tK(s.b,a,q,new A.rx(s.d,q,r,A.aU(r,a)))},
$S:2}
A.rx.prototype={
$1(a){var s,r,q,p=this,o=a.gb1(),n=a.f,m=B.l.h(0,n)
m.toString
s=A.tX(p.c,a.e,p.d)
r=a.gcZ()
q=B.l.h(0,n)
q.toString
if(q!=="checkBox"){n=B.l.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.ge0()
B.a.p(p.a,A.ai(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gjE(),"options",a.ge4(),"isReadOnly",a.ge1(),"isMultiline",a.gfK(),"fontSize",a.gj1()],t.N,t.X))},
$S:36}
A.rz.prototype={
$1(a){var s=this
A.tK(s.b,a,s.c,new A.rw(s.a,s.d))},
$S:2}
A.rw.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.l.h(0,a.f)
s.toString
if(s==="text"){s=a.geT()
if(s==null)s=a.hW("T")?null:a.ia()}else s=null
r.m(0,"maxLength",s)
return s},
$S:36}
A.qs.prototype={
$1(a){return isFinite(A.a3(a))},
$S:10}
A.qv.prototype={
$1$1(a,b){var s=this
b.i("0(W)").a(a)
return A.aj(A.ax(s.a,s.b),new A.qw(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:123}
A.qw.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.bT)
s=this.a
if(s.length!==0)A.zK(a,s)
a.dX()
s=this.b
new A.a9(s,A.h(s).i("a9<1>")).a3(0,a.giJ())
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.qy.prototype={
$2(a,b){var s,r,q,p,o=A.x(t.S,t.fu)
for(s=J.t(t.Y.a(b)),r=this.a;s.k();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.z0(a,q,p))}return o},
$S:128}
A.qB.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.qD(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.v(s.d.length===0?p:A.x8(p,new A.qE(r),!1),o)},
$S:132}
A.qD.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gM(p)){s=q.c
s=new A.a9(s,A.h(s).i("a9<1>"))}else s=p
r=q.a.$2(a,s)
A.zr(a,q.c,p)
a.dX()
return new A.v(a.aw(),r)},
$S:134}
A.qE.prototype={
$0(){return this.a.$1$1(new A.qC(),t.p)},
$S:21}
A.qC.prototype={
$1(a){return a.aw()},
$S:13}
A.qz.prototype={
$2(a,b){t.Y.a(b)
return A.aj(A.ax(this.a,new A.bo(a,this.b.b)),new A.qA(this.c,b),t.e5)},
$S:140}
A.qA.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:46}
A.qx.prototype={
$1(a){var s,r,q,p
A.m(a)
s=this.b
r=s.h(0,a)
r.toString
q=this.a
p=q.a.h(0,a)
p.toString
r=r.b
r===$&&A.j()
p=p.b
p===$&&A.j()
if(A.wO(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.fH(r,q)
s=q}else s=!0
return s},
$S:0}
A.qt.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:46}
A.qu.prototype={
$2(a,b){var s,r
A.m(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.fH(s,r))throw A.f(A.bw(B.da,null,null,B.f,null,a+1))},
$S:151}
A.aN.prototype={
he(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.a_(b,new A.lo(a),t.R),f=A.hb(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.y)(c),++p){for(o=A.tT(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.y)(c),++p)for(s=A.tT(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.y)(s),++l){q=s[l]
B.e.aC(f,q.a,q.b,0)}s=A.ua(f)
this.b!==$&&A.dN()
this.b=s},
fH(a,b){t.jK.a(a)
return A.cJ(a.length,t.S).K(0,new A.lp(this,a,b))}}
A.lo.prototype={
$1(a){return A.aU(this.a.a,a)},
$S:24}
A.lp.prototype={
$1(a){var s,r
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.gfI()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:0}
A.mz.prototype={
$2(a,b){var s,r,q,p,o,n
A.m(a)
t.jK.a(b)
for(p=J.t(b),o=this.a,n=this.b;p.k();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.wY(n,r))}A.zt(n,a,b,o,this.c.v(0,a))},
$S:152}
A.mU.prototype={
$1(a){var s=this
A.tK(s.a,a,s.b,new A.mT(s.c,s.d,s.e))},
$S:2}
A.mT.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.ge1())A.q(A.bw(B.d4,null,a.gb1(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.l.h(0,r)
o.toString
if(o!=="checkBox"){o=B.l.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.q(A.eO('"'+a.gb1()+'" can only be ticked or not.'))
a.im(p)}else{if(q==null)A.q(A.eO('"'+a.gb1()+'" needs text.'))
o=B.l.h(0,r)
o.toString
if(o!=="comboBox"){r=B.l.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.hq(q)
else a.f5(q)}}catch(n){r=A.aE(n)
if(r instanceof A.P){s=r
if(s.a!==B.bb)throw A.f(s.fq(A.b([a.gja()],t.s)))
this.c.m(0,l,s)}else throw n}m.af(0,l)},
$S:36}
A.mC.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.aU(a,a1)
for(s=J.t(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.k();){m=s.gn()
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
if(!j)throw A.f(A.M("Pattern matching error"))
e=a0.bB(f,i,h,g)
if(!o||A.vO(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.wM(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.oD(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.q(B.D)},
$S:4}
A.nD.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.aU(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.a7(s),q=r.gq(s);q.k();){p=q.gn()
for(o=A.vO(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.y)(o),++m){l=o[m]
k=l.b
if(p.j6(k))a3.push(new A.v(l.a,k))}}if(a3.length===0)return B.T
j=A.u0(a0,a4,0,!0)
for(s=r.gq(s),r=this.c,q=t.a,p=t.n;s.k();){o=s.gn()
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
if(!n)throw A.f(A.M("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.oD(a1,o,a2.bB(d,g,f,e))],q),p)}c=A.u0(a0,a4,0,!0)
a0=A.a0(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.y)(a3),++m){s=a3[m]
b=A.tT(a2,s.b,-1)
if(b.length!==0&&B.a.a0(b,new A.nC(j,c)))a0.p(0,s.a)}return a0},
$S:71}
A.nC.prototype={
$1(a){return A.AA(this.a,this.b,t.m.a(a))},
$S:154}
A.pa.prototype={
$1(a){return B.c.A(B.c.Y(a,0,600))},
$S:40}
A.hy.prototype={}
A.rW.prototype={
$1(a){return!this.a.v(0,A.m(a))},
$S:0}
A.rY.prototype={
$1(a){A.m(a)
return this.a.bw(this.b).v(0,A.cy(this.c.h(0,a)))},
$S:0}
A.rV.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.w))return b
this.a.m(0,a.a,b)
return a},
$S:171}
A.rZ.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.b_(A.oF(this.a,a),t.S),r.C(0,b),r=A.aD(r,r.r,A.h(r).c),q=r.$ti.c;r.k();){p=r.d
s.push(new A.w(p==null?q.a(p):p))}return s},
$S:173}
A.rX.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.or.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return J.E((t.G.b(s)?s:B.A).h(0,"Type"),"/OCG")},
$S:0}
A.P.prototype={
fq(a){var s=this
return new A.P(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
B(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.N(r==null?"":r)}}
A.bo.prototype={}
A.W.prototype={
gZ(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cB(512)
r=n.al(s,4)
r.$flags&2&&A.k(r)
if(0>=r.length)return A.a(r,0)
r[0]=2
r=t.a
q=n.j("FPDFDOC_InitFormFillEnvironment",A.b([o.b,s],r),t.S)
p=q===0
if(p)n.j("free",A.b([s],r),t.n)
else n.b.m(0,q,s)
o.e=q
if(p)throw A.f(B.Y)
n=q}return n},
dX(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.af(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
ca(a){A.m(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.f(A.eO("There is no page "+(a+1)+"."))},
a_(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.E(s,0))throw A.f(A.bw(B.dD,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.m(s)],q),t.n)}},
cO(a){return A.am(this.a,8,new A.jG(this,a),t.y)},
iI(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bV(a){var s,r,q=this.a,p=this.b,o=q.ec(p,a)
if(o==null)throw A.f(B.I)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.Ae(o))throw A.f(B.bB)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.hp(o)
return o},
aw(){return this.bV(!1)},
hp(a){var s,r=this,q=null
try{q=A.aj(A.ax(r.a,new A.bo(a,r.d)),new A.jF(r),t.I)}catch(s){if(!(A.aE(s) instanceof A.P))throw s}if(J.E(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.f(B.bY)},
bu(){var s,r,q,p,o=this
o.dX()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.jE.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.jG.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.jF.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:45}
A.rB.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.f(B.bS)
s=A.by(k,a,4)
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
if(!q)throw A.f(A.M("Pattern matching error"))
return new A.bJ(m,n,o,p,B.b.ag(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:24}
A.r1.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.r2(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.Y(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.wx(a0),b=l.$1(16),a=A.iG(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.iG(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.AX(r,q)}else r=!1
q=A.BY(a0)
p=this.b.a
p=A.Aq(p)||A.Ab(p)
return A.ai(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:44}
A.r2.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.b5.prototype={
gfI(){return A.cJ(this.b*this.c,t.S).a0(0,new A.jO(this))}}
A.jO.prototype={
$1(a){var s=this.a.a,r=A.m(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.r_.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.al(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.ba()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.O()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.d3(k,r,q[p])
p=i
if(typeof p!=="number")return p.O()
q=h.c
r=i
if(typeof r!=="number")return r.O();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.d3(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.O()
J.d3(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.O()
q=h.c
p=i
if(typeof p!=="number")return p.O()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.d3(k,r+3,q[p])
if(j){r=h.c
q=i
if(typeof q!=="number")return q.O()
q+=3
if(q>>>0!==q||q>=r.length)return A.a(r,q)
o=r[q]===255}else o=!1
j=o
r=i
if(typeof r!=="number")return r.O()
i=r+4}l=h.b
h=h.a
r=j?3:4
q=t.a
p=t.S
s=m.j("FPDFBitmap_CreateEx",A.b([l,h,r,a,l*4],q),p)
if(J.E(s,0))throw A.f(B.bN)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.m(s)],q),p)===0)throw A.f(B.X)}finally{m.j("FPDFBitmap_Destroy",A.b([A.m(s)],q),t.n)}},
$S:4}
A.r0.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.rl.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.a_(0,new A.rk(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.f(B.X)
return s},
$S:45}
A.rk.prototype={
$1(a){A.wN(this.a,a,this.b,B.aZ)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.q(B.D)},
$S:4}
A.oE.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qZ.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.pX.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.by(s,a,4)},
$S:11}
A.qV.prototype={
$1(a){return A.iM(this.a,this.b,A.m(a))},
$S:0}
A.qM.prototype={
$1(a){return A.qU(this.a,a)},
$S:0}
A.qN.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.jN(m,A.b([l],t.t),new A.qI(m,a,k),j)
q=n.d
p=t.P
a.a_(0,new A.qJ(m,q),p)
s=a.a_(0,new A.qK(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.E(r,0))throw A.f(B.aO)
try{k.a_(l,new A.qL(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],o),t.n)}},
$S:43}
A.qI.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.qJ.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.tS(n,a,new A.qH(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.q(B.D)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.f(B.aO)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:4}
A.qH.prototype={
$1(a){var s=this.a
return s==null?!A.iM(this.b,this.c,a):!s.v(0,a)},
$S:0}
A.qK.prototype={
$1(a){return A.aU(this.a,a)},
$S:24}
A.qL.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.tS(n,a,new A.qF(n,a))
else A.w3(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.i0(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.qG(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.m(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.q(B.D)},
$S:4}
A.qF.prototype={
$1(a){return A.iM(this.a,this.b,a)},
$S:0}
A.qG.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qa.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.aU(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gZ()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.iM(g,a,p)){n=q==null?null:q.v(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.tX(g,m,f)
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
i=l[3]}if(!k)throw A.f(A.M("Pattern matching error"))
g.j("FPDFPage_CloseAnnot",A.b([m],d),c)
n=new A.qb(Math.min(4,4000/Math.max(A.aS(j),A.aS(i))))
k=n.$1(j)
if(typeof k!=="number")return k.ba()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.ba()
k=k<1}else k=!0
if(k)continue
h=A.u_(g,n.$1(j),n.$1(i),new A.q8(o,n,f,g,e,a),!1)
if(!h.gfI())B.a.p(s,new A.v(h,f.bB(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gZ()],d),c)
return s},
$S:72}
A.qb.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:40}
A.q8.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gby()),o=r.$1(q.gbi())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gZ(),a,s.f,J.er(r.$1(q.b)),J.er(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.q9.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.tS(j,a,new A.q7(j,a))
else A.w3(j,a,k)
for(k=J.t(l.c),q=t.a,p=t.n,o=l.d;k.k();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.wY(o,m)
try{A.wM(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.m(r)],q),p)}}},
$S:4}
A.q7.prototype={
$1(a){return A.iM(this.a,this.b,a)},
$S:0}
A.qp.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.D)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.D)},
$S:4}
A.rL.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.qh.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.aC(h.b.al(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.E(s,0))throw A.f(B.am)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.m(s)],o),t.n)}o=h.c
n=new Uint8Array(A.O(r.al(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.k(n)
n[l]=i
n[j]=k}return new A.b5(n,q,p)},
$S:26}
A.r4.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.qj.prototype={
$1(a){return A.u0(this.a,a,this.b,this.c)},
$S:70}
A.qi.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gZ()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gZ(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gZ()],n),m)}},
$S:2}
A.qk.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aC(p.al(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.E(s,0))throw A.f(B.am)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.m(s)],r),t.n)}return new Uint8Array(A.O(p.al(a,q)))},
$S:70}
A.qe.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.an)
s=this.a
s.a3(0,new A.qd(a,s,this.b))
return a.aw()},
$S:13}
A.qd.prototype={
$2(a,b){var s
A.m(a)
t.H.a(b)
s=this.a
s.ca(a)
if(this.b.a>1&&!s.cO(a))return
s.a_(a,new A.qc(this.c,a,b),t.o)},
$S:41}
A.qc.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.aU(c,a5),a0=J.u(b),a1=a0.gl(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.q(A.M(d))
r=Math.max(A.aS(s),0)
q=Math.max(A.aS(a2),0)
if(typeof s!=="number")return s.O()
if(typeof a3!=="number")return A.B(a3)
p=Math.min(s+a3,a.gby())
if(typeof a2!=="number")return a2.O()
if(typeof a4!=="number")return A.B(a4)
o=Math.min(a2+a4,a.gbi())
a0=p-r
if(!(a0>=3&&o-q>=3))A.q(A.bw(B.dt,e,e,B.f,e,this.b+1))
n=a.bB(r,q,a0,o-q)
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
if(!a1)A.q(A.M(d))
if(typeof j!=="number")return j.O()
if(typeof h!=="number")return A.B(h)
if(typeof l!=="number")return A.B(l)
g=j+h+l
if(typeof i!=="number")return i.O()
if(typeof m!=="number")return A.B(m)
if(typeof k!=="number")return A.B(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.fe.prototype={}
A.qr.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0={},a1=a5.a,a2=a5.b,a3=t.a,a4=t.S
if(a1.j("FPDF_GetFormType",A.b([a2],a3),a4)===2)throw A.f(B.an)
a0.a=a0.b=null
q=A.x5(a5,b.a)
p=a0.b=q.a
a0.a=q.b
A.qQ()
o=a1.j("FPDF_GetSecurityHandlerRevision",A.b([a2],a3),a4)>=0
s=o?A.bz(a5.aw()):p
for(n=b.b,m=n.length,l=b.c,k=b.d,j=b.e,i=t.db,h=0;h<n.length;n.length===m||(0,A.y)(n),++h){g=n[h]
f=g.a
if(f<0||f>=a1.j(a,A.b([a2],a3),a4))A.q(A.eO("There is no page "+(f+1)+"."))
if(a0.a.length!==a1.j(a,A.b([a2],a3),a4))throw A.f(A.cx("The pages are not in order."))
e=a0.b
d=a0.a
if(!(f>=0&&f<d.length))return A.a(d,f)
l.m(0,f,a5.a_(f,new A.qq(a0,k,g,A.B3(e,d[f]),f,a5,s,j),i))}try{a1=a0.b
A.Cs(j.c,j.b,s,a0.a,a1)}catch(c){a1=A.aE(c)
if(a1 instanceof A.ao){r=a1
throw A.f(A.cx(r.a))}else throw c}return new A.v(s,o)},
$S:76}
A.qq.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=new A.fe(n,A.CM(q,a,A.he(q,a),p.b,o),p.c)
p=r.a
s=p.b
p=p.a
if(!(n>=0&&n<p.length))return A.a(p,n)
A.zL(r.f,a,o,s,r.r,p[n],m,r.w)
return A.A0(q,a,m)},
$S:77}
A.lq.prototype={
b_(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.jI(B.U,r<32768?r+64:p)
B.ew.iV(A.jk(c,B.G,p,p),q,p,!1,15)
B.a.p(s,new A.fF(q.bU(),b))
return new A.w(-s.length)}}
A.mW.prototype={
$1(a){A.m(a)
return a<0||a>=this.a.length},
$S:0}
A.n1.prototype={
$1(a){var s=A.x(t.N,t.X),r=this.b.h(0,a)
if(r instanceof A.w)r=this.a.h(0,r.a)
if(t.G.b(r))s.C(0,r)
return s},
$S:42}
A.mX.prototype={
$1(a){return B.c.aD(A.a3(a),4)},
$S:20}
A.mY.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.ms.a(a)
s=g.a
r=g.c
do q="NewText"+s.a++
while(r.u(q))
s=t.N
p=A.x(s,t.a4)
for(o=a.c,n=A.b_(o,s),n=A.aD(n,n.r,A.h(n).c),m=g.d,l=t.X,k=n.$ti.c;n.k();){j=n.d
if(j==null)j=k.a(j)
p.m(0,j,m.b_(0,A.x(s,l),B.o.ae(j)))}g.b.a=!0
n=A.bH(a.a,s,l)
k=A.x(s,t.ls)
for(o=A.a1(o,0,s),j=J.t(o.a),i=o.b,o=new A.A(j,i,A.h(o).i("A<1>"));o.k();){h=o.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.J())
k.m(0,"u"+(h.a+1),p.h(0,h.b))}n.m(0,"CharProcs",k)
n.m(0,"ToUnicode",m.b_(0,A.x(s,l),a.b))
r.m(0,q,n)
return q},
$S:80}
A.mZ.prototype={
$0(){var s=this
return A.Cw(s.a,s.b,s.c.b,s.d)},
$S:81}
A.oG.prototype={
$1(a){var s,r
A.m(a)
s=this.a.a
r=s.gb5()
if(!(a>=0&&a<r.length))return A.a(r,a)
return A.wQ(s,r[a])},
$S:0}
A.oz.prototype={
$1(a){var s
A.m(a)
s=this.a.a.gb5()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:82}
A.oA.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:83}
A.oB.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.jo(a.b,t.w)
s=(s==null?null:s.a)===B.K}else s=!1
if(s){s=B.a.gI(a.b)
s=B.h.aA(B.j.ad(A.a2(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:84}
A.mB.prototype={
$1(a){var s=this.a
return A.ai(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:42}
A.mA.prototype={
$1(a){return A.m(a)<255},
$S:0}
A.pU.prototype={
$1(a){return A.m(a)!==this.a.a},
$S:0}
A.pV.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:85}
A.pT.prototype={
$1(a){return this.a.u(B.h.aA(A.aq(a),1))},
$S:39}
A.ox.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.a_(0,new A.ow(s,o),t.P)
m=A.bz(a.aw())
o=m.h(0,B.a.gF(A.wZ(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.w?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.h(n).i("a9<1>")
k=A.b_(new A.a9(n,l),l.i("e.E"))
l=A.b([],t.gY)
for(q=J.t(q),n=m.b,j=m.a;q.k();){i=q.gn()
if(i instanceof A.w){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a6(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.w){h=g.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a6(j,h)
h.t()
h.t()
h.t()
h=h.V()
g=h}else g=b}f=b
h=!1
if(r.b(g)){e=g.h(0,"N")
if(e==null)d=g.u("N")
else d=!0
if(d)if(e instanceof A.w){f=e.a
h=!k.v(0,f)}}if(h){if(n.u(f)){h=n.h(0,f)
h.toString
h=new A.a6(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.w){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a6(j,h)
h.t()
h.t()
h.t()
h=h.V()
c=h}else c=b}h=m.bK(f)
d=[]
if(o.b(c))B.a.C(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.eh(h,d,f))}}if(l.length!==s.length)throw A.f(B.I)
return l},
$S:87}
A.ow.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.y)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.E(r,0))throw A.f(B.I)
try{if(!J.E(A.cf(n,J.bE(B.C.gJ(new Float32Array(A.O(A.b([0,1,1,0],k))))),new A.ou(n,r),j),0)){h=A.r(new A.ay(A.zw(s.a)),j)
h.push(0)
g=!J.E(A.cf(n,J.bE(B.t.gJ(new Uint16Array(A.O(h)))),new A.ov(n,r),j),0)}else g=!1
q=g
if(!q)throw A.f(B.I)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.m(r)],m),l)}}},
$S:4}
A.ou.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.ov.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.nh.prototype={
$1(a){this.a.a3(0,new A.ng(a,this.b))},
$S:33}
A.ng.prototype={
$2(a,b){this.a.a_(A.m(a),new A.nf(this.b,t.db.a(b)),t.P)},
$S:88}
A.nf.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.u(g)
if(h!==f.gl(g))throw A.f(A.cx(""+h+" objects instead of "+f.gl(g)))
for(g=A.a1(g,0,t.nR),f=J.t(g.a),s=g.b,g=new A.A(f,s,A.h(g).i("A<1>"));g.k();){r=g.c
r=r>=0?new A.v(s+r,f.gn()):A.q(A.J())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.bD(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cJ(4,i).a0(0,new A.ne(m,new A.cW(r,o)))
break A}l=o}else l=!1
if(!l)throw A.f(A.cx("Object "+q+" is at "+A.N(r)+" and not "+A.N(p.a)))}},
$S:4}
A.ne.prototype={
$1(a){A.m(a)
return Math.abs(J.Y(this.b.a,a)-J.Y(this.a.a,a))<0.2},
$S:0}
A.qo.prototype={
$1(a){var s=this,r=s.a
a.ca(r)
return a.a_(r,new A.qm(s.b,s.c,s.d,s.e,a),t.C)},
$S:38}
A.qm.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.he(g,a)
for(s=i.b,s=A.aD(s,s.r,A.h(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.k();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.f(B.aR)
if(n>>>0!==n||n>=f.length)return A.a(f,n)
if(g.j("FPDFPage_RemoveObject",A.b([a,f[n]],r),q)!==0){if(n>>>0!==n||n>=f.length)return A.a(f,n)
g.j("FPDFPageObj_Destroy",A.b([f[n]],r),o)}}m=A.aU(g,a)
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
j=l[3]}if(!r)throw A.f(A.M("Pattern matching error"))
s=new A.qn(i.d)
return A.u_(g,Math.max(1,A.aS(s.$1(k))),Math.max(1,A.aS(s.$1(j))),new A.ql(h,s,m,g,a,i.e),!0)},
$S:26}
A.qn.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:40}
A.ql.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gby()),j=m.$1(l.gbi())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.er(m.$1(r.b)),J.er(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.gZ()],q),p)
l.j("FPDF_FFLDraw",A.b([o.gZ(),a,s,J.er(m.$1(r.b)),J.er(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.gZ()],q),p)}},
$S:2}
A.bJ.prototype={
bl(a,b){var s,r=this
switch(B.b.ag(r.e,4)){case 0:s=new A.v(r.a+a,r.d-b)
break
case 1:s=new A.v(r.a+b,r.b+a)
break
case 2:s=new A.v(r.c-a,r.b+b)
break
default:s=new A.v(r.c-b,r.d-a)
break}return s},
aP(a,b){var s,r=this
switch(B.b.ag(r.e,4)){case 0:s=new A.v(a-r.a,r.d-b)
break
case 1:s=new A.v(b-r.b,a-r.a)
break
case 2:s=new A.v(r.c-a,b-r.b)
break
default:s=new A.v(r.d-b,r.c-a)
break}return s},
gby(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbi(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bx(a,b,c,d){var s=this.aP(a,b),r=s.a,q=s.b,p=this.aP(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bB(a,b,c,d){var s=b+d,r=this.bl(a,s),q=r.a,p=r.b,o=this.bl(a+c,s),n=this.bl(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.pY.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.cf:A.by(s,a,4)},
$S:11}
A.rj.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.cz:A.by(s,a,6)},
$S:11}
A.qP.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gd2(A.by(s,a,1))},
$S:31}
A.pI.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
r=A.bD(this.a,s[a])
s=J.u(r)
q=s.gl(r)===4
p=l
o=l
n=l
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=l
if(!q)throw A.f(A.M("Pattern matching error"))
if(typeof m!=="number")return m.O()
if(typeof o!=="number")return A.B(o)
if(typeof p!=="number")return p.O()
if(typeof n!=="number")return A.B(n)
return B.a.K(this.c,new A.pH((m+o)/2,(p+n)/2))},
$S:0}
A.pH.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=J.u(a)
q=!1
if(s>=r.h(a,0))if(s<=r.h(a,2)){s=this.b
s=s>=r.h(a,1)&&s<=r.h(a,3)}else s=q
else s=q
return s},
$S:17}
A.nn.prototype={
$1(a){var s
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return this.a.j("FPDFPageObj_GetType",A.b([s[a]],t.a),t.S)===1},
$S:0}
A.nq.prototype={
$1(a){var s,r,q,p,o,n,m
t.mI.a(a)
s=A.b([],t.D)
r=this.a
if(r==null)r=B.a5
q=r.length
p=t.B
o=0
for(;o<r.length;r.length===q||(0,A.y)(r),++o){n=r[o].a
m=J.a7(n)
if(m.K(n,a)){m=A.r(m.bn(n,a),p)
s.push(new A.b6(m))}}return s},
$S:92}
A.no.prototype={
$1(a){return!this.a.v(0,t.B.a(a).a)},
$S:8}
A.np.prototype={
$1(a){return this.a.v(0,t.B.a(a).a)},
$S:8}
A.rM.prototype={
$2(a,b){A.m(a)
t.ov.a(b)
if(!this.a.v(0,a)&&!A.Ap(this.b,a))B.a.p(this.c,b)},
$S:94}
A.r5.prototype={
$1(a){var s,r
A.m(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.o9.prototype={
$1(a){var s,r,q
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1)return!1
r=A.dK(this.b,A.bD(s,a))
if(r!=null){s=r.length
if(2>=s)return A.a(r,2)
q=r[2]
if(3>=s)return A.a(r,3)
q=q*r[3]>this.c*0.8
s=q}else s=!1
return s},
$S:0}
A.rF.prototype={
$1(a){var s,r,q={},p=this.a
a.ca(p)
q.a=null
try{s=q.a=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.zY(a,this.b,p)}catch(r){if(A.aE(r) instanceof A.c1)return B.S
else throw r}if(s!=null&&s.b.length>2e4)return B.S
return a.a_(p,new A.rE(q,this.c),t.G)},
$S:44}
A.rE.prototype={
$1(b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="FPDFPageObj_GetType",a5="leavesWords",a6=this.b,a7=A.aU(a6,b1),a8=A.he(a6,b1),a9=this.a,b0=a9.a
if(b0==null||!A.u6(a6,b0,a8)){s=B.a.K(a8,new A.rC(a6,a7))
a9=A.bH(B.S,t.N,t.X)
a9.m(0,"isScan",!s&&A.w2(a6,a7,a8))
return a9}r=A.tP(a6,b1,a7)
b0=r==null
q=b0?null:A.AL(a6,b1,a7,a8,a9.a,r)
if(b0||q==null)return B.S
p=A.BC(a6,a7,a8,a9.a)
o=A.vu(A.A2(a6,a7,a8,r),B.a5)
a9=t.S
b0=A.a0(a9)
for(n=A.h(p).i("aw<2>"),m=new A.aw(p,p.r,p.e,n),l=t.L;m.k();){k=m.d.h(0,"ids")
k.toString
b0.C(0,l.a(k))}m=A.b([],t.ic)
for(k=A.a1(a8,0,a9),j=J.t(k.a),i=k.b,k=new A.A(j,i,A.h(k).i("A<1>")),h=t.a,g=t.N,f=t.K;k.k();){e=k.c
e=e>=0?new A.v(i+e,j.gn()):A.q(A.J())
d=e.a
c=e.b
if(a6.j(a4,A.b([c],h),a9)!==1&&!b0.v(0,d)){b=A.dK(a7,A.bD(a6,c))
if(b!=null){e=b.length
if(2>=e)return A.a(b,2)
a=b[2]
if(3>=e)return A.a(b,3)
if(Math.min(a,b[3])>=3)m.push(A.ai(["id",d,"box",b,"leavesWords",o.j8(b)],g,f))}}}if(q.length+p.a+m.length>5000)return B.S
b0=A.b([],t.eU)
for(k=q.length,a0=0;a0<q.length;q.length===k||(0,A.y)(q),++a0)b0.push(q[a0].jF())
if(B.a.v(b0,null))return B.S
k=A.b([],t.ke)
for(j=A.a1(q,0,t.pk),i=J.t(j.a),f=j.b,j=new A.A(i,f,A.h(j).i("A<1>")),e=t.X;j.k();){a=j.c
a=a>=0?new A.v(f+a,i.gn()):A.q(A.J())
a1=a.a
a2=A.x(g,e)
if(!(a1>=0&&a1<b0.length))return A.a(b0,a1)
a3=b0[a1]
if(a3!=null)a2.C(0,a3)
a2.m(0,a5,o.fG(a.b))
k.push(a2)}for(b0=new A.aw(p,p.r,p.e,n),n=t.v;b0.k();){j=b0.d
i=A.e1(g,e)
i.C(0,j)
f=A.b([],n)
j=j.h(0,"ids")
j.toString
j=J.t(l.a(j))
while(j.k()){a=j.gn()
if(a>>>0!==a||a>=a8.length)return A.a(a8,a)
if(a6.j(a4,A.b([a8[a]],h),a9)===1){if(a>>>0!==a||a>=a8.length)return A.a(a8,a)
a2=a8[a]
f.push(A.iH(a6,a7,a,a2,r.h(0,a2),!0))}}i.m(0,a5,o.fG(new A.b6(f)))
k.push(i)}return A.ai(["canEdit",!0,"isScan",B.a.bH(k,0,new A.rD(),t.i)<a7.gby()*a7.gbi()*0.01&&A.w2(a6,a7,a8),"lines",k,"pictures",m],g,e)},
$S:95}
A.rC.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1){r=this.b
s=A.iI(s,r,a)===B.ah&&A.dK(r,A.bD(s,a))!=null}else s=!1
return s},
$S:0}
A.rD.prototype={
$2(a,b){var s,r,q,p,o
A.a3(a)
s=t.G.a(b).h(0,"box")
s.toString
t.H.a(s)
r=J.u(s)
q=r.gl(s)===4
if(q){p=r.h(s,2)
o=r.h(s,3)}else{p=null
o=null}if(!q)throw A.f(A.M("Pattern matching error"))
if(typeof p!=="number")return p.a4()
if(typeof o!=="number")return A.B(o)
return a+p*o},
$S:96}
A.pc.prototype={
$5$isLine(a,b,c,d,e){var s=this.a,r=s.aP(a,b),q=s.aP(c,d)
B.a.p(this.b,new A.fV([e,r.a,q.a,r.b,q.b]))},
$S:97}
A.pd.prototype={
$1(a){var s=this.a,r=a+4
return s.j("FPDFPath_GetDrawMode",A.b([this.b,a,r],t.a),t.S)!==0&&B.e.K(s.al(r,4),new A.pb())},
$S:0}
A.pb.prototype={
$1(a){return A.m(a)!==0},
$S:0}
A.pe.prototype={
$1(a){var s=this.a
return s.j("FPDFPathSegment_GetPoint",A.b([this.b,a,a+4],t.a),t.S)===0?B.ce:A.by(s,a,2)},
$S:11}
A.nZ.prototype={
$1(a){var s,r=null,q=t.T.a(a).e,p=q.length,o=p===4,n=r,m=r,l=r
if(o){if(0>=p)return A.a(q,0)
s=q[0]
if(1>=p)return A.a(q,1)
n=q[1]
if(2>=p)return A.a(q,2)
m=q[2]
if(3>=p)return A.a(q,3)
l=q[3]}else s=r
if(!o)throw A.f(A.M("Pattern matching error"))
if(typeof s!=="number")return s.O()
if(typeof m!=="number")return A.B(m)
p=!0
if(!(s+m<0)){if(typeof n!=="number")return n.O()
if(typeof l!=="number")return A.B(l)
if(!(n+l<0)){p=this.a
p=s>p.gby()||n>p.gbi()}}return p},
$S:6}
A.oH.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.oI.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.oJ.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.oK.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.fZ.prototype={
b2(){return"_Sight."+this.b}}
A.nm.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.uq(B.e.gJ(new Uint8Array(A.O(l.al(a,16)))))
l=s.length
r=l===4
q=m
p=m
o=m
if(r){if(0>=l)return A.a(s,0)
n=s[0]
if(1>=l)return A.a(s,1)
q=s[1]
if(2>=l)return A.a(s,2)
p=s[2]
if(3>=l)return A.a(s,3)
o=s[3]}else n=m
if(!r)throw A.f(A.M("Pattern matching error"))
if(typeof o!=="number")return o.a1()
if(typeof n!=="number")return n.a1()
if(typeof q!=="number")return q.a1()
if(typeof p!=="number")return A.B(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.o_.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.bL(s.al(a,r-1),0,null).toLowerCase()},
$S:28}
A.oy.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.os.prototype={
$1(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=b4.b,b6=b4.c,b7=new A.ot(b5,b6,b9),b8=b4.d
A.CJ(b8,b7)
for(c=t.S,b8=A.a1(b8,0,c),b=J.t(b8.a),a=b8.b,b8=new A.A(b,a,A.h(b8).i("A<1>")),a0=b4.a,a1=b4.e,a2=t.a,a3=b4.f,a4=b9+8,a5=b9+16,a6=b9+24,a7=b9+32,a8=b9+40,a9=b5.a,b0=t.eb,b1=t.k5;b8.k();){b2=b8.c
s=b2>=0?new A.v(a+b2,b.gn()):A.q(A.J())
r=null
q=null
p=s
r=p.a
q=p.b
o=b5.j("FPDFText_IsGenerated",A.b([b6,A.m(r)],a2),c)===1?0:b5.j("FPDFText_GetTextObject",A.b([b6,A.m(r)],a2),c)
if(J.E(o,0)){a0.a=a0.a||J.E(q,32)
continue}b2=b0.a(A.cY(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
B.e.aC(b2,0,48,0)
b5.j("FPDFText_GetCharBox",A.b([b6,A.m(r),b9,a4,a5,a6],a2),c)
b5.j("FPDFText_GetCharOrigin",A.b([b6,A.m(r),a7,a8],a2),c)
n=null
m=null
l=null
k=null
j=null
i=null
b2=b0.a(A.cY(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
h=J.up(B.e.gJ(new Uint8Array(A.O(b2))))
b2=J.a8(h)===6
if(b2){n=J.Y(h,0)
m=J.Y(h,1)
l=J.Y(h,2)
k=J.Y(h,3)
j=J.Y(h,4)
i=J.Y(h,5)}if(!b2)throw A.f(A.M("Pattern matching error"))
g=null
f=null
e=a1.aP(j,i)
g=e.a
f=e.b
d=b5.j("FPDFText_HasUnicodeMapError",A.b([b6,A.m(r)],a2),c)===1
b2=a3.h(0,o)
if(b2==null){b2=A.b([],b1)
a3.m(0,o,b2)}b3=d?0:q
J.aV(b2,new A.ag(b3,a0.b++,g,f,a1.bx(n,l,m,k),a0.a))
a0.a=!1}},
$S:4}
A.ot.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFText_GetCharOrigin",A.b([this.b,a,r,r+8],t.a),t.S)
return B.ad.gF(J.up(B.e.gJ(new Uint8Array(A.O(s.al(r,8))))))},
$S:31}
A.jv.prototype={}
A.rH.prototype={
$1(a){t.gi.a(a)
return a.gab(a)},
$S:100}
A.p3.prototype={
$2(a,b){var s,r,q,p=this
if(a instanceof A.w){s=p.b.h(0,a.a)
s=s==null?null:s.v(0,b)
s=s!==!0}else s=!0
if(s)return
r=p.a.a
s=p.c
q=p.d
for(;;){if(!(r>=0&&q.p(0,r)))break
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r].a}},
$S:57}
A.p2.prototype={
$2(a,b){return B.bg.v(0,A.aq(a))},
$S:101}
A.pA.prototype={
$1(a){var s=this.a
return s.u(a)?s.h(0,a):this.b.h(0,a)},
$S:102}
A.pw.prototype={
$1(a){return a instanceof A.w?this.a.$1(a.a):a},
$S:23}
A.pB.prototype={
$1$3(a,b,c,d){var s,r
d.i("C<c,0>").a(a)
d.i("0()").a(c)
if(b instanceof A.w){s=b.a
r=a.h(0,s)
if(r==null){r=c.$0()
a.m(0,s,r)
s=r}else s=r}else s=c.$0()
return s},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:103}
A.px.prototype={
$1(a){var s,r,q,p=this
t.G.a(a)
s=p.a
r=p.c
q=s.$1$3(p.b,a.h(0,r),new A.py(p.d,a,r,p.e),t.dV)
return new A.fE(q.gab(q)&&s.$1$3(p.f,a.h(0,"XObject"),new A.pz(p.r,a),t.y),q)},
$S:104}
A.py.prototype={
$0(){var s,r,q,p,o,n,m=this,l=m.c,k=m.a.$1(m.b.h(0,l)),j=A.x(t.N,t.S)
if(t.f.b(k))for(s=k.gaJ(),s=s.gq(s),r=m.d;s.k();){q=s.gn()
p=q.a
o=A.wR(l,q.b)
if(o!=null){q=r.v(0,o)
n=o}else{n=null
q=!1}if(q)j.m(0,A.N(p),n)}return j},
$S:105}
A.pz.prototype={
$0(){return A.wL(this.a,this.b)},
$S:35}
A.pC.prototype={
$0(){var s,r,q,p,o=this
try{s=A.tp(o.b,o.c,o.a.a)
q=o.d==="Font"?A.u2(s,B.T):A.wX(s,B.T)
return q}catch(p){if(A.aE(p) instanceof A.ao){r=A.b_(o.a.b.ga8(),t.N)
return r}else throw p}},
$S:106}
A.qT.prototype={
$1(a){return t.f.b(a)&&J.E(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:3}
A.ag.prototype={}
A.R.prototype={
bh(a,b){return a*this.gdc()+b*this.gdl()},
fh(a,b){return b*this.gdc()-a*this.gdl()},
gdc(){var s,r=this,q=r.z
if(q===$){s=Math.cos(r.d)
r.z!==$&&A.av()
r.z=s
q=s}return q},
gdl(){var s,r=this,q=r.Q
if(q===$){s=Math.sin(r.d)
r.Q!==$&&A.av()
r.Q=s
q=s}return q},
gan(){var s,r=this,q=r.as
if(q===$){s=r.fh(r.b,r.c)
r.as!==$&&A.av()
r.as=s
q=s}return q},
gaE(){var s,r,q,p=this,o=p.at
if(o===$){s=A.iO(p.r,p.gc9())
if(s==null){r=p.b
q=p.c
s=new A.v(p.bh(r,q),p.bh(r,q))}p.at!==$&&A.av()
o=p.at=s}return o},
gb0(){var s=this.gcu()
s=s==null?null:s.a[3]
return s==null?this.gaE().a:s},
gbj(){var s=this.gcu()
s=s==null?null:s.a[0]
return s==null?this.gaE().b:s},
geb(){var s=this.gcu()
s=s==null?null:s.a[1]
return s==null?B.cv:s},
gfQ(){var s=this.gcu()
s=s==null?null:s.a[2]
return s==null?this.gaE().a:s},
gcu(){var s,r=this,q=r.ax
if(q===$){s=new A.kc(r).$0()
r.ax!==$&&A.av()
r.ax=s
q=s}return q},
gbR(){return this.r==null&&J.hh(this.w,new A.kd())},
gbS(){var s,r=this,q=r.ay
if(q===$){s=J.bu(r.w,new A.ki())
r.ay!==$&&A.av()
r.ay=s
q=s}return q},
gfJ(){return J.hh(this.w,new A.ke())},
gji(){var s,r,q,p=this,o=p.ch
if(o===$){if(p.r!=null){s=p.w
r=J.u(s)
q=r.gl(s)>1&&r.K(s,new A.kf())&&r.a0(s,new A.kg(p))}else q=!1
p.ch!==$&&A.av()
o=p.ch=q}return o},
iX(a){var s,r,q,p=this
t.H.a(a)
s=A.b([],t.k5)
for(r=J.t(p.w);r.k();){q=r.gn()
s.push(new A.ag(q.a,q.b,q.c,q.d,a,q.f))}return A.tw(p.d,p.r,p.x,p.a,p.e,s,p.y,p.f,p.b,p.c)},
gfL(){var s,r=this,q=r.CW
if(q===$){s=J.bu(r.w,new A.kh())
r.CW!==$&&A.av()
r.CW=s
q=s}return q}}
A.kc.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this.a,i=J.td(j.w,A.Ci()),h=A.r(i,i.$ti.i("e.E"))
if(h.length===0||j.f<=0)return null
i=A.b([],t.fU)
for(s=h.length,r=j.gc9(),q=0;q<h.length;h.length===s||(0,A.y)(h),++q){p=A.iO(h[q].e,r)
p.toString
i.push(p)}B.a.a5(i,new A.ka())
o=B.a.gF(i).b
n=A.b([],t.u)
for(s=A.aK(i,1,null,t.aL),r=s.$ti,s=new A.at(s,s.gl(0),r.i("at<Z.E>")),p=j.f,r=r.i("Z.E");s.k();){m=s.d
if(m==null)m=r.a(m)
l=m.a
k=m.b
B.a.p(n,(l-o)/p)
o=Math.max(o,k)}s=A.F(h)
return new A.fS([o,n,new A.V(h,s.i("d(1)").a(new A.kb(j)),s.i("V<1,d>")).W(0,B.r),B.a.gF(i).a])},
$S:108}
A.ka.prototype={
$2(a,b){var s=t.aL
return B.c.ac(s.a(a).a,s.a(b).a)},
$S:109}
A.kb.prototype={
$1(a){t.T.a(a)
return this.a.bh(a.c,a.d)},
$S:110}
A.kd.prototype={
$1(a){var s=t.T.a(a).a
return s<=32||s===160},
$S:6}
A.ki.prototype={
$1(a){t.T.a(a)
return A.vp(a)&&!A.w8(A.ni(a.a))},
$S:6}
A.ke.prototype={
$1(a){return A.b8(t.T.a(a).a)},
$S:6}
A.kf.prototype={
$1(a){return A.b8(t.T.a(a).a)},
$S:6}
A.kg.prototype={
$1(a){var s,r
t.T.a(a)
s=this.a.w
r=J.a7(s)
return a.c===r.gF(s).c&&a.d===r.gF(s).d},
$S:6}
A.kh.prototype={
$1(a){var s=t.T.a(a).a
return s>=1920&&s<=1969},
$S:6}
A.b6.prototype={
jF(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.x(t.fz,t.S)
for(s=this.a,r=J.a7(s),q=r.gq(s);q.k();){p=q.gn()
f.fW(new A.v(p.x,p.y),new A.k2(p),new A.k3(p))}o=new A.aI(f,f.$ti.i("aI<1,2>")).W(0,new A.k4()).a
n=o.b
m=r.W(s,new A.k5())
l=A.CG(this)
k=l.a
if(k.length>1e4)return null
q=A.b([],t.b)
for(p=r.gq(s);p.k();){j=p.gn().r
if(j!=null)q.push(j)}if(q.length===0)return null
p=t.lg
j=t.nE
i=new A.V(q,p.a(new A.k6()),j).W(0,B.r)
h=new A.V(q,p.a(new A.k7()),j).W(0,B.r)
g=A.b([],t.t)
for(s=r.gq(s);s.k();)g.push(s.gn().a)
s=A.b([i,h,new A.V(q,p.a(new A.k8()),j).W(0,B.n)-i,new A.V(q,p.a(new A.k9()),j).W(0,B.n)-h],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.ai(["ids",g,"text",k,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.k2.prototype={
$1(a){return A.m(a)+J.a8(this.a.w)},
$S:1}
A.k3.prototype={
$0(){return J.a8(this.a.w)},
$S:25}
A.k4.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:111}
A.k5.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a8(b.w)>J.a8(a.w)?b:a},
$S:50}
A.k6.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.k7.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.k8.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.k9.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.r7.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:15}
A.rd.prototype={
$1(a){return B.c.ar(a.d*50)},
$S:114}
A.r8.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.aB()
if(typeof p!=="number")return A.B(p)
r=s-p
if(r!==0)return r
q=B.c.ac(a.gan(),b.gan())
return q!==0?q:a.a-b.a},
$S:15}
A.r9.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ac(a.gb0(),b.gb0())},
$S:15}
A.ra.prototype={
$1(a){var s=J.ta(t.hI.a(a),0,new A.r6(),t.S)
if(typeof s!=="number")return s.am()
return s>5000},
$S:115}
A.r6.prototype={
$2(a,b){return A.m(a)+J.a8(t.B.a(b).w)},
$S:27}
A.rb.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:15}
A.rc.prototype={
$2(a,b){var s=t.pk
s.a(a)
s.a(b)
return J.d4(a.a).a-J.d4(b.a).a},
$S:117}
A.fX.prototype={
hf(b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=t.u,a9=A.b([],a8)
for(s=a6.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.y)(s),++q)B.a.C(a9,s[q].geb())
p=B.a.gF(s).gbj()
for(r=t.B,o=A.a1(s,0,r).au(0,1),n=J.t(o.a),m=o.b,o=new A.A(n,m,A.h(o).i("A<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.J())
k=l.b
j=k.gb0()
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
B.a.p(a9,(j-p)/Math.max(s[l].f,k.f))
p=Math.max(p,k.gbj())}B.a.aY(a9)
o=a9.length
if(o<5)i=0
else{n=o/2|0
if(!(n<o))return A.a(a9,n)
i=a9[n]}o=A.F(s)
n=o.i("bk<1,ag>")
m=n.i("U<e.E>")
h=new A.U(new A.bk(s,o.i("e<ag>(1)").a(new A.lL()),n),n.i("l(e.E)").a(new A.lM()),m)
a9=i>0.18&&i<0.8&&h.gl(0)*2>a9.length?(i-0.1)*2:0
a6.b!==$&&A.dN()
a6.b=a9
m=new A.U(h,m.i("l(e.E)").a(new A.lN()),m.i("U<e.E>")).gl(0)
a9=h.gl(0)
a6.c!==$&&A.dN()
a6.c=m*2>a9
a9=t.v
g=A.b([A.b([B.a.gF(s)],a9)],t.c)
f=A.b([B.a.gF(s).gbj()],a8)
e=A.b([1/0],a8)
a8=a6.r
B.a.C(a8,a6.e7(B.a.gF(s)))
for(o=A.a1(s,0,r).au(0,1),n=J.t(o.a),m=o.b,o=new A.A(n,m,A.h(o).i("A<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.J())
k=l.b
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
d=a6.cW(s[l],k,B.a.gI(f))
if(d<0.12)B.a.p(B.a.gI(g),k)
else{B.a.p(g,A.b([k],a9))
B.a.p(f,B.a.gI(f))
B.a.p(e,d)}B.a.p(a8,d)
B.a.C(a8,a6.e7(k))
B.a.sI(f,Math.max(B.a.gI(f),k.gbj()))}for(a9=a6.d,o=a6.f,n=a6.e,c=0;m=g.length,c<=m;++c){b=c>0?g[c-1]:a7
a=c<m?g[c]:a7
m=b==null
l=m?a7:B.a.gF(b).gfQ()
if(l==null)l=-1/0
j=!m
a0=j&&A.ze(b)
if(m)m=-1/0
else{m=c-1
if(!(m>=0&&m<f.length))return A.a(f,m)
m=f[m]}a1=a==null
a2=a1?a7:B.a.gF(a).gfQ()
if(a2==null)a2=1/0
if(a1)a3=1/0
else{if(!(c<f.length))return A.a(f,c)
a3=f[c]}if(a1)a4=1/0
else{if(!(c<e.length))return A.a(e,c)
a4=e[c]}a5=new A.fW([m,a0,a3,a4,a2,l])
if(!a1){o.m(0,B.a.gF(a),a5)
B.a.p(a9,a5)}if(j)B.a.p(n,a5)}B.a.a5(a9,new A.lO())
B.a.a5(n,new A.lP())
B.a.aY(a8)
a8=A.r(s,r)
B.a.a5(a8,new A.lQ(b1))
for(a8=A.a1(a8,0,r),a9=J.t(a8.a),s=a8.b,a8=new A.A(a9,s,A.h(a8).i("A<1>")),r=a6.w;a8.k();){o=a8.c
o=o>=0?new A.v(s+o,a9.gn()):A.q(A.J())
k=o.b
n=b1.h(0,k)
n.toString
r.m(0,k,n-o.a)}},
j7(a,b){var s=this.d
s=A.aK(s,A.cw(s,new A.lX(a,b),t.g),null,A.F(s).c)
s=s.d7(0,s.$ti.i("l(Z.E)").a(new A.lY(a,b)))
return A.tv(s,5,s.$ti.i("e.E")).K(0,new A.lZ(this,a,b))},
j5(a,b){var s
if(a.a[1]){s=this.e
s=A.aK(s,A.cw(s,new A.lU(a,b),t.g),null,A.F(s).c)
s=s.d7(0,s.$ti.i("l(Z.E)").a(new A.lV(a,b)))
s=A.tv(s,5,s.$ti.i("e.E")).K(0,new A.lW(a,b))}else s=!1
return s},
j4(a,b){var s=this.a
s=A.aK(s,A.cw(s,new A.lR(a),t.B),null,A.F(s).c)
s=s.d7(0,s.$ti.i("l(Z.E)").a(new A.lS(b)))
return A.tv(s,5,s.$ti.i("e.E")).K(0,new A.lT(b))},
jj(a){var s=this.r,r=t.i
return A.cw(s,new A.m_(a),r)-A.cw(s,new A.m0(a),r)>3},
cW(a,b,c){var s,r,q,p=b.gb0(),o=Math.max(a.f,b.f),n=this.b
n===$&&A.j()
s=a.y.a==="fixed"&&b.y.a==="fixed"?0.35:0
r=a.w
q=J.u(r)
if(!(q.gab(r)&&B.h.v("\u3001\u3002\uff0c\uff0e\uff1b\uff1a\uff01\uff1f\uff09\u300d\u300f\u3011\u300b",A.bZ(q.gI(r).a)))){r=b.w
q=J.u(r)
r=q.gab(r)&&B.h.v("\uff08\u300c\u300e\u3010\u300a",A.bZ(q.gF(r).a))}else r=!0
r=r?0.5:0
return(p-c)/o-n-s-r},
e7(a){t.B.a(a)
return J.iU(a.geb(),new A.m1(this,a),t.i)}}
A.lL.prototype={
$1(a){return t.B.a(a).w},
$S:53}
A.lM.prototype={
$1(a){var s=t.T.a(a).a
return A.iF(s)||A.iE(s)},
$S:6}
A.lN.prototype={
$1(a){return A.iE(t.T.a(a).a)},
$S:6}
A.lO.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.ac(a.a[4],b.a[4])},
$S:54}
A.lP.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.ac(a.a[0],b.a[0])},
$S:54}
A.lQ.prototype={
$2(a,b){var s,r=t.B
r.a(a)
r.a(b)
r=this.a
s=r.h(0,a)
s.toString
r=r.h(0,b)
r.toString
return s-r},
$S:15}
A.lX.prototype={
$1(a){return t.g.a(a).a[4]<this.a.a[4]-this.b*0.02},
$S:16}
A.lY.prototype={
$1(a){return t.g.a(a).a[4]<=this.a.a[4]+this.b*0.02},
$S:16}
A.lZ.prototype={
$1(a){var s,r,q,p,o
t.g.a(a)
s=this.b
r=s.a
if(r[3]>=0.45)return a.a[3]>=0.35
q=a.a
if(!(q[3]>=0.35))p=r[1]&&q[1]
else p=!0
o=!1
if(p){p=this.c
if(A.vC(s,a,p)){s=this.a.c
s===$&&A.j()
r=!(s&&Math.abs(r[2]-q[2])<=p*0.2)
s=r}else s=o}else s=o
return s},
$S:16}
A.lU.prototype={
$1(a){return t.g.a(a).a[0]<this.a.a[0]-this.b*0.04},
$S:16}
A.lV.prototype={
$1(a){return t.g.a(a).a[0]<=this.a.a[0]+this.b*0.04},
$S:16}
A.lW.prototype={
$1(a){var s
t.g.a(a)
s=this.a
if(s.a[3]>=0.35&&a.a[3]<0.35)return!1
return a.a[1]&&A.vC(s,a,this.b)},
$S:16}
A.lI.prototype={
$1(a){return B.a.K(this.a,new A.lK(t.gw.a(a)))},
$S:122}
A.lK.prototype={
$1(a){return J.bu(t.B.a(a).w,new A.lJ(this.a))},
$S:8}
A.lJ.prototype={
$1(a){return this.a.$1(t.T.a(a).a)},
$S:6}
A.lR.prototype={
$1(a){return t.B.a(a).gb0()<this.a},
$S:8}
A.lS.prototype={
$1(a){return t.B.a(a).gb0()<this.a},
$S:8}
A.lT.prototype={
$1(a){return t.B.a(a).gbj()<=this.a},
$S:8}
A.m_.prototype={
$1(a){return A.a3(a)<=this.a*1.15},
$S:10}
A.m0.prototype={
$1(a){return A.a3(a)<this.a*0.85},
$S:10}
A.m1.prototype={
$1(a){var s,r
A.a3(a)
s=this.a.b
s===$&&A.j()
r=this.b.y.a==="fixed"?0.35:0
return a-s-r},
$S:14}
A.op.prototype={
$1(a){var s,r,q,p,o,n
t.cL.a(a)
s=this.a
r=s.gb0()
q=a.c
p=a.b
o=B.a.gI(p)
n=a.a.b
n===$&&A.j()
if(!(r-q>=o.f*1.7*(1.3+n+1)))s=s.gbS()!==B.a.gI(p).gbS()&&s.gb0()>a.c-s.f*0.2
else s=!0
return s},
$S:56}
A.oq.prototype={
$1(a){var s,r,q,p,o
t.cL.a(a)
s=this.a
r=a.b
q=s.f
p=Math.max(B.a.gI(r).f,q)
o=Math.min(B.a.gI(r).f,q)
return s.gbS()===B.a.gI(r).gbS()&&p<o*1.7&&a.a.cW(B.a.gI(r),s,a.c)<1.3},
$S:56}
A.ps.prototype={
$1(a){return A.a3(a)<0.6},
$S:10}
A.pq.prototype={
$1(a){var s=J.td(t.kk.a(a),new A.pr())
s=A.r(s,s.$ti.i("e.E"))
B.a.aY(s)
return s},
$S:124}
A.pr.prototype={
$1(a){return A.a3(a)>0.25},
$S:10}
A.pt.prototype={
$2(a,b){t.H.a(a)
return a.length-A.cw(a,new A.pu(b),t.i)},
$S:125}
A.pu.prototype={
$1(a){return A.a3(a)<this.a},
$S:10}
A.cq.prototype={}
A.m2.prototype={
jg(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a
if(a2.length===0||a3.gb0()<=a4)return!1
if(a1.c>1e7)return!0
s=a1.b
r=B.c.ar(a3.d*50)
q=s.h(0,r)
if(q==null){p=A.b([],t.jl)
for(o=a2.length,n=0;n<a2.length;a2.length===o||(0,A.y)(a2),++n){m=a2[n].a
l=m[1]
k=m[3]
j=m[2]
i=m[4]
h=m[0]
m=a3.gdc()
g=a3.gdl()
f=l*m+k*g
if(Math.abs(f-(j*m+i*g))<1){e=k*m-l*g
g=i*m-j*g
m=Math.min(e,g)
p.push(new A.fO([f,Math.max(e,g),h,m]))}}B.a.a5(p,new A.m3())
s.m(0,r,p)
q=p}for(d=A.cw(q,new A.m4(a4),t.gJ),a2=a3.f,s=a2*0.5,a2*=0.15,r=!a5,c=0;d<q.length;++d){p=q[d].a
b=p[0]
a=p[3]
a0=p[1]
h=p[2];++a1.c
if(b>a3.gb0()+0.5)return!1
p=a3.gan()
if(a>p-s||a0<p-a2)continue
p=!0
if(!h)if(r){++c
p=c===2}if(p)return!0}return!1}}
A.m3.prototype={
$2(a,b){var s=t.gJ
s.a(a)
s.a(b)
return B.c.ac(a.a[0],b.a[0])},
$S:190}
A.m4.prototype={
$1(a){return t.gJ.a(a).a[0]<this.a-0.5},
$S:127}
A.lc.prototype={
jr(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.gbR()?0.15:0.9,a3=this.a
for(a3=A.aK(a3,A.cw(a3,new A.lh(this,a4,a2),t.hB),null,A.F(a3).c),s=a3.$ti,a3=new A.at(a3,a3.gl(0),s.i("at<Z.E>")),r=a4.w,q=J.u(r),p=a4.d,o=this.b*a2,s=s.i("Z.E"),n=a4.f,m=null,l=1/0;a3.k();){k=a3.d
k=(k==null?s.a(k):k).a
j=k[2]
i=k[1]
h=k[3]
g=k[0]
k=i.gan()
f=a4.gan()
if(k>f+o)break
if(Math.abs(i.d-p)>0.02)continue
e=a4.gaE()
d=e.a
e=e.b
c=(d+e)/2
b=i.f
a=b*(a4.gbR()?0.7:0.4)
if(c<h-a||c>g+a)continue
a0=Math.abs(f-k)
if(!q.gab(r))a1=e-d<b&&n>b*0.8&&n<b*1.25
else a1=!0
if(a0<b*(a1?a2:0.15)&&a0<l){l=a0
m=j}}return m}}
A.ld.prototype={
$1(a){return t.B.a(a).gaE().a},
$S:22}
A.le.prototype={
$1(a){return t.B.a(a).gaE().b},
$S:22}
A.lf.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.ac(a.a[1].gan(),b.a[1].gan())},
$S:129}
A.lg.prototype={
$2(a,b){return Math.max(A.a3(a),J.d4(t.hI.a(b)).f)},
$S:130}
A.lh.prototype={
$1(a){return t.hB.a(a).a[1].gan()<this.b.gan()-this.a.b*this.c},
$S:131}
A.af.prototype={
jk(a,b,c){var s,r,q,p,o=this,n=A.vB(b,c),m=n.a,l=n.b,k=o.z
if(k==null){k=B.a.gF(o.y)
s=o.b
s=o.z=A.b([new A.ei(s,k,o.c-s)],t.ci)
k=s}s=b.a
B.a.p(k,new A.ei(m,A.ni(s),l-m))
r=m===o.b&&l===o.c&&!B.a.K(o.y,A.Cm())
o.b=Math.min(o.b,m)
o.c=Math.max(o.c,l)
o.f=b.b
k=o.y
B.a.p(k,A.ni(s))
q=o.a.a
if(!(A.b8(q)&&!A.b8(s)))p=(q===1575||q===1570||q===1571||q===1573)&&s===1604&&!r
else p=!0
if(!p)return
o.a=b
s=A.F(k).i("aQ<1>")
s=A.r(new A.aQ(k,s),s.i("Z.E"))
B.a.bo(k,0,s)},
jt(){var s,r,q,p=this.z
if(p==null||!B.a.K(p,new A.lz()))return
if(B.a.K(p,new A.lA(p)))return
if(B.a.a0(p,new A.lB(p)))return
B.a.a5(p,new A.lC())
s=A.b8(B.a.gF(p).b)&&!A.b8(B.a.gI(p).b)
r=A.b([],t.t)
q=J.t(s?new A.aQ(p,A.F(p).i("aQ<1>")):p)
while(q.k())r.push(q.gn().b)
B.a.bo(this.y,0,r)},
gbA(){var s=this.a.a
return s===32||s===160||s===9}}
A.lz.prototype={
$1(a){return A.w4(t.jI.a(a).b)},
$S:29}
A.lA.prototype={
$1(a){return Math.abs(t.jI.a(a).c-B.a.gF(this.a).c)>0.01},
$S:29}
A.lB.prototype={
$1(a){return t.jI.a(a).a===B.a.gF(this.a).a},
$S:29}
A.lC.prototype={
$2(a,b){var s=t.jI
s.a(a)
return B.c.ac(s.a(b).a,a.a)},
$S:133}
A.rQ.prototype={
$1(a){return B.a.a0(a.y,new A.rR())},
$S:12}
A.rR.prototype={
$1(a){return A.m(a)===32},
$S:0}
A.rP.prototype={
$1(a){return!this.a.$1(t.x.a(a))},
$S:12}
A.pn.prototype={
$1(a){return t.B.a(a).f},
$S:22}
A.po.prototype={
$2(a,b){var s=t.cb
s.a(a)
s.a(b)
return B.c.ac(a.b.b,b.b.b)},
$S:135}
A.pp.prototype={
$1(a){return A.a3(a)>1.3},
$S:10}
A.rf.prototype={
$1(a){var s,r
t.x.a(a)
s=A.bL(a.y,0,null)
r=a.x
return new A.fP([a.a.e,a.d,r,s])},
$S:136}
A.oW.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ac(a.gaE().a,b.gaE().a)},
$S:15}
A.oX.prototype={
$1(a){return t.B.a(a).gbS()},
$S:8}
A.oY.prototype={
$1(a){return t.B.a(a).f},
$S:22}
A.o6.prototype={
$1(a){return B.a.v(B.v,t.x.a(a).a.a)},
$S:12}
A.rS.prototype={
$1(a){A.m(a)
return a===10||a===13},
$S:0}
A.rT.prototype={
$1(a){return A.m(a)!==32},
$S:0}
A.rm.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
t.hk.a(a)
s=a.a
r=a.b
q=a.c
p=A.b([],t.t)
for(o=J.a7(s),n=o.bJ(s,r,q),n=n.gq(n);n.k();)p.push(n.gn().a)
for(n=q-1,m=r;m<q;++m){l=o.h(s,m)
k=n-m
if(!(k<p.length))return A.a(p,k)
o.m(s,m,new A.ag(p[k],l.b,l.c,l.d,l.e,l.f))}},
$S:137}
A.o8.prototype={
$1(a){return A.c3(a)},
$S:138}
A.oC.prototype={
$1(a){t.x.a(a)
return(a.b+a.c)/2<this.a},
$S:12}
A.oc.prototype={
$1(a){return!t.x.a(a).gbA()},
$S:12}
A.od.prototype={
$1(a){t.x.a(a)
return a.c-a.b},
$S:139}
A.oe.prototype={
$2(a,b){var s=t.x
return s.a(a).e-s.a(b).e},
$S:60}
A.of.prototype={
$1(a){return t.x.a(a).gbA()},
$S:12}
A.ok.prototype={
$2(a,b){var s,r
if(a.gbA()||b.gbA())return!1
if(a.w===b||b.w===a)return!0
s=this.a
r=A.cw(s,new A.ol(a),t.i)
if(r<s.length&&s[r]<(b.b+b.c)/2)return!0
s=this.b
if(A.w1(a,b,s,!0))s=!this.c||b.b-a.c>s*0.25
else s=!1
return s},
$S:141}
A.ol.prototype={
$1(a){var s=this.a
return A.a3(a)<(s.b+s.c)/2},
$S:10}
A.ob.prototype={
$2(a,b){var s,r,q,p=this,o=a+b,n=!0
if(o>=0){s=p.a
r=s.length
if(o!==r){if(!(o>=0&&o<r))return A.a(s,o)
n=s[o].gbA()}}if(n)return 0
n=p.b
s=p.a
r=s.length
if(b<0){if(!(o>=0&&o<r))return A.a(s,o)
q=s[o]
if(!(a>=0&&a<r))return A.a(s,a)
s=n.$2(q,s[a])
n=s}else{if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(o>=0&&o<r))return A.a(s,o)
s=n.$2(q,s[o])
n=s}if(n)return 0
n=p.c
if(!(o>=0&&o<n.length))return A.a(n,o)
return n[o]==null?1:2},
$S:9}
A.on.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=B.a.gF(s[a].y)
return B.a.v(B.v,s)&&(B.a.aM(B.v,s)&1)===0},
$S:0}
A.om.prototype={
$1(a){var s,r,q
A.m(a)
s=J.E(this.a.$1(a),this.b)?-1:1
r=this.c
q=r.$2(a,s)
r=r.$2(a,-s)
if(typeof q!=="number")return q.ba()
if(typeof r!=="number")return A.B(r)
return q<r},
$S:0}
A.og.prototype={
$1(a){var s,r
A.m(a)
s=this.b
if(J.E(this.a.$2(s,a),2)){r=this.c
s+=a
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
s.toString}else s=!1
return s},
$S:0}
A.oh.prototype={
$2(a,b){A.m(a)
A.c3(b)
B.a.m(this.a,a,b)
return b},
$S:142}
A.oi.prototype={
$1(a){return A.iF(t.x.a(a).a.a)},
$S:12}
A.oj.prototype={
$1(a){return t.x.a(a).gbA()},
$S:12}
A.fk.prototype={
giw(){var s,r,q,p,o,n,m,l=this,k=l.b
if(k===$){s=A.x(t.pk,t.d4)
for(r=l.a,q=r.length,p=t.ac,o=0;o<r.length;r.length===q||(0,A.y)(r),++o){n=r[o]
m=A.r(A.wS(n),p)
s.m(0,n,m)}l.b!==$&&A.av()
l.b=s
k=s}return k}}
A.jW.prototype={
$1(a){return t.B.a(a).w},
$S:53}
A.q2.prototype={
$2(a,b){A.m(a)
return J.hi(t.hv.a(b))},
$S:143}
A.q5.prototype={
$1(a){if((this.a.a+=a)>5e7)throw A.f(B.ek)},
$S:2}
A.q3.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="QuadPoints"
A.m(a)
t.hv.a(b)
s=h.c
r=J.u(s)
q=r.h(s,a)
if(q instanceof A.w)q=h.b.h(0,q.a)
q.toString
p=t.G
p.a(q)
o=h.d
n=J.Y(h.e,a)
if(n instanceof A.w)n=o.h(0,n.a)
n.toString
m=A.zN(o,p.a(n),b,h.f,h.r,h.w)
if(m==null)return
p=h.a.b=!1
if(m.length===0)l=null
else{q=A.bH(q,t.N,t.X)
q.m(0,"Rect",A.B7(m,h.x))
q.af(0,g)
l=q}q=l==null
if(!q?B.a.a0(m,new A.q1()):p){p=[]
for(o=m.length,k=0;k<m.length;m.length===o||(0,A.y)(m),++k){n=m[k].b
n.toString
B.a.C(p,n)}l.m(0,g,p)}A:{j=r.h(s,a)
s=j instanceof A.w
i=s?j.a:null
if(s){h.y.m(0,i,l)
if(q)B.a.m(h.z,a,null)
break A}B.a.m(h.z,a,l)}},
$S:144}
A.q1.prototype={
$1(a){return t.Q.a(a).b!=null},
$S:19}
A.q4.prototype={
$1(a){return a==null},
$S:3}
A.oS.prototype={
$1(a){var s,r,q,p,o,n,m,l=this.a,k=a instanceof A.w?l.h(0,a.a):a
A:{s=null
if(t.j.b(k)){r=A.b([],t.u)
for(q=J.a7(k),p=q.gq(k),o=l.b,l=l.a;p.k();){n=p.gn()
if(n instanceof A.w){m=n.a
if(o.u(m)){m=o.h(0,m)
m.toString
m=new A.a6(l,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null}else m=n
m=A.fg(A.N(m))
if(m!=null)r.push(m)}B:{if(r.length===q.gl(k)&&B.a.a0(r,new A.oT())){l=r
break B}l=s
break B}break A}l=s
break A}return l},
$S:146}
A.oT.prototype={
$1(a){return isFinite(A.a3(a))},
$S:10}
A.oQ.prototype={
$1(a){var s,r,q
t.H.a(a)
s=t.u
r=A.b([],s)
for(q=0;q<a.length;q+=2)r.push(a[q])
s=A.b([],s)
for(q=1;q<a.length;q+=2)s.push(a[q])
return this.a.bx(B.a.W(r,B.r),B.a.W(s,B.r),B.a.W(r,B.n),B.a.W(s,B.n))},
$S:147}
A.oR.prototype={
$1(a){var s,r,q,p=null,o=t.iw.a(a).a,n=J.u(o),m=n.gl(o)===4,l=p,k=p,j=p
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=p
if(!m)throw A.f(A.M("Pattern matching error"))
n=this.a
m=n.d
if(typeof s!=="number")return s.am()
r=!1
if(s>m-2){q=n.c
if(typeof l!=="number")return l.am()
if(l>q-2){if(typeof k!=="number")return A.B(k)
if(s+k<m+n.b+2){if(typeof j!=="number")return A.B(j)
n=l+j<q+n.a+2}else n=r}else n=r}else n=r
return n},
$S:148}
A.nc.prototype={
$1(a){return J.bu(this.a,new A.nd(t.H.a(a)))},
$S:17}
A.nd.prototype={
$1(a){return A.wa(t.Q.a(a).a,this.a)},
$S:19}
A.n6.prototype={
$1(a){return J.bu(this.a,new A.n5(t.H.a(a)))},
$S:17}
A.n5.prototype={
$1(a){return A.ph(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.n7.prototype={
$1(a){return J.hh(this.a,new A.n4(t.H.a(a)))},
$S:17}
A.n4.prototype={
$1(a){return A.ph(t.Q.a(a).a,this.a)>0.5},
$S:19}
A.n8.prototype={
$1(a){return A.ph(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.n9.prototype={
$1(a){return J.bu(t.B.a(a).w,new A.n3(this.a))},
$S:8}
A.n3.prototype={
$1(a){return this.a.$1(t.T.a(a).e)},
$S:6}
A.na.prototype={
$2(a,b){var s,r=t.dC
r.a(a)
s=this.a
return B.c.ac(A.mL(r.a(b).b,s),A.mL(a.b,s))},
$S:149}
A.nb.prototype={
$1(a){return J.bu(t.pk.a(a).a,new A.n2())},
$S:150}
A.n2.prototype={
$1(a){return t.B.a(a).gbS()},
$S:8}
A.nE.prototype={
$1(a){var s
t.H.a(a)
s=this.a.a
return A.wa(s,a)||A.ph(a,s)>0.5},
$S:17}
A.oL.prototype={
$1(a){return A.aq(a).length!==0},
$S:39}
A.oM.prototype={
$1(a){return t.ce.a(a).a[1]},
$S:62}
A.oN.prototype={
$1(a){return t.ce.a(a).a[2]},
$S:62}
A.mK.prototype={
$1(a){var s,r=a.h(0,1)
r.toString
s=A.e8(r,8)
if(s==null){r=a.h(0,1)
r.toString}else r=A.bZ(s)
return r},
$S:63}
A.mN.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.mO.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.mP.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.mQ.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.rK.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.a0(t.S)
r=f.a
q=[b]
B.a.C(q,A.AP(r,a))
r.cK(q,s)
q=f.b
if(!s.K(0,q.gaV(q)))return b
q=t.N
p=t.X
o=A.bH(b,q,p)
n=J.t(f.c?B.cq:c.ga8())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.k()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.w){h=i.a
if(l.u(h)){h=l.h(0,h)
h.toString
h=new A.a6(m,h)
h.t()
h.t()
h.t()
h=h.V()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.w){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a6(r,h)
h.t()
h.t()
h.t()
h=h.V()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga8().a0(0,g.gbv())
else h=!1
if(h){h=A.e1(q,p)
h.C(0,i)
if(e.b(g))h.C(0,g)
o.m(0,j,h)}}return o},
$S:64}
A.rI.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return t.f.b(s)&&J.E(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.rJ.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:64}
A.jB.prototype={}
A.dh.prototype={
gcf(){var s,r=A.b([],t.t)
for(s=this.w;s!=null;s=s.b)r.push(s.a)
return new A.aQ(r,t.bs)}}
A.jJ.prototype={}
A.lD.prototype={
eN(a,b){var s
if(t.f.b(a)){s=a.h(0,B.h.aA(b,1))
if(s instanceof A.w)s=this.a.h(0,s.a)}else s=null
return s},
i3(a){var s=this.f,r=s.h(0,a)
if(r==null){r=new A.lE(this,a).$0()
s.m(0,a,r)
s=r}else s=r
return s},
i4(a){var s,r,q,p,o,n=this,m=n.r,l=m.h(0,a)
if(l==null){s=n.e
l=!1
if(s===$){r=n.b.h(0,"XObject")
if(r instanceof A.w)r=n.a.h(0,r.a)
n.e!==$&&A.av()
s=n.e=r}q=n.eN(s,a)
A:{if(t.f.b(q)){p=q.h(0,"Subtype")
if(p==null)o=q.u("Subtype")
else o=!0
if(o)l="/Image"===p}break A}m.m(0,a,l)
m=l}else m=l
return m},
jv(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=A.b([],t.pl),a4=a1.c,a5=a4.gb5(),a6=A.b([],t.pa),a7=new A.dH(a2,!1,1)
for(s=A.a1(a5,0,t.a7),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),p=t.w,o=a4.gfE(),n=a4.a,m=a2,l=0,k=!1;s.k();){j=s.c
j=j>=0?new A.v(q+j,r.gn()):A.q(A.J())
i=j.a
h=j.b
g=h.a
f=h.b
e=A.jo(f,p)
if("q"===g){B.a.p(a6,a7)
continue}d="Q"===g
if(d&&a6.length===0){++l
continue}if(d){if(0>=a6.length)return A.a(a6,-1)
a7=a6.pop()
continue}if("BT"===g){k=!0
continue}if("ET"===g){k=!1
continue}if("Tz"===g&&e!=null){if(e.a===B.ae){j=A.fg(B.j.ad(A.a2(n,e.b,e.c)))
if(j==null)j=0}else j=0
a7=new A.dH(a7.a,a7.b,j/100)
continue}if("Tf"===g){j=f.length
j=j>1&&f[j-2].a===B.K}else j=!1
if(j){j=f.length
c=j-2
if(!(c>=0))return A.a(f,c)
c=f[c]
b=B.j.ad(A.a2(n,c.b,c.c))
c=a1.i3(b)
a7=new A.dH(B.h.aA(b,1),c,a7.c)
continue}if("BMC"===g||"BDC"===g){j=m==null?a2:m.c
j=(j==null?0:j)+1
m=new A.jB(i,m,j)
if(j>201)throw A.f(B.e1)
continue}if("EMC"===g){m=m==null?a2:m.b
continue}j=!1
if("Tj"===g||"'"===g||'"'===g||"TJ"===g)if(e!=null)j=e.a===B.af?B.a.K(e.d,o):a4.cN(e)
if(j){a=a1.hS(i)
B.a.p(a3,new A.dh(h,!0,a7.c,a1.eM(e),a.a,a.b,a7.b,m,a2,a7.a))
continue}if("BI"===g){B.a.p(a3,new A.dh(h,!1,1,0,0,!1,!1,m,a2,a2))
continue}if("Do"===g)j=(e==null?a2:e.a)===B.K
else j=!1
if(j){a0=B.j.ad(A.a2(n,e.b,e.c))
if(a1.i4(a0))B.a.p(a3,new A.dh(h,!1,1,0,0,!1,!1,m,B.h.aA(a0,1),a2))}}s=B.h.a4("q\n",l+1)
r=k?"ET\n":""
q=m==null?a2:m.c
return new A.jJ(a4,a3,a1.b,s,"\n"+r+B.h.a4("EMC\n",q==null?0:q)+B.h.a4("Q\n",a6.length+1))},
eM(a){var s,r
if(a.a!==B.af)return 0
s=a.d
r=A.F(s)
return new A.dx(s,r.i("l(1)").a(new A.lF(this)),r.i("dx<1>")).bH(0,0,new A.lG(this),t.i)},
hS(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb5(),r=A.aK(r,a+1,null,A.F(r).c),q=r.$ti,r=new A.at(r,r.gl(0),q.i("at<Z.E>")),q=q.i("Z.E"),p=s.gfE(),o=0;r.k();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.dX.v(0,m))return B.bf
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.eM(B.a.gI(l))
n=B.a.gI(l)
if(n.a===B.af?B.a.K(n.d,p):s.cN(n))return new A.v(o,!0)}return B.bf}}
A.lE.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.d
if(m===$){s=n.b.h(0,"Font")
if(s instanceof A.w)s=n.a.h(0,s.a)
n.d!==$&&A.av()
m=n.d=s}r=n.eN(m,this.b)
q=t.f
if(q.b(r)){p=r.h(0,"Encoding")
o=p instanceof A.w?n.a.h(0,p.a):p}else o=null
if(!B.h.fD(A.N(o),"-V"))n=q.b(o)&&J.E(o.h(0,"WMode"),"1")
else n=!0
return n},
$S:35}
A.lF.prototype={
$1(a){return!this.a.c.cN(t.w.a(a))},
$S:65}
A.lG.prototype={
$2(a,b){return A.a3(a)+this.a.c.fP(t.w.a(b))},
$S:155}
A.ao.prototype={
B(a){return this.a}}
A.c1.prototype={}
A.cP.prototype={
b2(){return"OperandKind."+this.b}}
A.b0.prototype={}
A.bl.prototype={}
A.hZ.prototype={
gb5(){var s,r=this,q=r.c
if(q===$){s=r.ic()
r.c!==$&&A.av()
r.c=s
q=s}return q},
fP(a){var s
if(a.a===B.ae){s=A.fg(B.j.ad(A.a2(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cN(a){var s,r,q,p,o
t.w.a(a)
if(a.a!==B.aA)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
ic(){var s,r,q,p,o,n,m,l=this,k=A.b([],t.fI),j=t.aX,i=A.b([],j)
for(s=l.a,r=s.length;;){l.dC()
q=l.b
if(q>=r)return k
p=l.dB(0)
if(p!=null){if(i.length>1e6)throw A.f(B.e2)
B.a.p(i,p)
continue}o=l.b
n=B.j.ad(A.a2(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.iq()
if(B.dY.v(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.f(B.e0)
q=m===0?q:B.a.gF(i).b
B.a.p(k,new A.bl(n,i,q,l.b))}i=A.b([],j)}},
dB(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.f(B.dZ)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.f6()
return new A.b0(B.K,s,j.b,B.J)}if(40===p){j.ir()
return new A.b0(B.aA,s,j.b,B.J)}if(91===p){j.b=s+1
o=j.eJ(93,a)
return new A.b0(B.af,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eJ(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.b0(B.b8,s,r?j.b=m+1:m,o)}if(n){l=B.e.bQ(r,62,s)
if(l<0)throw A.f(B.bm)
r=l+1
j.b=r
return new A.b0(B.aA,s,r,B.J)}j.f6()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.b0(B.ae,s,q,B.J)
return B.dN.v(0,B.j.ad(A.a2(r,s,q)))?new A.b0(B.b9,s,j.b,B.J):null},
eJ(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.dC()
p=m.b
if(p>=q)throw A.f(B.eo)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.dB(s)
n=m.b
if(n===p)throw A.f(B.en)
if(++m.d>2e6)throw A.f(B.e_)
B.a.p(l,o==null?new A.b0(B.b9,p,n,B.J):o)}},
dC(){var s,r,q,p,o=this
for(s=o.a,r=s.length;q=o.b,q<r;){if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(p===37)for(;;){if(q<r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p!==10&&p!==13}else p=!1
if(!p)break;++q
o.b=q}else if(p===32||p===10||p===13||p===9||p===12||p===0)o.b=q+1
else return}},
f6(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(s<p){if(!(s>=0&&s<p))return A.a(q,s)
r=!A.yx(q[s])}else r=!1
if(!r)break
this.b=s+1}},
ir(){var s,r,q,p,o,n,m=this
for(s=m.a,r=s.length,q=0;p=m.b,p<r;){o=p+1
m.b=o
if(!(p>=0&&p<r))return A.a(s,p)
n=s[p]
if(n===92)m.b=o+1
if(n===40)++q
if(n===41){--q
p=q===0}else p=!1
if(p)return}throw A.f(B.bm)},
iq(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.dC()
q=n.b
if(q>=r)throw A.f(B.bl)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.dB(0)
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
q=p&&n.i5(q,12)}else q=o
o=q}}if(!o)continue
n.b+=2
return}throw A.f(B.bl)},
i5(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.rU.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.w)m=n.h(0,m.a)
A:{if(m==null){n=B.as
break A}if(t.j.b(m)){s=[]
for(r=J.t(m),q=n.b,n=n.a;r.k();){p=r.gn()
if(p instanceof A.w){o=p.a
if(q.u(o)){o=q.h(0,o)
o.toString
o=new A.a6(n,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:156}
A.o5.prototype={
$1(a){return A.m(a)!==62},
$S:0}
A.o4.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.f(B.ei)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aS,o)
s.push(B.b.ag(B.b.d8(r,B.aS[o]),256))}this.b.p(0,s)
B.a.bN(n)},
$S:5}
A.rN.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.iG(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.f(B.c4)
s=n.b
if(s!=null&&A.iG(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.q(B.bJ)
l=$.un()
if(!l.b.test(q)||B.a9.ae(q).length>127)A.q(B.c1)}return n.d.ec(k,!0)},
$S:157}
A.lr.prototype={
jA(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.ig(),g=i.bf(h.h(0,"Root")),f=i.bf(h.h(0,"Info")),e=i.bf(h.h(0,"ID"))
if(g.length===0||e.length===0)A.bc()
s=t.S
r=A.x(s,s)
s=i.c
s.p(0,new Uint8Array(A.O(new A.ay("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.a_(q,q.r,q.e,A.h(q).i("a_<1>"));q.k();){p=q.d
o=s.gl(s)
if(i.iB(p,g===A.N(p)+" 0 R"))r.m(0,p,o)}n=s.gl(s)
m=new A.a9(r,r.$ti.i("a9<1>")).gI(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.ba(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.bT(A.N(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.h.fD(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.p(0,new Uint8Array(A.O(new A.ay(l.B(0)))))
return s.bk()},
ig(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.bL(l,k<100?0:k-100,m)
l=A.ad("startxref\\s+(\\d+)\\s+%%EOF\\s*$",!0,!1,!1).cL(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.bc()
n.f=A.bt(s,m)
if(n.ak()!=="xref")A.bc()
for(r=n.ak(),l=n.d;r!=="trailer";r=n.ak()){q=A.bt(r,m)
for(k=q+A.bt(n.ak(),m),p=q;p<k;++p){o=A.bt(n.ak(),m)
n.ak()
if(n.ak()==="n")l.m(0,p,o)}}return n.dk()},
iB(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bN(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.ak()!==s)A.bc()
if(e.ak()!=="0")A.bc()
if(e.ak()!=="obj")A.bc()
e.be()
r=e.f
q=e.gdu()
p=q?e.dk():B.cE
if(!q)e.dO()
o=e.f
n=e.ak()==="stream"
m=e.bf(p.h(0,"Type"))
l=e.bf(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.bf(p.h(0,"EFF"))!==e.bf(p.h(0,"StmF")))A.vA()
return!1}k=new A.lu(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.O(new A.ay(s+" 0 obj\r\n"))))
e.ex(r,o)
d.p(0,new Uint8Array(A.O(new A.ay("\r\nendobj\r\n"))))
return!0}if(B.h.v(l,"/Crypt"))A.vA()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.bc()
h=A.a2(e.a,j,j+e.iv(i))
g=h.length
e.f=j+g
if(e.ak()!=="endstream")A.bc()
if(m==="/Metadata"&&l.length===0&&!B.e.gM(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fM(h)
h=f==null?h:f
B.a.p(d,new A.cs(i.a,i.b,new Uint8Array(A.O(new A.ay(""+h.length)))))
B.a.a5(d,new A.lv())
d=e.c
d.p(0,new Uint8Array(A.O(new A.ay(s+" 0 obj\r\n"))))
e.ex(r,o)
d.p(0,new Uint8Array(A.O(new A.ay("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.O(new A.ay("\r\nendstream\r\nendobj\r\n"))))
return!0},
ex(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.y)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.a2(p,o,m.a))
q.p(0,m.c)}q.p(0,A.a2(p,o,b))},
iv(a){var s,r,q,p,o=this,n=o.bf(t.m.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bt(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bt(r,null))
o.f=q==null?A.bc():q
if(0>=m)return A.a(n,0)
if(o.ak()!==r)A.bc()
if(o.ak()!=="0")A.bc()
if(o.ak()!=="obj")A.bc()
p=A.bt(o.ak(),null)
o.f=s
return p},
bf(a){return a==null?"":A.bL(this.a,a.a,a.b)},
dk(){var s,r,q,p,o,n,m,l=this,k=A.x(t.N,t.m)
l.be()
if(!l.gdu())A.bc()
l.f+=2
l.be()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.bc()
o=B.h.aA(l.ak(),1)
l.be()
n=l.f
l.dO()
k.m(0,o,new A.v(n,l.f))
l.be()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.u("ByteRange")||B.dW.v(0,l.bf(k.h(0,"Type")))
else s=!1
if(s)B.a.cg(l.e,new A.ls(m))
return k},
dO(){var s,r,q,p,o,n,m,l,k,j=this
j.be()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gdu()
else n=!0
if(n){m=o?j.i6():j.hX()
s=j.b
l=s==null?null:s.fM(m)
if(l!=null){s=j.f
q=o?A.z9(l):new Uint8Array(A.O(new A.ay(A.hc(l))))
B.a.p(j.e,new A.cs(r,s,q))}}else if(p===60)j.dk()
else if(p===91){++j.f
j.be()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dO()
j.be()}j.f=r+1}else{if(j.ak().length===0)A.bc()
if(p<48||p>57)return
k=j.f
if(j.ak()!=="0"||j.ak()!=="R")j.f=k}},
hX(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bt(A.bZ(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.O(p))},
i6(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.hN(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.a.p(l,10)}else B.a.p(l,o)}m.f=s+1
return new Uint8Array(A.O(l))},
hN(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.lt()
if(o.$1(p)){n=p-48
m=0
for(;;){if(m<2){r=l.f+1
if(!(r>=0&&r<q))return A.a(s,r)
r=o.$1(s[r])}else r=!1
if(!r)break
r=++l.f
if(!(r>=0&&r<q))return A.a(s,r)
n=n*8+s[r]-48;++m}B.a.p(a,n&255)}else if(p===13){r=l.f+1
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===10)l.f=r}else if(p!==10){switch(A.bZ(p)){case"n":s=10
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
break}B.a.p(a,s)}},
ak(){var s,r,q,p,o=this
o.be()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.dU.v(0,p)))break
p=++o.f}return A.bL(r,s,o.f)},
be(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gdu(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.lu.prototype={
$1(a){var s=this.b+2
return B.a.dZ(this.a.e,0,new A.cs(s,s,new Uint8Array(A.O(new A.ay(a)))))},
$S:66}
A.lv.prototype={
$2(a,b){var s=t.kW
return B.b.ac(s.a(a).a,s.a(b).a)},
$S:159}
A.ls.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:160}
A.lt.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.i_.prototype={}
A.jM.prototype={
$1(a){var s=this.b
B.e.bo(this.a.al(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.jL.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.xJ(B.e.gJ(new Uint8Array(A.O(this.c.al(a,q)))),0,B.b.a6(q,2))
r=B.t.aM(s,0)
return A.bL(s,0,r<0?s.length:r)},
$S:28}
A.fq.prototype={
j(a,b,c){var s,r,q,p,o
A.tY(c,t.n,"T","_call")
t.oT.a(b)
s=A.cY(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.y)(b),++p)r.push(b[p])
o=A.vR(s[a].apply(s,r))
return c.a(o==null?null:A.m(o))},
cB(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.f(B.am)
return s},
al(a,b){return A.uU(t.eb.a(A.cY(this.a.memory).buffer),a,b)},
cU(a){var s,r=this,q=r.cB(512),p=r.al(q,4)
p.$flags&2&&A.k(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
ec(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cU(n)
n=new A.ky(o,m)
q=o.a
if(typeof n=="function")A.q(A.b3("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.zI,n)
p[$.iQ()]=n
s=A.m(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.E(A.jN(o,A.b([1,s],t.t),new A.kx(o,a,r),t.S),0)?m.bk():null
return n}finally{q.removeFunction(s)}},
iL(a){return this.j("FPDF_CloseXObject",A.b([A.m(a)],t.a),t.n)},
jo(a,b,c){var s,r,q=this,p=new A.kw(q,b),o=q.a
if(typeof p=="function")A.q(A.b3("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.zJ,p)
r[$.iQ()]=p
s=A.m(o.addFunction(r,"iiiii"))
try{p=A.jN(q,A.b([c,s,0],t.t),new A.kv(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.ky.prototype={
$3(a,b,c){A.m(a)
this.b.p(0,new Uint8Array(A.O(this.a.al(A.m(b),A.m(c)))))
return 1},
$S:161}
A.kx.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.kw.prototype={
$4(a,b,c,d){var s
A.m(a)
A.m(b)
A.m(c)
A.m(d)
s=this.a
B.e.bo(s.al(c,d),0,s.al(this.b+b,d))
return 1},
$S:59}
A.kv.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.rn.prototype={
$1(a){return B.c.aD(A.a3(a),2)},
$S:20}
A.rp.prototype={
$1(a){return this.a.p(0,B.o.ae(a))},
$S:66}
A.ro.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gl(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:162}
A.rO.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.f(B.bL)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bz(a.bV(!0))
return new A.v(r,s>=0?A.bz(a.aw()):null)},
$S:163}
A.pF.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.a_(0,new A.pE(this.b,o,a),t.P)
return A.bz(a.aw())},
$S:164}
A.pE.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aw(s,s.r,s.e,A.h(s).i("aw<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.k();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.cf(r,m.b,new A.pD(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.q(B.D)},
$S:4}
A.pD.prototype={
$1(a){return this.a.jo(this.b,a,this.c.b.length)},
$S:1}
A.pG.prototype={
$2(a,b){var s,r
A.m(a)
A.m(b)
s=this.a.bK(b)
r=A.bH(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.bt(0,b,r,s)},
$S:165}
A.pk.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.am(s,24,new A.pl(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.am(s,8,new A.pm(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.f(A.M(c))
if(l!==1000003||e.b.v(0,k))return
b=J.u(o)
s=b.gl(o)===4
j=d
i=d
h=d
if(s){g=b.h(o,0)
j=b.h(o,1)
i=b.h(o,2)
h=b.h(o,3)}else g=d
if(!s)throw A.f(A.M(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.eg(0,0)
if(typeof g!=="number")return g.a4()
if(typeof j!=="number")return j.a4()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.a4()
if(typeof h!=="number")return h.a4()
b.m(0,k,new A.eg(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:41}
A.pl.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.by(f,a,4)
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
if(!q)A.q(A.M(g))
f=J.u(r)
q=f.gl(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.q(A.M(g))
if(typeof m!=="number")return m.a4()
if(typeof i!=="number")return A.B(i)
if(typeof p!=="number")return p.a4()
if(typeof k!=="number")return A.B(k)
if(typeof l!=="number")return A.B(l)
if(typeof j!=="number")return A.B(j)
if(typeof o!=="number")return o.a4()
if(typeof n!=="number")return n.a4()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:11}
A.pm.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.uq(B.e.gJ(new Uint8Array(A.O(s.al(a,8)))))},
$S:166}
A.pj.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.a_(k,new A.pi(o,n,m),l)},
$S:43}
A.pi.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:4}
A.nO.prototype={
$1(a){var s,r=this.b.h(0,A.aq(a))
if(r instanceof A.w)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:39}
A.lw.prototype={
dv(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.w)r=this.a.h(0,r.a)
s=J.d0(r)
if(!s.U(r,a))s=t.j.b(r)&&s.v(r,a)
else s=!0
return s},
fk(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bK(a2),a4=t.N,a5=t.X,a6=A.x(a4,a5)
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
m=A.uR([a2],s)
a1.cK(a6,m)
l=m.W(0,B.ai)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.O(new A.ay("/P Do")))
s=A.x(s,t._)
g=new A.c9(s)
r=t.K
g.b_(0,l,A.ai(["Type","/Catalog","Pages",new A.w(k)],a4,r))
g.b_(0,k,A.ai(["Type","/Pages","Count","1","Kids",A.b([new A.w(j)],t.cH)],a4,r))
g.b_(0,j,A.ai(["Type","/Page","Parent",new A.w(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.w(i),"Resources",A.ai(["XObject",A.ai(["P",new A.w(a2)],a4,t.a4)],a4,t.bS)],a4,r))
g.bt(0,i,A.ai(["Length",""+h.length],a4,a4),h)
for(r=A.aD(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.k();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.a2(n,c,b)],e))}}g.bt(0,a2,a6,a3)
return g.aW(A.ai(["Root",new A.w(l)],a4,a5))},
h9(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.x(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.fH(k,c)}}
A.lx.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.w?this.a.h(0,s.a):s},
$S:167}
A.ly.prototype={
$1(a){var s=A.e8(A.N(this.a.$1(a)),null)
return s==null?0:s},
$S:168}
A.nI.prototype={
$1(a){return a.a_(0,new A.nH(this.a,this.b,this.c),t.C)},
$S:38}
A.nH.prototype={
$1(a){return A.vW(this.a,a,this.b,this.c)},
$S:26}
A.pg.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.a_(0,new A.pf(a,s.b,r,s.c,s.d),t.C)},
$S:38}
A.pf.prototype={
$1(a){var s=this
A.wN(s.a,a,s.b,B.aZ)
return A.vW(s.c,a,s.d,s.e)},
$S:26}
A.nF.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.pv.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.jR.prototype={
fM(a){var s,r,q=a.length,p=16-B.b.ag(q,16),o=A.i4(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bo(r,0,o)
B.e.bo(r,16,a)
B.e.aC(r,q,s,p)
this.a.dW(r)
return r}}
A.jS.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a9.ae(a)
r=A.i4(8)
q=A.i4(8)
p=A.r(A.vk(s,r,b),t.S)
B.a.C(p,r)
B.a.C(p,q)
o=new Uint8Array(A.O(p))
p=A.te(A.vk(s,q,b))
return new A.v(o,A.vj(new A.es(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.av)},
$S:169}
A.jT.prototype={
$2(a,b){return A.m(a)+A.m(b)},
$S:9}
A.w.prototype={}
A.b1.prototype={
hc(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.j.ad(A.a2(j,i<64?0:i-64,k)),g=A.bt(B.a.gF(B.h.ed(B.h.ci(B.h.aA(h,B.h.jl(h,"startxref")+9)),A.ad("\\s",!0,!1,!1))),k),f=new A.a6(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bt(s,k)
q=A.bt(f.t(),k)
for(p=0;p<q;++p){o=A.bt(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.V()))
l.d!==$&&A.dN()
l.d=i
i=A.h(j).i("aI<1,2>")
n=A.r(new A.aI(j,i),i.i("e.E"))
B.a.a5(n,new A.jV())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.eX(b).V():null},
j0(a){return a instanceof A.w?this.h(0,a.a):a},
bK(a){var s,r,q=this.eX(a)
q.V()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.a2(this.a,s+2,r-21)},
cK(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.w){n=m.a
if(b.v(0,n))continue
if(p.u(n)){l=p.h(0,n)
l.toString
l=new A.a6(o,l)
l.t()
l.t()
l.t()
k=l.V()}else k=null
if(q.b(k)&&B.a.v(B.cA,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.C(s,m.gaQ())
else if(r.b(m))B.a.C(s,m)}},
eX(a){var s=this.b.h(0,a)
s.toString
s=new A.a6(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.jV.prototype={
$2(a,b){var s=t.p6
return B.b.ac(s.a(a).b,s.a(b).b)},
$S:170}
A.c9.prototype={
bt(a,b,c,d){var s=t.h,r=A.b([B.o.ae(""+b+" 0 obj\r\n"),B.o.ae(A.cy(c))],s)
if(d!=null)B.a.C(r,A.b([B.o.ae("stream\r\n"),d,B.o.ae("\r\nendstream")],s))
r.push(B.o.ae("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
b_(a,b,c){return this.bt(0,b,c,null)},
fi(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.k();){m=r.d
if(c.u(m))this.b_(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.a2(q,l,k)],n))}}},
aW(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cU(A.b([],t.h))
s.p(0,B.o.ae("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.h(r).i("a9<1>")
p=A.r(new A.a9(r,q),q.i("e.E"))
B.a.aY(p)
o=new A.ba("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.bT(""+s.gl(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.a3(q,s.giE(s))}j=s.gl(0)
r=A.bH(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gI(p)+1))
r="trailer\r\n"+A.cy(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.o.ae(o.B(0)))
return s.bk()}}
A.rq.prototype={
$1(a){return A.ud(a,this.a)},
$S:67}
A.rr.prototype={
$1(a){return A.ud(a,this.a)},
$S:67}
A.rG.prototype={
$2(a,b){return new A.a4(A.aq(a),A.iP(b,this.a),t.eB)},
$S:172}
A.a6.prototype={
cv(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.cv()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.zb(o)}else o=!1
if(!o)break;++r
n.b=r}return B.j.ad(A.a2(q,s,r))},
V(){var s,r,q,p,o,n,m,l,k=this,j=A.bZ(k.cv()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.x(t.N,t.X)
while(k.cv()!==62)q.m(0,B.h.aA(k.t(),1),k.V())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.cv()!==93)p.push(k.V());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.bQ(s,62,o)+1
k.b=r
return B.j.ad(A.a2(s,o,r))}if("("===j)return k.iu()
n=k.t()
m=A.e8(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.w(m)
k.b=l
return n},
iu(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.j.ad(A.a2(o,p,s))}}
A.id.prototype={
geK(){var s,r=this,q=r.c
if(q===$){s=A.iN(r.a,B.au)
r.c!==$&&A.av()
r.c=s
q=s}return q},
gdw(){var s,r=this,q=r.d
if(q===$){s=r.geK()
if(s==null)s=B.a5
r.d!==$&&A.av()
q=r.d=s}return q},
gix(){var s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i===$){s=A.b([],t.js)
for(r=j.gdw(),q=r.length,p=t.D,o=t.e,n=t.fC,m=0;m<r.length;r.length===q||(0,A.y)(r),++m){l=A.b([r[m]],p)
k=new A.dI(A.b([],o),A.b([],n))
k.da(l)
s.push(k)}j.f!==$&&A.av()
j.f=s
i=s}return i},
geo(){var s,r,q,p,o,n=this,m=n.r
if(m===$){s=A.x(t.S,t.B)
for(r=n.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.y)(r),++p){o=r[p]
s.m(0,o.a,o)}n.r!==$&&A.av()
n.r=s
m=s}return m},
eG(a){var s=this.x,r=s.h(0,a)
if(r==null){r=this.eU(a,this.b)
s.m(0,a,r)
s=r}else s=r
return s},
eU(a,b){var s,r,q,p
t.eN.a(b)
this.bM(b.length*(J.a8(a.w)+5))
s=A.b([],t.oO)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.y)(b),++q){p=b[q]
if(p.j9(a))s.push(p)}return s},
bM(a){if((this.y+=a)>1e9)throw A.f(B.aH)},
fG(a){var s=!1
if(this.a.length!==0)if(J.hj(a.a)){s=this.fB(a)
s=s==null?null:s.a!==0
s=s!==!1}return s},
j8(a){return B.a.K(this.a,new A.ku(t.H.a(a)))},
fB(a){var s,r
try{s=this.geK()==null?null:this.hA(a)
return s}catch(r){if(A.aE(r) instanceof A.iy)return null
else throw r}},
hA(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.w
if(a6===$){s=A.tx(a5.a)
a5.w!==$&&A.av()
a5.w=s
a6=s}r=a7.a
a5.bM(a6*A.tx(r))
q=A.vE(a7)
p=new A.kr(a5,q)
o=A.b([],t.v)
for(n=a5.a,m=n.length,l=t.oO,k=0;k<n.length;n.length===m||(0,A.y)(n),++k){j=n[k]
if(a5.eU(j,A.b([q],l)).length!==0&&!p.$1(j))o.push(j)}m=t.S
l=A.a0(m)
for(i=o.length,k=0;h=o.length,k<h;o.length===i||(0,A.y)(o),++k)l.p(0,o[k].a)
a5.bM((h+A.tx(o))*500)
i=q.gfY()
o=A.iN(o,B.au)
o=[i,A.vN(o==null?B.a5:o)]
i=o.length
h=t.ft
g=a5.gis()
f=t.e
e=t.fC
k=0
for(;k<i;++k){d=o[k]
c=d.a
c===$&&A.j()
if(c.length===0)continue
a6=a5.e
if(a6===$){b=a5.gdw()
s=new A.dI(A.b([],f),A.b([],e))
s.da(b)
a5.e!==$&&A.av()
a5.e=s
a6=s}b=a6.dY(c,g)
a=b.$ti
b=new A.cu(b.a(),a.i("cu<1>"))
a=a.c
while(b.k()){a0=b.b
if(a0==null)a0=a.a(a0)
if(!a5.em(a0,c))l.C(0,a0)}for(b=A.a1(a5.gix(),0,h),a=J.t(b.a),a0=b.b,b=new A.A(a,a0,A.h(b).i("A<1>"));b.k();){a1=b.c
a1=a1>=0?new A.v(a0+a1,a.gn()):A.q(A.J())
a2=a1.a
a1=a1.b.a
a1===$&&A.j()
if(a1.length*2<c.length||!d.dY(a1,g).gq(0).k())continue
a3=A.a0(m)
a4=a5.gdw()
if(!(a2>=0&&a2<a4.length))return A.a(a4,a2)
a4=J.t(a4[a2].a)
while(a4.k())a3.p(0,a4.gn().a)
if(!a5.em(a3,a1))l.C(0,a3)}}r=A.r(r,t.B)
for(o=A.aD(l,l.r,l.$ti.c),m=o.$ti.c;o.k();){i=o.d
if(i==null)i=m.a(i)
i=a5.geo().h(0,i)
i.toString
r.push(i)}for(o=n.length,k=0;k<n.length;n.length===o||(0,A.y)(n),++k){j=n[k]
if(J.hj(j.w)||l.v(0,j.a))continue
if((a5.y+=r.length)>1e9)A.q(B.aH)
if(B.a.K(r,new A.kq(j))&&!p.$1(j))l.p(0,j.a)}return l},
em(a,b){var s,r,q,p,o=this,n={}
t.nO.a(a)
s=n.a=null
r=A.b([],t.nw)
for(q=a.gq(a);q.k();){p=q.gn()
p=o.geo().h(0,p)
p.toString
r.push(o.eG(p))}q=r.length>=1
if(q){s=r[0]
n.a=B.a.cn(r,1)}if(!q)throw A.f(A.M("Pattern matching error"))
o.bM(s.length*B.a.bH(n.a,1,new A.ko(),t.S))
return B.a.K(s,new A.kp(n,o,b))}}
A.kt.prototype={
$2(a,b){return A.m(a)+J.a8(t.B.a(b).w)},
$S:27}
A.ku.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=t.B.a(a).r
if(t.j.b(j)&&j.length===4){s=j.length
if(0>=s)return A.a(j,0)
r=j[0]
if(1>=s)return A.a(j,1)
q=j[1]
if(2>=s)return A.a(j,2)
p=j[2]
if(3>=s)return A.a(j,3)
o=j[3]
s=this.a
n=s.length
if(0>=n)return A.a(s,0)
m=r+p/2-s[0]
if(1>=n)return A.a(s,1)
l=q+o/2-s[1]
k=!1
if(m>=0)if(l>=0){if(2>=n)return A.a(s,2)
if(m<=s[2]){if(3>=n)return A.a(s,3)
s=l<=s[3]}else s=k}else s=k
else s=k
return s}return!1},
$S:8}
A.kr.prototype={
$1(a){return B.a.K(this.a.eG(a),new A.ks(a,this.b))},
$S:8}
A.ks.prototype={
$1(a){var s=this.a
return t.lD.a(a).df(s)<this.b.df(s)},
$S:68}
A.kq.prototype={
$1(a){return A.yR(this.a.r,t.B.a(a).r)},
$S:8}
A.ko.prototype={
$2(a,b){return A.m(a)+J.a8(t.eN.a(b))},
$S:174}
A.kp.prototype={
$1(a){var s,r
t.lD.a(a)
if(!B.a.a0(this.a.a,new A.kn(a)))return!1
s=a.gfY().a
s===$&&A.j()
r=this.c
this.b.bM(s.length*r.length)
return B.h.v(s,r)},
$S:68}
A.kn.prototype={
$1(a){return J.t9(t.eN.a(a),this.a)},
$S:175}
A.iy.prototype={}
A.br.prototype={
hg(a){var s,r,q=this
for(s=J.t(q.a.a);s.k();){r=q.eW(s.gn())
q.c=Math.min(q.c,r.a)
q.d=Math.max(q.d,r.b)}},
gfY(){var s,r=this,q=r.e
if(q===$){s=A.vN(A.b([r.a],t.D))
r.e!==$&&A.av()
r.e=s
q=s}return q},
ghC(){var s,r=this,q=r.f
if(q===$){s=J.ta(r.a.a,0,new A.m8(r),t.S)
r.f!==$&&A.av()
r.f=s
q=s}return q},
eW(a){var s,r=this.b,q=A.iO(a.r,r.gc9())
if(q==null){q=a.b
s=a.c
s=new A.v(r.bh(q,s),r.bh(q,s))
r=s}else r=q
return r},
df(a){var s=this.b
return Math.abs(s.fh(a.b,a.c)-s.gan())},
j9(a){var s,r,q,p,o,n=this,m=a.f,l=n.b,k=l.f,j=Math.max(m,k),i=Math.min(m,k)
if(j>i*2.5||n.df(a)>i*0.5)return!1
if(Math.cos(a.d-l.d)<0.98)return!1
s=n.eW(a)
r=s.a
q=s.b
p=k*0.3
m=n.d
l=Math.min(q,m+p)
k=n.c
o=l-Math.max(r,k-p)
if(o>=(q-r)*0.5)return!0
if(o>=(m-k)*0.5)m=J.hi(a.w)||n.ey(a,!0)*2>=n.ghC()
else m=!1
return m},
ey(a,b){return J.td(a.w,new A.m7(this,b)).gl(0)},
hD(a){return this.ey(a,!1)}}
A.m9.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a8(b.w)>J.a8(a.w)?b:a},
$S:50}
A.m8.prototype={
$2(a,b){return A.m(a)+this.a.hD(t.B.a(b))},
$S:27}
A.m7.prototype={
$1(a){var s,r,q
t.T.a(a)
s=a.a
if(s!==0&&!A.wc(A.bZ(s)))return!1
s=this.a
r=s.b
q=r.bh(a.c,a.d)
if(this.b)s=q>s.c-r.f*0.3&&q<s.d
else s=!0
return s},
$S:6}
A.dI.prototype={
da(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.ba("")
for(s=a2.length,r=a0.c,q=a0.b,p=!1,o=0;o<a2.length;a2.length===s||(0,A.y)(a2),++o)for(n=A.wS(a2[o]),m=n.$ti,n=new A.at(n,n.gl(0),m.i("at<Z.E>")),m=m.i("Z.E"),l=!0;n.k();l=f){k=n.d
k=(k==null?m.a(k):k).a
j=k[3]
i=k[2]
h=k[1]
l=l||i
k=B.h.ci(j)
g=A.bf(k.toLowerCase(),"\u201c","\u201d")
k=g.length
f=k===0
if(f)continue
e=A.wc(g)
for(d=!l,c=!p,b=0;b<k;++b){if(b===0)a=!d||!e||c
else a=!1
B.a.p(q,a)
B.a.p(r,h)}a1.a+=g
p=e}B.a.p(q,!0)
s=a1.B(0)
a0.a!==$&&A.dN()
a0.a=s},
dY(a,b){return new A.c2(this.iY(a,t.lt.a(b)),t.c1)},
iY(a,b){var s=this
return function(){var r=a,q=b
var p=0,o=2,n=[],m,l,k,j,i,h,g,f,e,d,c
return function $async$dY(a0,a1,a2){if(a1===1){n.push(a2)
p=o}for(;;)A:switch(p){case 0:c=r.length
if(c===0){p=1
break}m=s.a
m===$&&A.j()
q.$1(m.length*c)
l=B.h.aM(m,r),k=t.S,j=s.c,i=t.t,h=c<4,g=s.b
case 3:if(!(l>=0)){p=5
break}f=l+c
e=g.length
if(!(l<e)){A.a(g,l)
p=1
break}if(g[l]){if(!(f<e)){A.a(g,f)
p=1
break}e=!g[f]}else e=!0
if(e){p=4
break}if(h)e=!(s.eI(l,q)&&s.eI(f,q))
else e=!1
if(e){p=4
break}e=A.b([],i)
for(d=l;d<f;++d){if(!(d<j.length)){A.a(j,d)
p=1
break A}B.a.C(e,j[d])}q.$1(e.length*20)
p=6
return a0.b=A.f1(e,k),1
case 6:case 4:l=B.h.bQ(m,r,l+1)
p=3
break
case 5:case 1:return 0
case 2:return a0.c=n.at(-1),3}}}},
eI(a,b){var s,r,q,p
t.lt.a(b)
if(a!==0){s=this.a
s===$&&A.j()
s=a===s.length}else s=!0
if(s)return!0
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
r=J.a8(s[a])
q=a-1
if(!(q>=0&&q<s.length))return A.a(s,q)
b.$1(r*J.a8(s[q]))
r=s.length
if(!(a<r))return A.a(s,a)
p=s[a]
if(!(q<r))return A.a(s,q)
return!J.bu(p,J.xL(s[q]))}}
A.rh.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.wD(A.cY(a).data)
k.toString
s=t.d2.a(k)
r=J.Y(s,"id")
try{k=J.Y(s,"method")
k.toString
A.aq(k)
m=J.Y(s,"request")
m.toString
q=A.Cu(this.a,k,t.f.a(m))
p=J.Y(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.cY(p.buffer)],k):A.b([],k)
v.G.postMessage(A.u8(A.ai(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aE(l)
v.G.postMessage(A.u8(A.ai(["id",r,"crash",A.N(n)],t.N,t.X)),A.b([],t.kG))}},
$S:176}
A.bb.prototype={}
A.kz.prototype={
$1(a){a.toString
return A.ap(a)},
$S:177}
A.t1.prototype={
$1(a){return B.c.aD(A.a3(a),6)},
$S:20}
A.t_.prototype={
$1(a){return A.c3(a)?1:0},
$S:178}
A.t0.prototype={
$1(a){return B.c.aD(A.a3(a),4)},
$S:20}
A.nj.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.ac(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:179}
A.nk.prototype={
$1(a){return A.m(a)>65535},
$S:0}
A.o2.prototype={
$1(a){return B.c.aD(a/this.a.d*1000,1)},
$S:20}
A.o0.prototype={
$1(a){return t.iH.a(a).c},
$S:180}
A.o1.prototype={
$2(a,b){return B.h.bT(B.b.fU(a,16),b,"0").toUpperCase()},
$S:181}
A.t3.prototype={
$1(a){var s
A.m(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.nU.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.J
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.y)(m),++q){p=m[q]
if(p.a===B.ae){o=A.fg(B.j.ad(A.a2(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:182}
A.nT.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fP(s)}return s},
$S:183}
A.nQ.prototype={
$1(a){A.a3(a)
return a>=32&&a<=65535},
$S:10}
A.nR.prototype={
$1(a){A.a3(a)
return a>-2&&a<2},
$S:10}
A.nV.prototype={
$1(a){return B.c.jz(a*1000)/1000},
$S:14}
A.nS.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
t.H.a(a)
s=J.u(a)
r=s.gl(a)===4
q=e
p=e
o=e
if(r){n=s.h(a,0)
q=s.h(a,1)
p=s.h(a,2)
o=s.h(a,3)}else n=e
if(!r)throw A.f(A.M("Pattern matching error"))
s=f.b
r=s.length
if(0>=r)return A.a(s,0)
m=s[0]
if(typeof p!=="number")return A.B(p)
if(typeof n!=="number")return n.O()
if(1>=r)return A.a(s,1)
l=s[1]
if(typeof o!=="number")return A.B(o)
if(typeof q!=="number")return q.O()
if(2>=r)return A.a(s,2)
k=s[2]
if(3>=r)return A.a(s,3)
s=A.b([n+m*p,q+l*o,k*p,s[3]*o],t.u)
k=f.d.$1(f.e*o)
l=B.c.A(f.f)
m=f.r
r=m.length
if(0>=r)return A.a(m,0)
j=B.c.A(m[0])
if(!(j>=0&&j<3))return A.a(B.aw,j)
j=B.aw[j]
if(1>=r)return A.a(m,1)
i=m[1]
if(2>=r)return A.a(m,2)
h=m[2]
if(3>=r)return A.a(m,3)
g=m[3]
if(4>=r)return A.a(m,4)
return new A.bb(f.a,s,q+f.c*o,k,l,j,i===1,h===1,g===1,m[4]===1,B.cw)},
$S:184};(function aliases(){var s=J.cM.prototype
s.h8=s.B
s=A.H.prototype
s.ef=s.ai
s=A.e.prototype
s.ee=s.bn
s.d7=s.jD})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"Am","yg",69)
r(J.z.prototype,"gaV","v",3)
r(A.cU.prototype,"giE","p",30)
r(A.cn.prototype,"gaV","v",3)
q(A.bU.prototype,"gbv","u",3)
p(A,"AI","yz",25)
o(A,"AJ","AT",63)
q(A.az.prototype,"gbv","u",3)
q(A.bW.prototype,"gbv","u",3)
r(A.aW.prototype,"gaV","v",3)
r(A.b9.prototype,"gaV","v",3)
q(A.bx.prototype,"gbv","u",3)
o(A,"BE","yU",37)
o(A,"BF","yV",37)
o(A,"BG","yW",37)
p(A,"wz","Bn",5)
s(A,"BJ","yl",69)
q(A.ee.prototype,"gbv","u",3)
r(A.bB.prototype,"gaV","v",3)
r(A.H.prototype,"gaV","v",3)
q(A.S.prototype,"gbv","u",3)
o(A,"wA","yH",187)
o(A,"wB","yX",1)
r(A.e.prototype,"gaV","v",3)
n(A,"Cg",2,null,["$1$2","$2"],["wW",function(a,b){return A.wW(a,b,t.q)}],49,0)
n(A,"wU",2,null,["$1$2","$2"],["wV",function(a,b){return A.wV(a,b,t.q)}],49,0)
o(A,"BK","w5",17)
p(A,"Cd","qQ",5)
q(A.W.prototype,"giJ","ca",2)
o(A,"x_","tL",3)
m(A.bJ.prototype,"gju",0,4,null,["$4"],["bB"],90,0,0)
o(A,"Ci","vp",6)
o(A,"Cm","b8",0)
o(A,"uc","iE",0)
o(A,"Ck","tN",0)
o(A,"x1","iF",0)
o(A,"Cj","w4",0)
o(A,"x2","Au",0)
o(A,"Cl","w8",0)
o(A,"Cn","CK",1)
s(A,"x0","zG",60)
l(A.R.prototype,"gc9","bh",107)
q(A.fX.prototype,"gjy","e7",118)
q(A.hZ.prototype,"gfE","cN",65)
q(A.fq.prototype,"giK","iL",2)
o(A,"x4","tQ",189)
o(A,"Cv","cy",126)
q(A.b1.prototype,"gj_","j0",23)
q(A.id.prototype,"gis","bM",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.tl,J.hN,A.fj,J.d6,A.dz,A.cU,A.e,A.ew,A.b4,A.S,A.ah,A.H,A.jX,A.at,A.de,A.bO,A.eQ,A.fo,A.dy,A.fl,A.eN,A.A,A.ak,A.bN,A.a5,A.dU,A.co,A.ch,A.kj,A.jD,A.eP,A.h_,A.jw,A.a_,A.aw,A.f0,A.dc,A.fy,A.eb,A.fn,A.iw,A.kZ,A.iC,A.bK,A.il,A.iz,A.mb,A.ih,A.cu,A.bv,A.ij,A.dA,A.aM,A.ii,A.iu,A.kE,A.fv,A.im,A.cp,A.fx,A.aA,A.hn,A.ex,A.jg,A.me,A.bi,A.cE,A.l0,A.hY,A.fm,A.l1,A.ca,A.a4,A.aC,A.ix,A.k0,A.fi,A.ba,A.jC,A.lm,A.hv,A.jh,A.kB,A.kD,A.j9,A.bA,A.ll,A.ma,A.jj,A.kA,A.dg,A.l_,A.hL,A.bj,A.eL,A.ac,A.cc,A.hx,A.cG,A.dY,A.ja,A.lk,A.ji,A.jH,A.es,A.hq,A.cV,A.bP,A.e4,A.m5,A.eR,A.c0,A.h4,A.aN,A.hy,A.P,A.bo,A.W,A.b5,A.fe,A.lq,A.bJ,A.jv,A.ag,A.R,A.b6,A.fX,A.cq,A.m2,A.lc,A.af,A.fk,A.jB,A.dh,A.jJ,A.lD,A.ao,A.b0,A.bl,A.hZ,A.lr,A.i_,A.lw,A.jR,A.w,A.b1,A.c9,A.a6,A.id,A.iy,A.br,A.dI,A.bb])
q(J.hN,[J.hP,J.eY,J.f_,J.e_,J.e0,J.db,J.cK])
q(J.f_,[J.cM,J.z,A.cN,A.f8])
q(J.cM,[J.i1,J.cm,J.ce])
r(J.hO,A.fj)
r(J.jr,J.z)
q(J.db,[J.dZ,J.eZ])
q(A.e,[A.cn,A.I,A.bI,A.U,A.bk,A.dw,A.dx,A.ci,A.da,A.dC,A.ig,A.iv,A.c2,A.cS,A.ey,A.ez,A.eA,A.eB,A.eC,A.eD,A.eE,A.eF,A.eG,A.eH,A.eI,A.eJ,A.eK,A.eS,A.aZ,A.di,A.dj,A.dk,A.dl,A.dm,A.dn,A.dp,A.dq,A.dr,A.ds,A.dt,A.du,A.e7])
q(A.cn,[A.d7,A.h5])
r(A.ft,A.d7)
r(A.fs,A.h5)
q(A.b4,[A.hp,A.j0,A.hM,A.ho,A.ia,A.qW,A.qY,A.kV,A.kU,A.mR,A.la,A.lj,A.jy,A.re,A.rs,A.rt,A.qf,A.kC,A.iY,A.iV,A.j3,A.j4,A.rv,A.ru,A.q_,A.q0,A.kH,A.kT,A.kN,A.kM,A.kJ,A.kL,A.kI,A.kP,A.kQ,A.kO,A.kR,A.oV,A.n_,A.mV,A.n0,A.p4,A.p6,A.mD,A.mF,A.mG,A.mH,A.mJ,A.nL,A.nN,A.nM,A.o7,A.m6,A.ns,A.nv,A.nB,A.nw,A.nx,A.ny,A.nA,A.nu,A.nr,A.pO,A.pP,A.pN,A.pK,A.pJ,A.pM,A.pS,A.pR,A.oa,A.p8,A.p7,A.nG,A.nY,A.nX,A.p1,A.p_,A.oZ,A.oP,A.nP,A.jY,A.jZ,A.k_,A.mr,A.mm,A.mo,A.mn,A.mq,A.ml,A.mg,A.mh,A.mj,A.mk,A.mi,A.pQ,A.rA,A.ry,A.rx,A.rz,A.rw,A.qs,A.qv,A.qw,A.qB,A.qD,A.qC,A.qA,A.qx,A.qt,A.lo,A.lp,A.mU,A.mT,A.mC,A.nD,A.nC,A.pa,A.rW,A.rY,A.rX,A.or,A.jE,A.jG,A.jF,A.rB,A.r1,A.r2,A.jO,A.r_,A.r0,A.rl,A.rk,A.oE,A.qZ,A.pX,A.qV,A.qM,A.qN,A.qI,A.qJ,A.qH,A.qK,A.qL,A.qF,A.qG,A.qa,A.qb,A.q8,A.q9,A.q7,A.qp,A.rL,A.qh,A.r4,A.qj,A.qi,A.qk,A.qe,A.qc,A.qr,A.qq,A.mW,A.n1,A.mX,A.mY,A.oG,A.oz,A.oA,A.oB,A.mB,A.mA,A.pU,A.pT,A.ox,A.ow,A.ou,A.ov,A.nh,A.nf,A.ne,A.qo,A.qm,A.qn,A.ql,A.pY,A.rj,A.qP,A.pI,A.pH,A.nn,A.nq,A.no,A.np,A.r5,A.o9,A.rF,A.rE,A.rC,A.pc,A.pd,A.pb,A.pe,A.nZ,A.oH,A.oI,A.oJ,A.oK,A.nm,A.o_,A.oy,A.os,A.ot,A.rH,A.pA,A.pw,A.pB,A.px,A.qT,A.kb,A.kd,A.ki,A.ke,A.kf,A.kg,A.kh,A.k2,A.k6,A.k7,A.k8,A.k9,A.rd,A.ra,A.lL,A.lM,A.lN,A.lX,A.lY,A.lZ,A.lU,A.lV,A.lW,A.lI,A.lK,A.lJ,A.lR,A.lS,A.lT,A.m_,A.m0,A.m1,A.op,A.oq,A.ps,A.pq,A.pr,A.pu,A.m4,A.ld,A.le,A.lh,A.lz,A.lA,A.lB,A.rQ,A.rR,A.rP,A.pn,A.pp,A.rf,A.oX,A.oY,A.o6,A.rS,A.rT,A.rm,A.o8,A.oC,A.oc,A.od,A.of,A.ol,A.on,A.om,A.og,A.oi,A.oj,A.jW,A.q5,A.q1,A.q4,A.oS,A.oT,A.oQ,A.oR,A.nc,A.nd,A.n6,A.n5,A.n7,A.n4,A.n8,A.n9,A.n3,A.nb,A.n2,A.nE,A.oL,A.oM,A.oN,A.mK,A.mN,A.mO,A.mP,A.mQ,A.rK,A.rI,A.rJ,A.lF,A.rU,A.o5,A.rN,A.lu,A.ls,A.lt,A.jM,A.jL,A.ky,A.kx,A.kw,A.kv,A.rn,A.rp,A.ro,A.rO,A.pF,A.pE,A.pD,A.pl,A.pm,A.pj,A.pi,A.nO,A.lx,A.ly,A.nI,A.nH,A.pg,A.pf,A.nF,A.pv,A.jS,A.rq,A.rr,A.ku,A.kr,A.ks,A.kq,A.kp,A.kn,A.m7,A.rh,A.kz,A.t1,A.t_,A.t0,A.nk,A.o2,A.o0,A.t3,A.nU,A.nT,A.nQ,A.nR,A.nV,A.nS])
q(A.hp,[A.kY,A.j1,A.j7,A.jt,A.qX,A.mS,A.pW,A.lb,A.li,A.jx,A.jz,A.j6,A.j5,A.pZ,A.kS,A.kK,A.p5,A.mI,A.nJ,A.nK,A.oU,A.nz,A.ms,A.mu,A.mt,A.mv,A.mp,A.qy,A.qz,A.qu,A.mz,A.rV,A.rZ,A.qd,A.pV,A.ng,A.rM,A.rD,A.p3,A.p2,A.ka,A.k4,A.k5,A.r7,A.r8,A.r9,A.r6,A.rb,A.rc,A.lO,A.lP,A.lQ,A.pt,A.m3,A.lf,A.lg,A.lC,A.po,A.oW,A.oe,A.ok,A.ob,A.oh,A.q2,A.q3,A.na,A.lG,A.lv,A.pG,A.pk,A.jT,A.jV,A.rG,A.kt,A.ko,A.m9,A.m8,A.nj,A.o1])
r(A.c5,A.fs)
q(A.S,[A.bU,A.bx,A.ee])
q(A.ah,[A.cL,A.ck,A.hR,A.ic,A.i5,A.ik,A.hl,A.bG,A.fp,A.ib,A.dv,A.hr])
r(A.ea,A.H)
r(A.ay,A.ea)
q(A.I,[A.Z,A.c8,A.a9,A.aB,A.aI,A.dB,A.fw])
q(A.Z,[A.bM,A.V,A.aQ,A.fu])
r(A.c7,A.bI)
r(A.eM,A.dw)
r(A.dX,A.ci)
r(A.dW,A.da)
q(A.a5,[A.b2,A.aR,A.bd])
q(A.b2,[A.v,A.fD,A.fE,A.cW,A.cr,A.fF,A.fG,A.fH,A.dE,A.eg,A.fI])
q(A.aR,[A.cs,A.fJ,A.dF,A.eh,A.fK,A.ct,A.dG,A.dH,A.fL,A.fM,A.fN,A.ei])
q(A.bd,[A.fO,A.fP,A.fQ,A.fR,A.fS,A.fT,A.fU,A.fV,A.fW])
q(A.dU,[A.az,A.bW])
q(A.ch,[A.dV,A.fY])
q(A.dV,[A.aW,A.b9])
r(A.cd,A.hM)
q(A.ho,[A.jP,A.kW,A.kX,A.mc,A.l2,A.l6,A.l5,A.l4,A.l3,A.l9,A.l8,A.l7,A.kG,A.kF,A.p9,A.ht,A.mx,A.iX,A.mE,A.nt,A.pL,A.p0,A.qE,A.mZ,A.py,A.pz,A.pC,A.kc,A.k3,A.lE,A.o4])
r(A.fd,A.ck)
q(A.ia,[A.i9,A.dS])
r(A.dd,A.bx)
r(A.e2,A.cN)
q(A.f8,[A.f2,A.aP])
q(A.aP,[A.fz,A.fB])
r(A.fA,A.fz)
r(A.cO,A.fA)
r(A.fC,A.fB)
r(A.bn,A.fC)
q(A.cO,[A.f3,A.f4])
q(A.bn,[A.f5,A.f6,A.f7,A.f9,A.fa,A.fb,A.df])
r(A.ej,A.ik)
r(A.fr,A.ij)
r(A.ef,A.ee)
r(A.bB,A.fY)
q(A.aA,[A.iB,A.iA,A.hA,A.ie,A.d9])
r(A.hu,A.ex)
r(A.hS,A.hu)
r(A.hU,A.iB)
r(A.hT,A.iA)
q(A.bG,[A.cg,A.hI])
r(A.mw,A.kB)
r(A.my,A.kD)
q(A.l0,[A.ec,A.ev,A.bV,A.aY,A.cI,A.hQ,A.jf,A.T,A.fZ,A.cP])
q(A.dg,[A.hV,A.cQ])
r(A.dQ,A.ca)
q(A.dQ,[A.hk,A.et])
r(A.hK,A.hL)
r(A.hz,A.hn)
q(A.d9,[A.io,A.ir,A.is])
q(A.hz,[A.iq,A.it])
r(A.ip,A.iq)
q(A.it,[A.i6,A.i7])
r(A.hs,A.eK)
r(A.hw,A.cc)
r(A.cH,A.dY)
r(A.js,A.ja)
q(A.aZ,[A.hB,A.hC,A.hD,A.hE,A.hF,A.hG,A.eT,A.eU,A.eV,A.hH,A.eW,A.eX])
r(A.c1,A.ao)
r(A.fq,A.i_)
s(A.ea,A.bN)
s(A.h5,A.H)
s(A.fz,A.H)
s(A.fA,A.ak)
s(A.fB,A.H)
s(A.fC,A.ak)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",d:"double",D:"num",n:"String",l:"bool",aC:"Null",i:"List",p:"Object",C:"Map",al:"JSObject"},mangledNames:{},types:["l(c)","c(c)","~(c)","l(p?)","aC(c)","~()","l(ag)","d(i<d>)","l(R)","c(c,c)","l(d)","i<d>(c)","l(af)","X(W)","d(d)","c(R,R)","l(+end,isNumber,next,room,start,word(d,l,d,d,d,d))","l(i<d>)","~(bP)","l(+box,points(i<d>,i<p?>?))","n(d)","X()","d(R)","p?(p?)","bJ(c)","c()","b5(c)","c(c,R)","n(c)","l(+start,unit,width(d,c,d))","~(i<c>)","d(c)","~(@)","~(W)","i<c>(W)","l()","~(h4)","~(~())","b5(W)","l(n)","c(d)","~(c,i<d>)","C<n,p?>(n)","aC(W)","C<n,p?>(W)","c(W)","C<c,aN>(W)","c?(c)","~(c,bP)","0^(0^,0^)<D>","R(R,R)","i<C<n,p?>>(W)","d(d?,d)","i<ag>(R)","c(+end,isNumber,next,room,start,word(d,l,d,d,d,d),+end,isNumber,next,room,start,word(d,l,d,d,d,d))","0&()","l(cq)","~(p?,p?)","aC()","c(c,c,c,c)","c(af,af)","aC(@)","d(+isRightToLeft,left,right,text(l,d,d,n))","n(bY)","C<n,p?>(C<n,p?>,C<n,p?>,C<n,p?>)","l(b0)","~(n)","l(@)","l(br)","c(@,@)","X(c)","aJ<c>(c)","i<+(b5,i<d>)>(c)","i<C<n,p?>>(c)","@(@)","cV(c)","+(b1,l)(W)","i<+bounds,type(i<d>?,c)>(c)","~(i<c>{isTidy:l})","~(c,cV)","n(+dictionary,names,shapes(C<n,p?>,X,i<n>))","fk()","bl(c)","l(bl)","n?(bl)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","~(e<c>,~(i<c>))","i<+bytes,filter,number(X,p,c)>(W)","~(c,i<+bounds,type(i<d>?,c)>)","~(e<c>)","i<d>(d,d,d,d)","0^(W,i<c>,0^(W))<p?>","i<b6>(l(R))","l(dg)","~(c,i<ag>)","C<n,p?>(c)","d(d,C<n,p?>)","~(d,d,d,d{isLine!l})","bJ?(c)","l(a4<c,c>)","l(aJ<n>)","l(n,p?)","p?(c)","0^(C<c,0^>,p?,0^())<p?>","+borrows,here(l,C<n,c>)(C<n,p?>)","C<n,c>()","aJ<n>()","d(d,d)","+end,gaps,origin,start(d,i<d>,d,d)?()","c(+(d,d),+(d,d))","d(ag)","a4<+(c,+family,isBold,isItalic(n,l,l)),c>(a4<+(c,+family,isBold,isItalic(n,l,l)),c>,a4<+(c,+family,isBold,isItalic(n,l,l)),c>)","c0(p?)","d?(c)","c(R)","l(i<R>)","aC(@,cT)","c(b6,b6)","e<d>(R)","X(n)","~(c,@)","aC(p,cT)","l(l(c))","0^(0^(W))<p?>","i<d>(e<d>)","c(i<d>,d)","n(p?)","l(+at,bottom,isLine,top(d,d,l,d))","C<c,aN>(W,e<c>)","c(+end,first,pieces,start(d,R,i<R>,d),+end,first,pieces,start(d,R,i<R>,d))","d(d,i<R>)","l(+end,first,pieces,start(d,R,i<R>,d))","+(X,C<c,aN>)({onTop!aJ<c>})","c(+start,unit,width(d,c,d),+start,unit,width(d,c,d))","+(X,C<c,aN>)(W)","c(+(c,af),+(c,af))","+box,ids,isAfterGap,text(i<d>,i<c>,l,n)(af)","~(+(i<ag>,c,c))","l(l)","d(af)","C<c,aN>(X,e<c>)","l(af,af)","~(c,l)","l(c,i<+box,points(i<d>,i<p?>?)>)","~(c,i<+box,points(i<d>,i<p?>?)>)","aC(~())","i<d>?(p?)","i<d>(i<d>)","l(+box,points(i<d>,i<@>))","c(bb,bb)","l(b6)","~(c,aN)","~(c,i<c0>)","@(@,n)","l(+(c,c))","d(d,b0)","i<p?>(n)","X?(W)","l(C<p?,p?>)","c(+(c,c,X),+(c,c,X))","l(+(c,c,X))","c(c,c,c)","~(n[X?])","+(b1,b1?)(W)","b1(W)","~(c,c)","e9(c)","p?(n)","c(n)","+(X,X)(n[i<c>])","c(a4<c,c>,a4<c,c>)","p?(p?,C<n,p?>)","a4<n,p?>(@,@)","i<p?>(p?,e<c>)","c(c,i<br>)","l(i<br>)","~(al)","d(p?)","c(l)","c(+(c,+isRightToLeft,left,right,text(l,d,d,n)),+(c,+isRightToLeft,left,right,text(l,d,d,n)))","d(+start,unicode,width(d,c,d))","n(c,c)","i<d>(n)","d(n)","bb(i<d>)","@(n)","~(n,n)","n(n)","~(~(c,bP))","e<C<n,p?>>(p?)","c(+at,bottom,isLine,top(d,d,l,d),+at,bottom,isLine,top(d,d,l,d))"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fD&&a.b(c.a)&&b.b(c.b),"2;borrows,here":(a,b)=>c=>c instanceof A.fE&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.cW&&a.b(c.a)&&b.b(c.b),"2;box,points":(a,b)=>c=>c instanceof A.cr&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.fF&&a.b(c.a)&&b.b(c.b),"2;bytes,number":(a,b)=>c=>c instanceof A.fG&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fH&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dE&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.eg&&a.b(c.a)&&b.b(c.b),"2;isAfterGap,places":(a,b)=>c=>c instanceof A.fI&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cs&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fJ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.eh&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.fK&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.ct&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dG&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dH&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;isKnown,isRightToLeft,places":(a,b,c)=>d=>d instanceof A.fL&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.fM&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.fN&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unit,width":(a,b,c)=>d=>d instanceof A.ei&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;at,bottom,isLine,top":a=>b=>b instanceof A.fO&&A.d1(a,b.a),"4;box,ids,isAfterGap,text":a=>b=>b instanceof A.fP&&A.d1(a,b.a),"4;bytes,file,pages,password":a=>b=>b instanceof A.fQ&&A.d1(a,b.a),"4;end,first,pieces,start":a=>b=>b instanceof A.fR&&A.d1(a,b.a),"4;end,gaps,origin,start":a=>b=>b instanceof A.fS&&A.d1(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.fT&&A.d1(a,b.a),"5;end,ids,line,mark,start":a=>b=>b instanceof A.fU&&A.d1(a,b.a),"5;isLine,x1,x2,y1,y2":a=>b=>b instanceof A.fV&&A.d1(a,b.a),"6;end,isNumber,next,room,start,word":a=>b=>b instanceof A.fW&&A.d1(a,b.a)}}
A.zn(v.typeUniverse,JSON.parse('{"ce":"cM","i1":"cM","cm":"cM","CW":"cN","hP":{"l":[],"aa":[]},"eY":{"aC":[],"aa":[]},"f_":{"al":[]},"cM":{"al":[]},"z":{"i":["1"],"I":["1"],"al":[],"e":["1"],"aO":["1"]},"hO":{"fj":[]},"jr":{"z":["1"],"i":["1"],"I":["1"],"al":[],"e":["1"],"aO":["1"]},"d6":{"G":["1"]},"db":{"d":[],"D":[],"bh":["D"]},"dZ":{"d":[],"c":[],"D":[],"bh":["D"],"aa":[]},"eZ":{"d":[],"D":[],"bh":["D"],"aa":[]},"cK":{"n":[],"bh":["n"],"jK":[],"aO":["@"],"aa":[]},"dz":{"th":[]},"cU":{"th":[]},"cn":{"e":["2"]},"ew":{"G":["2"]},"d7":{"cn":["1","2"],"e":["2"],"e.E":"2"},"ft":{"d7":["1","2"],"cn":["1","2"],"I":["2"],"e":["2"],"e.E":"2"},"fs":{"H":["2"],"i":["2"],"cn":["1","2"],"I":["2"],"e":["2"]},"c5":{"fs":["1","2"],"H":["2"],"i":["2"],"cn":["1","2"],"I":["2"],"e":["2"],"H.E":"2","e.E":"2"},"bU":{"S":["3","4"],"C":["3","4"],"S.K":"3","S.V":"4"},"cL":{"ah":[]},"ay":{"H":["c"],"bN":["c"],"i":["c"],"I":["c"],"e":["c"],"H.E":"c","bN.E":"c"},"I":{"e":["1"]},"Z":{"I":["1"],"e":["1"]},"bM":{"Z":["1"],"I":["1"],"e":["1"],"e.E":"1","Z.E":"1"},"at":{"G":["1"]},"bI":{"e":["2"],"e.E":"2"},"c7":{"bI":["1","2"],"I":["2"],"e":["2"],"e.E":"2"},"de":{"G":["2"]},"V":{"Z":["2"],"I":["2"],"e":["2"],"e.E":"2","Z.E":"2"},"U":{"e":["1"],"e.E":"1"},"bO":{"G":["1"]},"bk":{"e":["2"],"e.E":"2"},"eQ":{"G":["2"]},"dw":{"e":["1"],"e.E":"1"},"eM":{"dw":["1"],"I":["1"],"e":["1"],"e.E":"1"},"fo":{"G":["1"]},"dx":{"e":["1"],"e.E":"1"},"dy":{"G":["1"]},"ci":{"e":["1"],"e.E":"1"},"dX":{"ci":["1"],"I":["1"],"e":["1"],"e.E":"1"},"fl":{"G":["1"]},"c8":{"I":["1"],"e":["1"],"e.E":"1"},"eN":{"G":["1"]},"da":{"e":["+(c,1)"],"e.E":"+(c,1)"},"dW":{"da":["1"],"I":["+(c,1)"],"e":["+(c,1)"],"e.E":"+(c,1)"},"A":{"G":["+(c,1)"]},"ea":{"H":["1"],"bN":["1"],"i":["1"],"I":["1"],"e":["1"]},"aQ":{"Z":["1"],"I":["1"],"e":["1"],"e.E":"1","Z.E":"1"},"v":{"b2":[],"a5":[]},"fD":{"b2":[],"a5":[]},"fE":{"b2":[],"a5":[]},"cW":{"b2":[],"a5":[]},"cr":{"b2":[],"a5":[]},"fF":{"b2":[],"a5":[]},"fG":{"b2":[],"a5":[]},"fH":{"b2":[],"a5":[]},"dE":{"b2":[],"a5":[]},"eg":{"b2":[],"a5":[]},"fI":{"b2":[],"a5":[]},"cs":{"aR":[],"a5":[]},"fJ":{"aR":[],"a5":[]},"dF":{"aR":[],"a5":[]},"eh":{"aR":[],"a5":[]},"fK":{"aR":[],"a5":[]},"ct":{"aR":[],"a5":[]},"dG":{"aR":[],"a5":[]},"dH":{"aR":[],"a5":[]},"fL":{"aR":[],"a5":[]},"fM":{"aR":[],"a5":[]},"fN":{"aR":[],"a5":[]},"ei":{"aR":[],"a5":[]},"fO":{"bd":[],"a5":[]},"fP":{"bd":[],"a5":[]},"fQ":{"bd":[],"a5":[]},"fR":{"bd":[],"a5":[]},"fS":{"bd":[],"a5":[]},"fT":{"bd":[],"a5":[]},"fU":{"bd":[],"a5":[]},"fV":{"bd":[],"a5":[]},"fW":{"bd":[],"a5":[]},"dU":{"C":["1","2"]},"az":{"dU":["1","2"],"C":["1","2"]},"dC":{"e":["1"],"e.E":"1"},"co":{"G":["1"]},"bW":{"dU":["1","2"],"C":["1","2"]},"dV":{"ch":["1"],"aJ":["1"],"I":["1"],"e":["1"]},"aW":{"dV":["1"],"ch":["1"],"aJ":["1"],"I":["1"],"e":["1"]},"b9":{"dV":["1"],"ch":["1"],"aJ":["1"],"I":["1"],"e":["1"]},"hM":{"b4":[],"cb":[]},"cd":{"b4":[],"cb":[]},"fd":{"ck":[],"ah":[]},"hR":{"ah":[]},"ic":{"ah":[]},"h_":{"cT":[]},"b4":{"cb":[]},"ho":{"b4":[],"cb":[]},"hp":{"b4":[],"cb":[]},"ia":{"b4":[],"cb":[]},"i9":{"b4":[],"cb":[]},"dS":{"b4":[],"cb":[]},"i5":{"ah":[]},"bx":{"S":["1","2"],"tn":["1","2"],"C":["1","2"],"S.K":"1","S.V":"2"},"a9":{"I":["1"],"e":["1"],"e.E":"1"},"a_":{"G":["1"]},"aB":{"I":["1"],"e":["1"],"e.E":"1"},"aw":{"G":["1"]},"aI":{"I":["a4<1,2>"],"e":["a4<1,2>"],"e.E":"a4<1,2>"},"f0":{"G":["a4<1,2>"]},"dd":{"bx":["1","2"],"S":["1","2"],"tn":["1","2"],"C":["1","2"],"S.K":"1","S.V":"2"},"b2":{"a5":[]},"aR":{"a5":[]},"bd":{"a5":[]},"dc":{"yG":[],"jK":[]},"fy":{"fh":[],"bY":[]},"ig":{"e":["fh"],"e.E":"fh"},"eb":{"G":["fh"]},"fn":{"bY":[]},"iv":{"e":["bY"],"e.E":"bY"},"iw":{"G":["bY"]},"e2":{"cN":[],"al":[],"eu":[],"aa":[]},"cN":{"al":[],"eu":[],"aa":[]},"f8":{"al":[]},"iC":{"eu":[]},"f2":{"tg":[],"al":[],"aa":[]},"aP":{"bm":["1"],"al":[],"aO":["1"]},"cO":{"H":["d"],"aP":["d"],"i":["d"],"bm":["d"],"I":["d"],"al":[],"aO":["d"],"e":["d"],"ak":["d"]},"bn":{"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"]},"f3":{"cO":[],"jc":[],"H":["d"],"aP":["d"],"i":["d"],"bm":["d"],"I":["d"],"al":[],"aO":["d"],"e":["d"],"ak":["d"],"aa":[],"H.E":"d","ak.E":"d"},"f4":{"cO":[],"jd":[],"H":["d"],"aP":["d"],"i":["d"],"bm":["d"],"I":["d"],"al":[],"aO":["d"],"e":["d"],"ak":["d"],"aa":[],"H.E":"d","ak.E":"d"},"f5":{"bn":[],"jl":[],"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"],"aa":[],"H.E":"c","ak.E":"c"},"f6":{"bn":[],"jm":[],"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"],"aa":[],"H.E":"c","ak.E":"c"},"f7":{"bn":[],"jn":[],"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"],"aa":[],"H.E":"c","ak.E":"c"},"f9":{"bn":[],"kl":[],"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"],"aa":[],"H.E":"c","ak.E":"c"},"fa":{"bn":[],"e9":[],"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"],"aa":[],"H.E":"c","ak.E":"c"},"fb":{"bn":[],"km":[],"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"],"aa":[],"H.E":"c","ak.E":"c"},"df":{"bn":[],"X":[],"H":["c"],"aP":["c"],"i":["c"],"bm":["c"],"I":["c"],"al":[],"aO":["c"],"e":["c"],"ak":["c"],"aa":[],"H.E":"c","ak.E":"c"},"ik":{"ah":[]},"ej":{"ck":[],"ah":[]},"cu":{"G":["1"]},"c2":{"e":["1"],"e.E":"1"},"bv":{"ah":[]},"fr":{"ij":["1"]},"aM":{"d8":["1"]},"ee":{"S":["1","2"],"C":["1","2"]},"ef":{"ee":["1","2"],"S":["1","2"],"C":["1","2"],"S.K":"1","S.V":"2"},"dB":{"I":["1"],"e":["1"],"e.E":"1"},"fv":{"G":["1"]},"bB":{"ch":["1"],"uP":["1"],"aJ":["1"],"I":["1"],"e":["1"]},"cp":{"G":["1"]},"H":{"i":["1"],"I":["1"],"e":["1"]},"S":{"C":["1","2"]},"fw":{"I":["2"],"e":["2"],"e.E":"2"},"fx":{"G":["2"]},"ch":{"aJ":["1"],"I":["1"],"e":["1"]},"fY":{"ch":["1"],"aJ":["1"],"I":["1"],"e":["1"]},"iB":{"aA":["n","i<c>"]},"iA":{"aA":["i<c>","n"]},"hn":{"c_":["i<c>"]},"hu":{"ex":["n","i<c>"]},"hA":{"aA":["n","n"],"aA.T":"n"},"hS":{"ex":["n","i<c>"]},"hU":{"aA":["n","i<c>"],"aA.T":"i<c>"},"hT":{"aA":["i<c>","n"],"aA.T":"n"},"ie":{"aA":["n","i<c>"],"aA.T":"i<c>"},"bi":{"bh":["bi"]},"d":{"D":[],"bh":["D"]},"cE":{"bh":["cE"]},"c":{"D":[],"bh":["D"]},"i":{"I":["1"],"e":["1"]},"D":{"bh":["D"]},"fh":{"bY":[]},"aJ":{"I":["1"],"e":["1"]},"n":{"bh":["n"],"jK":[]},"hl":{"ah":[]},"ck":{"ah":[]},"bG":{"ah":[]},"cg":{"ah":[]},"hI":{"cg":[],"ah":[]},"fp":{"ah":[]},"ib":{"ah":[]},"dv":{"ah":[]},"hr":{"ah":[]},"hY":{"ah":[]},"fm":{"ah":[]},"fu":{"Z":["1"],"I":["1"],"e":["1"],"e.E":"1","Z.E":"1"},"ix":{"cT":[]},"cS":{"e":["c"],"e.E":"c"},"fi":{"G":["c"]},"jn":{"i":["c"],"I":["c"],"e":["c"]},"X":{"i":["c"],"I":["c"],"e":["c"]},"km":{"i":["c"],"I":["c"],"e":["c"]},"jl":{"i":["c"],"I":["c"],"e":["c"]},"kl":{"i":["c"],"I":["c"],"e":["c"]},"jm":{"i":["c"],"I":["c"],"e":["c"]},"e9":{"i":["c"],"I":["c"],"e":["c"]},"jc":{"i":["d"],"I":["d"],"e":["d"]},"jd":{"i":["d"],"I":["d"],"e":["d"]},"hV":{"dg":[]},"hK":{"hL":[]},"cQ":{"dg":[]},"eL":{"c_":["bj"]},"d9":{"aA":["i<c>","bj"]},"hz":{"c_":["i<c>"]},"io":{"d9":[],"aA":["i<c>","bj"],"aA.T":"bj"},"iq":{"c_":["i<c>"]},"ip":{"c_":["i<c>"]},"ir":{"d9":[],"aA":["i<c>","bj"],"aA.T":"bj"},"is":{"d9":[],"aA":["i<c>","bj"],"aA.T":"bj"},"it":{"c_":["i<c>"]},"i6":{"c_":["i<c>"]},"i7":{"c_":["i<c>"]},"ac":{"G":["D"]},"ey":{"Q":[],"e":["D"],"e.E":"D"},"ez":{"Q":[],"e":["D"],"e.E":"D"},"eA":{"Q":[],"e":["D"],"e.E":"D"},"eB":{"Q":[],"e":["D"],"e.E":"D"},"eC":{"Q":[],"e":["D"],"e.E":"D"},"eD":{"Q":[],"e":["D"],"e.E":"D"},"eE":{"Q":[],"e":["D"],"e.E":"D"},"eF":{"Q":[],"e":["D"],"e.E":"D"},"eG":{"Q":[],"e":["D"],"e.E":"D"},"eH":{"Q":[],"e":["D"],"e.E":"D"},"eI":{"Q":[],"e":["D"],"e.E":"D"},"eJ":{"Q":[],"e":["D"],"e.E":"D"},"eK":{"Q":[],"e":["D"],"e.E":"D"},"hs":{"Q":[],"e":["D"],"e.E":"D"},"hw":{"cc":[]},"cH":{"dY":[]},"eS":{"e":["L"],"e.E":"L"},"aZ":{"e":["L"]},"hB":{"aZ":[],"e":["L"],"e.E":"L"},"hC":{"aZ":[],"e":["L"],"e.E":"L"},"hD":{"aZ":[],"e":["L"],"e.E":"L"},"hE":{"aZ":[],"e":["L"],"e.E":"L"},"hF":{"aZ":[],"e":["L"],"e.E":"L"},"hG":{"aZ":[],"e":["L"],"e.E":"L"},"eT":{"aZ":[],"e":["L"],"e.E":"L"},"eU":{"aZ":[],"e":["L"],"e.E":"L"},"eV":{"aZ":[],"e":["L"],"e.E":"L"},"hH":{"aZ":[],"e":["L"],"e.E":"L"},"eW":{"aZ":[],"e":["L"],"e.E":"L"},"eX":{"aZ":[],"e":["L"],"e.E":"L"},"di":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dj":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dk":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dl":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dm":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dn":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dp":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dq":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dr":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"ds":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"dt":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"du":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"e7":{"L":[],"Q":[],"e":["D"],"G":["L"],"e.E":"D"},"fq":{"i_":[]},"L":{"Q":[],"G":["L"],"e":["D"]}}'))
A.zm(v.typeUniverse,JSON.parse('{"ea":1,"h5":2,"aP":1,"fY":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aT
return{A:s("bv"),lo:s("eu"),fW:s("tg"),aO:s("ev"),gS:s("ay"),k:s("Q"),bP:s("bh<@>"),jC:s("az<n,p?>"),O:s("aW<n>"),cs:s("bi"),jS:s("cE"),V:s("I<@>"),mF:s("P"),W:s("ah"),ga:s("eR"),p3:s("jc"),kI:s("jd"),Z:s("cb"),aD:s("bW<aY,c>"),mj:s("bW<c,n>"),U:s("b9<c>"),d:s("cG"),r:s("dY"),id:s("cd<d>"),a7:s("bl"),m6:s("jl"),bW:s("jm"),jx:s("jn"),bx:s("e<C<n,p?>>"),kk:s("e<d>"),e7:s("e<@>"),Y:s("e<c>"),o4:s("z<eR>"),f0:s("z<eS>"),fI:s("z<bl>"),kG:s("z<al>"),k5:s("z<ag>"),cI:s("z<i<ag>>"),c:s("z<i<R>>"),nw:s("z<i<br>>"),b:s("z<i<d>>"),fC:s("z<i<c>>"),ic:s("z<C<n,p>>"),ke:s("z<C<n,p?>>"),hd:s("z<C<p?,p?>>"),e1:s("z<W>"),aX:s("z<b0>"),aq:s("z<fe>"),bw:s("z<e4>"),gy:s("z<bo>"),cY:s("z<b5>"),pl:s("z<dh>"),kJ:s("z<+box,points(i<d>,i<@>)>"),J:s("z<+box,points(i<d>,i<p?>?)>"),lU:s("z<+(b5,i<d>)>"),jY:s("z<+bytes,dictionary(X,C<n,p?>)>"),iX:s("z<+isAfterGap,places(l,i<af>)>"),fU:s("z<+(d,d)>"),hV:s("z<+(c,i<d>)>"),hD:s("z<+(c,c)>"),cR:s("z<+bounds,type(i<d>?,c)>"),aA:s("z<+(p?,i<n>)>"),c7:s("z<+(i<ag>,c,c)>"),gY:s("z<+bytes,filter,number(X,p,c)>"),lr:s("z<+start,unicode,width(d,c,d)>"),ci:s("z<+start,unit,width(d,c,d)>"),i5:s("z<+above,page,value(c,p?,p?)>"),mr:s("z<+above,number,object(c,c?,C<p?,p?>)>"),eL:s("z<+(c,c,X)>"),hR:s("z<+end,start,text(c,c,n)>"),pa:s("z<+font,isDownward,scale(n?,l,d)>"),nQ:s("z<+line,picture,rect(bb?,b5,i<d>)>"),ip:s("z<+isRightToLeft,left,right,text(l,d,d,n)>"),jl:s("z<+at,bottom,isLine,top(d,d,l,d)>"),iP:s("z<+end,first,pieces,start(d,R,i<R>,d)>"),kd:s("z<+isLine,x1,x2,y1,y2(l,d,d,d,d)>"),gC:s("z<+end,ids,line,mark,start(c,i<c>,bb(i<d>),c,c)>"),gp:s("z<+end,isNumber,next,room,start,word(d,l,d,d,d,d)>"),cH:s("z<w>"),ne:s("z<aJ<c>>"),a5:s("z<c0>"),s:s("z<n>"),D:s("z<b6>"),v:s("z<R>"),h:s("z<X>"),nk:s("z<bb>"),ho:s("z<cq>"),jN:s("z<af>"),cU:s("z<fX>"),oO:s("z<br>"),js:s("z<dI>"),e:s("z<l>"),u:s("z<d>"),dG:s("z<@>"),t:s("z<c>"),eU:s("z<C<n,p?>?>"),dM:s("z<p?>"),bz:s("z<aJ<c>?>"),oa:s("z<l?>"),kN:s("z<c?>"),a:s("z<D>"),iy:s("aO<@>"),E:s("eY"),bp:s("al"),dY:s("ce"),dX:s("bm<@>"),T:s("ag"),ov:s("i<ag>"),jj:s("i<i<d>>"),fS:s("i<C<n,p?>>"),hv:s("i<+box,points(i<d>,i<p?>?)>"),iU:s("i<+(b5,i<d>)>"),db:s("i<+bounds,type(i<d>?,c)>"),jZ:s("i<+bytes,filter,number(X,p,c)>"),d4:s("i<+box,ids,isAfterGap,text(i<d>,i<c>,l,n)>"),fL:s("i<+at,bottom,isLine,top(d,d,l,d)>"),jK:s("i<c0>"),bF:s("i<n>"),hI:s("i<R>"),_:s("i<X>"),eN:s("i<br>"),H:s("i<d>"),j:s("i<@>"),L:s("i<c>"),oT:s("i<D>"),p6:s("a4<c,c>"),aw:s("a4<+(c,+family,isBold,isItalic(n,l,l)),c>"),eB:s("a4<n,p?>"),bS:s("C<n,w>"),dV:s("C<n,c>"),f:s("C<@,@>"),e5:s("C<c,aN>"),mV:s("C<c,c>"),G:s("C<n,p?>"),o_:s("C<c,p?>"),d2:s("C<p?,p?>"),iS:s("V<l,c>"),mK:s("V<d,n>"),nE:s("V<i<d>,d>"),eb:s("e2"),dQ:s("cO"),aj:s("bn"),hp:s("df"),P:s("aC"),K:s("p"),nP:s("W"),w:s("b0"),lC:s("cQ"),aK:s("e4"),R:s("bJ"),C:s("b5"),bJ:s("dh"),b0:s("cg"),lZ:s("CZ"),dN:s("+()"),iw:s("+box,points(i<d>,i<@>)"),Q:s("+box,points(i<d>,i<p?>?)"),gk:s("+dictionary,jpeg(C<n,p?>,X)"),eu:s("+(b1,l)"),iR:s("+(b1,b1?)"),gm:s("+(X,C<c,aN>)"),du:s("+bytes,dictionary(X,C<n,p?>)"),hC:s("+borrows,here(l,C<n,c>)"),aL:s("+(d,d)"),kM:s("+height,width(d,d)"),fz:s("+(c,+family,isBold,isItalic(n,l,l))"),cy:s("+(c,+isRightToLeft,left,right,text(l,d,d,n))"),cb:s("+(c,af)"),m:s("+(c,c)"),nR:s("+bounds,type(i<d>?,c)"),fe:s("+(p?,p?)"),hk:s("+(i<ag>,c,c)"),ms:s("+dictionary,names,shapes(C<n,p?>,X,i<n>)"),jT:s("+bytes,filter,number(X,p,c)"),iH:s("+start,unicode,width(d,c,d)"),jI:s("+start,unit,width(d,c,d)"),kW:s("+(c,c,X)"),cV:s("+end,start,text(c,c,n)"),ac:s("+box,ids,isAfterGap,text(i<d>,i<c>,l,n)"),ce:s("+isRightToLeft,left,right,text(l,d,d,n)"),gJ:s("+at,bottom,isLine,top(d,d,l,d)"),hB:s("+end,first,pieces,start(d,R,i<R>,d)"),g:s("+end,isNumber,next,room,start,word(d,l,d,d,d,d)"),a4:s("w"),lu:s("fh"),l_:s("aQ<+isAfterGap,places(l,i<af>)>"),bs:s("aQ<c>"),mO:s("cS"),m5:s("b1"),gi:s("aJ<n>"),nO:s("aJ<c>"),bL:s("c_<bj>"),l:s("cT"),fb:s("c0"),N:s("n"),po:s("n(bY)"),n4:s("n(d)"),pk:s("b6"),B:s("R"),aJ:s("aa"),do:s("ck"),hM:s("kl"),mC:s("e9"),nn:s("km"),p:s("X"),cx:s("cm"),dL:s("U<cq>"),ar:s("U<af>"),fT:s("U<c>"),dC:s("bb"),j_:s("aM<@>"),mp:s("ef<p?,p?>"),fu:s("aN"),cL:s("cq"),hW:s("cV"),x:s("af"),lD:s("br"),n3:s("c2<C<n,p?>>"),c1:s("c2<aJ<c>>"),ft:s("dI"),y:s("l"),iW:s("l(p)"),mI:s("l(R)"),o1:s("l(cq)"),gx:s("l(af)"),gw:s("l(c)"),i:s("d"),lg:s("d(i<d>)"),z:s("@"),mY:s("@()"),mq:s("@(p)"),ng:s("@(p,cT)"),S:s("c"),nZ:s("c(l)"),gK:s("d8<aC>?"),mU:s("al?"),X:s("p?"),iI:s("bJ?"),ls:s("w?"),jv:s("n?"),jt:s("n(bY)?"),nh:s("X?"),F:s("dA<@,@>?"),nF:s("im?"),o9:s("l?"),jX:s("d?"),I:s("c?"),n:s("D?"),q:s("D"),o:s("~"),M:s("~()"),fM:s("~(i<c>)"),lt:s("~(c)"),aG:s("~(c,bP)"),m0:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.c9=J.hN.prototype
B.a=J.z.prototype
B.b=J.dZ.prototype
B.c=J.db.prototype
B.h=J.cK.prototype
B.ca=J.ce.prototype
B.cb=J.f_.prototype
B.cM=A.f2.prototype
B.C=A.f3.prototype
B.ad=A.f4.prototype
B.ay=A.f5.prototype
B.a6=A.f6.prototype
B.az=A.f7.prototype
B.t=A.f9.prototype
B.w=A.fa.prototype
B.e=A.df.prototype
B.bd=J.i1.prototype
B.aC=J.cm.prototype
B.G=new A.ev(0,"littleEndian")
B.U=new A.ev(1,"bigEndian")
B.n=new A.cd(A.wU(),t.id)
B.ai=new A.cd(A.wU(),A.aT("cd<c>"))
B.r=new A.cd(A.Cg(),t.id)
B.aD=new A.eN(A.aT("eN<0&>"))
B.V=new A.hv()
B.aj=new A.hv()
B.bn=new A.hy()
B.ex=new A.jg()
B.bo=new A.hA()
B.aE=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bp=function() {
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
B.bu=function(getTagFallback) {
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
B.bq=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bt=function(hooks) {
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
B.bs=function(hooks) {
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
B.br=function(hooks) {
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
B.aF=function(hooks) { return hooks; }

B.j=new A.hS()
B.o=new A.hU()
B.bv=new A.hY()
B.B=new A.jX()
B.a9=new A.ie()
B.bw=new A.kA()
B.H=new A.kE()
B.aG=new A.io()
B.bx=new A.ir()
B.by=new A.is()
B.aa=new A.ix()
B.aH=new A.iy()
B.ak=new A.bV(0,"rgba")
B.aI=new A.bV(1,"bgra")
B.aJ=new A.bV(2,"abgr")
B.aK=new A.bV(3,"argb")
B.al=new A.bV(4,"rgb")
B.aL=new A.bV(5,"bgr")
B.aM=new A.bV(6,"grayAlpha")
B.aN=new A.bV(7,"red")
B.W=new A.hs(4294967295)
B.bz=new A.cE(0)
B.bA=new A.cE(2e7)
B.dl=new A.T(34,"commentNotAdded")
B.f=s([],t.s)
B.y=new A.P(B.dl,null,null,null,B.f,null)
B.cZ=new A.T(10,"formUnchangeable")
B.bB=new A.P(B.cZ,null,null,null,B.f,null)
B.db=new A.T(24,"pictureNotAdded")
B.X=new A.P(B.db,null,null,null,B.f,null)
B.dB=new A.T(49,"passwordTooLong")
B.bC=new A.P(B.dB,null,null,null,B.f,null)
B.cY=new A.T(1,"emptyFile")
B.bD=new A.P(B.cY,null,null,null,B.f,null)
B.ds=new A.T(40,"orderFailed")
B.bE=new A.P(B.ds,null,null,null,B.f,null)
B.dh=new A.T(30,"commentLocked")
B.bF=new A.P(B.dh,null,null,null,B.f,null)
B.dk=new A.T(33,"commentNotRemoved")
B.bG=new A.P(B.dk,null,null,null,B.f,null)
B.dA=new A.T(48,"passwordLetters")
B.bH=new A.P(B.dA,null,null,null,B.f,null)
B.x=new A.T(0,"unexpected")
B.bI=new A.P(B.x,null,null,null,B.f,"A chosen page has no file.")
B.dd=new A.T(27,"formNotCopied")
B.aO=new A.P(B.dd,null,null,null,B.f,null)
B.dy=new A.T(46,"isOwnerPassword")
B.bJ=new A.P(B.dy,null,null,null,B.f,null)
B.dz=new A.T(47,"passwordMissing")
B.bK=new A.P(B.dz,null,null,null,B.f,null)
B.du=new A.T(42,"formPicturesFixed")
B.bL=new A.P(B.du,null,null,null,B.f,null)
B.bM=new A.P(B.x,null,null,null,B.f,"The next text is missing.")
B.dc=new A.T(25,"pictureTooLarge")
B.bN=new A.P(B.dc,null,null,null,B.f,null)
B.aB=new A.T(26,"pageUnchangeable")
B.bO=new A.P(B.aB,null,null,null,B.f,"It has too much text to look through.")
B.d_=new A.T(11,"noMemory")
B.am=new A.P(B.d_,null,null,null,B.f,null)
B.dF=new A.T(8,"notWritten")
B.I=new A.P(B.dF,null,null,null,B.f,null)
B.bP=new A.P(B.x,null,null,null,B.f,"The comment has no place on the page.")
B.bQ=new A.P(B.x,null,null,null,B.f,"The comment has no size on the page.")
B.dv=new A.T(43,"notAllowed")
B.aP=new A.P(B.dv,null,null,null,B.f,null)
B.dj=new A.T(32,"commentTextFailed")
B.bR=new A.P(B.dj,null,null,null,B.f,null)
B.dE=new A.T(7,"pageWithoutSize")
B.bS=new A.P(B.dE,null,null,null,B.f,null)
B.dp=new A.T(37,"formPagesFixed")
B.an=new A.P(B.dp,null,null,null,B.f,null)
B.d1=new A.T(13,"formNotFillable")
B.bT=new A.P(B.d1,null,null,null,B.f,null)
B.bU=new A.P(B.x,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.D=new A.P(B.aB,null,null,null,B.f,null)
B.d2=new A.T(14,"noFields")
B.bV=new A.P(B.d2,null,null,null,B.f,null)
B.ao=new A.P(B.x,null,null,null,B.f,"The picture is not valid.")
B.di=new A.T(31,"commentTextLocked")
B.bW=new A.P(B.di,null,null,null,B.f,null)
B.bX=new A.P(B.x,null,null,null,B.f,"The picture has no size on the page.")
B.dG=new A.T(9,"unusualLock")
B.bY=new A.P(B.dG,null,null,null,B.f,null)
B.de=new A.T(28,"noCommentsInForm")
B.bZ=new A.P(B.de,null,null,null,B.f,null)
B.dn=new A.T(36,"pageNotCopied")
B.aQ=new A.P(B.dn,null,null,null,B.f,null)
B.df=new A.T(29,"commentMissing")
B.ab=new A.P(B.df,null,null,null,B.f,null)
B.bc=new A.T(4,"unknownProtection")
B.c_=new A.P(B.bc,null,null,null,B.f,null)
B.aR=new A.P(B.x,null,null,null,B.f,"There is no such text or picture.")
B.dm=new A.T(35,"noPages")
B.c0=new A.P(B.dm,null,null,null,B.f,null)
B.dx=new A.T(45,"limitsWouldGetLost")
B.c1=new A.P(B.dx,null,null,null,B.f,null)
B.c2=new A.P(B.x,null,null,null,B.f,"Could not make a new PDF.")
B.c3=new A.P(B.x,null,null,null,B.f,"The page size is not valid.")
B.dw=new A.T(44,"limits")
B.c4=new A.P(B.dw,null,null,null,B.f,null)
B.d0=new A.T(12,"formNotOpened")
B.Y=new A.P(B.d0,null,null,null,B.f,null)
B.c5=new A.ca("Invalid Huffman code length",null,null)
B.c6=new A.ca("Incomplete Huffman table",null,null)
B.c7=new A.ca("Oversubscribed Huffman table",null,null)
B.L=new A.aY(0,"uint1")
B.M=new A.aY(1,"uint2")
B.N=new A.aY(10,"float32")
B.O=new A.aY(11,"float64")
B.P=new A.aY(2,"uint4")
B.q=new A.aY(3,"uint8")
B.Z=new A.aY(4,"uint16")
B.a_=new A.aY(5,"uint32")
B.a0=new A.aY(6,"int8")
B.a1=new A.aY(7,"int16")
B.a2=new A.aY(8,"int32")
B.Q=new A.aY(9,"float16")
B.c8=new A.jf(2,"sequence")
B.d=new A.cI(0,"none")
B.k=new A.cI(2,"ascii")
B.i=new A.cI(3,"short")
B.m=new A.cI(4,"long")
B.u=new A.cI(5,"rational")
B.R=new A.cI(7,"undefined")
B.ap=new A.hQ(0,"yuv444")
B.cc=new A.hQ(1,"yuv420")
B.cd=new A.hT(!1)
B.ce=s([0,0],t.u)
B.cf=s([0,0,0,0],t.u)
B.cg=s([0,0,0,0],t.t)
B.aS=s([16777216,65536,256,1],t.t)
B.ch=s([16,8,0],t.t)
B.ci=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.aT=s([252,243,207,63],t.t)
B.cj=s(["0.001","0","0","0.001","0","0"],t.s)
B.aU=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.ck=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.cl=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.aV=s([63,207,243,252],t.t)
B.cm=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.ac=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.cn=s([8,16],t.t)
B.aq=s([8216,8217,8220,8221,8804,8805],t.t)
B.co=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.aW=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.cp=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.aX=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.E=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a3=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.cq=s(["Font"],t.s)
B.aY=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.cr=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.p=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.ar=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.aZ=s([1,0,0,1,0,0],t.u)
B.v=s([40,41,91,93,123,125,60,62,171,187,8249,8250],t.t)
B.b_=s([254,253,251,247,239,223,191,127],t.t)
B.cs=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.ct=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.b0=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.b1=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.cu=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.at=s([],t.k5)
B.cx=s([],t.ke)
B.J=s([],t.aX)
B.a5=s([],t.D)
B.cv=s([],t.u)
B.av=s([],t.t)
B.as=s([],t.dM)
B.a4=s([],t.J)
B.cw=s([],t.ip)
B.au=s([],t.kd)
B.cy=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.cz=s([0,0,0,0,0,0],t.u)
B.cA=s(["/Page","/Pages"],t.s)
B.z=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.b2=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.b3=s([-1,1],t.t)
B.b4=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.cB=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.aw=s(["plain","serif","fixed"],t.s)
B.cC=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cD=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.b5=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.b6=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.l=new A.bW([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.ax=new A.bW([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.F={}
B.A=new A.az(B.F,[],t.jC)
B.cE=new A.az(B.F,[],A.aT("az<n,+(c,c)>"))
B.cF=new A.az(B.F,[],A.aT("az<c,i<ag>>"))
B.b7=new A.az(B.F,[],A.aT("az<c,c>"))
B.cH=new A.az(B.F,[],A.aT("az<c,+dictionary,jpeg(C<n,p?>,X)>"))
B.cI=new A.az(B.F,[],A.aT("az<c,+height,width(d,d)>"))
B.cG=new A.az(B.F,[],A.aT("az<p?,p?>"))
B.cQ={high:0,medium:1,low:2}
B.dM=new A.dE(200,85)
B.dL=new A.dE(150,75)
B.dK=new A.dE(100,60)
B.cJ=new A.az(B.cQ,[B.dM,B.dL,B.dK],A.aT("az<n,+dots,jpeg(c,c)>"))
B.cN={canEdit:0,isScan:1,lines:2,pictures:3}
B.S=new A.az(B.cN,[!1,!1,B.as,B.as],t.jC)
B.cK=new A.bW([B.L,1,B.M,3,B.P,15,B.q,255,B.Z,65535,B.a_,4294967295,B.a0,127,B.a1,32767,B.a2,2147483647,B.Q,1,B.N,1,B.O,1],t.aD)
B.cL=new A.bW([B.L,1,B.M,1,B.P,1,B.q,1,B.Z,2,B.a_,4,B.a0,1,B.a1,2,B.a2,4,B.Q,2,B.N,4,B.O,8],t.aD)
B.ae=new A.cP(0,"number")
B.K=new A.cP(1,"name")
B.aA=new A.cP(2,"string")
B.af=new A.cP(3,"list")
B.b8=new A.cP(4,"dictionary")
B.b9=new A.cP(5,"other")
B.d3=new A.T(15,"fieldNotFillable")
B.d4=new A.T(16,"fieldReadOnly")
B.ba=new A.T(17,"fieldUnchangeable")
B.d5=new A.T(18,"choiceStays")
B.bb=new A.T(19,"letters")
B.d6=new A.T(2,"needsPassword")
B.d7=new A.T(20,"choiceLetters")
B.d8=new A.T(21,"tooManyLetters")
B.d9=new A.T(22,"textTooLong")
B.da=new A.T(23,"stampHidden")
B.dg=new A.T(3,"wrongPassword")
B.dq=new A.T(38,"deleteDamagedPageToo")
B.dr=new A.T(39,"pagesFixedByDamage")
B.dt=new A.T(41,"cropTooSmall")
B.dC=new A.T(5,"notPdf")
B.dD=new A.T(6,"pageDamaged")
B.be=new A.v(0,0)
B.bf=new A.v(0,!1)
B.dH=new A.v(11,11)
B.dI=new A.v(5,15)
B.dJ=new A.v(8,15)
B.cU={ActualText:0,Alt:1,E:2,T:3}
B.bg=new A.aW(B.cU,4,t.O)
B.cW={true:0,false:1,null:2}
B.dN=new A.aW(B.cW,3,t.O)
B.cO={"/Form":0,"/Type3":1}
B.dO=new A.aW(B.cO,2,t.O)
B.dP=new A.b9([1,3],t.U)
B.bh=new A.b9([B.Q,B.N,B.O],A.aT("b9<aY>"))
B.cP={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.dQ=new A.aW(B.cP,8,t.O)
B.cR={readPageItems:0,drawWithout:1,editPages:2}
B.dR=new A.aW(B.cR,3,t.O)
B.dS=new A.b9([3,4,5,6,7,8,11,13,14,17,18,28],t.U)
B.dT=new A.b9([null,"1"],A.aT("b9<n?>"))
B.dU=new A.b9([40,41,47,60,62,91,93],t.U)
B.dV=new A.b9([1575,1577,1608,1609,1672,1681,1688],t.U)
B.bi=new A.b9([3,7],t.U)
B.cS={"/ActualText":0,"/Alt":1,"/E":2}
B.bj=new A.aW(B.cS,3,t.O)
B.T=new A.aW(B.F,0,A.aT("aW<c>"))
B.cX={"/Sig":0,"/DocTimeStamp":1}
B.dW=new A.aW(B.cX,2,t.O)
B.cV={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.dX=new A.aW(B.cV,8,t.O)
B.cT={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.dY=new A.aW(B.cT,19,t.O)
B.bk=new A.c1("It is too large.")
B.dZ=new A.c1("Lists are too deep.")
B.e_=new A.c1("Its lists are too long.")
B.e0=new A.c1("It has too many instructions.")
B.e1=new A.c1("Marks are too deep.")
B.e2=new A.c1("Too much is in front of an instruction.")
B.e3=A.bT("eu")
B.e4=A.bT("tg")
B.e5=A.bT("jc")
B.e6=A.bT("jd")
B.e7=A.bT("jl")
B.e8=A.bT("jm")
B.e9=A.bT("jn")
B.ea=A.bT("p")
B.eb=A.bT("kl")
B.ec=A.bT("e9")
B.ed=A.bT("km")
B.ee=A.bT("X")
B.ef=new A.ao("A description is in another object.")
B.eg=new A.ao("It has too many letters.")
B.eh=new A.ao("This is not base 85.")
B.bl=new A.ao("A picture has no end.")
B.ei=new A.ao("The last letters are missing.")
B.ej=new A.ao("It is in another file.")
B.ek=new A.ao("It has too many links.")
B.el=new A.ao("This is not a stream.")
B.em=new A.ao("It is damaged.")
B.bm=new A.ao("A string has no end.")
B.en=new A.ao("A list has a wrong bracket.")
B.eo=new A.ao("A list has no end.")
B.ep=new A.ao("A part is missing.")
B.eq=new A.ao("This is not a hex digit.")
B.er=new A.ao("It is packed like a picture.")
B.ag=new A.ec(0,"none")
B.es=new A.ec(1,"partial")
B.et=new A.ec(2,"full")
B.a7=new A.ec(3,"finish")
B.ah=new A.fZ(0,"seen")
B.a8=new A.fZ(1,"unseen")
B.eu=new A.fZ(2,"outline")
B.ev=new A.mw(null)
B.ew=new A.my(null)})();(function staticFields(){$.ln=null
$.bs=A.b([],A.aT("z<p>"))
$.v8=null
$.jQ=0
$.ts=A.AI()
$.uA=null
$.uz=null
$.wK=null
$.wy=null
$.x7=null
$.qg=null
$.r3=null
$.u5=null
$.lH=A.b([],A.aT("z<i<p>?>"))
$.el=null
$.h8=null
$.h9=null
$.tO=!1
$.ar=B.H
$.cD=A.ty()
$.ws=null
$.tI=null
$.aH=null
$.uG=A.ty()
$.nW=null
$.oO=null
$.o3=null
$.wd=A.x(t.N,t.y)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"CS","xe",()=>A.qR("_$dart_dartClosure"))
s($,"CR","iQ",()=>A.qR("_$dart_dartClosure_dartJSInterop"))
s($,"Dc","dO",()=>A.yv(0))
s($,"Dv","xC",()=>A.b([new J.hO()],A.aT("z<fj>")))
s($,"D1","xk",()=>A.cl(A.kk({
toString:function(){return"$receiver$"}})))
s($,"D2","xl",()=>A.cl(A.kk({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"D3","xm",()=>A.cl(A.kk(null)))
s($,"D4","xn",()=>A.cl(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"D7","xq",()=>A.cl(A.kk(void 0)))
s($,"D8","xr",()=>A.cl(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"D6","xp",()=>A.cl(A.vr(null)))
s($,"D5","xo",()=>A.cl(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"Da","xt",()=>A.cl(A.vr(void 0)))
s($,"D9","xs",()=>A.cl(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"Db","ug",()=>A.yT())
s($,"Ds","iR",()=>A.hg(B.ea))
s($,"D_","uf",()=>{A.yB()
return $.jQ})
s($,"CY","xj",()=>{var r=new A.lm(new DataView(new ArrayBuffer(A.zP(8))))
r.hd()
return r})
s($,"CT","xf",()=>A.xX(B.t.gJ(A.hW(A.b([1],t.t))),0,null).getInt8(0)===1?B.aj:B.V)
s($,"Dj","uj",()=>A.fc(B.ci))
s($,"Di","t5",()=>A.fc(B.ar))
s($,"Dh","xw",()=>A.fc(B.cl))
s($,"Dg","ui",()=>A.fc(B.b2))
s($,"Dd","uh",()=>A.fc(B.cp))
s($,"Dk","uk",()=>A.fc(B.cr))
s($,"Df","xv",()=>A.hW(B.ck))
s($,"De","xu",()=>A.hW(B.co))
s($,"Dp","t6",()=>A.hW(B.cs))
s($,"Dn","ul",()=>A.hW(B.ct))
s($,"Do","xz",()=>A.tF($.t6(),$.uj(),257,286,15))
s($,"Dm","xy",()=>A.tF($.ul(),$.t5(),0,30,15))
s($,"Dl","xx",()=>A.tF(null,$.xw(),0,19,7))
s($,"CV","xh",()=>A.tj(B.cD,!1))
s($,"CU","xg",()=>A.tj(B.cy,!1))
s($,"Du","xB",()=>A.uT(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"Dz","xF",()=>{var r=null,q="ISOSpeed"
return A.ai([11,A.o("ProcessingSoftware",B.k,r),254,A.o("SubfileType",B.m,1),255,A.o("OldSubfileType",B.m,1),256,A.o("ImageWidth",B.m,1),257,A.o("ImageLength",B.m,1),258,A.o("BitsPerSample",B.i,1),259,A.o("Compression",B.i,1),262,A.o("PhotometricInterpretation",B.i,1),263,A.o("Thresholding",B.i,1),264,A.o("CellWidth",B.i,1),265,A.o("CellLength",B.i,1),266,A.o("FillOrder",B.i,1),269,A.o("DocumentName",B.k,r),270,A.o("ImageDescription",B.k,r),271,A.o("Make",B.k,r),272,A.o("Model",B.k,r),273,A.o("StripOffsets",B.m,r),274,A.o("Orientation",B.i,1),277,A.o("SamplesPerPixel",B.i,1),278,A.o("RowsPerStrip",B.m,1),279,A.o("StripByteCounts",B.m,1),280,A.o("MinSampleValue",B.i,1),281,A.o("MaxSampleValue",B.i,1),282,A.o("XResolution",B.u,1),283,A.o("YResolution",B.u,1),284,A.o("PlanarConfiguration",B.i,1),285,A.o("PageName",B.k,r),286,A.o("XPosition",B.u,1),287,A.o("YPosition",B.u,1),290,A.o("GrayResponseUnit",B.i,1),291,A.o("GrayResponseCurve",B.d,r),292,A.o("T4Options",B.d,r),293,A.o("T6Options",B.d,r),296,A.o("ResolutionUnit",B.i,1),297,A.o("PageNumber",B.i,2),300,A.o("ColorResponseUnit",B.d,r),301,A.o("TransferFunction",B.i,768),305,A.o("Software",B.k,r),306,A.o("DateTime",B.k,r),315,A.o("Artist",B.k,r),316,A.o("HostComputer",B.k,r),317,A.o("Predictor",B.i,1),318,A.o("WhitePoint",B.u,2),319,A.o("PrimaryChromaticities",B.u,6),320,A.o("ColorMap",B.i,r),321,A.o("HalftoneHints",B.i,2),322,A.o("TileWidth",B.m,1),323,A.o("TileLength",B.m,1),324,A.o("TileOffsets",B.m,r),325,A.o("TileByteCounts",B.m,r),326,A.o("BadFaxLines",B.d,r),327,A.o("CleanFaxData",B.d,r),328,A.o("ConsecutiveBadFaxLines",B.d,r),332,A.o("InkSet",B.d,r),333,A.o("InkNames",B.d,r),334,A.o("NumberofInks",B.d,r),336,A.o("DotRange",B.d,r),337,A.o("TargetPrinter",B.k,r),338,A.o("ExtraSamples",B.i,r),339,A.o("SampleFormat",B.i,1),340,A.o("SMinSampleValue",B.d,r),341,A.o("SMaxSampleValue",B.d,r),342,A.o("TransferRange",B.d,r),343,A.o("ClipPath",B.d,r),512,A.o("JPEGProc",B.d,r),513,A.o("JPEGInterchangeFormat",B.d,r),514,A.o("JPEGInterchangeFormatLength",B.d,r),529,A.o("YCbCrCoefficients",B.u,3),530,A.o("YCbCrSubSampling",B.i,1),531,A.o("YCbCrPositioning",B.i,1),532,A.o("ReferenceBlackWhite",B.u,6),700,A.o("ApplicationNotes",B.i,1),18246,A.o("Rating",B.i,1),33421,A.o("CFARepeatPatternDim",B.d,r),33422,A.o("CFAPattern",B.d,r),33423,A.o("BatteryLevel",B.d,r),33432,A.o("Copyright",B.k,r),33434,A.o("ExposureTime",B.u,1),33437,A.o("FNumber",B.u,r),33723,A.o("IPTC-NAA",B.m,1),34665,A.o("ExifOffset",B.d,r),34675,A.o("InterColorProfile",B.d,r),34850,A.o("ExposureProgram",B.i,1),34852,A.o("SpectralSensitivity",B.k,r),34853,A.o("GPSOffset",B.d,r),34855,A.o(q,B.m,1),34856,A.o("OECF",B.d,r),34864,A.o("SensitivityType",B.i,1),34866,A.o("RecommendedExposureIndex",B.m,1),34867,A.o(q,B.m,1),36864,A.o("ExifVersion",B.R,r),36867,A.o("DateTimeOriginal",B.k,r),36868,A.o("DateTimeDigitized",B.k,r),36880,A.o("OffsetTime",B.k,r),36881,A.o("OffsetTimeOriginal",B.k,r),36882,A.o("OffsetTimeDigitized",B.k,r),37121,A.o("ComponentsConfiguration",B.R,r),37122,A.o("CompressedBitsPerPixel",B.d,r),37377,A.o("ShutterSpeedValue",B.d,r),37378,A.o("ApertureValue",B.d,r),37379,A.o("BrightnessValue",B.d,r),37380,A.o("ExposureBiasValue",B.d,r),37381,A.o("MaxApertureValue",B.d,r),37382,A.o("SubjectDistance",B.d,r),37383,A.o("MeteringMode",B.d,r),37384,A.o("LightSource",B.d,r),37385,A.o("Flash",B.d,r),37386,A.o("FocalLength",B.d,r),37396,A.o("SubjectArea",B.d,r),37500,A.o("MakerNote",B.R,r),37510,A.o("UserComment",B.R,r),37520,A.o("SubSecTime",B.d,r),37521,A.o("SubSecTimeOriginal",B.d,r),37522,A.o("SubSecTimeDigitized",B.d,r),40091,A.o("XPTitle",B.d,r),40092,A.o("XPComment",B.d,r),40093,A.o("XPAuthor",B.d,r),40094,A.o("XPKeywords",B.d,r),40095,A.o("XPSubject",B.d,r),40960,A.o("FlashPixVersion",B.d,r),40961,A.o("ColorSpace",B.i,1),40962,A.o("ExifImageWidth",B.i,1),40963,A.o("ExifImageLength",B.i,1),40964,A.o("RelatedSoundFile",B.d,r),40965,A.o("InteroperabilityOffset",B.d,r),41483,A.o("FlashEnergy",B.d,r),41484,A.o("SpatialFrequencyResponse",B.d,r),41486,A.o("FocalPlaneXResolution",B.d,r),41487,A.o("FocalPlaneYResolution",B.d,r),41488,A.o("FocalPlaneResolutionUnit",B.d,r),41492,A.o("SubjectLocation",B.d,r),41493,A.o("ExposureIndex",B.d,r),41495,A.o("SensingMethod",B.d,r),41728,A.o("FileSource",B.d,r),41729,A.o("SceneType",B.d,r),41730,A.o("CVAPattern",B.d,r),41985,A.o("CustomRendered",B.d,r),41986,A.o("ExposureMode",B.d,r),41987,A.o("WhiteBalance",B.d,r),41988,A.o("DigitalZoomRatio",B.d,r),41989,A.o("FocalLengthIn35mmFilm",B.d,r),41990,A.o("SceneCaptureType",B.d,r),41991,A.o("GainControl",B.d,r),41992,A.o("Contrast",B.d,r),41993,A.o("Saturation",B.d,r),41994,A.o("Sharpness",B.d,r),41995,A.o("DeviceSettingDescription",B.d,r),41996,A.o("SubjectDistanceRange",B.d,r),42016,A.o("ImageUniqueID",B.d,r),42032,A.o("CameraOwnerName",B.k,r),42033,A.o("BodySerialNumber",B.k,r),42034,A.o("LensSpecification",B.d,r),42035,A.o("LensMake",B.k,r),42036,A.o("LensModel",B.k,r),42037,A.o("LensSerialNumber",B.k,r),42240,A.o("Gamma",B.u,1),50341,A.o("PrintIM",B.d,r),59932,A.o("Padding",B.d,r),59933,A.o("OffsetSchema",B.d,r),65e3,A.o("OwnerName",B.k,r),65001,A.o("SerialNumber",B.k,r)],t.S,A.aT("hx"))})
s($,"Dq","um",()=>A.yq(1))
s($,"Dr","xA",()=>A.yQ(B.C.gJ($.um()),0,null))
s($,"CP","t4",()=>new A.iX().$0())
s($,"CQ","xd",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aT("z<e9>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.t4(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.xU((A.ux(k)<<24|k<<16|k<<8|A.ux(k)^k)>>>0,m))}j.push(A.uT(p))}return j})
s($,"Dw","xD",()=>A.ad("wingding|webding|dingbat|icons(?!ans|erif|lab|cript)|awesome|marlett",!0,!1,!1))
s($,"Dt","un",()=>A.ad("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$",!0,!1,!1))
s($,"CX","xi",()=>$.xj())
s($,"Dx","xE",()=>A.ad("[\\p{L}\\p{N}\\p{M}]",!0,!1,!0))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cN,ArrayBuffer:A.e2,ArrayBufferView:A.f8,DataView:A.f2,Float32Array:A.f3,Float64Array:A.f4,Int16Array:A.f5,Int32Array:A.f6,Int8Array:A.f7,Uint16Array:A.f9,Uint32Array:A.fa,Uint8ClampedArray:A.fb,CanvasPixelArray:A.fb,Uint8Array:A.df})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aP.$nativeSuperclassTag="ArrayBufferView"
A.fz.$nativeSuperclassTag="ArrayBufferView"
A.fA.$nativeSuperclassTag="ArrayBufferView"
A.cO.$nativeSuperclassTag="ArrayBufferView"
A.fB.$nativeSuperclassTag="ArrayBufferView"
A.fC.$nativeSuperclassTag="ArrayBufferView"
A.bn.$nativeSuperclassTag="ArrayBufferView"})()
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
Function.prototype.$1$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.rg
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()