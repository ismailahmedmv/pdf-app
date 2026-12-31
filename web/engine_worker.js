// Built by tool/build_engine_worker.dart. Source dc9f097a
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
if(a[b]!==s){A.Ck(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.tI(b)
return new s(c,this)}:function(){if(s===null)s=A.tI(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.tI(a).prototype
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
tV(a,b,c,d){return{i:a,p:b,e:c,x:d}},
qF(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.tP==null){A.BO()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.va("Return interceptor for "+A.N(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.lk
if(o==null)o=$.lk=A.qE(n)
p=q[o]}if(p!=null)return p
p=A.BV(a)
if(p!=null)return p
if(typeof a=="function")return B.c8
s=Object.getPrototypeOf(a)
if(s==null)return B.bb
if(s===Object.prototype)return B.bb
if(typeof q=="function"){o=$.lk
if(o==null)o=$.lk=A.qE(n)
Object.defineProperty(q,o,{value:B.aA,enumerable:false,writable:true,configurable:true})
return B.aA}return B.aA},
ut(a,b){if(a<0||a>4294967295)throw A.f(A.am(a,0,4294967295,"length",null))
return J.y_(new Array(a),b)},
jn(a,b){if(a<0)throw A.f(A.b2("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("y<0>"))},
jm(a,b){if(a<0)throw A.f(A.b2("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("y<0>"))},
y_(a,b){var s=A.b(a,b.i("y<0>"))
s.$flags=1
return s},
y0(a,b){var s=t.bP
return J.ub(s.a(a),s.a(b))},
uu(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
y1(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.uu(r))break;++b}return b},
y2(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.uu(q))break}return b},
cZ(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dZ.prototype
return J.eY.prototype}if(typeof a=="string")return J.cH.prototype
if(a==null)return J.eX.prototype
if(typeof a=="boolean")return J.hN.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cb.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qF(a)},
u(a){if(typeof a=="string")return J.cH.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cb.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qF(a)},
a7(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cb.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qF(a)},
BH(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dZ.prototype
return J.eY.prototype}if(a==null)return a
if(!(a instanceof A.p))return J.ck.prototype
return a},
tN(a){if(typeof a=="number")return J.d9.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.ck.prototype
return a},
BI(a){if(typeof a=="number")return J.d9.prototype
if(typeof a=="string")return J.cH.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.ck.prototype
return a},
BJ(a){if(typeof a=="string")return J.cH.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.ck.prototype
return a},
cx(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.cb.prototype
if(typeof a=="symbol")return J.e0.prototype
if(typeof a=="bigint")return J.e_.prototype
return a}if(a instanceof A.p)return a
return J.qF(a)},
G(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cZ(a).U(a,b)},
eq(a){if(typeof a=="number")return-a
return J.BH(a).h2(a)},
Y(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.BT(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.u(a).h(a,b)},
d1(a,b,c){return J.a7(a).m(a,b,c)},
b1(a,b){return J.a7(a).p(a,b)},
xp(a,b){return J.a7(a).C(a,b)},
rS(a,b){return J.BJ(a).cA(a,b)},
bs(a,b){return J.a7(a).O(a,b)},
iP(a){return J.cx(a).fj(a)},
u7(a,b,c){return J.cx(a).cC(a,b,c)},
xq(a){return J.cx(a).fl(a)},
xr(a,b,c){return J.cx(a).cD(a,b,c)},
xs(a){return J.cx(a).fm(a)},
xt(a,b,c){return J.cx(a).fn(a,b,c)},
u8(a){return J.cx(a).fo(a)},
rT(a,b,c){return J.cx(a).cE(a,b,c)},
bD(a){return J.cx(a).fp(a)},
bE(a,b,c){return J.cx(a).cF(a,b,c)},
u9(a,b){return J.a7(a).cG(a,b)},
ua(a){return J.tN(a).aT(a)},
ub(a,b){return J.BI(a).ad(a,b)},
rU(a,b){return J.u(a).v(a,b)},
iQ(a,b){return J.a7(a).a1(a,b)},
hf(a,b){return J.a7(a).a5(a,b)},
xu(a,b,c){return J.a7(a).cH(a,b,c)},
uc(a){return J.tN(a).bw(a)},
rV(a,b,c,d){return J.a7(a).bG(a,b,c,d)},
ud(a,b){return J.a7(a).aa(a,b)},
xv(a){return J.u(a).gaU(a)},
d2(a){return J.a7(a).gJ(a)},
be(a){return J.cZ(a).gG(a)},
hg(a){return J.u(a).gL(a)},
hh(a){return J.u(a).gab(a)},
t(a){return J.a7(a).gq(a)},
rW(a){return J.a7(a).gI(a)},
a8(a){return J.u(a).gk(a)},
xw(a){return J.a7(a).gfS(a)},
xx(a){return J.cZ(a).gap(a)},
xy(a,b,c){return J.a7(a).cl(a,b,c)},
iR(a,b,c){return J.a7(a).aM(a,b,c)},
xz(a,b){return J.a7(a).W(a,b)},
xA(a,b){return J.u(a).sk(a,b)},
xB(a,b,c,d,e){return J.a7(a).ai(a,b,c,d,e)},
dP(a,b){return J.a7(a).au(a,b)},
ue(a,b){return J.a7(a).a8(a,b)},
xC(a,b,c){return J.a7(a).ah(a,b,c)},
xD(a,b){return J.a7(a).cX(a,b)},
rX(a){return J.tN(a).A(a)},
cy(a){return J.cZ(a).B(a)},
rY(a,b){return J.a7(a).bl(a,b)},
hL:function hL(){},
hN:function hN(){},
eX:function eX(){},
eZ:function eZ(){},
cJ:function cJ(){},
i_:function i_(){},
ck:function ck(){},
cb:function cb(){},
e_:function e_(){},
e0:function e0(){},
y:function y(a){this.$ti=a},
hM:function hM(){},
jo:function jo(a){this.$ti=a},
d4:function d4(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
d9:function d9(){},
dZ:function dZ(){},
eY:function eY(){},
cH:function cH(){}},A={t5:function t5(){},
dT(a,b,c){if(t.U.b(a))return new A.fs(a,b.i("@<0>").M(c).i("fs<1,2>"))
return new A.d5(a,b.i("@<0>").M(c).i("d5<1,2>"))},
uw(a){return new A.cI("Field '"+a+"' has been assigned during initialization.")},
jr(a){return new A.cI("Field '"+a+"' has not been initialized.")},
y4(a){return new A.cI("Field '"+a+"' has already been initialized.")},
ch(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
jZ(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iG(a,b,c){return a},
tR(a){var s,r
for(s=$.bq.length,r=0;r<s;++r)if(a===$.bq[r])return!0
return!1},
aP(a,b,c,d){A.aE(b,"start")
if(c!=null){A.aE(c,"end")
if(b>c)A.q(A.am(b,0,c,"start",null))}return new A.cg(a,b,c,d.i("cg<0>"))},
jx(a,b,c,d){if(t.U.b(a))return new A.c4(a,b,c.i("@<0>").M(d).i("c4<1,2>"))
return new A.bH(a,b,c.i("@<0>").M(d).i("bH<1,2>"))},
tf(a,b,c){var s="takeCount"
A.dR(b,s,t.S)
A.aE(b,s)
if(t.U.b(a))return new A.eL(a,b,c.i("eL<0>"))
return new A.du(a,b,c.i("du<0>"))},
v6(a,b,c){var s="count"
if(t.U.b(a)){A.dR(b,s,t.S)
A.aE(b,s)
return new A.dX(a,b,c.i("dX<0>"))}A.dR(b,s,t.S)
A.aE(b,s)
return new A.cf(a,b,c.i("cf<0>"))},
a1(a,b,c){return new A.dW(a,b,c.i("dW<0>"))},
L(){return new A.dt("No element")},
xX(){return new A.dt("Too many elements")},
ur(){return new A.dt("Too few elements")},
i6(a,b,c,d,e){if(c-b<=32)A.yv(a,b,c,d,e)
else A.yu(a,b,c,d,e)},
yv(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.u(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.al()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
yu(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a3(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a3(a4+a5,2),f=g-j,e=g+j,d=J.u(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.al()
if(a2>0){s=a1
a1=a0
a0=s}d.m(a3,i,c)
d.m(a3,g,a)
d.m(a3,h,a1)
d.m(a3,f,d.h(a3,a4))
d.m(a3,e,d.h(a3,a5))
r=a4+1
q=a5-1
p=J.G(a6.$2(b,a0),0)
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
A.i6(a3,a4,r-2,a6,a7)
A.i6(a3,q+2,a5,a6,a7)
if(p)return
if(r<i&&q>h){while(J.G(a6.$2(d.h(a3,r),b),0))++r
while(J.G(a6.$2(d.h(a3,q),a0),0))--q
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
break}}A.i6(a3,r,q,a6,a7)}else A.i6(a3,r,q,a6,a7)},
dx:function dx(a){this.a=0
this.b=a},
cR:function cR(a){this.a=0
this.b=a},
cl:function cl(){},
ev:function ev(a,b){this.a=a
this.$ti=b},
d5:function d5(a,b){this.a=a
this.$ti=b},
fs:function fs(a,b){this.a=a
this.$ti=b},
fr:function fr(){},
kV:function kV(a,b){this.a=a
this.b=b},
c2:function c2(a,b){this.a=a
this.$ti=b},
bS:function bS(a,b){this.a=a
this.$ti=b},
iZ:function iZ(a,b){this.a=a
this.b=b},
iY:function iY(a){this.a=a},
cI:function cI(a){this.a=a},
ax:function ax(a){this.a=a},
jU:function jU(){},
I:function I(){},
Z:function Z(){},
cg:function cg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
as:function as(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bH:function bH(a,b,c){this.a=a
this.b=b
this.$ti=c},
c4:function c4(a,b,c){this.a=a
this.b=b
this.$ti=c},
dc:function dc(a,b,c){var _=this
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
bM:function bM(a,b,c){this.a=a
this.b=b
this.$ti=c},
bi:function bi(a,b,c){this.a=a
this.b=b
this.$ti=c},
eP:function eP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
du:function du(a,b,c){this.a=a
this.b=b
this.$ti=c},
eL:function eL(a,b,c){this.a=a
this.b=b
this.$ti=c},
fn:function fn(a,b,c){this.a=a
this.b=b
this.$ti=c},
dv:function dv(a,b,c){this.a=a
this.b=b
this.$ti=c},
dw:function dw(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
cf:function cf(a,b,c){this.a=a
this.b=b
this.$ti=c},
dX:function dX(a,b,c){this.a=a
this.b=b
this.$ti=c},
fk:function fk(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a){this.$ti=a},
eM:function eM(a){this.$ti=a},
d8:function d8(a,b,c){this.a=a
this.b=b
this.$ti=c},
dW:function dW(a,b,c){this.a=a
this.b=b
this.$ti=c},
z:function z(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aj:function aj(){},
bL:function bL(){},
ea:function ea(){},
b5:function b5(a,b){this.a=a
this.$ti=b},
h4:function h4(){},
t2(){throw A.f(A.aK("Cannot modify unmodifiable Map"))},
xO(){throw A.f(A.aK("Cannot modify constant Set"))},
wV(a){var s=A.wU(a)
if(s!=null)return s
return"minified:"+a},
BT(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
N(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cy(a)
return s},
fe(a){var s,r=$.uR
if(r==null)r=$.uR=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
e8(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.f(A.am(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
ff(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.cg(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
i1(a){var s,r,q,p
if(a instanceof A.p)return A.b7(A.ae(a),null)
s=J.cZ(a)
if(s===B.c7||s===B.c9||t.cx.b(a)){r=B.aC(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.b7(A.ae(a),null)},
uY(a){var s,r,q
if(a==null||typeof a=="number"||A.oc(a))return J.cy(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.b3)return a.B(0)
if(a instanceof A.a6)return a.fb(!0)
s=$.xl()
for(r=0;r<1;++r){q=s[r].jF(a)
if(q!=null)return q}return"Instance of '"+A.i1(a)+"'"},
yj(){return Date.now()},
yl(){var s,r
if($.jN!==0)return
$.jN=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.jN=1e6
$.tc=new A.jM(r)},
uQ(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
ym(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.A)(a),++r){q=a[r]
if(!A.dI(q))throw A.f(A.cY(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.D(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.f(A.cY(q))}return A.uQ(p)},
uZ(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dI(q))throw A.f(A.cY(q))
if(q<0)throw A.f(A.cY(q))
if(q>65535)return A.ym(a)}return A.uQ(a)},
yn(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
bX(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.D(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.am(a,0,1114111,null,null))},
v0(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.ag(h,1000)
g+=B.b.a3(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
bo(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
i0(a){return a.c?A.bo(a).getUTCFullYear()+0:A.bo(a).getFullYear()+0},
uW(a){return a.c?A.bo(a).getUTCMonth()+1:A.bo(a).getMonth()+1},
uS(a){return a.c?A.bo(a).getUTCDate()+0:A.bo(a).getDate()+0},
uT(a){return a.c?A.bo(a).getUTCHours()+0:A.bo(a).getHours()+0},
uV(a){return a.c?A.bo(a).getUTCMinutes()+0:A.bo(a).getMinutes()+0},
uX(a){return a.c?A.bo(a).getUTCSeconds()+0:A.bo(a).getSeconds()+0},
uU(a){return a.c?A.bo(a).getUTCMilliseconds()+0:A.bo(a).getMilliseconds()+0},
yk(a){var s=a.$thrownJsError
if(s==null)return null
return A.dK(s)},
v_(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.at(a,s)
a.$thrownJsError=s
s.stack=b.B(0)}},
C(a){throw A.f(A.cY(a))},
a(a,b){if(a==null)J.a8(a)
throw A.f(A.iH(a,b))},
iH(a,b){var s,r="index"
if(!A.dI(b))return new A.bF(!0,b,r,null)
s=A.m(J.a8(a))
if(b<0||b>=s)return A.hH(b,s,a,null,r)
return A.jR(b,r)},
Bx(a,b,c){if(a>c)return A.am(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.am(b,a,c,"end",null)
return new A.bF(!0,b,"end",null)},
cY(a){return new A.bF(!0,a,null,null)},
aQ(a){return a},
f(a){return A.at(a,new Error())},
at(a,b){var s
if(a==null)a=new A.ci()
b.dartException=a
s=A.Cl
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
Cl(){return J.cy(this.dartException)},
q(a,b){throw A.at(a,b==null?new Error():b)},
k(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.q(A.zE(a,b,c),s)},
zE(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.fo("'"+s+"': Cannot "+o+" "+l+k+n)},
A(a){throw A.f(A.ab(a))},
cj(a){var s,r,q,p,o,n
a=A.tX(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kg(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kh(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
v9(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
t6(a,b){var s=b==null,r=s?null:b.method
return new A.hP(a,r,s?null:b.receiver)},
aC(a){var s
if(a==null)return new A.jA(a)
if(a instanceof A.eO){s=a.a
return A.d0(a,s==null?A.h5(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.d0(a,a.dartException)
return A.Ba(a)},
d0(a,b){if(t.V.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
Ba(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.D(r,16)&8191)===10)switch(q){case 438:return A.d0(a,A.t6(A.N(s)+" (Error "+q+")",null))
case 445:case 5007:A.N(s)
return A.d0(a,new A.fc())}}if(a instanceof TypeError){p=$.x3()
o=$.x4()
n=$.x5()
m=$.x6()
l=$.x9()
k=$.xa()
j=$.x8()
$.x7()
i=$.xc()
h=$.xb()
g=p.b5(s)
if(g!=null)return A.d0(a,A.t6(A.ap(s),g))
else{g=o.b5(s)
if(g!=null){g.method="call"
return A.d0(a,A.t6(A.ap(s),g))}else if(n.b5(s)!=null||m.b5(s)!=null||l.b5(s)!=null||k.b5(s)!=null||j.b5(s)!=null||m.b5(s)!=null||i.b5(s)!=null||h.b5(s)!=null){A.ap(s)
return A.d0(a,new A.fc())}}return A.d0(a,new A.ia(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fl()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.d0(a,new A.bF(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fl()
return a},
dK(a){var s
if(a instanceof A.eO)return a.b
if(a==null)return new A.fZ(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fZ(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
he(a){if(a==null)return J.be(a)
if(typeof a=="object")return A.fe(a)
return J.be(a)},
Br(a){if(typeof a=="number")return B.c.gG(a)
if(a instanceof A.ix)return A.fe(a)
if(a instanceof A.a6)return a.gG(a)
return A.he(a)},
wq(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
BD(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
A6(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.kZ("Unsupported number of arguments for wrapped closure"))},
en(a,b){var s=a.$identity
if(!!s)return s
s=A.Bs(a,b)
a.$identity=s
return s},
Bs(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.A6)},
xM(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.i7().constructor.prototype):Object.create(new A.dS(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.uk(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.xI(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.uk(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
xI(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.xF)}throw A.f("Error in functionType of tearoff")},
xJ(a,b,c,d){var s=A.uj
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
uk(a,b,c,d){if(c)return A.xL(a,b,d)
return A.xJ(b.length,d,a,b)},
xK(a,b,c,d){var s=A.uj,r=A.xG
switch(b?-1:a){case 0:throw A.f(new A.i3("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
xL(a,b,c){var s,r
if($.uh==null)$.uh=A.ug("interceptor")
if($.ui==null)$.ui=A.ug("receiver")
s=b.length
r=A.xK(s,c,a,b)
return r},
tI(a){return A.xM(a)},
xF(a,b){return A.h2(v.typeUniverse,A.ae(a.a),b)},
uj(a){return a.a},
xG(a){return a.b},
ug(a){var s,r,q,p=new A.dS("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.b2("Field name "+a+" not found.",null))},
qE(a){return v.getIsolateTag(a)},
D9(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
BV(a){var s,r,q,p,o,n=A.ap($.wt.$1(a)),m=$.q3[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.qR[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.ej($.wh.$2(a,n))
if(q!=null){m=$.q3[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.qR[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.r5(s)
$.q3[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.qR[n]=s
return s}if(p==="-"){o=A.r5(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.wN(a,s)
if(p==="*")throw A.f(A.va(n))
if(v.leafTags[n]===true){o=A.r5(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.wN(a,s)},
wN(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.tV(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
r5(a){return J.tV(a,!1,null,!!a.$ibl)},
BW(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.r5(s)
else return J.tV(s,c,null,null)},
BO(){if(!0===$.tP)return
$.tP=!0
A.BP()},
BP(){var s,r,q,p,o,n,m,l
$.q3=Object.create(null)
$.qR=Object.create(null)
A.BN()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.wR.$1(o)
if(n!=null){m=A.BW(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
BN(){var s,r,q,p,o,n,m=B.bn()
m=A.em(B.bo,A.em(B.bp,A.em(B.aD,A.em(B.aD,A.em(B.bq,A.em(B.br,A.em(B.bs(B.aC),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.wt=new A.qJ(p)
$.wh=new A.qK(o)
$.wR=new A.qL(n)},
em(a,b){return a(b)||b},
yX(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.G(r,b[s]))return!1}return!0},
Bu(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
uv(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.jb("Illegal RegExp pattern ("+String(o)+")",a,null))},
Cc(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.da){s=B.h.aA(a,c)
return b.b.test(s)}else return!J.rS(b,B.h.aA(a,c)).gL(0)},
tL(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
Cg(a,b,c,d){var s=b.eD(a,d)
if(s==null)return a
return A.Ci(a,s.b.index,s.gbM(),c)},
tX(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bd(a,b,c){var s
if(typeof b=="string")return A.Cf(a,b,c)
if(b instanceof A.da){s=b.geQ()
s.lastIndex=0
return a.replace(s,A.tL(c))}return A.Ce(a,b,c)},
Ce(a,b,c){var s,r,q,p
for(s=J.rS(b,a),s=s.gq(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gd3())+c
r=p.gbM()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
Cf(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.tX(b),"g"),A.tL(c))},
AA(a){var s=a.h(0,0)
s.toString
return s},
w9(a){return a},
Cd(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.Aq()
for(s=b.cA(0,a),s=new A.eb(s.a,s.b,s.c),r=t.lu,q=0,p="";s.l();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.N(A.w9(B.h.b9(a,q,m)))+A.N(c.$1(o))
q=m+n[0].length}s=p+A.N(A.w9(B.h.aA(a,q)))
return s.charCodeAt(0)==0?s:s},
Ch(a,b,c,d){return d===0?a.replace(b.b,A.tL(c)):A.Cg(a,b,c,d)},
Ci(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
v:function v(a,b){this.a=a
this.b=b},
fC:function fC(a,b){this.a=a
this.b=b},
fD:function fD(a,b){this.a=a
this.b=b},
cT:function cT(a,b){this.a=a
this.b=b},
cp:function cp(a,b){this.a=a
this.b=b},
fE:function fE(a,b){this.a=a
this.b=b},
fF:function fF(a,b){this.a=a
this.b=b},
fG:function fG(a,b){this.a=a
this.b=b},
dC:function dC(a,b){this.a=a
this.b=b},
eg:function eg(a,b){this.a=a
this.b=b},
fH:function fH(a,b){this.a=a
this.b=b},
dD:function dD(a,b,c){this.a=a
this.b=b
this.c=c},
fI:function fI(a,b,c){this.a=a
this.b=b
this.c=c},
dE:function dE(a,b,c){this.a=a
this.b=b
this.c=c},
eh:function eh(a,b,c){this.a=a
this.b=b
this.c=c},
fJ:function fJ(a,b,c){this.a=a
this.b=b
this.c=c},
cq:function cq(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a,b,c){this.a=a
this.b=b
this.c=c},
dG:function dG(a,b,c){this.a=a
this.b=b
this.c=c},
fK:function fK(a,b,c){this.a=a
this.b=b
this.c=c},
fL:function fL(a,b,c){this.a=a
this.b=b
this.c=c},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
fN:function fN(a){this.a=a},
fO:function fO(a){this.a=a},
fP:function fP(a){this.a=a},
fQ:function fQ(a){this.a=a},
fR:function fR(a){this.a=a},
fS:function fS(a){this.a=a},
fT:function fT(a){this.a=a},
fU:function fU(a){this.a=a},
fV:function fV(a){this.a=a},
dU:function dU(){},
j4:function j4(a,b,c){this.a=a
this.b=b
this.c=c},
ay:function ay(a,b,c){this.a=a
this.b=b
this.$ti=c},
dA:function dA(a,b){this.a=a
this.$ti=b},
cm:function cm(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bU:function bU(a,b){this.a=a
this.$ti=b},
dV:function dV(){},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
bj:function bj(a,b){this.a=a
this.$ti=b},
hK:function hK(){},
ca:function ca(a,b){this.a=a
this.$ti=b},
jM:function jM(a){this.a=a},
fi:function fi(){},
kg:function kg(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fc:function fc(){},
hP:function hP(a,b,c){this.a=a
this.b=b
this.c=c},
ia:function ia(a){this.a=a},
jA:function jA(a){this.a=a},
eO:function eO(a,b){this.a=a
this.b=b},
fZ:function fZ(a){this.a=a
this.b=null},
b3:function b3(){},
hm:function hm(){},
hn:function hn(){},
i8:function i8(){},
i7:function i7(){},
dS:function dS(a,b){this.a=a
this.b=b},
i3:function i3(a){this.a=a},
bv:function bv(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jq:function jq(a){this.a=a},
jt:function jt(a,b){var _=this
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
aI:function aI(a,b){this.a=a
this.$ti=b},
aD:function aD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aH:function aH(a,b){this.a=a
this.$ti=b},
f_:function f_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
db:function db(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
qJ:function qJ(a){this.a=a},
qK:function qK(a){this.a=a},
qL:function qL(a){this.a=a},
a6:function a6(){},
b_:function b_(){},
b0:function b0(){},
bb:function bb(){},
da:function da(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fx:function fx(a){this.b=a},
id:function id(a,b,c){this.a=a
this.b=b
this.c=c},
eb:function eb(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fm:function fm(a,b){this.a=a
this.c=b},
it:function it(a,b,c){this.a=a
this.b=b
this.c=c},
iu:function iu(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
Ck(a){throw A.at(A.uw(a),new Error())},
i(){throw A.at(A.jr(""),new Error())},
dN(){throw A.at(A.y4(""),new Error())},
au(){throw A.at(A.uw(""),new Error())},
th(){var s=new A.kW()
return s.b=s},
kW:function kW(){this.b=null},
zz(a){return a},
bO(a,b,c){},
P(a){var s,r,q
if(t.iy.b(a))return a
s=J.u(a)
r=A.bV(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.a.m(r,q,s.h(a,q))
return r},
y9(a,b,c){A.bO(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
ya(a){return new Float32Array(a)},
yb(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,4)
return new Float32Array(a,b,c)},
yc(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,8)
return new Float64Array(a,b,c)},
hU(a){return new Uint16Array(A.P(a))},
yd(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
uB(a){return new Uint32Array(A.P(a))},
ye(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
yf(a){return new Uint8Array(a)},
fb(a){return new Uint8Array(A.P(a))},
uC(a,b,c){A.bO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cs(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.iH(b,a))},
c1(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.Bx(a,b,c))
if(b==null)return c
return b},
cK:function cK(){},
e2:function e2(){},
f7:function f7(){},
iA:function iA(a){this.a=a},
f1:function f1(){},
aO:function aO(){},
cL:function cL(){},
bm:function bm(){},
f2:function f2(){},
f3:function f3(){},
f4:function f4(){},
f5:function f5(){},
f6:function f6(){},
f8:function f8(){},
f9:function f9(){},
fa:function fa(){},
dd:function dd(){},
fy:function fy(){},
fz:function fz(){},
fA:function fA(){},
fB:function fB(){},
td(a,b){var s=b.c
return s==null?b.c=A.h0(a,"d6",[b.x]):s},
v4(a){var s=a.w
if(s===6||s===7)return A.v4(a.x)
return s===11||s===12},
ys(a){return a.as},
d_(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aR(a){return A.m6(v.typeUniverse,a,!1)},
BS(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cX(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cX(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cX(a1,s,a3,a4)
if(r===s)return a2
return A.vr(a1,r,!0)
case 7:s=a2.x
r=A.cX(a1,s,a3,a4)
if(r===s)return a2
return A.vq(a1,r,!0)
case 8:q=a2.y
p=A.el(a1,q,a3,a4)
if(p===q)return a2
return A.h0(a1,a2.x,p)
case 9:o=a2.x
n=A.cX(a1,o,a3,a4)
m=a2.y
l=A.el(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.tp(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.el(a1,j,a3,a4)
if(i===j)return a2
return A.vs(a1,k,i)
case 11:h=a2.x
g=A.cX(a1,h,a3,a4)
f=a2.y
e=A.B5(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.vp(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.el(a1,d,a3,a4)
o=a2.x
n=A.cX(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.tq(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.hk("Attempted to substitute unexpected RTI kind "+a0))}},
el(a,b,c,d){var s,r,q,p,o=b.length,n=A.m8(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cX(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
B6(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.m8(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cX(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
B5(a,b,c,d){var s,r=b.a,q=A.el(a,r,c,d),p=b.b,o=A.el(a,p,c,d),n=b.c,m=A.B6(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.ij()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
pU(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.BL(s)
return a.$S()}return null},
BR(a,b){var s
if(A.v4(b))if(a instanceof A.b3){s=A.pU(a)
if(s!=null)return s}return A.ae(a)},
ae(a){if(a instanceof A.p)return A.h(a)
if(Array.isArray(a))return A.H(a)
return A.tw(J.cZ(a))},
H(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.tw(a)},
tw(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.A2(a,s)},
A2(a,b){var s=a instanceof A.b3?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.z8(v.typeUniverse,s.name)
b.$ccache=r
return r},
BL(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.m6(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
BK(a){return A.cw(A.h(a))},
tO(a){var s=A.pU(a)
return A.cw(s==null?A.ae(a):s)},
tE(a){var s
if(a instanceof A.a6)return A.BB(a.$r,a.ct())
s=a instanceof A.b3?A.pU(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.xx(a).a
if(Array.isArray(a))return A.H(a)
return A.ae(a)},
cw(a){var s=a.r
return s==null?a.r=new A.ix(a):s},
BB(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.h2(v.typeUniverse,A.tE(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.vu(v.typeUniverse,s,A.tE(q[r]))}return A.h2(v.typeUniverse,s,a)},
bR(a){return A.cw(A.m6(v.typeUniverse,a,!1))},
A1(a){var s=this
s.b=A.B0(s)
return s.b(a)},
B0(a){var s,r,q,p,o
if(a===t.K)return A.Af
if(A.dM(a))return A.Al
s=a.w
if(s===6)return A.zV
if(s===1)return A.vT
if(s===7)return A.Aa
r=A.AZ(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dM)){a.f="$i"+q
if(q==="j")return A.Ad
if(a===t.bp)return A.Ac
return A.Ak}}else if(s===10){p=A.Bu(a.x,a.y)
o=p==null?A.vT:p
return o==null?A.h5(o):o}return A.zT},
AZ(a){if(a.w===8){if(a===t.S)return A.dI
if(a===t.i||a===t.q)return A.Ae
if(a===t.N)return A.Aj
if(a===t.y)return A.oc}return null},
A0(a){var s=this,r=A.zS
if(A.dM(s))r=A.zj
else if(s===t.K)r=A.h5
else if(A.ep(s)){r=A.zU
if(s===t.I)r=A.zh
else if(s===t.jv)r=A.ej
else if(s===t.o9)r=A.vz
else if(s===t.n)r=A.iB
else if(s===t.jX)r=A.vA
else if(s===t.mU)r=A.zi}else if(s===t.S)r=A.m
else if(s===t.N)r=A.ap
else if(s===t.y)r=A.cV
else if(s===t.q)r=A.ao
else if(s===t.i)r=A.a3
else if(s===t.bp)r=A.cW
s.a=r
return s.a(a)},
zT(a){var s=this
if(a==null)return A.ep(s)
return A.wy(v.typeUniverse,A.BR(a,s),s)},
zV(a){if(a==null)return!0
return this.x.b(a)},
Ak(a){var s,r=this
if(a==null)return A.ep(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.cZ(a)[s]},
Ad(a){var s,r=this
if(a==null)return A.ep(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.cZ(a)[s]},
Ac(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
vR(a){if(typeof a=="object"){if(a instanceof A.p)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
zS(a){var s=this
if(a==null){if(A.ep(s))return a}else if(s.b(a))return a
throw A.at(A.vH(a,s),new Error())},
zU(a){var s=this
if(a==null||s.b(a))return a
throw A.at(A.vH(a,s),new Error())},
vH(a,b){return new A.ei("TypeError: "+A.ve(a,A.b7(b,null)))},
tH(a,b,c,d){if(A.wy(v.typeUniverse,a,b))return a
throw A.at(A.z0("The type argument '"+A.b7(a,null)+"' is not a subtype of the type variable bound '"+A.b7(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
ve(a,b){return A.j8(a)+": type '"+A.b7(A.tE(a),null)+"' is not a subtype of type '"+b+"'"},
z0(a){return new A.ei("TypeError: "+a)},
bB(a,b){return new A.ei("TypeError: "+A.ve(a,b))},
Aa(a){var s=this
return s.x.b(a)||A.td(v.typeUniverse,s).b(a)},
Af(a){return a!=null},
h5(a){if(a!=null)return a
throw A.at(A.bB(a,"Object"),new Error())},
Al(a){return!0},
zj(a){return a},
vT(a){return!1},
oc(a){return!0===a||!1===a},
cV(a){if(!0===a)return!0
if(!1===a)return!1
throw A.at(A.bB(a,"bool"),new Error())},
vz(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.at(A.bB(a,"bool?"),new Error())},
a3(a){if(typeof a=="number")return a
throw A.at(A.bB(a,"double"),new Error())},
vA(a){if(typeof a=="number")return a
if(a==null)return a
throw A.at(A.bB(a,"double?"),new Error())},
dI(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.at(A.bB(a,"int"),new Error())},
zh(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.at(A.bB(a,"int?"),new Error())},
Ae(a){return typeof a=="number"},
ao(a){if(typeof a=="number")return a
throw A.at(A.bB(a,"num"),new Error())},
iB(a){if(typeof a=="number")return a
if(a==null)return a
throw A.at(A.bB(a,"num?"),new Error())},
Aj(a){return typeof a=="string"},
ap(a){if(typeof a=="string")return a
throw A.at(A.bB(a,"String"),new Error())},
ej(a){if(typeof a=="string")return a
if(a==null)return a
throw A.at(A.bB(a,"String?"),new Error())},
cW(a){if(A.vR(a))return a
throw A.at(A.bB(a,"JSObject"),new Error())},
zi(a){if(a==null)return a
if(A.vR(a))return a
throw A.at(A.bB(a,"JSObject?"),new Error())},
w6(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.b7(a[q],b)
return s},
AN(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.w6(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.b7(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
vK(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(l===8){p=A.B9(a.x)
o=a.y
return o.length>0?p+("<"+A.w6(o,b)+">"):p}if(l===10)return A.AN(a,b)
if(l===11)return A.vK(a,b,null)
if(l===12)return A.vK(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
B9(a){var s=A.wU(a)
if(s!=null)return s
return"minified:"+a},
z9(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
z8(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.m6(a,b,!1)
else if(typeof m=="number"){s=m
r=A.h1(a,5,"#")
q=A.m8(s)
for(p=0;p<s;++p)q[p]=r
o=A.h0(a,b,q)
n[b]=o
return o}else return m},
z7(a,b){return A.vv(a.tR,b)},
z6(a,b){return A.vv(a.eT,b)},
m6(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.vt(a,null,b,!1)
r.set(b,s)
return s},
h2(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.vt(a,b,c,!0)
q.set(c,r)
return r},
vu(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.tp(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
vt(a,b,c,d){return A.yS(A.yM(a,b,c,d))},
cU(a,b){b.a=A.A0
b.b=A.A1
return b},
h1(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bJ(null,null)
s.w=b
s.as=c
r=A.cU(a,s)
a.eC.set(c,r)
return r},
vr(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.z4(a,b,r,c)
a.eC.set(r,s)
return s},
z4(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dM(b))if(!(b===t.P||b===t.E))if(s!==6)r=s===7&&A.ep(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bJ(null,null)
q.w=6
q.x=b
q.as=c
return A.cU(a,q)},
vq(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.z2(a,b,r,c)
a.eC.set(r,s)
return s},
z2(a,b,c,d){var s,r
if(d){s=b.w
if(A.dM(b)||b===t.K)return b
else if(s===1)return A.h0(a,"d6",[b])
else if(b===t.P||b===t.E)return t.gK}r=new A.bJ(null,null)
r.w=7
r.x=b
r.as=c
return A.cU(a,r)},
z5(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bJ(null,null)
s.w=13
s.x=b
s.as=q
r=A.cU(a,s)
a.eC.set(q,r)
return r},
h_(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
z1(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
h0(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.h_(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bJ(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cU(a,r)
a.eC.set(p,q)
return q},
tp(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.h_(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bJ(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cU(a,o)
a.eC.set(q,n)
return n},
vs(a,b,c){var s,r,q="+"+(b+"("+A.h_(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bJ(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cU(a,s)
a.eC.set(q,r)
return r},
vp(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.h_(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.h_(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.z1(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bJ(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cU(a,p)
a.eC.set(r,o)
return o},
tq(a,b,c,d){var s,r=b.as+("<"+A.h_(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.z3(a,b,c,r,d)
a.eC.set(r,s)
return s},
z3(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.m8(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cX(a,b,r,0)
m=A.el(a,c,r,0)
return A.tq(a,n,m,c!==m)}}l=new A.bJ(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cU(a,l)},
yM(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
yS(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.yO(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.vh(a,r,l,k,!1)
else if(q===46)r=A.vh(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dB(a.u,a.e,k.pop()))
break
case 94:k.push(A.z5(a.u,k.pop()))
break
case 35:k.push(A.h1(a.u,5,"#"))
break
case 64:k.push(A.h1(a.u,2,"@"))
break
case 126:k.push(A.h1(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.yQ(a,k)
break
case 38:A.yP(a,k)
break
case 63:p=a.u
k.push(A.vr(p,A.dB(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.vq(p,A.dB(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.yN(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.vi(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.yT(a.u,a.e,o)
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
return A.dB(a.u,a.e,m)},
yO(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
vh(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.z9(s,o.x)[p]
if(n==null)A.q('No "'+p+'" in "'+A.ys(o)+'"')
d.push(A.h2(s,o,n))}else d.push(p)
return m},
yQ(a,b){var s,r=a.u,q=A.vg(a,b),p=b.pop()
if(typeof p=="string")b.push(A.h0(r,p,q))
else{s=A.dB(r,a.e,p)
switch(s.w){case 11:b.push(A.tq(r,s,q,a.n))
break
default:b.push(A.tp(r,s,q))
break}}},
yN(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.vg(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dB(p,a.e,o)
q=new A.ij()
q.a=s
q.b=n
q.c=m
b.push(A.vp(p,r,q))
return
case-4:b.push(A.vs(p,b.pop(),s))
return
default:throw A.f(A.hk("Unexpected state under `()`: "+A.N(o)))}},
yP(a,b){var s=b.pop()
if(0===s){b.push(A.h1(a.u,1,"0&"))
return}if(1===s){b.push(A.h1(a.u,4,"1&"))
return}throw A.f(A.hk("Unexpected extended operation "+A.N(s)))},
vg(a,b){var s=b.splice(a.p)
A.vi(a.u,a.e,s)
a.p=b.pop()
return s},
dB(a,b,c){if(typeof c=="string")return A.h0(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.yR(a,b,c)}else return c},
vi(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dB(a,b,c[s])},
yT(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dB(a,b,c[s])},
yR(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.hk("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.hk("Bad index "+c+" for "+b.B(0)))},
wy(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.aF(a,b,null,c,null)
r.set(c,s)}return s},
aF(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dM(d))return!0
s=b.w
if(s===4)return!0
if(A.dM(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.aF(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.E){if(q===7)return A.aF(a,b,c,d.x,e)
return d===p||d===t.E||q===6}if(d===t.K){if(s===7)return A.aF(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.aF(a,b.x,c,d,e))return!1
return A.aF(a,A.td(a,b),c,d,e)}if(s===6)return A.aF(a,p,c,d,e)&&A.aF(a,b.x,c,d,e)
if(q===7){if(A.aF(a,b,c,d.x,e))return!0
return A.aF(a,b,c,A.td(a,d),e)}if(q===6)return A.aF(a,b,c,p,e)||A.aF(a,b,c,d.x,e)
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
if(!A.aF(a,j,c,i,e)||!A.aF(a,i,e,j,c))return!1}return A.vQ(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.vQ(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.Ab(a,b,c,d,e)}if(o&&q===10)return A.Ah(a,b,c,d,e)
return!1},
vQ(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.aF(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.aF(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.aF(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.aF(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.aF(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
Ab(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.h2(a,b,r[o])
return A.vy(a,p,null,c,d.y,e)}return A.vy(a,b.y,null,c,d.y,e)},
vy(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.aF(a,b[s],d,e[s],f))return!1
return!0},
Ah(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.aF(a,r[s],c,q[s],e))return!1
return!0},
ep(a){var s=a.w,r=!0
if(!(a===t.P||a===t.E))if(!A.dM(a))if(s!==6)r=s===7&&A.ep(a.x)
return r},
dM(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
vv(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
m8(a){return a>0?new Array(a):v.typeUniverse.sEA},
bJ:function bJ(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ij:function ij(){this.c=this.b=this.a=null},
ix:function ix(a){this.a=a},
ii:function ii(){},
ei:function ei(a){this.a=a},
yD(){var s,r,q
if(self.scheduleImmediate!=null)return A.Bk()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.en(new A.kS(s),1)).observe(r,{childList:true})
return new A.kR(s,r,q)}else if(self.setImmediate!=null)return A.Bl()
return A.Bm()},
yE(a){self.scheduleImmediate(A.en(new A.kT(t.M.a(a)),0))},
yF(a){self.setImmediate(A.en(new A.kU(t.M.a(a)),0))},
yG(a){A.v8(B.bx,t.M.a(a))},
v8(a,b){var s=B.b.a3(a.a,1000)
return A.z_(s<0?0:s,b)},
z_(a,b){var s=new A.m4()
s.hh(a,b)
return s},
Ax(a){return new A.ie(new A.aL($.aq,a.i("aL<0>")),a.i("ie<0>"))},
zn(a,b){a.$2(0,null)
b.b=!0
return b.a},
zk(a,b){A.zo(a,b)},
zm(a,b){b.dS(a)},
zl(a,b){b.dT(A.aC(a),A.dK(a))},
zo(a,b){var s,r,q=new A.mK(b),p=new A.mL(b)
if(a instanceof A.aL)a.fa(q,p,t.z)
else{s=t.z
if(a instanceof A.aL)a.fT(q,p,s)
else{r=new A.aL($.aq,t.j_)
r.a=8
r.c=a
r.fa(q,p,s)}}},
Bg(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.aq
return r.eY(r,t.m0.a(new A.pJ(s)),t.o,t.S,t.z)},
vo(a,b,c){return 0},
iX(a){var s
if(t.V.b(a)){s=a.gbX()
if(s!=null)return s}return B.a9},
A3(a,b){var s=$.aq
if(s===B.G)return null
s.hM(s,a,b)
return null},
A4(a,b){if($.aq!==B.G)A.A3(a,b)
if(b==null)if(t.V.b(a)){b=a.gbX()
if(b==null){A.v_(a,B.a9)
b=B.a9}}else b=B.a9
else if(t.V.b(a))A.v_(a,b)
return new A.bt(a,b)},
ti(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.j_;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.yw()
b.dd(new A.bt(new A.bF(!0,m,null,"Cannot complete a future with itself"),s))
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
o.c5(o,new A.l2(n,b))},
ed(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.A,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.ds(d,m.a,m.b)}return}q.a=b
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
h=$.aq
if(h!==i)$.aq=i
else h=null
d=d.c
if((d&15)===8)new A.l6(q,e,n).$0()
else if(o){if((d&1)!==0)new A.l5(q,j).$0()}else if((d&2)!==0)new A.l4(e,q).$0()
if(h!=null)$.aq=h
d=q.c
if(d instanceof A.aL){p=q.a.$ti
p=p.i("d6<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cz(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.ti(d,g,!0)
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
AP(a,b){var s=t.ng
if(s.b(a))return b.eY(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.f_(b,s.a(a),t.z,t.K)
throw A.f(A.d3(a,"onError",u.c))},
AB(){var s,r
for(s=$.ek;s!=null;s=$.ek){$.h8=null
r=s.b
$.ek=r
if(r==null)$.h7=null
s.a.$0()}},
B3(){$.tx=!0
try{A.AB()}finally{$.h8=null
$.tx=!1
if($.ek!=null)$.u_().$1(A.wi())}},
w8(a){var s=new A.ig(a),r=$.h7
if(r==null){$.ek=$.h7=s
if(!$.tx)$.u_().$1(A.wi())}else $.h7=r.b=s},
AW(a){var s,r,q,p=$.ek
if(p==null){A.w8(a)
$.h8=$.h7
return}s=new A.ig(a)
r=$.h8
if(r==null){s.b=p
$.ek=$.h8=s}else{q=r.b
s.b=q
$.h8=r.b=s
if(q==null)$.h7=s}},
CC(a,b){A.iG(a,"stream",t.K)
return new A.is(b.i("is<0>"))},
yz(a,b){var s=$.aq
if(s===B.G)return s.ez(s,a,t.M.a(b))
return s.ez(s,a,t.M.a(s.iH(b)))},
AT(a,b){A.AW(new A.oX(a,b))},
AU(a,b){if(B.G!==a)b=a.ft(b,t.o)
A.w8(b)},
kS:function kS(a){this.a=a},
kR:function kR(a,b,c){this.a=a
this.b=b
this.c=c},
kT:function kT(a){this.a=a},
kU:function kU(a){this.a=a},
m4:function m4(){this.b=null},
m5:function m5(a,b){this.a=a
this.b=b},
ie:function ie(a,b){this.a=a
this.b=!1
this.$ti=b},
mK:function mK(a){this.a=a},
mL:function mL(a){this.a=a},
pJ:function pJ(a){this.a=a},
cr:function cr(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
c0:function c0(a,b){this.a=a
this.$ti=b},
bt:function bt(a,b){this.a=a
this.b=b},
ih:function ih(){},
fq:function fq(a,b){this.a=a
this.$ti=b},
dy:function dy(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
aL:function aL(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
l_:function l_(a,b){this.a=a
this.b=b},
l3:function l3(a,b){this.a=a
this.b=b},
l2:function l2(a,b){this.a=a
this.b=b},
l1:function l1(a,b){this.a=a
this.b=b},
l0:function l0(a,b){this.a=a
this.b=b},
l6:function l6(a,b,c){this.a=a
this.b=b
this.c=c},
l7:function l7(a,b){this.a=a
this.b=b},
l8:function l8(a){this.a=a},
l5:function l5(a,b){this.a=a
this.b=b},
l4:function l4(a,b){this.a=a
this.b=b},
ig:function ig(a){this.a=a
this.b=null},
is:function is(a){this.$ti=a},
kB:function kB(){},
kD:function kD(a,b,c){this.a=a
this.b=b
this.c=c},
kC:function kC(a,b){this.a=a
this.b=b},
oX:function oX(a,b){this.a=a
this.b=b},
tj(a,b){var s=a[b]
return s===a?null:s},
tl(a,b,c){if(c==null)a[b]=a
else a[b]=c},
tk(){var s=Object.create(null)
A.tl(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
e1(a,b){return new A.bv(a.i("@<0>").M(b).i("bv<1,2>"))},
ah(a,b,c){return b.i("@<0>").M(c).i("t7<1,2>").a(A.wq(a,new A.bv(b.i("@<0>").M(c).i("bv<1,2>"))))},
x(a,b){return new A.bv(a.i("@<0>").M(b).i("bv<1,2>"))},
uy(a){return new A.bA(a.i("bA<0>"))},
a0(a){return new A.bA(a.i("bA<0>"))},
uz(a,b){return b.i("ux<0>").a(A.BD(a,new A.bA(b.i("bA<0>"))))},
tn(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aB(a,b,c){var s=new A.cn(a,b,c.i("cn<0>"))
s.c=a.e
return s},
us(a,b){var s=J.t(a.a)
if(new A.bM(s,a.b,a.$ti.i("bM<1>")).l())return s.gn()
return null},
jl(a,b){if(a.length===0)return null
return B.a.gI(a)},
xY(a,b,c){var s
A.aE(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
bG(a,b,c){var s=A.e1(b,c)
s.C(0,a)
return s},
f0(a,b){var s,r,q=A.uy(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.A)(a),++r)q.p(0,b.a(a[r]))
return q},
aX(a,b){var s=A.uy(b)
s.C(0,a)
return s},
y5(a,b){var s=t.bP
return J.ub(s.a(a),s.a(b))},
t8(a){var s,r
if(A.tR(a))return"{...}"
s=new A.b8("")
try{r={}
B.a.p($.bq,a)
s.a+="{"
r.a=!0
a.aa(0,new A.jw(r,s))
s.a+="}"}finally{if(0>=$.bq.length)return A.a($.bq,-1)
$.bq.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
y8(a,b,c){var s,r,q,p,o,n=b.a,m=new A.a_(n,n.r,n.e,b.$ti.i("a_<1>"))
n=A.H(c)
s=new J.d4(c,c.length,n.i("d4<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.f(A.b2("Iterables do not have same length.",null))},
ee:function ee(){},
lg:function lg(a){this.a=a},
lf:function lf(a){this.a=a},
ef:function ef(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
dz:function dz(a,b){this.a=a
this.$ti=b},
fu:function fu(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bA:function bA(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ik:function ik(a){this.a=a
this.c=this.b=null},
cn:function cn(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
F:function F(){},
S:function S(){},
ju:function ju(a){this.a=a},
jv:function jv(a){this.a=a},
jw:function jw(a,b){this.a=a
this.b=b},
fv:function fv(a,b){this.a=a
this.$ti=b},
fw:function fw(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
ce:function ce(){},
fX:function fX(){},
iz:function iz(){},
iy:function iy(){},
hl:function hl(){},
ew:function ew(){},
az:function az(){},
hs:function hs(){},
jd:function jd(){},
hy:function hy(){},
hQ:function hQ(){},
hS:function hS(){},
hR:function hR(a){this.a=a},
ic:function ic(){},
m7:function m7(a){this.b=0
this.c=a},
br(a,b){var s=A.e8(a,b)
if(s!=null)return s
throw A.f(A.jb(a,null,null))},
By(a){var s=A.ff(a)
if(s!=null)return s
throw A.f(A.jb("Invalid double",a,null))},
xT(a,b){a=A.at(a,new Error())
if(a==null)a=A.h5(a)
a.stack=b.B(0)
throw a},
bV(a,b,c,d){var s,r=c?J.jn(a,d):J.ut(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
y6(a,b,c){var s,r,q=A.b([],c.i("y<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.A)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
y7(a,b,c){var s
if(b)s=A.r(a,c)
else{s=A.r(a,c)
s.$flags=1
s=s}return s},
r(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("y<0>"))
s=A.b([],b.i("y<0>"))
for(r=J.t(a);r.l();)B.a.p(s,r.gn())
return s},
bK(a,b,c){var s,r,q,p,o
A.aE(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.f(A.am(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.uZ(b>0||c<o?p.slice(b,c):p)}if(t.hp.b(a))return A.yy(a,b,c)
if(r)a=J.xD(a,c)
if(b>0)a=J.dP(a,b)
s=A.r(a,t.S)
return A.uZ(s)},
yy(a,b,c){var s=a.length
if(b>=s)return""
return A.yn(a,b,c==null||c>s?s:c)},
ad(a,b,c,d){return new A.da(a,A.uv(a,!1,b,d,c,""))},
yr(a){return A.tX(A.ap(a))},
te(a,b,c){var s=J.t(b)
if(!s.l())return a
if(c.length===0){do a+=A.N(s.gn())
while(s.l())}else{a+=A.N(s.gn())
while(s.l())a=a+c+A.N(s.gn())}return a},
yw(){return A.dK(new Error())},
um(a,b){var s="microsecond"
if(b>999)throw A.f(A.am(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.f(A.am(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.f(A.d3(b,s,"Time including microseconds is outside valid range"))
return a},
xP(a,b,c,d,e,f){var s=A.v0(a,b,c,d,e,f,0,0,!1)
return new A.bg(s==null?new A.hr(a,b,c,d,e,f,0,0).$0():s,0,!1)},
xQ(a,b,c,d,e,f){var s=A.v0(a,b,c,d,e,f,0,0,!0)
return new A.bg(s==null?new A.hr(a,b,c,d,e,f,0,0).$0():s,0,!0)},
ul(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
xR(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
j5(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
c3(a){if(a>=10)return""+a
return"0"+a},
j8(a){if(typeof a=="number"||A.oc(a)||a==null)return J.cy(a)
if(typeof a=="string")return JSON.stringify(a)
return A.uY(a)},
xU(a,b){A.iG(a,"error",t.K)
A.iG(b,"stackTrace",t.l)
A.xT(a,b)},
hk(a){return new A.hj(a)},
b2(a,b){return new A.bF(!1,null,b,a)},
d3(a,b,c){return new A.bF(!0,a,b,c)},
dR(a,b,c){return a},
yp(a){var s=null
return new A.cd(s,s,!1,s,s,a)},
jR(a,b){return new A.cd(null,null,!0,a,b,"Value not in range")},
am(a,b,c,d,e){return new A.cd(b,c,!0,a,d,"Invalid value")},
v3(a,b,c,d){if(a<b||a>c)throw A.f(A.am(a,b,c,d,null))
return a},
bx(a,b,c){if(0>a||a>c)throw A.f(A.am(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.am(b,a,c,"end",null))
return b}return c},
aE(a,b){if(a<0)throw A.f(A.am(a,0,null,b,null))
return a},
hH(a,b,c,d,e){return new A.hG(b,!0,a,e,"Index out of range")},
aK(a){return new A.fo(a)},
va(a){return new A.i9(a)},
M(a){return new A.dt(a)},
ab(a){return new A.hp(a)},
jb(a,b,c){return new A.c7(a,b,c)},
cG(a,b){if(a<=0)return new A.c5(b.i("c5<0>"))
if(!b.i("0(c)").b(A.wk()))throw A.f(A.b2("Generator must be supplied or element type must allow integers","generator"))
return new A.ft(a,A.wk(),b.i("ft<0>"))},
xZ(a,b,c){var s,r
if(A.tR(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bq,a)
try{A.Am(a,s)}finally{if(0>=$.bq.length)return A.a($.bq,-1)
$.bq.pop()}r=A.te(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
t4(a,b,c){var s,r
if(A.tR(a))return b+"..."+c
s=new A.b8(b)
B.a.p($.bq,a)
try{r=s
r.a=A.te(r.a,a,", ")}finally{if(0>=$.bq.length)return A.a($.bq,-1)
$.bq.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
yH(a){return A.m(a)},
Am(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.N(l.gn())
B.a.p(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.a.p(b,A.N(p))
return}r=A.N(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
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
uA(a,b,c,d,e){return new A.bS(a,b.i("@<0>").M(c).M(d).M(e).i("bS<1,2,3,4>"))},
hV(a,b,c,d){var s
if(B.A===c){s=J.be(a)
b=J.be(b)
return A.jZ(A.ch(A.ch($.iO(),s),b))}if(B.A===d){s=J.be(a)
b=J.be(b)
c=J.be(c)
return A.jZ(A.ch(A.ch(A.ch($.iO(),s),b),c))}s=J.be(a)
b=J.be(b)
c=J.be(c)
d=J.be(d)
d=A.jZ(A.ch(A.ch(A.ch(A.ch($.iO(),s),b),c),d))
return d},
J(a){var s,r,q=$.iO()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.A)(a),++r)q=A.ch(q,J.be(a[r]))
return A.jZ(q)},
vC(a,b){return 65536+((a&1023)<<10)+(b&1023)},
hr:function hr(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
bg:function bg(a,b,c){this.a=a
this.b=b
this.c=c},
cB:function cB(a){this.a=a},
kY:function kY(){},
ag:function ag(){},
hj:function hj(a){this.a=a},
ci:function ci(){},
bF:function bF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cd:function cd(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hG:function hG(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fo:function fo(a){this.a=a},
i9:function i9(a){this.a=a},
dt:function dt(a){this.a=a},
hp:function hp(a){this.a=a},
hW:function hW(){},
fl:function fl(){},
kZ:function kZ(a){this.a=a},
c7:function c7(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
ft:function ft(a,b,c){this.a=a
this.b=b
this.$ti=c},
a4:function a4(a,b,c){this.a=a
this.b=b
this.$ti=c},
aA:function aA(){},
p:function p(){},
iv:function iv(){},
jY:function jY(){this.b=this.a=0},
cP:function cP(a){this.a=a},
fh:function fh(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
b8:function b8(a){this.a=a},
jz:function jz(a){this.a=a},
zr(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
zs(a,b,c,d,e){t.Z.a(a)
A.m(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
zt(a,b,c,d,e,f){t.Z.a(a)
A.m(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
w1(a){return a==null||A.oc(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
tS(a){if(A.w1(a))return a
return new A.r1(new A.ef(t.mp)).$1(a)},
wQ(a,b){var s=new A.aL($.aq,b.i("aL<0>")),r=new A.fq(s,b.i("fq<0>"))
a.then(A.en(new A.re(r,b),1),A.en(new A.rf(r),1))
return s},
w0(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
wm(a){if(A.w0(a))return a
return new A.q2(new A.ef(t.mp)).$1(a)},
r1:function r1(a){this.a=a},
re:function re(a,b){this.a=a
this.b=b},
rf:function rf(a){this.a=a},
q2:function q2(a){this.a=a},
wF(a,b,c){A.tH(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
wE(a,b,c){A.tH(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
lj:function lj(a){this.a=a},
xH(a,b,c){return J.u7(a,b,c)},
a2(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bx(b,c,B.b.d8(a.byteLength,s))
return J.bE(B.e.gH(a),a.byteOffset+b*s,(c-b)*s)},
yA(a,b,c){return J.rT(a,b,c)},
ht:function ht(){},
t3(a,b){var s=new A.je()
s.ha(a,b)
return s},
je:function je(){this.a=$
this.b=0
this.c=2147483647},
ky:function ky(){},
Cp(a){return B.es},
mp:function mp(a){this.a=a},
mq:function mq(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kA:function kA(){},
mr:function mr(a){this.a=a},
xS(a,b,c,d,e,f){var s=A.tm(),r=A.tm(),q=A.tm(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.j6(a,e,s,r,q,p,o,n)
s.i_(d,b,c,f)
s.hH(B.a6)
return s},
un(a,b,c,d){var s,r=b*2,q=a.length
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
tm(){return new A.li()},
yJ(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.yK(n,m)
a.$flags&2&&A.k(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
yK(a,b){var s,r=0
do{s=A.bc(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.bc(r,1)},
vf(a){var s,r
if(a<256){s=$.u0()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.u0()
r=256+A.bc(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
to(a,b,c,d,e){return new A.m3(a,b,c,d,e)},
bc(a,b){if(a>=0)return B.b.bW(a,b)
else return B.b.bW(a,b)+B.b.bE(2,(~b>>>0)+65536&65535)},
ec:function ec(a,b){this.a=a
this.b=b},
j6:function j6(a,b,c,d,e,f,g,h){var _=this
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
_.aL=_.aK=_.ca=_.cJ=_.bN=_.b3=_.cI=_.y2=_.y1=_.xr=$},
bz:function bz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
li:function li(){this.c=this.b=this.a=$},
m3:function m3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jg:function jg(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
kx:function kx(){},
kz:function kz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
Bw(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.f(A.d3(b,"maxOutputSize","is negative"))
s=new A.hT(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.f(A.t_(p+b+" bytes allowed"))
throw q}if(s.e)throw A.f(A.t_(p+b+" bytes allowed"))
return r},
hT:function hT(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
iW(a){return new A.dQ(a,null,null)},
t_(a){return new A.es(a,null,null)},
dQ:function dQ(a,b,c){this.a=a
this.b=b
this.c=c},
hi:function hi(){},
es:function es(a,b,c){this.a=a
this.b=b
this.c=c},
eu:function eu(a,b){this.a=a
this.b=b},
BM(a,b,c,d){var s,r,q,p=!1,o=new A.kX($.tr)
$.tr=o
try{if(d.$0())return!0
if(p){r=A.iW("Invalid "+a+" data")
throw A.f(r)}return!1}catch(q){s=A.aC(q)
r=s
if(!(r instanceof A.dQ||r instanceof A.hi||r instanceof A.c7||t.b0.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.es
if(r)throw q
if(s instanceof A.hi)return!1
if(s instanceof A.dQ){if(p)throw q
return!1}if(p){r=A.iW("Invalid "+a+" data: "+A.N(s))
throw A.f(r)}return!1}finally{$.tr=o.a}},
kX:function kX(a){this.a=a},
jh(a,b,c,d){var s,r,q,p,o=new A.hI(b)
if(d==null)d=0
A.aE(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.P(a))
p=J.bE(B.e.gH(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
hI:function hI(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hJ:function hJ(){},
jF(a,b){var s=b==null?32768:b
return new A.cN(new Uint8Array(s),a)},
cN:function cN(a,b){this.b=0
this.c=a
this.a=b},
de:function de(){},
zX(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bK(l,0,null)},
bh:function bh(a){this.a=a},
eK:function eK(){this.a=null},
d7:function d7(){},
hx:function hx(){},
il:function il(){},
io:function io(){},
im:function im(a,b,c,d,e,f,g,h){var _=this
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
ip:function ip(){},
iq:function iq(){},
ir:function ir(){},
i4:function i4(a,b,c,d,e,f,g,h,i){var _=this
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
i5:function i5(a,b,c,d,e,f,g,h,i){var _=this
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
bT:function bT(a,b){this.a=a
this.b=b},
ex:function ex(a){this.a=a},
ey:function ey(a){this.a=a},
ez:function ez(a){this.a=a},
eA:function eA(a){this.a=a},
eB:function eB(a){this.a=a},
eC:function eC(a){this.a=a},
eD:function eD(a,b){this.a=a
this.b=b},
eE:function eE(a){this.a=a},
eF:function eF(a,b){this.a=a
this.b=b},
eG:function eG(a){this.a=a},
eH:function eH(a,b){this.a=a
this.b=b},
eI:function eI(a){this.a=a},
eJ:function eJ(a){this.a=a},
hq:function hq(a){this.a=a},
eo(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cI.h(0,c)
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
aV:function aV(a,b){this.a=a
this.b=b},
hu:function hu(a){this.b=null
this.a=a},
o(a,b,c){return new A.hv(a,b)},
hv:function hv(a,b){this.a=a
this.b=b},
c9:function c9(a){this.a=a},
cD:function cD(a,b){this.a=a
this.b=b},
up(a){var s=new Uint32Array(1)
s[0]=a
return new A.cE(s)},
cF:function cF(a,b){this.a=a
this.b=b},
dY:function dY(){},
cE:function cE(a){this.a=a},
j7:function j7(){},
y3(a,b){return a>0?a:a+B.b.a0(1,b)-1},
hO:function hO(a,b){this.a=a
this.b=b},
jp:function jp(a,b,c,d,e,f,g){var _=this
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
lh:function lh(a,b){this.a=a
this.b=b},
jc:function jc(a,b){this.a=a
this.b=b},
eR:function eR(){var _=this
_.e=_.c=_.a=null
_.x=$},
aW:function aW(){},
hz:function hz(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hA:function hA(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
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
eS:function eS(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eT:function eT(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eU:function eU(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
hF:function hF(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eV:function eV(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eW:function eW(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
uE(a){return new A.dg(-1,0,-a.c,a)},
dg:function dg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uF(a){return new A.dh(-1,0,-a.c,a)},
dh:function dh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uG(a){return new A.di(-1,0,-a.c,a)},
di:function di(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uH(a){return new A.dj(-1,0,-a.c,a)},
dj:function dj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uI(a){return new A.dk(-1,0,-a.c,a)},
dk:function dk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uJ(a){return new A.dl(-1,0,-a.c,a)},
dl:function dl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uK(a){return new A.dm(-1,0,0,-1,0,a)},
dm:function dm(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
uL(a){return new A.dn(-1,0,-a.c,a)},
dn:function dn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uM(a){return new A.dp(-1,0,0,-2,0,a)},
dp:function dp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
uN(a){return new A.dq(-1,0,-a.c,a)},
dq:function dq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uO(a){return new A.dr(-1,0,0,-(a.c<<2>>>0),a)},
dr:function dr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
uP(a){return new A.ds(-1,0,-a.c,a)},
ds:function ds(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
e7:function e7(){},
uq(a){return new A.jf(a)},
jf:function jf(a){this.a=a},
uD(a){return new A.jE(a,new Uint8Array(8192))},
jE:function jE(a,b){this.a=0
this.b=a
this.c=b},
T:function T(a,b){this.a=a
this.b=b},
cz(a,b){var s,r,q,p,o=a.length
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
iT(a,b,c){var s,r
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
rZ(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.f(A.d3(l,"key length",null))
s=new A.iS()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.cz(a,o*4)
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
uf(a){return(a<<1^B.b.D(a,7)*283)&255},
xE(a,b){return(B.b.bF(a,b)|B.b.a0(a,32-b))>>>0},
er:function er(a){this.a=a},
iV:function iV(a){this.a=a},
iS:function iS(){},
iU:function iU(){},
xN(a){var s=B.b.D(a,16),r=B.b.D(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.ar(s)<<16|B.c.ar(r*0.3)<<8|B.c.ar(q*0.3))>>>0},
j_(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aD((B.b.D(a,B.cf[s])&255)/255,3))
return B.a.ao(r," ")},
ho:function ho(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
j3:function j3(){},
j2:function j2(){},
j0:function j0(a){this.a=a},
j1:function j1(a){this.a=a},
C2(a,b){return A.ai(A.aw(a,b),new A.rh(a),t.fS)},
Bn(a,b,c,d,e){return A.ai(A.aw(a,b),new A.pN(c,e,d),t.p)},
w2(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.e8(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.dI(n)
if(m){o=n==null?A.m(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.dI(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.v(o,l==null?A.m(l):l)
break A}k=A.q(B.aa)}return k},
iF(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.G(r,0))return!1
try{d.$1(new A.bN(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(r)],s),t.n)}return!0},
AL(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cv
s=A.aS(a,b)
r=t.G
q=A.x(h,r)
p=A.x(h,h)
for(o=0;o<g;++o)A.iF(a,b,o,new A.oI(p,o,q,c,s))
for(n=q.$ti,m=new A.aH(q,n.i("aH<1,2>")).gq(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.uz([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.r(new A.aI(q,n.i("aI<2>")),r)
return h},
zw(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.th()
a.a_(b,new A.mT(r,a.a,s),t.P)
if(B.a.O(r.c,new A.mU())){r=s.b
if(r===s)A.q(new A.cI("Local '' has not been initialized."))
A.zH(a,b,r)}},
AQ(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.a0(m))
for(s=0;s<l;++s)A.iF(a,b,s,new A.oS(k,s))
r=A.aX(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].O(0,r.gaU(r)))r.p(0,s)}}while(r.a>q)
k=A.r(r,A.h(r).c)
B.a.a8(k,new A.oT())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.A)(k),++p){o=k[p]
A.iF(a,b,o,new A.oU())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.f(B.bE)}},
za(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.ap(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.A(A.ao(c4))
q=A.tA(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.t(a2.a(a1))
while(a1.l())a0.push(A.tA(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.t(a2.a(a0))
while(a0.l()){a3=A.tA(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.ao(c4)
a4=A.iB(c8.h(0,"changedAt"))
m=A.wf(a4==null?new A.bg(Date.now(),0,!1):new A.bg(A.um(B.c.A(a4),0),0,!1))
switch(s){case"note":c4=A.vO(q)
break
case"drawing":if(J.a8(o)!==0){c4=n
if(typeof c4!=="number")return c4.al()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.a8(p)!==0&&J.hf(p,A.Bq())
break}if(!c4)throw A.f(B.bO)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.au.ga6().iZ(0,new A.mw(s),new A.mx())],c4),a0)
if(J.G(l,0))throw A.f(B.x)
try{k=new A.bN(c5,c6,l)
if(J.G(s,"note")){a1=J.Y(q,0)
a2=J.Y(q,1)
a3=c7.bj(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.ho(new A.bI(a5,a6,a5,a6,0),new A.b8(""),B.bc)}else a7=new A.ho(c7,new A.b8(""),B.bc)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.iR(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.iS(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.A)(h),++a8){i=h[a8]
if(A.cc(c5,J.bD(B.B.gH(new Float32Array(A.P(A.wc(c7,i))))),new A.my(c5,l,i),a0)===0)A.q(B.x)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.m(l),0,0,A.a3(n)],c4),a0)===0)A.q(B.x)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.G(s,c3)){a1=J.G(s,"underline")?0.92:0.56
j.iQ(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.A)(a1),++a8){h=a1[a8]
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
if(typeof b1!=="number")return b1.N()
if(typeof b2!=="number")return A.C(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.N()
if(typeof b4!=="number")return A.C(b4)
b0.cT(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.N()
if(typeof b1!=="number")return A.C(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.N()
if(typeof b7!=="number")return A.C(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.N()
if(typeof b9!=="number")return A.C(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.N()
if(typeof c1!=="number")return A.C(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.cc(c5,J.bD(B.B.gH(new Float32Array(A.P(A.wc(c7,b))))),new A.mz(c5,l),a0)===0)A.q(B.x)}}h=r
if(typeof h!=="number")return h.bW()
h=B.c.D(h,16)
a1=r
if(typeof a1!=="number")return a1.bW()
a1=B.c.D(a1,8)
a2=r
if(typeof a2!=="number")return a2.jG()
if(c5.j("FPDFAnnot_SetColor",A.b([A.m(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.q(B.x)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.hZ(c5,A.b([a1,a2,a9,h],t.u),new A.mA(c5,l),a0)===0)A.q(B.x)
h=c8.h(0,"text")
h.toString
A.ap(h)
a1=A.ad("\\r\\n|\\n",!0,!1,!1)
h=A.bd(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ah(["Contents",h,"T",A.ap(a1),"CreationDate",m,"M",m],a2,a2)
J.ud(a,new A.mB(k))
if(!J.G(s,c3))if(A.ta(c5,A.N(j),new A.mC(c5,l),a0)===0)A.q(B.x)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.m(l)],c4),t.n)}},
tA(a){var s,r,q=A.b([],t.u)
a.toString
s=J.t(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.ao(r)
q.push(isFinite(r)?r:A.q(B.bN))}return q},
vO(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,2)>0&&s.h(a,3)>0},
wc(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.u(b),r=0;r<s.gk(b);r+=2){q=a.bj(s.h(b,r),s.h(b,r+1))
B.a.C(o,A.b([q.a,q.b],p))}return o},
zH(a,b,c){var s=t.S,r=A.x(s,s)
s=new A.nD(a,b,a.a)
s.$1(new A.nB(c,r))
A.h9(a,b,!1)
s.$1(new A.nC(r,c))},
wf(a){var s=B.h.b9(a.jE().jD(),0,19),r=A.ad("[-T:]",!0,!1,!1)
return"D:"+A.bd(s,r,"")+"+00'00'"},
w5(a){var s,r,q,p,o,n,m,l,k,j=A.ad("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?",!0,!1,!1).cL(a)
if(j==null)return null
s=new A.oH(j)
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
if(k)return A.xP(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.a2()
s=s.$2(10,0)
if(typeof s!=="number")return A.C(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.xQ(r,q,p,o,n-(k*60+s)*l,m).a},
rh:function rh(a){this.a=a},
rg:function rg(a,b){this.a=a
this.b=b},
pN:function pN(a,b,c){this.a=a
this.b=b
this.c=c},
pO:function pO(a,b){this.a=a
this.b=b},
pM:function pM(a){this.a=a},
cS:function cS(a,b,c){this.a=a
this.b=b
this.c=c},
bN:function bN(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
kE:function kE(a){this.a=a},
kQ:function kQ(a){this.a=a},
kP:function kP(a,b){this.a=a
this.b=b},
kK:function kK(a,b){this.a=a
this.b=b},
kJ:function kJ(a,b){this.a=a
this.b=b},
kH:function kH(a){this.a=a},
kG:function kG(a){this.a=a},
kI:function kI(a){this.a=a},
kF:function kF(a,b,c){this.a=a
this.b=b
this.c=c},
kM:function kM(a,b){this.a=a
this.b=b},
kN:function kN(a,b,c){this.a=a
this.b=b
this.c=c},
kL:function kL(a){this.a=a},
kO:function kO(a){this.a=a},
oI:function oI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mT:function mT(a,b,c){this.a=a
this.b=b
this.c=c},
mO:function mO(a,b){this.a=a
this.b=b},
mU:function mU(){},
oS:function oS(a,b){this.a=a
this.b=b},
oT:function oT(){},
oU:function oU(){},
mw:function mw(a){this.a=a},
mx:function mx(){},
my:function my(a,b,c){this.a=a
this.b=b
this.c=c},
mz:function mz(a,b){this.a=a
this.b=b},
mA:function mA(a,b){this.a=a
this.b=b},
mB:function mB(a){this.a=a},
mC:function mC(a,b){this.a=a
this.b=b},
nD:function nD(a,b,c){this.a=a
this.b=b
this.c=c},
nF:function nF(a,b){this.a=a
this.b=b},
nE:function nE(a,b){this.a=a
this.b=b},
nB:function nB(a,b){this.a=a
this.b=b},
nC:function nC(a,b){this.a=a
this.b=b},
oH:function oH(a){this.a=a},
BE(a){var s,r,q,p,o,n,m=new A.jY()
$.tZ()
s=$.tc.$0()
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
A9(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.iI(a,"xref",s)))q=116===r&&A.iI(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.iI(a,"endobj",s))return!0}return!1},
zW(a){var s,r,q,p=new A.o1(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
o1:function o1(a){this.a=a},
Bj(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.f(B.bZ)
s=A.vm(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.A)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.Y(s,q)
h=A.m(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.q(A.eN("There is no page "+(h+1)+"."))
n=i
m=d&&J.G(q,0)
if(!m){h=n
h=A.iC(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.f(B.aN)}r=d?A.AM(s,c):A.tt(s,c)
return r}finally{s.br()}},
Bt(a,b){var s,r,q,p,o,n,m,l=A.vm(a,A.b([b],t.gy))
try{s=J.Y(l,0)
if(!A.wg(s))throw A.f(B.aN)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bz()
if(!(n<m))break
J.b1(r,new A.e4(0,q,0))
n=q
if(typeof n!=="number")return n.N()
q=n+1}r=A.tt(l,r)
return r}finally{l.br()}},
vm(a,b){return new A.lZ(a,b,A.x(t.S,t.nP),A.b([],t.e1),A.x(t.m,t.R))},
vD(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.m,a2=A.x(a1,t.mV),a3=t.S,a4=A.x(a1,a3)
for(a1=J.t(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.v(q,a4.fW(new A.v(q,p),new A.nk(),new A.nl()))
n=a2.h(0,o)
if(n==null){n=A.x(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aH(a2,a2.$ti.i("aH<1,2>")).gq(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.ga6(),n=n.gq(n);n.l();)a5.d1(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.zG(j,l.a.ga6()):B.S
g=new A.no(l,a5,j,a8,m)
f=A.a0(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.A)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.nr()
a=new A.ns(new A.nn(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga6())
continue}a0=A.b([],a1)
b.$2(l.a.ga6(),new A.nm(j,a0,g))
a.$1(a0)}return m},
Bc(a,b,c,d,e){var s=a.a,r=new A.pB(s)
r.$1$3(b,c,new A.pA(c,e,s,r,b,a,d),t.o)},
Bf(a,b){return A.ai(A.e3(a.a),new A.pF(a,b),t.L)},
vE(a){var s,r,q,p,o=a.aw()
for(s=0,r=0;r<2;++r){q=B.cA[r]
for(p=A.hb(o,q,0);p>=0;p=A.hb(o,q,p+1))++s}return s},
h6(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.jK(q,b,new A.o3(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.a8(b))throw A.f(B.aO)
for(p=A.a1(b,0,n),o=J.t(p.a),n=p.b,p=new A.z(o,n,A.h(p).i("z<1>"));p.l();){s=p.c
s=s>=0?new A.v(n+s,o.gn()):A.q(A.L())
A.AS(a,s.b,c,l+s.a)}},
AS(a,b,c,d){return c.a_(d,new A.oW(c,a,b),t.o)},
zG(a,b){var s,r,q,p=A.a0(t.S)
for(s=b.gq(b),r=t.P;s.l();){q=s.gn()
a.a_(q,new A.ny(a,p,q),r)}return p},
vJ(a,b,c,d){return a.a_(b,new A.nQ(a,c,d),t.o)},
AM(a,b){return A.ai(A.aw(a.a,B.a.gJ(a.b)),new A.oP(a,b),t.p)},
w3(a,b){var s,r,q,p,o,n,m=a.a,l=A.Au(b),k=A.f0(b,A.H(b).c).bt(l),j=A.r(k,A.h(k).c)
B.a.aX(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.A)(j),++q){p=j[q]
o=B.a.bx(b,p)
B.a.ju(b,o)
n=p===0?0:B.a.bx(b,p-1)+1
B.a.dY(b,n,p)
if(o===n)continue
if(A.cc(m,J.bD(B.a5.gH(new Int32Array(A.P(A.b([o],s))))),new A.oC(m,a,n),r)===0)throw A.f(B.bC)}return A.f0(j,A.H(j).c)},
Au(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.bV(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a3(o+p,2)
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
tt(a,b){return A.ai(A.e3(a.a),new A.nH(a,b),t.p)},
e4:function e4(a,b,c){this.a=a
this.b=b
this.c=c},
lZ:function lZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
m_:function m_(a){this.a=a},
nk:function nk(){},
nl:function nl(){},
nn:function nn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nt:function nt(a){this.a=a},
no:function no(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
np:function np(a,b){this.a=a
this.b=b},
nq:function nq(a){this.a=a},
nr:function nr(){},
ns:function ns(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nm:function nm(a,b,c){this.a=a
this.b=b
this.c=c},
nj:function nj(a){this.a=a},
pB:function pB(a){this.a=a},
pC:function pC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pA:function pA(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
px:function px(a){this.a=a},
py:function py(a,b,c){this.a=a
this.b=b
this.c=c},
pw:function pw(){},
pz:function pz(a,b,c){this.a=a
this.b=b
this.c=c},
pF:function pF(a,b){this.a=a
this.b=b},
pE:function pE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o3:function o3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
oW:function oW(a,b,c){this.a=a
this.b=b
this.c=c},
oV:function oV(a){this.a=a},
ny:function ny(a,b,c){this.a=a
this.b=b
this.c=c},
nQ:function nQ(a,b,c){this.a=a
this.b=b
this.c=c},
nP:function nP(a,b,c){this.a=a
this.b=b
this.c=c},
oP:function oP(a,b){this.a=a
this.b=b},
oN:function oN(){},
oO:function oO(a){this.a=a},
oM:function oM(){},
oC:function oC(a,b,c){this.a=a
this.b=b
this.c=c},
nH:function nH(a,b){this.a=a
this.b=b},
yx(a,b){var s,r=A.b([],t.cY)
for(s=J.t(b);s.l();)r.push(A.tb(s.gn()))
r=J.iR(a,new A.jV(r),t.fb)
r=A.r(r,r.$ti.i("Z.E"))
return r},
tu(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bz()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.m(i)],l),k)
if(J.G(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.m(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.m(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cU(g)
if(o===0)A.q(B.X)}r=new A.h3(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.l.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.m(s)],l),h)}}q=i
if(typeof q!=="number")return q.N()
i=q+1}},
tF(a,b,c){return a.a_(b,new A.pD(a,c),t.o)},
C3(a,b){return A.ai(A.aw(a,b),new A.rm(a),t.fS)},
BC(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.x(t.S,t.jK)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.A)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.a5(o,new A.qf())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.f(B.bV)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.qi(a,b,a0,c)
r=new A.ql(c)
o=new A.qo(s,r,c,a1)
n=new A.qm(a,b,r)
d.a=null
l=o.$1$onTop(B.S)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("a9<1>")
j=new A.qk(d,n.$2(k,new A.a9(c,m)),c)
i=m.i("U<d.E>")
h=A.r(new A.U(new A.a9(c,m),m.i("l(d.E)").a(j),i),i.i("d.E"))
if(h.length===0)return k
d.a.C(0,s.$1$1(new A.qg(r,h),t.e5))
s=A.H(h)
r=s.i("U<1>")
g=A.aX(new A.U(h,s.i("l(1)").a(j),r),r.i("d.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.ud(n.$2(e,g),new A.qh(d,c))
return e},
yL(a,b,c){var s=new A.aM(A.b([],t.t))
s.he(a,b,c)
return s},
zb(a,b,c){var s,r=A.x(t.C,t.S)
try{b.aa(0,new A.ms(r,a,c))}finally{s=r
new A.aI(s,A.h(s).i("aI<2>")).aa(0,a.a.giK())}},
zu(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.f(B.bT)
s=t.N
r=A.x(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.A)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.a0(t.I)
for(n=new A.a_(r,r.r,r.e,r.$ti.i("a_<1>"));n.l();)q.p(0,A.e8(B.a.gJ(n.d.split(":")),null))
m=A.x(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.v(0,j))continue
A.tF(a,j,new A.mN(a,j,r,k,m))}}if(r.a!==0)throw A.f(B.bS)
if(m.a!==0)throw A.f(m.gaP().gJ(0).fq(A.y7(m.ga6(),!0,s)))},
zd(a,b,c,d,e){var s=A.zB(a,b,c,d)
if(s.gab(s))if(e)A.wl(a,b,a,b,s)
else A.wr(a,b,s)
a.a_(b,new A.mv(a,c,e,d),t.P)},
zB(a,b,c,d){return a.a_(b,new A.nv(a,c,d),t.nO)},
vx(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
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
if(typeof d!=="number")return d.bz()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.m(r)],a7),a8)
if(J.G(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],a7),a8)
if(J.G(p,20)!==b3||J.G(p,2)||J.G(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.m(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.tG(a9,q,b1)
d=J.a8(k)===4
if(d){o=J.Y(k,0)
n=J.Y(k,1)
m=J.Y(k,2)
l=J.Y(k,3)}if(!d){d=A.M(a2)
throw A.f(d)}d=a3
c=o
c=Math.max(A.aQ(d),A.aQ(c))
d=a4
b=n
j=A.b([c,Math.max(A.aQ(d),A.aQ(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.N()
if(typeof d!=="number")return A.C(d)
c=o
a=m
if(typeof c!=="number")return c.N()
if(typeof a!=="number")return A.C(a)
a=Math.min(b+d,c+a)
c=J.Y(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.N()
if(typeof b!=="number")return A.C(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.N()
if(typeof a1!=="number")return A.C(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.Y(j,1)],f)
if(J.Y(i,0)>0&&J.Y(i,1)>0){d=r
c=A.r(j,e)
h=c
J.xp(h,i)
J.b1(s,new A.v(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.m(q)],a7),g)}}d=r
if(typeof d!=="number")return d.N()
r=d+1}return s},
tC(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.u(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.f(A.M("Pattern matching error"))
r=600/a.gbv()
q=600/a.gbg()
p=new A.oY()
if(typeof s!=="number")return s.a2()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.C(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.a2()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.C(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.v((h+o)*4,(h+n)*4))}return i},
Ai(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
eQ:function eQ(a,b,c){this.a=a
this.b=b
this.c=c},
bZ:function bZ(a,b,c){this.a=a
this.b=b
this.c=c},
jV:function jV(a){this.a=a},
jW:function jW(a,b){this.a=a
this.b=b},
jX:function jX(a,b){this.a=a
this.b=b},
h3:function h3(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
ml:function ml(a){this.a=a},
mn:function mn(a){this.a=a},
mm:function mm(a,b){this.a=a
this.b=b},
mo:function mo(a){this.a=a},
mk:function mk(a){this.a=a},
mf:function mf(a){this.a=a},
mh:function mh(a){this.a=a},
mg:function mg(a,b){this.a=a
this.b=b},
mi:function mi(a){this.a=a},
mj:function mj(a){this.a=a},
me:function me(){},
m9:function m9(a){this.a=a},
ma:function ma(a){this.a=a},
mc:function mc(a){this.a=a},
md:function md(a){this.a=a},
mb:function mb(a,b){this.a=a
this.b=b},
pD:function pD(a,b){this.a=a
this.b=b},
rm:function rm(a){this.a=a},
rk:function rk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rj:function rj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rl:function rl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ri:function ri(a,b){this.a=a
this.b=b},
qf:function qf(){},
qi:function qi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qj:function qj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ql:function ql(a){this.a=a},
qo:function qo(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qq:function qq(a,b,c){this.a=a
this.b=b
this.c=c},
qr:function qr(a){this.a=a},
qp:function qp(){},
qm:function qm(a,b,c){this.a=a
this.b=b
this.c=c},
qn:function qn(a,b){this.a=a
this.b=b},
qk:function qk(a,b,c){this.a=a
this.b=b
this.c=c},
qg:function qg(a,b){this.a=a
this.b=b},
qh:function qh(a,b){this.a=a
this.b=b},
aM:function aM(a){this.a=a
this.b=$},
ll:function ll(a){this.a=a},
lm:function lm(a,b,c){this.a=a
this.b=b
this.c=c},
ms:function ms(a,b,c){this.a=a
this.b=b
this.c=c},
mN:function mN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mM:function mM(a,b,c){this.a=a
this.b=b
this.c=c},
mv:function mv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nv:function nv(a,b,c){this.a=a
this.b=b
this.c=c},
nu:function nu(a,b){this.a=a
this.b=b},
oY:function oY(){},
tT(a){var s,r,q,p
a.toString
t.f.a(a)
s=a.h(0,"number")
s.toString
r=B.c.A(A.ao(s))
q=a.h(0,"bytes")
if(t.p.b(q)){A.qD()
$.nO=new A.fF(q,r)}p=$.nO
if(p==null||p.b!==r)throw A.f(B.bl)
s=$.nW
if(s!=null)s.fz()
$.nW=A.yz(B.by,A.BU())
return new A.bn(p.a,A.ej(a.h(0,"password")))},
qD(){var s=$.nW
if(s!=null)s.fz()
$.oB=$.nO=$.nW=null},
wP(a,b){var s,r,q,p=b.a,o=b.b,n=$.oB,m=!1
if(n!=null){m=n.a
m=m[0]===p&&m[3]==o
s=n}else s=null
if(m){m=s.a
return new A.v(m[1],m[2])}$.oB=null
r=A.by(a.bT(!0))
q=A.wI(r)
m=$.nO
if(p===(m==null?null:m.a))$.oB=new A.fP([p,r,q,o])
return new A.v(r,q)},
hw:function hw(){},
wW(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.hb(b2,"/Type/OCG",0)<0)return b2
s=A.by(b2)
r=s.d
r===$&&A.i()
q=r.h(0,"Root")
q.toString
p=t.a4.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.z
n=o.h(0,b0)
m=n instanceof A.w?s.h(0,n.a):n
m=q.b(m)?m:B.z
l=A.os(s,m.h(0,b1))
k=A.vY(s)
j=k.$ti
i=j.i("U<d.E>")
h=A.r(new A.U(k,j.i("l(d.E)").a(new A.rG(l)),i),i.i("d.E"))
if(h.length===0)return b2
k=t.N
g=A.a0(k)
f=A.a0(k)
for(j=b4.a,j=new A.aD(j,j.r,j.e,b4.$ti.i("aD<1>"));j.l();){e=A.by(j.d.bT(!0))
i=e.d
i===$&&A.i()
i=i.h(0,"Root")
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a5(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9}i=(q.b(i)?i:B.z).h(0,b0)
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a5(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.z).h(0,"D")
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a5(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.z
a=A.os(e,b.h(0,"ON"))
a0=A.os(e,b.h(0,"OFF"))
for(i=A.vY(e),d=J.t(i.a),i=new A.bM(d,i.b,i.$ti.i("bM<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.v(0,a3))a4=!J.G(b.h(0,"BaseState"),"/OFF")||a.v(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a5(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.V()}else a3=a9
a5.p(0,A.cv(a3))}}j=t.S
i=new A.rI(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.by(b3.bT(!0)):s)
d=t.X
a6=A.x(j,d)
a1=new A.rF(a6)
a2=new A.rJ(s)
a3=m.h(0,"D")
b=a3 instanceof A.w?s.h(0,a3.a):a3
b=q.b(b)?b:B.z
q=m.h(0,"D")
a3=A.bG(b,k,d)
a5=A.H(h)
a7=a5.i("l(1)")
a5=a5.i("U<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.U(h,a7.a(new A.rH(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.U(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.bG(o,k,d)
d=A.bG(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.c6(A.x(j,t._))
j.fi(0,s,a6)
return j.aV(r)},
vY(a){var s=a.b,r=A.h(s).i("a9<1>")
return new A.U(new A.a9(s,r),r.i("l(d.E)").a(new A.of(a)),r.i("U<d.E>"))},
os(a,b){var s,r,q=A.a0(t.S),p=b instanceof A.w?a.h(0,b.a):b
if(t.j.b(p))for(s=J.t(p);s.l();){r=s.gn()
if(r instanceof A.w)q.p(0,r.a)}return q},
rG:function rG(a){this.a=a},
rI:function rI(a,b,c){this.a=a
this.b=b
this.c=c},
rF:function rF(a){this.a=a},
rJ:function rJ(a){this.a=a},
rH:function rH(a){this.a=a},
of:function of(a){this.a=a},
bu(a,b,c,d,e,f){return new A.O(a,f,c,e,d,b)},
eN(a){return new A.O(B.w,null,null,null,B.f,a)},
cO(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bn(t.p.a(s),A.ej(a.h(0,"password")))},
e3(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.f(B.c0)
return new A.W(a,s,0,null)},
aw(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.f(B.bB)
s=a.cB(k)
B.e.bA(a.am(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.e6(a,r,new A.jB(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.d4:B.de
break
case 5:k=B.ba
break
default:k=B.dA
break}throw A.f(A.bu(k,m,m,B.f,m,m))}return new A.W(a,o,s,r)},
zY(a){var s,r,q,p,o,n,m
for(s=A.hb(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.hb(a,"/XFA",p)){p=s+4
if(p<r){o=new A.ax(" [<")
if(!(p<r))return A.a(a,p)
o=!o.v(o,a[p])}else o=!0
if(o)continue
n=A.Ar(a," obj",s)
m=n<0?-1:A.hb(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.k(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
hb(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.iI(a,b,r))return r
return-1},
Ar(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.iI(a,b,s))return s
return-1},
iI(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ai(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.br()}},
aS(a,b){return A.al(a,16,new A.rn(a,b),t.R)},
iC(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
wg(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
AE(a,b){var s
try{A.aw(a,new A.bn(b.a,null)).br()
return!1}catch(s){if(A.aC(s) instanceof A.O)return!0
else throw s}},
BQ(a,b){return A.ai(A.aw(a,b),new A.qP(a,b),t.G)},
O:function O(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bn:function bn(a,b){this.a=a
this.b=b},
W:function W(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
jB:function jB(a,b,c){this.a=a
this.b=b
this.c=c},
jD:function jD(a,b){this.a=a
this.b=b},
jC:function jC(a){this.a=a},
rn:function rn(a,b){this.a=a
this.b=b},
qP:function qP(a,b){this.a=a
this.b=b},
qQ:function qQ(a,b){this.a=a
this.b=b},
tb(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.c.A(A.ao(r))
q=a.h(0,"height")
q.toString
return new A.b4(s,r,B.c.A(A.ao(q)))},
ww(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.f(B.am)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.al(j,s,new A.qN(k,j,s,r),t.P)
A.hZ(j,d,new A.qO(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.m(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.m(r)],m),t.n)}},
wH(a,b){return A.ai(A.e3(a.a),new A.r8(a,b),t.S)},
oq(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.hZ(a,c,new A.or(a,r),s)
return r},
wv(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.G(a6,0))throw A.f(B.W)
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
if(typeof g!=="number")return g.N()
if(typeof f!=="number")return A.C(f)
e=o
d=q
if(typeof e!=="number")return e.N()
if(typeof d!=="number")return A.C(d)
c=o
b=s
if(typeof c!=="number")return c.N()
if(typeof b!=="number")return A.C(b)
a=q
if(typeof a!=="number")return A.C(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.a.aX(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.N()
if(typeof c!=="number")return A.C(c)
d=n
e=p
if(typeof d!=="number")return d.N()
if(typeof e!=="number")return A.C(e)
f=n
g=r
if(typeof f!=="number")return f.N()
if(typeof g!=="number")return A.C(g)
h=p
if(typeof h!=="number")return A.C(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.a.aX(a2)
k=a2
j=!J.G(A.hZ(a3,A.b([J.d2(l),J.rW(k),J.rW(l),J.d2(k)],a0),new A.qM(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.m(a6),196],a4),a5)!==0
if(!j)throw A.f(B.W)
i=A.oq(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.m(a6),A.m(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.m(i)],a4),t.n)
throw A.f(B.W)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.m(a6)],a4),t.n)}},
iJ(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.G(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(q)],s),t.n)}},
tG(a,b,c){var s,r=null,q=A.al(a,16,new A.pK(a,b),t.H),p=J.u(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.f(A.M("Pattern matching error"))
return c.bu(s,l,m,n)},
qH(a,b){var s=t.S
return A.cG(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).O(0,new A.qI(a,b))},
tB(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
vN(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
wr(a,b,c){var s=a.a
if(!a.a_(b,new A.qz(s),t.y))return
A.ai(A.e3(s),new A.qA(s,b,a,c),t.P)},
wl(a,b,c,d,e){var s=c.a
c.a_(d,new A.pX(e,s,a.a_(b,new A.pY(s,a,e),t.iU),c),t.P)},
wo(a,b){a.a_(b,new A.qc(a.a),t.P)},
wT(a,b){var s=a.length
return s===b.length&&A.cG(s,t.S).a5(0,new A.rx(a,b))},
tJ(a,b,c,d,e){var s=b*c*4
return A.al(a,s,new A.q4(e,a,s,b,c,d),t.C)},
tU(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
for(s=a.length,r=0;r<600;++r)for(q=r*600,p=0;p<600;++p){o=(q+p)*4
n=B.b.a3(r,6)*100+B.b.a3(p,6)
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
wx(a,b){return A.cG(1e4,t.S).a5(0,new A.qS(a,b))},
h9(a,b,c){return a.a_(b,new A.q6(a,0,c),t.p)},
tK(a,b,c,d){return A.wn(a,new A.q5(a,b,B.b.ag(-c,4),d))},
wn(a,b){var s=a.a
return A.al(s,144e4,new A.q7(s,b),t.p)},
b4:function b4(a,b,c){this.a=a
this.b=b
this.c=c},
jL:function jL(a){this.a=a},
qN:function qN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qO:function qO(a,b){this.a=a
this.b=b},
r8:function r8(a,b){this.a=a
this.b=b},
r7:function r7(a,b,c){this.a=a
this.b=b
this.c=c},
or:function or(a,b){this.a=a
this.b=b},
qM:function qM(a,b){this.a=a
this.b=b},
pK:function pK(a,b){this.a=a
this.b=b},
qI:function qI(a,b){this.a=a
this.b=b},
qz:function qz(a){this.a=a},
qA:function qA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qv:function qv(a,b,c){this.a=a
this.b=b
this.c=c},
qw:function qw(a,b){this.a=a
this.b=b},
qu:function qu(a,b,c){this.a=a
this.b=b
this.c=c},
qx:function qx(a){this.a=a},
qy:function qy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qs:function qs(a,b){this.a=a
this.b=b},
qt:function qt(a,b){this.a=a
this.b=b},
pY:function pY(a,b,c){this.a=a
this.b=b
this.c=c},
pZ:function pZ(a){this.a=a},
pW:function pW(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
pX:function pX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pV:function pV(a,b){this.a=a
this.b=b},
qc:function qc(a){this.a=a},
rx:function rx(a,b){this.a=a
this.b=b},
q4:function q4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qS:function qS(a,b){this.a=a
this.b=b},
q6:function q6(a,b,c){this.a=a
this.b=b
this.c=c},
q5:function q5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
q7:function q7(a,b){this.a=a
this.b=b},
Bv(a,b,c){return A.ai(A.aw(a,b),new A.q1(c,a),t.p)},
q1:function q1(a,b){this.a=a
this.b=b},
q0:function q0(a,b,c){this.a=a
this.b=b
this.c=c},
q_:function q_(a,b,c){this.a=a
this.b=b
this.c=c},
yg(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
a.toString
s=t.j
s.a(a)
r=J.u(a)
q=r.gk(a)===3
p=d
o=d
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=d
if(!q)throw A.f(A.M("Pattern matching error"))
n.toString
r=B.c.A(A.ao(n))
q=A.a0(t.S)
p.toString
m=J.t(s.a(p))
while(m.l()){l=m.gn()
l.toString
q.p(0,B.c.A(A.ao(l)))}m=A.b([],t.nQ)
o.toString
k=J.t(s.a(o))
j=t.u
while(k.l()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.u(i)
f=g.h(i,0)
f.toString
f=J.t(s.a(f))
while(f.l()){e=f.gn()
e.toString
h.push(A.ao(e))}f=A.tb(g.h(i,1))
m.push(new A.fL(g.h(i,2)==null?d:A.yC(g.h(i,2)),f,h))}return new A.fd(r,q,m)},
BA(a,b,c){var s=A.b([],t.jY),r=t.S,q=t.gi,p=new A.ln(s,A.x(r,t.X),new A.js(A.x(r,q),A.a0(r),A.a0(r),A.a0(r),A.x(r,q),A.x(r,q))),o=A.x(r,t.db),n=A.ai(A.aw(a,b),new A.qe(b,c,o,a,p),t.eu),m=n.a,l=A.Bh(m,p,n.b?A.At(a,b,m,s):A.AF(m,s))
A.zy(a,new A.bn(l,b.b),o)
return l},
cu(a){return new A.O(B.az,null,null,null,B.f,a)},
AK(a,b){var s,r,q
try{r=A.t9(a,b,null)
return r}catch(q){r=A.aC(q)
if(r instanceof A.an){s=r
throw A.f(A.cu(s.a))}else throw q}},
zv(d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Properties",d0="Font",d1="FPDF_GetSecurityHandlerRevision",d2="Resources",d3="Its lists hold locked text.",d4={},d5=d9.a,d6=d5,d7=A.hc(d6,e0),d8=e5.b
if(d8.a!==0&&!A.tQ(d6,e1,d7))throw A.f(A.cu("The page is drawn in another way than its instructions say."))
if(d8.O(0,new A.mP(d7)))throw A.f(B.aP)
l=A.Be(d6,e2,e1,d7,d8)
k=e3.h(0,e4)
k.toString
j=t.G
j.a(k)
i=t.N
h=t.X
s=A.bG(k,i,h)
if(d8.a!==0){g=s
f=J.a7(g)
f.af(g,"Thumb")
f.af(g,"PieceInfo")}g=A.x(i,h)
f=e1.c
e=f.h(0,"XObject")
if(e instanceof A.w)e=e2.h(0,e.a)
if(j.b(e))g.C(0,e)
d=A.wC(e3,k)
c=new A.mV(e3,d)
b=c.$1(c9)
a=c.$1(d0)
a0=A.AC(e2,e1,d8)
a1=A.wG(e1,d8).bt(a0)
j=e6.c
j.e.m(0,e4,a1)
a2=!A.wu(e2,f)
f=A.a0(i)
for(a3=A.aB(d8,d8.r,A.h(d8).c),a4=e1.b,a5=a3.$ti.c;a3.l();){a6=a3.d
if(a6==null)a6=a5.a(a6)
if(a6>>>0!==a6||a6>=a4.length)return A.a(a4,a6)
a7=a4[a6].x
if(a7!=null){a6=a2&&!a1.v(0,a7)
a8=a7}else{a8=c8
a6=!1}if(a6)f.p(0,a8)}for(a3=A.aB(f,f.r,f.$ti.c),a4=a3.$ti.c,a5=j.b;a3.l();){a6=a3.d
a9=g.af(0,a6==null?a4.a(a6):a6)
if(a9 instanceof A.w)a5.p(0,a9.a)}for(a3=A.aB(a0,a0.r,A.h(a0).c),a4=a3.$ti.c,a5=j.c;a3.l();){a6=a3.d
b0=b.af(0,a6==null?a4.a(a6):a6)
if(b0 instanceof A.w)a5.p(0,b0.a)}b1=A.AG(e1,d8)
for(a3=A.aB(b1,b1.r,A.h(b1).c),a4=a3.$ti.c,a5=j.d;a3.l();){a6=a3.d
b2=A.wA(d0,a.af(0,a6==null?a4.a(a6):a6))
if(b2!=null)a5.p(0,b2)}j.f.m(0,e4,A.tM(e1,d8))
d4.a=b1.a!==0
j.a.m(0,e4,A.Az(e2,e1,d8))
b3=new A.dx($.dO())
j=e5.c
if(j.length===0)b3.p(0,l)
else{b4={}
b5=A.aS(d6,e0)
b3.p(0,B.o.ae(e1.d))
b3.p(0,l)
b3.p(0,B.o.ae(e1.e))
b4.a=0
for(a3=j.length,b6=0;b6<j.length;j.length===a3||(0,A.A)(j),++b6){a4=j[b6]
b7=a4.c
b8=a4.a
do a8="New"+b4.a++
while(g.u(a8))
g.m(0,a8,A.zc(e6,a4.b))
a4=J.u(b7)
a5=a4.gk(b7)===4
b9=c8
c0=c8
c1=c8
if(a5){c2=a4.h(b7,0)
b9=a4.h(b7,1)
c0=a4.h(b7,2)
c1=a4.h(b7,3)}else c2=c8
if(!a5)throw A.f(A.M("Pattern matching error"))
a4=b5.by(c2,b9,c0,c1)
a5=A.H(a4)
a6=a5.i("n(1)").a(new A.mQ())
c3=b8==null||b8.z.length===0?c8:A.Co(b8,b7,b5,new A.mR(b4,d4,a,e6))
c4=c3==null
c5=c4?c8:c3.b
if(c5==null)c5=""
a5=new A.V(a4,a6,a5.i("V<1,n>")).ao(0," ")
a4=c4?c8:c3.a
if(a4==null)a4=""
b3.p(0,B.o.ae(c5+"q "+a5+" cm /"+a8+" Do Q\n"+a4))}}J.d1(s,"Contents",e6.aZ(0,A.x(i,h),b3.bi()))
if(j.length!==0||f.a!==0||a0.a!==0||b1.a!==0){f=d9.b
a3=t.a
a4=t.S
if(d5.j(d1,A.b([f],a3),a4)>=0&&!k.u(d2)||k.h(0,d2) instanceof A.w)if(d5.j(d1,A.b([f],a3),a4)>=0&&A.tv(d))throw A.f(A.cu(d3))
for(k=[new A.v(d0,d4.a),new A.v(c9,a0.a!==0)],a5=k.length,b6=0;b6<a5;++b6){a6=k[b6]
c6=a6.a
if(a6.b&&d5.j(d1,A.b([f],a3),a4)>=0&&d.h(0,c6) instanceof A.w&&A.tv(c.$1(c6)))throw A.f(A.cu(d3))}k=A.bG(d,i,h)
k.m(0,"XObject",g)
if(d4.a)k.m(0,d0,a)
if(a0.a!==0)k.m(0,c9,b)
J.d1(s,d2,k)}if(d8.a!==0)try{d8=A.aS(d6,e0)
r=A.b([],t.nk)
for(k=j.length,b6=0;b6<j.length;j.length===k||(0,A.A)(j),++b6){q=j[b6]
p=null
o=q
p=o.a
n=p
if(n!=null)J.b1(r,n)}A.Bo(e6.b,e3,d8,r,e4,s,e2,new A.mS(d6,e0,e5,e1))}catch(c7){r=A.aC(c7)
if(r instanceof A.an){m=r
throw A.f(A.cu(m.a))}else throw c7}e6.b.m(0,e4,s)},
tv(a){var s
A:{if(t.f.b(a)){s=a.gaP()
s=s.O(s,A.wJ())
break A}if(t.j.b(a)){s=J.bs(a,A.wJ())
break A}if(typeof a=="string"){s=B.h.d4(a,"(")||B.h.d4(a,"<")
break A}s=!1
break A}return s},
AG(a,b){var s,r,q,p,o,n,m,l,k=A.a0(t.N)
for(s=A.aB(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o=r[p]
n=o.gce()
m=null
p=!1
l=o.y
if(l!=null){m=l==null?A.ap(l):l
p=n.O(0,new A.ot(a))}if(p)k.p(0,m)}return k.a===0?k:k.bt(A.tM(a,b))},
w_(a,b){var s,r,q,p,o=A.a0(t.S)
for(s=A.aB(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o.C(0,r[p].gce())}s=o.$ti
r=s.i("c4<1,bk>")
return new A.U(new A.c4(o,s.i("bk(1)").a(new A.om(a)),r),r.i("l(d.E)").a(new A.on()),r.i("U<d.E>"))},
Az(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.a0(k)
for(s=A.w_(b,c),r=J.t(s.a),s=new A.bM(r,s.b,s.$ti.i("bM<1>")),q=b.a.a;s.l();){p=r.gn().b
if(B.a.gI(p).a===B.J){o=A.vI(a,b,B.a.gI(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.C(0,A.a0(k))}else for(n=0;m=n+1,m<B.a.gI(p).d.length;n+=2){l=B.a.gI(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.j.ac(A.a2(q,l.b,l.c))==="/MCID"){l=B.a.gI(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.j.ac(A.a2(q,m.b,m.c)))}}}return j},
AC(a,b,c){var s,r,q,p,o,n,m,l=A.aX(A.w_(b,c),t.a7),k=new A.oo(b),j=t.N,i=A.a0(j)
for(s=b.a.gb4(),r=s.length,q=0;q<s.length;s.length===r||(0,A.A)(s),++q){p=s[q]
if(!l.v(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.a0(j)
for(l=A.aB(l,l.r,A.h(l).c),s=l.$ti.c;l.l();){r=l.d
if(r==null)r=s.a(r)
if(A.we(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.v(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
vI(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.w)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.aA(B.j.ac(A.a2(b.a.a,c.b,c.c)),1))
q=r instanceof A.w?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.cE},
zc(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
e.a=e.b=null
s=b.a
r=e.b=b.b
q=e.a=b.c
if(r<=0||q<=0||s.length!==r*q*4)throw A.f(B.am)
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
m[k]=s[i]}p=new A.mu(e)
f=B.e.O(m,new A.mt())?a.aZ(0,p.$1("/DeviceGray"),m):null
p=A.bG(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.aZ(0,p,n)},
Be(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a9.a,a2=a9.b,a3=A.b([],t.hR),a4=t.S,a5=A.a0(a4),a6=A.a0(a4)
for(a4=A.rN(a9),s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.A)(a4),++r){q={}
p=a4[r]
q.a=null
p=p.a
o=p[1]
q.a=p[3]
n=p[4]
m=p[0]
if(!b1.iM(o))continue
a6.C(0,o)
p=B.a.h(a2,J.d2(o)).gce()
a5.C(0,p.ed(0,p.$ti.i("l(Z.E)").a(new A.pH(q))))
B.a.p(a3,new A.cq(m,n," "))}for(a4=b1.bt(a6),a4=A.aB(a4,a4.r,A.h(a4).c),s=t.s,p=a4.$ti.c,l=a1.a;a4.l();){k=a4.d
if(k==null)k=p.a(k)
if(k>>>0!==k||k>=a2.length)return A.a(a2,k)
j=a2[k]
i=j.a
h=i.a
g=i.b
a5.C(0,j.gce())
f=A.b([],s)
if(h==="'")f.push("T*")
if(h==='"'&&g.length>=3){e=g.length
d=e-3
if(!(d>=0))return A.a(g,d)
d=g[d]
d=B.j.ac(A.a2(l,d.b,d.c))
e=g.length
c=e-2
if(!(c>=0))return A.a(g,c)
c=g[c]
f.push(d+" Tw "+B.j.ac(A.a2(l,c.b,c.c))+" Tc T*")}if(j.b&&j.f)f.push(A.Bb(a7,b0,a2,k))
B.a.p(a3,new A.cq(i.d,i.c," "+B.a.ao(f," ")+" "))}for(a4=A.aB(a5,a5.r,a5.$ti.c),s=a4.$ti.c;a4.l();){p=a4.d
if(p==null)p=s.a(p)
k=a1.gb4()
if(p>>>0!==p||p>=k.length)return A.a(k,p)
b=A.we(a8,a9,k[p])
if(b!=null)B.a.p(a3,b)}B.a.a8(a3,new A.pI())
a=new A.dx($.dO())
for(a4=a3.length,a0=0,r=0;r<a3.length;a3.length===a4||(0,A.A)(a3),++r,a0=m){s=a3[r]
m=s.a
a.p(0,A.a2(l,a0,s.b))
a.p(0,B.o.ae(s.c))}a.p(0,A.a2(l,a0,null))
return a.bi()},
Bb(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.f(B.bK)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.hd(a,b[a0])
d=J.u(r)
s=d.gk(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.f(A.M(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.hd(a,b[e])
d=J.u(m)
s=d.gk(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.f(A.M(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.qB(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.qB(a,b[e])
if(typeof n!=="number")return n.a2()
if(typeof q!=="number")return q.a2()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.f(A.cu("The text has no size."))
if(typeof l!=="number")return l.aB()
if(typeof p!=="number")return A.C(p)
if(typeof k!=="number")return k.aB()
if(typeof o!=="number")return A.C(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aD(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
we(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gI(c.b)
if(A.wz(s,c))return new A.cq(r.c,r.b,"<<>>")
if(r.a===B.J){q=A.vI(a,b,r)
if(!B.bh.O(0,new A.pG(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.cq(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.bh.v(0,B.j.ac(A.a2(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.j.ac(A.a2(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.j.ac(A.a2(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.cq(r.c,r.b,"<<"+B.a.ao(o," ")+">>")},
AF(a,b){var s,r,q,p,o=a.b,n=new A.a9(o,A.h(o).i("a9<1>")).W(0,B.ag)+1
o=A.b([],t.gY)
for(s=A.a1(b,0,t.du),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.L())
o.push(new A.eh(p.b.a,"/FlateDecode",n+p.a))}return o},
At(a,b,c,d){return A.ai(A.aw(a,b),new A.ok(a,d,c),t.jZ)},
zg(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.j.ac(m)},
Bh(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.x(a0,a0)
for(s=t.jT,r=A.a1(a4,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>"));r.l();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.L())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.x(a0,r)
for(p=a3.b,p=new A.aH(p,A.h(p).i("aH<1,2>")).gq(0);p.l();){o=p.d
q.m(0,o.a,A.iM(o.b,a1))}p=t.G
o=A.x(a0,p)
for(s=A.a1(a4,0,s),n=J.t(s.a),m=s.b,s=new A.z(n,m,A.h(s).i("z<1>")),l=a3.a,k=t.N;s.l();){j=s.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.L())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.iM(l[i].b,a1)
j.toString
p.a(j)
g=A.e1(k,r)
g.C(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.x(a0,t._)
f=new A.c6(a1)
e=A.a0(a0)
a0=a2.d
a0===$&&A.i()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.C(d,c.gaP())
else if(s.b(c))B.a.C(d,c)
else if(c instanceof A.w&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.u(b))m=q.h(0,b)
else if(p.u(b)){m=p.h(0,b)
m.toString
m=new A.a5(n,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null
d.push(m)}}for(s=new A.a_(p,p.r,p.e,A.h(p).i("a_<1>")),r=a2.c,m=t.h;s.l();){l=s.d
if(!e.v(0,l))continue
if(q.u(l))f.aZ(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.a2(n,k,j)],m))}}for(a1=J.t(a4);a1.l();){s=a1.gn()
b=s.c
a=s.a
if(e.v(0,b))f.bq(0,b,o.h(0,b),a)}return f.aV(a0)},
zL(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.a0(a)
for(s=A.a1(A.hc(a1,a2),0,a),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=a3.b;s.l();){o=s.c
o=o>=0?new A.v(q+o,r.gn()):A.q(A.L())
if(p.v(0,o.a))a0.p(0,o.b)}n=A.aS(a1,a2).gjr()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.v(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.cT(A.bC(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.A)(a),++k){p=a[k]
j=p.c
i=p.a
p=A.b([],s)
o=J.u(j)
h=n.$4(o.h(j,0),o.h(j,1),o.h(j,2),o.h(j,3))
o=J.u(h)
if(o.gk(h)===6){g=o.h(h,0)
f=o.h(h,1)
e=o.h(h,2)
d=o.h(h,3)
c=o.h(h,4)
b=o.h(h,5)
p.push(new A.cT(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<B.c.aT(A.vB(i).length/255);++m)p.push(new A.cT(null,1))
B.a.C(r,p)}return r},
zy(a,b,c){return A.ai(A.aw(a,b),new A.na(c,a),t.o)},
Bz(a,b,c,d,e,f){return A.ai(A.aw(a,b),new A.qb(c,a,d,e,f),t.C)},
fd:function fd(a,b,c){this.a=a
this.b=b
this.c=c},
qe:function qe(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qd:function qd(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
ln:function ln(a,b,c){this.a=a
this.b=b
this.c=c},
mP:function mP(a){this.a=a},
mV:function mV(a,b){this.a=a
this.b=b},
mQ:function mQ(){},
mR:function mR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mS:function mS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ot:function ot(a){this.a=a},
om:function om(a){this.a=a},
on:function on(){},
oo:function oo(a){this.a=a},
mu:function mu(a){this.a=a},
mt:function mt(){},
pH:function pH(a){this.a=a},
pI:function pI(){},
pG:function pG(a){this.a=a},
ok:function ok(a,b,c){this.a=a
this.b=b
this.c=c},
oj:function oj(a,b){this.a=a
this.b=b},
oh:function oh(a,b){this.a=a
this.b=b},
oi:function oi(a,b){this.a=a
this.b=b},
na:function na(a,b){this.a=a
this.b=b},
n9:function n9(a,b){this.a=a
this.b=b},
n8:function n8(a,b){this.a=a
this.b=b},
n7:function n7(a,b){this.a=a
this.b=b},
qb:function qb(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
q9:function q9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qa:function qa(a){this.a=a},
q8:function q8(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bI:function bI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hc(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dN.v(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
bC(a,b){return A.al(a,16,new A.pL(a,b),t.H)},
hd(a,b){return A.al(a,24,new A.r6(a,b),t.H)},
qB(a,b){return A.al(a,4,new A.qC(a,b),t.i)},
Cn(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="FPDFPageObj_GetType"
if(a1.a===0||!A.tQ(a,a2,a0))return a1
s=A.rN(a2)
r=t.S
q=A.a0(r)
for(p=s.length,o=0;o<s.length;s.length===p||(0,A.A)(s),++o)q.C(0,s[o].a[1])
p=A.a0(r)
for(n=A.aB(a1,a1.r,A.h(a1).c),m=n.$ti.c;n.l();){l=n.d
if(l==null)l=m.a(l)
if(l>=0&&l<a0.length)p.p(0,l)}for(n=s.length,o=0;o<s.length;s.length===n||(0,A.A)(s),++o){m=s[o].a
if(J.bs(m[1],a1.gaU(a1)))p.C(0,m[1])}k=A.aS(a,b)
n=A.b([],t.t)
for(m=A.a1(a0,0,r),l=J.t(m.a),j=m.b,m=new A.z(l,j,A.h(m).i("z<1>")),i=t.a;m.l();){h=m.c
h=h>=0?new A.v(j+h,l.gn()):A.q(A.L())
g=h.a
f=h.b
if(!p.v(0,g)&&!q.v(0,g)&&a.j(c,A.b([f],i),r)===1)if(A.iE(a,k,f)===B.a7)n.push(g)}if(n.length===0){r=A.aX(a1,r)
r.C(0,p)
return r}m=A.aX(a1,r)
m.C(0,p)
l=A.a0(r)
for(j=A.aB(p,p.r,p.$ti.c),h=j.$ti.c;j.l();){e=j.d
if(e==null)e=h.a(e)
if(!q.v(0,e)){if(e>>>0!==e||e>=a0.length)return A.a(a0,e)
d=a.j(c,A.b([a0[e]],i),r)!==1}else d=!1
if(d)l.p(0,e)}m.C(0,A.B8(a,a0,n,l))
m.C(0,A.zA(a,b,k,a0,n,p,q))
return m},
B8(a,b,c,d){var s,r,q,p=A.b([],t.b)
for(s=A.aB(d,d.r,A.h(d).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(q>>>0!==q||q>=b.length)return A.a(b,q)
p.push(A.bC(a,b[q]))}s=A.H(c)
return new A.U(c,s.i("l(1)").a(new A.pv(a,b,p)),s.i("U<1>"))},
zA(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null
if(!a7.O(0,new A.nf(a2,a5)))return B.S
s=A.ty(a2,a3,a4)
r=A.f0(a6,A.H(a6).c)
q=r.gaU(r)
r=t.v
p=A.b([],r)
o=A.b([],r)
for(r=t.S,n=A.a1(a5,0,r),m=J.t(n.a),l=n.b,n=new A.z(m,l,A.h(n).i("z<1>")),k=s==null,j=t.a;n.l();){i=n.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.L())
h=i.a
g=i.b
if(a2.j("FPDFPageObj_GetType",A.b([g],j),r)!==1)f=a1
else if(q.$1(h))f=o
else{i=a7.v(0,h)||a8.v(0,h)||A.iE(a2,a4,g)===B.af?p:a1
f=i}if(f!=null)B.a.p(f,A.iD(a2,a4,h,g,k?a1:s.h(0,g),!0))}e=A.iK(p,A.w7(a2,a3,a4))
d=new A.ni(e)
c=A.vc(o,d.$1(new A.ng(a7)))
if(k||e==null)b=a1
else{n=A.b([],t.bz)
for(m=d.$1(new A.nh(a7)),l=m.length,a=0;a<m.length;m.length===l||(0,A.A)(m),++a)n.push(c.fB(m[a]))
b=n}if(b==null||B.a.v(b,a1))throw A.f(B.bM)
r=A.a0(r)
for(n=b.length,a=0;a<b.length;b.length===n||(0,A.A)(b),++a){a0=b[a]
if(a0!=null)r.C(0,a0)}return r},
C9(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="FPDFPageObj_GetType",a=A.aS(a2,a3),a0=A.hc(a2,a3),a1=A.ty(a2,a3,a)
if(a1==null)throw A.f(B.ed)
s=t.S
r=A.a0(s)
for(q=A.rN(a5),p=q.length,o=0;o<q.length;q.length===p||(0,A.A)(q),++o)r.C(0,q[o].a[1])
n=A.b([],t.v)
m=A.b([],t.cI)
q=t.b
l=A.b([],q)
k=A.b([],q)
for(q=A.a1(a0,0,s),p=J.t(q.a),j=q.b,q=new A.z(p,j,A.h(q).i("z<1>")),i=t.a;q.l();){h=q.c
h=h>=0?new A.v(j+h,p.gn()):A.q(A.L())
g=h.a
f=h.b
if(a2.j(b,A.b([f],i),s)!==1){if(r.v(0,g))continue
e=A.dJ(a,A.bC(a2,f))
if(e!=null)B.a.p(a4.v(0,g)?l:k,e)}else if(r.v(0,g)||A.iE(a2,a,f)!==B.a7)if(a4.v(0,g))B.a.p(n,A.iD(a2,a,g,f,a1.h(0,f),!0))
else{h=a1.h(0,f)
B.a.p(m,h==null?B.aq:h)}}a1.aa(0,new A.ry(A.f0(a0,A.H(a0).c),a2,m))
for(d=0;d<a2.j("FPDFPage_CountObjects",A.b([a3],i),s);++d){f=a2.j("FPDFPage_GetObject",A.b([a3,d],i),s)
if(a2.j(b,A.b([f],i),s)!==5)continue
c=A.dJ(a,A.bC(a2,f))
if(c!=null)B.a.p(k,c)}return A.yt(l,n,k,m)},
tQ(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cG(r,t.S).a5(0,new A.qT(b,a,c))},
vM(a,b,c){return B.a.O(c,new A.o2(a,b,b.gbv()*b.gbg()))},
C4(a,b,c){return A.ai(A.aw(a,b),new A.rr(c,b,a),t.G)},
Bi(d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Pattern matching error",d0=A.x(t.S,t.G)
for(s=A.rN(d4),r=s.length,q=t.N,p=t.X,o=d2.d-d2.b,n=(d2.e&1)===0,m=d2.c-d2.a,l=0;l<s.length;s.length===r||(0,A.A)(s),++l){k=s[l].a
j=k[1]
i=k[2]
k=J.a7(j)
h=A.bC(d1,B.a.h(d3,k.gJ(j)))
g=A.dJ(d2,h)
if(g==null)continue
f=A.hd(d1,B.a.h(d3,k.gJ(j)))
e=J.u(f)
d=e.gk(f)===6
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
a3=d2.aO(a0,a1)
a4=a3.a
a5=a3.b
if(typeof a0!=="number")return a0.N()
if(typeof a2!=="number")return A.C(a2)
if(typeof a1!=="number")return a1.N()
if(typeof c!=="number")return A.C(c)
a6=d2.aO(a0+a2,a1+c)
a7=a6.a
if(typeof b!=="number")return A.C(b)
if(typeof a!=="number")return A.C(a)
a8=d2.aO(a0+b,a1+a)
a9=a8.b
e=J.u(h)
d=e.gk(h)===4
b0=c8
b1=c8
b2=c8
if(d){b3=e.h(h,0)
b0=e.h(h,1)
b1=e.h(h,2)
b2=e.h(h,3)}else b3=c8
if(!d)throw A.f(A.M(c9))
b4=i.$1(d2.bu(b3,b0,b1,b2))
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
if(typeof b9!=="number")return b9.al()
c4=!1
if(b9>c3-e){e=n?o:m
if(typeof c0!=="number")return c0.aB()
if(typeof b6!=="number")return b6.al()
if(b6>c0-e){if(typeof b7!=="number")return A.C(b7)
if(typeof c1!=="number")return A.C(c1)
e=n?m:o
if(b9+b7<c3+c1+e){if(typeof b8!=="number")return A.C(b8)
if(typeof c2!=="number")return A.C(c2)
e=n?o:m
if(b6+b8<c0+c2+e){e=b4.d
e=e>=0.1&&e<2000}else e=c4}else e=c4
c4=e}}c5=c4&&a7>a4&&a9<a5&&Math.abs(a6.b-a5)<0.01*(a7-a4)&&Math.abs(a8.a-a4)<0.01*(a5-a9)
k=k.gJ(j)
e=b4.a
d=b4.x
c6=b4.y
c7=c5?b5:g
d0.m(0,k,A.ah(["ids",j,"text",e,"isRightToLeft",d,"isRightAligned",c6,"box",c7,"area",g,"baseline",b4.c,"isLevel",c5,"size",b4.d,"color",b4.e,"isBold",b4.r,"isItalic",b4.w,"family",b4.f],q,p))}return d0},
zI(a,b,c){var s,r,q=null,p=null,o=A.wP(a,b)
q=o.a
p=o.b
if(J.a8(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.t9(q,J.Y(p,c),null)
return s}catch(r){s=A.aC(r)
if(s instanceof A.c_)throw r
else if(s instanceof A.an)return null
else throw r}},
dJ(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.u(b),f=g.gk(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.f(A.M(h))
r=a.bu(s,e,d,c)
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
m=Math.max(A.aQ(n),0)
l=Math.max(A.aQ(q),0)
if(typeof n!=="number")return n.N()
if(typeof p!=="number")return A.C(p)
k=Math.min(n+p,a.gbv())
if(typeof q!=="number")return q.N()
if(typeof o!=="number")return A.C(o)
j=Math.min(q+o,a.gbg())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
As(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=A.b([],t.v)
for(s=t.S,r=A.a1(d,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.a,n=e.b;r.l();){m=r.c
m=m>=0?new A.v(p+m,q.gn()):A.q(A.L())
l=m.a
k=m.b
if(a.j("FPDFPageObj_GetType",A.b([k],o),s)===1){if(!(l>=0&&l<n.length))return A.a(n,l)
m=!n[l].r}else m=!1
if(m)if(A.iE(a,c,k)===B.af)j.push(A.iD(a,c,l,k,f.h(0,k),!1))}return A.iK(j,A.w7(a,b,c))},
w7(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3="Pattern matching error",b4=A.b([],t.kd),b5=t.a,b6=t.S,b7=t.H,b8=t.y,b9=1e5,c0=0
for(;;){if(!(c0<c1.j("FPDFPage_CountObjects",A.b([c2],b5),b6)&&b9>0))break
A:{s=c1.j("FPDFPage_GetObject",A.b([c2,c0],b5),b6)
if(c1.j("FPDFPageObj_GetType",A.b([s],b5),b6)!==2)break A;--b9
r=A.bC(c1,s)
q=J.u(r)
p=q.gk(r)===4
o=b2
n=b2
m=b2
if(p){l=q.h(r,0)
o=q.h(r,1)
n=q.h(r,2)
m=q.h(r,3)}else l=b2
if(!p)throw A.f(A.M(b3))
if(typeof n!=="number")return n.aB()
if(typeof l!=="number")return A.C(l)
k=n-l
if(typeof m!=="number")return m.aB()
if(typeof o!=="number")return A.C(o)
j=m-o
if(Math.max(k,j)<4)break A
i=new A.p_(c3,b4)
if(k<=3){q=(l+n)/2
i.$5$isLine(q,o,q,m,!0)
break A}else if(j<=3){q=(o+m)/2
i.$5$isLine(l,q,n,q,!0)
break A}h=A.al(c1,8,new A.p0(c1,s),b8)
g=A.hd(c1,s)
q=J.u(g)
p=q.gk(g)===6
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
a5=A.al(c1,8,new A.p1(c1,a4),b7)
q=J.u(a5)
p=q.gk(a5)===2
if(p){a6=q.h(a5,0)
a7=q.h(a5,1)}else{a7=b2
a6=a7}if(!p)throw A.f(A.M(b3))
if(typeof a!=="number")return a.a2()
if(typeof a6!=="number")return A.C(a6)
if(typeof e!=="number")return e.a2()
if(typeof a7!=="number")return A.C(a7)
if(typeof c!=="number")return A.C(c)
a8=a*a6+e*a7+c
if(typeof f!=="number")return f.a2()
if(typeof d!=="number")return d.a2()
if(typeof b!=="number")return A.C(b)
a9=f*a6+d*a7+b
if(a2!=null&&a1!=null&&c1.j("FPDFPathSegment_GetType",A.b([a4],b5),b6)===0){b0=Math.abs(a8-a2)
b1=Math.abs(a9-a1)
if(Math.min(b0,b1)<0.5&&Math.max(b0,b1)>=4)i.$5$isLine(a2,a1,a8,a9,h)}}}++c0}return b4},
zN(a,b,c,d){var s,r,q,p,o,n,m,l="FPDFTextObj_GetTextRenderMode",k=A.f0(c,A.H(c).c),j=A.b([],t.v)
for(s=t.S,r=A.a1(c,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.a;r.l();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.L())
m=n.b
if(a.j("FPDFPageObj_GetType",A.b([m],o),s)===1&&a.j(l,A.b([m],o),s)===7)j.push(A.iD(a,b,n.a,m,d.h(0,m),!0))}for(r=d.gaJ(),r=r.gq(r);r.l();){q=r.gn()
m=q.a
d=q.b
if(!k.v(0,m))if(B.bg.v(0,a.j(l,A.b([m],o),s))||A.nd(a,m)>>>24===0||J.hf(d,new A.nR(b)))j.push(A.AH(m,d))}return j},
A8(a,b){return B.bg.v(0,a.j("FPDFTextObj_GetTextRenderMode",A.b([b],t.a),t.S))||A.nd(a,b)>>>24===0},
AH(a,b){var s,r,q,p,o,n,m=J.a7(b),l=m.gJ(b),k=l.c,j=l.d,i=m.gI(b).c-k,h=m.gI(b).d-j
if(i<0){i=-i
h=-h}s=A.b([],t.b)
for(m=m.gq(b);m.l();)s.push(m.gn().e)
m=t.lg
r=t.nE
q=new A.V(s,m.a(new A.ou()),r).W(0,B.r)
p=new A.V(s,m.a(new A.ov()),r).W(0,B.r)
o=new A.V(s,m.a(new A.ow()),r).W(0,B.n)-q
n=new A.V(s,m.a(new A.ox()),r).W(0,B.n)-p
r=Math.atan2(h,i)
m=i>=Math.abs(h)?n:o
s=o>0&&n>0?A.b([q,p,o,n],t.u):null
return A.tg(r,s,0,a,!1,b,new A.dF("plain",!1,!1),m,k,j)},
iE(a,b,c){var s,r,q,p,o,n,m,l,k=null,j=a.j("FPDFTextObj_GetTextRenderMode",A.b([c],t.a),t.S)
if(j!==3)s=j===0&&A.nd(a,c)>>>24===0
else s=!0
if(s)return B.a7
if(j>3)return B.er
r=A.hd(a,c)
s=J.u(r)
q=s.gk(r)===6
p=k
o=k
n=k
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=k
if(!q)throw A.f(A.M("Pattern matching error"))
if(!(Math.sqrt(m*m+p*p)>0&&Math.abs(A.qB(a,c))*Math.sqrt(o*o+n*n)>0.5))return B.a7
l=A.bC(a,c)
s=J.u(l)
return s.h(l,2)<=s.h(l,0)||s.h(l,3)<=s.h(l,1)||A.dJ(b,l)!=null?B.af:B.a7},
iD(b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=A.hd(b7,c0),b0=J.u(a9),b1=b0.gk(a9)===6,b2=a7,b3=a7,b4=a7,b5=a7,b6=a7
if(b1){s=b0.h(a9,0)
b2=b0.h(a9,1)
b3=b0.h(a9,2)
b4=b0.h(a9,3)
b5=b0.h(a9,4)
b6=b0.h(a9,5)}else s=a7
if(!b1)throw A.f(A.M(a8))
r=A.qB(b7,c0)
q=b8.aO(b5,b6)
p=q.a
o=q.b
if(typeof b5!=="number")return b5.N()
if(typeof s!=="number")return A.C(s)
if(typeof b6!=="number")return b6.N()
if(typeof b2!=="number")return A.C(b2)
n=b8.aO(b5+s,b6+b2)
if(typeof b3!=="number")return A.C(b3)
if(typeof b4!=="number")return A.C(b4)
m=b8.aO(b5+b3,b6+b4)
l=r<0?-1:1
k=A.bC(b7,c0)
b0=J.u(k)
b1=b0.gk(k)===4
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
e=A.zO(b7,f)
d=n.b-o
c=n.a-p
b=Math.atan2(d*l,c*l)
a=m.b-o
a0=m.a-p
a1=Math.sqrt(a0*a0+a*a)
if(!c2)a2=A.dJ(b8,k)
else{if(typeof i!=="number")return i.al()
if(typeof g!=="number")return A.C(g)
if(i>g){if(typeof h!=="number")return h.al()
if(typeof j!=="number")return A.C(j)
a2=h>j}else a2=!1
a2=a2?b8.bu(g,j,i,h):a7}a3=$.xm()
if(!a3.b.test(e))a3=c1==null?B.aq:c1
else{a3=A.b([],t.k5)
a4=J.t(c1==null?B.aq:c1)
while(a4.l()){a5=a4.gn()
a6=a5.a
a3.push(a6>32&&a6<256?new A.av(0,a5.b,a5.c,a5.d,a5.e,a5.f):a5)}}return A.tg(b,a2,A.nd(b7,c0),b9,c*a-d*a0>0,a3,A.Av(b7,f,e,b7.j("FPDFTextObj_GetTextRenderMode",A.b([c0],b0),b1)===2),Math.abs(r)*a1,p,o)},
nd(a,b){return A.al(a,16,new A.ne(a,b),t.S)},
zO(a,b){var s=b===0?0:a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],t.a),t.S)
if(s<=1)return""
return A.al(a,s,new A.nS(a,b,s),t.N)},
Av(a,b,c,d){var s,r,q,p
if(b===0)return new A.dF("plain",d,!1)
s=new A.ol(a.j("FPDFFont_GetFlags",A.b([b],t.a),t.S))
r=B.h.v(c,A.ad("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe",!0,!1,!1))
q=d||s.$1(262144)||B.h.v(c,A.ad("bold|black|heavy",!0,!1,!1))
p=s.$1(64)||B.h.v(c,A.ad("italic|oblique",!0,!1,!1))
if(s.$1(1)||B.h.v(c,A.ad("mono|courier|consolas|menlo",!0,!1,!1)))s="fixed"
else{if(!r)s=s.$1(2)||B.h.v(c,A.ad("serif|times|georgia|garamond|cambria|palatino|roman|bookman",!0,!1,!1))
else s=!1
s=s?"serif":"plain"}return new A.dF(s,q,p)},
ty(a,b,c){var s,r,q,p=t.a,o=t.S,n=a.j("FPDFText_LoadPage",A.b([b],p),o)
if(J.G(n,0))return B.cD
s=A.x(o,t.ov)
try{q={}
r=a.j("FPDFText_CountChars",A.b([A.m(n)],p),o)
o=r
if(typeof o!=="number")return o.al()
if(o>2e5)return null
q.a=!1
q.b=0
A.al(a,48,new A.og(q,r,a,n,c,s),t.P)}finally{a.j("FPDFText_ClosePage",A.b([A.m(n)],p),t.n)}return s},
pL:function pL(a,b){this.a=a
this.b=b},
r6:function r6(a,b){this.a=a
this.b=b},
qC:function qC(a,b){this.a=a
this.b=b},
pv:function pv(a,b,c){this.a=a
this.b=b
this.c=c},
pu:function pu(a,b){this.a=a
this.b=b},
nf:function nf(a,b){this.a=a
this.b=b},
ni:function ni(a){this.a=a},
ng:function ng(a){this.a=a},
nh:function nh(a){this.a=a},
ry:function ry(a,b,c){this.a=a
this.b=b
this.c=c},
qT:function qT(a,b,c){this.a=a
this.b=b
this.c=c},
o2:function o2(a,b,c){this.a=a
this.b=b
this.c=c},
rr:function rr(a,b,c){this.a=a
this.b=b
this.c=c},
rq:function rq(a,b){this.a=a
this.b=b},
ro:function ro(a,b){this.a=a
this.b=b},
rp:function rp(){},
p_:function p_(a,b){this.a=a
this.b=b},
p0:function p0(a,b){this.a=a
this.b=b},
oZ:function oZ(){},
p1:function p1(a,b){this.a=a
this.b=b},
nR:function nR(a){this.a=a},
ou:function ou(){},
ov:function ov(){},
ow:function ow(){},
ox:function ox(){},
fY:function fY(a,b){this.a=a
this.b=b},
ne:function ne(a,b){this.a=a
this.b=b},
nS:function nS(a,b,c){this.a=a
this.b=b
this.c=c},
ol:function ol(a){this.a=a},
og:function og(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
wA(a,b){var s,r,q,p,o,n="ToUnicode"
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
tM(a,b){var s,r,q,p,o=A.a0(t.N)
for(s=A.a1(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.L())
if(!b.v(0,p.a)){p=p.b.y
if(p!=null)o.p(0,p)}}return o},
wG(a,b){var s,r,q,p,o,n,m,l=A.a0(t.N)
for(s=A.a1(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.L())
if(!b.v(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb4(),q=r.length,p=t.w,s=s.a,o=0;o<r.length;r.length===q||(0,A.A)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.jl(m,p)
n=(n==null?null:n.a)===B.J}else n=!1
if(n){n=B.a.gI(m)
l.p(0,B.h.aA(B.j.ac(A.a2(s,n.b,n.c)),1))}}return l},
C5(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=a.a
if(new A.aI(j,A.h(j).i("aI<2>")).O(0,new A.rt()))A.AR(j,e,c,b)
for(j=[new A.v("XObject",a.b),new A.v("Properties",a.c),new A.v("Font",a.d)],s=j.length,r=a.e,q=a.f,p=0;p<s;++p){o=j[p]
n=o.a
m=o.b
if(m.gL(m))continue
for(o=m.bt(A.B4(n,m,n==="Font"?q:r,e,d,b)),l=A.h(o),k=new A.cn(o,o.r,l.i("cn<1>")),k.c=o.e,l=l.c;k.l();){o=k.d
b.m(0,o==null?l.a(o):o,null)}}},
AR(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
a4===$&&A.i()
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
n=A.b([new A.dE(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.oR(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.w
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a5(k,d)
d.t()
d.t()
d.t()
d=d.V()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.t(c);d.l();){b=d.gn()
j.push(new A.dE(i.a,f,b))}B.a.C(n,j)}else if(s.b(c))if(c.u("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.w){d=d.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a5(k,d)
d.t()
d.t()
d.t()
d=d.V()}else d=a3}e.$2(j,d)}else if(c.u("K")){j=j?g.a:a3
B.a.p(q,new A.fI(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dE(q.length-1,d,j))}}for(a4=A.aB(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.l();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.be.O(0,a0.c.gbs()))continue
if(a1==null)throw A.f(B.ec)
if(k.u(a1)){a=k.h(0,a1)
a.toString
a=new A.a5(d,a)
a.t()
a.t()
a.t()
a=a.V()}else a=a3
a.toString
s.a(a)
a2=A.e1(m,l)
a2.C(0,a)
a2.cf(0,new A.oQ())
a8.m(0,a1,a2)}},
B4(c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=new A.pn(d4,d2),c3=t.S,c4=A.a0(c3),c5=A.aX(d3,c3),c6=A.a0(c3),c7=new A.pk(new A.po(),A.x(c3,t.dV),c9,new A.pj(c2),d0,A.x(c3,t.y),d2),c8=A.x(c3,t.X)
c3=t.K
s=A.x(c3,t.hC)
r=A.x(c3,t.gi)
q=A.a0(c3)
for(c3=d3.length,p=t.t,o=t.f,n=d2.b,m=t.G,l=d2.a,k=0;k<d3.length;d3.length===c3||(0,A.A)(d3),++k){j=d3[k]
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
if(a4.gL(a4))continue
if(n.u(j)){d=n.h(0,j)
d.toString
d=new A.a5(l,d)
d.t()
d.t()
d.t()
d=d.V()}else d=null
d.toString
a6=A.cv(o.a(d).h(0,"Contents"))
a7=d1.h(0,j)
if(a7==null)if(a5)a7=null
else{d=i.a
d=new A.v(a6,f?d:A.cv(d))
b=r.h(0,d)
if(b==null){b=new A.pp(i,d2,j,c9).$0()
r.m(0,d,b)
d=b}else d=b
a7=d}if(!q.p(0,new A.v(i.b,a7)))continue
d=A.b([],p)
for(b=i.b.gaJ(),b=b.gq(b),a0=!a5;b.l();){a8=b.gn()
a9=a8.a
e=a8.b
if(!a0||a7.v(0,a9))d.push(e)}c4.C(0,d)}for(c3=new A.a_(n,n.r,n.e,A.h(n).i("a_<1>")),p=t.j,n=c9==="Font",m=t.N,l=t.aA;c3.l();){d=c3.d
b0=A.b([new A.v(c2.$1(d),B.f)],l)
while(b=b0.length,b!==0){if(0>=b)return A.a(b0,-1)
b1=b0.pop()
b2=b1.a
b3=b1.b
if(n){b=J.u(b3)
b4=b.gk(b3)>1&&J.G(b.gI(b3),"ToUnicode")}else b4=!1
if(b4){b=J.u(b3)
b5=b.ah(b3,0,b.gk(b3)-1)}else b5=b3
if(o.b(b2)){b=A.b([],l)
for(a0=b2.gaJ(),a0=a0.gq(a0);a0.l();){a8=a0.gn()
b6=a8.a
b2=a8.b
a8=A.r(b3,m)
a8.push(A.N(b6))
b.push(new A.v(b2,a8))}B.a.C(b0,b)}else if(p.b(b2)){b=A.b([],l)
for(a0=J.t(b2);a0.l();){b7=a0.gn()
a8=A.r(b3,m)
a8.push("")
b.push(new A.v(b7,a8))}B.a.C(b0,b)}else if(b2 instanceof A.w){b8=c5.v(0,d)
b9=c6.v(0,d)
b=b2.a
if(d0.v(0,b)){if(b8){a0=J.u(b5)
a0=a0.gk(b5)===3&&a0.h(b5,0)==="Resources"&&a0.h(b5,1)===c9}else a0=!1
c0=!0
if(!a0)if(b9){a0=J.u(b5)
if(a0.gk(b5)!==1)a0=a0.gk(b5)===2&&a0.h(b5,0)===c9
else a0=c0
c0=a0}else c0=!1
if(!c0)c4.p(0,b)}else if(c6.v(0,b)){b=!1
if(b8){a0=J.u(b5)
if(a0.h(b5,0)==="Resources")if(a0.gk(b5)!==1)b=a0.gk(b5)===2&&a0.h(b5,1)===c9
else b=!0}if(!b)if(b9){b=J.u(b5)
b=b.gk(b5)===1&&b.h(b5,0)===c9
c1=b}else c1=!1
else c1=!0
if(!c1)return d0}}}}return c4},
wu(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.w)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gaP()
s=s.aM(s,a.gj_(),t.X).O(0,new A.qG())
break A}s=!1
break A}return s},
js:function js(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
rt:function rt(){},
oR:function oR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oQ:function oQ(){},
pn:function pn(a,b){this.a=a
this.b=b},
pj:function pj(a){this.a=a},
po:function po(){},
pk:function pk(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
pl:function pl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pm:function pm(a,b){this.a=a
this.b=b},
pp:function pp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qG:function qG(){},
tg(a,b,c,d,e,f,g,h,i,j){return new A.R(d,i,j,a,e,h,b,f,c,g)},
v7(a){var s,r,q
t.T.a(a)
s=a.e
r=s.length
if(2>=r)return A.a(s,2)
q=!1
if(s[2]>0){if(3>=r)return A.a(s,3)
if(s[3]>0){s=a.a
s=s!==32&&s!==160}else s=q}else s=q
return s},
iL(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(typeof n!=="number")return n.N()
if(typeof p!=="number")return A.C(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.N()
if(typeof o!=="number")return A.C(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.v(B.a.W(k,B.r),B.a.W(k,B.n))},
iK(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=A.Bd(a2),a=A.b([],t.c),a0=t.v,a1=A.b([],a0)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.A)(b),++r){q=b[r]
if(!q.gbP()&&!q.gfJ())a1.push(q)}s=t.B
p=t.S
o=A.x(s,p)
for(B.a.a8(a1,new A.qV()),s=A.a1(a1,0,s),n=J.t(s.a),m=s.b,s=new A.z(n,m,A.h(s).i("z<1>"));s.l();){l=s.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.L())
o.m(0,l.b,l.a)}k=new A.r0()
B.a.a8(a1,new A.qW(k))
j=A.b([],t.cU)
i=new A.lW(a3,A.x(p,t.fL))
for(h=0;h<a1.length;h=g){g=h+1
for(;;){s=a1.length
n=!1
if(g<s){if(!(g>=0))return A.a(a1,g)
s=k.$1(a1[g])
if(!(h>=0&&h<a1.length))return A.a(a1,h)
if(J.G(s,k.$1(a1[h]))){s=a1.length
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
B.a.a8(s,new A.qX())
B.a.p(j,A.yY(s,o))}for(a1=A.cG(j.length,p),a1=a1.gq(a1);a1.l();)B.a.C(a,A.An(j,a1.gn(),i))
if(a.length>5000)return null
e=A.b([],a0)
d=A.yI(a)
for(a0=b.length,r=0;r<b.length;b.length===a0||(0,A.A)(b),++r){q=b[r]
if(!q.gbP()&&!q.gfJ())continue
c=d.jp(q)
if(c!=null)J.b1(c,q)
else if(!q.gbP()&&q.r!=null)B.a.p(e,q)}B.a.C(a,A.Ao(e))
if(a.length>5000||B.a.O(a,new A.qY()))return null
a0=A.b([],t.D)
for(a1=a.length,r=0;r<a.length;a.length===a1||(0,A.A)(a),++r){c=a[r]
J.ue(c,new A.qZ())
a0.push(new A.b6(c))}B.a.a8(a0,new A.r_())
return a0},
Bd(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=A.x(t.S,t.H)
for(s=t.B,r=A.a1(a8,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.u;r.l();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.L())
m=n.a
l=n.b
if(J.hh(l.w)||l.r==null)continue
for(n=[m-1,m+1],k=n.length,j=l.gc8(),i=null,h=0,g=0;g<k;++g){f=n[g]
e=!0
if(f>=0){d=a8.length
if(f<d){if(!(f>=0&&f<d))return A.a(a8,f)
e=!a8[f].gjh()}}if(e)continue
if(!(f>=0&&f<a8.length))return A.a(a8,f)
c=A.iL(a8[f].r,j)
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
for(s=A.a1(a8,0,s),q=J.t(s.a),p=s.b,s=new A.z(q,p,A.h(s).i("z<1>"));s.l();){o=s.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.L())
m=o.a
l=o.b
if(a7.u(m)){o=a7.h(0,m)
o.toString
o=l.iX(o)}else o=l
r.push(o)}s=r}return s},
yY(a,b){var s=t.gp,r=t.B
r=new A.fW(a,A.b([],s),A.b([],s),A.x(r,t.g),A.b([],t.u),A.x(r,t.S))
r.hf(a,b)
return r},
vl(a,b,c){var s=a.a,r=b.a,q=c*0.2
return Math.abs(s[5]-r[5])>q||Math.abs(s[0]-r[0])>q},
yZ(a){var s=new A.lB(a)
return s.$1(A.BZ())&&!s.$1(A.wM())&&!s.$1(A.wL())},
An(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=t.ho
q=A.b([],r)
p=A.b([],r)
for(r=s.a,o=r.length,n=t.v,m=t.o1,l=p.$flags|0,k=t.dL,j=t.cL,i=0;i<r.length;r.length===o||(0,A.A)(r),++i){h=r[i]
g=m.a(new A.od(h))
l&1&&A.k(p,16)
B.a.f1(p,g,!0)
f=A.us(new A.U(p,m.a(new A.oe(h)),k),j)
if(f!=null&&!A.Ag(a,b,f,h,c)){B.a.p(f.b,h)
f.c=Math.max(f.c,h.gbh())}else{B.a.af(p,f)
B.a.p(q,new A.co(s,A.b([h],n),h.gbh()))
B.a.p(p,B.a.gI(q))}}r=A.b([],t.c)
for(o=q.length,i=0;i<q.length;q.length===o||(0,A.A)(q),++i)B.a.C(r,A.B1(s,q[i].b))
return r},
Ag(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(!(a0>=0&&a0<a.length))return A.a(a,a0)
s=a[a0]
r=B.a.gI(a1.b)
q=Math.max(r.f,a2.f)
p=s.cW(r,a2,a1.c)
if(a3.jf(a2,a1.c,p>=0.45))return!0
if(A.A7(a,a0,a1.c,a2))return!0
o=p>=0.35
if(o){n=s.w
m=n.h(0,r)
m.toString
n=n.h(0,a2)
n.toString
l=p>=0.6?0:5
if(Math.abs(m-n)>l)return!0
if(p<0.6&&s.ji(p))return!1}k=s.f.h(0,a2)
if(k==null)return!1
for(n=q*12,m=a2.d,j=0,i=0,h=0,g=0;g<2;++g){f=B.b1[g]
e=a0+f
for(;;){if(!(e>=0&&e<a.length&&Math.abs(e-a0)<=3))break
if(!(e>=0&&e<a.length))return A.a(a,e)
d=a[e]
l=d.a
if(Math.abs(B.a.gJ(l).d-m)>0.02)break
if(Math.abs(B.a.gJ(l).gan()-a2.gan())>n)break
c=d.j7(k,q)
b=d.j5(k,q)
if(c)++j
if(b)++i
if(c||b)++h
if(o)l=j===2||i===2
else l=h===3
if(l)return!0
e+=f}}return!1},
A7(a,b,c,d){var s,r,q,p,o,n,m,l=d.f,k=l*0.1
for(s=c-k,l*=0.6,r=d.d,q=0;q<2;++q){p=B.b1[q]
o=b+p
for(;;){if(!(o>=0&&o<a.length&&Math.abs(o-b)<=20))break
if(!(o>=0&&o<a.length))return A.a(a,o)
n=a[o]
m=n.a
if(Math.abs(B.a.gJ(m).d-r)>0.02)break
if(Math.abs(B.a.gJ(m).gan()-d.gan())>l)break
if(n.j4(s,d.gb_()+k))return!0
o+=p}}return!1},
B1(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b([],t.u),a1=B.a.gJ(a3).gbh()
for(s=A.a1(a3,0,t.B).au(0,1),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.L())
o=p.b
p=p.a-1
if(!(p>=0&&p<a3.length))return A.a(a3,p)
B.a.p(a0,a2.cW(a3[p],o,a1))
a1=Math.max(a1,o.gbh())}if(B.a.a5(a0,new A.pf()))return A.b([a3],t.c)
n=new A.pd()
m=n.$1(a0)
s=A.H(a3)
l=n.$1(new A.bi(a3,s.i("d<e>(1)").a(a2.gjv()),s.i("bi<1,e>")))
k=new A.pg()
s=t.v
j=A.b([A.b([B.a.gJ(a3)],s)],t.c)
for(r=A.a1(a0,0,t.i),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),i=J.u(m),h=J.u(l);r.l();){g=r.c
g=g>=0?new A.v(p+g,q.gn()):A.q(A.L())
f=g.b
e=i.gk(m)+h.gk(l)-1
d=f*0.7
c=k.$2(l,d)
d=k.$2(m,d)
if(typeof d!=="number")return d.N()
b=d+c-1
if(!(e>=2&&i.gJ(m)>f*0.9&&i.gI(m)<f*1.1&&h.gk(l)===0))a=(b>=3||c>0)&&b*3>=e*2
else a=!0
d=f<0.6||a
g=g.a+1
if(d){d=B.a.gI(j)
if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(d,a3[g])}else{if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(j,A.b([a3[g]],s))}}return j},
ct(a,b,c){var s,r,q=a.length
for(s=0;s<q;){r=B.b.a3(s+q,2)
if(!(r<a.length))return A.a(a,r)
if(b.$1(a[r]))s=r+1
else q=r}return s},
yI(a){var s,r,q,p,o,n,m,l=A.b([],t.iP)
for(s=a.length,r=t.i,q=0;q<a.length;a.length===s||(0,A.A)(a),++q){p=a[q]
o=J.a7(p)
n=o.gJ(p)
m=o.aM(p,new A.la(),r).W(0,B.r)
l.push(new A.fQ([o.aM(p,new A.lb(),r).W(0,B.n),n,p,m]))}B.a.a8(l,new A.lc())
return new A.l9(l,B.a.bG(a,0,new A.ld(),r))},
Ao(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.c)
for(s=a.length,r=t.v,q=t.hI,p=0;p<a.length;a.length===s||(0,A.A)(a),++p){o=a[p]
n=A.jl(i,q)
m=!1
if(n!=null){l=J.a7(n)
if(Math.abs(l.gI(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gI(n).gan()-o.gan())<0.15*k){j=o.gaE()
k=Math.max(j.a,l.gI(n).gaE().a)-Math.min(j.b,l.gI(n).gaE().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.b1(n,o)
else B.a.p(i,A.b([o],r))}return i},
dL(a){var s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
nZ(a){var s
A.m(a)
s=!0
if(!(a>=1424&&a<=2303&&!A.vP(a)))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
vP(a){var s=!0
if(!(a>=48&&a<=57))if(!(a>=1632&&a<=1641))s=a>=1776&&a<=1785
return s},
o_(a){var s
A.m(a)
s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.dL(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
vk(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.iL(o,b.gc8())
s.toString
break A}s=a.c
r=a.d
r=new A.v(b.bf(s,r),b.bf(s,r))
s=r
break A}return s},
ts(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
vS(a){var s
A.m(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
Cj(a){var s,r,q,p,o,n,m,l,k,j=A.w4(a),i=j.c,h=j.b
if(!j.a)return new A.v("",h)
s=new A.rC()
r=A.H(i)
q=r.i("U<1>")
r=A.r(new A.U(i,r.i("l(1)").a(new A.rB(s)),q),q.i("d.E"))
p=A.B_(r,a)
o=new A.b8("")
for(r=i.length,n=!1,m=0,l=0;l<i.length;i.length===r||(0,A.A)(i),++l){k=i[l]
n=n||k.x||s.$1(k)
if(s.$1(k))continue
if(m>0){q=p.h(0,m)
if(q==null)q=n?1:0
q=B.h.a2(" ",q)
o.a+=q}q=A.bK(k.y,0,null)
o.a+=q;++m
n=!1}return new A.v(B.h.cg(o.B(0)),h)},
B_(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
if(a7.length===0)return B.b5
s=a8.a
r=t.i
q=J.a7(s)
p=q.aM(s,new A.pa(),r).W(0,B.n)
o=t.cb
n=A.r(A.a1(a7,0,t.x),o)
B.a.a8(n,new A.pb())
m=A.b([0],t.u)
l=B.a.gJ(n).b.c
for(k=A.aP(n,1,null,A.H(n).c),j=k.$ti,k=new A.as(k,k.gk(0),j.i("as<Z.E>")),j=j.i("Z.E");k.l();){i=k.d
h=(i==null?j.a(i):i).b
B.a.p(m,(h.b-l)/p)
l=Math.max(l,h.c)}if(!B.a.O(m,new A.pc()))return B.b5
k=a7.length
j=t.S
g=A.bV(k,0,!1,j)
for(o=A.a1(n,0,o),n=J.t(o.a),i=o.b,o=new A.z(n,i,A.h(o).i("z<1>"));o.l();){f=o.c
f=f>=0?new A.v(i+f,n.gn()):A.q(A.L())
B.a.m(g,f.b.a,f.a)}o=a7.length+1
e=A.bV(o,0,!1,j)
n=a7.length+1
d=A.bV(n,0,!1,j)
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
B.a.m(d,a,d[a]-c)}a0=q.gJ(s).y.a==="fixed"?0.6:0.25
a1=A.x(j,j)
for(s=A.a1(m,0,r),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),a2=0,a3=0,a4=0;s.l();){k=s.c
k=k>=0?new A.v(q+k,r.gn()):A.q(A.L())
a5=k.a
a6=k.b
if(!(a5>=0&&a5<o))return A.a(e,a5)
a2+=e[a5]
if(!(a5<n))return A.a(d,a5)
a3+=d[a5]
if(a6>1.3&&a2===1&&a4<=1e4){k=B.c.ar(Math.min(1000,a6/a0))
a1.m(0,a3,k)
a4+=k}}return a1},
wB(a){var s=A.w4(a).c,r=A.H(s)
return new A.V(s,r.i("+box,ids,isAfterGap,text(j<e>,j<c>,l,n)(1)").a(new A.r2()),r.i("V<1,+box,ids,isAfterGap,text(j<e>,j<c>,l,n)>"))},
w4(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=a8.a,a7=A.r(a6,t.B)
B.a.a8(a7,new A.oJ())
s=t.t
r=A.b([],s)
for(q=a7.length,p=0;p<a7.length;a7.length===q||(0,A.A)(a7),++p)for(o=J.t(a7[p].w);o.l();)r.push(o.gn().a)
q=t.gw
o=t.fT
n=new A.U(r,q.a(A.wM()),o).gk(0)
m=new A.U(r,q.a(A.wL()),o).gk(0)
l=m>n
o=t.jN
k=A.b([],o)
for(r=a7.length,q=m>0,p=0;p<a7.length;a7.length===r||(0,A.A)(a7),++p){j=a7[p]
for(i=J.t(j.w),h=j.a,g=null,f=null;i.l();){e=i.gn()
d=!1
if(q)if(g!=null)if(e.a===32){d=e.e
if(2>=d.length)return A.a(d,2)
d=d[2]===0}if(d){f=B.a.gI(k)
continue}c=!1
if(g!=null)if(f==null){if(g.c===e.c)if(g.d===e.d)d=g.b===e.b-1||A.dL(g.a)||A.dL(e.a)
else d=c
else d=c
c=d}if(c)B.a.gI(k).jj(0,e,j)
else{b=A.vk(e,j)
d=A.b([h],s)
a=e.b
a=new A.af(e,b.a,b.b,d,a,a,e.f,A.b([A.ts(e.a)],s))
a.w=f
B.a.p(k,a)}g=e
f=null}}a7=A.b([],o)
for(s=k.length,p=0;r=k.length,p<r;k.length===s||(0,A.A)(k),++p){a0=k[p]
if(B.a.a5(a0.y,A.C_()))a7.push(a0)}a1=r!==0&&!J.bs(a6,new A.oK())
s=A.b([],t.u)
for(r=J.a7(a6),q=r.gq(a6);q.l();){o=q.gn()
if(o.gbP()&&J.hg(o.w))s.push(o.gaE().a)}B.a.aX(s)
a2=r.aM(a6,new A.oL(),t.i).W(0,B.n)
if(m===0){for(a3=1;a3<a7.length;++a3){a6=a7[a3]
a6.x=A.vL(a7[a3-1],a6,a2,!1)}a4=a7}else{a4=A.zZ(a7,s,a2,l)
for(a6=A.a1(a4,0,t.x),a7=J.t(a6.a),s=a6.b,a6=new A.z(a7,s,A.h(a6).i("z<1>"));a6.l();){r=a6.c
r=r>=0?new A.v(s+r,a7.gn()):A.q(A.L())
a3=r.a
a0=r.b
a5=!0
if(a3!==0)if(!a0.x){r=a3-1
if(!(r>=0&&r<a4.length))return A.a(a4,r)
r=a4[r].a.a
r=r===32||r===160||r===9
a5=r}if(a5&&B.a.gJ(a0.y)===8221)B.a.sJ(a0.y,8220)}}return new A.fK(a1,l,a4)},
vL(a,b,c,d){var s,r,q,p
if(a.gbH()||b.gbH())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.e<b.e?new A.v(a,b):new A.v(b,a)
q=r.b
if(q.e!==r.a.f+1)return s>c*0.25
if(B.a.O(A.b([a,b],t.jN),new A.o0())&&d)return s>c*0.2
if(q.r)p=s>c*(d?0.1:0.05)
else p=!1
return p},
tY(a){var s
A.m(a)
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
zq(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.ad((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.e-b.e},
AD(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.ct(a,new A.op(b),t.x),i=j-1,h=a.length,g=c/2,f=null,e=1/0,d=1/0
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
zZ(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=t.jN,a3=A.b([],a2),a4=A.b([],a2)
for(s=a5.length,r=0;r<a5.length;a5.length===s||(0,A.A)(a5),++r){q=a5[r]
B.a.p(A.dL(q.a.a)?a4:a3,q)}s=t.ar
p=A.r(new A.U(a3,t.gx.a(new A.o4()),s),s.i("d.E"))
B.a.a8(p,A.wK())
if(p.length===0)return a5
s=A.H(p)
o=new A.V(p,s.i("e(1)").a(new A.o5()),s.i("V<1,e>")).W(0,B.n)
B.a.a8(a4,new A.o6())
for(s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.A)(a4),++r){n=a4[r]
m=A.AD(p,(n.b+n.c)/2,o)
B.a.C(m.y,n.y)
B.a.C(m.d,n.d)}B.a.a8(a3,A.wK())
s=A.b([],t.oa)
for(l=a3.length,r=0;k=a3.length,r<k;a3.length===l||(0,A.A)(a3),++r){k=a3[r].a.a
if(A.nZ(k))k=!0
else{j=!0
if(!A.o_(k))if(!(k>=48&&k<=57))if(!(k>=1632&&k<=1641))k=k>=1776&&k<=1785
else k=j
else k=j
else k=j
k=k?!1:null}s.push(k)}i=A.bV(k,!1,!1,t.y)
h=0
for(;;){l=s.length
if(!(h<l&&a8))break
g=h
for(;;){if(g<l){if(!(g>=0))return A.a(s,g)
j=s[g]!==!0}else j=!1
if(!j)break;++g}if(!B.a.O(B.a.ah(a3,h,g),new A.o7()))B.a.aC(i,h,g,!0)
h=g+1}for(h=0;l=s.length,h<l;++h){if(!(h>=0))return A.a(s,h)
if(s[h]!=null)continue
g=h
for(;;){j=g<l
if(!(j&&s[g]==null))break;++g}f=h>0?s[h-1]:a8
e=j?s[g]:a8
if(!(h<k))return A.a(i,h)
d=i[h]&&B.a.O(B.a.ah(a3,h,g),new A.o8())
B.a.aC(s,h,g,f==e&&!d?f:a8)
h=g-1}c=new A.oa(a6,a7,a6.length!==0||B.a.O(a3,new A.o9()))
b=A.b([],t.iX)
for(h=0;h<a3.length;++h){if(!(h<s.length))return A.a(s,h)
l=s[h]
l.toString
if(l){j=a3[h].y
if(0>=j.length)return A.a(j,0)
B.a.m(j,0,A.tY(j[0]))}if(h>0){j=h-1
a=a3.length
if(!(j<a))return A.a(a3,j)
j=a3[j]
if(!(h<a))return A.a(a3,h)
a0=c.$2(j,a3[h])}else a0=!1
if(h!==0){j=s.length
if(!(h<j))return A.a(s,h)
a=s[h]
a1=h-1
if(!(a1>=0&&a1<j))return A.a(s,a1)
if(a==s[a1]){j=!1
if(a0)if(!l){if(!(h<k))return A.a(i,h)
j=i[h]}}else j=!0}else j=!0
if(j){if(!(h<a3.length))return A.a(a3,h)
B.a.p(b,new A.fH(a0,A.b([a3[h]],a2)))}else{j=a3.length
if(l){a=h-1
if(!(a>=0&&a<j))return A.a(a3,a)
a=a3[a]
j=a}else{if(!(h<j))return A.a(a3,h)
j=a3[h]}j.x=a0
if(l){l=B.a.gI(b)
if(!(h<a3.length))return A.a(a3,h)
B.a.dY(l.b,0,a3[h])}else{l=B.a.gI(b)
if(!(h<a3.length))return A.a(a3,h)
B.a.p(l.b,a3[h])}}}for(h=1;h<b.length;++h){s=B.a.gJ(b[a8?h-1:h].b)
if(!(h<b.length))return A.a(b,h)
s.x=b[h].a}a2=A.b([],a2)
s=J.t(a8?new A.b5(b,t.l_):b)
while(s.l())B.a.C(a2,s.gn().b)
return a2},
av:function av(a,b,c,d,e,f){var _=this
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
k9:function k9(a){this.a=a},
k7:function k7(){},
k8:function k8(a){this.a=a},
ka:function ka(){},
kf:function kf(){},
kb:function kb(){},
kc:function kc(){},
kd:function kd(a){this.a=a},
ke:function ke(){},
b6:function b6(a){this.a=a},
k_:function k_(a){this.a=a},
k0:function k0(a){this.a=a},
k1:function k1(){},
k2:function k2(){},
k3:function k3(){},
k4:function k4(){},
k5:function k5(){},
k6:function k6(){},
qV:function qV(){},
r0:function r0(){},
qW:function qW(a){this.a=a},
qX:function qX(){},
qY:function qY(){},
qU:function qU(){},
qZ:function qZ(){},
r_:function r_(){},
fW:function fW(a,b,c,d,e,f){var _=this
_.a=a
_.c=_.b=$
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f},
lE:function lE(){},
lF:function lF(){},
lG:function lG(){},
lH:function lH(){},
lI:function lI(){},
lJ:function lJ(a){this.a=a},
lQ:function lQ(a,b){this.a=a
this.b=b},
lR:function lR(a,b){this.a=a
this.b=b},
lS:function lS(a,b,c){this.a=a
this.b=b
this.c=c},
lN:function lN(a,b){this.a=a
this.b=b},
lO:function lO(a,b){this.a=a
this.b=b},
lP:function lP(a,b){this.a=a
this.b=b},
lB:function lB(a){this.a=a},
lD:function lD(a){this.a=a},
lC:function lC(a){this.a=a},
lK:function lK(a){this.a=a},
lL:function lL(a){this.a=a},
lM:function lM(a){this.a=a},
lT:function lT(a){this.a=a},
lU:function lU(a){this.a=a},
lV:function lV(a,b){this.a=a
this.b=b},
od:function od(a){this.a=a},
oe:function oe(a){this.a=a},
pf:function pf(){},
pd:function pd(){},
pe:function pe(){},
pg:function pg(){},
ph:function ph(a){this.a=a},
co:function co(a,b,c){this.a=a
this.b=b
this.c=c},
lW:function lW(a,b){this.a=a
this.b=b
this.c=0},
lX:function lX(){},
lY:function lY(a){this.a=a},
l9:function l9(a,b){this.a=a
this.b=b},
la:function la(){},
lb:function lb(){},
lc:function lc(){},
ld:function ld(){},
le:function le(a,b,c){this.a=a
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
_.y=h},
rC:function rC(){},
rD:function rD(){},
rB:function rB(a){this.a=a},
pa:function pa(){},
pb:function pb(){},
pc:function pc(){},
r2:function r2(){},
oJ:function oJ(){},
oK:function oK(){},
oL:function oL(){},
o0:function o0(){},
op:function op(a){this.a=a},
o4:function o4(){},
o5:function o5(){},
o6:function o6(){},
o7:function o7(){},
o8:function o8(){},
o9:function o9(){},
oa:function oa(a,b,c){this.a=a
this.b=b
this.c=c},
ob:function ob(a){this.a=a},
yt(a,b,c,d){var s,r=A.iK(b,B.ar)
if(r==null)r=B.a4
s=A.H(b)
return new A.fj(r,A.v5(new A.V(b,s.i("j<av>(1)").a(new A.jT()),s.i("V<1,j<av>>"))),a,A.v5(d),c)},
v5(a){var s,r,q,p,o=A.b([],t.b)
for(s=J.t(a);s.l();)for(r=J.t(s.gn());r.l();){q=r.gn().e
p=q.length
if(2>=p)return A.a(q,2)
if(q[2]>0){if(3>=p)return A.a(q,3)
p=q[3]>0}else p=!1
if(p)o.push(q)}return o},
Bo(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Annots",e={},d=a5.h(0,f),c=d instanceof A.w,b=c?a1.h(0,d.a):d,a=t.j
if(!a.b(b))return
s=a6.h(0,a4)
s.toString
s=t.f.a(s).h(0,f)
if(s instanceof A.w)s=a6.h(0,s.a)
s.toString
a.a(s)
a=A.x(t.S,t.hv)
for(r=A.a1(s,0,t.z),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.G,n=a6.b,m=a6.a;r.l();){l=r.c
l=l>=0?new A.v(p+l,q.gn()):A.q(A.L())
k=l.b
if(k instanceof A.w){j=k.a
if(n.u(j)){j=n.h(0,j)
j.toString
j=new A.a5(m,j)
j.t()
j.t()
j.t()
j=j.V()
i=j}else i=null}else i=k
if(o.b(i)){j=J.G(i.h(0,"Subtype"),"/Link")
h=i}else{h=null
j=!1}if(j)a.m(0,l.a,A.AJ(a6,h,a2))}a.cf(0,new A.pQ())
if(a.a===0)return
g=a7.$0()
e.a=0
r=A.r(b,t.X)
e.b=!0
a.aa(0,new A.pR(e,a1,b,a6,s,g,a3,new A.pT(e),a2,a0,r))
if(e.b)return
B.a.cf(r,new A.pS())
if(c)a0.m(0,d.a,r)
else a5.m(0,f,r)},
AJ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h="QuadPoints",g={},f=new A.oF(a),e=new A.oD(c),d=f.$1(b.h(0,"Rect"))
if(d==null||J.a8(d)!==4)return B.a3
s=e.$1(d)
r=f.$1(b.h(0,h))
if(r!=null){q=J.u(r)
q=q.gk(r)===0||B.b.ag(q.gk(r),8)!==0}else q=!0
if(q)return A.b([new A.cp(s,null)],t.J)
q=A.b([],t.kJ)
for(p=J.u(r),o=t.j,n=a.b,m=a.a,l=0;l<p.gk(r);l=k){k=l+8
j=e.$1(p.ah(r,l,k))
i=b.h(0,h)
if(i instanceof A.w){i=i.a
if(n.u(i)){i=n.h(0,i)
i.toString
i=new A.a5(m,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null}i.toString
q.push(new A.cp(j,J.xC(o.a(i),l,k)))}g.a=g.b=g.c=g.d=null
p=J.u(s)
o=p.gk(s)===4
if(o){g.d=p.h(s,0)
g.c=p.h(s,1)
g.b=p.h(s,2)
g.a=p.h(s,3)}if(!o)throw A.f(A.M("Pattern matching error"))
return B.a.a5(q,new A.oE(g))?q:A.b([new A.cp(s,null)],t.J)},
zx(a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=J.u(a9),a5=a4.gk(a9),a6=b0.r
if(a6===$)a6=b0.r=b0.c.length+b0.e.length+(b0.d.length+b0.f.length+b0.a.length)*5
b2.$1(a5*a6+b1.length)
s=new A.n5(a9)
a5=b0.c
r=A.H(a5)
q=r.i("U<1>")
p=A.r(new A.U(a5,r.i("l(1)").a(s),q),q.i("d.E"))
a5=b0.d
r=A.H(a5)
o=new A.U(a5,r.i("l(1)").a(new A.n_(a9)),r.i("U<1>"))
n=B.a.O(a5,new A.n0(a9))
if(p.length===0&&!o.gq(0).l()&&!n)return a3
a5=b0.e
r=A.H(a5)
q=r.i("U<1>")
m=A.r(new A.U(a5,r.i("l(1)").a(s),q),q.i("d.E"))
a5=t.b
r=A.b([],a5)
for(q=b0.f,l=q.length,k=0;k<q.length;q.length===l||(0,A.A)(q),++k){j=q[k]
if(a4.O(a9,new A.n1(j)))r.push(j)}if(r.length===0){a4=m.length
a4=a4*10>p.length+a4}else a4=!0
if(a4){if(!o.gq(0).l()){a4=p.length
a4=a4*10<=a4+m.length}else a4=!1
if(a4)return a3
a4=A.r(m,t.H)
B.a.C(a4,r)
return A.zD(a9,a4)}if(p.length===0)return B.a3
a4=A.b([],t.D)
for(r=b0.a,q=r.length,k=0;k<r.length;r.length===q||(0,A.A)(r),++k){i=r[k]
if(J.bs(i.a,new A.n2(s)))a4.push(i)}a5=A.b([],a5)
for(r=a4.length,k=0;k<a4.length;a4.length===r||(0,A.A)(a4),++k)for(q=J.t(a4[k].a);q.l();){l=q.gn().r
if(l!=null)a5.push(l)}if(a5.length===0)return B.a3
h=A.mF(a5)
a5=A.b([],t.nk)
for(r=b1.length,k=0;k<b1.length;b1.length===r||(0,A.A)(b1),++k){i=b1[k]
if(A.mE(i.b,h)>0)a5.push(i)}B.a.a8(a5,new A.n3(h))
if(a5.length===0)return B.a3
g=a8.h(0,"A")
if(g instanceof A.w)g=a7.h(0,g.a)
r=t.f.b(g)
if(r?J.G(g.h(0,"S"),"/GoTo"):a8.u("Dest"))return a3
if(r){r=g.h(0,"URI")
f=A.ze(r instanceof A.w?a7.h(0,r.a):r)}else f=a3
if(B.a.O(a4,new A.n4()))e=""
else{r=A.b([],t.s)
for(q=a4.length,k=0;k<a4.length;a4.length===q||(0,A.A)(a4),++k){i=a4[k]
for(l=b0.giw().h(0,i),d=l.length,c=0;c<l.length;l.length===d||(0,A.A)(l),++c){b=l[c].a
a=b[3]
a0=b[2]
if(s.$1(b[0]))r.push((a0?" ":"")+a)}}e=B.a.cS(r)}a4=A.b([e],t.s)
if(f!=null)a4.push(f)
r=a4.length
k=0
for(;k<a4.length;a4.length===r||(0,A.A)(a4),++k){a1=a4[k]
b2.$1(a1.length*B.a.gJ(a5).z.length)
a2=A.AI(a1,B.a.gJ(a5))
if(a2!=null)return A.b([new A.cp(a2,a3)],t.J)}return B.a3},
zD(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=t.J,a=A.b([],b)
for(s=J.a7(a0),r=s.gq(a0);r.l();){q=r.gn()
if(B.a.O(a1,new A.nw(q)))a.push(q)}if(s.gk(a0)>1&&a.length!==0)return a.length<s.gk(a0)?a:c
p=A.mF(a1)
o=c
n=c
m=c
l=p[0]
o=p[1]
n=p[2]
m=p[3]
a=A.b([],t.b)
for(s=s.gq(a0);s.l();)a.push(s.gn().a)
k=A.mF(a)
j=c
i=c
h=c
g=k[0]
j=k[1]
i=k[2]
h=k[3]
if(typeof l!=="number")return l.aB()
f=Math.max(l-1,A.aQ(g))
if(typeof o!=="number")return o.aB()
e=Math.max(o-1,A.aQ(j))
if(typeof n!=="number")return A.C(n)
if(typeof g!=="number")return g.N()
if(typeof i!=="number")return A.C(i)
d=Math.min(l+n+1,g+i)
if(typeof m!=="number")return A.C(m)
if(typeof j!=="number")return j.N()
if(typeof h!=="number")return A.C(h)
return A.b([new A.cp(A.b([f,e,d-f,Math.min(o+m+1,j+h)-e],t.u),c)],b)},
AI(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=B.h.ec(B.h.cg(a),A.ad("\\s+",!0,!1,!1)),f=A.H(g)
g=new A.U(g,f.i("l(1)").a(new A.oy()),f.i("U<1>"))
f.i("n(1)").a(A.wj())
if(g.gL(0))return null
s=new A.b8("")
r=A.b([],t.t)
for(q=b.z,p=A.a1(q,0,t.ce),o=J.t(p.a),n=p.b,p=new A.z(o,n,A.h(p).i("z<1>")),m=t.S;p.l();){l=p.c
l=l>=0?new A.v(n+l,o.gn()):A.q(A.L())
k=l.b.a[3]
s.a+=k
B.a.C(r,A.bV(k.length,l.a,!1,m))}j=A.ad("(?<![\\p{L}\\p{N}\\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?"+new A.bH(g,A.wj(),f.i("bH<1,n>")).ao(0,"\\s*")+"(?!/?[\\p{L}\\p{N}\\p{M}@_%+=&#~-]|[.:?][\\p{L}\\p{N}])",!1,!1,!0).cL(s.B(0))
if(j==null)return null
g=j.b.index
f=r.length
if(!(g>=0&&g<f))return A.a(r,g)
g=r[g]
p=j.gbM()-1
if(!(p>=0&&p<f))return A.a(r,p)
i=B.a.ah(q,g,r[p]+1)
p=A.H(i)
g=p.i("e(1)")
p=p.i("V<1,e>")
h=new A.V(i,g.a(new A.oz()),p).W(0,B.r)
q=b.b
if(1>=q.length)return A.a(q,1)
f=q[1]
p=new A.V(i,g.a(new A.oA()),p).W(0,B.n)
if(3>=q.length)return A.a(q,3)
return A.b([h,f,p-h,q[3]],t.u)},
ze(a){var s,r,q,p,o,n,m
if(typeof a!="string"||a.length<2)return null
s=B.h.b9(a,1,a.length-1)
if(B.h.d4(a,"<")){r=A.b([],t.t)
for(q=A.ad("[0-9a-fA-F]{2}",!0,!1,!1).cA(0,s),q=new A.eb(q.a,q.b,q.c),p=t.lu;q.l();){o=q.d
n=(o==null?p.a(o):o).b
if(0>=n.length)return A.a(n,0)
n=n[0]
n.toString
r.push(A.br(n,16))}m=A.bK(r,0,null)}else m=A.Cd(s,A.ad("\\\\([0-7]{1,3}|.)",!0,!0,!1),t.jt.a(t.po.a(new A.mD())),null)
return B.h.fR(B.h.fR(m,A.ad("^(https?://|mailto:)",!1,!1,!1),""),A.ad("/$",!0,!1,!1),"")},
AO(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=A.b([],t.b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.A)(a),++r)d.push(a[r].a)
q=A.mF(d)
p=e
o=e
n=e
m=q[0]
p=q[1]
o=q[2]
n=q[3]
l=b.bj(m,p)
k=l.a
j=l.b
if(typeof m!=="number")return m.N()
if(typeof o!=="number")return A.C(o)
if(typeof p!=="number")return p.N()
if(typeof n!=="number")return A.C(n)
i=b.bj(m+o,p+n)
h=i.a
g=i.b
d=A.b([],t.s)
for(s=[Math.min(k,h),Math.min(j,g),Math.max(k,h),Math.max(j,g)],f=s.length,r=0;r<f;++r)d.push(B.c.aD(s[r],3))
return d},
vU(a,b){var s=J.u(b),r=J.u(a),q=s.h(b,0)+s.h(b,2)/2-r.h(a,0),p=s.h(b,1)+s.h(b,3)/2-r.h(a,1)
return q>=0&&p>=0&&q<=r.h(a,2)&&p<=r.h(a,3)},
mE(a,b){var s=J.u(a),r=J.u(b)
return Math.max(0,Math.min(s.h(a,0)+s.h(a,2),r.h(b,0)+r.h(b,2))-Math.max(s.h(a,0),r.h(b,0)))*Math.max(0,Math.min(s.h(a,1)+s.h(a,3),r.h(b,1)+r.h(b,3))-Math.max(s.h(a,1),r.h(b,1)))},
p4(a,b){var s=J.u(a),r=s.h(a,2)*s.h(a,3)
return r===0?0:A.mE(a,b)/r},
mF(a){var s,r,q=A.H(a),p=q.i("e(1)")
q=q.i("V<1,e>")
s=new A.V(a,p.a(new A.mG()),q).W(0,B.r)
r=new A.V(a,p.a(new A.mH()),q).W(0,B.r)
return A.b([s,r,new A.V(a,p.a(new A.mI()),q).W(0,B.n)-s,new A.V(a,p.a(new A.mJ()),q).W(0,B.n)-r],t.u)},
fj:function fj(a,b,c,d,e){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=$},
jT:function jT(){},
pQ:function pQ(){},
pT:function pT(a){this.a=a},
pR:function pR(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
pP:function pP(){},
pS:function pS(){},
oF:function oF(a){this.a=a},
oG:function oG(){},
oD:function oD(a){this.a=a},
oE:function oE(a){this.a=a},
n5:function n5(a){this.a=a},
n6:function n6(a){this.a=a},
n_:function n_(a){this.a=a},
mZ:function mZ(a){this.a=a},
n0:function n0(a){this.a=a},
mY:function mY(a){this.a=a},
n1:function n1(a){this.a=a},
n2:function n2(a){this.a=a},
mX:function mX(a){this.a=a},
n3:function n3(a){this.a=a},
n4:function n4(){},
mW:function mW(){},
nw:function nw(a){this.a=a},
oy:function oy(){},
oz:function oz(){},
oA:function oA(){},
mD:function mD(){},
mG:function mG(){},
mH:function mH(){},
mI:function mI(){},
mJ:function mJ(){},
wS(a,b,c){var s,r,q,p,o,n,m,l,k=A.by(a),j=A.a0(t.S)
for(s=k.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a5(p,n)
n.t()
n.t()
n.t()
m=n.V()}else m=null
if(q.b(m)&&B.dM.v(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.by(b.$0())
return A.wd(k,l,new A.rw(k,j,c,l))},
C6(a,b){var s=A.by(a),r=s.b
if(!new A.a9(r,A.h(r).i("a9<1>")).O(0,new A.ru(s)))return a
return A.wd(s,A.by(b.$0()),new A.rv())},
wd(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.x(d,c),a=A.a0(d)
for(s=a0.b,r=A.h(s),q=new A.a_(s,s.r,s.e,r.i("a_<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a5(m,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.u(k)){j=n.h(0,k)
j.toString
j=new A.a5(l,j)
j.t()
j.t()
j.t()
h=j.V()}else h=null
if(!o.b(i)||!J.G(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.vZ(a0,i)
f=a2.$3(i,g,A.vZ(a1,h))
if(A.cv(f)===A.cv(g))continue
j=A.e1(p,c)
j.C(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cK(f,a)}if(b.a===0)return m
d=A.x(d,t._)
e=new A.c6(d)
e.fi(0,a0,b)
for(c=r.i("a9<1>"),c=a.bt(A.aX(new A.a9(s,c),c.i("d.E"))),c=A.aB(c,c.r,A.h(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.u(p)){o=n.h(0,p)
o.toString
o=new A.a5(l,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.m(0,p,A.b([A.a2(l,o,m)],q))}}d=a0.d
d===$&&A.i()
return e.aV(d)},
vZ(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.w){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.w){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.z},
Aw(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.w)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.t(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.w){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a5(p,n)
n.t()
n.t()
n.t()
n=n.V()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
rw:function rw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ru:function ru(a){this.a=a},
rv:function rv(){},
wI(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.a0(t.S),h=a.d
h===$&&A.i()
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
m=new A.a5(p,m)
m.t()
m.t()
m.t()
l=m.V()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.w){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a5(p,m)
m.t()
m.t()
m.t()
m=m.V()
k=m}else k=null}if(h.b(k))B.a.C(r,J.xw(k))
else B.a.p(j,o)}return j},
wC(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.w){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.w){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.z},
t9(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.w)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.t(r),o=a.b,n=a.a;p.l();){m=p.gn()
if(m instanceof A.w){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a5(n,l)
l.t()
l.t()
l.t()
l=l.V()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.q(B.em))}else{k=f.h(0,g)
if(k instanceof A.w){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dx($.dO())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.A)(q),++h){i.p(0,A.Cm(a,q[h],Math.max(0,33554432-i.gk(0))))
i.iF(10)}f=c==null?A.wC(a,f):c
s=t.N
q=t.y
return new A.lw(a,f,new A.hX(i.bi()),A.x(s,q),A.x(s,q)).js()},
jy:function jy(a,b,c){this.a=a
this.b=b
this.c=c},
df:function df(a,b,c,d,e,f,g,h,i,j){var _=this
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
jG:function jG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lw:function lw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=d
_.r=e},
lx:function lx(a,b){this.a=a
this.b=b},
ly:function ly(a){this.a=a},
lz:function lz(a){this.a=a},
vb(a){return new A.an(a)},
yi(a){return a===32||a===10||a===13||a===9||a===12||a===0},
yh(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.yi(a)
break A}return s},
Cm(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.f(B.ei)
s=new A.rE(a,g)
if(g.u("F"))throw A.f(B.eg)
r=s.$1("DecodeParms")
q=a.bJ(b)
for(p=t.X,o=A.a1(s.$1("Filter"),0,p),n=J.t(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>")),l=a.b,k=a.a;o.l();q=j){j=o.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.L())
i=j.b
h=A.xY(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.w){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a5(k,j)
j.t()
j.t()
j.t()
j=j.V()}else j=null}j=!B.dR.v(0,j)}else j=!1
if(j)throw A.f(B.eo)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.A_(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.zR(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.zQ(q)
break A}j=A.q(A.vb("It is packed with "+A.N(i)+"."))}}if(q.length>c)throw A.f(B.bi)
return q},
A_(a,b){var s,r,q,p
try{s=B.bu.iN(a,b)
if(J.a8(s)===0&&a.length>16)throw A.f(B.ej)
return s}catch(q){p=A.aC(q)
if(p instanceof A.an)throw q
else if(p instanceof A.es)throw A.f(B.bi)
else{r=p
p=A.vb("It is damaged: "+A.N(r))
throw A.f(p)}}},
zR(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.ae(a),r=s.i("l(F.E)").a(new A.nY()),s=new A.dw(B.e.gq(a),r,s.i("dw<F.E>"));s.l();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.e8(A.bX(r),16)
n.push(r==null?A.q(B.en):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.P(o))},
zQ(a){var s,r,q,p=new A.dx($.dO()),o=A.b([],t.t),n=new A.nX(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.ce)
else if(q<33||q>117)throw A.f(B.ee)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.bi()},
an:function an(a){this.a=a},
c_:function c_(a){this.a=a},
cM:function cM(a,b){this.a=a
this.b=b},
aY:function aY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bk:function bk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hX:function hX(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
rE:function rE(a,b){this.a=a
this.b=b},
nY:function nY(){},
nX:function nX(a,b){this.a=a
this.b=b},
Ca(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.q(B.bI)
s=$.u6()
if(!s.b.test(c))A.q(B.bF)
if(B.a8.ae(c).length>127)A.q(B.bA)}q.a=null
q.b=-4
r=A.ai(A.aw(a,b),new A.rz(q,c,b,a),t.nh)
if(r==null)throw A.f(B.H)
q=p?null:A.yo(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.lo(r,q,new A.cR(p),A.x(s,s),A.b([],t.eL)).jx()},
rz:function rz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
yU(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.C(n,p)}n.push(41)
return new Uint8Array(A.P(n))},
vj(){return A.q(B.bY)},
ba(){return A.q(B.H)},
lo:function lo(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
lr:function lr(a,b){this.a=a
this.b=b},
ls:function ls(){},
lp:function lp(a){this.a=a},
lq:function lq(){},
al(a,b,c,d){var s,r=a.cB(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.m(r)],t.a),t.n)}},
cc(a,b,c,d){return A.al(a,b.length,new A.jJ(a,b,c,d),d)},
jK(a,b,c,d){return A.cc(a,J.bD(B.a5.gH(new Int32Array(A.P(b)))),c,d)},
hZ(a,b,c,d){return A.cc(a,J.bD(B.B.gH(new Float32Array(A.P(b)))),c,d)},
e6(a,b,c,d){var s=A.r(B.a8.ae(b),t.S)
s.push(0)
return A.cc(a,new Uint8Array(A.P(s)),c,d)},
ta(a,b,c,d){var s=A.r(new A.ax(b),t.S)
s.push(0)
return A.cc(a,J.bD(B.t.gH(new Uint16Array(A.P(s)))),c,d)},
bw(a,b,c){return B.B.bI(J.xq(B.e.gH(new Uint8Array(A.P(a.am(b,c*4))))))},
e5(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.al(a,s,new A.jI(b,s,a),t.N)},
hY:function hY(){},
jJ:function jJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jI:function jI(a,b,c){this.a=a
this.b=b
this.c=c},
fp:function fp(a,b){this.a=a
this.b=b},
kv:function kv(a,b){this.a=a
this.b=b},
ku:function ku(a,b,c){this.a=a
this.b=b
this.c=c},
kt:function kt(a,b){this.a=a
this.b=b},
ks:function ks(a,b){this.a=a
this.b=b},
C1(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(d==null)d=e
if(c==null)c=b
if(!(e>0&&b>0&&d>=e&&c>=b)||!isFinite(d)||!isFinite(c))throw A.f(B.c1)
s=A.wp(a,B.an,88)
r=new A.r9()
q=B.o.ae("q "+new A.V(A.b([e,0,0,b,(d-e)/2,(c-b)/2],t.u),t.n4.a(r),t.mK).ao(0," ")+" cm /P Do Q")
p=new A.cR(A.b([],t.h))
o=A.b([],t.t)
n=new A.rb(p)
m=new A.ra(o,p,n)
n.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
m.$1("<</Type/Catalog/Pages 2 0 R>>")
m.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
m.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+A.N(r.$1(d))+" "+A.N(r.$1(c))+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
m.$2("<</Length "+q.length+">>",q)
m.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
l=p.gk(0)
n.$1("xref\n0 "+(o.length+1)+"\n0000000000 65535 f \n")
for(k=o.length,j=0;i=o.length,j<i;o.length===k||(0,A.A)(o),++j)n.$1(B.h.bR(B.b.B(o[j]),10,"0")+" 00000 n \n")
n.$1("trailer\n<</Size "+(i+1)+"/Root 1 0 R>>\nstartxref\n"+l+"\n%%EOF\n")
return p.bi()},
wp(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.f(B.am)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.b.a3(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.eR()
s.hb(e,B.e.gH(r),0,e,B.q,0,0,B.c6,b,e,0,3,e,e,B.q,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.jp(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cr(B.b4,B.ab)
q.f=q.cr(B.aZ,B.ab)
q.r=q.cr(B.aS,B.aV)
q.w=q.cr(B.aW,B.b_)
q.i1()
q.h4(a1)
return q.iU(s,a0)},
r9:function r9(){},
rb:function rb(a){this.a=a},
ra:function ra(a,b,c){this.a=a
this.b=b
this.c=c},
Cb(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.cH.h(0,c)
h.toString
s=A.ai(A.aw(a,b),new A.rA(a),t.iR)
r=s.a
q=s.b
p=A.x(t.S,t.gk)
for(o=A.AX(a,r).gaJ(),o=o.gq(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.yV(r,l)
i=j==null?null:A.AY(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.wa(r,p):A.B7(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
wa(a,b){var s,r,q,p,o,n,m,l,k,j=A.x(t.S,t._),i=new A.c6(j)
for(s=a.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.a2(q,l,k)],o))}else i.bq(0,n,m.a,m.b)}j=a.d
j===$&&A.i()
return i.aV(j)},
B7(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.wa(c,B.cF)
s=A.ai(A.aw(a,b),new A.ps(a,a0),t.m5)
r=c.b
q=A.h(r)
p=new A.a9(r,q.i("a9<1>")).W(0,B.ag)
o=A.b([],t.t)
for(n=s.b,m=new A.a_(n,n.r,n.e,A.h(n).i("a_<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a5(k,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null
i=l.b(i)&&J.G(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.aX(o)
if(o.length!==a0.a)throw A.f(B.H)
n=t.S
h=A.e1(n,n)
A.y8(h,new A.a9(a0,A.h(a0).i("a9<1>")),o)
n=A.x(n,t._)
g=new A.c6(n)
for(q=new A.a_(r,r.r,r.e,q.i("a_<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a5(o,i)
i.t()
i.t()
i.t()
f=i.V()}else f=null
if(!A.tW(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.a2(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.iM(f,h)
g.bq(0,j,i,d?c.bJ(j):null)}}h.aa(0,new A.pt(s,g,a0))
r=c.d
r===$&&A.i()
return g.aV(r)},
AX(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.x(a,t._),a1=new A.c6(a0),a2=A.a0(a),a3=b.a=1
for(s=a5.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a5(q,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.b(i)&&J.G(i.h(0,"Subtype"),"/Image")){j=A.ah(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.N(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.bq(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.a2(q,j,h)],o))}for(k=A.tz(i),j=k.$ti,k=new A.cr(k.a(),j.i("cr<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.zK(a5,h))return B.cG
for(h=h.gaJ(),h=h.gq(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.dO.v(0,f))a5.cK(e,a2)
if(f==="UserUnit"){g=b.a
d=A.ff(A.N(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.x(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.i()
A.ai(A.aw(a4,new A.bn(a1.aV(a),null)),new A.p6(b,a4,new A.p7(a4,a2,c)),t.P)
return c},
zK(a,b){return!b.u("G")&&B.a.O(A.b(["TR","TR2"],t.s),new A.nG(a,b))},
tz(a){return new A.c0(A.Ay(a),t.n3)},
Ay(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$tz(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaP()
r=6
return b.fg(o.cH(o,A.wO(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.fg(J.xu(s,A.wO(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
yV(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.lu(a5,a4)
r=new A.lv(s)
if(J.G(s.$1("ImageMask"),"true")||a4.u("Mask")||a4.u("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.u("Matte")||!J.G(r.$1("SMaskInData"),0))return a3
o=s.$1("ColorSpace")
A:{n=!0
if("/DeviceGray"===o){p=n
break A}m=a3
l=a3
k=!1
if("/DeviceRGB"!==o){j=t.j.b(o)
i=!1
if(j){h=J.u(o)
m=h.gk(o)===2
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
a2=new A.lt(a5,a6,a4,a0,a1,p)
if(a2.du("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.a.v(B.cl,r.$1("BitsPerComponent"))?a2:a3},
AY(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bJ(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.ar(s*q)):s
n=p?Math.max(1,B.c.ar(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.zF(a,b,o,n)
if(m==null)return j
l=A.wp(m,p?B.ca:B.an,e)
k=!b.du("/DCTDecode")&&!b.du("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.h9(o,n,l)},
zF(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.vG(a,b.fk(!0),b.d,b.e)
if(!A.vV(s)){if(!A.B2(s))return null
return c===s.b&&d===s.c?s:A.AV(a,s,c,d)}}r=A.vG(a,b.fk(!1),c,d)
return A.vV(r)?r:null},
vG(a,b,c,d){return A.ai(A.aw(a,new A.bn(b,null)),new A.nA(a,c,d),t.C)},
AV(a,b,c,d){return A.ai(A.e3(a),new A.p3(a,b,c,d),t.C)},
vF(a,b,c,d){return A.tJ(a,c,d,new A.nx(a,b,c,d),!1)},
vV(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
B2(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bx(0,null,B.b.d8(s.byteLength,q))*q
if(B.b.ag(p,4)!==0)A.q(A.b2("The number of bytes to view must be a multiple of 4",null))
o=J.rT(B.e.gH(s),s.byteOffset+0*q,B.b.a3(p,4))
n=new A.pi(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.v.ai(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.v.aC(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.k(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.v.ai(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.k(m)
m[g]=255}return k!=null},
rA:function rA(a){this.a=a},
ps:function ps(a,b){this.a=a
this.b=b},
pr:function pr(a,b,c){this.a=a
this.b=b
this.c=c},
pq:function pq(a,b,c){this.a=a
this.b=b
this.c=c},
pt:function pt(a,b,c){this.a=a
this.b=b
this.c=c},
p7:function p7(a,b,c){this.a=a
this.b=b
this.c=c},
p8:function p8(a,b,c){this.a=a
this.b=b
this.c=c},
p9:function p9(a,b){this.a=a
this.b=b},
p6:function p6(a,b,c){this.a=a
this.b=b
this.c=c},
p5:function p5(a,b,c){this.a=a
this.b=b
this.c=c},
nG:function nG(a,b){this.a=a
this.b=b},
lt:function lt(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
lu:function lu(a,b){this.a=a
this.b=b},
lv:function lv(a){this.a=a},
nA:function nA(a,b,c){this.a=a
this.b=b
this.c=c},
nz:function nz(a,b,c){this.a=a
this.b=b
this.c=c},
p3:function p3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p2:function p2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nx:function nx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pi:function pi(a){this.a=a},
yo(a,b,c){var s,r,q,p,o,n=A.i2(32),m=new A.jP(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.er(A.rZ(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.D(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.C(e,new A.ax("Tadb"))
B.a.C(e,A.i2(4))
r=A.ha(k)
q=A.ha(j)
p=A.ha(h)
o=A.ha(g)
return new A.jO(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.ha(A.v1(f,new Uint8Array(16),e))+">>")},
v1(a,b,c){var s,r=A.r(b,t.S)
B.a.C(r,c)
s=new Uint8Array(A.P(r))
a.dV(s)
return B.e.cn(s,16)},
v2(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.r(a,f)
B.a.C(e,b)
B.a.C(e,c)
s=new Uint8Array(A.P(B.aE.ae(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.r(a,f)
B.a.C(p,s)
B.a.C(p,c)
o=A.rZ(A.a2(s,0,16))
n=A.a2(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.C(m,p)
p=A.r(n,f)
B.a.C(p,m)
k=new Uint8Array(A.P(p))
new A.er(o).dV(k)
j=new Uint8Array(k.subarray(16,A.c1(16,null,k.length)))
p=A.ae(j)
o=new A.cg(j,0,16,p.i("cg<F.E>"))
o.ef(j,0,16,p.i("F.E"))
i=B.b.ag(o.W(0,new A.jQ()),3)
o=[B.aE,B.bv,B.bw]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.eK()
g=o.bY(h)
if(g.w)A.q(A.M("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.ei(j,0,p)
g.br()
s=new Uint8Array(A.P(h.a.a))
if(q>=64){if(p===0)A.q(A.L())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.c1(0,32,s.length)))}},
i2(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.x1().jq(4294967296))
return J.bD(B.v.gH(new Uint32Array(A.P(r))))},
ha(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
jO:function jO(a,b){this.a=a
this.b=b},
jP:function jP(a){this.a=a},
jQ:function jQ(){},
by(a){var s=t.S
s=new A.aZ(a,A.x(s,s),A.x(s,s))
s.hc(a)
return s},
cv(a){var s,r,q,p
A:{if(a instanceof A.w){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaJ(),r=r.gq(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.N(p)+" "+A.cv(a))}s="<<"+B.a.cS(s)+">>"
break A}if(t.j.b(a)){s="["+J.iR(a,A.C8(),t.N).ao(0," ")+"]"
break A}s=A.N(a)
break A}return s},
tW(a,b){var s
A:{if(a instanceof A.w){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gaP()
s=s.O(s,new A.rc(b))
break A}if(t.j.b(a)){s=J.bs(a,new A.rd(b))
break A}s=!1
break A}return s},
iM(a,b){var s,r,q
A:{if(a instanceof A.w){s=a.a
r=b.h(0,s)
r=new A.w(r==null?s:r)
break A}if(t.f.b(a)){r=a.fO(0,new A.rs(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.t(a);q.l();)r.push(A.iM(q.gn(),b))
break A}r=a
break A}return r},
yW(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
w:function w(a){this.a=a},
aZ:function aZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jS:function jS(){},
c6:function c6(a){this.a=a},
rc:function rc(a){this.a=a},
rd:function rd(a){this.a=a},
rs:function rs(a){this.a=a},
a5:function a5(a,b){this.a=a
this.b=b},
vc(a,b){var s,r,q=A.b([],t.oO)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.A)(b),++r)q.push(A.vn(b[r]))
return new A.ib(a,q,A.x(t.B,t.eN))},
vd(a){return J.rV(a,0,new A.kq(),t.S)},
yB(a,b){var s,r,q,p,o,n,m,l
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
vn(a){var s=new A.bp(a,J.xz(a.a,new A.m2()))
s.hg(a)
return s},
vW(a){var s=$.vX.h(0,a)
if(s==null){s=$.xn()
s=s.b.test(a)
$.vX.m(0,a,s)}return s},
vw(a){var s=new A.dH(A.b([],t.df),A.b([],t.fC))
s.d9(a)
return s},
ib:function ib(a,b,c){var _=this
_.a=a
_.b=b
_.w=_.r=_.f=_.e=_.d=_.c=$
_.x=c
_.y=0},
kq:function kq(){},
kr:function kr(a){this.a=a},
ko:function ko(a,b){this.a=a
this.b=b},
kp:function kp(a,b){this.a=a
this.b=b},
kn:function kn(a){this.a=a},
kl:function kl(){},
km:function km(a,b,c){this.a=a
this.b=b
this.c=c},
kk:function kk(a){this.a=a},
iw:function iw(){},
bp:function bp(a,b){var _=this
_.a=a
_.b=b
_.c=1/0
_.d=-1/0
_.f=_.e=$},
m2:function m2(){},
m1:function m1(a){this.a=a},
m0:function m0(a,b){this.a=a
this.b=b},
dH:function dH(a,b){this.a=$
this.b=a
this.c=b},
r3(){var s=0,r=A.Ax(t.o),q,p,o
var $async$r3=A.Bg(function(a,b){if(a===1)return A.zl(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.zk(A.wQ(A.cW(o.pdfAppStartPdfium()),t.X),$async$r3)
case 2:q=t.S
q=new A.r4(new A.fp(A.cW(o.pdfAppPdfium),A.x(q,q)))
if(typeof q=="function")A.q(A.b2("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.zr,q)
p[$.iN()]=q
o.onmessage=p
o.postMessage(A.tS(A.ah(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.zm(null,r)}})
return A.zn($async$r3,r)},
r4:function r4(a){this.a=a},
yC(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a0.toString
t.f.a(a0)
s=new A.kw()
r=a0.h(0,"text")
r.toString
A.ap(r)
q=A.b([],t.u)
p=a0.h(0,"box")
p.toString
o=t.j
p=J.t(o.a(p))
while(p.l())q.push(s.$1(p.gn()))
p=s.$1(a0.h(0,"baseline"))
n=s.$1(a0.h(0,"size"))
m=a0.h(0,"color")
m.toString
m=B.c.A(A.ao(m))
l=a0.h(0,"family")
l.toString
A.ap(l)
k=a0.h(0,"isBold")
k.toString
A.cV(k)
j=a0.h(0,"isItalic")
j.toString
A.cV(j)
i=a0.h(0,"isRightToLeft")
i.toString
A.cV(i)
h=a0.h(0,"isRightAligned")
h.toString
A.cV(h)
g=A.b([],t.ip)
f=a0.h(0,"letters")
f.toString
f=J.t(o.a(f))
while(f.l()){e=f.gn()
e.toString
o.a(e)
d=J.u(e)
c=d.h(e,0)
c.toString
A.ap(c)
b=s.$1(d.h(e,1))
a=s.$1(d.h(e,2))
d=d.h(e,3)
d.toString
g.push(new A.fS([A.cV(d),b,a,c]))}return new A.b9(r,q,p,n,m,l,k,j,i,h,g)},
Co(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="Pattern matching error",a4=J.u(b0),a5=a4.gk(b0)===4,a6=a2,a7=a2,a8=a2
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
m=new A.rM()
a4=new A.ax(A.tD(a9.a))
a4=a4.ao(a4," ")
if(typeof n!=="number")return n.aB()
if(typeof s!=="number")return A.C(s)
if(typeof a7!=="number")return A.C(a7)
if(typeof q!=="number")return q.aB()
if(typeof a6!=="number")return A.C(a6)
if(typeof a8!=="number")return A.C(a8)
if(typeof p!=="number")return p.fZ()
if(typeof o!=="number")return o.fZ()
a5=a9.c
l=a9.d
k=t.s
j=A.b(["/Text ["+a4+"]","/Box ["+new A.V(A.b([(n-s)/a7,(q-a6)/a8,p/a7,o/a8],t.u),t.n4.a(m),t.mK).ao(0," ")+"]","/Baseline "+A.N(m.$1((a5-a6)/a8)),"/Size "+A.N(m.$1(l/a8)),"/Color "+(a9.e>>>0),"/Look ["+B.a.bx(B.at,a9.f)+" "+new A.V(A.b([a9.r,a9.w,a9.x,a9.y],t.df),t.nZ.a(new A.rK()),t.iS).ao(0," ")+"]"],k)
i=new A.b8("")
h=A.vB(a9)
for(a4=a5-1,g=0;a5=h.length,g<a5;g=f){f=g+255
e=B.a.ah(h,g,Math.min(f,a5))
d=b2.$1(A.zP(a9,e))
a5=b1.by(B.a.gJ(e).a,a4,1,1)
c=A.H(a5)
b=c.i("n(1)").a(new A.rL())
a=A.b([],k)
for(a0=1;a0<=e.length;++a0)a.push(B.h.bR(B.b.fU(a0,16),2,"0"))
a1=B.a.cS(a)
a5="q BT 3 Tr /"+d+" "+B.c.aD(l,4)+" Tf "+new A.V(a5,b,c.i("V<1,n>")).ao(0," ")+" Tm <"+a1+"> Tj ET Q\n"
i.a+=a5}a4=B.a.ao(j," ")
return new A.fC(i.B(0)+"EMC\n","/EditedLine <<"+a4+">> BDC\n")},
tD(a){var s,r,q,p=A.b([],t.t)
for(s=new A.fh(a);s.l();){r=s.d
if(r>=55296&&r<=57343)p.push(65533)
else{if(r>=32)q=r>=127&&r<=159||r===8232||r===8233
else q=!0
if(!q)p.push(r)}}return A.bK(p,0,null)},
vB(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.cy,a0=A.r(A.a1(a1.z,0,t.ce),a)
B.a.a8(a0,new A.nb())
s=A.b([],t.lr)
for(a=A.a1(a0,0,a),r=J.t(a.a),q=a.b,a=new A.z(r,q,A.h(a).i("z<1>")),p=t.S,o=t.t;a.l();){n=a.c
n=n>=0?new A.v(q+n,r.gn()):A.q(A.L())
m=n.b.b
n=n.a+1
l=a0.length
if(n<l){if(!(n>=0))return A.a(a0,n)
k=a0[n].b.a[1]}else k=m.a[2]
n=m.a
j=Math.max(k-n[1],0)
l=A.r(new A.cP(A.tD(n[3])),p)
i=n[0]&&B.a.O(l,new A.nc())?A.b([32],o):l
if(n[0]){l=A.H(i).i("b5<1>")
h=l.i("V<Z.E,c>")
g=A.r(new A.V(new A.b5(i,l),l.i("c(Z.E)").a(A.C0()),h),h.i("Z.E"))}else g=i
f=n[0]?g.length-1:0
e=n[1]
for(n=A.a1(g,0,p),l=J.t(n.a),h=n.b,n=new A.z(l,h,A.h(n).i("z<1>"));n.l();){d=n.c
d=d>=0?new A.v(h+d,l.gn()):A.q(A.L())
c=d.a===f
b=c?j:0
B.a.p(s,new A.fM(e,d.b,b))
if(c)e+=j}}return s},
zP(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.nV(a7),a4=a7.b,a5=a4.length,a6=a5===4
if(a6){if(1>=a5)return A.a(a4,1)
s=a4[1]
if(3>=a5)return A.a(a4,3)
r=a4[3]}else{s=null
r=null}if(!a6)throw A.f(A.M("Pattern matching error"))
if(typeof s!=="number")return A.C(s)
a5=a7.c-s
if(typeof r!=="number")return A.C(r)
q=a3.$1(a5-r)
p=a3.$1(a5)
a5=A.H(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.V(a8,a5.i("e(1)").a(new A.nT()),a5.i("V<1,e>")).W(0,B.n)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ah(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.A)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ah(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.ch,"Resources",B.z,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.nU()
a5=A.b([],a6)
for(o=A.a1(a8,0,t.iH),m=J.t(o.a),l=o.b,o=new A.z(m,l,A.h(o).i("z<1>")),k=t.gS,j=k.i("as<F.E>"),k=k.i("F.E");o.l();){i=o.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.L())
e=A.N(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.ax(A.bX(i.b.b)),i=new A.as(i,i.gk(0),j);i.l();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.cS(d)+">")}b=new A.b8(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.ah(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.ao(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.o.ae(b.B(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.A)(a8),++h){l=A.N(Math.max(1,B.c.ar(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.fJ(g,a5,a6)},
wz(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gJ(s)
r=B.j.ac(A.a2(a.a,r.b,r.c))==="/EditedLine"}}return r},
rN(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={}
a0.a=null
s=a1.a
r=a1.b
a0.a=r
q=t.S
p=A.x(q,t.L)
o=A.x(q,t.y)
for(q=A.a1(r,0,t.bJ),n=J.t(q.a),m=q.b,q=new A.z(n,m,A.h(q).i("z<1>")),l=s.a,k=t.t;q.l();){j=q.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.L())
i=j.a
for(j=j.b.gce(),h=j.$ti,j=new A.as(j,j.gk(0),h.i("as<Z.E>")),h=h.i("Z.E");j.l();){g=j.d
if(g==null)g=h.a(g)
f=o.h(0,g)
if(f==null){f=s.gb4()
if(g>>>0!==g||g>=f.length)return A.a(f,g)
f=f[g]
e=!1
if(f.a==="BDC"){f=f.b
if(f.length>1){f=B.a.gJ(f)
f=B.j.ac(A.a2(l,f.b,f.c))==="/EditedLine"}else f=e}else f=e
o.m(0,g,f)}if(f){f=p.h(0,g)
if(f==null){f=A.b([],k)
p.m(0,g,f)
g=f}else g=f
J.b1(g,i)}}}q=A.b([],t.gC)
for(n=new A.aH(p,p.$ti.i("aH<1,2>")).gq(0);n.l();){m=n.d
d=m.a
c=m.b
m=J.a7(c)
if(!B.a.h(a0.a,m.gJ(c)).b&&m.au(c,1).a5(0,new A.rO(a0))){m=s.gb4()
if(!(d>=0&&d<m.length))return A.a(m,d)
b=A.zM(s,B.a.gI(m[d].b))
if(b!=null){a=A.zJ(s,d)
if(a!=null){if(!(d<m.length))return A.a(m,d)
q.push(new A.fT([a,c,b,d,m[d].c]))}}}}return q},
zJ(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb4(),s=A.aP(s,b+1,l,A.H(s).c),r=s.$ti,s=new A.as(s,s.gk(0),r.i("as<Z.E>")),r=r.i("Z.E"),q=0,p=!1;s.l();){o=s.d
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
zM(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
if(a0.a!==B.b6)return b
s=A.x(t.N,t.w)
for(r=a0.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.j.ac(A.a2(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.m(0,n,r[o])}m=new A.nM(s,a)
l=new A.nL(s,a)
k=m.$1("/Text")
j=m.$1("/Box")
i=m.$1("/Look")
h=l.$1("/Baseline")
g=l.$1("/Size")
f=l.$1("/Color")
s=J.u(k)
e=!1
if(s.gk(k)!==0)if(s.a5(k,new A.nI())){s=J.u(j)
if(s.gk(j)===4)if(s.a5(j,new A.nJ()))if(s.h(j,2)>0)if(s.h(j,3)>0)if(h>-2)if(h<2)if(g>0)if(g<1000)if(f>=0)if(f<=4294967295){s=J.u(i)
s=s.gk(i)===5&&s.h(i,0)>=0&&s.h(i,0)<3}else s=e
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
for(r=k.length,d=0;d<k.length;k.length===r||(0,A.A)(k),++d)s.push(B.c.A(k[d]))
c=A.bK(s,0,b)
if(c!==A.tD(c))return b
return new A.nK(c,j,h,new A.nN(),g,f,i)},
b9:function b9(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
kw:function kw(){},
rM:function rM(){},
rK:function rK(){},
rL:function rL(){},
nb:function nb(){},
nc:function nc(){},
nV:function nV(a){this.a=a},
nT:function nT(){},
nU:function nU(){},
rO:function rO(a){this.a=a},
nM:function nM(a,b){this.a=a
this.b=b},
nL:function nL(a,b){this.a=a
this.b=b},
nI:function nI(){},
nJ:function nJ(){},
nN:function nN(){},
nK:function nK(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
wU(a){return v.mangledGlobalNames[a]},
BF(a){var s=A.ws(a.e4(a.gk(0)).fV(),1)
return s},
ws(a,b){var s=A.zf(a,b)
return s},
zf(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
BG(a,b){var s,r,q,p=a.length
if(p>=32)return A.zC(a,b)
b^=4294967295
for(s=p,r=0;s>=8;){q=r+1
if(!(r<p))return A.a(a,r)
b=B.y[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.y[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.y[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.y[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.y[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.y[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.y[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.y[(b^a[q])&255]^b>>>8
s-=8}if(s>0)do{q=r+1
if(!(r<p))return A.a(a,r)
b=B.y[(b^a[r])&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
zp(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
zC(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.wb
if(c7==null)c7=$.wb=A.zp(B.y)
s=c8.length
r=J.u7(B.e.gH(c8),c8.byteOffset,s)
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
bP(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gR(),l=a.gX(),k=l==null?null:l.gR()
if(k==null)k=a.gR()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.ga7():a.h(0,0)
b.m(0,0,A.eo(!B.bf.v(0,k)?B.c.bw(r):r,k,m))}else if(n===2){r=s>2?a.ga7():a.h(0,0)
b.m(0,0,A.eo(!B.bf.v(0,k)?B.c.bw(r):r,k,m))
b.m(0,1,A.eo(s===2?a.h(0,1):a.gF(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.eo(a.h(0,q),k,m))
else if(s===2){p=A.eo(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.eo(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.eo(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bQ(a,b,c,d){var s,r=null,q=a.gX(),p=q==null?r:q.gR()
if(p==null)p=a.gR()
if(c==null)c=a.gR()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.a9()
return q}switch(c.a){case 3:s=new A.eI(new Uint8Array(d))
return A.bP(a,s,0)
case 0:return A.bP(a,new A.eD(d,0),0)
case 1:return A.bP(a,new A.eF(d,0),0)
case 2:q=d<3?1:2
s=new A.eH(d,new Uint8Array(q))
return A.bP(a,s,0)
case 4:s=new A.eE(new Uint16Array(d))
return A.bP(a,s,0)
case 5:s=new A.eG(new Uint32Array(d))
return A.bP(a,s,0)
case 6:s=new A.eC(new Int8Array(d))
return A.bP(a,s,0)
case 7:s=new A.eA(new Int16Array(d))
return A.bP(a,s,0)
case 8:s=new A.eB(new Int32Array(d))
return A.bP(a,s,0)
case 9:s=new A.ex(new Uint16Array(d))
return A.bP(a,s,0)
case 10:s=new A.ey(new Float32Array(d))
return A.bP(a,s,0)
case 11:s=new A.ez(new Float64Array(d))
return A.bP(a,s,0)}},
ar(a){return a.gk(a)<3?a.gK():0.299*a.gK()+0.587*a.gT()+0.114*a.gS()},
cC(a){var s,r,q,p=$.u5()
p.$flags&2&&A.k(p)
p[0]=a
p=$.xj()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.aG==null)A.aU()
r=s>>>23&511
p=$.uo.c4()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.xV(s)},
xV(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.bW(o+(B.b.a0(1,s-1)-1)+(B.b.bb(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aU(){var s,r,q,p,o,n=$.aG
if(n!=null)return n
s=new Uint32Array(65536)
$.aG=J.xr(B.v.gH(s),0,null)
n=new Uint16Array(512)
$.uo.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.xW(r)
n=$.aG
n.toString
return n},
xW(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
C7(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
if(!B.dP.v(0,b4))A.qD()
try{s=null
switch(b4){case"inspect":s=A.BQ(b3,A.cO(b5.h(0,b0)))
break
case"arrange":r=A.b([],t.gy)
n=b5.h(0,"sources")
n.toString
l=t.j
n=J.t(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.h(0,"bytes")
e.toString
J.b1(r,new A.bn(i.a(e),A.ej(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.t(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
a3=J.u9(l.a(i),j)
i=a3.a
g=J.u(i)
e=g.gk(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.q(A.M(b2))
J.b1(p,new A.e4(J.rX(q),J.rX(a4),J.rX(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.Bj(b3,r,p,A.cV(n))
break
case"copyForPrinter":s=A.Bt(b3,A.cO(b5.h(0,b0)))
break
case"pictureToPdf":r=A.tb(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.ao(p)
n=b5.h(0,"height")
n.toString
A.ao(n)
l=A.iB(b5.h(0,"pageWidth"))
if(l==null)l=a9
j=A.iB(b5.h(0,"pageHeight"))
s=A.C1(r,n,j==null?a9:j,l,p)
break
case"readFields":s=A.C3(b3,A.cO(b5.h(0,b0)))
break
case"fill":r=A.cO(b5.h(0,b0))
n=A.b([],t.o4)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.t(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.u(j)
g=i.gk(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.q(A.M(b2))
b.toString
J.b1(n,new A.eQ(A.ap(b),A.ej(a6),A.vz(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.BC(b3,r,n,A.yx(p,l.a(j)))
break
case"readComments":s=A.C2(b3,A.cO(b5.h(0,b0)))
break
case"changeComments":r=A.cO(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.t(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.b1(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dR(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.aX(J.u9(n.a(i),g),g)
s=A.Bn(b3,r,l,j,p)
break
case"shrink":r=A.cO(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.Cb(b3,r,A.ap(p))
break
case"crop":r=A.cO(b5.h(0,b0))
i=A.x(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.t(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.Y(n.a(j),0)
j.toString
j=B.c.A(A.ao(j))
g=A.b([],l)
e=J.Y(h,1)
e.toString
e=J.t(n.a(e))
while(e.l()){f=e.gn()
c=f
c.toString
J.b1(g,A.ao(c))}J.d1(i,j,g)}s=A.Bv(b3,r,i)
break
case"readPageItems":r=A.tT(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.C4(b3,r,B.c.A(A.ao(p)))
break
case"editPages":r=A.tT(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.t(t.j.a(p))
while(p.l()){d=p.gn()
J.b1(e,A.yg(d))}s=A.BA(b3,r,e)
break
case"drawWithout":r=A.tT(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.A(A.ao(p))
c=A.a0(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.t(l.a(n))
while(n.l()){b=n.gn()
j=b
j.toString
J.b1(c,B.c.A(A.ao(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.t(l.a(n))
while(n.l()){a0=n.gn()
l=a0
l.toString
J.b1(a,A.ao(l))}n=b5.h(0,"scale")
n.toString
n=A.Bz(b3,r,p,c,a,A.ao(n))
s=A.ah(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.cO(b5.h(0,b0))
p=A.ej(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.Ca(b3,r,p,A.cV(n))
break
default:r=A.d3(b4,"method",a9)
s=A.q(r)}a1=s
s=A.ah(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aC(a8)
if(s instanceof A.O){a2=s
s=a2
return A.ah(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else if(s instanceof A.hw)return A.ah(["isFileGone",!0],t.N,t.X)
else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.t5.prototype={}
J.hL.prototype={
U(a,b){return a===b},
gG(a){return A.fe(a)},
B(a){return"Instance of '"+A.i1(a)+"'"},
gap(a){return A.cw(A.tw(this))}}
J.hN.prototype={
B(a){return String(a)},
gG(a){return a?519018:218159},
gap(a){return A.cw(t.y)},
$iaa:1,
$il:1}
J.eX.prototype={
U(a,b){return null==b},
B(a){return"null"},
gG(a){return 0},
$iaa:1,
$iaA:1}
J.eZ.prototype={$iak:1}
J.cJ.prototype={
gG(a){return 0},
B(a){return String(a)}}
J.i_.prototype={}
J.ck.prototype={}
J.cb.prototype={
B(a){var s=a[$.wY()]
if(s==null)s=a[$.iN()]
if(s==null)return this.h8(a)
return"JavaScript function for "+J.cy(s)},
$ic8:1}
J.e_.prototype={
gG(a){return 0},
B(a){return String(a)}}
J.e0.prototype={
gG(a){return 0},
B(a){return String(a)}}
J.y.prototype={
cG(a,b){return new A.c2(a,A.H(a).i("@<1>").M(b).i("c2<1,2>"))},
p(a,b){A.H(a).c.a(b)
a.$flags&1&&A.k(a,29)
a.push(b)},
ju(a,b){a.$flags&1&&A.k(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.jR(b,null))
return a.splice(b,1)[0]},
dY(a,b,c){A.H(a).c.a(c)
a.$flags&1&&A.k(a,"insert",2)
if(b<0||b>a.length)throw A.f(A.jR(b,null))
a.splice(b,0,c)},
bA(a,b,c){var s,r,q
A.H(a).i("d<1>").a(c)
a.$flags&2&&A.k(a,"setAll")
A.v3(b,0,a.length,"index")
for(s=J.t(c);s.l();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
af(a,b){var s
a.$flags&1&&A.k(a,"remove",1)
for(s=0;s<a.length;++s)if(J.G(a[s],b)){a.splice(s,1)
return!0}return!1},
cf(a,b){A.H(a).i("l(1)").a(b)
a.$flags&1&&A.k(a,16)
this.f1(a,b,!0)},
f1(a,b,c){var s,r,q,p,o
A.H(a).i("l(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.f(A.ab(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
bl(a,b){var s=A.H(a)
return new A.U(a,s.i("l(1)").a(b),s.i("U<1>"))},
cH(a,b,c){var s=A.H(a)
return new A.bi(a,s.M(c).i("d<1>(2)").a(b),s.i("@<1>").M(c).i("bi<1,2>"))},
C(a,b){var s
A.H(a).i("d<1>").a(b)
a.$flags&1&&A.k(a,"addAll",2)
if(Array.isArray(b)){this.hj(a,b)
return}for(s=J.t(b);s.l();)a.push(s.gn())},
hj(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.ab(a))
for(r=0;r<s;++r)a.push(b[r])},
bL(a){a.$flags&1&&A.k(a,"clear","clear")
a.length=0},
aa(a,b){var s,r
A.H(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.f(A.ab(a))}},
aM(a,b,c){var s=A.H(a)
return new A.V(a,s.M(c).i("1(2)").a(b),s.i("@<1>").M(c).i("V<1,2>"))},
ao(a,b){var s,r=A.bV(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.N(a[s]))
return r.join(b)},
cS(a){return this.ao(a,"")},
cX(a,b){return A.aP(a,0,A.iG(b,"count",t.S),A.H(a).c)},
au(a,b){return A.aP(a,b,null,A.H(a).c)},
W(a,b){var s,r,q
A.H(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.f(A.L())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.f(A.ab(a))}return r},
bG(a,b,c,d){var s,r,q
d.a(b)
A.H(a).M(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.f(A.ab(a))}return r},
a1(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ah(a,b,c){if(b<0||b>a.length)throw A.f(A.am(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.f(A.am(c,b,a.length,"end",null))
if(b===c)return A.b([],A.H(a))
return A.b(a.slice(b,c),A.H(a))},
cn(a,b){return this.ah(a,b,null)},
cl(a,b,c){A.bx(b,c,a.length)
return A.aP(a,b,c,A.H(a).c)},
gJ(a){if(a.length>0)return a[0]
throw A.f(A.L())},
gI(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.L())},
gd2(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.L())
throw A.f(A.xX())},
ai(a,b,c,d,e){var s,r,q,p
A.H(a).i("d<1>").a(d)
a.$flags&2&&A.k(a,5)
A.bx(b,c,a.length)
s=c-b
if(s===0)return
A.aE(e,"skipCount")
r=A.h(d)
r=A.dT(J.dP(d.a,e),r.c,r.y[1])
r=A.r(r,A.h(r).i("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.f(A.ur())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aC(a,b,c,d){var s,r,q=A.H(a)
q.i("1?").a(d)
a.$flags&2&&A.k(a,"fillRange")
A.bx(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
O(a,b){var s,r
A.H(a).i("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.ab(a))}return!1},
a5(a,b){var s,r
A.H(a).i("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.ab(a))}return!0},
gfS(a){return new A.b5(a,A.H(a).i("b5<1>"))},
a8(a,b){var s,r,q,p,o,n=A.H(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.k(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.A5()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.al()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.en(b,2))
if(p>0)this.ih(a,p)},
aX(a){return this.a8(a,null)},
ih(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bx(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.G(a[s],b))return s}return-1},
v(a,b){var s
for(s=0;s<a.length;++s)if(J.G(a[s],b))return!0
return!1},
gL(a){return a.length===0},
gab(a){return a.length!==0},
B(a){return A.t4(a,"[","]")},
gq(a){return new J.d4(a,a.length,A.H(a).i("d4<1>"))},
gG(a){return A.fe(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.k(a,"set length","change the length of")
if(b<0)throw A.f(A.am(b,0,null,"newLength",null))
if(b>a.length)A.H(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.f(A.iH(a,b))
return a[b]},
m(a,b,c){A.H(a).c.a(c)
a.$flags&2&&A.k(a)
if(!(b>=0&&b<a.length))throw A.f(A.iH(a,b))
a[b]=c},
sJ(a,b){var s
A.H(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.L())
a.$flags&2&&A.k(a)
if(0>=s)return A.a(a,0)
a[0]=b},
sI(a,b){var s,r
A.H(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.L())
r=s-1
a.$flags&2&&A.k(a)
if(!(r>=0))return A.a(a,r)
a[r]=b},
$iaN:1,
$iI:1,
$id:1,
$ij:1}
J.hM.prototype={
jF(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.i1(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jo.prototype={}
J.d4.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.A(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iE:1}
J.d9.prototype={
ad(a,b){var s
A.ao(b)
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
return s+0}throw A.f(A.aK(""+a+".toInt()"))},
aT(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.aK(""+a+".ceil()"))},
bw(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.aK(""+a+".floor()"))},
ar(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.aK(""+a+".round()"))},
jw(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
Y(a,b,c){if(this.ad(b,c)>0)throw A.f(A.cY(b))
if(this.ad(a,b)<0)return b
if(this.ad(a,c)>0)return c
return a},
aD(a,b){var s
if(b>20)throw A.f(A.am(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcR(a))return"-"+s
return s},
fU(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.f(A.am(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.q(A.aK("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.h.a2("0",o)},
B(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gG(a){var s,r,q,p,o=a|0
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
a3(a,b){return(a|0)===a?a/b|0:this.f9(a,b)},
f9(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aK("Result of truncating division is "+A.N(s)+": "+A.N(a)+" ~/ "+b))},
a0(a,b){if(b<0)throw A.f(A.cY(b))
return b>31?0:a<<b>>>0},
bE(a,b){return b>31?0:a<<b>>>0},
bW(a,b){var s
if(b<0)throw A.f(A.cY(b))
if(a>0)s=this.bF(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
D(a,b){var s
if(a>0)s=this.bF(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bb(a,b){if(0>b)throw A.f(A.cY(b))
return this.bF(a,b)},
bF(a,b){return b>31?0:a>>>b},
gap(a){return A.cw(t.q)},
$ibf:1,
$ie:1,
$iD:1}
J.dZ.prototype={
h2(a){return-a},
gfu(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a3(q,4294967296)
s+=32}return s-Math.clz32(q)},
gap(a){return A.cw(t.S)},
$iaa:1,
$ic:1}
J.eY.prototype={
gap(a){return A.cw(t.i)},
$iaa:1}
J.cH.prototype={
dP(a,b,c){var s=b.length
if(c>s)throw A.f(A.am(c,0,s,null,null))
return new A.it(b,a,c)},
cA(a,b){return this.dP(a,b,0)},
fD(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.aA(a,r-s)},
fR(a,b,c){A.v3(0,0,a.length,"startIndex")
return A.Ch(a,b,c,0)},
ec(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.da){s=b.e
s=!(s==null?b.e=b.hv():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.hG(a,b)}},
hG(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.rS(b,a),s=s.gq(s),r=0,q=1;s.l();){p=s.gn()
o=p.gd3()
n=p.gbM()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.b9(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.aA(a,r))
return m},
d4(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
b9(a,b,c){return a.substring(b,A.bx(b,c,a.length))},
aA(a,b){return this.b9(a,b,null)},
cg(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.y1(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.y2(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
a2(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.bt)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bR(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a2(c,s)+a},
bO(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.am(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
bx(a,b){return this.bO(a,b,0)},
jk(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
v(a,b){return A.Cc(a,b,0)},
ad(a,b){var s
A.ap(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
B(a){return a},
gG(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gap(a){return A.cw(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.f(A.iH(a,b))
return a[b]},
$iaN:1,
$iaa:1,
$ibf:1,
$ijH:1,
$in:1}
A.dx.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.u(b)
r=s.gk(b)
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
bi(){var s,r=this
if(r.a===0)return $.dO()
s=J.bE(B.e.gH(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dO()
return s},
gk(a){return this.a},
$it1:1}
A.cR.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.P(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
bi(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dO()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bL(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.A)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.az(q,p,m,n)}l.a=0
B.a.bL(s)
return q},
gk(a){return this.a},
$it1:1}
A.cl.prototype={
gq(a){return new A.ev(J.t(this.gaY()),A.h(this).i("ev<1,2>"))},
gk(a){return J.a8(this.gaY())},
gL(a){return J.hg(this.gaY())},
gab(a){return J.hh(this.gaY())},
au(a,b){var s=A.h(this)
return A.dT(J.dP(this.gaY(),b),s.c,s.y[1])},
a1(a,b){return A.h(this).y[1].a(J.iQ(this.gaY(),b))},
gJ(a){return A.h(this).y[1].a(J.d2(this.gaY()))},
gI(a){return A.h(this).y[1].a(J.rW(this.gaY()))},
v(a,b){return J.rU(this.gaY(),b)},
B(a){return J.cy(this.gaY())}}
A.ev.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iE:1}
A.d5.prototype={
gaY(){return this.a}}
A.fs.prototype={$iI:1}
A.fr.prototype={
h(a,b){return this.$ti.y[1].a(J.Y(this.a,b))},
m(a,b,c){var s=this.$ti
J.d1(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.xA(this.a,b)},
p(a,b){var s=this.$ti
J.b1(this.a,s.c.a(s.y[1].a(b)))},
a8(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.kV(this,b)
J.ue(this.a,s)},
cl(a,b,c){var s=this.$ti
return A.dT(J.xy(this.a,b,c),s.c,s.y[1])},
ai(a,b,c,d,e){var s=this.$ti
J.xB(this.a,b,c,A.dT(s.i("d<2>").a(d),s.y[1],s.c),e)},
az(a,b,c,d){return this.ai(0,b,c,d,0)},
$iI:1,
$ij:1}
A.kV.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.c2.prototype={
cG(a,b){return new A.c2(this.a,this.$ti.i("@<1>").M(b).i("c2<1,2>"))},
gaY(){return this.a}}
A.bS.prototype={
dR(a,b,c){return new A.bS(this.a,this.$ti.i("@<1,2>").M(b).M(c).i("bS<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
C(a,b){var s=this.$ti
this.a.C(0,new A.bS(s.i("B<3,4>").a(b),s.i("bS<3,4,1,2>")))},
af(a,b){return this.$ti.i("4?").a(this.a.af(0,b))},
aa(a,b){this.a.aa(0,new A.iZ(this,this.$ti.i("~(3,4)").a(b)))},
ga6(){var s=this.$ti
return A.dT(this.a.ga6(),s.c,s.y[2])},
gaP(){var s=this.$ti
return A.dT(this.a.gaP(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gL(a){var s=this.a
return s.gL(s)},
gab(a){var s=this.a
return s.gab(s)},
gaJ(){var s=this.a.gaJ(),r=this.$ti.i("a4<3,4>"),q=A.h(s)
return A.jx(s,q.M(r).i("1(d.E)").a(new A.iY(this)),q.i("d.E"),r)}}
A.iZ.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.iY.prototype={
$1(a){var s=this.a.$ti
s.i("a4<1,2>").a(a)
return new A.a4(s.y[2].a(a.a),s.y[3].a(a.b),s.i("a4<3,4>"))},
$S(){return this.a.$ti.i("a4<3,4>(a4<1,2>)")}}
A.cI.prototype={
B(a){return"LateInitializationError: "+this.a}}
A.ax.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.jU.prototype={}
A.I.prototype={}
A.Z.prototype={
gq(a){var s=this
return new A.as(s,s.gk(s),A.h(s).i("as<Z.E>"))},
gL(a){return this.gk(this)===0},
gJ(a){if(this.gk(this)===0)throw A.f(A.L())
return this.a1(0,0)},
gI(a){var s=this
if(s.gk(s)===0)throw A.f(A.L())
return s.a1(0,s.gk(s)-1)},
v(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.G(r.a1(0,s),b))return!0
if(q!==r.gk(r))throw A.f(A.ab(r))}return!1},
a5(a,b){var s,r,q=this
A.h(q).i("l(Z.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.a1(0,r)))return!1
if(s!==q.gk(q))throw A.f(A.ab(q))}return!0},
O(a,b){var s,r,q=this
A.h(q).i("l(Z.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.a1(0,r)))return!0
if(s!==q.gk(q))throw A.f(A.ab(q))}return!1},
ao(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.N(p.a1(0,0))
if(o!==p.gk(p))throw A.f(A.ab(p))
for(r=s,q=1;q<o;++q){r=r+b+A.N(p.a1(0,q))
if(o!==p.gk(p))throw A.f(A.ab(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.N(p.a1(0,q))
if(o!==p.gk(p))throw A.f(A.ab(p))}return r.charCodeAt(0)==0?r:r}},
bl(a,b){return this.ed(0,A.h(this).i("l(Z.E)").a(b))},
aM(a,b,c){var s=A.h(this)
return new A.V(this,s.M(c).i("1(Z.E)").a(b),s.i("@<Z.E>").M(c).i("V<1,2>"))},
W(a,b){var s,r,q,p=this
A.h(p).i("Z.E(Z.E,Z.E)").a(b)
s=p.gk(p)
if(s===0)throw A.f(A.L())
r=p.a1(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a1(0,q))
if(s!==p.gk(p))throw A.f(A.ab(p))}return r},
au(a,b){return A.aP(this,b,null,A.h(this).i("Z.E"))},
b6(a,b){var s=A.r(this,A.h(this).i("Z.E"))
return s},
bI(a){return this.b6(0,!0)}}
A.cg.prototype={
ef(a,b,c,d){var s,r=this.b
A.aE(r,"start")
s=this.c
if(s!=null){A.aE(s,"end")
if(r>s)throw A.f(A.am(r,0,s,"start",null))}},
ghL(){var s=J.a8(this.a),r=this.c
if(r==null||r>s)return s
return r},
git(){var s=J.a8(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.a8(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a1(a,b){var s=this,r=s.git()+b
if(b<0||r>=s.ghL())throw A.f(A.hH(b,s.gk(0),s,null,"index"))
return J.iQ(s.a,r)},
au(a,b){var s,r,q=this
A.aE(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.c5(q.$ti.i("c5<1>"))
return A.aP(q.a,s,r,q.$ti.c)},
cX(a,b){var s,r,q,p=this
A.aE(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.aP(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.aP(p.a,r,q,p.$ti.c)}},
b6(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.u(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jn(0,n):J.ut(0,n)}r=A.bV(s,m.a1(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a1(n,o+q))
if(m.gk(n)<l)throw A.f(A.ab(p))}return r},
bI(a){return this.b6(0,!0)}}
A.as.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.u(q),o=p.gk(q)
if(r.b!==o)throw A.f(A.ab(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a1(q,s);++r.c
return!0},
$iE:1}
A.bH.prototype={
gq(a){var s=this.a
return new A.dc(s.gq(s),this.b,A.h(this).i("dc<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gL(a){var s=this.a
return s.gL(s)},
gJ(a){var s=this.a
return this.b.$1(s.gJ(s))},
gI(a){var s=this.a
return this.b.$1(s.gI(s))},
a1(a,b){var s=this.a
return this.b.$1(s.a1(s,b))}}
A.c4.prototype={$iI:1}
A.dc.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iE:1}
A.V.prototype={
gk(a){return J.a8(this.a)},
a1(a,b){return this.b.$1(J.iQ(this.a,b))}}
A.U.prototype={
gq(a){return new A.bM(J.t(this.a),this.b,this.$ti.i("bM<1>"))},
aM(a,b,c){var s=this.$ti
return new A.bH(this,s.M(c).i("1(2)").a(b),s.i("@<1>").M(c).i("bH<1,2>"))}}
A.bM.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iE:1}
A.bi.prototype={
gq(a){return new A.eP(J.t(this.a),this.b,B.aB,this.$ti.i("eP<1,2>"))}}
A.eP.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.t(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iE:1}
A.du.prototype={
gq(a){var s=this.a
return new A.fn(s.gq(s),this.b,A.h(this).i("fn<1>"))}}
A.eL.prototype={
gk(a){var s=this.a,r=s.gk(s)
s=this.b
if(r>s)return s
return r},
$iI:1}
A.fn.prototype={
l(){if(--this.b>=0)return this.a.l()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iE:1}
A.dv.prototype={
gq(a){return new A.dw(J.t(this.a),this.b,this.$ti.i("dw<1>"))}}
A.dw.prototype={
l(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.l()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iE:1}
A.cf.prototype={
au(a,b){A.dR(b,"count",t.S)
A.aE(b,"count")
return new A.cf(this.a,this.b+b,A.h(this).i("cf<1>"))},
gq(a){var s=this.a
return new A.fk(s.gq(s),this.b,A.h(this).i("fk<1>"))}}
A.dX.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
au(a,b){A.dR(b,"count",t.S)
A.aE(b,"count")
return new A.dX(this.a,this.b+b,this.$ti)},
$iI:1}
A.fk.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iE:1}
A.c5.prototype={
gq(a){return B.aB},
gL(a){return!0},
gk(a){return 0},
gJ(a){throw A.f(A.L())},
gI(a){throw A.f(A.L())},
a1(a,b){throw A.f(A.am(b,0,0,"index",null))},
v(a,b){return!1},
a5(a,b){this.$ti.i("l(1)").a(b)
return!0},
O(a,b){this.$ti.i("l(1)").a(b)
return!1},
bl(a,b){this.$ti.i("l(1)").a(b)
return this},
aM(a,b,c){this.$ti.M(c).i("1(2)").a(b)
return new A.c5(c.i("c5<0>"))},
au(a,b){A.aE(b,"count")
return this},
b6(a,b){var s=J.jn(0,this.$ti.c)
return s},
bI(a){return this.b6(0,!0)}}
A.eM.prototype={
l(){return!1},
gn(){throw A.f(A.L())},
$iE:1}
A.d8.prototype={
gk(a){return J.a8(this.a)},
gL(a){return J.hg(this.a)},
gab(a){return J.hh(this.a)},
gJ(a){return new A.v(this.b,J.d2(this.a))},
a1(a,b){return new A.v(b+this.b,J.iQ(this.a,b))},
v(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.dI(s)){A.m(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.aB()
n=J.dP(this.a,p-this.b)
q=n.gq(n)
return q.l()&&J.G(q.gn(),o)}return!1},
au(a,b){A.dR(b,"count",t.S)
A.aE(b,"count")
return new A.d8(J.dP(this.a,b),b+this.b,A.h(this).i("d8<1>"))},
gq(a){return new A.z(J.t(this.a),this.b,A.h(this).i("z<1>"))}}
A.dW.prototype={
gI(a){var s,r=this.a,q=J.u(r),p=q.gk(r)
if(p<=0)throw A.f(A.L())
s=q.gI(r)
if(p!==q.gk(r))throw A.f(A.ab(this))
return new A.v(p-1+this.b,s)},
v(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.dI(s)){A.m(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.aB()
q=o-this.b
m=this.a
p=J.u(m)
return q<p.gk(m)&&J.G(p.a1(m,q),n)}return!1},
au(a,b){A.dR(b,"count",t.S)
A.aE(b,"count")
return new A.dW(J.dP(this.a,b),this.b+b,this.$ti)},
$iI:1}
A.z.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.v(this.b+s,this.a.gn()):A.q(A.L())},
$iE:1}
A.aj.prototype={
sk(a,b){throw A.f(A.aK("Cannot change the length of a fixed-length list"))},
p(a,b){A.ae(a).i("aj.E").a(b)
throw A.f(A.aK("Cannot add to a fixed-length list"))}}
A.bL.prototype={
m(a,b,c){A.h(this).i("bL.E").a(c)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.f(A.aK("Cannot change the length of an unmodifiable list"))},
p(a,b){A.h(this).i("bL.E").a(b)
throw A.f(A.aK("Cannot add to an unmodifiable list"))},
a8(a,b){A.h(this).i("c(bL.E,bL.E)?").a(b)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
ai(a,b,c,d,e){A.h(this).i("d<bL.E>").a(d)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
az(a,b,c,d){return this.ai(0,b,c,d,0)}}
A.ea.prototype={}
A.b5.prototype={
gk(a){return J.a8(this.a)},
a1(a,b){var s=this.a,r=J.u(s)
return r.a1(s,r.gk(s)-1-b)}}
A.h4.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.fC.prototype={$r:"+after,before(1,2)",$s:2}
A.fD.prototype={$r:"+borrows,here(1,2)",$s:3}
A.cT.prototype={$r:"+bounds,type(1,2)",$s:4}
A.cp.prototype={$r:"+box,points(1,2)",$s:5}
A.fE.prototype={$r:"+bytes,dictionary(1,2)",$s:6}
A.fF.prototype={$r:"+bytes,number(1,2)",$s:7}
A.fG.prototype={$r:"+dictionary,jpeg(1,2)",$s:8}
A.dC.prototype={$r:"+dots,jpeg(1,2)",$s:9}
A.eg.prototype={$r:"+height,width(1,2)",$s:10}
A.fH.prototype={$r:"+isAfterGap,places(1,2)",$s:11}
A.dD.prototype={$r:"+(1,2,3)",$s:12}
A.fI.prototype={$r:"+above,number,object(1,2,3)",$s:13}
A.dE.prototype={$r:"+above,page,value(1,2,3)",$s:14}
A.eh.prototype={$r:"+bytes,filter,number(1,2,3)",$s:15}
A.fJ.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:16}
A.cq.prototype={$r:"+end,start,text(1,2,3)",$s:17}
A.dF.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:18}
A.dG.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:19}
A.fK.prototype={$r:"+isKnown,isRightToLeft,places(1,2,3)",$s:20}
A.fL.prototype={$r:"+line,picture,rect(1,2,3)",$s:21}
A.fM.prototype={$r:"+start,unicode,width(1,2,3)",$s:22}
A.fN.prototype={$r:"+at,bottom,isLine,top(1,2,3,4)",$s:23}
A.fO.prototype={$r:"+box,ids,isAfterGap,text(1,2,3,4)",$s:24}
A.fP.prototype={$r:"+bytes,file,pages,password(1,2,3,4)",$s:25}
A.fQ.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:26}
A.fR.prototype={$r:"+end,gaps,origin,start(1,2,3,4)",$s:27}
A.fS.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:28}
A.fT.prototype={$r:"+end,ids,line,mark,start(1,2,3,4,5)",$s:29}
A.fU.prototype={$r:"+isLine,x1,x2,y1,y2(1,2,3,4,5)",$s:30}
A.fV.prototype={$r:"+end,isNumber,next,room,start,word(1,2,3,4,5,6)",$s:31}
A.dU.prototype={
dR(a,b,c){var s=A.h(this)
return A.uA(this,s.c,s.y[1],b,c)},
gL(a){return this.gk(this)===0},
gab(a){return this.gk(this)!==0},
B(a){return A.t8(this)},
m(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.t2()},
af(a,b){A.t2()},
C(a,b){A.h(this).i("B<1,2>").a(b)
A.t2()},
gaJ(){return new A.c0(this.iW(),A.h(this).i("c0<a4<1,2>>"))},
iW(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga6(),o=o.gq(o),n=A.h(s),m=n.y[1],n=n.i("a4<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.a4(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fO(a,b,c,d){var s=A.x(c,d)
this.aa(0,new A.j4(this,A.h(this).M(c).M(d).i("a4<1,2>(3,4)").a(b),s))
return s},
$iB:1}
A.j4.prototype={
$2(a,b){var s=A.h(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.h(this.a).i("~(1,2)")}}
A.ay.prototype={
gk(a){return this.b.length},
geL(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
aa(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geL()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga6(){return new A.dA(this.geL(),this.$ti.i("dA<1>"))},
gaP(){return new A.dA(this.b,this.$ti.i("dA<2>"))}}
A.dA.prototype={
gk(a){return this.a.length},
gL(a){return 0===this.a.length},
gab(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.cm(s,s.length,this.$ti.i("cm<1>"))}}
A.cm.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iE:1}
A.bU.prototype={
bo(){var s=this,r=s.$map
if(r==null){r=new A.db(s.$ti.i("db<1,2>"))
A.wq(s.a,r)
s.$map=r}return r},
u(a){return this.bo().u(a)},
h(a,b){return this.bo().h(0,b)},
aa(a,b){this.$ti.i("~(1,2)").a(b)
this.bo().aa(0,b)},
ga6(){var s=this.bo()
return new A.a9(s,A.h(s).i("a9<1>"))},
gaP(){var s=this.bo()
return new A.aI(s,A.h(s).i("aI<2>"))},
gk(a){return this.bo().a}}
A.dV.prototype={
p(a,b){A.h(this).c.a(b)
A.xO()}}
A.aT.prototype={
gk(a){return this.b},
gL(a){return this.b===0},
gab(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cm(s,s.length,r.$ti.i("cm<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
e7(a){return A.aX(this,this.$ti.c)}}
A.bj.prototype={
gk(a){return this.a.length},
gL(a){return this.a.length===0},
gab(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.cm(s,s.length,this.$ti.i("cm<1>"))},
bo(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.db(o.$ti.i("db<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.A)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
v(a,b){return this.bo().u(b)},
e7(a){return A.aX(this,this.$ti.c)}}
A.hK.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.ca&&this.a.U(0,b.a)&&A.tO(this)===A.tO(b)},
gG(a){return A.hV(this.a,A.tO(this),B.A,B.A)},
B(a){var s=B.a.ao([A.cw(this.$ti.c)],", ")
return this.a.B(0)+" with "+("<"+s+">")}}
A.ca.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.BS(A.pU(this.a),this.$ti)}}
A.jM.prototype={
$0(){return B.c.bw(1000*this.a.now())},
$S:22}
A.fi.prototype={}
A.kg.prototype={
b5(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.fc.prototype={
B(a){return"Null check operator used on a null value"}}
A.hP.prototype={
B(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ia.prototype={
B(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.jA.prototype={
B(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.eO.prototype={}
A.fZ.prototype={
B(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$icQ:1}
A.b3.prototype={
B(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.wV(r==null?"unknown":r)+"'"},
$ic8:1,
gjH(){return this},
$C:"$1",
$R:1,
$D:null}
A.hm.prototype={$C:"$0",$R:0}
A.hn.prototype={$C:"$2",$R:2}
A.i8.prototype={}
A.i7.prototype={
B(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.wV(s)+"'"}}
A.dS.prototype={
U(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dS))return!1
return this.$_target===b.$_target&&this.a===b.a},
gG(a){return(A.he(this.a)^A.fe(this.$_target))>>>0},
B(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.i1(this.a)+"'")}}
A.i3.prototype={
B(a){return"RuntimeError: "+this.a}}
A.bv.prototype={
gk(a){return this.a},
gL(a){return this.a===0},
gab(a){return this.a!==0},
ga6(){return new A.a9(this,A.h(this).i("a9<1>"))},
gaP(){return new A.aI(this,A.h(this).i("aI<2>"))},
gaJ(){return new A.aH(this,A.h(this).i("aH<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.jb(a)},
jb(a){var s=this.d
if(s==null)return!1
return this.cc(this.eh(s,a),a)>=0},
C(a,b){A.h(this).i("B<1,2>").a(b).aa(0,new A.jq(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.jc(b)},
jc(a){var s,r,q=this.d
if(q==null)return null
s=this.eh(q,a)
r=this.cc(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.h(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.eg(s==null?q.b=q.dw():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.eg(r==null?q.c=q.dw():r,b,c)}else q.je(b,c)},
je(a,b){var s,r,q,p,o=this,n=A.h(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.dw()
r=o.cQ(a)
q=s[r]
if(q==null)s[r]=[o.dz(a,b)]
else{p=o.cc(q,a)
if(p>=0)q[p].b=b
else q.push(o.dz(a,b))}},
af(a,b){var s=this
if(typeof b=="string")return s.f0(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.f0(s.c,b)
else return s.jd(b)},
jd(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cQ(a)
r=n[s]
q=o.cc(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.fd(p)
if(r.length===0)delete n[s]
return p.b},
aa(a,b){var s,r,q=this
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
if(s==null)a[b]=this.dz(b,c)
else s.b=c},
f0(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.fd(s)
delete a[b]
return s.b},
eP(){this.r=this.r+1&1073741823},
dz(a,b){var s=this,r=A.h(s),q=new A.jt(r.c.a(a),r.y[1].a(b))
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
cQ(a){return J.be(a)&1073741823},
eh(a,b){return a[this.cQ(b)]},
cc(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.G(a[r].a,b))return r
return-1},
B(a){return A.t8(this)},
dw(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$it7:1}
A.jq.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.h(this.a).i("~(1,2)")}}
A.jt.prototype={}
A.a9.prototype={
gk(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.a_(s,s.r,s.e,this.$ti.i("a_<1>"))},
v(a,b){return this.a.u(b)},
aa(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.f(A.ab(s))
r=r.c}}}
A.a_.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ab(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iE:1}
A.aI.prototype={
gk(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aD(s,s.r,s.e,this.$ti.i("aD<1>"))},
aa(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.f(A.ab(s))
r=r.c}}}
A.aD.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ab(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iE:1}
A.aH.prototype={
gk(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.f_(s,s.r,s.e,this.$ti.i("f_<1,2>"))}}
A.f_.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ab(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a4(s.a,s.b,r.$ti.i("a4<1,2>"))
r.c=s.c
return!0}},
$iE:1}
A.db.prototype={
cQ(a){return A.Br(a)&1073741823},
cc(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.G(a[r].a,b))return r
return-1}}
A.qJ.prototype={
$1(a){return this.a(a)},
$S:88}
A.qK.prototype={
$2(a,b){return this.a(a,b)},
$S:79}
A.qL.prototype={
$1(a){return this.a(A.ap(a))},
$S:128}
A.a6.prototype={
B(a){return this.fb(!1)},
fb(a){var s,r,q,p,o,n=this.hQ(),m=this.ct(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.uY(o):l+A.N(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hQ(){var s,r=this.$s
while($.lA.length<=r)B.a.p($.lA,null)
s=$.lA[r]
if(s==null){s=this.hu()
B.a.m($.lA,r,s)}return s},
hu(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.jm(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.y6(j,!1,k)
j.$flags=3
return j}}
A.b_.prototype={
ct(){return[this.a,this.b]},
U(a,b){if(b==null)return!1
return b instanceof A.b_&&this.$s===b.$s&&J.G(this.a,b.a)&&J.G(this.b,b.b)},
gG(a){return A.hV(this.$s,this.a,this.b,B.A)}}
A.b0.prototype={
ct(){return[this.a,this.b,this.c]},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.b0&&s.$s===b.$s&&J.G(s.a,b.a)&&J.G(s.b,b.b)&&J.G(s.c,b.c)},
gG(a){var s=this
return A.hV(s.$s,s.a,s.b,s.c)}}
A.bb.prototype={
ct(){return this.a},
U(a,b){if(b==null)return!1
return b instanceof A.bb&&this.$s===b.$s&&A.yX(this.a,b.a)},
gG(a){return A.hV(this.$s,A.J(this.a),B.A,B.A)}}
A.da.prototype={
B(a){return"RegExp/"+this.a+"/"+this.b.flags},
geQ(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.uv(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
hv(){var s,r=this.a
if(!B.h.v(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cL(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fx(s)},
dP(a,b,c){var s=b.length
if(c>s)throw A.f(A.am(c,0,s,null,null))
return new A.id(this,b,c)},
cA(a,b){return this.dP(0,b,0)},
eD(a,b){var s,r=this.geQ()
if(r==null)r=A.h5(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fx(s)},
$ijH:1,
$iyq:1}
A.fx.prototype={
gd3(){return this.b.index},
gbM(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ibW:1,
$ifg:1}
A.id.prototype={
gq(a){return new A.eb(this.a,this.b,this.c)}}
A.eb.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.eD(l,s)
if(p!=null){m.d=p
o=p.gbM()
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
$iE:1}
A.fm.prototype={
gbM(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.f(A.jR(b,null))
return this.c},
$ibW:1,
gd3(){return this.a}}
A.it.prototype={
gq(a){return new A.iu(this.a,this.b,this.c)},
gJ(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.fm(r,s)
throw A.f(A.L())}}
A.iu.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fm(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iE:1}
A.kW.prototype={
c4(){var s=this.b
if(s===this)throw A.f(A.jr(""))
return s}}
A.cK.prototype={
gap(a){return B.e0},
cF(a,b,c){A.bO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fp(a){return this.cF(a,0,null)},
fn(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cE(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fo(a){return this.cE(a,0,null)},
cD(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fl(a){return this.cD(a,0,null)},
iG(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,8)
return new Float64Array(a,b,c)},
fm(a){return this.iG(a,0,null)},
cC(a,b,c){A.bO(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
fj(a){return this.cC(a,0,null)},
$iaa:1,
$icK:1,
$iet:1}
A.e2.prototype={$ie2:1}
A.f7.prototype={
gH(a){if(((a.$flags|0)&2)!==0)return new A.iA(a.buffer)
else return a.buffer},
i2(a,b,c,d){var s=A.am(b,0,c,d,null)
throw A.f(s)},
eq(a,b,c,d){if(b>>>0!==b||b>c)this.i2(a,b,c,d)}}
A.iA.prototype={
cF(a,b,c){var s=A.uC(this.a,b,c)
s.$flags=3
return s},
fp(a){return this.cF(0,0,null)},
fn(a,b,c){var s=A.yd(this.a,b,c)
s.$flags=3
return s},
cE(a,b,c){var s=A.ye(this.a,b,c)
s.$flags=3
return s},
fo(a){return this.cE(0,0,null)},
cD(a,b,c){var s=A.yb(this.a,b,c)
s.$flags=3
return s},
fl(a){return this.cD(0,0,null)},
fm(a){var s=A.yc(this.a,0,null)
s.$flags=3
return s},
cC(a,b,c){var s=A.y9(this.a,b,c)
s.$flags=3
return s},
fj(a){return this.cC(0,0,null)},
$iet:1}
A.f1.prototype={
gap(a){return B.e1},
$iaa:1,
$it0:1}
A.aO.prototype={
gk(a){return a.length},
f4(a,b,c,d,e){var s,r,q=a.length
this.eq(a,b,q,"start")
this.eq(a,c,q,"end")
if(b>c)throw A.f(A.am(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.b2(e,null))
r=d.length
if(r-e<s)throw A.f(A.M("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaN:1,
$ibl:1}
A.cL.prototype={
h(a,b){A.cs(b,a,a.length)
return a[b]},
m(a,b,c){A.a3(c)
a.$flags&2&&A.k(a)
A.cs(b,a,a.length)
a[b]=c},
ai(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.k(a,5)
if(t.dQ.b(d)){this.f4(a,b,c,d,e)
return}this.ee(a,b,c,d,e)},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
$iI:1,
$id:1,
$ij:1}
A.bm.prototype={
m(a,b,c){A.m(c)
a.$flags&2&&A.k(a)
A.cs(b,a,a.length)
a[b]=c},
ai(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.k(a,5)
if(t.aj.b(d)){this.f4(a,b,c,d,e)
return}this.ee(a,b,c,d,e)},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
$iI:1,
$id:1,
$ij:1}
A.f2.prototype={
gap(a){return B.e2},
ah(a,b,c){return new Float32Array(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$ij9:1}
A.f3.prototype={
gap(a){return B.e3},
ah(a,b,c){return new Float64Array(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$ija:1}
A.f4.prototype={
gap(a){return B.e4},
h(a,b){A.cs(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int16Array(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$iji:1}
A.f5.prototype={
gap(a){return B.e5},
h(a,b){A.cs(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int32Array(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$ijj:1}
A.f6.prototype={
gap(a){return B.e6},
h(a,b){A.cs(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int8Array(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$ijk:1}
A.f8.prototype={
gap(a){return B.e8},
h(a,b){A.cs(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint16Array(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$iki:1}
A.f9.prototype={
gap(a){return B.e9},
h(a,b){A.cs(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint32Array(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$ie9:1}
A.fa.prototype={
gap(a){return B.ea},
gk(a){return a.length},
h(a,b){A.cs(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.c1(b,c,a.length)))},
$iaa:1,
$ikj:1}
A.dd.prototype={
gap(a){return B.eb},
gk(a){return a.length},
h(a,b){A.cs(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8Array(a.subarray(b,A.c1(b,c,a.length)))},
cn(a,b){return this.ah(a,b,null)},
$iaa:1,
$idd:1,
$iX:1}
A.fy.prototype={}
A.fz.prototype={}
A.fA.prototype={}
A.fB.prototype={}
A.bJ.prototype={
i(a){return A.h2(v.typeUniverse,this,a)},
M(a){return A.vu(v.typeUniverse,this,a)}}
A.ij.prototype={}
A.ix.prototype={
B(a){return A.b7(this.a,null)}}
A.ii.prototype={
B(a){return this.a}}
A.ei.prototype={$ici:1}
A.kS.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:52}
A.kR.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:153}
A.kT.prototype={
$0(){this.a.$0()},
$S:43}
A.kU.prototype={
$0(){this.a.$0()},
$S:43}
A.m4.prototype={
hh(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.en(new A.m5(this,b),0),a)
else throw A.f(A.aK("`setTimeout()` not found."))},
fz(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.aK("Canceling a timer."))}}
A.m5.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:5}
A.ie.prototype={
dS(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.el(a)
else{s=r.a
if(q.i("d6<1>").b(a))s.ep(a)
else s.eu(a)}},
dT(a,b){var s
if(b==null)b=A.iX(a)
s=this.a
if(this.b)s.dh(new A.bt(a,b))
else s.dd(new A.bt(a,b))}}
A.mK.prototype={
$1(a){return this.a.$2(0,a)},
$S:27}
A.mL.prototype={
$2(a,b){this.a.$2(1,new A.eO(a,t.l.a(b)))},
$S:91}
A.pJ.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:93}
A.cr.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
ii(a,b){var s,r,q
a=A.m(a)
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
o.d=null}q=o.ii(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.vo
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
o.a=A.vo
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.M("sync*"))}return!1},
fg(a){var s,r,q=this
if(a instanceof A.c0){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.t(a)
return 2}},
$iE:1}
A.c0.prototype={
gq(a){return new A.cr(this.a(),this.$ti.i("cr<1>"))}}
A.bt.prototype={
B(a){return A.N(this.a)},
$iag:1,
gbX(){return this.b}}
A.ih.prototype={
dT(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.dd(A.A4(a,b))},
fA(a){return this.dT(a,null)}}
A.fq.prototype={
dS(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.el(r.i("1/").a(a))}}
A.dy.prototype={
jo(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dK(s,t.iW.a(this.d),a.a,t.y,t.K)},
j3(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.ij(l,q,m,a.b,o,n,t.l)
else p=l.dK(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aC(s))){if((r.c&1)!==0)throw A.f(A.b2("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.b2("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aL.prototype={
fT(a,b,c){var s,r,q,p=this.$ti
p.M(c).i("1/(2)").a(a)
s=$.aq
if(s===B.G){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.f(A.d3(b,"onError",u.c))}else{r=p.c
a=s.f_(s,c.i("@<0/>").M(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.AP(b,s)}q=new A.aL(s,c.i("aL<0>"))
r=b==null?1:3
this.dc(new A.dy(q,r,a,b,p.i("@<1>").M(c).i("dy<1,2>")))
return q},
fa(a,b,c){var s,r=this.$ti
r.M(c).i("1/(2)").a(a)
s=new A.aL($.aq,c.i("aL<0>"))
this.dc(new A.dy(s,19,a,b,r.i("@<1>").M(c).i("dy<1,2>")))
return s},
ip(a){this.a=this.a&1|16
this.c=a},
cq(a){this.a=a.a&30|this.a&1
this.c=a.c},
dc(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.j_.a(r.c)
if((s.a&24)===0){s.dc(a)
return}r.cq(s)}q=r.b
q.c5(q,new A.l_(r,a))}},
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
s.c5(s,new A.l3(l,m))}},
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
dh(a){var s=this.cw()
this.ip(a)
A.ed(this,s)},
el(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("d6<1>").b(a)){this.ep(a)
return}this.hk(a)},
hk(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.c5(s,new A.l1(r,a))},
ep(a){A.ti(this.$ti.i("d6<1>").a(a),this,!1)
return},
dd(a){var s
this.a^=2
s=this.b
s.c5(s,new A.l0(this,a))},
$id6:1}
A.l_.prototype={
$0(){A.ed(this.a,this.b)},
$S:5}
A.l3.prototype={
$0(){A.ed(this.b,this.a.a)},
$S:5}
A.l2.prototype={
$0(){A.ti(this.a.a,this.b,!0)},
$S:5}
A.l1.prototype={
$0(){this.a.eu(this.b)},
$S:5}
A.l0.prototype={
$0(){this.a.dh(this.b)},
$S:5}
A.l6.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dL(p,t.mY.a(q.d),t.z)}catch(o){s=A.aC(o)
r=A.dK(o)
if(k.c&&t.A.a(k.b.a.c).a===s){q=k.a
q.c=t.A.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.iX(q)
n=k.a
n.c=new A.bt(q,p)
q=n}q.b=!0
return}if(j instanceof A.aL&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.A.a(j.c)
q.b=!0}return}if(j instanceof A.aL){m=k.b.a
l=new A.aL(m.b,m.$ti)
j.fT(new A.l7(l,m),new A.l8(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:5}
A.l7.prototype={
$1(a){this.a.ht(this.b)},
$S:52}
A.l8.prototype={
$2(a,b){A.h5(a)
t.l.a(b)
this.a.dh(new A.bt(a,b))},
$S:98}
A.l5.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dK(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aC(k)
r=A.dK(k)
q=s
p=r
if(p==null)p=A.iX(q)
o=this.a
o.c=new A.bt(q,p)
o.b=!0}},
$S:5}
A.l4.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.A.a(l.a.a.c)
p=l.b
if(p.a.jo(s)&&p.a.e!=null){p.c=p.a.j3(s)
p.b=!1}}catch(o){r=A.aC(o)
q=A.dK(o)
p=t.A.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.iX(p)
m=l.b
m.c=new A.bt(p,n)
p=m}p.b=!0}},
$S:5}
A.ig.prototype={}
A.is.prototype={}
A.kB.prototype={
jy(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.dL(o,a,t.o)
return q}catch(p){s=A.aC(p)
r=A.dK(p)
o.ds(o,s,r)}},
ft(a,b){return new A.kD(this,this.eZ(this,b.i("0()").a(a),b),b)},
iH(a){return new A.kC(this,this.eZ(this,t.M.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.gjO(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
ds(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.AT(b,c)
return}r=s.ge9()
q=r.gjL()
p=$.aq
try{$.aq=q
s.j2(r,r.gdC(),a,b,c)
$.aq=p}catch(m){o=A.aC(m)
n=A.dK(m)
$.aq=p
l=b===o?c:n
q.ds(r,o,l)}},
dL(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.aq
if(r===a)return b.$0()
s=r
$.aq=a
try{r=b.$0()
return r}finally{$.aq=s}q=null.ge9()
return null.jM(q,q.gdC(),a,b)},
dK(a,b,c,d,e){var s,r,q
d.i("@<0>").M(e).i("1(2)").a(b)
e.a(c)
r=$.aq
if(r===a)return b.$1(c)
s=r
$.aq=a
try{r=b.$1(c)
return r}finally{$.aq=s}q=null.ge9()
return null.j2(q,q.gdC(),a,b,c)},
ij(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").M(f).M(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.aq
if(r===a)return b.$2(c,d)
s=r
$.aq=a
try{r=b.$2(c,d)
return r}finally{$.aq=s}q=null.ge9()
return null.jN(q,q.gdC(),a,b,c,d)},
eZ(a,b,c){c.i("0()").a(b)
return b},
f_(a,b,c,d){c.i("@<0>").M(d).i("1(2)").a(b)
return b},
eY(a,b,c,d,e){c.i("@<0>").M(d).M(e).i("1(2,3)").a(b)
return b},
hM(a,b,c){return null},
c5(a,b){A.AU(a,t.M.a(b))
return},
ez(a,b,c){t.M.a(c)
return A.v8(b,B.G!==a?a.ft(c,t.o):c)}}
A.kD.prototype={
$0(){var s=this.a
return s.dL(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.kC.prototype={
$0(){return this.a.jy(this.b)},
$S:5}
A.oX.prototype={
$0(){A.xU(this.a,this.b)},
$S:5}
A.ee.prototype={
gk(a){return this.a},
gL(a){return this.a===0},
gab(a){return this.a!==0},
ga6(){return new A.dz(this,this.$ti.i("dz<1>"))},
gaP(){var s=this.$ti
return A.jx(new A.dz(this,s.i("dz<1>")),new A.lg(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.hx(a)},
hx(a){var s=this.d
if(s==null)return!1
return this.bm(this.eE(s,a),a)>=0},
C(a,b){this.$ti.i("B<1,2>").a(b).aa(0,new A.lf(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.tj(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.tj(q,b)
return r}else return this.hU(b)},
hU(a){var s,r,q=this.d
if(q==null)return null
s=this.eE(q,a)
r=this.bm(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.ek(s==null?m.b=A.tk():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.ek(r==null?m.c=A.tk():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.tk()
p=A.he(b)&1073741823
o=q[p]
if(o==null){A.tl(q,p,[b,c]);++m.a
m.e=null}else{n=m.bm(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c_(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c_(s.c,b)
else return s.dJ(b)},
dJ(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.he(a)&1073741823
r=n[s]
q=o.bm(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
aa(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.ew()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.ab(m))}},
ew(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.bV(i.a,null,!1,t.z)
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
this.e=null}A.tl(a,b,c)},
c_(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.tj(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
eE(a,b){return a[A.he(b)&1073741823]}}
A.lg.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.lf.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ef.prototype={
bm(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.dz.prototype={
gk(a){return this.a.a},
gL(a){return this.a.a===0},
gab(a){return this.a.a!==0},
gq(a){var s=this.a
return new A.fu(s,s.ew(),this.$ti.i("fu<1>"))},
v(a,b){return this.a.u(b)}}
A.fu.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.ab(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iE:1}
A.bA.prototype={
eR(){return new A.bA(A.h(this).i("bA<1>"))},
gq(a){var s=this,r=new A.cn(s,s.r,A.h(s).i("cn<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gL(a){return this.a===0},
gab(a){return this.a!==0},
v(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.nF.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.nF.a(r[b])!=null}else return this.hw(b)},
hw(a){var s=this.d
if(s==null)return!1
return this.bm(s[this.di(a)],a)>=0},
gJ(a){var s=this.e
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
gI(a){var s=this.f
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.ej(s==null?q.b=A.tn():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.ej(r==null?q.c=A.tn():r,b)}else return q.hi(b)},
hi(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.tn()
r=p.di(a)
q=s[r]
if(q==null)s[r]=[p.dg(a)]
else{if(p.bm(q,a)>=0)return!1
q.push(p.dg(a))}return!0},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c_(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c_(s.c,b)
else return s.dJ(b)},
dJ(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.di(a)
r=n[s]
q=o.bm(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.es(p)
return!0},
ej(a,b){A.h(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.dg(b)
return!0},
c_(a,b){var s
if(a==null)return!1
s=t.nF.a(a[b])
if(s==null)return!1
this.es(s)
delete a[b]
return!0},
er(){this.r=this.r+1&1073741823},
dg(a){var s,r=this,q=new A.ik(A.h(r).c.a(a))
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
di(a){return J.be(a)&1073741823},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.G(a[r].a,b))return r
return-1},
$iux:1}
A.ik.prototype={}
A.cn.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.ab(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iE:1}
A.F.prototype={
gq(a){return new A.as(a,this.gk(a),A.ae(a).i("as<F.E>"))},
a1(a,b){return this.h(a,b)},
gL(a){return this.gk(a)===0},
gab(a){return!this.gL(a)},
gJ(a){if(this.gk(a)===0)throw A.f(A.L())
return this.h(a,0)},
gI(a){if(this.gk(a)===0)throw A.f(A.L())
return this.h(a,this.gk(a)-1)},
v(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.G(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.f(A.ab(a))}return!1},
a5(a,b){var s,r
A.ae(a).i("l(F.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gk(a))throw A.f(A.ab(a))}return!0},
O(a,b){var s,r
A.ae(a).i("l(F.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.f(A.ab(a))}return!1},
ao(a,b){var s
if(this.gk(a)===0)return""
s=A.te("",a,b)
return s.charCodeAt(0)==0?s:s},
bl(a,b){var s=A.ae(a)
return new A.U(a,s.i("l(F.E)").a(b),s.i("U<F.E>"))},
aM(a,b,c){var s=A.ae(a)
return new A.V(a,s.M(c).i("1(F.E)").a(b),s.i("@<F.E>").M(c).i("V<1,2>"))},
cH(a,b,c){var s=A.ae(a)
return new A.bi(a,s.M(c).i("d<1>(F.E)").a(b),s.i("@<F.E>").M(c).i("bi<1,2>"))},
W(a,b){var s,r,q,p=this
A.ae(a).i("F.E(F.E,F.E)").a(b)
s=p.gk(a)
if(s===0)throw A.f(A.L())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gk(a))throw A.f(A.ab(a))}return r},
bG(a,b,c,d){var s,r,q
d.a(b)
A.ae(a).M(d).i("1(1,F.E)").a(c)
s=this.gk(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gk(a))throw A.f(A.ab(a))}return r},
au(a,b){return A.aP(a,b,null,A.ae(a).i("F.E"))},
cX(a,b){return A.aP(a,0,A.iG(b,"count",t.S),A.ae(a).i("F.E"))},
b6(a,b){var s,r,q,p,o=this
if(o.gL(a)){s=J.jn(0,A.ae(a).i("F.E"))
return s}r=o.h(a,0)
q=A.bV(o.gk(a),r,!0,A.ae(a).i("F.E"))
for(p=1;p<o.gk(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bI(a){return this.b6(a,!0)},
p(a,b){var s
A.ae(a).i("F.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
cG(a,b){return new A.c2(a,A.ae(a).i("@<F.E>").M(b).i("c2<1,2>"))},
a8(a,b){var s,r=A.ae(a)
r.i("c(F.E,F.E)?").a(b)
s=b==null?A.Bp():b
A.i6(a,0,this.gk(a)-1,s,r.i("F.E"))},
ah(a,b,c){var s,r=this.gk(a)
if(c==null)c=r
A.bx(b,c,r)
s=A.r(this.cl(a,b,c),A.ae(a).i("F.E"))
return s},
cl(a,b,c){A.bx(b,c,this.gk(a))
return A.aP(a,b,c,A.ae(a).i("F.E"))},
aC(a,b,c,d){var s,r,q=A.ae(a)
q.i("F.E?").a(d)
s=d==null?q.i("F.E").a(d):d
A.bx(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
ai(a,b,c,d,e){var s,r,q,p,o
A.ae(a).i("d<F.E>").a(d)
A.bx(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aE(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dP(d,e).b6(0,!1)
r=0}p=J.u(q)
if(r+s>p.gk(q))throw A.f(A.ur())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
bO(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.G(this.h(a,s),b))return s
return-1},
bx(a,b){return this.bO(a,b,0)},
bA(a,b,c){var s,r
A.ae(a).i("d<F.E>").a(c)
if(t.j.b(c))this.az(a,b,b+c.length,c)
else for(s=J.t(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
gfS(a){return new A.b5(a,A.ae(a).i("b5<F.E>"))},
B(a){return A.t4(a,"[","]")},
$iI:1,
$id:1,
$ij:1}
A.S.prototype={
dR(a,b,c){var s=A.h(this)
return A.uA(this,s.i("S.K"),s.i("S.V"),b,c)},
aa(a,b){var s,r,q,p=A.h(this)
p.i("~(S.K,S.V)").a(b)
for(s=this.ga6(),s=s.gq(s),p=p.i("S.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
C(a,b){A.h(this).i("B<S.K,S.V>").a(b).aa(0,new A.ju(this))},
fW(a,b,c){var s,r=this,q=A.h(r)
q.i("S.K").a(a)
q.i("S.V(S.V)").a(b)
q.i("S.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("S.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.f(A.d3(a,"key","Key not in map."))},
gaJ(){var s=this.ga6(),r=A.h(this).i("a4<S.K,S.V>"),q=A.h(s)
return A.jx(s,q.M(r).i("1(d.E)").a(new A.jv(this)),q.i("d.E"),r)},
fO(a,b,c,d){var s,r,q,p,o,n=A.h(this)
n.M(c).M(d).i("a4<1,2>(S.K,S.V)").a(b)
s=A.x(c,d)
for(r=this.ga6(),r=r.gq(r),n=n.i("S.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
cf(a,b){var s,r,q,p,o,n=this,m=A.h(n)
m.i("l(S.K,S.V)").a(b)
s=A.b([],m.i("y<S.K>"))
for(r=n.ga6(),r=r.gq(r),m=m.i("S.V");r.l();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.A)(s),++o)n.af(0,s[o])},
u(a){return this.ga6().v(0,a)},
gk(a){var s=this.ga6()
return s.gk(s)},
gL(a){var s=this.ga6()
return s.gL(s)},
gab(a){var s=this.ga6()
return s.gab(s)},
gaP(){return new A.fv(this,A.h(this).i("fv<S.K,S.V>"))},
B(a){return A.t8(this)},
$iB:1}
A.ju.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.i("S.K").a(a),r.i("S.V").a(b))},
$S(){return A.h(this.a).i("~(S.K,S.V)")}}
A.jv.prototype={
$1(a){var s=this.a,r=A.h(s)
r.i("S.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("S.V").a(s)
return new A.a4(a,s,r.i("a4<S.K,S.V>"))},
$S(){return A.h(this.a).i("a4<S.K,S.V>(S.K)")}}
A.jw.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.N(a)
r.a=(r.a+=s)+": "
s=A.N(b)
r.a+=s},
$S:58}
A.fv.prototype={
gk(a){var s=this.a
return s.gk(s)},
gL(a){var s=this.a
return s.gL(s)},
gab(a){var s=this.a
return s.gab(s)},
gJ(a){var s=this.a,r=s.ga6()
r=s.h(0,r.gJ(r))
return r==null?this.$ti.y[1].a(r):r},
gI(a){var s=this.a,r=s.ga6()
r=s.h(0,r.gI(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga6()
return new A.fw(r.gq(r),s,this.$ti.i("fw<1,2>"))}}
A.fw.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iE:1}
A.ce.prototype={
gL(a){return this.gk(this)===0},
gab(a){return this.gk(this)!==0},
C(a,b){var s
for(s=J.t(A.h(this).i("d<1>").a(b));s.l();)this.p(0,s.gn())},
iM(a){var s
for(s=J.t(a);s.l();)if(!this.v(0,s.gn()))return!1
return!0},
bt(a){var s,r,q=this.e7(0)
for(s=this.gq(this);s.l();){r=s.gn()
if(a.v(0,r))q.af(0,r)}return q},
aM(a,b,c){var s=A.h(this)
return new A.c4(this,s.M(c).i("1(2)").a(b),s.i("@<1>").M(c).i("c4<1,2>"))},
B(a){return A.t4(this,"{","}")},
bl(a,b){var s=A.h(this)
return new A.U(this,s.i("l(1)").a(b),s.i("U<1>"))},
W(a,b){var s,r
A.h(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.l())throw A.f(A.L())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
a5(a,b){var s
A.h(this).i("l(1)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
O(a,b){var s
A.h(this).i("l(1)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
au(a,b){return A.v6(this,b,A.h(this).c)},
gJ(a){var s=this.gq(this)
if(!s.l())throw A.f(A.L())
return s.gn()},
gI(a){var s,r=this.gq(this)
if(!r.l())throw A.f(A.L())
do s=r.gn()
while(r.l())
return s},
a1(a,b){var s,r
A.aE(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.hH(b,b-r,this,null,"index"))},
$iI:1,
$id:1,
$iaJ:1}
A.fX.prototype={
bt(a){var s,r,q,p=this,o=p.eR()
for(s=A.aB(p,p.r,A.h(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.v(0,q))o.p(0,q)}return o},
e7(a){var s=this.eR()
s.C(0,this)
return s}}
A.iz.prototype={
ae(a){var s,r,q=a.length,p=A.bx(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.f(A.d3(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.iy.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bx(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.f(A.jb("Invalid value in input: "+p,null,null))
return this.hz(a,0,r)}}return A.bK(a,0,r)},
hz(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.bX((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.hl.prototype={$ibY:1}
A.ew.prototype={}
A.az.prototype={
bY(a){A.h(this).i("bY<az.T>").a(a)
throw A.f(A.aK("This converter does not support chunked conversions: "+this.B(0)))}}
A.hs.prototype={}
A.jd.prototype={
B(a){return"element"}}
A.hy.prototype={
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
case"/":break}if(p!=null){if(q==null)q=new A.b8("")
if(r>b)q.a+=B.h.b9(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.b9(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.hQ.prototype={
ac(a){var s
t.L.a(a)
s=B.cb.ae(a)
return s}}
A.hS.prototype={}
A.hR.prototype={}
A.ic.prototype={
ae(a){var s,r,q,p=a.length,o=A.bx(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.m7(s)
if(r.hR(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dO()}return B.e.ah(s,0,r.b)}}
A.m7.prototype={
dO(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
return!0}else{n.dO()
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
k.dO()}else if(n<=2047){m=k.b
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
A.hr.prototype={
$0(){var s=this
return A.q(A.b2("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:57}
A.bg.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.bg&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gG(a){return A.hV(this.a,this.b,B.A,B.A)},
ad(a,b){var s
t.cs.a(b)
s=B.b.ad(this.a,b.a)
if(s!==0)return s
return B.b.ad(this.b,b.b)},
jE(){var s=this
if(s.c)return s
return new A.bg(s.a,s.b,!0)},
B(a){var s=this,r=A.ul(A.i0(s)),q=A.c3(A.uW(s)),p=A.c3(A.uS(s)),o=A.c3(A.uT(s)),n=A.c3(A.uV(s)),m=A.c3(A.uX(s)),l=A.j5(A.uU(s)),k=s.b,j=k===0?"":A.j5(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
jD(){var s=this,r=A.i0(s)>=-9999&&A.i0(s)<=9999?A.ul(A.i0(s)):A.xR(A.i0(s)),q=A.c3(A.uW(s)),p=A.c3(A.uS(s)),o=A.c3(A.uT(s)),n=A.c3(A.uV(s)),m=A.c3(A.uX(s)),l=A.j5(A.uU(s)),k=s.b,j=k===0?"":A.j5(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ibf:1}
A.cB.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.cB&&this.a===b.a},
gG(a){return B.b.gG(this.a)},
ad(a,b){return B.b.ad(this.a,t.jS.a(b).a)},
B(a){var s,r,q,p,o,n=this.a,m=B.b.a3(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.b.a3(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.b.a3(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.h.bR(B.b.B(n%1e6),6,"0")},
$ibf:1}
A.kY.prototype={
B(a){return this.b1()}}
A.ag.prototype={
gbX(){return A.yk(this)}}
A.hj.prototype={
B(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.j8(s)
return"Assertion failed"}}
A.ci.prototype={}
A.bF.prototype={
gdm(){return"Invalid argument"+(!this.a?"(s)":"")},
gdl(){return""},
B(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.N(p),n=s.gdm()+q+o
if(!s.a)return n
return n+s.gdl()+": "+A.j8(s.gdZ())},
gdZ(){return this.b}}
A.cd.prototype={
gdZ(){return A.iB(this.b)},
gdm(){return"RangeError"},
gdl(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.N(q):""
else if(q==null)s=": Not greater than or equal to "+A.N(r)
else if(q>r)s=": Not in inclusive range "+A.N(r)+".."+A.N(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.N(r)
return s}}
A.hG.prototype={
gdZ(){return A.m(this.b)},
gdm(){return"RangeError"},
gdl(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$icd:1,
gk(a){return this.f}}
A.fo.prototype={
B(a){return"Unsupported operation: "+this.a}}
A.i9.prototype={
B(a){return"UnimplementedError: "+this.a}}
A.dt.prototype={
B(a){return"Bad state: "+this.a}}
A.hp.prototype={
B(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.j8(s)+"."}}
A.hW.prototype={
B(a){return"Out of Memory"},
gbX(){return null},
$iag:1}
A.fl.prototype={
B(a){return"Stack Overflow"},
gbX(){return null},
$iag:1}
A.kZ.prototype={
B(a){return"Exception: "+this.a}}
A.c7.prototype={
B(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.h.b9(e,0,75)+"..."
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
k=""}return g+l+B.h.b9(e,i,j)+k+"\n"+B.h.a2(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.N(f)+")"):g}}
A.d.prototype={
cG(a,b){return A.dT(this,A.h(this).i("d.E"),b)},
aM(a,b,c){var s=A.h(this)
return A.jx(this,s.M(c).i("1(d.E)").a(b),s.i("d.E"),c)},
bl(a,b){var s=A.h(this)
return new A.U(this,s.i("l(d.E)").a(b),s.i("U<d.E>"))},
cH(a,b,c){var s=A.h(this)
return new A.bi(this,s.M(c).i("d<1>(d.E)").a(b),s.i("@<d.E>").M(c).i("bi<1,2>"))},
v(a,b){var s
for(s=this.gq(this);s.l();)if(J.G(s.gn(),b))return!0
return!1},
W(a,b){var s,r
A.h(this).i("d.E(d.E,d.E)").a(b)
s=this.gq(this)
if(!s.l())throw A.f(A.L())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
bG(a,b,c,d){var s,r
d.a(b)
A.h(this).M(d).i("1(1,d.E)").a(c)
for(s=this.gq(this),r=b;s.l();)r=c.$2(r,s.gn())
return r},
a5(a,b){var s
A.h(this).i("l(d.E)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
ao(a,b){var s,r,q=this.gq(this)
if(!q.l())return""
s=J.cy(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.cy(q.gn())
while(q.l())}else{r=s
do r=r+b+J.cy(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
O(a,b){var s
A.h(this).i("l(d.E)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
b6(a,b){var s=A.h(this).i("d.E")
if(b)s=A.r(this,s)
else{s=A.r(this,s)
s.$flags=1
s=s}return s},
bI(a){return this.b6(0,!0)},
gk(a){var s,r=this.gq(this)
for(s=0;r.l();)++s
return s},
gL(a){return!this.gq(this).l()},
gab(a){return!this.gL(this)},
jA(a,b){var s=A.h(this)
return new A.dv(this,s.i("l(d.E)").a(b),s.i("dv<d.E>"))},
au(a,b){return A.v6(this,b,A.h(this).i("d.E"))},
gJ(a){var s=this.gq(this)
if(!s.l())throw A.f(A.L())
return s.gn()},
gI(a){var s,r=this.gq(this)
if(!r.l())throw A.f(A.L())
do s=r.gn()
while(r.l())
return s},
iZ(a,b,c){var s,r=A.h(this)
r.i("l(d.E)").a(b)
r.i("d.E()?").a(c)
for(r=this.gq(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a1(a,b){var s,r
A.aE(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.hH(b,b-r,this,null,"index"))},
B(a){return A.xZ(this,"(",")")}}
A.ft.prototype={
a1(a,b){var s=this.a
if(0>b||b>=s)A.q(A.hH(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.a4.prototype={
B(a){return"MapEntry("+A.N(this.a)+": "+A.N(this.b)+")"}}
A.aA.prototype={
gG(a){return A.p.prototype.gG.call(this,0)},
B(a){return"null"}}
A.p.prototype={$ip:1,
U(a,b){return this===b},
gG(a){return A.fe(this)},
B(a){return"Instance of '"+A.i1(this)+"'"},
gap(a){return A.BK(this)},
toString(){return this.B(this)}}
A.iv.prototype={
B(a){return""},
$icQ:1}
A.jY.prototype={
giT(){var s,r=this.b
if(r==null)r=$.tc.$0()
s=r-this.a
if($.tZ()===1e6)return s
return s*1000}}
A.cP.prototype={
gq(a){return new A.fh(this.a)},
gI(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.f(A.M("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.vC(q,r)}return r}}
A.fh.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.vC(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iE:1}
A.b8.prototype={
gk(a){return this.a.length},
B(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.jz.prototype={
B(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.r1.prototype={
$1(a){var s,r,q,p
if(A.w1(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga6(),s=s.gq(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.C(p,J.iR(a,this,t.z))
return p}else return a},
$S:21}
A.re.prototype={
$1(a){return this.a.dS(this.b.i("0/?").a(a))},
$S:27}
A.rf.prototype={
$1(a){if(a==null)return this.a.fA(new A.jz(a===undefined))
return this.a.fA(a)},
$S:27}
A.q2.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.w0(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.bg(A.um(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.f(A.b2("structured clone of RegExp",null))
if(a instanceof Promise)return A.wQ(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.x(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.a7(o),q=s.gq(o);q.l();)n.push(A.wm(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.m(a.length)
for(s=J.u(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:21}
A.lj.prototype={
hd(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.f(A.aK("No source of cryptographically secure random numbers available."))},
jq(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.f(A.yp("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.k(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.m(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bE(B.cK.gH(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.ht.prototype={}
A.je.prototype={
ha(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.f(B.c3)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.f(B.c5)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.f(B.c4)
j=B.b.a0(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.ky.prototype={}
A.mp.prototype={
iO(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.T
try{s=A.BM("zlib",!1,r,new A.mq(this,a,b,!1,!1))
return s}finally{a.sdQ(q)}},
hF(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
h===$&&A.i()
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
i=a.e5()
r=this.a
A.q(A.iW("zlib stream needs a preset dictionary"))
if(A.ws(r,1)!==i)A.q(A.iW("zlib stream needs another preset dictionary"))}m=b instanceof A.cN&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cN(new Uint8Array(i),B.F)}l=new A.jg(a,i,!0)
l.io(r)
l.hY()
k=l.c.bS()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.e5()
break A}if(!l.f){b.b7(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.b7(k)
return!1}a.e5()
s=k
break A}if(s!=null)b.b7(s)
return!0}}
A.mq.prototype={
$0(){var s=this
return s.a.hF(s.b,s.c,s.d,s.e)},
$S:36}
A.kA.prototype={}
A.mr.prototype={
iV(a,b,c,d,e){var s=b.a
b.a=B.T
try{this.iD(a,b,c,e)}finally{b.sdQ(s)}},
iD(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.E(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.ag(q+o,31)!==0;)++p
b.E(o)
n=a.c
m=A.BF(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.xS(a,this.a,l,6,b,o)
b.b8(m)}}
A.ec.prototype={
b1(){return"_DeflateFlushMode."+this.b}}
A.j6.prototype={
i_(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.f(A.b2("Invalid Deflate parameters",null))
r=m.hV(a)
if(r==null)return!1
$.cA.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(c!=null&&c>=0){s=c+262
q=9
for(;;){if(!(q<d&&B.b.bE(1,q)<=s))break;++q}s=c+2
p=10
for(;;){if(!(p<14&&B.b.bE(1,p)<s))break;++p}o=p
d=q}else o=14
m.as=d
s=m.Q=B.b.bE(1,d)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.b.bE(1,o)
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
s.c=$.xi()
s=m.R8
s.a=m.p2
s.c=$.xh()
s=m.RG
s.a=m.p3
s.c=$.xg()
m.aL=m.aK=0
m.ca=8
m.eH()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
hH(a){var s,r,q,p,o=this,n=o.x
n===$&&A.i()
if(n!==0)o.dq()
n=o.a
s=n.c
n=n.d
n===$&&A.i()
r=!0
if(s>=n){n=o.k2
n===$&&A.i()
if(n===0)n=a!==B.ae&&o.c!==666
else n=r}else n=r
if(n){switch($.cA.c4().e){case 0:q=o.hK(a)
break
case 1:q=o.hI(a)
break
case 2:q=o.hJ(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.ep){o.aj(2,3)
n=$.rR()
o.bK(256,n)
o.fs()
s=o.ca
s===$&&A.i()
r=o.aL
r===$&&A.i()
if(1+s+10-r<9){o.aj(2,3)
o.bK(256,n)
o.fs()}o.ca=7}else{o.fc(0,0,!1)
if(a===B.eq){n=o.cy
n===$&&A.i()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.i()
s.$flags&2&&A.k(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.dq()}}if(a!==B.a6)return 0
return 1},
eH(){var s=this,r=s.p1
r===$&&A.i()
B.t.aC(r,0,572,0)
r=s.p2
r===$&&A.i()
B.t.aC(r,0,60,0)
r=s.p3
r===$&&A.i()
B.t.aC(r,0,38,0)
r=s.p1
r.$flags&2&&A.k(r)
r[512]=1
s.y2=s.cJ=s.b3=s.bN=0},
dG(a,b){var s,r,q,p,o,n,m=this.ry
if(!(b>=0&&b<573))return A.a(m,b)
s=m[b]
r=b<<1>>>0
q=m.$flags|0
p=this.x2
for(;;){o=this.to
o===$&&A.i()
if(!(r<=o))break
if(r<o){o=r+1
if(!(o>=0&&o<573))return A.a(m,o)
o=m[o]
if(!(r>=0&&r<573))return A.a(m,r)
o=A.un(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.un(a,s,m[r],p))break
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
if(m<q){p===$&&A.i()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.k(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.i()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.k(p)
p[l]=i+1}p===$&&A.i()
l=p[32]
p.$flags&2&&A.k(p)
p[32]=l+1}else if(m<=10){p===$&&A.i()
l=p[34]
p.$flags&2&&A.k(p)
p[34]=l+1}else{p===$&&A.i()
l=p[36]
p.$flags&2&&A.k(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
hl(){var s,r,q=this,p=q.p1
p===$&&A.i()
s=q.p4.b
s===$&&A.i()
q.f2(p,s)
s=q.p2
s===$&&A.i()
p=q.R8.b
p===$&&A.i()
q.f2(s,p)
q.RG.df(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.i()
s=$.u1()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b3
p===$&&A.i()
q.b3=p+(3*(r+1)+5+5+4)
return r},
ik(a,b,c){var s,r,q,p,o=this
o.aj(a-257,5)
s=b-1
o.aj(s,5)
o.aj(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.i()
p=$.u1()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.aj(q[p],3)}q=o.p1
q===$&&A.i()
o.f3(q,a-1)
q=o.p2
q===$&&A.i()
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
i===$&&A.i()
if(!(m<78))return A.a(i,m)
h=i[m]
if(!(j<78))return A.a(i,j)
g.aj(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.i()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.aj(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.i()
g.aj(m[32]&65535,m[33]&65535)
g.aj(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.i()
g.aj(m[34]&65535,m[35]&65535)
g.aj(n-3,3)}else{m===$&&A.i()
g.aj(m[36]&65535,m[37]&65535)
g.aj(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
ib(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.i()
r=q.x
r===$&&A.i()
B.e.ai(s,r,r+c,a,b)
q.x=q.x+c},
aR(a){var s,r=this.f
r===$&&A.i()
s=this.x
s===$&&A.i()
this.x=s+1
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bK(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.aj(s&65535,b[r]&65535)},
aj(a,b){var s,r=this,q=r.aL
q===$&&A.i()
s=r.aK
if(q>16-b){s===$&&A.i()
q=r.aK=(s|B.b.a0(a,q)&65535)>>>0
r.aR(q)
r.aR(A.bc(q,8))
r.aK=A.bc(a,16-r.aL)
r.aL=r.aL+(b-16)}else{s===$&&A.i()
r.aK=(s|B.b.a0(a,q)&65535)>>>0
r.aL=q+b}},
c7(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.i()
s=n.cI
s===$&&A.i()
r=n.y2
r===$&&A.i()
r=s+r*2
s=A.bc(a,8)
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
r===$&&A.i()
r+=m
if(!(r<q))return A.a(s,r)
s[r]=b
n.y2=m+1
if(a===0){m=n.p1
m===$&&A.i()
s=b*2
if(!(s>=0&&s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.k(m)
m[s]=r+1}else{m=n.cJ
m===$&&A.i()
n.cJ=m+1
m=n.p1
m===$&&A.i()
s=$.u3()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.k(m)
m[s]=r+1
r=n.p2
r===$&&A.i()
s=A.vf(a-1)*2
if(!(s<122))return A.a(r,s)
m=r[s]
r.$flags&2&&A.k(r)
r[s]=m+1}m=n.y2
if((m&8191)===0){s=n.k4
s===$&&A.i()
s=s>2}else s=!1
if(s){p=m*8
m=n.id
m===$&&A.i()
s=n.fr
s===$&&A.i()
for(o=0;o<30;++o){r=n.p2
r===$&&A.i()
q=o*2
if(!(q<122))return A.a(r,q)
q=r[q]
r=$.rQ()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.bc(p,3)
r=n.cJ
r===$&&A.i()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.i()
return m===s-1},
ev(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.i()
if(j!==0){s=0
do{j=k.f
j===$&&A.i()
r=k.cI
r===$&&A.i()
r+=s*2
q=j.length
if(!(r<q))return A.a(j,r)
p=j[r];++r
if(!(r<q))return A.a(j,r)
o=p<<8&65280|j[r]&255
r=k.xr
r===$&&A.i()
r+=s
if(!(r<q))return A.a(j,r)
n=j[r]&255;++s
if(o===0)k.bK(n,a)
else{j=$.u3()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bK(m+256+1,a)
j=$.u2()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.xe()
if(!(m<j.length))return A.a(j,m)
k.aj(n-j[m],l)}--o
m=A.vf(o)
k.bK(m,b)
j=$.rQ()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.xd()
if(!(m<j.length))return A.a(j,m)
k.aj(o-j[m],l)}}}while(s<k.y2)}k.bK(256,a)
if(513>=a.length)return A.a(a,513)
k.ca=a[513]},
h3(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.i()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.i()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.i()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.bc(o,2)?0:1},
fs(){var s=this,r=s.aL
r===$&&A.i()
if(r===16){r=s.aK
r===$&&A.i()
s.aR(r)
s.aR(A.bc(r,8))
s.aL=s.aK=0}else if(r>=8){r=s.aK
r===$&&A.i()
s.aR(r)
s.aK=A.bc(s.aK,8)
s.aL=s.aL-8}},
en(){var s=this,r=s.aL
r===$&&A.i()
if(r>8){r=s.aK
r===$&&A.i()
s.aR(r)
s.aR(A.bc(r,8))}else if(r>0){r=s.aK
r===$&&A.i()
s.aR(r)}s.aL=s.aK=0},
bn(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.i()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.i()
m=r-m
r=n.k4
r===$&&A.i()
if(r>0){if(n.y===2)n.h3()
n.p4.df(n)
n.R8.df(n)
q=n.hl()
r=n.b3
r===$&&A.i()
p=A.bc(r+3+7,3)
r=n.bN
r===$&&A.i()
o=A.bc(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.fc(s,m,a)
else if(o===p){n.aj(2+(a?1:0),3)
n.ev($.rR(),$.u4())}else{n.aj(4+(a?1:0),3)
m=n.p4.b
m===$&&A.i()
s=n.R8.b
s===$&&A.i()
n.ik(m+1,s+1,q+1)
s=n.p1
s===$&&A.i()
m=n.p2
m===$&&A.i()
n.ev(s,m)}n.eH()
if(a)n.en()
n.fr=n.id
n.dq()},
hK(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.i()
s=m-5
s=65535>s?s:65535
for(m=a===B.ae;;){r=n.k2
r===$&&A.i()
if(r<=1){n.dn()
r=n.k2
q=r===0
if(q&&m)return 0
if(q)break}q=n.id
q===$&&A.i()
r=n.id=q+r
n.k2=0
q=n.fr
q===$&&A.i()
p=q+s
if(r>=p){n.k2=r-p
n.id=p
n.bn(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.i()
if(r-q>=o-262)n.bn(!1)}m=a===B.a6
n.bn(m)
return m?3:1},
fc(a,b,c){var s,r=this
r.aj(c?1:0,3)
r.en()
r.ca=8
r.aR(b)
r.aR(A.bc(b,8))
s=(~b>>>0)+65536&65535
r.aR(s)
r.aR(A.bc(s,8))
s=r.ax
s===$&&A.i()
r.ib(s,a,b)},
dn(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
do{s=h.ay
s===$&&A.i()
r=h.k2
r===$&&A.i()
q=h.id
q===$&&A.i()
p=s-r-q
if(p===0&&q===0&&r===0){s=h.Q
s===$&&A.i()
p=s}else{s=h.Q
s===$&&A.i()
if(q>=s+s-262){r=h.ax
r===$&&A.i()
B.e.ai(r,0,s,r,s)
s=h.k1
o=h.Q
h.k1=s-o
h.id=h.id-o
s=h.fr
s===$&&A.i()
h.fr=s-o
s=h.cy
s===$&&A.i()
r=h.CW
r===$&&A.i()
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
s===$&&A.i()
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
r===$&&A.i()
if(s>=r)return
s=h.ax
s===$&&A.i()
l=h.ie(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.i()
i=B.b.a0(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.i()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
hI(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.ae,r=0;;){q=i.k2
q===$&&A.i()
if(q<262){i.dn()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.i()
p=i.dy
p===$&&A.i()
p=B.b.a0(q,p)
q=i.ax
q===$&&A.i()
o=i.id
o===$&&A.i()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=i.dx
q===$&&A.i()
q=((p^n&255)&q)>>>0
i.cx=q
n=i.CW
n===$&&A.i()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=i.ch
m===$&&A.i()
l=i.at
l===$&&A.i()
l=(o&l)>>>0
m.$flags&2&&A.k(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.k(n)
n[q]=o}if(r!==0){q=i.id
q===$&&A.i()
p=i.Q
p===$&&A.i()
p=(q-r&65535)<=p-262
q=p}else q=!1
if(q){q=i.ok
q===$&&A.i()
if(q!==2)i.fx=i.eO(r)}q=i.fx
q===$&&A.i()
p=i.id
if(q>=3){p===$&&A.i()
k=i.c7(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.cA.b
if(o===$.cA)A.q(A.jr(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.i()
n=i.dy
n===$&&A.i()
n=B.b.a0(o,n)
o=i.ax
o===$&&A.i()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=i.dx
o===$&&A.i()
o=((n^m&255)&o)>>>0
i.cx=o
m=i.CW
m===$&&A.i()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=i.ch
l===$&&A.i()
j=i.at
j===$&&A.i()
j=(p&j)>>>0
l.$flags&2&&A.k(l)
if(!(j>=0&&j<l.length))return A.a(l,j)
l[j]=n
m.$flags&2&&A.k(m)
m[o]=p}while(q=i.fx=q-1,q!==0)
i.id=p+1}else{q=i.id=i.id+p
i.fx=0
p=i.ax
p===$&&A.i()
o=p.length
if(!(q>=0&&q<o))return A.a(p,q)
n=p[q]&255
i.cx=n
m=i.dy
m===$&&A.i()
m=B.b.a0(n,m);++q
if(!(q<o))return A.a(p,q)
q=p[q]
p=i.dx
p===$&&A.i()
i.cx=((m^q&255)&p)>>>0}}else{q=i.ax
q===$&&A.i()
p===$&&A.i()
if(!(p>=0&&p<q.length))return A.a(q,p)
k=i.c7(0,q[p]&255)
i.k2=i.k2-1
i.id=i.id+1}if(k)i.bn(!1)}s=a===B.a6
i.bn(s)
return s?3:1},
hJ(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.ae,r=0;;){q=h.k2
q===$&&A.i()
if(q<262){h.dn()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.i()
p=h.dy
p===$&&A.i()
p=B.b.a0(q,p)
q=h.ax
q===$&&A.i()
o=h.id
o===$&&A.i()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=h.dx
q===$&&A.i()
q=((p^n&255)&q)>>>0
h.cx=q
n=h.CW
n===$&&A.i()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=h.ch
m===$&&A.i()
l=h.at
l===$&&A.i()
l=(o&l)>>>0
m.$flags&2&&A.k(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.k(n)
n[q]=o}q=h.fx
q===$&&A.i()
h.k3=q
h.fy=h.k1
h.fx=2
p=!1
if(r!==0){o=$.cA.b
if(o===$.cA)A.q(A.jr(""))
if(q<o.b){q=h.id
q===$&&A.i()
p=h.Q
p===$&&A.i()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.i()
if(q!==2){q=h.eO(r)
h.fx=q}else q=p
o=!1
if(q<=5)if(h.ok!==1){if(q===3){o=h.id
o===$&&A.i()
o=o-h.k1>4096}}else o=!0
if(o){h.fx=2
q=p}}else q=p
p=h.k3
if(p>=3&&q<=p){q=h.id
q===$&&A.i()
k=q+h.k2-3
j=h.c7(q-1-h.fy,p-3)
p=h.k2
q=h.k3
h.k2=p-(q-1)
q=h.k3=q-2
do{p=h.id=h.id+1
if(p<=k){o=h.cx
o===$&&A.i()
n=h.dy
n===$&&A.i()
n=B.b.a0(o,n)
o=h.ax
o===$&&A.i()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=h.dx
o===$&&A.i()
o=((n^m&255)&o)>>>0
h.cx=o
m=h.CW
m===$&&A.i()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=h.ch
l===$&&A.i()
i=h.at
i===$&&A.i()
i=(p&i)>>>0
l.$flags&2&&A.k(l)
if(!(i>=0&&i<l.length))return A.a(l,i)
l[i]=n
m.$flags&2&&A.k(m)
m[o]=p}}while(q=h.k3=q-1,q!==0)
h.go=0
h.fx=2
h.id=p+1
if(j)h.bn(!1)}else{q=h.go
q===$&&A.i()
if(q!==0){q=h.ax
q===$&&A.i()
p=h.id
p===$&&A.i();--p
if(!(p>=0&&p<q.length))return A.a(q,p)
if(h.c7(0,q[p]&255))h.bn(!1)
h.id=h.id+1
h.k2=h.k2-1}else{h.go=1
q=h.id
q===$&&A.i()
h.id=q+1
h.k2=h.k2-1}}}s=h.go
s===$&&A.i()
if(s!==0){s=h.ax
s===$&&A.i()
q=h.id
q===$&&A.i();--q
if(!(q>=0&&q<s.length))return A.a(s,q)
h.c7(0,s[q]&255)
h.go=0}s=a===B.a6
h.bn(s)
return s?3:1},
eO(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cA.c4().d,a0=b.id
a0===$&&A.i()
s=b.k3
s===$&&A.i()
r=b.Q
r===$&&A.i()
r-=262
q=a0>r?a0-r:0
p=$.cA.c4().c
r=b.at
r===$&&A.i()
o=b.ax
o===$&&A.i()
n=b.ch
n===$&&A.i()
m=b.id+258
l=a0+s
k=l-1
j=o.length
if(!(k>=0&&k<j))return A.a(o,k)
i=o[k]
if(!(l>=0&&l<j))return A.a(o,l)
h=o[l]
if(b.k3>=$.cA.c4().a)a=a>>>2
l=b.k2
l===$&&A.i()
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
s===$&&A.i()
s=r>=s}else s=!0
if(s)return 0
q=m.a.e4(c)
p=q.gk(0)
if(p===0)return 0
o=q.fV()
n=o.length
if(p>n)p=n
B.e.az(a,b,b+p,o)
m.e+=p
m.d=A.BG(o,m.d)
return p},
dq(){var s,r=this,q=r.x
q===$&&A.i()
s=r.f
s===$&&A.i()
r.b.ci(s,q)
s=r.w
s===$&&A.i()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hV(a){switch(a){case 0:return new A.bz(0,0,0,0,0)
case 1:return new A.bz(4,4,8,4,1)
case 2:return new A.bz(4,5,16,8,1)
case 3:return new A.bz(4,6,32,32,1)
case 4:return new A.bz(4,4,16,16,2)
case 5:return new A.bz(8,16,32,32,2)
case 6:return new A.bz(8,16,128,128,2)
case 7:return new A.bz(8,32,128,256,2)
case 8:return new A.bz(32,128,258,1024,2)
case 9:return new A.bz(32,258,258,4096,2)}return null}}
A.bz.prototype={}
A.li.prototype={
hT(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
a3===$&&A.i()
s=a2.c
s===$&&A.i()
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a4.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.k(s)
s[m]=0}l=a4.ry
k=a4.x1
k===$&&A.i()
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
c===$&&A.i()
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
e=a4.b3
e===$&&A.i()
a4.b3=e+a*(m+b)
if(k){e=a4.bN
e===$&&A.i()
if(!(d<r.length))return A.a(r,d)
a4.bN=e+a*(r[d]+b)}}if(g===0)return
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
n===$&&A.i()
if(a1>n)continue
n=a1*2
k=n+1
if(!(k>=0&&k<i))return A.a(a3,k)
j=a3[k]
if(j!==m){e=a4.b3
e===$&&A.i()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.b3=e+(m-j)*a3[n]
a3.$flags&2&&A.k(a3)
a3[k]=m}--f}}},
df(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0===$&&A.i()
s=a.c
s===$&&A.i()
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
f=a1.b3
f===$&&A.i()
a1.b3=f-1
if(i){f=a1.bN
f===$&&A.i();++h
if(!(h<r.length))return A.a(r,h)
a1.bN=f-r[h]}}a.b=j
for(k=B.b.a3(h,2);k>=1;--k)a1.dG(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.k(p)
p[1]=i
a1.dG(a0,1)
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
a1.dG(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hT(a1)
A.yJ(a0,j,a1.rx)}}
A.m3.prototype={}
A.jg.prototype={
io(a){return},
hB(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gk(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.b7(A.a2(p,s,s+r))
if(b>r)q.c.d0(a,b-r)
return!0},
gb2(){var s=this.a
if(s==null)return s
s.d===$&&A.i()
return s},
hY(){var s,r,q,p=this
p.y=p.x=0
if(p.gb2()==null)return
s=p.c
if(!(s instanceof A.cN)){p.d=s
p.c=A.jF(B.F,32768)
p.w=0}try{for(;;){r=p.gb2()
q=r.c
r=r.d
r===$&&A.i()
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
q=s.bS()
o.b7(A.a2(q,0,r))
p=A.jF(B.F,2097152)
p.b7(A.a2(q,r,null))
this.c=p},
i7(){var s,r,q,p=this,o=p.gb2()
if(o!=null){s=o.c
r=o.d
r===$&&A.i()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aS(3)
s=(q&1)===0
switch(B.b.D(q,1)){case 0:if(p.i9()===-1)return!1
break
case 1:if(p.eA($.x0(),$.x_())===-1)return!1
break
case 2:if(p.i8()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aS(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.y,s<a){s=o.gb2()
r=s.c
s=s.d
s===$&&A.i()
if(r>=s)return-1
s=o.gb2()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.x
r=o.y
o.x=(s|B.b.a0(q,r))>>>0
o.y=r+8}r=o.x
p=B.b.bE(1,a)
o.x=B.b.bF(r,a)
o.y=s-a
return(r&p-1)>>>0},
dI(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.i()
s=a.b
while(m.y<s){r=m.gb2()
q=r.c
r=r.d
r===$&&A.i()
if(q>=r)break
r=m.gb2()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.x
q=m.y
m.x=(r|B.b.a0(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.a0(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bF(r,n)
m.y-=n
return o&65535},
i9(){var s,r,q=this
q.y=q.x=0
s=q.aS(16)
if(s!==(q.aS(16)^65535)>>>0)return-1
if(s>q.gb2().gk(0))return-1
r=q.gb2().e4(s)
q.c.e8(r)
return 0},
i8(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aS(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aS(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aS(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aS(3)
if(o===-1)return-1
n=B.b0[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.f8(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bE(B.e.gH(l),0,f)
j=J.bE(B.e.gH(l),f,s)
if(g.hZ(n,m,l)===-1)return-1
i=g.f7(k)
n=i==null
h=n?null:g.f7(j)
if(n||h==null)return-1
return g.eA(i,h)},
f8(a,b){var s,r
t.L.a(a)
try{s=A.t3(a,b)
return s}catch(r){if(A.aC(r) instanceof A.c7)throw r
else throw r}},
f7(a){return this.f8(a,!1)},
eA(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dI(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.E(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.b3,r)
q=i.aS(B.b3[r])
if(q<0)return-1
if(!(r<29))return A.a(B.b2,r)
p=B.b2[r]+q
o=i.dI(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.ao,o)
n=i.aS(B.ao[o])
if(n<0)return-1
m=B.cz[o]+n
if(m>=1){l=i.c
l=m>l.gk(l)-i.w}else l=!0
if(l){if(!i.hB(m,p))return-1
continue}i.c.d0(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gb2()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.i()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
hZ(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.dI(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aS(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aS(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aS(7)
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
A.kx.prototype={
iN(a,b){var s,r=null
t.L.a(a)
s=A.jF(B.F,b>=0&&b<32768?b:r)
this.iP(A.jh(a,B.F,r,r),s,b,!1,r,!1)
return s.bS()},
iP(a,b,c,d,e,f){return A.Bw(b,c,new A.kz(this,a,!1,!1,e))}}
A.kz.prototype={
$1(a){var s=this
return A.Cp(null).iO(s.b,a,s.d,s.e,s.c)},
$S:183}
A.hT.prototype={
cp(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.f(A.t_("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
E(a){this.cp(1)
this.b.E(a)},
ci(a,b){t.L.a(a)
this.cp(a.length)
this.b.ci(a,b)},
b7(a){return this.ci(a,null)},
e8(a){this.cp(a.gk(0))
this.b.e8(a)},
d0(a,b){this.cp(b)
this.b.d0(a,b)},
d5(a,b){return this.b.d5(a,b)}}
A.dQ.prototype={}
A.hi.prototype={}
A.es.prototype={}
A.eu.prototype={
b1(){return"ByteOrder."+this.b}}
A.kX.prototype={}
A.hI.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
h7(a,b){var s,r=this,q=r.b
if(q==null)return A.jh(A.b([],t.t),B.F,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.i()
a=s-b}return A.jh(q,r.a,a,b)},
cV(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
fV(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.f(A.am(q,0,r,"position",null))
return J.bE(B.e.gH(n),o.b.byteOffset+o.c,s)}}
A.hJ.prototype={
e5(){var s=this,r=s.cV(),q=s.cV(),p=s.cV(),o=s.cV()
if(s.a===B.T)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
e4(a){var s=this,r=s.h7(a,s.c)
s.c=s.c+r.gk(0)
return r},
sdQ(a){this.a=t.aO.a(a)}}
A.cN.prototype={
bS(){return J.bE(B.e.gH(this.c),this.c.byteOffset,this.b)},
E(a){var s,r,q=this
if(q.b===q.c.length)q.hO()
s=q.c
r=q.b++
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
ci(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.cs(r-p)
B.e.az(q,s,r,a)
o.b+=b},
b7(a){return this.ci(a,null)},
e8(a){var s,r,q,p,o=this,n=a.gk(0)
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
return J.bE(B.e.gH(s.c),s.c.byteOffset+a,b-a)},
cs(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.az(s,0,this.b,r)
this.c=s},
hO(){return this.cs(null)},
gk(a){return this.b}}
A.de.prototype={
b8(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.T){s.E(q)
s.E(p)
s.E(o)
s.E(r)}else{s.E(r)
s.E(o)
s.E(p)
s.E(q)}},
bS(){return this.d5(0,this.gk(this))},
sdQ(a){this.a=t.aO.a(a)}}
A.bh.prototype={
U(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.bh){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gG(a){return A.J(this.a)},
B(a){return A.zX(this.a)}}
A.eK.prototype={$ibY:1}
A.d7.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=new A.eK()
r=this.bY(s)
if(r.w)A.q(A.M("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.ei(a,0,p)
r.br()
p=s.a
p.toString
return p}}
A.hx.prototype={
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
n.dH()}},
dH(){var s,r=this,q=r.f,p=r.c,o=B.ah===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.k(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.fX(q)},
br(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.q(A.aK("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.k(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.aC(s,q,p,0)
j.dH()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.aC(s,r,n,0)
m=B.b.a3(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.ah===s
p=n+4
k=r.$flags|0
if(s===B.U){k&2&&A.k(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.k(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.dH()
j.e=0
s=j.a
r=j.hm()
if(s.a!=null)A.q(A.M("add may only be called once."))
s.a=new A.bh(r)},
hm(){var s,r,q,p,o,n,m
if(this.b===$.wZ())return J.bD(B.v.gH(this.gdU()))
s=this.gdU()
r=s.byteLength
q=new Uint8Array(r)
p=J.iP(B.e.gH(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.k(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.il.prototype={
bY(a){var s,r,q,p
t.bL.a(a)
s=new Uint32Array(A.P(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.im(s,r,a,B.U,J.iP(B.e.gH(q)),q,p,8)}}
A.io.prototype={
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
A.im.prototype={
gdU(){return this.y}}
A.ip.prototype={
bY(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.P(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i4(s,r,q,a,B.U,J.iP(B.e.gH(p)),p,o,16)}}
A.iq.prototype={
bY(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.P(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i5(s,r,q,a,B.U,J.iP(B.e.gH(p)),p,o,16)}}
A.ir.prototype={
gdU(){return J.rT(B.v.gH(this.y),0,this.gfC())},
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
B.v.az(r,12,28,q)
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
i=$.xk()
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
A.i4.prototype={
gfC(){return 12}}
A.i5.prototype={
gfC(){return 16}}
A.ac.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iE:1}
A.bT.prototype={
b1(){return"ChannelOrder."+this.b}}
A.ex.prototype={
a9(){return new A.ex(new Uint16Array(A.P(this.a)))},
gR(){return B.P},
gk(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cC(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gK(){var s,r=this.a
if(!B.t.gL(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.aG
s=s!=null?s:A.aU()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga4(){return this.gF()/1},
ga7(){return this.a.length===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.ey.prototype={
a9(){return new A.ey(new Float32Array(A.P(this.a)))},
gR(){return B.M},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.B.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga4(){return this.gF()/1},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.B.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.ez.prototype={
a9(){return new A.ez(new Float64Array(A.P(this.a)))},
gR(){return B.N},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.av.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga4(){return this.gF()/1},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.av.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.eA.prototype={
a9(){return new A.eA(new Int16Array(A.P(this.a)))},
gR(){return B.a0},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.aw.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga4(){return this.gF()/32767},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.aw.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.eB.prototype={
a9(){return new A.eB(new Int32Array(A.P(this.a)))},
gR(){return B.a1},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.a5.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga4(){return this.gF()/2147483647},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.a5.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.eC.prototype={
a9(){return new A.eC(new Int8Array(A.P(this.a)))},
gR(){return B.a_},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.ax.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga4(){return this.gF()/127},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.ax.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.eD.prototype={
a9(){var s=this.b
s===$&&A.i()
return new A.eD(this.a,s)},
gR(){return B.K},
gP(){return 1},
gX(){return null},
bB(a){var s
if(a<this.a){s=this.b
s===$&&A.i()
s=B.b.bb(s,7-a)&1}else s=0
return s},
hr(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.i()
this.b=b!==0?(s|B.b.a0(1,a))>>>0:(s&~(B.b.a0(1,a)&255))>>>0},
h(a,b){return this.bB(b)},
m(a,b,c){return this.hr(b,c)},
gK(){return this.bB(0)},
gT(){return this.bB(this.a===2?0:1)},
gS(){return this.bB(this.a===2?0:2)},
gF(){return this.bB(this.a===2?1:3)},
ga4(){return this.bB(this.a===2?1:3)/1},
ga7(){return this.a===2?this.bB(0):A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1,
gk(a){return this.a}}
A.eE.prototype={
a9(){return new A.eE(new Uint16Array(A.P(this.a)))},
gR(){return B.Y},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.t.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga4(){return this.gF()/65535},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.t.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.eF.prototype={
a9(){var s=this.b
s===$&&A.i()
return new A.eF(this.a,s)},
gR(){return B.L},
gP(){return 3},
gX(){return null},
bC(a){var s
if(a<this.a){s=this.b
s===$&&A.i()
s=B.b.bb(s,6-(a<<1>>>0))&3}else s=0
return s},
hs(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aT,a)
s=B.aT[a]
r=B.c.A(b)
q=this.b
q===$&&A.i()
this.b=(q&s|B.b.a0(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bC(b)},
m(a,b,c){return this.hs(b,c)},
gK(){return this.bC(0)},
gT(){return this.bC(this.a===2?0:1)},
gS(){return this.bC(this.a===2?0:2)},
gF(){return this.bC(this.a===2?1:3)},
ga4(){return this.bC(this.a===2?1:3)/3},
ga7(){return this.a===2?this.bC(0):A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1,
gk(a){return this.a}}
A.eG.prototype={
a9(){return new A.eG(new Uint32Array(A.P(this.a)))},
gR(){return B.Z},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.v.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga4(){return this.gF()/4294967295},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.v.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.eH.prototype={
a9(){return new A.eH(this.a,new Uint8Array(A.P(this.b)))},
gR(){return B.O},
gP(){return 15},
gX(){return null},
bD(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.bb(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.bb(s[1],4-((a&1)<<2))&15}}return s},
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
h(a,b){return this.bD(b)},
m(a,b,c){return this.il(b,c)},
gK(){return this.bD(0)},
gT(){return this.bD(this.a===2?0:1)},
gS(){return this.bD(this.a===2?0:2)},
gF(){return this.bD(this.a===2?1:3)},
ga4(){return this.bD(this.a===2?1:3)/15},
ga7(){return this.a===2?this.bD(0):A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1,
gk(a){return this.a}}
A.eI.prototype={
a9(){return new A.eI(new Uint8Array(A.P(this.a)))},
gR(){return B.q},
gk(a){return this.a.length},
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
gK(){var s=this.a
if(!B.e.gL(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
ga4(){return this.gF()/255},
ga7(){var s=this.a,r=s.length
if(r===2)if(!B.e.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ac(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.r(this,A.h(this).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.eJ.prototype={
a9(){return new A.eJ(this.a)},
gR(){return B.q},
gk(a){return 4},
gP(){return 255},
gX(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.b.bF((this.a&B.b.bE(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gK(){return this.h(0,0)},
gT(){return this.h(0,1)},
gS(){return this.h(0,2)},
gF(){return this.h(0,3)},
ga4(){return this.gF()/255},
ga7(){return A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===q.gk(q)){s=b.gG(b)
r=A.r(q,A.h(q).i("d.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
$iQ:1}
A.hq.prototype={
gF(){return 255},
ga4(){return 1},
gk(a){return 3}}
A.aV.prototype={
b1(){return"Format."+this.b}}
A.hu.prototype={
cm(a){var s=$.xo()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
B(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=t.S,p=t.r,o=t.N,n=t.d,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.a_(l,l.r,l.e,A.h(l).i("a_<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.cm(j)+"\n"):m+("\t"+e.cm(j)+": "+i.B(0)+"\n")}for(l=k.b.a,j=new A.a_(l,l.r,l.e,A.h(l).i("a_<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.u(h))l.m(0,h,new A.cD(A.x(q,p),new A.c9(A.x(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.a_(h,h.r,h.e,A.h(h).i("a_<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.cm(f)+"\n"):m+("\t"+e.cm(f)+": "+i.B(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aV(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.av(19789)
a8.av(42)
a8.b8(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cD(A.x(t.S,t.r),new A.c9(A.x(t.N,t.d))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gL(q)&&r!=null
if(p){r.m(0,513,A.up(0))
r.m(0,514,A.up(q.length))}else if(r!=null){o=r.a
o.af(0,513)
o.af(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>"));o.l();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.x(o,m)
for(k=n.length,j=t.r,i=t.d,h=8,g=0;g<n.length;n.length===k||(0,A.A)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cE(c))}else e.a.af(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cE(c))}else e.a.af(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cE(c))}else e.a.af(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aD(e,e.r,e.e,A.h(e).i("aD<2>"));e.l();){c=e.d
b=c.gbk().a
if(!(b<14))return A.a(B.D,b)
a=B.D[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.a_(d,d.r,d.e,A.h(d).i("a_<1>")),c=f+".";e.l();){b=e.d
if(!d.u(b))d.m(0,b,new A.cD(A.x(m,j),new A.c9(A.x(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aD(a0,a0.r,a0.e,A.h(a0).i("aD<2>"));b.l();){a0=b.d
a2=a0.gbk().a
if(!(a2<14))return A.a(B.D,a2)
a=B.D[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bU(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.u("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bU(c)}if(e.u("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bU(c)}if(e.u("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bU(c)}d=l.h(0,f)
d.toString
a6.fe(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.b8(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.b8(d)}a6.ff(a8,a5)
for(d=new A.a_(e,e.r,e.e,A.h(e).i("a_<1>")),c=f+".";d.l();){b=d.d
if(!e.u(b))e.m(0,b,new A.cD(A.x(m,j),new A.c9(A.x(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.fe(a8,a0,b+2+12*a0.a.a+4)
a8.b8(0)
a6.ff(a8,a0)}}if(p)a8.b7(q)
a8.b=a7},
fe(a,b,c){var s,r,q,p,o,n,m=b.a
a.av(m.a)
for(m=new A.a_(m,m.r,m.e,A.h(m).i("a_<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gbk()===B.Q?B.m:r.gbk()
o=q&&r.gbk()===B.Q?1:r.gk(r)
a.av(s)
a.av(p.a)
a.b8(o)
s=r.gbk().a
if(!(s<14))return A.a(B.D,s)
n=B.D[s]*r.gk(r)
if(n<=4){r.aV(a)
while(n<4){a.E(0);++n}}else{a.b8(c)
c+=n}}return c},
ff(a,b){var s,r,q
for(s=b.a,s=new A.aD(s,s.r,s.e,A.h(s).i("aD<2>"));s.l();){r=s.d
q=r.gbk().a
if(!(q<14))return A.a(B.D,q)
if(B.D[q]*r.gk(r)>4)r.aV(a)}}}
A.hv.prototype={}
A.c9.prototype={
gL(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aD(r,r.r,r.e,A.h(r).i("aD<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gL(0)))return!1}return!0},
h(a,b){var s
A.ap(b)
s=this.a
if(!s.u(b))s.m(0,b,new A.cD(A.x(t.S,t.r),new A.c9(A.x(t.N,t.d))))
s=s.h(0,b)
s.toString
return s}}
A.cD.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.cF.prototype={
b1(){return"IfdValueType."+this.b}}
A.dY.prototype={
B(a){return""},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.dY&&s.gbk()===b.gbk()&&s.gk(s)===b.gk(b)&&s.gG(s)===b.gG(b)},
gG(a){return 0},
bU(a){}}
A.cE.prototype={
gbk(){return B.m},
gk(a){return this.a.length},
U(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cE){s=this.a
r=b.a
s=s.length===r.length&&A.J(s)===A.J(r)}else s=!1
return s},
gG(a){return A.J(this.a)},
bU(a){var s=this.a
s.$flags&2&&A.k(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aV(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.b8(r[s])},
B(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.N(s)
return s}}
A.j7.prototype={}
A.hO.prototype={
b1(){return"JpegChroma."+this.b}}
A.jp.prototype={
h4(a){a=B.b.A(B.b.Y(a,1,100))
if(this.Q===a)return
this.i0(a<50?B.c.bw(5000/a):B.b.bw(200-a*2))
this.Q=a},
iU(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gd_()<1||b3.gcP()<1||b3.a==null)A.q(A.uq("Cannot encode an empty image"))
s=A.uD(!0)
b2.bp(s,216)
b2.bp(s,224)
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
b2.iA(s,r==null?b3.e=new A.hu(A.x(t.N,t.d)):r)
b2.iz(s)
r=b3.gd_()
q=b3.gcP()
b2.bp(s,192)
s.av(17)
s.E(8)
s.av(q)
s.av(r)
s.E(3)
s.E(1)
r=b4===B.an
s.E(r?17:34)
s.E(0)
s.E(2)
s.E(17)
s.E(1)
s.E(3)
s.E(17)
s.E(1)
b2.iy(s)
b2.bp(s,218)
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
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.bZ(b3,g,h,p,o,n,m,l,B.V)
f=b2.e
f===$&&A.i()
e=b2.r
e===$&&A.i()
k=b2.ba(s,n,r,k,f,e)
e=b2.f
e===$&&A.i()
f=b2.w
f===$&&A.i()
j=b2.ba(s,m,q,j,e,f)
i=b2.ba(s,l,q,i,b2.f,b2.w)}}else{r=t.pk
n=J.jm(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.jm(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.jm(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.bZ(b3,g,h,p,o,e,a,a0,B.V)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.bZ(b3,a1,h,p,o,a2,a3,a4,B.V)
a5=n[2]
a6=m[2]
a7=l[2]
b2.bZ(b3,g,f,p,o,a5,a6,a7,B.V)
a8=n[3]
a9=m[3]
b0=l[3]
b2.bZ(b3,a1,f,p,o,a8,a9,b0,B.V)
b2.eB(c,a,a3,a6,a9)
b2.eB(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.i()
a7=b2.r
a7===$&&A.i()
k=b2.ba(s,a8,r,b2.ba(s,a5,r,b2.ba(s,a2,r,b2.ba(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.i()
b0=b2.w
b0===$&&A.i()
j=b2.ba(s,c,q,j,a7,b0)
i=b2.ba(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.be(s,B.b.a0(1,b1)-1,b1)
b2.bp(s,217)
return J.bE(B.e.gH(s.c),0,s.a)},
bZ(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gR()===B.q){s=a.a
s=(s==null?c:s.gX())==null&&a.ge2()>=3}else s=!1
if(s){s=a.a
this.hn(J.bD(s.gH(s)),a.a.gaN(),a.ge2(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aQ(m,n,q)
if(q==null)q=new A.e7()
l=q.gX()
l=l==null?c:l.gR()
k=(l==null?q.gR():l)!==B.q?q.aI(B.q):q
j=B.c.A(k.gK())
i=k.gk(k)<3?j:B.c.A(k.gT())
h=k.gk(k)<3?j:B.c.A(k.gS())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.h(0,1)/k.gP():k.ga4()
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
p=(B.b.a3(B.b.ag(r,32),8)<<4>>>0)+(B.b.ag(r,4)<<1>>>0)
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
bp(a,b){a.E(255)
a.E(b&255)},
i0(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bw((B.cs[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a2[q]
r&2&&A.k(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bw((B.ck[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a2[n]
o&2&&A.k(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a2,i)
f=B.a2[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aU[h]
c=B.aU[g]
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
s[m]=o;++p;++q}q*=2}return new A.lh(l,s)},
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
if(b.gL(0))return
s=A.uD(!1)
b.aV(s)
r=J.bE(B.e.gH(s.c),0,s.a)
this.bp(a,225)
a.av(r.length+8)
a.b8(1165519206)
a.av(0)
a.b7(r)},
iz(a){var s,r,q
this.bp(a,219)
a.av(132)
a.E(0)
for(s=this.a,r=0;r<64;++r)a.E(s[r])
a.E(1)
for(s=this.b,q=0;q<64;++q)a.E(s[q])},
iy(a){var s,r,q,p,o,n,m,l
this.bp(a,196)
a.av(418)
a.E(0)
for(s=0;s<16;){++s
a.E(B.b4[s])}for(r=0;r<=11;++r)a.E(B.ab[r])
a.E(16)
for(q=0;q<16;){++q
a.E(B.aS[q])}for(p=0;p<=161;++p)a.E(B.aV[p])
a.E(1)
for(o=0;o<16;){++o
a.E(B.aZ[o])}for(n=0;n<=11;++n)a.E(B.ab[n])
a.E(17)
for(m=0;m<16;){++m
a.E(B.aW[m])}for(l=0;l<=161;++l)a.E(B.b_[l])},
ba(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.hP(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a2[r]
p=d[r]
s&2&&A.k(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.be(a,a2.a[0],a2.b[0])
else{n=B.b.gfu(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.be(a,q[n],a2.b[n])
e.be(a,A.y3(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.be(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.D(j,4)
for(h=1;h<=i;++h)e.be(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.gfu(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.be(a,q[f],p[f])
e.be(a,g>0?g:g+B.b.a0(1,n)-1,n)
l=k+1}if(m!==63)e.be(a,q[0],p[0])
return s},
be(a,b,c){var s,r,q=this
q.as=(B.b.a0(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.bb(q.as,s)&255
a.E(r)
if(r===255)a.E(0)}q.as=(q.as&B.b.a0(1,s)-1)>>>0}}
A.lh.prototype={
gk(a){return this.b}}
A.jc.prototype={
b1(){return"FrameType."+this.b}}
A.eR.prototype={
hb(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.f(A.uq("An Image can only have 1-4 channels."))
if(a8===3)a9=B.aj
else if(a8===4)a9=B.ai
else{s=a8===1?B.aL:B.aK
a9=s}if(a8===1)a9=B.aL
else if(a8===2)a9=B.aK
else if(a8===3){if(a9!==B.aj&&a9!==B.aJ)a9=B.aj}else if(a8===4)if(a9!==B.aG&&a9!==B.ai&&a9!==B.aH&&a9!==B.aI)a9=B.ai
if(b4<0||a5<0)A.q(A.b2("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.hE(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bD(s.gH(s))
q=J.bE(b,c,null)
if(a1===B.K)b2=B.c.aT(b4*a8/8)
else if(a1===B.L){s=B.c.aT(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.O)s=B.c.aT(s/2)
else{p=B.cJ.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaN()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.az(r,m,m+n,A.a2(q,l,l+n))
if(a8===3&&a9===B.aJ)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gK()
j.sK(j.gS())
j.sS(i)}else{s=a8===4
if(s&&a9===B.aH)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gK()
h=j.gT()
g=j.gS()
j.sK(j.gF())
j.sT(g)
j.sS(h)
j.sF(i)}else if(s&&a9===B.aI)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gK()
h=j.gT()
g=j.gS()
j.sK(j.gF())
j.sT(i)
j.sS(h)
j.sF(g)}else if(s&&a9===B.aG)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gK()
h=j.gT()
g=j.gS()
f=j.gF()
j.sK(g)
j.sT(h)
j.sS(i)
j.sF(f)}}},
hE(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aT(a*d/8)
r=new A.eS(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aT(a/8)
r=new A.eS(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aT(a*(d<<1>>>0)/8)
r=new A.eU(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aT(a/4)
r=new A.eU(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aT(a*1.5):B.c.aT(a/2)
r=new A.eV(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aT(a/2)
r=new A.eV(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.eW(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.eW(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.eT(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.eT(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.hF(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.hE(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.hC(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.hD(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.hz(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.hA(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.hB(new Float64Array(a*b*4*d),a,b,d)
break}},
B(a){var s=this
return"Image("+s.gd_()+", "+s.gcP()+", "+s.gR().b+", "+s.ge2()+")"},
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
ge2(){var s=this.a
s=s==null?null:s.gX()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aW.prototype={
gX(){return null}}
A.hz.prototype={
gR(){return B.P},
gH(a){return B.t.gH(this.d)},
gaN(){return this.a*this.c*2},
gq(a){return A.uE(this)},
gk(a){return this.d.byteLength},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dg)||c.d!==this)c=A.uE(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.hA.prototype={
gR(){return B.M},
gH(a){return B.B.gH(this.d)},
gq(a){return A.uF(this)},
gk(a){return this.d.byteLength},
gaN(){return this.a*this.c*4},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dh)||c.d!==this)c=A.uF(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.hB.prototype={
gR(){return B.N},
gH(a){return B.av.gH(this.d)},
gk(a){return this.d.byteLength},
gq(a){return A.uG(this)},
gaN(){return this.a*this.c*8},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.di)||c.d!==this)c=A.uG(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.hC.prototype={
gR(){return B.a0},
gH(a){return B.aw.gH(this.d)},
gq(a){return A.uH(this)},
gk(a){return this.d.byteLength},
gaN(){return this.a*this.c*2},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dj)||c.d!==this)c=A.uH(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.hD.prototype={
gR(){return B.a1},
gH(a){return B.a5.gH(this.d)},
gaN(){return this.a*this.c*4},
gq(a){return A.uI(this)},
gk(a){return this.d.byteLength},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dk)||c.d!==this)c=A.uI(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.hE.prototype={
gR(){return B.a_},
gH(a){return B.ax.gH(this.d)},
gaN(){return this.a*this.c},
gq(a){return A.uJ(this)},
gk(a){return this.d.byteLength},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dl)||c.d!==this)c=A.uJ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.eS.prototype={
jI(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dN()
this.d=s},
gR(){return B.K},
gk(a){var s=this.d
s===$&&A.i()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?1:s},
gH(a){var s=this.d
s===$&&A.i()
return B.e.gH(s)},
gq(a){return A.uK(this)},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dm)||c.f!==this)c=A.uK(this)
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
gaN(){return this.e},
gX(){return this.f}}
A.eT.prototype={
gR(){return B.Y},
gH(a){return B.t.gH(this.d)},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?65535:s},
gaN(){return this.a*this.c*2},
gq(a){return A.uL(this)},
gk(a){return this.d.byteLength},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dn)||c.d!==this)c=A.uL(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.eU.prototype={
jJ(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dN()
this.d=s},
gR(){return B.L},
gH(a){var s=this.d
s===$&&A.i()
return B.e.gH(s)},
gq(a){return A.uM(this)},
gk(a){var s=this.d
s===$&&A.i()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?3:s},
aQ(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dp)||c.f!==this)c=A.uM(this)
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
gaN(){return this.e},
gX(){return this.f}}
A.hF.prototype={
gR(){return B.Z},
gH(a){return B.v.gH(this.d)},
gaN(){return this.a*this.c*4},
gq(a){return A.uN(this)},
gk(a){return this.d.byteLength},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.dq)||c.d!==this)c=A.uN(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.eV.prototype={
jK(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dN()
this.d=s},
gR(){return B.O},
gH(a){var s=this.d
s===$&&A.i()
return B.e.gH(s)},
gq(a){return A.uO(this)},
gk(a){var s=this.d
s===$&&A.i()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?15:s},
aQ(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dr)||c.e!==this)c=A.uO(this)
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
gaN(){return this.e},
gX(){return this.f}}
A.eW.prototype={
gR(){return B.q},
gH(a){return B.e.gH(this.d)},
gaN(){return this.a*this.c},
gq(a){return A.uP(this)},
gk(a){return this.d.byteLength},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?255:s},
aQ(a,b,c){var s,r
if(c==null||!(c instanceof A.ds)||c.d!==this)c=A.uP(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.dg.prototype={
a9(){var s=this
return new A.dg(s.a,s.b,s.c,s.d)},
gR(){return B.P},
gk(a){return this.d.c},
gX(){return null},
gP(){return 1},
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
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cC(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gK(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aG
r=r!=null?r:A.aU()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sK(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cC(a)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aG
s=s!=null?s:A.aU()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aG
s=s!=null?s:A.aU()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cC(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cC(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aG
s=s!=null?s:A.aU()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aG
s=s!=null?s:A.aU()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cC(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cC(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aG
s=s!=null?s:A.aU()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aG
s=s!=null?s:A.aU()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cC(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cC(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga4(){return this.gF()/1},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dg){s=A.r(n,A.h(n).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.u(b)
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
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dh.prototype={
a9(){var s=this
return new A.dh(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.M},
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
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gK(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sK(a){var s,r=this.d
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
gF(){var s=this.d,r=s.c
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
sF(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga4(){return this.gF()/1},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dh){s=A.r(n,A.h(n).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.u(b)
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
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.di.prototype={
a9(){var s=this
return new A.di(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.N},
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
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gK(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sK(a){var s,r=this.d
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
gF(){var s=this.d,r=s.c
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
sF(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga4(){return this.gF()/1},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.di){s=A.r(n,A.h(n).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.u(b)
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
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dj.prototype={
a9(){var s=this
return new A.dj(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 32767},
gR(){return B.a0},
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gK(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sK(a){var s,r,q=this.d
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
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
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
ga4(){return this.gF()/32767},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dj){s=A.r(n,A.h(n).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.u(b)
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
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dk.prototype={
a9(){var s=this
return new A.dk(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 2147483647},
gR(){return B.a1},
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gK(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sK(a){var s,r,q=this.d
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
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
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
ga4(){return this.gF()/2147483647},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dk){s=A.r(n,A.h(n).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.u(b)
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
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dl.prototype={
a9(){var s=this
return new A.dl(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 127},
gR(){return B.a_},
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gK(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sK(a){var s,r,q=this.d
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
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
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
ga4(){return this.gF()/127},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dl){s=A.r(n,A.h(n).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.u(b)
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
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dm.prototype={
a9(){var s=this
return new A.dm(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?1:s},
gR(){return B.K},
gn(){return this},
l(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.b.D(q,3)}q=r.c
p=p.d
p===$&&A.i()
return q<p.byteLength},
dD(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.i()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.b.bb(s[q],p)&1},
aF(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dD(a):0
else s=r.cj(this.dD(0),a)
return s},
c1(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.i()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.Y(B.c.A(b),0,1)
if(!(r>=0&&r<8))return A.a(B.aY,r)
o=B.aY[r]
n=B.b.a0(p,r)
m.$flags&2&&A.k(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aF(b)},
m(a,b,c){return this.c1(b,c)},
gK(){return this.aF(0)},
sK(a){this.c1(0,a)},
gT(){return this.f.c===2?this.aF(0):this.aF(1)},
sT(a){this.c1(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aF(0):this.aF(2)},
sS(a){this.c1(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.ck(s.dD(0))
else{q=r.c
if(q===2)r=s.aF(1)
else r=q<4?r.gP():s.aF(3)}return r},
sF(a){this.c1(this.f.c===2?1:3,a)},
ga4(){return this.gF()/this.f.gP()},
ga7(){return this.f.c===2?this.aF(0):A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dm){s=A.r(p,A.h(p).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aF(0)!==s.h(b,0))return!1
if(q>1){if(p.aF(1)!==s.h(b,1))return!1
if(q>2){if(p.aF(2)!==s.h(b,2))return!1
if(q>3)if(p.aF(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dn.prototype={
a9(){var s=this
return new A.dn(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?65535:s},
gR(){return B.Y},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aW(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cj(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aW(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gK(){var s,r=this.d,q=r.e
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
sK(a){var s,r,q=this.d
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
gF(){var s,r=this,q=r.d,p=q.e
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
s=p.ck(q[s])
q=s}return q},
sF(a){var s,r=this.d,q=r.c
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
ga4(){return this.gF()/this.d.gP()},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dn){s=A.r(p,A.h(p).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aW(0)!==s.h(b,0))return!1
if(q>1){if(p.aW(1)!==s.h(b,1))return!1
if(q>2){if(p.aW(2)!==s.h(b,2))return!1
if(q>3)if(p.aW(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dp.prototype={
a9(){var s=this
return new A.dp(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?3:s},
gR(){return B.L},
gfv(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gfv()
s.d=r&7
s.c=s.e+B.b.D(r,3)}r=s.c
q=q.d
q===$&&A.i()
return r<q.length},
dE(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.i()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bb(s[r],q)&3},
aG(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dE(a):0
else s=r.cj(this.dE(0),a)
return s},
c2(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.i()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.Y(B.c.A(b),0,3)
o=B.b.D(r,1)
if(!(o<4))return A.a(B.aR,o)
n=B.aR[o]
o=B.b.a0(p,r)
m.$flags&2&&A.k(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aG(b)},
m(a,b,c){return this.c2(b,c)},
gK(){return this.aG(0)},
sK(a){this.c2(0,a)},
gT(){return this.f.c===2?this.aG(0):this.aG(1)},
sT(a){this.c2(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aG(0):this.aG(2)},
sS(a){this.c2(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.ck(s.dE(0))
else{q=r.c
if(q===2)r=s.aG(1)
else r=q<4?r.gP():s.aG(3)}return r},
sF(a){this.c2(this.f.c===2?1:3,a)},
ga4(){return this.gF()/this.f.gP()},
ga7(){return this.f.c===2?this.aG(0):A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dp){s=A.r(p,A.h(p).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aG(0)!==s.h(b,0))return!1
if(q>1){if(p.aG(1)!==s.h(b,1))return!1
if(q>2){if(p.aG(2)!==s.h(b,2))return!1
if(q>3)if(p.aG(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dq.prototype={
a9(){var s=this
return new A.dq(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 4294967295},
gR(){return B.Z},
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
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gK(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sK(a){var s,r,q=this.d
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
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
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
ga4(){return this.gF()/4294967295},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dq){s=A.r(n,A.h(n).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.u(b)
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
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dr.prototype={
a9(){var s=this
return new A.dr(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.e.f},
gP(){var s=this.e.f
s=s==null?null:s.gP()
return s==null?15:s},
gR(){return B.O},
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
o===$&&A.i()
return s<o.length},
dF(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.i()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bb(s[r],q)&15},
aH(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dF(a):0
else s=r.cj(this.dF(0),a)
return s},
c3(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.i()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.Y(B.c.A(b),0,15)
o=r===4?15:240
n=B.b.a0(p,r)
m.$flags&2&&A.k(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aH(b)},
m(a,b,c){return this.c3(b,c)},
gK(){return this.aH(0)},
sK(a){this.c3(0,a)},
gT(){return this.e.c===2?this.aH(0):this.aH(1)},
sT(a){this.c3(this.e.c===2?0:1,a)},
gS(){return this.e.c===2?this.aH(0):this.aH(2)},
sS(a){this.c3(this.e.c===2?0:2,a)},
gF(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.ck(s.dF(0))
else{q=r.c
if(q===2)r=s.aH(1)
else r=q<4?r.gP():s.aH(3)}return r},
sF(a){this.c3(this.e.c===2?1:3,a)},
ga4(){return this.gF()/this.e.gP()},
ga7(){return this.e.c===2?this.aH(0):A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dr){s=A.r(p,A.h(p).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){q=p.e.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aH(0)!==s.h(b,0))return!1
if(q>1){if(p.aH(1)!==s.h(b,1))return!1
if(q>2){if(p.aH(2)!==s.h(b,2))return!1
if(q>3)if(p.aH(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.ds.prototype={
a9(){var s=this
return new A.ds(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?255:s},
gR(){return B.q},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aW(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cj(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aW(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(B.c.Y(c,0,255))
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gK(){var s,r=this.d,q=r.e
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
sK(a){var s,r,q=this.d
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
gF(){var s,r=this,q=r.d,p=q.e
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
s=p.ck(q[s])
q=s}return q},
sF(a){var s,r=this.d,q=r.c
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
ga4(){return this.gF()/this.d.gP()},
ga7(){return this.d.c===2?this.gK():A.ar(this)},
gq(a){return new A.ac(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.ds){s=A.r(p,A.h(p).i("d.E"))
s=A.J(s)
r=A.r(b,A.h(b).i("d.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aW(0)!==s.h(b,0))return!1
if(q>1){if(p.aW(1)!==s.h(b,1))return!1
if(q>2){if(p.aW(2)!==s.h(b,2))return!1
if(q>3)if(p.aW(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.r(this,A.h(this).i("d.E"))
return A.J(s)},
aI(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.e7.prototype={
a9(){return new A.e7()},
gk(a){return 0},
gP(){return 0},
gR(){return B.q},
gX(){return null},
h(a,b){return 0},
m(a,b,c){},
gK(){return 0},
sK(a){},
gT(){return 0},
sT(a){},
gS(){return 0},
sS(a){},
gF(){return 0},
sF(a){},
ga4(){return 0},
ga7(){return 0},
gn(){return this},
l(){return!1},
U(a,b){if(b==null)return!1
return b instanceof A.e7},
gG(a){return 0},
gq(a){return new A.ac(this)},
aI(a){return this},
$iE:1,
$iQ:1,
$iK:1}
A.jf.prototype={
B(a){return"ImageException: "+this.a}}
A.jE.prototype={
E(a){var s,r=this,q=r.a
if(q===r.c.length)r.eS(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.k(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
b7(a){var s,r,q,p=this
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
b8(a){var s=this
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
gk(a){return this.a}}
A.T.prototype={
b1(){return"PdfEditReason."+this.b}}
A.er.prototype={
dV(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.rP(),b0=$.wX(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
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
r=A.cz(b6,0)
q=A.cz(b6,4)
p=A.cz(b6,8)
o=A.cz(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.cz(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.cz(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.cz(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.cz(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.iV(a9)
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
A.iT(b6,k,a2)
A.iT(b6,j,a3)
A.iT(b6,i,a4)
A.iT(b6,h,o)}}}
A.iV.prototype={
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
$S:41}
A.iS.prototype={
$1(a){var s,r,q,p=$.rP(),o=a>>>24,n=p.length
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
A.iU.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:25}
A.ho.prototype={
B(a){return this.b.B(0)},
fN(a,b,c){var s=this,r=s.a.bj(a,b),q=r.a,p=r.b,o=new A.j3(),n=new A.j2()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cT(a,b){return this.fN(a,b,0)},
iS(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.j_(b)+" RG "+B.c.aD(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.A)(a),++p){o=a[p]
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
if(typeof f!=="number")return f.N()
if(typeof h!=="number")return A.C(h)
if(typeof i!=="number")return i.N()
if(typeof g!=="number")return A.C(g)
e.c0(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.aq(o[l],B.a.gI(o),"l")
s.a+="S\n"}},
iQ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.j_(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.A)(a),++q){p=a[q]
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
if(typeof k!=="number")return k.a2()
p=B.c.aD(B.c.Y(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.N()
p=m+k*c
A.a3(j)
this.aq(j,p,"m")
if(typeof l!=="number")return A.C(l)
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
n=new A.j0(f)
m=new A.j1(f)
h.cT(s,q)
h.cT(f.d+f.b,f.c+f.a)
s=h.b
r=A.j_(b)+" rg "+A.j_(A.xN(b))+" RG "+B.c.aD(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.aq(A.a3(r),A.a3(q),"m")
q=n.$1(16)
r=m.$1(1)
h.aq(A.a3(q),A.a3(r),g)
h.c0(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.aq(A.a3(r),A.a3(q),g)
h.c0(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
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
h.c0(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.aq(A.a3(q),A.a3(r),g)
h.c0(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dG,B.dH,B.dF],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.aq(A.a3(j),A.a3(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.aq(A.a3(p),A.a3(i),g)}s.a+="S\n"},
c0(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.aq(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.aq(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.aq(c,d,"c")},
aq(a,b,c){var s,r,q
this.c=new A.v(a,b)
s=this.a.bj(a,b)
r=this.b
q=B.c.aD(s.a,3)+" "+B.c.aD(s.b,3)+" "+c+"\n"
r.a+=q}}
A.j3.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:44}
A.j2.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:44}
A.j0.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:14}
A.j1.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:14}
A.rh.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.ke)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cO(m))B.a.C(l,a.a_(m,new A.rg(o,m),n))
return l},
$S:46}
A.rg.prototype={
$1(a){return A.AL(this.a,a,this.b)},
$S:73}
A.pN.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.f(B.bX)
s=A.x(h,t.hW)
r=new A.pO(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.A)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.A(A.ao(n))).a,o)}for(h=this.b.gaJ(),q=h.a,n=A.h(h),h=new A.dc(q.gq(q),h.b,n.i("dc<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.w2(l)
if(!q.v(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aB(q,q.r,A.h(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.w2(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.aa(0,new A.pM(a))
return a.aw()},
$S:13}
A.pO.prototype={
$1(a){var s,r
this.a.c9(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cS(A.b([],t.hd),A.x(r,t.N),A.a0(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:86}
A.pM.prototype={
$2(a,b){return A.zw(this.a,A.m(a),t.hW.a(b))},
$S:89}
A.cS.prototype={}
A.bN.prototype={
gd6(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.au()
r.d=s
q=s}return q},
gcd(){var s=this.gd6(),r=B.au.h(0,s)
if(r==null)s=B.dQ.v(0,s)?"other":null
else s=r
return s},
gfw(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gd6()!==3&&!s.cM("Cap")},
cM(a){return!J.G(A.e6(this.a,a,new A.kE(this),t.S),0)},
cY(a){return A.e6(this.a,a,new A.kQ(this),t.N)},
bV(a,b){return!J.G(A.e6(this.a,a,new A.kK(this,b),t.S),0)},
gfF(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gjn(){return A.e5(this.a,new A.kH(this))},
e1(a){var s,r=this.a,q=t.S,p=A.e6(r,a,new A.kG(this),q)
if(J.G(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.m(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bz()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.m(p)],t.a),t.n)}},
jt(a){var s,r,q=null,p=this.a,o=A.al(p,16,new A.kI(this),t.H),n=J.u(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.f(A.M("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bu(s,l,k,j)
r=a.aO(Math.min(A.aQ(s),A.aQ(k)),Math.max(A.aQ(l),A.aQ(j)))
if(typeof s!=="number")return s.aB()
if(typeof k!=="number")return A.C(k)
if(typeof l!=="number")return l.aB()
if(typeof j!=="number")return A.C(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
jl(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.al(s,32,new A.kF(this,n,a),o))
return m},
h6(a){var s,r,q,p,o,n,m,l=new A.kM(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.a8(n)
if(m!==0)k.push(n)}return k},
gh5(){return A.al(this.a,12,new A.kL(this),t.i)},
jz(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.al(s,16,new A.kO(this),r)},
bL(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cM(p))o.bV(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.kE.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kQ.prototype={
$1(a){var s=this.a
return A.e5(s.a,new A.kP(s,a))},
$S:35}
A.kP.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:10}
A.kK.prototype={
$1(a){var s=this.a
return A.ta(s.a,this.b,new A.kJ(s,a),t.S)},
$S:1}
A.kJ.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.kH.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:10}
A.kG.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kI.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bw(r,a,4)},
$S:11}
A.kF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bw(f,a,8)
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
B.a.aX(j)
i=A.b([r,p,n,l],g)
B.a.aX(i)
return this.c.bu(B.a.gJ(j),B.a.gJ(i),B.a.gI(j),B.a.gI(i))},
$S:11}
A.kM.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.al(n,m*8,new A.kN(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.u(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.aO(s.h(l,q),s.h(l,q+1))
B.a.C(n,A.b([p.a,p.b],o))}return n},
$S:11}
A.kN.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bw(r,a,q*2)},
$S:11}
A.kL.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gI(A.bw(q,a,3))
r=A.ad("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s",!0,!1,!1).cL(r.gjn())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.By(s)},
$S:59}
A.kO.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.am(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.oI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gcd()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cM("IRT")
r=a.e1("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cY("Contents")
p=A.ad("\\r\\n|\\r",!0,!1,!1)
o=A.bd(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.jt(n)
l=a.jl(n)
n=a.h6(n)
k=e==="drawing"?a.gh5():1
j=a.jz()
i=a.cY("T")
h=A.w5(a.cY("M"))
if(h==null)h=A.w5(a.cY("CreationDate"))
g.c.m(0,q,A.ah(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gfw(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:18}
A.mT.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.aX(new A.a9(r,A.h(r).i("a9<1>")),j),r.C(0,s.a),r=A.aB(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.f(B.aa)
if(!A.iF(l,a,p,new A.mO(s,p)))throw A.f(B.aa)}r=s.a
if(r.a!==0)A.AQ(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.q(new A.cI("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.aS(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.A)(k),++n)A.za(l,a,o,k[n])},
$S:4}
A.mO.prototype={
$1(a){var s,r,q,p
if(a.gcd()==null)throw A.f(B.aa)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gfw())A.q(B.bU)
r=A.ad("\\r\\n|\\n",!0,!1,!1)
q=!1
if(a.bV("Contents",A.bd(s,r,"\r")))if(a.bV("M",A.wf(new A.bg(Date.now(),0,!1)))){if(a.cM("RC")){p=B.bm.hy(s,0,s.length)
r=p==null?s:p
r=a.bV("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.bd(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.q(B.bP)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.f(B.bD)},
$S:18}
A.mU.prototype={
$1(a){return J.G(t.d2.a(a).h(0,"kind"),"highlight")},
$S:121}
A.oS.prototype={
$1(a){var s,r,q,p=this,o=a.e1(a.gd6()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.e1("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:18}
A.oT.prototype={
$2(a,b){A.m(a)
return A.m(b)-a},
$S:10}
A.oU.prototype={
$1(a){return a.bL(0)},
$S:18}
A.mw.prototype={
$1(a){return B.au.h(0,A.m(a))===this.a},
$S:0}
A.mx.prototype={
$0(){return A.q(B.x)},
$S:57}
A.my.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a3(J.a8(this.c),2)],t.a),t.S)+1},
$S:1}
A.mz.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mA.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mB.prototype={
$2(a,b){A.ap(a)
A.ap(b)
if(b.length!==0&&!this.a.bV(a,b))throw A.f(B.x)},
$S:132}
A.mC.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.nD.prototype={
$1(a){return this.a.a_(this.b,new A.nF(this.c,t.aG.a(a)),t.o)},
$S:140}
A.nF.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.iF(s,a,o,new A.nE(p,o))},
$S:2}
A.nE.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:18}
A.nB.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gcd()==null||b.gfF())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:61}
A.nC.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gfF())throw A.f(B.x)},
$S:61}
A.oH.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.br(s==null?""+b:s,null)},
$S:10}
A.o1.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.e4.prototype={}
A.lZ.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.f(B.bG)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.aw(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
d1(a,b){var s=this.e,r=new A.v(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).a_(b,new A.m_(this),t.R)
s.m(0,r,q)
s=q}else s=q
return s},
br(){var s,r,q,p,o,n,m,l,k=this.c
k=A.r(new A.aI(k,A.h(k).i("aI<2>")),t.nP)
B.a.C(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.A)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.af(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.m_.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.aS(s,a)},
$S:23}
A.nk.prototype={
$1(a){return A.m(a)+1},
$S:1}
A.nl.prototype={
$0(){return 0},
$S:22}
A.nn.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.h6(r.b,a,r.c,null)
s=A.H(a)
B.a.C(r.d,new A.V(a,s.i("c(1)").a(new A.nt(r.a)),s.i("V<1,c>")))},
$S:29}
A.nt.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.no.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.u(a)
if(s.gL(a))return
A.Bc(r.b,r.c,a,new A.np(a,r.d),b)
B.a.C(r.e,s.aM(a,new A.nq(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:181}
A.np.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.u(s),q=0;q<r.gk(s);++q)p.push(q)
A.h6(a,p,this.b,null)},
$S:38}
A.nq.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nr.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bI(a)
for(r=A.H(s),q=r.c,r=r.i("cg<1>"),p=0;p<s.length;p+=20){o=new A.cg(s,p,null,r)
o.ef(s,p,null,q)
b.$1(o.cX(0,20).bI(0))}},
$S:180}
A.ns.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.a7(a),q=r.gq(a),p=n.b;q.l();){o=q.gn()
if(!p.v(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.bl(a,p.gaU(p)),n.d)},
$S:168}
A.nm.prototype={
$1(a){var s,r
t.L.a(a)
s=A.Bf(this.a,a)
r=A.H(a)
B.a.C(this.b,new A.U(a,r.i("l(1)").a(new A.nj(s)),r.i("U<1>")))
this.c.$2$isTidy(s,!0)},
$S:29}
A.nj.prototype={
$1(a){return!J.rU(this.a,A.m(a))},
$S:0}
A.pB.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(W)").a(c)
return A.ai(A.e3(this.a),new A.pC(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:166}
A.pC.prototype={
$1(a){A.h6(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.pA.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.u(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.wo(a,n)
if(a.a_(n,new A.px(q),p))B.a.p(c,n)
A.wr(a,n,null)}m=a.aw()
p=e.d
l=e.e
k=A.wS(m,new A.py(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.aw(o.a,new A.bn(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.t(p.$1$3(j,c,new A.pz(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.h6(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.wl(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:38}
A.px.prototype={
$1(a){return A.qH(this.a,a)},
$S:0}
A.py.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.pw(),t.p)},
$S:25}
A.pw.prototype={
$1(a){return a.aw()},
$S:13}
A.pz.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.a1(this.a,0,t.S),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=this.b,o=this.c,n=J.u(o);s.l();){m=s.c
m=m>=0?new A.v(q+m,r.gn()):A.q(A.L())
l=m.b
m=A.h9(a,m.a,!1)
k=A.h9(p,n.h(o,l),!0)
if(!A.wx(A.tU(m),A.tU(k)))j.push(l)}return j},
$S:30}
A.pF.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.h6(p,o,a,null)
s=A.vE(a)
if(s===0)return B.as
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.h9(a,q,!1))
for(q=0;q<o.length;++q)A.wo(a,q)
return A.ai(A.e3(p.a),new A.pE(a,o,s,r),t.L)},
$S:30}
A.pE.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.h6(m.a,k,a,null)
if(A.vE(a)===m.c)return B.as
l=A.b([],l)
for(k=A.a1(s,0,t.S),s=J.t(k.a),q=k.b,k=new A.z(s,q,A.h(k).i("z<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.v(q+o,s.gn()):A.q(A.L())
r=o.a
n=A.h9(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.wT(n,p[r]))l.push(o.b)}return l},
$S:30}
A.o3.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.a8(s.d),s.e],t.a),t.S)},
$S:1}
A.oW.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.a_(p,new A.oV(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.G(r,0))throw A.f(B.aO)
try{n.j("FPDFPage_InsertObject",A.b([a,A.oq(n,r,s.by(0,s.gbg()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.q(B.C)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],l),t.n)}},
$S:2}
A.oV.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.aS(s,a)},
$S:149}
A.ny.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.qH(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gZ()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gZ()],s),r)
this.b.p(0,this.c)},
$S:4}
A.nQ.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.al(q,16,new A.nP(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.ag(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.nP.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:4}
A.oP.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.f(B.al)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.x(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.a1(m,0,l),j=J.t(k.a),i=k.b,k=new A.z(j,i,A.h(k).i("z<1>"));k.l();){h=k.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.L())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aH(p,p.$ti.i("aH<1,2>")).a5(0,new A.oN()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.iI(e))k.push(e)
d=A.us(new A.U(k,t.gw.a(p.gbs()),t.fT),a6)
if(d!=null)throw A.f(A.bu(B.dn,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.f(A.bu(B.dp,a2,a2,B.f,a2,B.a.gJ(k)+1))
if(k.length!==0)return A.tt(s,m)}c=A.vD(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.C(a3,c)
b=A.w3(a7,a3)
a3=A.aX(n,a6)
a3.C(0,b)
for(a4=A.a1(m,0,l),a5=J.t(a4.a),a6=a4.b,a4=new A.z(a5,a6,A.h(a4).i("z<1>"));a4.l();){o=a4.c
o=o>=0?new A.v(a6+o,a5.gn()):A.q(A.L())
a=o.a
f=o.b
a0=f.c
if(!a3.v(0,a)&&B.b.ag(a0,4)===0)continue
A.vJ(a7,a,s.d1(f.a,f.b),a0)}a1=b.a===0?a7.aw():A.C6(a7.aw(),new A.oO(s))
a3=s.c
return A.wW(a1,a7,new A.aI(a3,A.h(a3).i("aI<2>")))},
$S:13}
A.oN.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:148}
A.oO.prototype={
$0(){var s=this.a
return A.ai(A.aw(s.a,B.a.gJ(s.b)),new A.oM(),t.p)},
$S:25}
A.oM.prototype={
$1(a){return a.aw()},
$S:13}
A.oC.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.nH.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.w3(a,A.vD(o,n,A.cG(n.length,t.S),a,!0))
for(n=A.a1(n,0,t.aK),s=J.t(n.a),r=n.b,n=new A.z(s,r,A.h(n).i("z<1>"));n.l();){q=n.c
q=q>=0?new A.v(r+q,s.gn()):A.q(A.L())
p=q.b
A.vJ(a,q.a,o.d1(p.a,p.b),p.c)}o=o.c
return A.wW(a.aw(),a,new A.aI(o,A.h(o).i("aI<2>")))},
$S:13}
A.eQ.prototype={}
A.bZ.prototype={
j6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.jW(e,this)
p=new A.jX(e,this)
o=J.u(a)
n=Math.max(J.uc(q.$1(o.h(a,0))),0)
m=Math.min(J.ua(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.uc(p.$1(o.h(a,1))),0)
k=Math.min(J.ua(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.jV.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.u(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.f(A.M("Pattern matching error"))
n.toString
r=B.c.A(A.ao(n))
q=A.b([],t.u)
p.toString
s=J.t(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.ao(m))}s=this.a
o.toString
l=B.c.A(A.ao(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bZ(r,q,s[l])},
$S:147}
A.jW.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:14}
A.jX.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:14}
A.h3.prototype={
gja(){return""+this.c+":"+this.d},
gcd(){var s=B.l.h(0,this.f)
s.toString
return s},
gjg(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="comboBox"){s=B.l.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gcb(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gZ(),q.e],t.a),t.S)
q.r!==$&&A.au()
q.r=r
p=r}return p},
ge0(){return(this.gcb()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfK(){var s=B.l.h(0,this.f)
s.toString
return s==="text"&&(this.gcb()&4096)!==0},
ge_(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gZ(),this.e],t.a),t.S)!==0},
gb0(){var s,r=this,q=r.w
if(q===$){s=A.e5(r.a.a,new A.ml(r))
r.w!==$&&A.au()
r.w=s
q=s}return q},
gjB(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.e5(this.a.a,new A.mn(this)):""},
ge3(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
if(k===0)A.q(B.X)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.e5(q,new A.mm(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.au()
h=i.x=j}return h},
gcZ(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.ge3(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cU(n)
if(k===0)A.q(B.X)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.e5(o,new A.mo(j))},
gj1(){return A.al(this.a.a,4,new A.mk(this),t.jX)},
hW(a){return!J.G(A.e6(this.a.a,a,new A.mf(this),t.S),0)},
geT(){return A.e6(this.a.a,"MaxLen",new A.mh(this),t.I)},
ia(){var s,r,q,p=this
if(p.ge0()||(p.gcb()&8388608)!==0)return null
p.dM(B.h.a2("i",5000))
s=p.a
r=s.a
q=A.e5(r,new A.mi(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gZ()],t.a),t.S)
return q>0&&q<5000?q:null},
dr(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gZ(),this.e],t.a),t.S)===0)throw A.f(A.bu(B.d1,null,this.gb0(),B.f,null,null))},
dM(a){var s,r,q=this
q.dr()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gZ(),q.b],t.a),t.S)
A.ta(r,a,new A.mj(q),t.o)},
im(a){var s,r,q,p,o=this
if(o.ge_()===a)return
o.dr()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gZ(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gZ()],q),p)
if(o.ge_()===a)return
s=o.gcd()==="radioButton"&&!a?B.d3:B.b8
throw A.f(A.bu(s,null,o.gb0(),B.f,null,null))},
hq(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.ge3(),h=B.a.bx(i,a)
if(h<0){i=B.l.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gcb()&262144)===0)throw A.f(A.eN('"'+a+'" is not one of the choices of "'+k.gb0()+'".'))
return k.f5(a)}k.dr()
if((k.gcb()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cU(n)
if(l===0)A.q(B.X)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gZ(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gZ()],r),q)
if(k.gcZ()!==a)throw A.f(A.bu(B.b8,null,k.gb0(),B.f,null,null))},
f5(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ad("[\u2018\u2019\u201a\u2032]",!0,!1,!1)
l=A.bd(a,l,"'")
s=A.ad("[\u201c\u201d\u201e\u2033]",!0,!1,!1)
l=A.bd(l,s,'"')
s=A.ad("[\u2010-\u2015\u2212]",!0,!1,!1)
l=A.bd(l,s,"-")
s=A.ad("[\xa0\u2000-\u200a\u202f]",!0,!1,!1)
l=A.bd(l,s," ")
s=A.ad("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]",!0,!1,!1)
l=A.bd(l,s,"")
l=A.bd(l,"\u2026","...")
s=A.ad(m,!0,!1,!1)
r=o.gfK()?"\r":" "
q=A.bd(l,s,r)
if(o.gcZ()===q)return
if(!o.ho(q)){l=o.gjg()?B.d5:B.b9
throw A.f(A.bu(l,n,o.gb0(),B.f,n,n))}p=o.geT()
if(p!=null&&new A.cP(q).gk(0)>p)throw A.f(A.bu(B.d6,n,o.gb0(),B.f,p,n))
o.dM(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gZ()],t.a),t.S)
l=o.gcZ()
s=A.ad(m,!0,!1,!1)
l=A.bd(l,s,"\n")
s=A.ad(m,!0,!1,!1)
if(l!==A.bd(q,s,"\n"))throw A.f(A.bu(B.d7,n,o.gb0(),B.f,n,n))},
ho(a){var s,r,q,p=new A.me()
if(new A.cP(a).O(0,new A.m9(p)))return!1
s=t.mO
r=s.i("U<d.E>")
q=A.aX(new A.U(new A.cP(a),s.i("l(d.E)").a(new A.ma(p)),r),r.i("d.E"))
if(q.a===0)return!0
p=new A.mc(this)
return q.a5(0,new A.mb(p.$1(" "),p))}}
A.ml.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:10}
A.mn.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:10}
A.mm.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gZ(),s.e,this.b,a,b],t.a),t.S)},
$S:10}
A.mo.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:10}
A.mk.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gZ(),r.e,a],t.a),t.S)===0)return null
s=B.a.gd2(A.bw(p,a,1))
return s>0?s:null},
$S:146}
A.mf.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.mh.prototype={
$1(a){var s=this.a
return A.al(s.a.a,4,new A.mg(s,a),t.I)},
$S:42}
A.mg.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.A(B.a.gd2(A.bw(q,a,1)))
return s>0?s:null},
$S:42}
A.mi.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gZ(),s.b,a,b],t.a),t.S)},
$S:10}
A.mj.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gZ(),s.b,a],t.a),t.n)},
$S:2}
A.me.prototype={
$1(a){return a<127},
$S:0}
A.m9.prototype={
$1(a){var s
A.m(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.ma.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.mc.prototype={
$1(a){var s,r=this.a
r.dM(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gZ()],t.a),t.S)
return A.wn(s,new A.md(r))},
$S:120}
A.md.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gZ(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.mb.prototype={
$1(a){return!A.wT(this.a,this.b.$1(A.bX(A.m(a))))},
$S:0}
A.pD.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.qH(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gZ()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gZ()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gZ()],s),r)}},
$S:2}
A.rm.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.ke),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cO(r))continue
A.tF(a,r,new A.rk(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.G(o[s].h(0,"page"),r))break A
A.tF(a,r,new A.rl(p,a,r,o))}++r}return o},
$S:46}
A.rk.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.tu(s.b,a,q,new A.rj(s.d,q,r,A.aS(r,a)))},
$S:2}
A.rj.prototype={
$1(a){var s,r,q,p=this,o=a.gb0(),n=a.f,m=B.l.h(0,n)
m.toString
s=A.tG(p.c,a.e,p.d)
r=a.gcZ()
q=B.l.h(0,n)
q.toString
if(q!=="checkBox"){n=B.l.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.ge_()
B.a.p(p.a,A.ah(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gjB(),"options",a.ge3(),"isReadOnly",a.ge0(),"isMultiline",a.gfK(),"fontSize",a.gj1()],t.N,t.X))},
$S:31}
A.rl.prototype={
$1(a){var s=this
A.tu(s.b,a,s.c,new A.ri(s.a,s.d))},
$S:2}
A.ri.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.l.h(0,a.f)
s.toString
if(s==="text"){s=a.geT()
if(s==null)s=a.hW("T")?null:a.ia()}else s=null
r.m(0,"maxLength",s)
return s},
$S:31}
A.qf.prototype={
$1(a){return isFinite(A.a3(a))},
$S:9}
A.qi.prototype={
$1$1(a,b){var s=this
b.i("0(W)").a(a)
return A.ai(A.aw(s.a,s.b),new A.qj(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:119}
A.qj.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.bR)
s=this.a
if(s.length!==0)A.zu(a,s)
a.dW()
s=this.b
new A.a9(s,A.h(s).i("a9<1>")).aa(0,a.giJ())
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.ql.prototype={
$2(a,b){var s,r,q,p,o=A.x(t.S,t.fu)
for(s=J.t(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.yL(a,q,p))}return o},
$S:116}
A.qo.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.qq(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.v(s.d.length===0?p:A.wS(p,new A.qr(r),!1),o)},
$S:113}
A.qq.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gL(p)){s=q.c
s=new A.a9(s,A.h(s).i("a9<1>"))}else s=p
r=q.a.$2(a,s)
A.zb(a,q.c,p)
a.dW()
return new A.v(a.aw(),r)},
$S:99}
A.qr.prototype={
$0(){return this.a.$1$1(new A.qp(),t.p)},
$S:25}
A.qp.prototype={
$1(a){return a.aw()},
$S:13}
A.qm.prototype={
$2(a,b){t.Y.a(b)
return A.ai(A.aw(this.a,new A.bn(a,this.b.b)),new A.qn(this.c,b),t.e5)},
$S:92}
A.qn.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:39}
A.qk.prototype={
$1(a){var s,r,q,p
A.m(a)
s=this.b
r=s.h(0,a)
r.toString
q=this.a
p=q.a.h(0,a)
p.toString
r=r.b
r===$&&A.i()
p=p.b
p===$&&A.i()
if(A.wx(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.fH(r,q)
s=q}else s=!0
return s},
$S:0}
A.qg.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:39}
A.qh.prototype={
$2(a,b){var s,r
A.m(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.fH(s,r))throw A.f(A.bu(B.d8,null,null,B.f,null,a+1))},
$S:78}
A.aM.prototype={
he(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.a_(b,new A.ll(a),t.R),f=A.h9(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.A)(c),++p){for(o=A.tC(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.A)(c),++p)for(s=A.tC(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.A)(s),++l){q=s[l]
B.e.aC(f,q.a,q.b,0)}s=A.tU(f)
this.b!==$&&A.dN()
this.b=s},
fH(a,b){t.jK.a(a)
return A.cG(a.length,t.S).O(0,new A.lm(this,a,b))}}
A.ll.prototype={
$1(a){return A.aS(this.a.a,a)},
$S:23}
A.lm.prototype={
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
A.ms.prototype={
$2(a,b){var s,r,q,p,o,n
A.m(a)
t.jK.a(b)
for(p=J.t(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.wH(n,r))}A.zd(n,a,b,o,this.c.v(0,a))},
$S:75}
A.mN.prototype={
$1(a){var s=this
A.tu(s.a,a,s.b,new A.mM(s.c,s.d,s.e))},
$S:2}
A.mM.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.ge0())A.q(A.bu(B.d2,null,a.gb0(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.l.h(0,r)
o.toString
if(o!=="checkBox"){o=B.l.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.q(A.eN('"'+a.gb0()+'" can only be ticked or not.'))
a.im(p)}else{if(q==null)A.q(A.eN('"'+a.gb0()+'" needs text.'))
o=B.l.h(0,r)
o.toString
if(o!=="comboBox"){r=B.l.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.hq(q)
else a.f5(q)}}catch(n){r=A.aC(n)
if(r instanceof A.O){s=r
if(s.a!==B.b9)throw A.f(s.fq(A.b([a.gja()],t.s)))
this.c.m(0,l,s)}else throw n}m.af(0,l)},
$S:31}
A.mv.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.aS(a,a1)
for(s=J.t(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.l();){m=s.gn()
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
e=a0.by(f,i,h,g)
if(!o||A.vx(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.wv(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.oq(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.q(B.C)},
$S:4}
A.nv.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.aS(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.a7(s),q=r.gq(s);q.l();){p=q.gn()
for(o=A.vx(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.A)(o),++m){l=o[m]
k=l.b
if(p.j6(k))a3.push(new A.v(l.a,k))}}if(a3.length===0)return B.S
j=A.tK(a0,a4,0,!0)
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
if(!n)throw A.f(A.M("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.oq(a1,o,a2.by(d,g,f,e))],q),p)}c=A.tK(a0,a4,0,!0)
a0=A.a0(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.A)(a3),++m){s=a3[m]
b=A.tC(a2,s.b,-1)
if(b.length!==0&&B.a.a5(b,new A.nu(j,c)))a0.p(0,s.a)}return a0},
$S:184}
A.nu.prototype={
$1(a){return A.Ai(this.a,this.b,t.m.a(a))},
$S:74}
A.oY.prototype={
$1(a){return B.c.A(B.c.Y(a,0,600))},
$S:32}
A.hw.prototype={}
A.rG.prototype={
$1(a){return!this.a.v(0,A.m(a))},
$S:0}
A.rI.prototype={
$1(a){A.m(a)
return this.a.bt(this.b).v(0,A.cv(this.c.h(0,a)))},
$S:0}
A.rF.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.w))return b
this.a.m(0,a.a,b)
return a},
$S:71}
A.rJ.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.aX(A.os(this.a,a),t.S),r.C(0,b),r=A.aB(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.w(p==null?q.a(p):p))}return s},
$S:70}
A.rH.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.of.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return J.G((t.G.b(s)?s:B.z).h(0,"Type"),"/OCG")},
$S:0}
A.O.prototype={
fq(a){var s=this
return new A.O(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
B(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.N(r==null?"":r)}}
A.bn.prototype={}
A.W.prototype={
gZ(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cB(512)
r=n.am(s,4)
r.$flags&2&&A.k(r)
if(0>=r.length)return A.a(r,0)
r[0]=2
r=t.a
q=n.j("FPDFDOC_InitFormFillEnvironment",A.b([o.b,s],r),t.S)
p=q===0
if(p)n.j("free",A.b([s],r),t.n)
else n.b.m(0,q,s)
o.e=q
if(p)throw A.f(B.X)
n=q}return n},
dW(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.af(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
c9(a){A.m(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.f(A.eN("There is no page "+(a+1)+"."))},
a_(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.G(s,0))throw A.f(A.bu(B.dB,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.m(s)],q),t.n)}},
cO(a){return A.al(this.a,8,new A.jD(this,a),t.y)},
iI(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bT(a){var s,r,q=this.a,p=this.b,o=q.eb(p,a)
if(o==null)throw A.f(B.H)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.zY(o))throw A.f(B.bz)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.hp(o)
return o},
aw(){return this.bT(!1)},
hp(a){var s,r=this,q=null
try{q=A.ai(A.aw(r.a,new A.bn(a,r.d)),new A.jC(r),t.I)}catch(s){if(!(A.aC(s) instanceof A.O))throw s}if(J.G(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.f(B.bW)},
br(){var s,r,q,p,o=this
o.dW()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.jB.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.jD.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.jC.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:47}
A.rn.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.f(B.bQ)
s=A.bw(k,a,4)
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
return new A.bI(m,n,o,p,B.b.ag(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:23}
A.qP.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.qQ(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.Y(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.wg(a0),b=l.$1(16),a=A.iC(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.iC(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.AE(r,q)}else r=!1
q=A.BE(a0)
p=this.b.a
p=A.A9(p)||A.zW(p)
return A.ah(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:68}
A.qQ.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.b4.prototype={
gfI(){return A.cG(this.b*this.c,t.S).a5(0,new A.jL(this))}}
A.jL.prototype={
$1(a){var s=this.a.a,r=A.m(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.qN.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.am(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bz()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.N()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.d1(k,r,q[p])
p=i
if(typeof p!=="number")return p.N()
q=h.c
r=i
if(typeof r!=="number")return r.N();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.d1(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.N()
J.d1(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.N()
q=h.c
p=i
if(typeof p!=="number")return p.N()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.d1(k,r+3,q[p])
if(j){r=h.c
q=i
if(typeof q!=="number")return q.N()
q+=3
if(q>>>0!==q||q>=r.length)return A.a(r,q)
o=r[q]===255}else o=!1
j=o
r=i
if(typeof r!=="number")return r.N()
i=r+4}l=h.b
h=h.a
r=j?3:4
q=t.a
p=t.S
s=m.j("FPDFBitmap_CreateEx",A.b([l,h,r,a,l*4],q),p)
if(J.G(s,0))throw A.f(B.bL)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.m(s)],q),p)===0)throw A.f(B.W)}finally{m.j("FPDFBitmap_Destroy",A.b([A.m(s)],q),t.n)}},
$S:4}
A.qO.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.r8.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.a_(0,new A.r7(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.f(B.W)
return s},
$S:47}
A.r7.prototype={
$1(a){A.ww(this.a,a,this.b,B.aX)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.q(B.C)},
$S:4}
A.or.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qM.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.pK.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bw(s,a,4)},
$S:11}
A.qI.prototype={
$1(a){return A.iJ(this.a,this.b,A.m(a))},
$S:0}
A.qz.prototype={
$1(a){return A.qH(this.a,a)},
$S:0}
A.qA.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.jK(m,A.b([l],t.t),new A.qv(m,a,k),j)
q=n.d
p=t.P
a.a_(0,new A.qw(m,q),p)
s=a.a_(0,new A.qx(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.G(r,0))throw A.f(B.aM)
try{k.a_(l,new A.qy(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],o),t.n)}},
$S:67}
A.qv.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.qw.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.tB(n,a,new A.qu(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.q(B.C)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.f(B.aM)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:4}
A.qu.prototype={
$1(a){var s=this.a
return s==null?!A.iJ(this.b,this.c,a):!s.v(0,a)},
$S:0}
A.qx.prototype={
$1(a){return A.aS(this.a,a)},
$S:23}
A.qy.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.tB(n,a,new A.qs(n,a))
else A.vN(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.hZ(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.qt(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.m(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.q(B.C)},
$S:4}
A.qs.prototype={
$1(a){return A.iJ(this.a,this.b,a)},
$S:0}
A.qt.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.pY.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.aS(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gZ()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.iJ(g,a,p)){n=q==null?null:q.v(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.tG(g,m,f)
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
n=new A.pZ(Math.min(4,4000/Math.max(A.aQ(j),A.aQ(i))))
k=n.$1(j)
if(typeof k!=="number")return k.bz()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.bz()
k=k<1}else k=!0
if(k)continue
h=A.tJ(g,n.$1(j),n.$1(i),new A.pW(o,n,f,g,e,a),!1)
if(!h.gfI())B.a.p(s,new A.v(h,f.by(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gZ()],d),c)
return s},
$S:72}
A.pZ.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:32}
A.pW.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbv()),o=r.$1(q.gbg())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gZ(),a,s.f,J.eq(r.$1(q.b)),J.eq(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.pX.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.tB(j,a,new A.pV(j,a))
else A.vN(j,a,k)
for(k=J.t(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.wH(o,m)
try{A.wv(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.m(r)],q),p)}}},
$S:4}
A.pV.prototype={
$1(a){return A.iJ(this.a,this.b,a)},
$S:0}
A.qc.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.C)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.C)},
$S:4}
A.rx.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.q4.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.aC(h.b.am(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.G(s,0))throw A.f(B.ak)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.m(s)],o),t.n)}o=h.c
n=new Uint8Array(A.P(r.am(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.k(n)
n[l]=i
n[j]=k}return new A.b4(n,q,p)},
$S:24}
A.qS.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.q6.prototype={
$1(a){return A.tK(this.a,a,this.b,this.c)},
$S:65}
A.q5.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gZ()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gZ(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gZ()],n),m)}},
$S:2}
A.q7.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aC(p.am(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.G(s,0))throw A.f(B.ak)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.m(s)],r),t.n)}return new Uint8Array(A.P(p.am(a,q)))},
$S:65}
A.q1.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.al)
s=this.a
s.aa(0,new A.q0(a,s,this.b))
return a.aw()},
$S:13}
A.q0.prototype={
$2(a,b){var s
A.m(a)
t.H.a(b)
s=this.a
s.c9(a)
if(this.b.a>1&&!s.cO(a))return
s.a_(a,new A.q_(this.c,a,b),t.o)},
$S:63}
A.q_.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.aS(c,a5),a0=J.u(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.q(A.M(d))
r=Math.max(A.aQ(s),0)
q=Math.max(A.aQ(a2),0)
if(typeof s!=="number")return s.N()
if(typeof a3!=="number")return A.C(a3)
p=Math.min(s+a3,a.gbv())
if(typeof a2!=="number")return a2.N()
if(typeof a4!=="number")return A.C(a4)
o=Math.min(a2+a4,a.gbg())
a0=p-r
if(!(a0>=3&&o-q>=3))A.q(A.bu(B.dr,e,e,B.f,e,this.b+1))
n=a.by(r,q,a0,o-q)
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
if(typeof j!=="number")return j.N()
if(typeof h!=="number")return A.C(h)
if(typeof l!=="number")return A.C(l)
g=j+h+l
if(typeof i!=="number")return i.N()
if(typeof m!=="number")return A.C(m)
if(typeof k!=="number")return A.C(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.fd.prototype={}
A.qe.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0={},a1=a5.a,a2=a5.b,a3=t.a,a4=t.S
if(a1.j("FPDF_GetFormType",A.b([a2],a3),a4)===2)throw A.f(B.al)
a0.a=a0.b=null
q=A.wP(a5,b.a)
p=a0.b=q.a
a0.a=q.b
A.qD()
o=a1.j("FPDF_GetSecurityHandlerRevision",A.b([a2],a3),a4)>=0
s=o?A.by(a5.aw()):p
for(n=b.b,m=n.length,l=b.c,k=b.d,j=b.e,i=t.db,h=0;h<n.length;n.length===m||(0,A.A)(n),++h){g=n[h]
f=g.a
if(f<0||f>=a1.j(a,A.b([a2],a3),a4))A.q(A.eN("There is no page "+(f+1)+"."))
if(a0.a.length!==a1.j(a,A.b([a2],a3),a4))throw A.f(A.cu("The pages are not in order."))
e=a0.b
d=a0.a
if(!(f>=0&&f<d.length))return A.a(d,f)
l.m(0,f,a5.a_(f,new A.qd(a0,k,g,A.AK(e,d[f]),f,a5,s,j),i))}try{a1=a0.b
A.C5(j.c,j.b,s,a0.a,a1)}catch(c){a1=A.aC(c)
if(a1 instanceof A.an){r=a1
throw A.f(A.cu(r.a))}else throw c}return new A.v(s,o)},
$S:76}
A.qd.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=new A.fd(n,A.Cn(q,a,A.hc(q,a),p.b,o),p.c)
p=r.a
s=p.b
p=p.a
if(!(n>=0&&n<p.length))return A.a(p,n)
A.zv(r.f,a,o,s,r.r,p[n],m,r.w)
return A.zL(q,a,m)},
$S:77}
A.ln.prototype={
aZ(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.jF(B.T,r<32768?r+64:p)
B.et.iV(A.jh(c,B.F,p,p),q,p,!1,15)
B.a.p(s,new A.fE(q.bS(),b))
return new A.w(-s.length)}}
A.mP.prototype={
$1(a){A.m(a)
return a<0||a>=this.a.length},
$S:0}
A.mV.prototype={
$1(a){var s=A.x(t.N,t.X),r=this.b.h(0,a)
if(r instanceof A.w)r=this.a.h(0,r.a)
if(t.G.b(r))s.C(0,r)
return s},
$S:62}
A.mQ.prototype={
$1(a){return B.c.aD(A.a3(a),4)},
$S:20}
A.mR.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.ms.a(a)
s=g.a
r=g.c
do q="NewText"+s.a++
while(r.u(q))
s=t.N
p=A.x(s,t.a4)
for(o=a.c,n=A.aX(o,s),n=A.aB(n,n.r,A.h(n).c),m=g.d,l=t.X,k=n.$ti.c;n.l();){j=n.d
if(j==null)j=k.a(j)
p.m(0,j,m.aZ(0,A.x(s,l),B.o.ae(j)))}g.b.a=!0
n=A.bG(a.a,s,l)
k=A.x(s,t.ls)
for(o=A.a1(o,0,s),j=J.t(o.a),i=o.b,o=new A.z(j,i,A.h(o).i("z<1>"));o.l();){h=o.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.L())
k.m(0,"u"+(h.a+1),p.h(0,h.b))}n.m(0,"CharProcs",k)
n.m(0,"ToUnicode",m.aZ(0,A.x(s,l),a.b))
r.m(0,q,n)
return q},
$S:80}
A.mS.prototype={
$0(){var s=this
return A.C9(s.a,s.b,s.c.b,s.d)},
$S:81}
A.ot.prototype={
$1(a){var s,r
A.m(a)
s=this.a.a
r=s.gb4()
if(!(a>=0&&a<r.length))return A.a(r,a)
return A.wz(s,r[a])},
$S:0}
A.om.prototype={
$1(a){var s
A.m(a)
s=this.a.a.gb4()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:82}
A.on.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:83}
A.oo.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.jl(a.b,t.w)
s=(s==null?null:s.a)===B.J}else s=!1
if(s){s=B.a.gI(a.b)
s=B.h.aA(B.j.ac(A.a2(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:84}
A.mu.prototype={
$1(a){var s=this.a
return A.ah(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:62}
A.mt.prototype={
$1(a){return A.m(a)<255},
$S:0}
A.pH.prototype={
$1(a){return A.m(a)!==this.a.a},
$S:0}
A.pI.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:85}
A.pG.prototype={
$1(a){return this.a.u(B.h.aA(A.ap(a),1))},
$S:33}
A.ok.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.a_(0,new A.oj(s,o),t.P)
m=A.by(a.aw())
o=m.h(0,B.a.gJ(A.wI(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.w?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.h(n).i("a9<1>")
k=A.aX(new A.a9(n,l),l.i("d.E"))
l=A.b([],t.gY)
for(q=J.t(q),n=m.b,j=m.a;q.l();){i=q.gn()
if(i instanceof A.w){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a5(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.w){h=g.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a5(j,h)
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
h=new A.a5(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.w){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a5(j,h)
h.t()
h.t()
h.t()
h=h.V()
c=h}else c=b}h=m.bJ(f)
d=[]
if(o.b(c))B.a.C(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.eh(h,d,f))}}if(l.length!==s.length)throw A.f(B.H)
return l},
$S:87}
A.oj.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.A)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.G(r,0))throw A.f(B.H)
try{if(!J.G(A.cc(n,J.bD(B.B.gH(new Float32Array(A.P(A.b([0,1,1,0],k))))),new A.oh(n,r),j),0)){h=A.r(new A.ax(A.zg(s.a)),j)
h.push(0)
g=!J.G(A.cc(n,J.bD(B.t.gH(new Uint16Array(A.P(h)))),new A.oi(n,r),j),0)}else g=!1
q=g
if(!q)throw A.f(B.H)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.m(r)],m),l)}}},
$S:4}
A.oh.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.oi.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.na.prototype={
$1(a){this.a.aa(0,new A.n9(a,this.b))},
$S:38}
A.n9.prototype={
$2(a,b){this.a.a_(A.m(a),new A.n8(this.b,t.db.a(b)),t.P)},
$S:112}
A.n8.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.u(g)
if(h!==f.gk(g))throw A.f(A.cu(""+h+" objects instead of "+f.gk(g)))
for(g=A.a1(g,0,t.nR),f=J.t(g.a),s=g.b,g=new A.z(f,s,A.h(g).i("z<1>"));g.l();){r=g.c
r=r>=0?new A.v(s+r,f.gn()):A.q(A.L())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.bC(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cG(4,i).a5(0,new A.n7(m,new A.cT(r,o)))
break A}l=o}else l=!1
if(!l)throw A.f(A.cu("Object "+q+" is at "+A.N(r)+" and not "+A.N(p.a)))}},
$S:4}
A.n7.prototype={
$1(a){A.m(a)
return Math.abs(J.Y(this.b.a,a)-J.Y(this.a.a,a))<0.2},
$S:0}
A.qb.prototype={
$1(a){var s=this,r=s.a
a.c9(r)
return a.a_(r,new A.q9(s.b,s.c,s.d,s.e,a),t.C)},
$S:34}
A.q9.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.hc(g,a)
for(s=i.b,s=A.aB(s,s.r,A.h(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.l();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.f(B.aP)
if(n>>>0!==n||n>=f.length)return A.a(f,n)
if(g.j("FPDFPage_RemoveObject",A.b([a,f[n]],r),q)!==0){if(n>>>0!==n||n>=f.length)return A.a(f,n)
g.j("FPDFPageObj_Destroy",A.b([f[n]],r),o)}}m=A.aS(g,a)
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
s=new A.qa(i.d)
return A.tJ(g,Math.max(1,A.aQ(s.$1(k))),Math.max(1,A.aQ(s.$1(j))),new A.q8(h,s,m,g,a,i.e),!0)},
$S:24}
A.qa.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:32}
A.q8.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbv()),j=m.$1(l.gbg())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.eq(m.$1(r.b)),J.eq(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.gZ()],q),p)
l.j("FPDF_FFLDraw",A.b([o.gZ(),a,s,J.eq(m.$1(r.b)),J.eq(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.gZ()],q),p)}},
$S:2}
A.bI.prototype={
bj(a,b){var s,r=this
switch(B.b.ag(r.e,4)){case 0:s=new A.v(r.a+a,r.d-b)
break
case 1:s=new A.v(r.a+b,r.b+a)
break
case 2:s=new A.v(r.c-a,r.b+b)
break
default:s=new A.v(r.c-b,r.d-a)
break}return s},
aO(a,b){var s,r=this
switch(B.b.ag(r.e,4)){case 0:s=new A.v(a-r.a,r.d-b)
break
case 1:s=new A.v(b-r.b,a-r.a)
break
case 2:s=new A.v(r.c-a,b-r.b)
break
default:s=new A.v(r.d-b,r.c-a)
break}return s},
gbv(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbg(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bu(a,b,c,d){var s=this.aO(a,b),r=s.a,q=s.b,p=this.aO(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
by(a,b,c,d){var s=b+d,r=this.bj(a,s),q=r.a,p=r.b,o=this.bj(a+c,s),n=this.bj(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.pL.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.cd:A.bw(s,a,4)},
$S:11}
A.r6.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.cx:A.bw(s,a,6)},
$S:11}
A.qC.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gd2(A.bw(s,a,1))},
$S:59}
A.pv.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
r=A.bC(this.a,s[a])
s=J.u(r)
q=s.gk(r)===4
p=l
o=l
n=l
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=l
if(!q)throw A.f(A.M("Pattern matching error"))
if(typeof m!=="number")return m.N()
if(typeof o!=="number")return A.C(o)
if(typeof p!=="number")return p.N()
if(typeof n!=="number")return A.C(n)
return B.a.O(this.c,new A.pu((m+o)/2,(p+n)/2))},
$S:0}
A.pu.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=J.u(a)
q=!1
if(s>=r.h(a,0))if(s<=r.h(a,2)){s=this.b
s=s>=r.h(a,1)&&s<=r.h(a,3)}else s=q
else s=q
return s},
$S:15}
A.nf.prototype={
$1(a){var s
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return this.a.j("FPDFPageObj_GetType",A.b([s[a]],t.a),t.S)===1},
$S:0}
A.ni.prototype={
$1(a){var s,r,q,p,o,n,m
t.mI.a(a)
s=A.b([],t.D)
r=this.a
if(r==null)r=B.a4
q=r.length
p=t.B
o=0
for(;o<r.length;r.length===q||(0,A.A)(r),++o){n=r[o].a
m=J.a7(n)
if(m.O(n,a)){m=A.r(m.bl(n,a),p)
s.push(new A.b6(m))}}return s},
$S:185}
A.ng.prototype={
$1(a){return!this.a.v(0,t.B.a(a).a)},
$S:8}
A.nh.prototype={
$1(a){return this.a.v(0,t.B.a(a).a)},
$S:8}
A.ry.prototype={
$2(a,b){A.m(a)
t.ov.a(b)
if(!this.a.v(0,a)&&!A.A8(this.b,a))B.a.p(this.c,b)},
$S:94}
A.qT.prototype={
$1(a){var s,r
A.m(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.o2.prototype={
$1(a){var s,r,q
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1)return!1
r=A.dJ(this.b,A.bC(s,a))
if(r!=null){s=r.length
if(2>=s)return A.a(r,2)
q=r[2]
if(3>=s)return A.a(r,3)
q=q*r[3]>this.c*0.8
s=q}else s=!1
return s},
$S:0}
A.rr.prototype={
$1(a){var s,r,q={},p=this.a
a.c9(p)
q.a=null
try{s=q.a=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.zI(a,this.b,p)}catch(r){if(A.aC(r) instanceof A.c_)return B.R
else throw r}if(s!=null&&s.b.length>2e4)return B.R
return a.a_(p,new A.rq(q,this.c),t.G)},
$S:68}
A.rq.prototype={
$1(b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="FPDFPageObj_GetType",a5="leavesWords",a6=this.b,a7=A.aS(a6,b1),a8=A.hc(a6,b1),a9=this.a,b0=a9.a
if(b0==null||!A.tQ(a6,b0,a8)){s=B.a.O(a8,new A.ro(a6,a7))
a9=A.bG(B.R,t.N,t.X)
a9.m(0,"isScan",!s&&A.vM(a6,a7,a8))
return a9}r=A.ty(a6,b1,a7)
b0=r==null
q=b0?null:A.As(a6,b1,a7,a8,a9.a,r)
if(b0||q==null)return B.R
p=A.Bi(a6,a7,a8,a9.a)
o=A.vc(A.zN(a6,a7,a8,r),B.a4)
a9=t.S
b0=A.a0(a9)
for(n=A.h(p).i("aD<2>"),m=new A.aD(p,p.r,p.e,n),l=t.L;m.l();){k=m.d.h(0,"ids")
k.toString
b0.C(0,l.a(k))}m=A.b([],t.ic)
for(k=A.a1(a8,0,a9),j=J.t(k.a),i=k.b,k=new A.z(j,i,A.h(k).i("z<1>")),h=t.a,g=t.N,f=t.K;k.l();){e=k.c
e=e>=0?new A.v(i+e,j.gn()):A.q(A.L())
d=e.a
c=e.b
if(a6.j(a4,A.b([c],h),a9)!==1&&!b0.v(0,d)){b=A.dJ(a7,A.bC(a6,c))
if(b!=null){e=b.length
if(2>=e)return A.a(b,2)
a=b[2]
if(3>=e)return A.a(b,3)
if(Math.min(a,b[3])>=3)m.push(A.ah(["id",d,"box",b,"leavesWords",o.j8(b)],g,f))}}}if(q.length+p.a+m.length>5000)return B.R
b0=A.b([],t.eU)
for(k=q.length,a0=0;a0<q.length;q.length===k||(0,A.A)(q),++a0)b0.push(q[a0].jC())
if(B.a.v(b0,null))return B.R
k=A.b([],t.ke)
for(j=A.a1(q,0,t.e),i=J.t(j.a),f=j.b,j=new A.z(i,f,A.h(j).i("z<1>")),e=t.X;j.l();){a=j.c
a=a>=0?new A.v(f+a,i.gn()):A.q(A.L())
a1=a.a
a2=A.x(g,e)
if(!(a1>=0&&a1<b0.length))return A.a(b0,a1)
a3=b0[a1]
if(a3!=null)a2.C(0,a3)
a2.m(0,a5,o.fG(a.b))
k.push(a2)}for(b0=new A.aD(p,p.r,p.e,n),n=t.v;b0.l();){j=b0.d
i=A.e1(g,e)
i.C(0,j)
f=A.b([],n)
j=j.h(0,"ids")
j.toString
j=J.t(l.a(j))
while(j.l()){a=j.gn()
if(a>>>0!==a||a>=a8.length)return A.a(a8,a)
if(a6.j(a4,A.b([a8[a]],h),a9)===1){if(a>>>0!==a||a>=a8.length)return A.a(a8,a)
a2=a8[a]
f.push(A.iD(a6,a7,a,a2,r.h(0,a2),!0))}}i.m(0,a5,o.fG(new A.b6(f)))
k.push(i)}return A.ah(["canEdit",!0,"isScan",B.a.bG(k,0,new A.rp(),t.i)<a7.gbv()*a7.gbg()*0.01&&A.vM(a6,a7,a8),"lines",k,"pictures",m],g,e)},
$S:95}
A.ro.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1){r=this.b
s=A.iE(s,r,a)===B.af&&A.dJ(r,A.bC(s,a))!=null}else s=!1
return s},
$S:0}
A.rp.prototype={
$2(a,b){var s,r,q,p,o
A.a3(a)
s=t.G.a(b).h(0,"box")
s.toString
t.H.a(s)
r=J.u(s)
q=r.gk(s)===4
if(q){p=r.h(s,2)
o=r.h(s,3)}else{p=null
o=null}if(!q)throw A.f(A.M("Pattern matching error"))
if(typeof p!=="number")return p.a2()
if(typeof o!=="number")return A.C(o)
return a+p*o},
$S:96}
A.p_.prototype={
$5$isLine(a,b,c,d,e){var s=this.a,r=s.aO(a,b),q=s.aO(c,d)
B.a.p(this.b,new A.fU([e,r.a,q.a,r.b,q.b]))},
$S:97}
A.p0.prototype={
$1(a){var s=this.a,r=a+4
return s.j("FPDFPath_GetDrawMode",A.b([this.b,a,r],t.a),t.S)!==0&&B.e.O(s.am(r,4),new A.oZ())},
$S:0}
A.oZ.prototype={
$1(a){return A.m(a)!==0},
$S:0}
A.p1.prototype={
$1(a){var s=this.a
return s.j("FPDFPathSegment_GetPoint",A.b([this.b,a,a+4],t.a),t.S)===0?B.cc:A.bw(s,a,2)},
$S:11}
A.nR.prototype={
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
if(typeof s!=="number")return s.N()
if(typeof m!=="number")return A.C(m)
p=!0
if(!(s+m<0)){if(typeof n!=="number")return n.N()
if(typeof l!=="number")return A.C(l)
if(!(n+l<0)){p=this.a
p=s>p.gbv()||n>p.gbg()}}return p},
$S:6}
A.ou.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.ov.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.ow.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.ox.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.fY.prototype={
b1(){return"_Sight."+this.b}}
A.ne.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.u8(B.e.gH(new Uint8Array(A.P(l.am(a,16)))))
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
if(typeof o!=="number")return o.a0()
if(typeof n!=="number")return n.a0()
if(typeof q!=="number")return q.a0()
if(typeof p!=="number")return A.C(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.nS.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.bK(s.am(a,r-1),0,null).toLowerCase()},
$S:35}
A.ol.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.og.prototype={
$1(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=0,b=d.b,a=d.a,a0=d.e,a1=d.c,a2=d.d,a3=t.a,a4=t.S,a5=d.f,a6=b4+8,a7=b4+16,a8=b4+24,a9=b4+32,b0=b4+40,b1=a1.a,b2=t.eb,b3=t.k5
for(;;){f=c
if(typeof f!=="number")return f.bz()
if(!(f<b))break
A:{s=a1.j("FPDFText_GetUnicode",A.b([a2,A.m(c)],a3),a4)
r=a1.j("FPDFText_IsGenerated",A.b([a2,A.m(c)],a3),a4)===1?0:a1.j("FPDFText_GetTextObject",A.b([a2,A.m(c)],a3),a4)
if(J.G(r,0)){a.a=a.a||J.G(s,32)
break A}f=b2.a(A.cW(b1.memory).buffer)
f=new Uint8Array(f,b4,48)
B.e.aC(f,0,48,0)
a1.j("FPDFText_GetCharBox",A.b([a2,A.m(c),b4,a6,a7,a8],a3),a4)
a1.j("FPDFText_GetCharOrigin",A.b([a2,A.m(c),a9,b0],a3),a4)
q=null
p=null
o=null
n=null
m=null
l=null
f=b2.a(A.cW(b1.memory).buffer)
f=new Uint8Array(f,b4,48)
k=J.xs(B.e.gH(new Uint8Array(A.P(f))))
f=J.a8(k)===6
if(f){q=J.Y(k,0)
p=J.Y(k,1)
o=J.Y(k,2)
n=J.Y(k,3)
m=J.Y(k,4)
l=J.Y(k,5)}if(!f)throw A.f(A.M("Pattern matching error"))
j=null
i=null
h=a0.aO(m,l)
j=h.a
i=h.b
g=a1.j("FPDFText_HasUnicodeMapError",A.b([a2,A.m(c)],a3),a4)===1
f=a5.h(0,r)
if(f==null){f=A.b([],b3)
a5.m(0,r,f)}e=g?0:s
J.b1(f,new A.av(e,a.b++,j,i,a0.bu(q,o,p,n),a.a))
a.a=!1}f=c
if(typeof f!=="number")return f.N()
c=f+1}},
$S:4}
A.js.prototype={}
A.rt.prototype={
$1(a){t.gi.a(a)
return a.gab(a)},
$S:100}
A.oR.prototype={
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
$S:58}
A.oQ.prototype={
$2(a,b){return B.be.v(0,A.ap(a))},
$S:101}
A.pn.prototype={
$1(a){var s=this.a
return s.u(a)?s.h(0,a):this.b.h(0,a)},
$S:102}
A.pj.prototype={
$1(a){return a instanceof A.w?this.a.$1(a.a):a},
$S:21}
A.po.prototype={
$1$3(a,b,c,d){var s,r
d.i("B<c,0>").a(a)
d.i("0()").a(c)
if(b instanceof A.w){s=b.a
r=a.h(0,s)
if(r==null){r=c.$0()
a.m(0,s,r)
s=r}else s=r}else s=c.$0()
return s},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:103}
A.pk.prototype={
$1(a){var s,r,q,p=this
t.G.a(a)
s=p.a
r=p.c
q=s.$1$3(p.b,a.h(0,r),new A.pl(p.d,a,r,p.e),t.dV)
return new A.fD(q.gab(q)&&s.$1$3(p.f,a.h(0,"XObject"),new A.pm(p.r,a),t.y),q)},
$S:104}
A.pl.prototype={
$0(){var s,r,q,p,o,n,m=this,l=m.c,k=m.a.$1(m.b.h(0,l)),j=A.x(t.N,t.S)
if(t.f.b(k))for(s=k.gaJ(),s=s.gq(s),r=m.d;s.l();){q=s.gn()
p=q.a
o=A.wA(l,q.b)
if(o!=null){q=r.v(0,o)
n=o}else{n=null
q=!1}if(q)j.m(0,A.N(p),n)}return j},
$S:105}
A.pm.prototype={
$0(){return A.wu(this.a,this.b)},
$S:36}
A.pp.prototype={
$0(){var s,r,q,p,o=this
try{s=A.t9(o.b,o.c,o.a.a)
q=o.d==="Font"?A.tM(s,B.S):A.wG(s,B.S)
return q}catch(p){if(A.aC(p) instanceof A.an){r=A.aX(o.a.b.ga6(),t.N)
return r}else throw p}},
$S:106}
A.qG.prototype={
$1(a){return t.f.b(a)&&J.G(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:3}
A.av.prototype={}
A.R.prototype={
bf(a,b){return a*this.gda()+b*this.gdk()},
fh(a,b){return b*this.gda()-a*this.gdk()},
gda(){var s,r=this,q=r.z
if(q===$){s=Math.cos(r.d)
r.z!==$&&A.au()
r.z=s
q=s}return q},
gdk(){var s,r=this,q=r.Q
if(q===$){s=Math.sin(r.d)
r.Q!==$&&A.au()
r.Q=s
q=s}return q},
gan(){var s,r=this,q=r.as
if(q===$){s=r.fh(r.b,r.c)
r.as!==$&&A.au()
r.as=s
q=s}return q},
gaE(){var s,r,q,p=this,o=p.at
if(o===$){s=A.iL(p.r,p.gc8())
if(s==null){r=p.b
q=p.c
s=new A.v(p.bf(r,q),p.bf(r,q))}p.at!==$&&A.au()
o=p.at=s}return o},
gb_(){var s=this.gcu()
s=s==null?null:s.a[3]
return s==null?this.gaE().a:s},
gbh(){var s=this.gcu()
s=s==null?null:s.a[0]
return s==null?this.gaE().b:s},
gea(){var s=this.gcu()
s=s==null?null:s.a[1]
return s==null?B.ct:s},
gfQ(){var s=this.gcu()
s=s==null?null:s.a[2]
return s==null?this.gaE().a:s},
gcu(){var s,r=this,q=r.ax
if(q===$){s=new A.k9(r).$0()
r.ax!==$&&A.au()
r.ax=s
q=s}return q},
gbP(){return this.r==null&&J.hf(this.w,new A.ka())},
gbQ(){var s,r=this,q=r.ay
if(q===$){s=J.bs(r.w,new A.kf())
r.ay!==$&&A.au()
r.ay=s
q=s}return q},
gfJ(){return J.hf(this.w,new A.kb())},
gjh(){var s,r,q,p=this,o=p.ch
if(o===$){if(p.r!=null){s=p.w
r=J.u(s)
q=r.gk(s)>1&&r.O(s,new A.kc())&&r.a5(s,new A.kd(p))}else q=!1
p.ch!==$&&A.au()
o=p.ch=q}return o},
iX(a){var s,r,q,p=this
t.H.a(a)
s=A.b([],t.k5)
for(r=J.t(p.w);r.l();){q=r.gn()
s.push(new A.av(q.a,q.b,q.c,q.d,a,q.f))}return A.tg(p.d,p.r,p.x,p.a,p.e,s,p.y,p.f,p.b,p.c)},
gfL(){var s,r=this,q=r.CW
if(q===$){s=J.bs(r.w,new A.ke())
r.CW!==$&&A.au()
r.CW=s
q=s}return q}}
A.k9.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this.a,i=J.rY(j.w,A.BY()),h=A.r(i,i.$ti.i("d.E"))
if(h.length===0||j.f<=0)return null
i=A.b([],t.fU)
for(s=h.length,r=j.gc8(),q=0;q<h.length;h.length===s||(0,A.A)(h),++q){p=A.iL(h[q].e,r)
p.toString
i.push(p)}B.a.a8(i,new A.k7())
o=B.a.gJ(i).b
n=A.b([],t.u)
for(s=A.aP(i,1,null,t.aL),r=s.$ti,s=new A.as(s,s.gk(0),r.i("as<Z.E>")),p=j.f,r=r.i("Z.E");s.l();){m=s.d
if(m==null)m=r.a(m)
l=m.a
k=m.b
B.a.p(n,(l-o)/p)
o=Math.max(o,k)}s=A.H(h)
return new A.fR([o,n,new A.V(h,s.i("e(1)").a(new A.k8(j)),s.i("V<1,e>")).W(0,B.r),B.a.gJ(i).a])},
$S:108}
A.k7.prototype={
$2(a,b){var s=t.aL
return B.c.ad(s.a(a).a,s.a(b).a)},
$S:109}
A.k8.prototype={
$1(a){t.T.a(a)
return this.a.bf(a.c,a.d)},
$S:110}
A.ka.prototype={
$1(a){var s=t.T.a(a).a
return s<=32||s===160},
$S:6}
A.kf.prototype={
$1(a){t.T.a(a)
return A.v7(a)&&!A.vS(A.ts(a.a))},
$S:6}
A.kb.prototype={
$1(a){return A.dL(t.T.a(a).a)},
$S:6}
A.kc.prototype={
$1(a){return A.dL(t.T.a(a).a)},
$S:6}
A.kd.prototype={
$1(a){var s,r
t.T.a(a)
s=this.a.w
r=J.a7(s)
return a.c===r.gJ(s).c&&a.d===r.gJ(s).d},
$S:6}
A.ke.prototype={
$1(a){var s=t.T.a(a).a
return s>=1920&&s<=1969},
$S:6}
A.b6.prototype={
jC(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.x(t.fz,t.S)
for(s=this.a,r=J.a7(s),q=r.gq(s);q.l();){p=q.gn()
f.fW(new A.v(p.x,p.y),new A.k_(p),new A.k0(p))}o=new A.aH(f,f.$ti.i("aH<1,2>")).W(0,new A.k1()).a
n=o.b
m=r.W(s,new A.k2())
l=A.Cj(this)
k=l.a
if(k.length>1e4)return null
q=A.b([],t.b)
for(p=r.gq(s);p.l();){j=p.gn().r
if(j!=null)q.push(j)}p=t.lg
j=t.nE
i=new A.V(q,p.a(new A.k3()),j).W(0,B.r)
h=new A.V(q,p.a(new A.k4()),j).W(0,B.r)
g=A.b([],t.t)
for(s=r.gq(s);s.l();)g.push(s.gn().a)
s=A.b([i,h,new A.V(q,p.a(new A.k5()),j).W(0,B.n)-i,new A.V(q,p.a(new A.k6()),j).W(0,B.n)-h],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.ah(["ids",g,"text",k,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.k_.prototype={
$1(a){return A.m(a)+J.a8(this.a.w)},
$S:1}
A.k0.prototype={
$0(){return J.a8(this.a.w)},
$S:22}
A.k1.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:111}
A.k2.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a8(b.w)>J.a8(a.w)?b:a},
$S:45}
A.k3.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.k4.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.k5.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.k6.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.qV.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:16}
A.r0.prototype={
$1(a){return B.c.ar(a.d*50)},
$S:114}
A.qW.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.aB()
if(typeof p!=="number")return A.C(p)
r=s-p
if(r!==0)return r
q=B.c.ad(a.gan(),b.gan())
return q!==0?q:a.a-b.a},
$S:16}
A.qX.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ad(a.gb_(),b.gb_())},
$S:16}
A.qY.prototype={
$1(a){var s=J.rV(t.hI.a(a),0,new A.qU(),t.S)
if(typeof s!=="number")return s.al()
return s>5000},
$S:115}
A.qU.prototype={
$2(a,b){return A.m(a)+J.a8(t.B.a(b).w)},
$S:37}
A.qZ.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:16}
A.r_.prototype={
$2(a,b){var s=t.e
s.a(a)
s.a(b)
return J.d2(a.a).a-J.d2(b.a).a},
$S:117}
A.fW.prototype={
hf(b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=t.u,a9=A.b([],a8)
for(s=a6.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.A)(s),++q)B.a.C(a9,s[q].gea())
p=B.a.gJ(s).gbh()
for(r=t.B,o=A.a1(s,0,r).au(0,1),n=J.t(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.l();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.L())
k=l.b
j=k.gb_()
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
B.a.p(a9,(j-p)/Math.max(s[l].f,k.f))
p=Math.max(p,k.gbh())}B.a.aX(a9)
o=a9.length
if(o<5)i=0
else{n=o/2|0
if(!(n<o))return A.a(a9,n)
i=a9[n]}o=A.H(s)
n=o.i("bi<1,av>")
m=n.i("U<d.E>")
h=new A.U(new A.bi(s,o.i("d<av>(1)").a(new A.lE()),n),n.i("l(d.E)").a(new A.lF()),m)
a9=i>0.18&&i<0.8&&h.gk(0)*2>a9.length?(i-0.1)*2:0
a6.b!==$&&A.dN()
a6.b=a9
m=new A.U(h,m.i("l(d.E)").a(new A.lG()),m.i("U<d.E>")).gk(0)
a9=h.gk(0)
a6.c!==$&&A.dN()
a6.c=m*2>a9
a9=t.v
g=A.b([A.b([B.a.gJ(s)],a9)],t.c)
f=A.b([B.a.gJ(s).gbh()],a8)
e=A.b([1/0],a8)
a8=a6.r
B.a.C(a8,a6.e6(B.a.gJ(s)))
for(o=A.a1(s,0,r).au(0,1),n=J.t(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.l();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.L())
k=l.b
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
d=a6.cW(s[l],k,B.a.gI(f))
if(d<0.12)B.a.p(B.a.gI(g),k)
else{B.a.p(g,A.b([k],a9))
B.a.p(f,B.a.gI(f))
B.a.p(e,d)}B.a.p(a8,d)
B.a.C(a8,a6.e6(k))
B.a.sI(f,Math.max(B.a.gI(f),k.gbh()))}for(a9=a6.d,o=a6.f,n=a6.e,c=0;m=g.length,c<=m;++c){b=c>0?g[c-1]:a7
a=c<m?g[c]:a7
m=b==null
l=m?a7:B.a.gJ(b).gfQ()
if(l==null)l=-1/0
j=!m
a0=j&&A.yZ(b)
if(m)m=-1/0
else{m=c-1
if(!(m>=0&&m<f.length))return A.a(f,m)
m=f[m]}a1=a==null
a2=a1?a7:B.a.gJ(a).gfQ()
if(a2==null)a2=1/0
if(a1)a3=1/0
else{if(!(c<f.length))return A.a(f,c)
a3=f[c]}if(a1)a4=1/0
else{if(!(c<e.length))return A.a(e,c)
a4=e[c]}a5=new A.fV([m,a0,a3,a4,a2,l])
if(!a1){o.m(0,B.a.gJ(a),a5)
B.a.p(a9,a5)}if(j)B.a.p(n,a5)}B.a.a8(a9,new A.lH())
B.a.a8(n,new A.lI())
B.a.aX(a8)
a8=A.r(s,r)
B.a.a8(a8,new A.lJ(b1))
for(a8=A.a1(a8,0,r),a9=J.t(a8.a),s=a8.b,a8=new A.z(a9,s,A.h(a8).i("z<1>")),r=a6.w;a8.l();){o=a8.c
o=o>=0?new A.v(s+o,a9.gn()):A.q(A.L())
k=o.b
n=b1.h(0,k)
n.toString
r.m(0,k,n-o.a)}},
j7(a,b){var s=this.d
s=A.aP(s,A.ct(s,new A.lQ(a,b),t.g),null,A.H(s).c)
s=s.d7(0,s.$ti.i("l(Z.E)").a(new A.lR(a,b)))
return A.tf(s,5,s.$ti.i("d.E")).O(0,new A.lS(this,a,b))},
j5(a,b){var s
if(a.a[1]){s=this.e
s=A.aP(s,A.ct(s,new A.lN(a,b),t.g),null,A.H(s).c)
s=s.d7(0,s.$ti.i("l(Z.E)").a(new A.lO(a,b)))
s=A.tf(s,5,s.$ti.i("d.E")).O(0,new A.lP(a,b))}else s=!1
return s},
j4(a,b){var s=this.a
s=A.aP(s,A.ct(s,new A.lK(a),t.B),null,A.H(s).c)
s=s.d7(0,s.$ti.i("l(Z.E)").a(new A.lL(b)))
return A.tf(s,5,s.$ti.i("d.E")).O(0,new A.lM(b))},
ji(a){var s=this.r,r=t.i
return A.ct(s,new A.lT(a),r)-A.ct(s,new A.lU(a),r)>3},
cW(a,b,c){var s,r,q,p=b.gb_(),o=Math.max(a.f,b.f),n=this.b
n===$&&A.i()
s=a.y.a==="fixed"&&b.y.a==="fixed"?0.35:0
r=a.w
q=J.u(r)
if(!(q.gab(r)&&B.h.v("\u3001\u3002\uff0c\uff0e\uff1b\uff1a\uff01\uff1f\uff09\u300d\u300f\u3011\u300b",A.bX(q.gI(r).a)))){r=b.w
q=J.u(r)
r=q.gab(r)&&B.h.v("\uff08\u300c\u300e\u3010\u300a",A.bX(q.gJ(r).a))}else r=!0
r=r?0.5:0
return(p-c)/o-n-s-r},
e6(a){t.B.a(a)
return J.iR(a.gea(),new A.lV(this,a),t.i)}}
A.lE.prototype={
$1(a){return t.B.a(a).w},
$S:56}
A.lF.prototype={
$1(a){var s=t.T.a(a).a
return A.o_(s)||A.nZ(s)},
$S:6}
A.lG.prototype={
$1(a){return A.nZ(t.T.a(a).a)},
$S:6}
A.lH.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.ad(a.a[4],b.a[4])},
$S:53}
A.lI.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.ad(a.a[0],b.a[0])},
$S:53}
A.lJ.prototype={
$2(a,b){var s,r=t.B
r.a(a)
r.a(b)
r=this.a
s=r.h(0,a)
s.toString
r=r.h(0,b)
r.toString
return s-r},
$S:16}
A.lQ.prototype={
$1(a){return t.g.a(a).a[4]<this.a.a[4]-this.b*0.02},
$S:17}
A.lR.prototype={
$1(a){return t.g.a(a).a[4]<=this.a.a[4]+this.b*0.02},
$S:17}
A.lS.prototype={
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
if(A.vl(s,a,p)){s=this.a.c
s===$&&A.i()
r=!(s&&Math.abs(r[2]-q[2])<=p*0.2)
s=r}else s=o}else s=o
return s},
$S:17}
A.lN.prototype={
$1(a){return t.g.a(a).a[0]<this.a.a[0]-this.b*0.04},
$S:17}
A.lO.prototype={
$1(a){return t.g.a(a).a[0]<=this.a.a[0]+this.b*0.04},
$S:17}
A.lP.prototype={
$1(a){var s
t.g.a(a)
s=this.a
if(s.a[3]>=0.35&&a.a[3]<0.35)return!1
return a.a[1]&&A.vl(s,a,this.b)},
$S:17}
A.lB.prototype={
$1(a){return B.a.O(this.a,new A.lD(t.gw.a(a)))},
$S:122}
A.lD.prototype={
$1(a){return J.bs(t.B.a(a).w,new A.lC(this.a))},
$S:8}
A.lC.prototype={
$1(a){return this.a.$1(t.T.a(a).a)},
$S:6}
A.lK.prototype={
$1(a){return t.B.a(a).gb_()<this.a},
$S:8}
A.lL.prototype={
$1(a){return t.B.a(a).gb_()<this.a},
$S:8}
A.lM.prototype={
$1(a){return t.B.a(a).gbh()<=this.a},
$S:8}
A.lT.prototype={
$1(a){return A.a3(a)<=this.a*1.15},
$S:9}
A.lU.prototype={
$1(a){return A.a3(a)<this.a*0.85},
$S:9}
A.lV.prototype={
$1(a){var s,r
A.a3(a)
s=this.a.b
s===$&&A.i()
r=this.b.y.a==="fixed"?0.35:0
return a-s-r},
$S:14}
A.od.prototype={
$1(a){var s,r,q,p,o,n
t.cL.a(a)
s=this.a
r=s.gb_()
q=a.c
p=a.b
o=B.a.gI(p)
n=a.a.b
n===$&&A.i()
if(!(r-q>=o.f*1.7*(1.3+n+1)))s=s.gbQ()!==B.a.gI(p).gbQ()&&s.gb_()>a.c-s.f*0.2
else s=!0
return s},
$S:60}
A.oe.prototype={
$1(a){var s,r,q,p,o
t.cL.a(a)
s=this.a
r=a.b
q=s.f
p=Math.max(B.a.gI(r).f,q)
o=Math.min(B.a.gI(r).f,q)
return s.gbQ()===B.a.gI(r).gbQ()&&p<o*1.7&&a.a.cW(B.a.gI(r),s,a.c)<1.3},
$S:60}
A.pf.prototype={
$1(a){return A.a3(a)<0.6},
$S:9}
A.pd.prototype={
$1(a){var s=J.rY(t.kk.a(a),new A.pe())
s=A.r(s,s.$ti.i("d.E"))
B.a.aX(s)
return s},
$S:124}
A.pe.prototype={
$1(a){return A.a3(a)>0.25},
$S:9}
A.pg.prototype={
$2(a,b){t.H.a(a)
return a.length-A.ct(a,new A.ph(b),t.i)},
$S:125}
A.ph.prototype={
$1(a){return A.a3(a)<this.a},
$S:9}
A.co.prototype={}
A.lW.prototype={
jf(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a
if(a2.length===0||a3.gb_()<=a4)return!1
if(a1.c>1e7)return!0
s=a1.b
r=B.c.ar(a3.d*50)
q=s.h(0,r)
if(q==null){p=A.b([],t.jl)
for(o=a2.length,n=0;n<a2.length;a2.length===o||(0,A.A)(a2),++n){m=a2[n].a
l=m[1]
k=m[3]
j=m[2]
i=m[4]
h=m[0]
m=a3.gda()
g=a3.gdk()
f=l*m+k*g
if(Math.abs(f-(j*m+i*g))<1){e=k*m-l*g
g=i*m-j*g
m=Math.min(e,g)
p.push(new A.fN([f,Math.max(e,g),h,m]))}}B.a.a8(p,new A.lX())
s.m(0,r,p)
q=p}for(d=A.ct(q,new A.lY(a4),t.gJ),a2=a3.f,s=a2*0.5,a2*=0.15,r=!a5,c=0;d<q.length;++d){p=q[d].a
b=p[0]
a=p[3]
a0=p[1]
h=p[2];++a1.c
if(b>a3.gb_()+0.5)return!1
p=a3.gan()
if(a>p-s||a0<p-a2)continue
p=!0
if(!h)if(r){++c
p=c===2}if(p)return!0}return!1}}
A.lX.prototype={
$2(a,b){var s=t.gJ
s.a(a)
s.a(b)
return B.c.ad(a.a[0],b.a[0])},
$S:126}
A.lY.prototype={
$1(a){return t.gJ.a(a).a[0]<this.a-0.5},
$S:127}
A.l9.prototype={
jp(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.gbP()?0.15:0.9,a3=this.a
for(a3=A.aP(a3,A.ct(a3,new A.le(this,a4,a2),t.hB),null,A.H(a3).c),s=a3.$ti,a3=new A.as(a3,a3.gk(0),s.i("as<Z.E>")),r=a4.w,q=J.u(r),p=a4.d,o=this.b*a2,s=s.i("Z.E"),n=a4.f,m=null,l=1/0;a3.l();){k=a3.d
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
a=b*(a4.gbP()?0.7:0.4)
if(c<h-a||c>g+a)continue
a0=Math.abs(f-k)
if(!q.gab(r))a1=e-d<b&&n>b*0.8&&n<b*1.25
else a1=!0
if(a0<b*(a1?a2:0.15)&&a0<l){l=a0
m=j}}return m}}
A.la.prototype={
$1(a){return t.B.a(a).gaE().a},
$S:26}
A.lb.prototype={
$1(a){return t.B.a(a).gaE().b},
$S:26}
A.lc.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.ad(a.a[1].gan(),b.a[1].gan())},
$S:129}
A.ld.prototype={
$2(a,b){return Math.max(A.a3(a),J.d2(t.hI.a(b)).f)},
$S:130}
A.le.prototype={
$1(a){return t.hB.a(a).a[1].gan()<this.b.gan()-this.a.b*this.c},
$S:131}
A.af.prototype={
jj(a,b,c){var s,r,q,p,o=this,n=A.vk(b,c)
o.b=Math.min(o.b,n.a)
o.c=Math.max(o.c,n.b)
o.f=b.b
s=o.y
r=b.a
B.a.p(s,A.ts(r))
q=o.a.a
if(!(A.dL(q)&&!A.dL(r)))p=(q===1575||q===1570||q===1571||q===1573)&&r===1604
else p=!0
if(!p)return
o.a=b
r=A.H(s).i("b5<1>")
r=A.r(new A.b5(s,r),r.i("Z.E"))
B.a.bA(s,0,r)},
gbH(){var s=this.a.a
return s===32||s===160||s===9}}
A.rC.prototype={
$1(a){return B.a.a5(a.y,new A.rD())},
$S:12}
A.rD.prototype={
$1(a){return A.m(a)===32},
$S:0}
A.rB.prototype={
$1(a){return!this.a.$1(t.x.a(a))},
$S:12}
A.pa.prototype={
$1(a){return t.B.a(a).f},
$S:26}
A.pb.prototype={
$2(a,b){var s=t.cb
s.a(a)
s.a(b)
return B.c.ad(a.b.b,b.b.b)},
$S:133}
A.pc.prototype={
$1(a){return A.a3(a)>1.3},
$S:9}
A.r2.prototype={
$1(a){var s,r
t.x.a(a)
s=A.bK(a.y,0,null)
r=a.x
return new A.fO([a.a.e,a.d,r,s])},
$S:134}
A.oJ.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ad(a.gaE().a,b.gaE().a)},
$S:16}
A.oK.prototype={
$1(a){return t.B.a(a).gbQ()},
$S:8}
A.oL.prototype={
$1(a){return t.B.a(a).f},
$S:26}
A.o0.prototype={
$1(a){var s=t.x.a(a).a.a
return A.tY(s)!==s},
$S:12}
A.op.prototype={
$1(a){t.x.a(a)
return(a.b+a.c)/2<this.a},
$S:12}
A.o4.prototype={
$1(a){return!t.x.a(a).gbH()},
$S:12}
A.o5.prototype={
$1(a){t.x.a(a)
return a.c-a.b},
$S:135}
A.o6.prototype={
$2(a,b){var s=t.x
return s.a(a).e-s.a(b).e},
$S:40}
A.o7.prototype={
$1(a){return A.o_(t.x.a(a).a.a)},
$S:12}
A.o8.prototype={
$1(a){return t.x.a(a).gbH()},
$S:12}
A.o9.prototype={
$1(a){return t.x.a(a).gbH()},
$S:12}
A.oa.prototype={
$2(a,b){var s,r
if(a.gbH()||b.gbH())return!1
if(a.w===b||b.w===a)return!0
s=this.a
r=A.ct(s,new A.ob(a),t.i)
if(r<s.length&&s[r]<(b.b+b.c)/2)return!0
s=this.b
if(A.vL(a,b,s,!0))s=!this.c||b.b-a.c>s*0.25
else s=!1
return s},
$S:137}
A.ob.prototype={
$1(a){var s=this.a
return A.a3(a)<(s.b+s.c)/2},
$S:9}
A.fj.prototype={
giw(){var s,r,q,p,o,n,m,l=this,k=l.b
if(k===$){s=A.x(t.e,t.d4)
for(r=l.a,q=r.length,p=t.ac,o=0;o<r.length;r.length===q||(0,A.A)(r),++o){n=r[o]
m=A.r(A.wB(n),p)
s.m(0,n,m)}l.b!==$&&A.au()
l.b=s
k=s}return k}}
A.jT.prototype={
$1(a){return t.B.a(a).w},
$S:56}
A.pQ.prototype={
$2(a,b){A.m(a)
return J.hg(t.hv.a(b))},
$S:138}
A.pT.prototype={
$1(a){if((this.a.a+=a)>5e7)throw A.f(B.eh)},
$S:2}
A.pR.prototype={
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
m=A.zx(o,p.a(n),b,h.f,h.r,h.w)
if(m==null)return
p=h.a.b=!1
if(m.length===0)l=null
else{q=A.bG(q,t.N,t.X)
q.m(0,"Rect",A.AO(m,h.x))
q.af(0,g)
l=q}q=l==null
if(!q?B.a.a5(m,new A.pP()):p){p=[]
for(o=m.length,k=0;k<m.length;m.length===o||(0,A.A)(m),++k){n=m[k].b
n.toString
B.a.C(p,n)}l.m(0,g,p)}A:{j=r.h(s,a)
s=j instanceof A.w
i=s?j.a:null
if(s){h.y.m(0,i,l)
if(q)B.a.m(h.z,a,null)
break A}B.a.m(h.z,a,l)}},
$S:139}
A.pP.prototype={
$1(a){return t.Q.a(a).b!=null},
$S:19}
A.pS.prototype={
$1(a){return a==null},
$S:3}
A.oF.prototype={
$1(a){var s,r,q,p,o,n,m,l=this.a,k=a instanceof A.w?l.h(0,a.a):a
A:{s=null
if(t.j.b(k)){r=A.b([],t.u)
for(q=J.a7(k),p=q.gq(k),o=l.b,l=l.a;p.l();){n=p.gn()
if(n instanceof A.w){m=n.a
if(o.u(m)){m=o.h(0,m)
m.toString
m=new A.a5(l,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null}else m=n
m=A.ff(A.N(m))
if(m!=null)r.push(m)}B:{if(r.length===q.gk(k)&&B.a.a5(r,new A.oG())){l=r
break B}l=s
break B}break A}l=s
break A}return l},
$S:141}
A.oG.prototype={
$1(a){return isFinite(A.a3(a))},
$S:9}
A.oD.prototype={
$1(a){var s,r,q
t.H.a(a)
s=t.u
r=A.b([],s)
for(q=0;q<a.length;q+=2)r.push(a[q])
s=A.b([],s)
for(q=1;q<a.length;q+=2)s.push(a[q])
return this.a.bu(B.a.W(r,B.r),B.a.W(s,B.r),B.a.W(r,B.n),B.a.W(s,B.n))},
$S:142}
A.oE.prototype={
$1(a){var s,r,q,p=null,o=t.iw.a(a).a,n=J.u(o),m=n.gk(o)===4,l=p,k=p,j=p
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=p
if(!m)throw A.f(A.M("Pattern matching error"))
n=this.a
m=n.d
if(typeof s!=="number")return s.al()
r=!1
if(s>m-2){q=n.c
if(typeof l!=="number")return l.al()
if(l>q-2){if(typeof k!=="number")return A.C(k)
if(s+k<m+n.b+2){if(typeof j!=="number")return A.C(j)
n=l+j<q+n.a+2}else n=r}else n=r}else n=r
return n},
$S:143}
A.n5.prototype={
$1(a){return J.bs(this.a,new A.n6(t.H.a(a)))},
$S:15}
A.n6.prototype={
$1(a){return A.vU(t.Q.a(a).a,this.a)},
$S:19}
A.n_.prototype={
$1(a){return J.bs(this.a,new A.mZ(t.H.a(a)))},
$S:15}
A.mZ.prototype={
$1(a){return A.p4(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.n0.prototype={
$1(a){return J.hf(this.a,new A.mY(t.H.a(a)))},
$S:15}
A.mY.prototype={
$1(a){return A.p4(t.Q.a(a).a,this.a)>0.5},
$S:19}
A.n1.prototype={
$1(a){return A.p4(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.n2.prototype={
$1(a){return J.bs(t.B.a(a).w,new A.mX(this.a))},
$S:8}
A.mX.prototype={
$1(a){return this.a.$1(t.T.a(a).e)},
$S:6}
A.n3.prototype={
$2(a,b){var s,r=t.dC
r.a(a)
s=this.a
return B.c.ad(A.mE(r.a(b).b,s),A.mE(a.b,s))},
$S:144}
A.n4.prototype={
$1(a){return J.bs(t.e.a(a).a,new A.mW())},
$S:145}
A.mW.prototype={
$1(a){return t.B.a(a).gbQ()},
$S:8}
A.nw.prototype={
$1(a){var s
t.H.a(a)
s=this.a.a
return A.vU(s,a)||A.p4(a,s)>0.5},
$S:15}
A.oy.prototype={
$1(a){return A.ap(a).length!==0},
$S:33}
A.oz.prototype={
$1(a){return t.ce.a(a).a[1]},
$S:51}
A.oA.prototype={
$1(a){return t.ce.a(a).a[2]},
$S:51}
A.mD.prototype={
$1(a){var s,r=a.h(0,1)
r.toString
s=A.e8(r,8)
if(s==null){r=a.h(0,1)
r.toString}else r=A.bX(s)
return r},
$S:50}
A.mG.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.mH.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.mI.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.mJ.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.rw.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.a0(t.S)
r=f.a
q=[b]
B.a.C(q,A.Aw(r,a))
r.cK(q,s)
q=f.b
if(!s.O(0,q.gaU(q)))return b
q=t.N
p=t.X
o=A.bG(b,q,p)
n=J.t(f.c?B.co:c.ga6())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.l()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.w){h=i.a
if(l.u(h)){h=l.h(0,h)
h.toString
h=new A.a5(m,h)
h.t()
h.t()
h.t()
h=h.V()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.w){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a5(r,h)
h.t()
h.t()
h.t()
h=h.V()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga6().a5(0,g.gbs())
else h=!1
if(h){h=A.e1(q,p)
h.C(0,i)
if(e.b(g))h.C(0,g)
o.m(0,j,h)}}return o},
$S:49}
A.ru.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return t.f.b(s)&&J.G(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.rv.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:49}
A.jy.prototype={}
A.df.prototype={
gce(){var s,r=A.b([],t.t)
for(s=this.w;s!=null;s=s.b)r.push(s.a)
return new A.b5(r,t.bs)}}
A.jG.prototype={}
A.lw.prototype={
eN(a,b){var s
if(t.f.b(a)){s=a.h(0,B.h.aA(b,1))
if(s instanceof A.w)s=this.a.h(0,s.a)}else s=null
return s},
i3(a){var s=this.f,r=s.h(0,a)
if(r==null){r=new A.lx(this,a).$0()
s.m(0,a,r)
s=r}else s=r
return s},
i4(a){var s,r,q,p,o,n=this,m=n.r,l=m.h(0,a)
if(l==null){s=n.e
l=!1
if(s===$){r=n.b.h(0,"XObject")
if(r instanceof A.w)r=n.a.h(0,r.a)
n.e!==$&&A.au()
s=n.e=r}q=n.eN(s,a)
A:{if(t.f.b(q)){p=q.h(0,"Subtype")
if(p==null)o=q.u("Subtype")
else o=!0
if(o)l="/Image"===p}break A}m.m(0,a,l)
m=l}else m=l
return m},
js(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=A.b([],t.pl),a4=a1.c,a5=a4.gb4(),a6=A.b([],t.pa),a7=new A.dG(a2,!1,1)
for(s=A.a1(a5,0,t.a7),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=t.w,o=a4.gfE(),n=a4.a,m=a2,l=0,k=!1;s.l();){j=s.c
j=j>=0?new A.v(q+j,r.gn()):A.q(A.L())
i=j.a
h=j.b
g=h.a
f=h.b
e=A.jl(f,p)
if("q"===g){B.a.p(a6,a7)
continue}d="Q"===g
if(d&&a6.length===0){++l
continue}if(d){if(0>=a6.length)return A.a(a6,-1)
a7=a6.pop()
continue}if("BT"===g){k=!0
continue}if("ET"===g){k=!1
continue}if("Tz"===g&&e!=null){if(e.a===B.ac){j=A.ff(B.j.ac(A.a2(n,e.b,e.c)))
if(j==null)j=0}else j=0
a7=new A.dG(a7.a,a7.b,j/100)
continue}if("Tf"===g){j=f.length
j=j>1&&f[j-2].a===B.J}else j=!1
if(j){j=f.length
c=j-2
if(!(c>=0))return A.a(f,c)
c=f[c]
b=B.j.ac(A.a2(n,c.b,c.c))
c=a1.i3(b)
a7=new A.dG(B.h.aA(b,1),c,a7.c)
continue}if("BMC"===g||"BDC"===g){j=m==null?a2:m.c
j=(j==null?0:j)+1
m=new A.jy(i,m,j)
if(j>201)throw A.f(B.dZ)
continue}if("EMC"===g){m=m==null?a2:m.b
continue}j=!1
if("Tj"===g||"'"===g||'"'===g||"TJ"===g)if(e!=null)j=e.a===B.ad?B.a.O(e.d,o):a4.cN(e)
if(j){a=a1.hS(i)
B.a.p(a3,new A.df(h,!0,a7.c,a1.eM(e),a.a,a.b,a7.b,m,a2,a7.a))
continue}if("BI"===g){B.a.p(a3,new A.df(h,!1,1,0,0,!1,!1,m,a2,a2))
continue}if("Do"===g)j=(e==null?a2:e.a)===B.J
else j=!1
if(j){a0=B.j.ac(A.a2(n,e.b,e.c))
if(a1.i4(a0))B.a.p(a3,new A.df(h,!1,1,0,0,!1,!1,m,B.h.aA(a0,1),a2))}}s=B.h.a2("q\n",l+1)
r=k?"ET\n":""
q=m==null?a2:m.c
return new A.jG(a4,a3,a1.b,s,"\n"+r+B.h.a2("EMC\n",q==null?0:q)+B.h.a2("Q\n",a6.length+1))},
eM(a){var s,r
if(a.a!==B.ad)return 0
s=a.d
r=A.H(s)
return new A.dv(s,r.i("l(1)").a(new A.ly(this)),r.i("dv<1>")).bG(0,0,new A.lz(this),t.i)},
hS(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb4(),r=A.aP(r,a+1,null,A.H(r).c),q=r.$ti,r=new A.as(r,r.gk(0),q.i("as<Z.E>")),q=q.i("Z.E"),p=s.gfE(),o=0;r.l();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.dU.v(0,m))return B.bd
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.eM(B.a.gI(l))
n=B.a.gI(l)
if(n.a===B.ad?B.a.O(n.d,p):s.cN(n))return new A.v(o,!0)}return B.bd}}
A.lx.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.d
if(m===$){s=n.b.h(0,"Font")
if(s instanceof A.w)s=n.a.h(0,s.a)
n.d!==$&&A.au()
m=n.d=s}r=n.eN(m,this.b)
q=t.f
if(q.b(r)){p=r.h(0,"Encoding")
o=p instanceof A.w?n.a.h(0,p.a):p}else o=null
if(!B.h.fD(A.N(o),"-V"))n=q.b(o)&&J.G(o.h(0,"WMode"),"1")
else n=!0
return n},
$S:36}
A.ly.prototype={
$1(a){return!this.a.c.cN(t.w.a(a))},
$S:48}
A.lz.prototype={
$2(a,b){return A.a3(a)+this.a.c.fP(t.w.a(b))},
$S:150}
A.an.prototype={
B(a){return this.a}}
A.c_.prototype={}
A.cM.prototype={
b1(){return"OperandKind."+this.b}}
A.aY.prototype={}
A.bk.prototype={}
A.hX.prototype={
gb4(){var s,r=this,q=r.c
if(q===$){s=r.ic()
r.c!==$&&A.au()
r.c=s
q=s}return q},
fP(a){var s
if(a.a===B.ac){s=A.ff(B.j.ac(A.a2(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cN(a){var s,r,q,p,o
t.w.a(a)
if(a.a!==B.ay)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
ic(){var s,r,q,p,o,n,m,l=this,k=A.b([],t.fI),j=t.aX,i=A.b([],j)
for(s=l.a,r=s.length;;){l.dB()
q=l.b
if(q>=r)return k
p=l.dA(0)
if(p!=null){if(i.length>1e6)throw A.f(B.e_)
B.a.p(i,p)
continue}o=l.b
n=B.j.ac(A.a2(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.iq()
if(B.dV.v(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.f(B.dY)
q=m===0?q:B.a.gJ(i).b
B.a.p(k,new A.bk(n,i,q,l.b))}i=A.b([],j)}},
dA(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.f(B.dW)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.f6()
return new A.aY(B.J,s,j.b,B.I)}if(40===p){j.ir()
return new A.aY(B.ay,s,j.b,B.I)}if(91===p){j.b=s+1
o=j.eJ(93,a)
return new A.aY(B.ad,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eJ(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.aY(B.b6,s,r?j.b=m+1:m,o)}if(n){l=B.e.bO(r,62,s)
if(l<0)throw A.f(B.bk)
r=l+1
j.b=r
return new A.aY(B.ay,s,r,B.I)}j.f6()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.aY(B.ac,s,q,B.I)
return B.dL.v(0,B.j.ac(A.a2(r,s,q)))?new A.aY(B.b7,s,j.b,B.I):null},
eJ(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.dB()
p=m.b
if(p>=q)throw A.f(B.el)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.dA(s)
n=m.b
if(n===p)throw A.f(B.ek)
if(++m.d>2e6)throw A.f(B.dX)
B.a.p(l,o==null?new A.aY(B.b7,p,n,B.I):o)}},
dB(){var s,r,q,p,o=this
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
r=!A.yh(q[s])}else r=!1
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
if(p)return}throw A.f(B.bk)},
iq(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.dB()
q=n.b
if(q>=r)throw A.f(B.bj)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.dA(0)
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
return}throw A.f(B.bj)},
i5(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.rE.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.w)m=n.h(0,m.a)
A:{if(m==null){n=B.ap
break A}if(t.j.b(m)){s=[]
for(r=J.t(m),q=n.b,n=n.a;r.l();){p=r.gn()
if(p instanceof A.w){o=p.a
if(q.u(o)){o=q.h(0,o)
o.toString
o=new A.a5(n,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:151}
A.nY.prototype={
$1(a){return A.m(a)!==62},
$S:0}
A.nX.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.f(B.ef)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aQ,o)
s.push(B.b.ag(B.b.d8(r,B.aQ[o]),256))}this.b.p(0,s)
B.a.bL(n)},
$S:5}
A.rz.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.iC(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.f(B.c2)
s=n.b
if(s!=null&&A.iC(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.q(B.bH)
l=$.u6()
if(!l.b.test(q)||B.a8.ae(q).length>127)A.q(B.c_)}return n.d.eb(k,!0)},
$S:152}
A.lo.prototype={
jx(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.ig(),g=i.bd(h.h(0,"Root")),f=i.bd(h.h(0,"Info")),e=i.bd(h.h(0,"ID"))
if(g.length===0||e.length===0)A.ba()
s=t.S
r=A.x(s,s)
s=i.c
s.p(0,new Uint8Array(A.P(new A.ax("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.a_(q,q.r,q.e,A.h(q).i("a_<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.iB(p,g===A.N(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.a9(r,r.$ti.i("a9<1>")).gI(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.b8(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.bR(A.N(o),10,"0")+" 00000 n\r\n"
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
s.p(0,new Uint8Array(A.P(new A.ax(l.B(0)))))
return s.bi()},
ig(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.bK(l,k<100?0:k-100,m)
l=A.ad("startxref\\s+(\\d+)\\s+%%EOF\\s*$",!0,!1,!1).cL(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.ba()
n.f=A.br(s,m)
if(n.ak()!=="xref")A.ba()
for(r=n.ak(),l=n.d;r!=="trailer";r=n.ak()){q=A.br(r,m)
for(k=q+A.br(n.ak(),m),p=q;p<k;++p){o=A.br(n.ak(),m)
n.ak()
if(n.ak()==="n")l.m(0,p,o)}}return n.dj()},
iB(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bL(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.ak()!==s)A.ba()
if(e.ak()!=="0")A.ba()
if(e.ak()!=="obj")A.ba()
e.bc()
r=e.f
q=e.gdt()
p=q?e.dj():B.cC
if(!q)e.dN()
o=e.f
n=e.ak()==="stream"
m=e.bd(p.h(0,"Type"))
l=e.bd(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.bd(p.h(0,"EFF"))!==e.bd(p.h(0,"StmF")))A.vj()
return!1}k=new A.lr(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.P(new A.ax(s+" 0 obj\r\n"))))
e.ex(r,o)
d.p(0,new Uint8Array(A.P(new A.ax("\r\nendobj\r\n"))))
return!0}if(B.h.v(l,"/Crypt"))A.vj()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.ba()
h=A.a2(e.a,j,j+e.iv(i))
g=h.length
e.f=j+g
if(e.ak()!=="endstream")A.ba()
if(m==="/Metadata"&&l.length===0&&!B.e.gL(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fM(h)
h=f==null?h:f
B.a.p(d,new A.dD(i.a,i.b,new Uint8Array(A.P(new A.ax(""+h.length)))))
B.a.a8(d,new A.ls())
d=e.c
d.p(0,new Uint8Array(A.P(new A.ax(s+" 0 obj\r\n"))))
e.ex(r,o)
d.p(0,new Uint8Array(A.P(new A.ax("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.P(new A.ax("\r\nendstream\r\nendobj\r\n"))))
return!0},
ex(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.A)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.a2(p,o,m.a))
q.p(0,m.c)}q.p(0,A.a2(p,o,b))},
iv(a){var s,r,q,p,o=this,n=o.bd(t.m.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.br(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.br(r,null))
o.f=q==null?A.ba():q
if(0>=m)return A.a(n,0)
if(o.ak()!==r)A.ba()
if(o.ak()!=="0")A.ba()
if(o.ak()!=="obj")A.ba()
p=A.br(o.ak(),null)
o.f=s
return p},
bd(a){return a==null?"":A.bK(this.a,a.a,a.b)},
dj(){var s,r,q,p,o,n,m,l=this,k=A.x(t.N,t.m)
l.bc()
if(!l.gdt())A.ba()
l.f+=2
l.bc()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.ba()
o=B.h.aA(l.ak(),1)
l.bc()
n=l.f
l.dN()
k.m(0,o,new A.v(n,l.f))
l.bc()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.u("ByteRange")||B.dT.v(0,l.bd(k.h(0,"Type")))
else s=!1
if(s)B.a.cf(l.e,new A.lp(m))
return k},
dN(){var s,r,q,p,o,n,m,l,k,j=this
j.bc()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gdt()
else n=!0
if(n){m=o?j.i6():j.hX()
s=j.b
l=s==null?null:s.fM(m)
if(l!=null){s=j.f
q=o?A.yU(l):new Uint8Array(A.P(new A.ax(A.ha(l))))
B.a.p(j.e,new A.dD(r,s,q))}}else if(p===60)j.dj()
else if(p===91){++j.f
j.bc()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dN()
j.bc()}j.f=r+1}else{if(j.ak().length===0)A.ba()
if(p<48||p>57)return
k=j.f
if(j.ak()!=="0"||j.ak()!=="R")j.f=k}},
hX(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.br(A.bX(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.P(p))},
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
return new Uint8Array(A.P(l))},
hN(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.lq()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.bX(p)){case"n":s=10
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
o.bc()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.dS.v(0,p)))break
p=++o.f}return A.bK(r,s,o.f)},
bc(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gdt(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.lr.prototype={
$1(a){var s=this.b+2
return B.a.dY(this.a.e,0,new A.dD(s,s,new Uint8Array(A.P(new A.ax(a)))))},
$S:69}
A.ls.prototype={
$2(a,b){var s=t.kW
return B.b.ad(s.a(a).a,s.a(b).a)},
$S:154}
A.lp.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:155}
A.lq.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.hY.prototype={}
A.jJ.prototype={
$1(a){var s=this.b
B.e.bA(this.a.am(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.jI.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.xt(B.e.gH(new Uint8Array(A.P(this.c.am(a,q)))),0,B.b.a3(q,2))
r=B.t.bx(s,0)
return A.bK(s,0,r<0?s.length:r)},
$S:35}
A.fp.prototype={
j(a,b,c){var s,r,q,p,o
A.tH(c,t.n,"T","_call")
t.oT.a(b)
s=A.cW(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.A)(b),++p)r.push(b[p])
o=A.vA(s[a].apply(s,r))
return c.a(o==null?null:A.m(o))},
cB(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.f(B.ak)
return s},
am(a,b){return A.uC(t.eb.a(A.cW(this.a.memory).buffer),a,b)},
cU(a){var s,r=this,q=r.cB(512),p=r.am(q,4)
p.$flags&2&&A.k(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
eb(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cR(n)
n=new A.kv(o,m)
q=o.a
if(typeof n=="function")A.q(A.b2("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.zs,n)
p[$.iN()]=n
s=A.m(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.G(A.jK(o,A.b([1,s],t.t),new A.ku(o,a,r),t.S),0)?m.bi():null
return n}finally{q.removeFunction(s)}},
iL(a){return this.j("FPDF_CloseXObject",A.b([A.m(a)],t.a),t.n)},
jm(a,b,c){var s,r,q=this,p=new A.kt(q,b),o=q.a
if(typeof p=="function")A.q(A.b2("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.zt,p)
r[$.iN()]=p
s=A.m(o.addFunction(r,"iiiii"))
try{p=A.jK(q,A.b([c,s,0],t.t),new A.ks(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.kv.prototype={
$3(a,b,c){A.m(a)
this.b.p(0,new Uint8Array(A.P(this.a.am(A.m(b),A.m(c)))))
return 1},
$S:156}
A.ku.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.kt.prototype={
$4(a,b,c,d){var s
A.m(a)
A.m(b)
A.m(c)
A.m(d)
s=this.a
B.e.bA(s.am(c,d),0,s.am(this.b+b,d))
return 1},
$S:41}
A.ks.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.r9.prototype={
$1(a){return B.c.aD(A.a3(a),2)},
$S:20}
A.rb.prototype={
$1(a){return this.a.p(0,B.o.ae(a))},
$S:69}
A.ra.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:157}
A.rA.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.f(B.bJ)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.by(a.bT(!0))
return new A.v(r,s>=0?A.by(a.aw()):null)},
$S:158}
A.ps.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.a_(0,new A.pr(this.b,o,a),t.P)
return A.by(a.aw())},
$S:159}
A.pr.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aD(s,s.r,s.e,A.h(s).i("aD<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.cc(r,m.b,new A.pq(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.q(B.C)},
$S:4}
A.pq.prototype={
$1(a){return this.a.jm(this.b,a,this.c.b.length)},
$S:1}
A.pt.prototype={
$2(a,b){var s,r
A.m(a)
A.m(b)
s=this.a.bJ(b)
r=A.bG(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.bq(0,b,r,s)},
$S:160}
A.p7.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.al(s,24,new A.p8(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.al(s,8,new A.p9(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.f(A.M(c))
if(l!==1000003||e.b.v(0,k))return
b=J.u(o)
s=b.gk(o)===4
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
if(typeof g!=="number")return g.a2()
if(typeof j!=="number")return j.a2()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.a2()
if(typeof h!=="number")return h.a2()
b.m(0,k,new A.eg(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:63}
A.p8.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bw(f,a,4)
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
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.q(A.M(g))
if(typeof m!=="number")return m.a2()
if(typeof i!=="number")return A.C(i)
if(typeof p!=="number")return p.a2()
if(typeof k!=="number")return A.C(k)
if(typeof l!=="number")return A.C(l)
if(typeof j!=="number")return A.C(j)
if(typeof o!=="number")return o.a2()
if(typeof n!=="number")return n.a2()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:11}
A.p9.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.u8(B.e.gH(new Uint8Array(A.P(s.am(a,8)))))},
$S:161}
A.p6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.a_(k,new A.p5(o,n,m),l)},
$S:67}
A.p5.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:4}
A.nG.prototype={
$1(a){var s,r=this.b.h(0,A.ap(a))
if(r instanceof A.w)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:33}
A.lt.prototype={
du(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.w)r=this.a.h(0,r.a)
s=J.cZ(r)
if(!s.U(r,a))s=t.j.b(r)&&s.v(r,a)
else s=!0
return s},
fk(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bJ(a2),a4=t.N,a5=t.X,a6=A.x(a4,a5)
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
m=A.uz([a2],s)
a1.cK(a6,m)
l=m.W(0,B.ag)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.P(new A.ax("/P Do")))
s=A.x(s,t._)
g=new A.c6(s)
r=t.K
g.aZ(0,l,A.ah(["Type","/Catalog","Pages",new A.w(k)],a4,r))
g.aZ(0,k,A.ah(["Type","/Pages","Count","1","Kids",A.b([new A.w(j)],t.cH)],a4,r))
g.aZ(0,j,A.ah(["Type","/Page","Parent",new A.w(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.w(i),"Resources",A.ah(["XObject",A.ah(["P",new A.w(a2)],a4,t.a4)],a4,t.bS)],a4,r))
g.bq(0,i,A.ah(["Length",""+h.length],a4,a4),h)
for(r=A.aB(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.a2(n,c,b)],e))}}g.bq(0,a2,a6,a3)
return g.aV(A.ah(["Root",new A.w(l)],a4,a5))},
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
if(n!=null)k.m(0,o,n)}return new A.fG(k,c)}}
A.lu.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.w?this.a.h(0,s.a):s},
$S:162}
A.lv.prototype={
$1(a){var s=A.e8(A.N(this.a.$1(a)),null)
return s==null?0:s},
$S:163}
A.nA.prototype={
$1(a){return a.a_(0,new A.nz(this.a,this.b,this.c),t.C)},
$S:34}
A.nz.prototype={
$1(a){return A.vF(this.a,a,this.b,this.c)},
$S:24}
A.p3.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.a_(0,new A.p2(a,s.b,r,s.c,s.d),t.C)},
$S:34}
A.p2.prototype={
$1(a){var s=this
A.ww(s.a,a,s.b,B.aX)
return A.vF(s.c,a,s.d,s.e)},
$S:24}
A.nx.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.pi.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.jO.prototype={
fM(a){var s,r,q=a.length,p=16-B.b.ag(q,16),o=A.i2(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bA(r,0,o)
B.e.bA(r,16,a)
B.e.aC(r,q,s,p)
this.a.dV(r)
return r}}
A.jP.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a8.ae(a)
r=A.i2(8)
q=A.i2(8)
p=A.r(A.v2(s,r,b),t.S)
B.a.C(p,r)
B.a.C(p,q)
o=new Uint8Array(A.P(p))
p=A.rZ(A.v2(s,q,b))
return new A.v(o,A.v1(new A.er(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.as)},
$S:164}
A.jQ.prototype={
$2(a,b){return A.m(a)+A.m(b)},
$S:10}
A.w.prototype={}
A.aZ.prototype={
hc(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.j.ac(A.a2(j,i<64?0:i-64,k)),g=A.br(B.a.gJ(B.h.ec(B.h.cg(B.h.aA(h,B.h.jk(h,"startxref")+9)),A.ad("\\s",!0,!1,!1))),k),f=new A.a5(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.br(s,k)
q=A.br(f.t(),k)
for(p=0;p<q;++p){o=A.br(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.V()))
l.d!==$&&A.dN()
l.d=i
i=A.h(j).i("aH<1,2>")
n=A.r(new A.aH(j,i),i.i("d.E"))
B.a.a8(n,new A.jS())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.eX(b).V():null},
j0(a){return a instanceof A.w?this.h(0,a.a):a},
bJ(a){var s,r,q=this.eX(a)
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
l=new A.a5(o,l)
l.t()
l.t()
l.t()
k=l.V()}else k=null
if(q.b(k)&&B.a.v(B.cy,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.C(s,m.gaP())
else if(r.b(m))B.a.C(s,m)}},
eX(a){var s=this.b.h(0,a)
s.toString
s=new A.a5(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.jS.prototype={
$2(a,b){var s=t.p6
return B.b.ad(s.a(a).b,s.a(b).b)},
$S:165}
A.c6.prototype={
bq(a,b,c,d){var s=t.h,r=A.b([B.o.ae(""+b+" 0 obj\r\n"),B.o.ae(A.cv(c))],s)
if(d!=null)B.a.C(r,A.b([B.o.ae("stream\r\n"),d,B.o.ae("\r\nendstream")],s))
r.push(B.o.ae("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
aZ(a,b,c){return this.bq(0,b,c,null)},
fi(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.a_(s,s.r,s.e,A.h(s).i("a_<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.u(m))this.aZ(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.a2(q,l,k)],n))}}},
aV(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cR(A.b([],t.h))
s.p(0,B.o.ae("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.h(r).i("a9<1>")
p=A.r(new A.a9(r,q),q.i("d.E"))
B.a.aX(p)
o=new A.b8("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.bR(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.aa(q,s.giE(s))}j=s.gk(0)
r=A.bG(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gI(p)+1))
r="trailer\r\n"+A.cv(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.o.ae(o.B(0)))
return s.bi()}}
A.rc.prototype={
$1(a){return A.tW(a,this.a)},
$S:66}
A.rd.prototype={
$1(a){return A.tW(a,this.a)},
$S:66}
A.rs.prototype={
$2(a,b){return new A.a4(A.ap(a),A.iM(b,this.a),t.eB)},
$S:167}
A.a5.prototype={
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
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.yW(o)}else o=!1
if(!o)break;++r
n.b=r}return B.j.ac(A.a2(q,s,r))},
V(){var s,r,q,p,o,n,m,l,k=this,j=A.bX(k.cv()),i="<"===j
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
r=B.e.bO(s,62,o)+1
k.b=r
return B.j.ac(A.a2(s,o,r))}if("("===j)return k.iu()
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
return B.j.ac(A.a2(o,p,s))}}
A.ib.prototype={
geK(){var s,r=this,q=r.c
if(q===$){s=A.iK(r.a,B.ar)
r.c!==$&&A.au()
r.c=s
q=s}return q},
gdv(){var s,r=this,q=r.d
if(q===$){s=r.geK()
if(s==null)s=B.a4
r.d!==$&&A.au()
q=r.d=s}return q},
gix(){var s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i===$){s=A.b([],t.js)
for(r=j.gdv(),q=r.length,p=t.D,o=t.df,n=t.fC,m=0;m<r.length;r.length===q||(0,A.A)(r),++m){l=A.b([r[m]],p)
k=new A.dH(A.b([],o),A.b([],n))
k.d9(l)
s.push(k)}j.f!==$&&A.au()
j.f=s
i=s}return i},
geo(){var s,r,q,p,o,n=this,m=n.r
if(m===$){s=A.x(t.S,t.B)
for(r=n.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.A)(r),++p){o=r[p]
s.m(0,o.a,o)}n.r!==$&&A.au()
n.r=s
m=s}return m},
eG(a){var s=this.x,r=s.h(0,a)
if(r==null){r=this.eU(a,this.b)
s.m(0,a,r)
s=r}else s=r
return s},
eU(a,b){var s,r,q,p
t.eN.a(b)
this.c6(b.length*(J.a8(a.w)+5))
s=A.b([],t.oO)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.A)(b),++q){p=b[q]
if(p.j9(a))s.push(p)}return s},
c6(a){if((this.y+=a)>1e9)throw A.f(B.aF)},
fG(a){var s=!1
if(this.a.length!==0)if(J.hh(a.a)){s=this.fB(a)
s=s==null?null:s.a!==0
s=s!==!1}return s},
j8(a){return B.a.O(this.a,new A.kr(t.H.a(a)))},
fB(a){var s,r
try{s=this.geK()==null?null:this.hA(a)
return s}catch(r){if(A.aC(r) instanceof A.iw)return null
else throw r}},
hA(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.w
if(a6===$){s=A.vd(a5.a)
a5.w!==$&&A.au()
a5.w=s
a6=s}r=a7.a
a5.c6(a6*A.vd(r))
q=A.vn(a7)
p=new A.ko(a5,q)
o=A.b([],t.v)
for(n=a5.a,m=n.length,l=t.oO,k=0;k<n.length;n.length===m||(0,A.A)(n),++k){j=n[k]
if(a5.eU(j,A.b([q],l)).length!==0&&!p.$1(j))o.push(j)}m=t.S
l=A.a0(m)
for(i=o.length,k=0;k<o.length;o.length===i||(0,A.A)(o),++k)l.p(0,o[k].a)
i=q.gfY()
o=A.iK(o,B.ar)
o=[i,A.vw(o==null?B.a4:o)]
i=o.length
h=t.ft
g=a5.gis()
f=t.df
e=t.fC
k=0
for(;k<i;++k){d=o[k]
c=d.a
c===$&&A.i()
if(c.length===0)continue
a6=a5.e
if(a6===$){b=a5.gdv()
s=new A.dH(A.b([],f),A.b([],e))
s.d9(b)
a5.e!==$&&A.au()
a5.e=s
a6=s}b=a6.dX(c,g)
a=b.$ti
b=new A.cr(b.a(),a.i("cr<1>"))
a=a.c
while(b.l()){a0=b.b
if(a0==null)a0=a.a(a0)
if(!a5.em(a0,c))l.C(0,a0)}for(b=A.a1(a5.gix(),0,h),a=J.t(b.a),a0=b.b,b=new A.z(a,a0,A.h(b).i("z<1>"));b.l();){a1=b.c
a1=a1>=0?new A.v(a0+a1,a.gn()):A.q(A.L())
a2=a1.a
a1=a1.b.a
a1===$&&A.i()
if(a1.length*2<c.length||!d.dX(a1,g).gq(0).l())continue
a3=A.a0(m)
a4=a5.gdv()
if(!(a2>=0&&a2<a4.length))return A.a(a4,a2)
a4=J.t(a4[a2].a)
while(a4.l())a3.p(0,a4.gn().a)
if(!a5.em(a3,a1))l.C(0,a3)}}r=A.r(r,t.B)
for(o=A.aB(l,l.r,l.$ti.c),m=o.$ti.c;o.l();){i=o.d
if(i==null)i=m.a(i)
i=a5.geo().h(0,i)
i.toString
r.push(i)}for(o=n.length,k=0;k<n.length;n.length===o||(0,A.A)(n),++k){j=n[k]
if(J.hh(j.w)||l.v(0,j.a))continue
if((a5.y+=r.length)>1e9)A.q(B.aF)
if(B.a.O(r,new A.kn(j))&&!p.$1(j))l.p(0,j.a)}return l},
em(a,b){var s,r,q,p,o=this,n={}
t.nO.a(a)
s=n.a=null
r=A.b([],t.nw)
for(q=a.gq(a);q.l();){p=q.gn()
p=o.geo().h(0,p)
p.toString
r.push(o.eG(p))}q=r.length>=1
if(q){s=r[0]
n.a=B.a.cn(r,1)}if(!q)throw A.f(A.M("Pattern matching error"))
o.c6(s.length*B.a.bG(n.a,1,new A.kl(),t.S))
return B.a.O(s,new A.km(n,o,b))}}
A.kq.prototype={
$2(a,b){return A.m(a)+J.a8(t.B.a(b).w)},
$S:37}
A.kr.prototype={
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
A.ko.prototype={
$1(a){return B.a.O(this.a.eG(a),new A.kp(a,this.b))},
$S:8}
A.kp.prototype={
$1(a){var s=this.a
return t.lD.a(a).de(s)<this.b.de(s)},
$S:64}
A.kn.prototype={
$1(a){return A.yB(this.a.r,t.B.a(a).r)},
$S:8}
A.kl.prototype={
$2(a,b){return A.m(a)+J.a8(t.eN.a(b))},
$S:169}
A.km.prototype={
$1(a){var s,r
t.lD.a(a)
if(!B.a.a5(this.a.a,new A.kk(a)))return!1
s=a.gfY().a
s===$&&A.i()
r=this.c
this.b.c6(s.length*r.length)
return B.h.v(s,r)},
$S:64}
A.kk.prototype={
$1(a){return J.rU(t.eN.a(a),this.a)},
$S:170}
A.iw.prototype={}
A.bp.prototype={
hg(a){var s,r,q=this
for(s=J.t(q.a.a);s.l();){r=q.eW(s.gn())
q.c=Math.min(q.c,r.a)
q.d=Math.max(q.d,r.b)}},
gfY(){var s,r=this,q=r.e
if(q===$){s=A.vw(A.b([r.a],t.D))
r.e!==$&&A.au()
r.e=s
q=s}return q},
ghC(){var s,r=this,q=r.f
if(q===$){s=J.rV(r.a.a,0,new A.m1(r),t.S)
r.f!==$&&A.au()
r.f=s
q=s}return q},
eW(a){var s,r=this.b,q=A.iL(a.r,r.gc8())
if(q==null){q=a.b
s=a.c
s=new A.v(r.bf(q,s),r.bf(q,s))
r=s}else r=q
return r},
de(a){var s=this.b
return Math.abs(s.fh(a.b,a.c)-s.gan())},
j9(a){var s,r,q,p,o,n=this,m=a.f,l=n.b,k=l.f,j=Math.max(m,k),i=Math.min(m,k)
if(j>i*2.5||n.de(a)>i*0.5)return!1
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
if(o>=(m-k)*0.5)m=J.hg(a.w)||n.ey(a,!0)*2>=n.ghC()
else m=!1
return m},
ey(a,b){return J.rY(a.w,new A.m0(this,b)).gk(0)},
hD(a){return this.ey(a,!1)}}
A.m2.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a8(b.w)>J.a8(a.w)?b:a},
$S:45}
A.m1.prototype={
$2(a,b){return A.m(a)+this.a.hD(t.B.a(b))},
$S:37}
A.m0.prototype={
$1(a){var s,r,q
t.T.a(a)
s=a.a
if(s!==0&&!A.vW(A.bX(s)))return!1
s=this.a
r=s.b
q=r.bf(a.c,a.d)
if(this.b)s=q>s.c-r.f*0.3&&q<s.d
else s=!0
return s},
$S:6}
A.dH.prototype={
d9(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.b8("")
for(s=a2.length,r=a0.c,q=a0.b,p=!1,o=0;o<a2.length;a2.length===s||(0,A.A)(a2),++o)for(n=A.wB(a2[o]),m=n.$ti,n=new A.as(n,n.gk(0),m.i("as<Z.E>")),m=m.i("Z.E"),l=!0;n.l();l=f){k=n.d
k=(k==null?m.a(k):k).a
j=k[3]
i=k[2]
h=k[1]
l=l||i
k=B.h.cg(j)
g=A.bd(k.toLowerCase(),"\u201c","\u201d")
k=g.length
f=k===0
if(f)continue
e=A.vW(g)
for(d=!l,c=!p,b=0;b<k;++b){if(b===0)a=!d||!e||c
else a=!1
B.a.p(q,a)
B.a.p(r,h)}a1.a+=g
p=e}B.a.p(q,!0)
s=a1.B(0)
a0.a!==$&&A.dN()
a0.a=s},
dX(a,b){return new A.c0(this.iY(a,t.lt.a(b)),t.c1)},
iY(a,b){var s=this
return function(){var r=a,q=b
var p=0,o=2,n=[],m,l,k,j,i,h,g,f,e,d,c
return function $async$dX(a0,a1,a2){if(a1===1){n.push(a2)
p=o}for(;;)A:switch(p){case 0:c=r.length
if(c===0){p=1
break}m=s.a
m===$&&A.i()
q.$1(m.length*c)
l=B.h.bx(m,r),k=t.S,j=s.c,i=t.t,h=c<4,g=s.b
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
return a0.b=A.f0(e,k),1
case 6:case 4:l=B.h.bO(m,r,l+1)
p=3
break
case 5:case 1:return 0
case 2:return a0.c=n.at(-1),3}}}},
eI(a,b){var s,r,q,p
t.lt.a(b)
if(a!==0){s=this.a
s===$&&A.i()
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
return!J.bs(p,J.xv(s[q]))}}
A.r4.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.wm(A.cW(a).data)
k.toString
s=t.d2.a(k)
r=J.Y(s,"id")
try{k=J.Y(s,"method")
k.toString
A.ap(k)
m=J.Y(s,"request")
m.toString
q=A.C7(this.a,k,t.f.a(m))
p=J.Y(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.cW(p.buffer)],k):A.b([],k)
v.G.postMessage(A.tS(A.ah(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aC(l)
v.G.postMessage(A.tS(A.ah(["id",r,"crash",A.N(n)],t.N,t.X)),A.b([],t.kG))}},
$S:171}
A.b9.prototype={}
A.kw.prototype={
$1(a){a.toString
return A.ao(a)},
$S:172}
A.rM.prototype={
$1(a){return B.c.aD(A.a3(a),6)},
$S:20}
A.rK.prototype={
$1(a){return A.cV(a)?1:0},
$S:173}
A.rL.prototype={
$1(a){return B.c.aD(A.a3(a),4)},
$S:20}
A.nb.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.ad(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:174}
A.nc.prototype={
$1(a){return A.m(a)>65535},
$S:0}
A.nV.prototype={
$1(a){return B.c.aD(a/this.a.d*1000,1)},
$S:20}
A.nT.prototype={
$1(a){return t.iH.a(a).c},
$S:175}
A.nU.prototype={
$2(a,b){return B.h.bR(B.b.fU(a,16),b,"0").toUpperCase()},
$S:176}
A.rO.prototype={
$1(a){var s
A.m(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.nM.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.I
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.A)(m),++q){p=m[q]
if(p.a===B.ac){o=A.ff(B.j.ac(A.a2(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:177}
A.nL.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fP(s)}return s},
$S:178}
A.nI.prototype={
$1(a){A.a3(a)
return a>=32&&a<=65535},
$S:9}
A.nJ.prototype={
$1(a){A.a3(a)
return a>-2&&a<2},
$S:9}
A.nN.prototype={
$1(a){return B.c.jw(a*1000)/1000},
$S:14}
A.nK.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
t.H.a(a)
s=J.u(a)
r=s.gk(a)===4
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
if(typeof p!=="number")return A.C(p)
if(typeof n!=="number")return n.N()
if(1>=r)return A.a(s,1)
l=s[1]
if(typeof o!=="number")return A.C(o)
if(typeof q!=="number")return q.N()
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
if(!(j>=0&&j<3))return A.a(B.at,j)
j=B.at[j]
if(1>=r)return A.a(m,1)
i=m[1]
if(2>=r)return A.a(m,2)
h=m[2]
if(3>=r)return A.a(m,3)
g=m[3]
if(4>=r)return A.a(m,4)
return new A.b9(f.a,s,q+f.c*o,k,l,j,i===1,h===1,g===1,m[4]===1,B.cu)},
$S:179};(function aliases(){var s=J.cJ.prototype
s.h8=s.B
s=A.F.prototype
s.ee=s.ai
s=A.d.prototype
s.ed=s.bl
s.d7=s.jA})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"A5","y0",55)
r(J.y.prototype,"gaU","v",3)
r(A.cR.prototype,"giE","p",29)
r(A.cl.prototype,"gaU","v",3)
q(A.bS.prototype,"gbs","u",3)
p(A,"Ap","yj",22)
o(A,"Aq","AA",50)
q(A.ay.prototype,"gbs","u",3)
q(A.bU.prototype,"gbs","u",3)
r(A.aT.prototype,"gaU","v",3)
r(A.bj.prototype,"gaU","v",3)
q(A.bv.prototype,"gbs","u",3)
o(A,"Bk","yE",28)
o(A,"Bl","yF",28)
o(A,"Bm","yG",28)
p(A,"wi","B3",5)
s(A,"Bp","y5",55)
q(A.ee.prototype,"gbs","u",3)
r(A.bA.prototype,"gaU","v",3)
r(A.F.prototype,"gaU","v",3)
q(A.S.prototype,"gbs","u",3)
o(A,"wj","yr",182)
o(A,"wk","yH",1)
r(A.d.prototype,"gaU","v",3)
n(A,"BX",2,null,["$1$2","$2"],["wF",function(a,b){return A.wF(a,b,t.q)}],54,0)
n(A,"wD",2,null,["$1$2","$2"],["wE",function(a,b){return A.wE(a,b,t.q)}],54,0)
o(A,"Bq","vO",15)
p(A,"BU","qD",5)
q(A.W.prototype,"giJ","c9",2)
o(A,"wJ","tv",3)
m(A.bI.prototype,"gjr",0,4,null,["$4"],["by"],90,0,0)
o(A,"BY","v7",6)
o(A,"wL","nZ",0)
o(A,"BZ","vP",0)
o(A,"wM","o_",0)
o(A,"C_","vS",0)
o(A,"C0","tY",1)
s(A,"wK","zq",40)
l(A.R.prototype,"gc8","bf",107)
q(A.fW.prototype,"gjv","e6",118)
q(A.hX.prototype,"gfE","cN",48)
q(A.fp.prototype,"giK","iL",2)
o(A,"wO","tz",136)
o(A,"C8","cv",123)
q(A.aZ.prototype,"gj_","j0",21)
q(A.ib.prototype,"gis","c6",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.t5,J.hL,A.fi,J.d4,A.dx,A.cR,A.d,A.ev,A.b3,A.S,A.ag,A.F,A.jU,A.as,A.dc,A.bM,A.eP,A.fn,A.dw,A.fk,A.eM,A.z,A.aj,A.bL,A.a6,A.dU,A.cm,A.ce,A.kg,A.jA,A.eO,A.fZ,A.jt,A.a_,A.aD,A.f_,A.da,A.fx,A.eb,A.fm,A.iu,A.kW,A.iA,A.bJ,A.ij,A.ix,A.m4,A.ie,A.cr,A.bt,A.ih,A.dy,A.aL,A.ig,A.is,A.kB,A.fu,A.ik,A.cn,A.fw,A.az,A.hl,A.ew,A.jd,A.m7,A.bg,A.cB,A.kY,A.hW,A.fl,A.kZ,A.c7,A.a4,A.aA,A.iv,A.jY,A.fh,A.b8,A.jz,A.lj,A.ht,A.je,A.ky,A.kA,A.j6,A.bz,A.li,A.m3,A.jg,A.kx,A.de,A.kX,A.hJ,A.bh,A.eK,A.ac,A.c9,A.hv,A.cD,A.dY,A.j7,A.lh,A.jf,A.jE,A.er,A.ho,A.cS,A.bN,A.e4,A.lZ,A.eQ,A.bZ,A.h3,A.aM,A.hw,A.O,A.bn,A.W,A.b4,A.fd,A.ln,A.bI,A.js,A.av,A.R,A.b6,A.fW,A.co,A.lW,A.l9,A.af,A.fj,A.jy,A.df,A.jG,A.lw,A.an,A.aY,A.bk,A.hX,A.lo,A.hY,A.lt,A.jO,A.w,A.aZ,A.c6,A.a5,A.ib,A.iw,A.bp,A.dH,A.b9])
q(J.hL,[J.hN,J.eX,J.eZ,J.e_,J.e0,J.d9,J.cH])
q(J.eZ,[J.cJ,J.y,A.cK,A.f7])
q(J.cJ,[J.i_,J.ck,J.cb])
r(J.hM,A.fi)
r(J.jo,J.y)
q(J.d9,[J.dZ,J.eY])
q(A.d,[A.cl,A.I,A.bH,A.U,A.bi,A.du,A.dv,A.cf,A.d8,A.dA,A.id,A.it,A.c0,A.cP,A.ex,A.ey,A.ez,A.eA,A.eB,A.eC,A.eD,A.eE,A.eF,A.eG,A.eH,A.eI,A.eJ,A.eR,A.aW,A.dg,A.dh,A.di,A.dj,A.dk,A.dl,A.dm,A.dn,A.dp,A.dq,A.dr,A.ds,A.e7])
q(A.cl,[A.d5,A.h4])
r(A.fs,A.d5)
r(A.fr,A.h4)
q(A.b3,[A.hn,A.iY,A.hK,A.hm,A.i8,A.qJ,A.qL,A.kS,A.kR,A.mK,A.l7,A.lg,A.jv,A.r1,A.re,A.rf,A.q2,A.kz,A.iV,A.iS,A.j0,A.j1,A.rh,A.rg,A.pN,A.pO,A.kE,A.kQ,A.kK,A.kJ,A.kG,A.kI,A.kF,A.kM,A.kN,A.kL,A.kO,A.oI,A.mT,A.mO,A.mU,A.oS,A.oU,A.mw,A.my,A.mz,A.mA,A.mC,A.nD,A.nF,A.nE,A.o1,A.m_,A.nk,A.nn,A.nt,A.no,A.np,A.nq,A.ns,A.nm,A.nj,A.pB,A.pC,A.pA,A.px,A.pw,A.pz,A.pF,A.pE,A.o3,A.oW,A.oV,A.ny,A.nQ,A.nP,A.oP,A.oN,A.oM,A.oC,A.nH,A.jV,A.jW,A.jX,A.mk,A.mf,A.mh,A.mg,A.mj,A.me,A.m9,A.ma,A.mc,A.md,A.mb,A.pD,A.rm,A.rk,A.rj,A.rl,A.ri,A.qf,A.qi,A.qj,A.qo,A.qq,A.qp,A.qn,A.qk,A.qg,A.ll,A.lm,A.mN,A.mM,A.mv,A.nv,A.nu,A.oY,A.rG,A.rI,A.rH,A.of,A.jB,A.jD,A.jC,A.rn,A.qP,A.qQ,A.jL,A.qN,A.qO,A.r8,A.r7,A.or,A.qM,A.pK,A.qI,A.qz,A.qA,A.qv,A.qw,A.qu,A.qx,A.qy,A.qs,A.qt,A.pY,A.pZ,A.pW,A.pX,A.pV,A.qc,A.rx,A.q4,A.qS,A.q6,A.q5,A.q7,A.q1,A.q_,A.qe,A.qd,A.mP,A.mV,A.mQ,A.mR,A.ot,A.om,A.on,A.oo,A.mu,A.mt,A.pH,A.pG,A.ok,A.oj,A.oh,A.oi,A.na,A.n8,A.n7,A.qb,A.q9,A.qa,A.q8,A.pL,A.r6,A.qC,A.pv,A.pu,A.nf,A.ni,A.ng,A.nh,A.qT,A.o2,A.rr,A.rq,A.ro,A.p_,A.p0,A.oZ,A.p1,A.nR,A.ou,A.ov,A.ow,A.ox,A.ne,A.nS,A.ol,A.og,A.rt,A.pn,A.pj,A.po,A.pk,A.qG,A.k8,A.ka,A.kf,A.kb,A.kc,A.kd,A.ke,A.k_,A.k3,A.k4,A.k5,A.k6,A.r0,A.qY,A.lE,A.lF,A.lG,A.lQ,A.lR,A.lS,A.lN,A.lO,A.lP,A.lB,A.lD,A.lC,A.lK,A.lL,A.lM,A.lT,A.lU,A.lV,A.od,A.oe,A.pf,A.pd,A.pe,A.ph,A.lY,A.la,A.lb,A.le,A.rC,A.rD,A.rB,A.pa,A.pc,A.r2,A.oK,A.oL,A.o0,A.op,A.o4,A.o5,A.o7,A.o8,A.o9,A.ob,A.jT,A.pT,A.pP,A.pS,A.oF,A.oG,A.oD,A.oE,A.n5,A.n6,A.n_,A.mZ,A.n0,A.mY,A.n1,A.n2,A.mX,A.n4,A.mW,A.nw,A.oy,A.oz,A.oA,A.mD,A.mG,A.mH,A.mI,A.mJ,A.rw,A.ru,A.rv,A.ly,A.rE,A.nY,A.rz,A.lr,A.lp,A.lq,A.jJ,A.jI,A.kv,A.ku,A.kt,A.ks,A.r9,A.rb,A.ra,A.rA,A.ps,A.pr,A.pq,A.p8,A.p9,A.p6,A.p5,A.nG,A.lu,A.lv,A.nA,A.nz,A.p3,A.p2,A.nx,A.pi,A.jP,A.rc,A.rd,A.kr,A.ko,A.kp,A.kn,A.km,A.kk,A.m0,A.r4,A.kw,A.rM,A.rK,A.rL,A.nc,A.nV,A.nT,A.rO,A.nM,A.nL,A.nI,A.nJ,A.nN,A.nK])
q(A.hn,[A.kV,A.iZ,A.j4,A.jq,A.qK,A.mL,A.pJ,A.l8,A.lf,A.ju,A.jw,A.j3,A.j2,A.pM,A.kP,A.kH,A.oT,A.mB,A.nB,A.nC,A.oH,A.nr,A.ml,A.mn,A.mm,A.mo,A.mi,A.ql,A.qm,A.qh,A.ms,A.rF,A.rJ,A.q0,A.pI,A.n9,A.ry,A.rp,A.oR,A.oQ,A.k7,A.k1,A.k2,A.qV,A.qW,A.qX,A.qU,A.qZ,A.r_,A.lH,A.lI,A.lJ,A.pg,A.lX,A.lc,A.ld,A.pb,A.oJ,A.o6,A.oa,A.pQ,A.pR,A.n3,A.lz,A.ls,A.pt,A.p7,A.jQ,A.jS,A.rs,A.kq,A.kl,A.m2,A.m1,A.nb,A.nU])
r(A.c2,A.fr)
q(A.S,[A.bS,A.bv,A.ee])
q(A.ag,[A.cI,A.ci,A.hP,A.ia,A.i3,A.ii,A.hj,A.bF,A.fo,A.i9,A.dt,A.hp])
r(A.ea,A.F)
r(A.ax,A.ea)
q(A.I,[A.Z,A.c5,A.a9,A.aI,A.aH,A.dz,A.fv])
q(A.Z,[A.cg,A.V,A.b5,A.ft])
r(A.c4,A.bH)
r(A.eL,A.du)
r(A.dX,A.cf)
r(A.dW,A.d8)
q(A.a6,[A.b_,A.b0,A.bb])
q(A.b_,[A.v,A.fC,A.fD,A.cT,A.cp,A.fE,A.fF,A.fG,A.dC,A.eg,A.fH])
q(A.b0,[A.dD,A.fI,A.dE,A.eh,A.fJ,A.cq,A.dF,A.dG,A.fK,A.fL,A.fM])
q(A.bb,[A.fN,A.fO,A.fP,A.fQ,A.fR,A.fS,A.fT,A.fU,A.fV])
q(A.dU,[A.ay,A.bU])
q(A.ce,[A.dV,A.fX])
q(A.dV,[A.aT,A.bj])
r(A.ca,A.hK)
q(A.hm,[A.jM,A.kT,A.kU,A.m5,A.l_,A.l3,A.l2,A.l1,A.l0,A.l6,A.l5,A.l4,A.kD,A.kC,A.oX,A.hr,A.mq,A.iU,A.mx,A.nl,A.py,A.oO,A.qr,A.mS,A.pl,A.pm,A.pp,A.k9,A.k0,A.lx,A.nX])
r(A.fc,A.ci)
q(A.i8,[A.i7,A.dS])
r(A.db,A.bv)
r(A.e2,A.cK)
q(A.f7,[A.f1,A.aO])
q(A.aO,[A.fy,A.fA])
r(A.fz,A.fy)
r(A.cL,A.fz)
r(A.fB,A.fA)
r(A.bm,A.fB)
q(A.cL,[A.f2,A.f3])
q(A.bm,[A.f4,A.f5,A.f6,A.f8,A.f9,A.fa,A.dd])
r(A.ei,A.ii)
r(A.fq,A.ih)
r(A.ef,A.ee)
r(A.bA,A.fX)
q(A.az,[A.iz,A.iy,A.hy,A.ic,A.d7])
r(A.hs,A.ew)
r(A.hQ,A.hs)
r(A.hS,A.iz)
r(A.hR,A.iy)
q(A.bF,[A.cd,A.hG])
r(A.mp,A.ky)
r(A.mr,A.kA)
q(A.kY,[A.ec,A.eu,A.bT,A.aV,A.cF,A.hO,A.jc,A.T,A.fY,A.cM])
q(A.de,[A.hT,A.cN])
r(A.dQ,A.c7)
q(A.dQ,[A.hi,A.es])
r(A.hI,A.hJ)
r(A.hx,A.hl)
q(A.d7,[A.il,A.ip,A.iq])
q(A.hx,[A.io,A.ir])
r(A.im,A.io)
q(A.ir,[A.i4,A.i5])
r(A.hq,A.eJ)
r(A.hu,A.c9)
r(A.cE,A.dY)
r(A.jp,A.j7)
q(A.aW,[A.hz,A.hA,A.hB,A.hC,A.hD,A.hE,A.eS,A.eT,A.eU,A.hF,A.eV,A.eW])
r(A.c_,A.an)
r(A.fp,A.hY)
s(A.ea,A.bL)
s(A.h4,A.F)
s(A.fy,A.F)
s(A.fz,A.aj)
s(A.fA,A.F)
s(A.fB,A.aj)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",e:"double",D:"num",n:"String",l:"bool",aA:"Null",j:"List",p:"Object",B:"Map",ak:"JSObject"},mangledNames:{},types:["l(c)","c(c)","~(c)","l(p?)","aA(c)","~()","l(av)","e(j<e>)","l(R)","l(e)","c(c,c)","j<e>(c)","l(af)","X(W)","e(e)","l(j<e>)","c(R,R)","l(+end,isNumber,next,room,start,word(e,l,e,e,e,e))","~(bN)","l(+box,points(j<e>,j<p?>?))","n(e)","p?(p?)","c()","bI(c)","b4(c)","X()","e(R)","~(@)","~(~())","~(j<c>)","j<c>(W)","~(h3)","c(e)","l(n)","b4(W)","n(c)","l()","c(c,R)","~(W)","B<c,aM>(W)","c(af,af)","c(c,c,c,c)","c?(c)","aA()","e(e?,e)","R(R,R)","j<B<n,p?>>(W)","c(W)","l(aY)","B<n,p?>(B<n,p?>,B<n,p?>,B<n,p?>)","n(bW)","e(+isRightToLeft,left,right,text(l,e,e,n))","aA(@)","c(+end,isNumber,next,room,start,word(e,l,e,e,e,e),+end,isNumber,next,room,start,word(e,l,e,e,e,e))","0^(0^,0^)<D>","c(@,@)","j<av>(R)","0&()","~(p?,p?)","e(c)","l(co)","~(c,bN)","B<n,p?>(n)","~(c,j<e>)","l(bp)","X(c)","l(@)","aA(W)","B<n,p?>(W)","~(n)","j<p?>(p?,d<c>)","p?(p?,B<n,p?>)","j<+(b4,j<e>)>(c)","j<B<n,p?>>(c)","l(+(c,c))","~(c,j<bZ>)","+(aZ,l)(W)","j<+bounds,type(j<e>?,c)>(c)","~(c,aM)","@(@,n)","n(+dictionary,names,shapes(B<n,p?>,X,j<n>))","fj()","bk(c)","l(bk)","n?(bk)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","cS(c)","j<+bytes,filter,number(X,p,c)>(W)","@(@)","~(c,cS)","j<e>(e,e,e,e)","aA(@,cQ)","B<c,aM>(X,d<c>)","~(c,@)","~(c,j<av>)","B<n,p?>(c)","e(e,B<n,p?>)","~(e,e,e,e{isLine!l})","aA(p,cQ)","+(X,B<c,aM>)(W)","l(aJ<n>)","l(n,p?)","p?(c)","0^(B<c,0^>,p?,0^())<p?>","+borrows,here(l,B<n,c>)(B<n,p?>)","B<n,c>()","aJ<n>()","e(e,e)","+end,gaps,origin,start(e,j<e>,e,e)?()","c(+(e,e),+(e,e))","e(av)","a4<+(c,+family,isBold,isItalic(n,l,l)),c>(a4<+(c,+family,isBold,isItalic(n,l,l)),c>,a4<+(c,+family,isBold,isItalic(n,l,l)),c>)","~(c,j<+bounds,type(j<e>?,c)>)","+(X,B<c,aM>)({onTop!aJ<c>})","c(R)","l(j<R>)","B<c,aM>(W,d<c>)","c(b6,b6)","d<e>(R)","0^(0^(W))<p?>","X(n)","l(B<p?,p?>)","l(l(c))","n(p?)","j<e>(d<e>)","c(j<e>,e)","c(+at,bottom,isLine,top(e,e,l,e),+at,bottom,isLine,top(e,e,l,e))","l(+at,bottom,isLine,top(e,e,l,e))","@(n)","c(+end,first,pieces,start(e,R,j<R>,e),+end,first,pieces,start(e,R,j<R>,e))","e(e,j<R>)","l(+end,first,pieces,start(e,R,j<R>,e))","~(n,n)","c(+(c,af),+(c,af))","+box,ids,isAfterGap,text(j<e>,j<c>,l,n)(af)","e(af)","d<B<n,p?>>(p?)","l(af,af)","l(c,j<+box,points(j<e>,j<p?>?)>)","~(c,j<+box,points(j<e>,j<p?>?)>)","~(~(c,bN))","j<e>?(p?)","j<e>(j<e>)","l(+box,points(j<e>,j<@>))","c(b9,b9)","l(b6)","e?(c)","bZ(p?)","l(a4<c,c>)","bI?(c)","e(e,aY)","j<p?>(n)","X?(W)","aA(~())","c(+(c,c,X),+(c,c,X))","l(+(c,c,X))","c(c,c,c)","~(n[X?])","+(aZ,aZ?)(W)","aZ(W)","~(c,c)","e9(c)","p?(n)","c(n)","+(X,X)(n[j<c>])","c(a4<c,c>,a4<c,c>)","0^(W,j<c>,0^(W))<p?>","a4<n,p?>(@,@)","~(d<c>)","c(c,j<bp>)","l(j<bp>)","~(ak)","e(p?)","c(l)","c(+(c,+isRightToLeft,left,right,text(l,e,e,n)),+(c,+isRightToLeft,left,right,text(l,e,e,n)))","e(+start,unicode,width(e,c,e))","n(c,c)","j<e>(n)","e(n)","b9(j<e>)","~(d<c>,~(j<c>))","~(j<c>{isTidy:l})","n(n)","l(de)","aJ<c>(c)","j<b6>(l(R))"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fC&&a.b(c.a)&&b.b(c.b),"2;borrows,here":(a,b)=>c=>c instanceof A.fD&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.cT&&a.b(c.a)&&b.b(c.b),"2;box,points":(a,b)=>c=>c instanceof A.cp&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.fE&&a.b(c.a)&&b.b(c.b),"2;bytes,number":(a,b)=>c=>c instanceof A.fF&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fG&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dC&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.eg&&a.b(c.a)&&b.b(c.b),"2;isAfterGap,places":(a,b)=>c=>c instanceof A.fH&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.dD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fI&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dE&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.eh&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.fJ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.cq&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dG&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;isKnown,isRightToLeft,places":(a,b,c)=>d=>d instanceof A.fK&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.fL&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.fM&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;at,bottom,isLine,top":a=>b=>b instanceof A.fN&&A.d_(a,b.a),"4;box,ids,isAfterGap,text":a=>b=>b instanceof A.fO&&A.d_(a,b.a),"4;bytes,file,pages,password":a=>b=>b instanceof A.fP&&A.d_(a,b.a),"4;end,first,pieces,start":a=>b=>b instanceof A.fQ&&A.d_(a,b.a),"4;end,gaps,origin,start":a=>b=>b instanceof A.fR&&A.d_(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.fS&&A.d_(a,b.a),"5;end,ids,line,mark,start":a=>b=>b instanceof A.fT&&A.d_(a,b.a),"5;isLine,x1,x2,y1,y2":a=>b=>b instanceof A.fU&&A.d_(a,b.a),"6;end,isNumber,next,room,start,word":a=>b=>b instanceof A.fV&&A.d_(a,b.a)}}
A.z7(v.typeUniverse,JSON.parse('{"cb":"cJ","i_":"cJ","ck":"cJ","Cx":"cK","hN":{"l":[],"aa":[]},"eX":{"aA":[],"aa":[]},"eZ":{"ak":[]},"cJ":{"ak":[]},"y":{"j":["1"],"I":["1"],"ak":[],"d":["1"],"aN":["1"]},"hM":{"fi":[]},"jo":{"y":["1"],"j":["1"],"I":["1"],"ak":[],"d":["1"],"aN":["1"]},"d4":{"E":["1"]},"d9":{"e":[],"D":[],"bf":["D"]},"dZ":{"e":[],"c":[],"D":[],"bf":["D"],"aa":[]},"eY":{"e":[],"D":[],"bf":["D"],"aa":[]},"cH":{"n":[],"bf":["n"],"jH":[],"aN":["@"],"aa":[]},"dx":{"t1":[]},"cR":{"t1":[]},"cl":{"d":["2"]},"ev":{"E":["2"]},"d5":{"cl":["1","2"],"d":["2"],"d.E":"2"},"fs":{"d5":["1","2"],"cl":["1","2"],"I":["2"],"d":["2"],"d.E":"2"},"fr":{"F":["2"],"j":["2"],"cl":["1","2"],"I":["2"],"d":["2"]},"c2":{"fr":["1","2"],"F":["2"],"j":["2"],"cl":["1","2"],"I":["2"],"d":["2"],"F.E":"2","d.E":"2"},"bS":{"S":["3","4"],"B":["3","4"],"S.K":"3","S.V":"4"},"cI":{"ag":[]},"ax":{"F":["c"],"bL":["c"],"j":["c"],"I":["c"],"d":["c"],"F.E":"c","bL.E":"c"},"I":{"d":["1"]},"Z":{"I":["1"],"d":["1"]},"cg":{"Z":["1"],"I":["1"],"d":["1"],"d.E":"1","Z.E":"1"},"as":{"E":["1"]},"bH":{"d":["2"],"d.E":"2"},"c4":{"bH":["1","2"],"I":["2"],"d":["2"],"d.E":"2"},"dc":{"E":["2"]},"V":{"Z":["2"],"I":["2"],"d":["2"],"d.E":"2","Z.E":"2"},"U":{"d":["1"],"d.E":"1"},"bM":{"E":["1"]},"bi":{"d":["2"],"d.E":"2"},"eP":{"E":["2"]},"du":{"d":["1"],"d.E":"1"},"eL":{"du":["1"],"I":["1"],"d":["1"],"d.E":"1"},"fn":{"E":["1"]},"dv":{"d":["1"],"d.E":"1"},"dw":{"E":["1"]},"cf":{"d":["1"],"d.E":"1"},"dX":{"cf":["1"],"I":["1"],"d":["1"],"d.E":"1"},"fk":{"E":["1"]},"c5":{"I":["1"],"d":["1"],"d.E":"1"},"eM":{"E":["1"]},"d8":{"d":["+(c,1)"],"d.E":"+(c,1)"},"dW":{"d8":["1"],"I":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"z":{"E":["+(c,1)"]},"ea":{"F":["1"],"bL":["1"],"j":["1"],"I":["1"],"d":["1"]},"b5":{"Z":["1"],"I":["1"],"d":["1"],"d.E":"1","Z.E":"1"},"v":{"b_":[],"a6":[]},"fC":{"b_":[],"a6":[]},"fD":{"b_":[],"a6":[]},"cT":{"b_":[],"a6":[]},"cp":{"b_":[],"a6":[]},"fE":{"b_":[],"a6":[]},"fF":{"b_":[],"a6":[]},"fG":{"b_":[],"a6":[]},"dC":{"b_":[],"a6":[]},"eg":{"b_":[],"a6":[]},"fH":{"b_":[],"a6":[]},"dD":{"b0":[],"a6":[]},"fI":{"b0":[],"a6":[]},"dE":{"b0":[],"a6":[]},"eh":{"b0":[],"a6":[]},"fJ":{"b0":[],"a6":[]},"cq":{"b0":[],"a6":[]},"dF":{"b0":[],"a6":[]},"dG":{"b0":[],"a6":[]},"fK":{"b0":[],"a6":[]},"fL":{"b0":[],"a6":[]},"fM":{"b0":[],"a6":[]},"fN":{"bb":[],"a6":[]},"fO":{"bb":[],"a6":[]},"fP":{"bb":[],"a6":[]},"fQ":{"bb":[],"a6":[]},"fR":{"bb":[],"a6":[]},"fS":{"bb":[],"a6":[]},"fT":{"bb":[],"a6":[]},"fU":{"bb":[],"a6":[]},"fV":{"bb":[],"a6":[]},"dU":{"B":["1","2"]},"ay":{"dU":["1","2"],"B":["1","2"]},"dA":{"d":["1"],"d.E":"1"},"cm":{"E":["1"]},"bU":{"dU":["1","2"],"B":["1","2"]},"dV":{"ce":["1"],"aJ":["1"],"I":["1"],"d":["1"]},"aT":{"dV":["1"],"ce":["1"],"aJ":["1"],"I":["1"],"d":["1"]},"bj":{"dV":["1"],"ce":["1"],"aJ":["1"],"I":["1"],"d":["1"]},"hK":{"b3":[],"c8":[]},"ca":{"b3":[],"c8":[]},"fc":{"ci":[],"ag":[]},"hP":{"ag":[]},"ia":{"ag":[]},"fZ":{"cQ":[]},"b3":{"c8":[]},"hm":{"b3":[],"c8":[]},"hn":{"b3":[],"c8":[]},"i8":{"b3":[],"c8":[]},"i7":{"b3":[],"c8":[]},"dS":{"b3":[],"c8":[]},"i3":{"ag":[]},"bv":{"S":["1","2"],"t7":["1","2"],"B":["1","2"],"S.K":"1","S.V":"2"},"a9":{"I":["1"],"d":["1"],"d.E":"1"},"a_":{"E":["1"]},"aI":{"I":["1"],"d":["1"],"d.E":"1"},"aD":{"E":["1"]},"aH":{"I":["a4<1,2>"],"d":["a4<1,2>"],"d.E":"a4<1,2>"},"f_":{"E":["a4<1,2>"]},"db":{"bv":["1","2"],"S":["1","2"],"t7":["1","2"],"B":["1","2"],"S.K":"1","S.V":"2"},"b_":{"a6":[]},"b0":{"a6":[]},"bb":{"a6":[]},"da":{"yq":[],"jH":[]},"fx":{"fg":[],"bW":[]},"id":{"d":["fg"],"d.E":"fg"},"eb":{"E":["fg"]},"fm":{"bW":[]},"it":{"d":["bW"],"d.E":"bW"},"iu":{"E":["bW"]},"e2":{"cK":[],"ak":[],"et":[],"aa":[]},"cK":{"ak":[],"et":[],"aa":[]},"f7":{"ak":[]},"iA":{"et":[]},"f1":{"t0":[],"ak":[],"aa":[]},"aO":{"bl":["1"],"ak":[],"aN":["1"]},"cL":{"F":["e"],"aO":["e"],"j":["e"],"bl":["e"],"I":["e"],"ak":[],"aN":["e"],"d":["e"],"aj":["e"]},"bm":{"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"]},"f2":{"cL":[],"j9":[],"F":["e"],"aO":["e"],"j":["e"],"bl":["e"],"I":["e"],"ak":[],"aN":["e"],"d":["e"],"aj":["e"],"aa":[],"F.E":"e","aj.E":"e"},"f3":{"cL":[],"ja":[],"F":["e"],"aO":["e"],"j":["e"],"bl":["e"],"I":["e"],"ak":[],"aN":["e"],"d":["e"],"aj":["e"],"aa":[],"F.E":"e","aj.E":"e"},"f4":{"bm":[],"ji":[],"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"],"aa":[],"F.E":"c","aj.E":"c"},"f5":{"bm":[],"jj":[],"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"],"aa":[],"F.E":"c","aj.E":"c"},"f6":{"bm":[],"jk":[],"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"],"aa":[],"F.E":"c","aj.E":"c"},"f8":{"bm":[],"ki":[],"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"],"aa":[],"F.E":"c","aj.E":"c"},"f9":{"bm":[],"e9":[],"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"],"aa":[],"F.E":"c","aj.E":"c"},"fa":{"bm":[],"kj":[],"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"],"aa":[],"F.E":"c","aj.E":"c"},"dd":{"bm":[],"X":[],"F":["c"],"aO":["c"],"j":["c"],"bl":["c"],"I":["c"],"ak":[],"aN":["c"],"d":["c"],"aj":["c"],"aa":[],"F.E":"c","aj.E":"c"},"ii":{"ag":[]},"ei":{"ci":[],"ag":[]},"cr":{"E":["1"]},"c0":{"d":["1"],"d.E":"1"},"bt":{"ag":[]},"fq":{"ih":["1"]},"aL":{"d6":["1"]},"ee":{"S":["1","2"],"B":["1","2"]},"ef":{"ee":["1","2"],"S":["1","2"],"B":["1","2"],"S.K":"1","S.V":"2"},"dz":{"I":["1"],"d":["1"],"d.E":"1"},"fu":{"E":["1"]},"bA":{"ce":["1"],"ux":["1"],"aJ":["1"],"I":["1"],"d":["1"]},"cn":{"E":["1"]},"F":{"j":["1"],"I":["1"],"d":["1"]},"S":{"B":["1","2"]},"fv":{"I":["2"],"d":["2"],"d.E":"2"},"fw":{"E":["2"]},"ce":{"aJ":["1"],"I":["1"],"d":["1"]},"fX":{"ce":["1"],"aJ":["1"],"I":["1"],"d":["1"]},"iz":{"az":["n","j<c>"]},"iy":{"az":["j<c>","n"]},"hl":{"bY":["j<c>"]},"hs":{"ew":["n","j<c>"]},"hy":{"az":["n","n"],"az.T":"n"},"hQ":{"ew":["n","j<c>"]},"hS":{"az":["n","j<c>"],"az.T":"j<c>"},"hR":{"az":["j<c>","n"],"az.T":"n"},"ic":{"az":["n","j<c>"],"az.T":"j<c>"},"bg":{"bf":["bg"]},"e":{"D":[],"bf":["D"]},"cB":{"bf":["cB"]},"c":{"D":[],"bf":["D"]},"j":{"I":["1"],"d":["1"]},"D":{"bf":["D"]},"fg":{"bW":[]},"aJ":{"I":["1"],"d":["1"]},"n":{"bf":["n"],"jH":[]},"hj":{"ag":[]},"ci":{"ag":[]},"bF":{"ag":[]},"cd":{"ag":[]},"hG":{"cd":[],"ag":[]},"fo":{"ag":[]},"i9":{"ag":[]},"dt":{"ag":[]},"hp":{"ag":[]},"hW":{"ag":[]},"fl":{"ag":[]},"ft":{"Z":["1"],"I":["1"],"d":["1"],"d.E":"1","Z.E":"1"},"iv":{"cQ":[]},"cP":{"d":["c"],"d.E":"c"},"fh":{"E":["c"]},"jk":{"j":["c"],"I":["c"],"d":["c"]},"X":{"j":["c"],"I":["c"],"d":["c"]},"kj":{"j":["c"],"I":["c"],"d":["c"]},"ji":{"j":["c"],"I":["c"],"d":["c"]},"ki":{"j":["c"],"I":["c"],"d":["c"]},"jj":{"j":["c"],"I":["c"],"d":["c"]},"e9":{"j":["c"],"I":["c"],"d":["c"]},"j9":{"j":["e"],"I":["e"],"d":["e"]},"ja":{"j":["e"],"I":["e"],"d":["e"]},"hT":{"de":[]},"hI":{"hJ":[]},"cN":{"de":[]},"eK":{"bY":["bh"]},"d7":{"az":["j<c>","bh"]},"hx":{"bY":["j<c>"]},"il":{"d7":[],"az":["j<c>","bh"],"az.T":"bh"},"io":{"bY":["j<c>"]},"im":{"bY":["j<c>"]},"ip":{"d7":[],"az":["j<c>","bh"],"az.T":"bh"},"iq":{"d7":[],"az":["j<c>","bh"],"az.T":"bh"},"ir":{"bY":["j<c>"]},"i4":{"bY":["j<c>"]},"i5":{"bY":["j<c>"]},"ac":{"E":["D"]},"ex":{"Q":[],"d":["D"],"d.E":"D"},"ey":{"Q":[],"d":["D"],"d.E":"D"},"ez":{"Q":[],"d":["D"],"d.E":"D"},"eA":{"Q":[],"d":["D"],"d.E":"D"},"eB":{"Q":[],"d":["D"],"d.E":"D"},"eC":{"Q":[],"d":["D"],"d.E":"D"},"eD":{"Q":[],"d":["D"],"d.E":"D"},"eE":{"Q":[],"d":["D"],"d.E":"D"},"eF":{"Q":[],"d":["D"],"d.E":"D"},"eG":{"Q":[],"d":["D"],"d.E":"D"},"eH":{"Q":[],"d":["D"],"d.E":"D"},"eI":{"Q":[],"d":["D"],"d.E":"D"},"eJ":{"Q":[],"d":["D"],"d.E":"D"},"hq":{"Q":[],"d":["D"],"d.E":"D"},"hu":{"c9":[]},"cE":{"dY":[]},"eR":{"d":["K"],"d.E":"K"},"aW":{"d":["K"]},"hz":{"aW":[],"d":["K"],"d.E":"K"},"hA":{"aW":[],"d":["K"],"d.E":"K"},"hB":{"aW":[],"d":["K"],"d.E":"K"},"hC":{"aW":[],"d":["K"],"d.E":"K"},"hD":{"aW":[],"d":["K"],"d.E":"K"},"hE":{"aW":[],"d":["K"],"d.E":"K"},"eS":{"aW":[],"d":["K"],"d.E":"K"},"eT":{"aW":[],"d":["K"],"d.E":"K"},"eU":{"aW":[],"d":["K"],"d.E":"K"},"hF":{"aW":[],"d":["K"],"d.E":"K"},"eV":{"aW":[],"d":["K"],"d.E":"K"},"eW":{"aW":[],"d":["K"],"d.E":"K"},"dg":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dh":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"di":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dj":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dk":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dl":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dm":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dn":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dp":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dq":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"dr":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"ds":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"e7":{"K":[],"Q":[],"d":["D"],"E":["K"],"d.E":"D"},"fp":{"hY":[]},"K":{"Q":[],"E":["K"],"d":["D"]}}'))
A.z6(v.typeUniverse,JSON.parse('{"ea":1,"h4":2,"aO":1,"fX":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aR
return{A:s("bt"),lo:s("et"),fW:s("t0"),aO:s("eu"),gS:s("ax"),k:s("Q"),bP:s("bf<@>"),jC:s("ay<n,p?>"),O:s("aT<n>"),cs:s("bg"),jS:s("cB"),U:s("I<@>"),mF:s("O"),V:s("ag"),ga:s("eQ"),pk:s("j9"),kI:s("ja"),Z:s("c8"),aD:s("bU<aV,c>"),mj:s("bU<c,n>"),W:s("bj<c>"),d:s("cD"),r:s("dY"),id:s("ca<e>"),a7:s("bk"),m6:s("ji"),bW:s("jj"),jx:s("jk"),bx:s("d<B<n,p?>>"),kk:s("d<e>"),e7:s("d<@>"),Y:s("d<c>"),o4:s("y<eQ>"),f0:s("y<eR>"),fI:s("y<bk>"),kG:s("y<ak>"),k5:s("y<av>"),cI:s("y<j<av>>"),c:s("y<j<R>>"),nw:s("y<j<bp>>"),b:s("y<j<e>>"),fC:s("y<j<c>>"),ic:s("y<B<n,p>>"),ke:s("y<B<n,p?>>"),hd:s("y<B<p?,p?>>"),e1:s("y<W>"),aX:s("y<aY>"),aq:s("y<fd>"),bw:s("y<e4>"),gy:s("y<bn>"),cY:s("y<b4>"),pl:s("y<df>"),kJ:s("y<+box,points(j<e>,j<@>)>"),J:s("y<+box,points(j<e>,j<p?>?)>"),lU:s("y<+(b4,j<e>)>"),jY:s("y<+bytes,dictionary(X,B<n,p?>)>"),iX:s("y<+isAfterGap,places(l,j<af>)>"),fU:s("y<+(e,e)>"),hV:s("y<+(c,j<e>)>"),hD:s("y<+(c,c)>"),cR:s("y<+bounds,type(j<e>?,c)>"),aA:s("y<+(p?,j<n>)>"),gY:s("y<+bytes,filter,number(X,p,c)>"),lr:s("y<+start,unicode,width(e,c,e)>"),i5:s("y<+above,page,value(c,p?,p?)>"),mr:s("y<+above,number,object(c,c?,B<p?,p?>)>"),eL:s("y<+(c,c,X)>"),hR:s("y<+end,start,text(c,c,n)>"),pa:s("y<+font,isDownward,scale(n?,l,e)>"),nQ:s("y<+line,picture,rect(b9?,b4,j<e>)>"),ip:s("y<+isRightToLeft,left,right,text(l,e,e,n)>"),jl:s("y<+at,bottom,isLine,top(e,e,l,e)>"),iP:s("y<+end,first,pieces,start(e,R,j<R>,e)>"),kd:s("y<+isLine,x1,x2,y1,y2(l,e,e,e,e)>"),gC:s("y<+end,ids,line,mark,start(c,j<c>,b9(j<e>),c,c)>"),gp:s("y<+end,isNumber,next,room,start,word(e,l,e,e,e,e)>"),cH:s("y<w>"),ne:s("y<aJ<c>>"),a5:s("y<bZ>"),s:s("y<n>"),D:s("y<b6>"),v:s("y<R>"),h:s("y<X>"),nk:s("y<b9>"),ho:s("y<co>"),jN:s("y<af>"),cU:s("y<fW>"),oO:s("y<bp>"),js:s("y<dH>"),df:s("y<l>"),u:s("y<e>"),dG:s("y<@>"),t:s("y<c>"),eU:s("y<B<n,p?>?>"),dM:s("y<p?>"),bz:s("y<aJ<c>?>"),oa:s("y<l?>"),kN:s("y<c?>"),a:s("y<D>"),iy:s("aN<@>"),E:s("eX"),bp:s("ak"),dY:s("cb"),dX:s("bl<@>"),T:s("av"),ov:s("j<av>"),jj:s("j<j<e>>"),fS:s("j<B<n,p?>>"),hv:s("j<+box,points(j<e>,j<p?>?)>"),iU:s("j<+(b4,j<e>)>"),db:s("j<+bounds,type(j<e>?,c)>"),jZ:s("j<+bytes,filter,number(X,p,c)>"),d4:s("j<+box,ids,isAfterGap,text(j<e>,j<c>,l,n)>"),fL:s("j<+at,bottom,isLine,top(e,e,l,e)>"),jK:s("j<bZ>"),bF:s("j<n>"),hI:s("j<R>"),_:s("j<X>"),eN:s("j<bp>"),H:s("j<e>"),j:s("j<@>"),L:s("j<c>"),oT:s("j<D>"),p6:s("a4<c,c>"),aw:s("a4<+(c,+family,isBold,isItalic(n,l,l)),c>"),eB:s("a4<n,p?>"),bS:s("B<n,w>"),dV:s("B<n,c>"),f:s("B<@,@>"),e5:s("B<c,aM>"),mV:s("B<c,c>"),G:s("B<n,p?>"),o_:s("B<c,p?>"),d2:s("B<p?,p?>"),iS:s("V<l,c>"),mK:s("V<e,n>"),nE:s("V<j<e>,e>"),eb:s("e2"),dQ:s("cL"),aj:s("bm"),hp:s("dd"),P:s("aA"),K:s("p"),nP:s("W"),w:s("aY"),lC:s("cN"),aK:s("e4"),R:s("bI"),C:s("b4"),bJ:s("df"),b0:s("cd"),lZ:s("CA"),dN:s("+()"),iw:s("+box,points(j<e>,j<@>)"),Q:s("+box,points(j<e>,j<p?>?)"),gk:s("+dictionary,jpeg(B<n,p?>,X)"),eu:s("+(aZ,l)"),iR:s("+(aZ,aZ?)"),gm:s("+(X,B<c,aM>)"),du:s("+bytes,dictionary(X,B<n,p?>)"),hC:s("+borrows,here(l,B<n,c>)"),aL:s("+(e,e)"),kM:s("+height,width(e,e)"),fz:s("+(c,+family,isBold,isItalic(n,l,l))"),cy:s("+(c,+isRightToLeft,left,right,text(l,e,e,n))"),cb:s("+(c,af)"),m:s("+(c,c)"),nR:s("+bounds,type(j<e>?,c)"),fe:s("+(p?,p?)"),ms:s("+dictionary,names,shapes(B<n,p?>,X,j<n>)"),jT:s("+bytes,filter,number(X,p,c)"),iH:s("+start,unicode,width(e,c,e)"),kW:s("+(c,c,X)"),cV:s("+end,start,text(c,c,n)"),ac:s("+box,ids,isAfterGap,text(j<e>,j<c>,l,n)"),ce:s("+isRightToLeft,left,right,text(l,e,e,n)"),gJ:s("+at,bottom,isLine,top(e,e,l,e)"),hB:s("+end,first,pieces,start(e,R,j<R>,e)"),g:s("+end,isNumber,next,room,start,word(e,l,e,e,e,e)"),a4:s("w"),lu:s("fg"),l_:s("b5<+isAfterGap,places(l,j<af>)>"),bs:s("b5<c>"),mO:s("cP"),m5:s("aZ"),gi:s("aJ<n>"),nO:s("aJ<c>"),bL:s("bY<bh>"),l:s("cQ"),fb:s("bZ"),N:s("n"),po:s("n(bW)"),n4:s("n(e)"),e:s("b6"),B:s("R"),aJ:s("aa"),do:s("ci"),hM:s("ki"),mC:s("e9"),nn:s("kj"),p:s("X"),cx:s("ck"),dL:s("U<co>"),ar:s("U<af>"),fT:s("U<c>"),dC:s("b9"),j_:s("aL<@>"),mp:s("ef<p?,p?>"),fu:s("aM"),cL:s("co"),hW:s("cS"),x:s("af"),lD:s("bp"),n3:s("c0<B<n,p?>>"),c1:s("c0<aJ<c>>"),ft:s("dH"),y:s("l"),iW:s("l(p)"),mI:s("l(R)"),o1:s("l(co)"),gx:s("l(af)"),gw:s("l(c)"),i:s("e"),lg:s("e(j<e>)"),z:s("@"),mY:s("@()"),mq:s("@(p)"),ng:s("@(p,cQ)"),S:s("c"),nZ:s("c(l)"),gK:s("d6<aA>?"),mU:s("ak?"),X:s("p?"),iI:s("bI?"),ls:s("w?"),jv:s("n?"),jt:s("n(bW)?"),nh:s("X?"),F:s("dy<@,@>?"),nF:s("ik?"),o9:s("l?"),jX:s("e?"),I:s("c?"),n:s("D?"),q:s("D"),o:s("~"),M:s("~()"),fM:s("~(j<c>)"),lt:s("~(c)"),aG:s("~(c,bN)"),m0:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.c7=J.hL.prototype
B.a=J.y.prototype
B.b=J.dZ.prototype
B.c=J.d9.prototype
B.h=J.cH.prototype
B.c8=J.cb.prototype
B.c9=J.eZ.prototype
B.cK=A.f1.prototype
B.B=A.f2.prototype
B.av=A.f3.prototype
B.aw=A.f4.prototype
B.a5=A.f5.prototype
B.ax=A.f6.prototype
B.t=A.f8.prototype
B.v=A.f9.prototype
B.e=A.dd.prototype
B.bb=J.i_.prototype
B.aA=J.ck.prototype
B.F=new A.eu(0,"littleEndian")
B.T=new A.eu(1,"bigEndian")
B.n=new A.ca(A.wD(),t.id)
B.ag=new A.ca(A.wD(),A.aR("ca<c>"))
B.r=new A.ca(A.BX(),t.id)
B.aB=new A.eM(A.aR("eM<0&>"))
B.U=new A.ht()
B.ah=new A.ht()
B.bl=new A.hw()
B.eu=new A.jd()
B.bm=new A.hy()
B.aC=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bn=function() {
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
B.bs=function(getTagFallback) {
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
B.bo=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.br=function(hooks) {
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
B.bq=function(hooks) {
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
B.bp=function(hooks) {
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
B.aD=function(hooks) { return hooks; }

B.j=new A.hQ()
B.o=new A.hS()
B.bt=new A.hW()
B.A=new A.jU()
B.a8=new A.ic()
B.bu=new A.kx()
B.G=new A.kB()
B.aE=new A.il()
B.bv=new A.ip()
B.bw=new A.iq()
B.a9=new A.iv()
B.aF=new A.iw()
B.ai=new A.bT(0,"rgba")
B.aG=new A.bT(1,"bgra")
B.aH=new A.bT(2,"abgr")
B.aI=new A.bT(3,"argb")
B.aj=new A.bT(4,"rgb")
B.aJ=new A.bT(5,"bgr")
B.aK=new A.bT(6,"grayAlpha")
B.aL=new A.bT(7,"red")
B.V=new A.hq(4294967295)
B.bx=new A.cB(0)
B.by=new A.cB(2e7)
B.dj=new A.T(34,"commentNotAdded")
B.f=s([],t.s)
B.x=new A.O(B.dj,null,null,null,B.f,null)
B.cX=new A.T(10,"formUnchangeable")
B.bz=new A.O(B.cX,null,null,null,B.f,null)
B.d9=new A.T(24,"pictureNotAdded")
B.W=new A.O(B.d9,null,null,null,B.f,null)
B.dz=new A.T(49,"passwordTooLong")
B.bA=new A.O(B.dz,null,null,null,B.f,null)
B.cW=new A.T(1,"emptyFile")
B.bB=new A.O(B.cW,null,null,null,B.f,null)
B.dq=new A.T(40,"orderFailed")
B.bC=new A.O(B.dq,null,null,null,B.f,null)
B.df=new A.T(30,"commentLocked")
B.bD=new A.O(B.df,null,null,null,B.f,null)
B.di=new A.T(33,"commentNotRemoved")
B.bE=new A.O(B.di,null,null,null,B.f,null)
B.dy=new A.T(48,"passwordLetters")
B.bF=new A.O(B.dy,null,null,null,B.f,null)
B.w=new A.T(0,"unexpected")
B.bG=new A.O(B.w,null,null,null,B.f,"A chosen page has no file.")
B.db=new A.T(27,"formNotCopied")
B.aM=new A.O(B.db,null,null,null,B.f,null)
B.dw=new A.T(46,"isOwnerPassword")
B.bH=new A.O(B.dw,null,null,null,B.f,null)
B.dx=new A.T(47,"passwordMissing")
B.bI=new A.O(B.dx,null,null,null,B.f,null)
B.ds=new A.T(42,"formPicturesFixed")
B.bJ=new A.O(B.ds,null,null,null,B.f,null)
B.bK=new A.O(B.w,null,null,null,B.f,"The next text is missing.")
B.da=new A.T(25,"pictureTooLarge")
B.bL=new A.O(B.da,null,null,null,B.f,null)
B.az=new A.T(26,"pageUnchangeable")
B.bM=new A.O(B.az,null,null,null,B.f,"It has too much text to look through.")
B.cY=new A.T(11,"noMemory")
B.ak=new A.O(B.cY,null,null,null,B.f,null)
B.dD=new A.T(8,"notWritten")
B.H=new A.O(B.dD,null,null,null,B.f,null)
B.bN=new A.O(B.w,null,null,null,B.f,"The comment has no place on the page.")
B.bO=new A.O(B.w,null,null,null,B.f,"The comment has no size on the page.")
B.dt=new A.T(43,"notAllowed")
B.aN=new A.O(B.dt,null,null,null,B.f,null)
B.dh=new A.T(32,"commentTextFailed")
B.bP=new A.O(B.dh,null,null,null,B.f,null)
B.dC=new A.T(7,"pageWithoutSize")
B.bQ=new A.O(B.dC,null,null,null,B.f,null)
B.dm=new A.T(37,"formPagesFixed")
B.al=new A.O(B.dm,null,null,null,B.f,null)
B.d_=new A.T(13,"formNotFillable")
B.bR=new A.O(B.d_,null,null,null,B.f,null)
B.bS=new A.O(B.w,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.C=new A.O(B.az,null,null,null,B.f,null)
B.d0=new A.T(14,"noFields")
B.bT=new A.O(B.d0,null,null,null,B.f,null)
B.am=new A.O(B.w,null,null,null,B.f,"The picture is not valid.")
B.dg=new A.T(31,"commentTextLocked")
B.bU=new A.O(B.dg,null,null,null,B.f,null)
B.bV=new A.O(B.w,null,null,null,B.f,"The picture has no size on the page.")
B.dE=new A.T(9,"unusualLock")
B.bW=new A.O(B.dE,null,null,null,B.f,null)
B.dc=new A.T(28,"noCommentsInForm")
B.bX=new A.O(B.dc,null,null,null,B.f,null)
B.dl=new A.T(36,"pageNotCopied")
B.aO=new A.O(B.dl,null,null,null,B.f,null)
B.dd=new A.T(29,"commentMissing")
B.aa=new A.O(B.dd,null,null,null,B.f,null)
B.ba=new A.T(4,"unknownProtection")
B.bY=new A.O(B.ba,null,null,null,B.f,null)
B.aP=new A.O(B.w,null,null,null,B.f,"There is no such text or picture.")
B.dk=new A.T(35,"noPages")
B.bZ=new A.O(B.dk,null,null,null,B.f,null)
B.dv=new A.T(45,"limitsWouldGetLost")
B.c_=new A.O(B.dv,null,null,null,B.f,null)
B.c0=new A.O(B.w,null,null,null,B.f,"Could not make a new PDF.")
B.c1=new A.O(B.w,null,null,null,B.f,"The page size is not valid.")
B.du=new A.T(44,"limits")
B.c2=new A.O(B.du,null,null,null,B.f,null)
B.cZ=new A.T(12,"formNotOpened")
B.X=new A.O(B.cZ,null,null,null,B.f,null)
B.c3=new A.c7("Invalid Huffman code length",null,null)
B.c4=new A.c7("Incomplete Huffman table",null,null)
B.c5=new A.c7("Oversubscribed Huffman table",null,null)
B.K=new A.aV(0,"uint1")
B.L=new A.aV(1,"uint2")
B.M=new A.aV(10,"float32")
B.N=new A.aV(11,"float64")
B.O=new A.aV(2,"uint4")
B.q=new A.aV(3,"uint8")
B.Y=new A.aV(4,"uint16")
B.Z=new A.aV(5,"uint32")
B.a_=new A.aV(6,"int8")
B.a0=new A.aV(7,"int16")
B.a1=new A.aV(8,"int32")
B.P=new A.aV(9,"float16")
B.c6=new A.jc(2,"sequence")
B.d=new A.cF(0,"none")
B.k=new A.cF(2,"ascii")
B.i=new A.cF(3,"short")
B.m=new A.cF(4,"long")
B.u=new A.cF(5,"rational")
B.Q=new A.cF(7,"undefined")
B.an=new A.hO(0,"yuv444")
B.ca=new A.hO(1,"yuv420")
B.cb=new A.hR(!1)
B.cc=s([0,0],t.u)
B.cd=s([0,0,0,0],t.u)
B.ce=s([0,0,0,0],t.t)
B.aQ=s([16777216,65536,256,1],t.t)
B.cf=s([16,8,0],t.t)
B.cg=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.aR=s([252,243,207,63],t.t)
B.ch=s(["0.001","0","0","0.001","0","0"],t.s)
B.aS=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.ci=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.cj=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.aT=s([63,207,243,252],t.t)
B.ck=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.ab=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.cl=s([8,16],t.t)
B.cm=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.aU=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.cn=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.aV=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.D=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a2=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.co=s(["Font"],t.s)
B.aW=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.cp=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.p=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.ao=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.aX=s([1,0,0,1,0,0],t.u)
B.aY=s([254,253,251,247,239,223,191,127],t.t)
B.cq=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.cr=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.aZ=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.b_=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.cs=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.aq=s([],t.k5)
B.cv=s([],t.ke)
B.I=s([],t.aX)
B.a4=s([],t.D)
B.ct=s([],t.u)
B.as=s([],t.t)
B.ap=s([],t.dM)
B.a3=s([],t.J)
B.cu=s([],t.ip)
B.ar=s([],t.kd)
B.cw=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.cx=s([0,0,0,0,0,0],t.u)
B.cy=s(["/Page","/Pages"],t.s)
B.y=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.b0=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.b1=s([-1,1],t.t)
B.b2=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.cz=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.at=s(["plain","serif","fixed"],t.s)
B.cA=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cB=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.b3=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.b4=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.l=new A.bU([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.au=new A.bU([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.E={}
B.z=new A.ay(B.E,[],t.jC)
B.cC=new A.ay(B.E,[],A.aR("ay<n,+(c,c)>"))
B.cD=new A.ay(B.E,[],A.aR("ay<c,j<av>>"))
B.b5=new A.ay(B.E,[],A.aR("ay<c,c>"))
B.cF=new A.ay(B.E,[],A.aR("ay<c,+dictionary,jpeg(B<n,p?>,X)>"))
B.cG=new A.ay(B.E,[],A.aR("ay<c,+height,width(e,e)>"))
B.cE=new A.ay(B.E,[],A.aR("ay<p?,p?>"))
B.cO={high:0,medium:1,low:2}
B.dK=new A.dC(200,85)
B.dJ=new A.dC(150,75)
B.dI=new A.dC(100,60)
B.cH=new A.ay(B.cO,[B.dK,B.dJ,B.dI],A.aR("ay<n,+dots,jpeg(c,c)>"))
B.cL={canEdit:0,isScan:1,lines:2,pictures:3}
B.R=new A.ay(B.cL,[!1,!1,B.ap,B.ap],t.jC)
B.cI=new A.bU([B.K,1,B.L,3,B.O,15,B.q,255,B.Y,65535,B.Z,4294967295,B.a_,127,B.a0,32767,B.a1,2147483647,B.P,1,B.M,1,B.N,1],t.aD)
B.cJ=new A.bU([B.K,1,B.L,1,B.O,1,B.q,1,B.Y,2,B.Z,4,B.a_,1,B.a0,2,B.a1,4,B.P,2,B.M,4,B.N,8],t.aD)
B.ac=new A.cM(0,"number")
B.J=new A.cM(1,"name")
B.ay=new A.cM(2,"string")
B.ad=new A.cM(3,"list")
B.b6=new A.cM(4,"dictionary")
B.b7=new A.cM(5,"other")
B.d1=new A.T(15,"fieldNotFillable")
B.d2=new A.T(16,"fieldReadOnly")
B.b8=new A.T(17,"fieldUnchangeable")
B.d3=new A.T(18,"choiceStays")
B.b9=new A.T(19,"letters")
B.d4=new A.T(2,"needsPassword")
B.d5=new A.T(20,"choiceLetters")
B.d6=new A.T(21,"tooManyLetters")
B.d7=new A.T(22,"textTooLong")
B.d8=new A.T(23,"stampHidden")
B.de=new A.T(3,"wrongPassword")
B.dn=new A.T(38,"deleteDamagedPageToo")
B.dp=new A.T(39,"pagesFixedByDamage")
B.dr=new A.T(41,"cropTooSmall")
B.dA=new A.T(5,"notPdf")
B.dB=new A.T(6,"pageDamaged")
B.bc=new A.v(0,0)
B.bd=new A.v(0,!1)
B.dF=new A.v(11,11)
B.dG=new A.v(5,15)
B.dH=new A.v(8,15)
B.cS={ActualText:0,Alt:1,E:2,T:3}
B.be=new A.aT(B.cS,4,t.O)
B.cU={true:0,false:1,null:2}
B.dL=new A.aT(B.cU,3,t.O)
B.cM={"/Form":0,"/Type3":1}
B.dM=new A.aT(B.cM,2,t.O)
B.dN=new A.bj([1,3],t.W)
B.bf=new A.bj([B.P,B.M,B.N],A.aR("bj<aV>"))
B.cN={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.dO=new A.aT(B.cN,8,t.O)
B.cP={readPageItems:0,drawWithout:1,editPages:2}
B.dP=new A.aT(B.cP,3,t.O)
B.dQ=new A.bj([3,4,5,6,7,8,11,13,14,17,18,28],t.W)
B.dR=new A.bj([null,"1"],A.aR("bj<n?>"))
B.dS=new A.bj([40,41,47,60,62,91,93],t.W)
B.bg=new A.bj([3,7],t.W)
B.cQ={"/ActualText":0,"/Alt":1,"/E":2}
B.bh=new A.aT(B.cQ,3,t.O)
B.S=new A.aT(B.E,0,A.aR("aT<c>"))
B.cV={"/Sig":0,"/DocTimeStamp":1}
B.dT=new A.aT(B.cV,2,t.O)
B.cT={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.dU=new A.aT(B.cT,8,t.O)
B.cR={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.dV=new A.aT(B.cR,19,t.O)
B.bi=new A.c_("It is too large.")
B.dW=new A.c_("Lists are too deep.")
B.dX=new A.c_("Its lists are too long.")
B.dY=new A.c_("It has too many instructions.")
B.dZ=new A.c_("Marks are too deep.")
B.e_=new A.c_("Too much is in front of an instruction.")
B.e0=A.bR("et")
B.e1=A.bR("t0")
B.e2=A.bR("j9")
B.e3=A.bR("ja")
B.e4=A.bR("ji")
B.e5=A.bR("jj")
B.e6=A.bR("jk")
B.e7=A.bR("p")
B.e8=A.bR("ki")
B.e9=A.bR("e9")
B.ea=A.bR("kj")
B.eb=A.bR("X")
B.ec=new A.an("A description is in another object.")
B.ed=new A.an("It has too many letters.")
B.ee=new A.an("This is not base 85.")
B.bj=new A.an("A picture has no end.")
B.ef=new A.an("The last letters are missing.")
B.eg=new A.an("It is in another file.")
B.eh=new A.an("It has too many links.")
B.ei=new A.an("This is not a stream.")
B.ej=new A.an("It is damaged.")
B.bk=new A.an("A string has no end.")
B.ek=new A.an("A list has a wrong bracket.")
B.el=new A.an("A list has no end.")
B.em=new A.an("A part is missing.")
B.en=new A.an("This is not a hex digit.")
B.eo=new A.an("It is packed like a picture.")
B.ae=new A.ec(0,"none")
B.ep=new A.ec(1,"partial")
B.eq=new A.ec(2,"full")
B.a6=new A.ec(3,"finish")
B.af=new A.fY(0,"seen")
B.a7=new A.fY(1,"unseen")
B.er=new A.fY(2,"outline")
B.es=new A.mp(null)
B.et=new A.mr(null)})();(function staticFields(){$.lk=null
$.bq=A.b([],A.aR("y<p>"))
$.uR=null
$.jN=0
$.tc=A.Ap()
$.ui=null
$.uh=null
$.wt=null
$.wh=null
$.wR=null
$.q3=null
$.qR=null
$.tP=null
$.lA=A.b([],A.aR("y<j<p>?>"))
$.ek=null
$.h7=null
$.h8=null
$.tx=!1
$.aq=B.G
$.cA=A.th()
$.wb=null
$.tr=null
$.aG=null
$.uo=A.th()
$.nO=null
$.oB=null
$.nW=null
$.vX=A.x(t.N,t.y)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"Ct","wY",()=>A.qE("_$dart_dartClosure"))
s($,"Cs","iN",()=>A.qE("_$dart_dartClosure_dartJSInterop"))
s($,"CO","dO",()=>A.yf(0))
s($,"D6","xl",()=>A.b([new J.hM()],A.aR("y<fi>")))
s($,"CD","x3",()=>A.cj(A.kh({
toString:function(){return"$receiver$"}})))
s($,"CE","x4",()=>A.cj(A.kh({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"CF","x5",()=>A.cj(A.kh(null)))
s($,"CG","x6",()=>A.cj(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"CJ","x9",()=>A.cj(A.kh(void 0)))
s($,"CK","xa",()=>A.cj(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"CI","x8",()=>A.cj(A.v9(null)))
s($,"CH","x7",()=>A.cj(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"CM","xc",()=>A.cj(A.v9(void 0)))
s($,"CL","xb",()=>A.cj(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"CN","u_",()=>A.yD())
s($,"D3","iO",()=>A.he(B.e7))
s($,"CB","tZ",()=>{A.yl()
return $.jN})
s($,"Cz","x2",()=>{var r=new A.lj(new DataView(new ArrayBuffer(A.zz(8))))
r.hd()
return r})
s($,"Cu","wZ",()=>A.xH(B.t.gH(A.hU(A.b([1],t.t))),0,null).getInt8(0)===1?B.ah:B.U)
s($,"CV","u2",()=>A.fb(B.cg))
s($,"CU","rQ",()=>A.fb(B.ao))
s($,"CT","xf",()=>A.fb(B.cj))
s($,"CS","u1",()=>A.fb(B.b0))
s($,"CP","u0",()=>A.fb(B.cn))
s($,"CW","u3",()=>A.fb(B.cp))
s($,"CR","xe",()=>A.hU(B.ci))
s($,"CQ","xd",()=>A.hU(B.cm))
s($,"D0","rR",()=>A.hU(B.cq))
s($,"CZ","u4",()=>A.hU(B.cr))
s($,"D_","xi",()=>A.to($.rR(),$.u2(),257,286,15))
s($,"CY","xh",()=>A.to($.u4(),$.rQ(),0,30,15))
s($,"CX","xg",()=>A.to(null,$.xf(),0,19,7))
s($,"Cw","x0",()=>A.t3(B.cB,!1))
s($,"Cv","x_",()=>A.t3(B.cw,!1))
s($,"D5","xk",()=>A.uB(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"Da","xo",()=>{var r=null,q="ISOSpeed"
return A.ah([11,A.o("ProcessingSoftware",B.k,r),254,A.o("SubfileType",B.m,1),255,A.o("OldSubfileType",B.m,1),256,A.o("ImageWidth",B.m,1),257,A.o("ImageLength",B.m,1),258,A.o("BitsPerSample",B.i,1),259,A.o("Compression",B.i,1),262,A.o("PhotometricInterpretation",B.i,1),263,A.o("Thresholding",B.i,1),264,A.o("CellWidth",B.i,1),265,A.o("CellLength",B.i,1),266,A.o("FillOrder",B.i,1),269,A.o("DocumentName",B.k,r),270,A.o("ImageDescription",B.k,r),271,A.o("Make",B.k,r),272,A.o("Model",B.k,r),273,A.o("StripOffsets",B.m,r),274,A.o("Orientation",B.i,1),277,A.o("SamplesPerPixel",B.i,1),278,A.o("RowsPerStrip",B.m,1),279,A.o("StripByteCounts",B.m,1),280,A.o("MinSampleValue",B.i,1),281,A.o("MaxSampleValue",B.i,1),282,A.o("XResolution",B.u,1),283,A.o("YResolution",B.u,1),284,A.o("PlanarConfiguration",B.i,1),285,A.o("PageName",B.k,r),286,A.o("XPosition",B.u,1),287,A.o("YPosition",B.u,1),290,A.o("GrayResponseUnit",B.i,1),291,A.o("GrayResponseCurve",B.d,r),292,A.o("T4Options",B.d,r),293,A.o("T6Options",B.d,r),296,A.o("ResolutionUnit",B.i,1),297,A.o("PageNumber",B.i,2),300,A.o("ColorResponseUnit",B.d,r),301,A.o("TransferFunction",B.i,768),305,A.o("Software",B.k,r),306,A.o("DateTime",B.k,r),315,A.o("Artist",B.k,r),316,A.o("HostComputer",B.k,r),317,A.o("Predictor",B.i,1),318,A.o("WhitePoint",B.u,2),319,A.o("PrimaryChromaticities",B.u,6),320,A.o("ColorMap",B.i,r),321,A.o("HalftoneHints",B.i,2),322,A.o("TileWidth",B.m,1),323,A.o("TileLength",B.m,1),324,A.o("TileOffsets",B.m,r),325,A.o("TileByteCounts",B.m,r),326,A.o("BadFaxLines",B.d,r),327,A.o("CleanFaxData",B.d,r),328,A.o("ConsecutiveBadFaxLines",B.d,r),332,A.o("InkSet",B.d,r),333,A.o("InkNames",B.d,r),334,A.o("NumberofInks",B.d,r),336,A.o("DotRange",B.d,r),337,A.o("TargetPrinter",B.k,r),338,A.o("ExtraSamples",B.i,r),339,A.o("SampleFormat",B.i,1),340,A.o("SMinSampleValue",B.d,r),341,A.o("SMaxSampleValue",B.d,r),342,A.o("TransferRange",B.d,r),343,A.o("ClipPath",B.d,r),512,A.o("JPEGProc",B.d,r),513,A.o("JPEGInterchangeFormat",B.d,r),514,A.o("JPEGInterchangeFormatLength",B.d,r),529,A.o("YCbCrCoefficients",B.u,3),530,A.o("YCbCrSubSampling",B.i,1),531,A.o("YCbCrPositioning",B.i,1),532,A.o("ReferenceBlackWhite",B.u,6),700,A.o("ApplicationNotes",B.i,1),18246,A.o("Rating",B.i,1),33421,A.o("CFARepeatPatternDim",B.d,r),33422,A.o("CFAPattern",B.d,r),33423,A.o("BatteryLevel",B.d,r),33432,A.o("Copyright",B.k,r),33434,A.o("ExposureTime",B.u,1),33437,A.o("FNumber",B.u,r),33723,A.o("IPTC-NAA",B.m,1),34665,A.o("ExifOffset",B.d,r),34675,A.o("InterColorProfile",B.d,r),34850,A.o("ExposureProgram",B.i,1),34852,A.o("SpectralSensitivity",B.k,r),34853,A.o("GPSOffset",B.d,r),34855,A.o(q,B.m,1),34856,A.o("OECF",B.d,r),34864,A.o("SensitivityType",B.i,1),34866,A.o("RecommendedExposureIndex",B.m,1),34867,A.o(q,B.m,1),36864,A.o("ExifVersion",B.Q,r),36867,A.o("DateTimeOriginal",B.k,r),36868,A.o("DateTimeDigitized",B.k,r),36880,A.o("OffsetTime",B.k,r),36881,A.o("OffsetTimeOriginal",B.k,r),36882,A.o("OffsetTimeDigitized",B.k,r),37121,A.o("ComponentsConfiguration",B.Q,r),37122,A.o("CompressedBitsPerPixel",B.d,r),37377,A.o("ShutterSpeedValue",B.d,r),37378,A.o("ApertureValue",B.d,r),37379,A.o("BrightnessValue",B.d,r),37380,A.o("ExposureBiasValue",B.d,r),37381,A.o("MaxApertureValue",B.d,r),37382,A.o("SubjectDistance",B.d,r),37383,A.o("MeteringMode",B.d,r),37384,A.o("LightSource",B.d,r),37385,A.o("Flash",B.d,r),37386,A.o("FocalLength",B.d,r),37396,A.o("SubjectArea",B.d,r),37500,A.o("MakerNote",B.Q,r),37510,A.o("UserComment",B.Q,r),37520,A.o("SubSecTime",B.d,r),37521,A.o("SubSecTimeOriginal",B.d,r),37522,A.o("SubSecTimeDigitized",B.d,r),40091,A.o("XPTitle",B.d,r),40092,A.o("XPComment",B.d,r),40093,A.o("XPAuthor",B.d,r),40094,A.o("XPKeywords",B.d,r),40095,A.o("XPSubject",B.d,r),40960,A.o("FlashPixVersion",B.d,r),40961,A.o("ColorSpace",B.i,1),40962,A.o("ExifImageWidth",B.i,1),40963,A.o("ExifImageLength",B.i,1),40964,A.o("RelatedSoundFile",B.d,r),40965,A.o("InteroperabilityOffset",B.d,r),41483,A.o("FlashEnergy",B.d,r),41484,A.o("SpatialFrequencyResponse",B.d,r),41486,A.o("FocalPlaneXResolution",B.d,r),41487,A.o("FocalPlaneYResolution",B.d,r),41488,A.o("FocalPlaneResolutionUnit",B.d,r),41492,A.o("SubjectLocation",B.d,r),41493,A.o("ExposureIndex",B.d,r),41495,A.o("SensingMethod",B.d,r),41728,A.o("FileSource",B.d,r),41729,A.o("SceneType",B.d,r),41730,A.o("CVAPattern",B.d,r),41985,A.o("CustomRendered",B.d,r),41986,A.o("ExposureMode",B.d,r),41987,A.o("WhiteBalance",B.d,r),41988,A.o("DigitalZoomRatio",B.d,r),41989,A.o("FocalLengthIn35mmFilm",B.d,r),41990,A.o("SceneCaptureType",B.d,r),41991,A.o("GainControl",B.d,r),41992,A.o("Contrast",B.d,r),41993,A.o("Saturation",B.d,r),41994,A.o("Sharpness",B.d,r),41995,A.o("DeviceSettingDescription",B.d,r),41996,A.o("SubjectDistanceRange",B.d,r),42016,A.o("ImageUniqueID",B.d,r),42032,A.o("CameraOwnerName",B.k,r),42033,A.o("BodySerialNumber",B.k,r),42034,A.o("LensSpecification",B.d,r),42035,A.o("LensMake",B.k,r),42036,A.o("LensModel",B.k,r),42037,A.o("LensSerialNumber",B.k,r),42240,A.o("Gamma",B.u,1),50341,A.o("PrintIM",B.d,r),59932,A.o("Padding",B.d,r),59933,A.o("OffsetSchema",B.d,r),65e3,A.o("OwnerName",B.k,r),65001,A.o("SerialNumber",B.k,r)],t.S,A.aR("hv"))})
s($,"D1","u5",()=>A.ya(1))
s($,"D2","xj",()=>A.yA(B.B.gH($.u5()),0,null))
s($,"Cq","rP",()=>new A.iU().$0())
s($,"Cr","wX",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aR("y<e9>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.rP(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.xE((A.uf(k)<<24|k<<16|k<<8|A.uf(k)^k)>>>0,m))}j.push(A.uB(p))}return j})
s($,"D7","xm",()=>A.ad("wingding|webding|dingbat|icons(?!ans|erif|lab|cript)|awesome|marlett",!0,!1,!1))
s($,"D4","u6",()=>A.ad("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$",!0,!1,!1))
s($,"Cy","x1",()=>$.x2())
s($,"D8","xn",()=>A.ad("[\\p{L}\\p{N}\\p{M}]",!0,!1,!0))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cK,ArrayBuffer:A.e2,ArrayBufferView:A.f7,DataView:A.f1,Float32Array:A.f2,Float64Array:A.f3,Int16Array:A.f4,Int32Array:A.f5,Int8Array:A.f6,Uint16Array:A.f8,Uint32Array:A.f9,Uint8ClampedArray:A.fa,CanvasPixelArray:A.fa,Uint8Array:A.dd})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aO.$nativeSuperclassTag="ArrayBufferView"
A.fy.$nativeSuperclassTag="ArrayBufferView"
A.fz.$nativeSuperclassTag="ArrayBufferView"
A.cL.$nativeSuperclassTag="ArrayBufferView"
A.fA.$nativeSuperclassTag="ArrayBufferView"
A.fB.$nativeSuperclassTag="ArrayBufferView"
A.bm.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.r3
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()